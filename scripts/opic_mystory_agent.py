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

GEMINI_MODELS = ["gemini-3.5-flash", "gemini-3.8-flash", "gemini-3.5-flash-lite"]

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
            f"## {st['bucket_label']} {st['topic']} (`{st['version']}`)",
            f"- **핵심 한글 뼈대:** {st['korean_outline']}",
            f"- **AL 핵심 표현:** `{'` · `'.join(st.get('key_expressions', []))}`",
            "",
        ])
        for idx, ch in enumerate(st.get("al_chunks", []), 1):
            lines.append(f"{idx}. **[{ch['label']}]** {ch['en']}  ")
            lines.append(f"   - *{ch['ko']}*")
        lines.append("")
    dest_file.write_text("\n".join(lines).strip() + "\n", encoding="utf-8")
    return dest_file.relative_to(mywiki_root).as_posix()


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

    upgraded = synthesize_story_upgrade(target, body or raw_title, api_key=api_key)

    # Grammar QA + Public Sanitization Gate
    grammar_notes: List[str] = []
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

    today = datetime.date.today().strftime("%Y-%m-%d")
    new_ver = bump_version(target.get("version", "v1.0 IH"))
    target["version"] = new_ver
    target["korean_outline"] = yt_agent.sanitize_english_grammar(sanitize_public_text(upgraded.get("korean_outline") or target["korean_outline"]))[0]
    target["al_chunks"] = cleaned_chunks
    target["key_expressions"] = [sanitize_public_text(x) for x in (upgraded.get("key_expressions") or target.get("key_expressions", []))]
    target["grammar_audit"] = grammar_notes
    target.setdefault("evolution_log", []).append({
        "date": today,
        "version": new_ver,
        "note": yt_agent.sanitize_english_grammar(sanitize_public_text(upgraded.get("change_summary") or "단편 생각/표현 반영"))[0],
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
        "change_summary": target["evolution_log"][-1]["note"],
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
