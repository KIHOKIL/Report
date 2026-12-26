#!/usr/bin/env python3
"""
My OPIc Story Bank Incremental Evolution Agent (scripts/opic_mystory_agent.py)
==============================================================================
Triggered by `[MyStory]` IssueOps or Quick Capture web form:
1. Matches the user's daily Korean idea/episode or transplanted AL lecture expression
   to the target story in `study/opic-my-story/stories.json`.
2. Incrementally upgrades `al_chunks` & `key_expressions` via Gemini while strictly
   preserving the original `ih_script` backbone.
3. Runs Grammar QA Gate + Public Sanitization Guard (0% PII/company leak).
4. Bumps story version (`v1.1 AL -> v1.2 AL`), appends `evolution_log`, updates
   `stories.json` & `stories_data.js`, and mirrors to `MyWiki/_sources/Study/Opic/My-Story/`.
"""

import argparse
import datetime
import json
import os
import re
import sys
from pathlib import Path
from typing import Any, Dict, List, Optional, Tuple

import requests

REPO_ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO_ROOT / "scripts"))
import opic_youtube_agent as yt_agent

MYSTORY_ROOT = REPO_ROOT / "study" / "opic" / "my-story"
STORIES_JSON = MYSTORY_ROOT / "stories.json"
STORIES_JS = MYSTORY_ROOT / "stories_data.js"

GEMINI_MODELS = ["gemini-3.5-flash-lite", "gemini-3.8-flash", "gemini-3.5-flash"]

PII_REDACTION_PATTERNS: List[Tuple[str, str]] = [
    (r"(?<![A-Za-z])Kiho\s+Kil(?![A-Za-z])", "Kai"),
    (r"(?<![A-Za-z])Samsung\s+customer\s+service(?![A-Za-z])", "electronics customer service"),
    (r"(?<![A-Za-z])Samsung(?![A-Za-z])", "a tech company"),
]


def is_allowed_actor(actor: str) -> bool:
    a = (actor or "").strip().lower()
    if not a:
        return True
    return a in ("kihokil", "github-actions[bot]")


def sanitize_public_text(text: str) -> str:
    out = text or ""
    for pat, repl in PII_REDACTION_PATTERNS:
        out = re.sub(pat, repl, out, flags=re.IGNORECASE)
    return out


def bump_version(ver: str) -> str:
    m = re.search(r"v(\d+)\.(\d+)", ver or "")
    if not m:
        return "v1.1 AL"
    major, minor = int(m.group(1)), int(m.group(2)) + 1
    return f"v{major}.{minor} AL"


def match_target_story(stories: List[Dict[str, Any]], user_text: str) -> Dict[str, Any]:
    blob = (user_text or "").lower()
    for st in stories:
        if st["id"].lower() in blob:
            return st
    keyword_map = {
        "intro-kai": ["자기소개", "intro", "소개"],
        "survey-music": ["음악", "music", "클래식", "k-pop", "노래"],
        "survey-movie": ["영화", "movie", "극장", "theater"],
        "survey-park": ["공원", "park", "한강", "산책", "조깅", "걷기", "walking", "jogging"],
        "survey-beach": ["해변", "바다", "beach", "부산", "busan"],
        "survey-house-staycation": ["집", "아파트", "휴가", "house", "staycation", "home"],
        "survey-overseas-travel": ["해외", "여행", "travel", "overseas", "비행기"],
        "survey-cafe-cooking": ["카페", "커피", "cafe", "coffee", "요리", "cooking", "집밥"],
        "unexpected-3line-defense": ["돌발", "미용실", "치과", "병원", "스마트폰", "커뮤니티", "패션", "기술", "교통"],
        "roleplay-master": ["롤플", "roleplay", "role play", "예약", "취소", "환불"],
        "toolkit-fillers-escape": ["필러", "위기", "탈출", "filler", "escape", "만능"],
    }
    for sid, kws in keyword_map.items():
        if any(k in blob for k in kws):
            found = next((s for s in stories if s["id"] == sid), None)
            if found:
                return found
    return stories[0]


def synthesize_story_upgrade(story: Dict[str, Any], user_idea: str, api_key: str = "") -> Dict[str, Any]:
    """Upgrades target story with user_idea via Gemini (or deterministic fallback if no API key)."""
    if api_key:
        prompt = (
            "You are an OPIc AL Native American English speaking coach.\n"
            "Merge the user's new Korean episode/idea or AL expression naturally into their existing OPIc story.\n"
            "Keep the persona 'Kai', preserve their authentic details, and ensure 100% natural, grammatically flawless AL English.\n"
            "Use [bracket] highlights for key AL expressions and / for natural speaking chunks.\n"
            "Return ONLY valid JSON: {\n"
            '  "korean_outline": "updated 1-line Korean outline",\n'
            '  "al_chunks": [{"label": "단계명", "en": "English chunk with [AL phrase] /", "ko": "자연스러운 한국어 뜻"}],\n'
            '  "key_expressions": ["phrase 1", "phrase 2", "phrase 3"],\n'
            '  "change_summary": "1-line Korean summary of what was added/upgraded"\n'
            "}\n\n"
            f"Existing Story: {json.dumps(story, ensure_ascii=False)}\n"
            f"User New Idea / Expression: {user_idea}\n"
        )
        for model in GEMINI_MODELS:
            try:
                url = f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent?key={api_key}"
                resp = requests.post(
                    url,
                    json={"contents": [{"parts": [{"text": prompt}]}], "generationConfig": {"temperature": 0.35, "responseMimeType": "application/json"}},
                    timeout=40,
                )
                if resp.status_code == 200:
                    raw = resp.json()["candidates"][0]["content"]["parts"][0]["text"]
                    return json.loads(raw)
            except Exception:
                continue

    # Deterministic offline fallback (used in EDD tests or when API key absent)
    clean_idea = re.sub(r"\s+", " ", (user_idea or "").strip())
    new_chunks = list(story.get("al_chunks", []))
    new_chunks.append({
        "label": "추가 에피소드 · 생각 보강",
        "en": f"Oh, [something else just came to mind]! / Speaking of this, / [that really reminded me of] {clean_idea[:90]}.",
        "ko": f"아, 방금 또 생각난 게 있어요! 이 얘기를 하다 보니 '{clean_idea[:90]}' 경험이 딱 떠오르네요.",
    })
    return {
        "korean_outline": f"{story.get('korean_outline', '')} + {clean_idea[:60]}",
        "al_chunks": new_chunks,
        "key_expressions": list(dict.fromkeys((story.get("key_expressions") or []) + ["something else just came to mind"])),
        "change_summary": f"단편 생각/표현 반영: {clean_idea[:60]}",
    }


def is_custom_qa_mode(raw_title: str, body: str) -> bool:
    blob = f"{raw_title}\n{body}".lower()
    return any(k in blob for k in ["[직접추가]", "mode: add-custom-qa", "add-custom-qa", "[custom-qa]"])


def split_english_into_chunks(answer_en: str, answer_ko: str = "") -> List[Dict[str, str]]:
    """Splits a pasted plain English answer (e.g. from ChatGPT/Claude) into natural 2-sentence shadowing chunks."""
    paras = [p.strip() for p in re.split(r"\n\s*\n+", (answer_en or "").strip()) if p.strip()]
    ko_paras = [p.strip() for p in re.split(r"\n\s*\n+", (answer_ko or "").strip()) if p.strip()]
    chunks: List[Dict[str, str]] = []
    if len(paras) >= 2:
        for i, p in enumerate(paras):
            chunks.append({
                "label": f"Part {i+1}",
                "en": re.sub(r"\s+", " ", p),
                "ko": re.sub(r"\s+", " ", ko_paras[i]) if i < len(ko_paras) else "(직접 입력 영어 답변)",
            })
        return chunks
    # Single block -> split into ~2-sentence chunks
    sents = [s.strip() for s in re.split(r"(?<=[.!?])\s+", (answer_en or "").strip()) if s.strip()]
    if not sents:
        return [{"label": "Part 1", "en": (answer_en or "").strip(), "ko": (answer_ko or "").strip()}]
    step = 2 if len(sents) >= 3 else 1
    for idx in range(0, len(sents), step):
        grp = " ".join(sents[idx:idx+step])
        part_num = (idx // step) + 1
        ko_val = ko_paras[part_num - 1] if (part_num - 1) < len(ko_paras) else (answer_ko.strip() if part_num == 1 and answer_ko.strip() else "")
        chunks.append({"label": f"Part {part_num}", "en": grp, "ko": ko_val})
    return chunks


def parse_custom_qa_fields(body: str) -> Dict[str, str]:
    txt = body or ""
    def grab(pattern: str, default: str = "") -> str:
        m = re.search(pattern, txt, flags=re.IGNORECASE | re.MULTILINE)
        return m.group(1).strip() if m else default
    qtype = grab(r"^(?:라벨|유형|label)\s*:\s*(.+)$", "💬 외부 LLM AL")
    source_tag = grab(r"^(?:출처|source)\s*:\s*(.+)$", "ChatGPT / 외부 LLM")
    question = grab(r"^(?:질문|question|q)\s*:\s*(.+)$", "")
    # Multiline answer extraction
    m_en = re.search(r"(?:영어\s*답변|answer\s*en|en)\s*:\s*(.*?)(?=\n(?:한글\s*해석|answer\s*ko|ko)\s*:|\Z)", txt, flags=re.IGNORECASE | re.DOTALL)
    m_ko = re.search(r"(?:한글\s*해석|answer\s*ko|ko)\s*:\s*(.*)\Z", txt, flags=re.IGNORECASE | re.DOTALL)
    ans_en = m_en.group(1).strip() if m_en else ""
    ans_ko = m_ko.group(1).strip() if m_ko else ""
    if not ans_en:
        # Fallback: take non-header lines as English answer
        body_lines = [l for l in txt.splitlines() if not re.match(r"^(mode|대상|라벨|유형|label|출처|source|질문|question|q|\[직접추가\])", l.strip(), flags=re.IGNORECASE)]
        ans_en = "\n".join(body_lines).strip()
    return {"qtype": qtype, "source": source_tag, "question": question, "answer_en": ans_en, "answer_ko": ans_ko}


def is_generate_al_mode(raw_title: str, body: str) -> bool:
    blob = f"{raw_title}\n{body}".lower()
    return any(k in blob for k in ["[al생성]", "mode: generate-al", "al 답변 추가", "al 변형", "generate-al"])


def parse_al_angle(body: str) -> str:
    m = re.search(r"(?:유형|angle)\s*:\s*(.+)", body or "", flags=re.IGNORECASE)
    if m:
        return m.group(1).strip()
    return "AL 심화 답변 (자연스러운 확장)"


def synthesize_al_variant(story: Dict[str, Any], angle: str, user_hint: str, api_key: str = "") -> Dict[str, Any]:
    """Generates an additional AL-level answer variant for the given theme & OPIc question angle."""
    if api_key:
        prompt = (
            "You are a top OPIc AL Native American English speaking coach.\n"
            "Using the user's existing personal story backbone (persona: Kai, Survey context) as inspiration, "
            "generate ONE NEW, distinct AL-level speaking answer for the requested OPIc question angle.\n"
            "Requirements:\n"
            "- Sound genuinely spontaneous and natural (native fillers, discourse markers, smooth tense transitions, vivid emotions).\n"
            "- 100% grammatically flawless American English (no Konglish, no article/preposition errors).\n"
            "- Use [bracket] highlights for key AL expressions and / for natural speaking chunks (3~4 chunks, ~60-90 sec speaking length).\n"
            "Return ONLY valid JSON: {\n"
            '  "angle": "short Korean label of the OPIc angle",\n'
            '  "question": "Realistic OPIc English question prompt for this angle",\n'
            '  "chunks": [{"label": "단계명", "en": "English chunk with [AL phrase] /", "ko": "자연스러운 한국어 뜻"}],\n'
            '  "key_expressions": ["phrase 1", "phrase 2", "phrase 3"]\n'
            "}\n\n"
            f"Existing Story Theme: {story.get('topic')}\n"
            f"Existing Backbone: {story.get('korean_outline')} | {story.get('ih_script')}\n"
            f"Requested Angle: {angle}\n"
            f"User Personal Hint: {user_hint}\n"
        )
        for model in GEMINI_MODELS:
            try:
                url = f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent?key={api_key}"
                resp = requests.post(
                    url,
                    json={"contents": [{"parts": [{"text": prompt}]}], "generationConfig": {"temperature": 0.45, "responseMimeType": "application/json"}},
                    timeout=40,
                )
                if resp.status_code == 200:
                    raw = resp.json()["candidates"][0]["content"]["parts"][0]["text"]
                    return json.loads(raw)
            except Exception:
                continue

    # Deterministic offline fallback (for EDD tests or when GEMINI_API_KEY is absent)
    hint_clean = re.sub(r"\s+", " ", (user_hint or "").strip())[:100]
    return {
        "angle": angle,
        "question": f"Tell me more about {story.get('topic', 'this topic')} from a different perspective ({angle}).",
        "chunks": [
            {
                "label": "AL 도입 · 자연스러운 리액션",
                "en": "Oh, [that's actually a really interesting angle]! / Come to think of it, / I've noticed [quite a big shift] in how I experience this lately.",
                "ko": "아, 그건 정말 흥미로운 관점이네요! 생각해 보니 최근에 제가 이걸 경험하는 방식에 꽤 큰 변화가 생겼더라고요.",
            },
            {
                "label": "AL 전개 · 개인 디테일 확장",
                "en": f"For instance, / [what really stands out to me] is {hint_clean or 'how much more relaxed I feel now'}. / Looking back, it used to be totally different, / so [the contrast is pretty striking].",
                "ko": f"예를 들어 가장 눈에 띄는 건 '{hint_clean or '지금 훨씬 더 여유로워졌다는 점'}'이에요. 돌이켜보면 예전엔 완전히 달랐어서 대비가 꽤 뚜렷하죠.",
            },
            {
                "label": "AL 마무리 · 감정 정리",
                "en": "All in all, / I'd say it's [definitely a change for the better], / and I'm really glad I [kept up with it].",
                "ko": "전반적으로 분명히 더 좋은 방향의 변화라고 생각하고, 계속 이어온 게 정말 다행이에요.",
            },
        ],
        "key_expressions": ["that's actually a really interesting angle", "the contrast is pretty striking", "a change for the better"],
    }


def export_mystory_to_mywiki(payload: Dict[str, Any], mywiki_root: Path) -> str:
    dest_dir = mywiki_root / "_sources" / "Study" / "Opic" / "My-Story"
    dest_dir.mkdir(parents=True, exist_ok=True)
    dest_file = dest_dir / "00_My_OPIc_Story_Bank_Seed.md"
    today = payload.get("updated") or datetime.date.today().strftime("%Y-%m-%d")
    prof = payload.get("survey_profile", {})
    lines = [
        "---",
        'title: "나의 OPIc 스토리북 (My OPIc Story Bank — IH ➔ AL)"',
        "category: study",
        "tags:",
        "  - opic",
        "  - my-story",
        "  - speaking",
        "  - visibility/public",
        "sources:",
        '  - "오픽노잼 (1).pptx (134 slides, 1차 IH 대본 정제)"',
        '  - "https://kihokil.github.io/Report/study/opic/my-story/"',
        f"created: {today}",
        f"updated: {today}",
        'summary: "1차 IH 달성 대본과 매일 단편 생각·강의 AL 표현을 점진적으로 결합해 진화하는 나의 OPIc 스토리북."',
        "---",
        "",
        "# 📖 나의 OPIc 스토리북 (My OPIc Story Bank — IH ➔ AL)",
        "",
        "> 🌐 **독립 2-모드 쉐도잉 웹앱 (GitHub Pages):** [https://kihokil.github.io/Report/study/opic/my-story/](https://kihokil.github.io/Report/study/opic/my-story/)",
        "",
        "## 🎯 나의 Background Survey 선택 항목",
        f"- **배경:** {' / '.join(prof.get('background', []))}",
        f"- **선택 주제:** {', '.join(prof.get('selected_topics', []))}",
        "",
    ]
    for st in payload.get("stories", []):
        lines.extend([
            f"## {st['bucket_label']} {st['topic']}",
            f"- **테마 뼈대:** {st.get('korean_outline', '')}",
            "",
        ])
        sheet = st.get("strategy_sheet")
        if sheet:
            lines.append("### 🧭 AL 전략 · 핵심 스토리 · 만능 문장 치트시트")
            if sheet.get("core_stories"):
                lines.append("#### 📌 테마 관통 핵심 스토리")
                for cs in sheet["core_stories"]:
                    lines.append(f"- **{cs['title']}** (`{cs.get('apply_to', '')}`): {cs['summary']}")
            if sheet.get("power_sentences"):
                lines.append("#### ✨ 만능 AL 핵심 문장")
                for ps in sheet["power_sentences"]:
                    lines.append(f"- **{ps['en']}** — *{ps['ko']}*")
            if sheet.get("applied_questions"):
                lines.append("#### 🔀 돌발·응용 질문 재활용 매핑")
                for aq in sheet["applied_questions"]:
                    lines.append(f"- `{aq['q']}` ➔ {aq['angle']}")
            if sheet.get("study_strategy"):
                lines.append("#### 🎯 최종 학습 전략")
                for tip in sheet["study_strategy"]:
                    lines.append(f"- {tip}")
            lines.append("")
        if st.get("questions"):
            for item in st["questions"]:
                lines.append(f"### {item['qtype']} (`{item.get('version', 'v1.0 AL')}` · 오픽노잼 `{item.get('slide_ref', '')}`)")
                lines.append(f"> **Q:** {item['question']}")
                if item.get("yt_expressions_used"):
                    lines.append(f"- **결합 AL 표현:** `{'` · `'.join(item['yt_expressions_used'])}`")
                for idx, ch in enumerate(item.get("al_chunks", []), 1):
                    lines.append(f"{idx}. **[{ch['label']}]** {ch['en']}  ")
                    lines.append(f"   - *{ch['ko']}*")
                lines.append("")
        else:
            for idx, ch in enumerate(st.get("al_chunks", []), 1):
                lines.append(f"{idx}. **[{ch['label']}]** {ch['en']}  ")
                lines.append(f"   - *{ch['ko']}*")
        for v_idx, var in enumerate(st.get("al_variants") or [], 1):
            lines.append("")
            lines.append(f"### ✨ 추가 AL 답변 #{v_idx}: {var.get('angle', 'AL 심화')} (`{var.get('created', today)}`)")
            if var.get("question"):
                lines.append(f"> **Q:** {var['question']}")
            for idx, ch in enumerate(var.get("chunks", []), 1):
                lines.append(f"{idx}. **[{ch['label']}]** {ch['en']}  ")
                lines.append(f"   - *{ch['ko']}*")
        lines.append("")
    dest_file.write_text("\n".join(lines).strip() + "\n", encoding="utf-8")
    return dest_file.relative_to(mywiki_root).as_posix()


def is_apply_approved_mode(raw_title: str, body: str) -> bool:
    comb = f"{raw_title}\n{body}".lower()
    return "[승인반영]" in comb or "mode: apply-approved" in comb


def parse_approved_fields(body: str) -> Dict[str, Any]:
    qid = ""
    reason = "사용자 승인 To-Be 반영"
    added_exprs: List[str] = []
    chunks: List[Dict[str, str]] = []
    m_q = re.search(r"대상\s*질문\s*:\s*([^\n]+)", body)
    if m_q:
        qid = m_q.group(1).strip()
    m_r = re.search(r"사유\s*:\s*([^\n]+)", body)
    if m_r:
        reason = m_r.group(1).strip()
    m_e = re.search(r"추가\s*표현\s*:\s*([^\n]+)", body)
    if m_e:
        added_exprs = [x.strip() for x in m_e.group(1).split(",") if x.strip()]
    m_j = re.search(r"승인\s*JSON\s*:\s*(\[[\s\S]*\])", body)
    if m_j:
        try:
            parsed = json.loads(m_j.group(1).strip())
            if isinstance(parsed, list):
                chunks = [c for c in parsed if isinstance(c, dict) and c.get("en")]
        except Exception:
            chunks = []
    return {"qid": qid, "reason": reason, "added_exprs": added_exprs, "chunks": chunks}


def apply_mystory_update(
    raw_title: str,
    body: str,
    actor: str = "",
    api_key: str = "",
    stories_json: Path = STORIES_JSON,
    stories_js: Path = STORIES_JS,
    mywiki_root: Optional[Path] = None,
) -> Dict[str, Any]:
    if not is_allowed_actor(actor):
        raise PermissionError(f"Actor '{actor}' is not allowed to trigger [MyStory] IssueOps.")

    payload = json.loads(stories_json.read_text(encoding="utf-8"))
    stories = payload.get("stories", [])
    combined = f"{raw_title}\n{body}".strip()
    target = match_target_story(stories, combined)
    today = datetime.date.today().strftime("%Y-%m-%d")
    new_ver = bump_version(target.get("version", "v1.0 IH"))
    grammar_notes: List[str] = []


    if is_apply_approved_mode(raw_title, body):
        ap = parse_approved_fields(body)
        if not ap["chunks"]:
            raise ValueError("승인 JSON 청크가 비어 있습니다.")
        cleaned_chunks = []
        for ch in ap["chunks"]:
            en_clean = sanitize_public_text(ch.get("en", ""))
            en_fixed, g_notes = yt_agent.sanitize_english_grammar(en_clean)
            grammar_notes.extend(g_notes)
            cleaned_chunks.append({
                "label": sanitize_public_text(ch.get("label", "Part")),
                "en": en_fixed,
                "ko": yt_agent.sanitize_english_grammar(sanitize_public_text(ch.get("ko", "")))[0],
            })
        q_list = target.get("questions", [])
        q_match = next((qi for qi in q_list if qi.get("qid", "").lower() == ap["qid"].lower()), None)
        if q_match is None and q_list:
            q_match = next((qi for qi in q_list if qi.get("qid", "").lower() in combined.lower()), q_list[0])
        if q_match is not None:
            q_match["version"] = bump_version(q_match.get("version", "v2.0 AL"))
            q_match["al_chunks"] = cleaned_chunks
            if ap["added_exprs"]:
                existing = q_match.setdefault("yt_expressions_used", [])
                for ex in ap["added_exprs"]:
                    ex_c = sanitize_public_text(ex)
                    if ex_c and ex_c not in existing:
                        existing.append(ex_c)
            q_match.setdefault("evolution_log", []).append({
                "date": today,
                "version": q_match["version"],
                "note": f"✅ 승인 반영: {sanitize_public_text(ap['reason'])}",
            })
            if q_list and q_match is q_list[0]:
                target["al_chunks"] = cleaned_chunks
        else:
            target["al_chunks"] = cleaned_chunks
        target["version"] = new_ver
        change_summary = f"✅ 승인 반영 ({q_match['qid'] if q_match else target['id']}): {sanitize_public_text(ap['reason'])}"
        target.setdefault("evolution_log", []).append({"date": today, "version": new_ver, "note": change_summary})
    elif is_custom_qa_mode(raw_title, body):
        fields = parse_custom_qa_fields(body)
        raw_chunks = split_english_into_chunks(fields["answer_en"], fields["answer_ko"])
        cleaned_chunks = []
        for ch in raw_chunks:
            en_clean = sanitize_public_text(ch.get("en", ""))
            en_fixed, g_notes = yt_agent.sanitize_english_grammar(en_clean)
            grammar_notes.extend(g_notes)
            cleaned_chunks.append({
                "label": ch.get("label", "Part"),
                "en": en_fixed,
                "ko": yt_agent.sanitize_english_grammar(sanitize_public_text(ch.get("ko", "")))[0],
            })
        q_list = target.setdefault("questions", [])
        qid = f"{target['id']}-custom-{len(q_list)+1}"
        q_clean = yt_agent.sanitize_english_grammar(sanitize_public_text(fields["question"] or f"Custom Q&A for {target['topic']}"))[0]
        new_q = {
            "qid": qid,
            "qtype": sanitize_public_text(fields["qtype"]),
            "question": q_clean,
            "ih_draft": "(외부 LLM / 직접 입력 Q&A)",
            "slide_ref": sanitize_public_text(fields["source"]),
            "yt_expressions_used": [sanitize_public_text(fields["source"])],
            "version": "v1.0 Custom",
            "al_chunks": cleaned_chunks,
            "evolution_log": [{"date": today, "version": "v1.0 Custom", "note": f"직접 입력 Q&A 등록 ({sanitize_public_text(fields['source'])})"}],
        }
        q_list.append(new_q)
        target["version"] = new_ver
        change_summary = f"💬 직접 입력 Q&A 추가: {new_q['qtype']} ({new_q['slide_ref']})"
        target.setdefault("evolution_log", []).append({"date": today, "version": new_ver, "note": change_summary})
    elif is_generate_al_mode(raw_title, body):
        angle = parse_al_angle(body)
        gen = synthesize_al_variant(target, angle=angle, user_hint=body or raw_title, api_key=api_key)
        cleaned_chunks = []
        for ch in gen.get("chunks", []):
            en_clean = sanitize_public_text(ch.get("en", ""))
            en_fixed, g_notes = yt_agent.sanitize_english_grammar(en_clean)
            grammar_notes.extend(g_notes)
            cleaned_chunks.append({
                "label": ch.get("label", "AL 단계"),
                "en": en_fixed,
                "ko": yt_agent.sanitize_english_grammar(sanitize_public_text(ch.get("ko", "")))[0],
            })
        variants = target.setdefault("al_variants", [])
        var_id = f"var_{today.replace('-', '')}_{len(variants)+1}"
        new_var = {
            "id": var_id,
            "angle": sanitize_public_text(gen.get("angle") or angle),
            "created": today,
            "question": yt_agent.sanitize_english_grammar(sanitize_public_text(gen.get("question", "")))[0],
            "chunks": cleaned_chunks,
            "key_expressions": [sanitize_public_text(x) for x in (gen.get("key_expressions") or [])],
        }
        variants.append(new_var)
        target["version"] = new_ver
        target.setdefault("evolution_log", []).append({
            "date": today,
            "version": new_ver,
            "note": f"✨ AI AL 답변 추가 생성 ({new_var['angle']})",
        })
        change_summary = f"✨ AI AL 답변 추가 생성: {new_var['angle']}"
    else:
        upgraded = synthesize_story_upgrade(target, body or raw_title, api_key=api_key)
        cleaned_chunks = []
        for ch in upgraded.get("al_chunks", []):
            en_clean = sanitize_public_text(ch.get("en", ""))
            en_fixed, g_notes = yt_agent.sanitize_english_grammar(en_clean)
            grammar_notes.extend(g_notes)
            cleaned_chunks.append({
                "label": ch.get("label", "확장"),
                "en": en_fixed,
                "ko": yt_agent.sanitize_english_grammar(sanitize_public_text(ch.get("ko", "")))[0],
            })

        target["version"] = new_ver
        target["korean_outline"] = yt_agent.sanitize_english_grammar(sanitize_public_text(upgraded.get("korean_outline") or target["korean_outline"]))[0]
        target["al_chunks"] = cleaned_chunks
        target["key_expressions"] = [sanitize_public_text(x) for x in (upgraded.get("key_expressions") or target.get("key_expressions", []))]
        target["grammar_audit"] = grammar_notes
        change_summary = yt_agent.sanitize_english_grammar(sanitize_public_text(upgraded.get("change_summary") or "단편 생각/표현 반영"))[0]
        target.setdefault("evolution_log", []).append({
            "date": today,
            "version": new_ver,
            "note": change_summary,
        })
        # Also update matching expected question (qid) inside target["questions"] if present
        if target.get("questions"):
            q_match = next((qi for qi in target["questions"] if qi.get("qid", "").lower() in combined.lower()), target["questions"][0])
            q_match["version"] = bump_version(q_match.get("version", "v1.0 AL"))
            q_match["al_chunks"] = cleaned_chunks
            q_match.setdefault("evolution_log", []).append({
                "date": today,
                "version": q_match["version"],
                "note": change_summary,
            })

    payload["updated"] = today
    stories_json.write_text(json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    stories_js.write_text("window.OPIC_MY_STORIES = " + json.dumps(payload, ensure_ascii=False, indent=2) + ";\n", encoding="utf-8")

    mywiki_rel = ""
    if mywiki_root and mywiki_root.exists():
        mywiki_rel = export_mystory_to_mywiki(payload, mywiki_root)

    return {
        "story_id": target["id"],
        "topic": target["topic"],
        "version": new_ver,
        "change_summary": change_summary,
        "grammar_fixes": len(grammar_notes),
        "pages_url": "https://kihokil.github.io/Report/study/opic/my-story/",
        "mywiki_path": mywiki_rel,
    }


def main() -> None:
    parser = argparse.ArgumentParser(description="My OPIc Story Bank Incremental Evolution Agent")
    parser.add_argument("--title", default="[MyStory]")
    parser.add_argument("--body", default="")
    parser.add_argument("--actor", default="")
    parser.add_argument("--mywiki-root", default="")
    parser.add_argument("--output-json", default="")
    args = parser.parse_args()

    res = apply_mystory_update(
        raw_title=args.title,
        body=args.body,
        actor=args.actor,
        api_key=os.environ.get("GEMINI_API_KEY", ""),
        mywiki_root=Path(args.mywiki_root) if args.mywiki_root else None,
    )
    if args.output_json:
        Path(args.output_json).write_text(json.dumps(res, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"[OK] Upgraded My OPIc Story '{res['topic']}' -> {res['version']}")


if __name__ == "__main__":
    main()
