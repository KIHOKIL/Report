#!/usr/bin/env python3
"""
OPIc YouTube Study & Enhanced Shadowing Page Automation Agent (scripts/opic_youtube_agent.py)
=============================================================================================
Triggered by GitHub Mobile App IssueOps (`[OPIc]` + YouTube URL) or CLI:
1. Extracts YouTube video ID, metadata, and Korean/English transcript (yt-dlp + youtube-transcript-api fallback)
2. Synthesizes structured OPIc AL/IH study data via Gemini REST API (with strict timeout & model fallback)
3. Generates:
   - `study/opic/<YYYY-MM-DD>_<slug>/data.json`
   - `study/opic/<YYYY-MM-DD>_<slug>/notes.md`
   - `study/opic/<YYYY-MM-DD>_<slug>/index.html` (Enhanced 6-Feature Shadowing Trainer)
4. Updates `study/opic/catalog.json`, regenerates `study/opic/index.html`, and updates root `index.html` stats.
"""

import os
import re
import sys
import html
import json
import argparse
import datetime
import tempfile
from pathlib import Path
from typing import Any, Dict, List, Optional, Tuple

import requests

REPO_ROOT = Path(__file__).resolve().parent.parent
OPIC_ROOT = REPO_ROOT / "study" / "opic"
LESSONS_ROOT = OPIC_ROOT / "lessons"
CATALOG_PATH = OPIC_ROOT / "catalog.json"

GEMINI_MODEL_CANDIDATES = [
    "gemini-3.5-flash",
    "gemini-3.8-flash",
    "gemini-3.5-flash-lite",
]


def is_allowed_actor(actor: str) -> bool:
    """Owner-only security guard for public repo IssueOps."""
    a = (actor or "").strip().lower()
    if not a:
        return True  # local CLI run
    return a in ("kihokil", "github-actions[bot]")


def should_handle_opic_issue(title: str, labels: Optional[List[str]] = None) -> bool:
    t = (title or "").strip()
    lbls = [l.lower() for l in (labels or [])]
    if "opic" in lbls or "study-opic" in lbls:
        return True
    return bool(re.match(r"^\[(opic|오픽|영어|study)\]", t, flags=re.IGNORECASE))


def extract_youtube_url_and_id(text: str) -> Tuple[str, str]:
    if not text:
        return "", ""
    patterns = [
        r"(https?://(?:www\.)?youtu\.be/([A-Za-z0-9_-]{11})(?:[^\s)\]]*)?)",
        r"(https?://(?:www\.|m\.)?youtube\.com/watch\?[^\s)\]]*v=([A-Za-z0-9_-]{11})(?:[^\s)\]]*)?)",
        r"(https?://(?:www\.|m\.)?youtube\.com/(?:shorts|live|embed)/([A-Za-z0-9_-]{11})(?:[^\s)\]]*)?)",
    ]
    for pat in patterns:
        m = re.search(pat, text)
        if m:
            return m.group(1), m.group(2)
    return "", ""


def find_duplicate_video_id(video_id: str, catalog: Optional[Dict[str, Any]] = None) -> Optional[Dict[str, Any]]:
    """Checks if a YouTube 11-char video_id is already registered in catalog.json."""
    vid = (video_id or "").strip()
    if not vid:
        return None
    cat = catalog if catalog is not None else load_catalog()
    for item in cat.get("lessons", []):
        existing_id = (item.get("youtube_id") or "").strip()
        if not existing_id and item.get("youtube_url"):
            _, existing_id = extract_youtube_url_and_id(item.get("youtube_url", ""))
        if existing_id and existing_id == vid:
            return item
    return None


GRAMMAR_RULES: List[Tuple[str, str, str]] = [
    (r"\bduring\s+([a-z]+ing)\b", r"while \1", "전치사 during + 동명사 -> 접속사 while + V-ing 교정"),
    (r"\ba\s+(unbelievable|interesting|exciting|amazing|awesome|awful|honest|hour|hours|app|exam|experience|important|issue|idea|opportunity|episode|umbrella|accident|appointment)\b", r"an \1", "모음 발음 앞 부정관사 a -> an 교정"),
    (r"\bA\s+(unbelievable|interesting|exciting|amazing|awesome|awful|honest|hour|hours|app|exam|experience|important|issue|idea|opportunity|episode|umbrella|accident|appointment)\b", r"An \1", "모음 발음 앞 부정관사 A -> An 교정"),
    (r"\ban\s+(university|unique|useful|usual|user|unit|european|one-time)\b", r"a \1", "자음 발음 앞 부정관사 an -> a 교정"),
    (r"\bAn\s+(university|unique|useful|usual|user|unit|european|one-time)\b", r"A \1", "자음 발음 앞 부정관사 An -> A 교정"),
    (r"\bdidn['’]t\s+went\b", "didn't go", "조동사 didn't 뒤 과거형 -> 동사원형(go) 교정"),
    (r"\bdidn['’]t\s+ate\b", "didn't eat", "조동사 didn't 뒤 과거형 -> 동사원형(eat) 교정"),
    (r"\bdidn['’]t\s+saw\b", "didn't see", "조동사 didn't 뒤 과거형 -> 동사원형(see) 교정"),
    (r"\bdidn['’]t\s+had\b", "didn't have", "조동사 didn't 뒤 과거형 -> 동사원형(have) 교정"),
    (r"\bI\s+was\s+go\b", "I went", "be + 동사원형 오류(I was go) -> I went 교정"),
    (r"\bdiscuss\s+about\b", "discuss", "타동사 discuss 뒤 불필요한 about 제거"),
    (r"\bmarry\s+with\b", "marry", "타동사 marry 뒤 불필요한 with 제거"),
    (r"\bmore\s+better\b", "much better", "이중 비교급 more better -> much better 교정"),
    (r"\binformations\b", "information", "불가산명사 informations -> information 교정"),
    (r"\badvices\b", "advice", "불가산명사 advices -> advice 교정"),
    (r"\bequipments\b", "equipment", "불가산명사 equipments -> equipment 교정"),
]


def sanitize_english_grammar(text: str) -> Tuple[str, List[str]]:
    """Deterministic Pass-1 grammar fixer for common spoken/LLM/transcript errors."""
    if not text:
        return text, []
    fixed = text
    notes: List[str] = []
    for pat, repl, desc in GRAMMAR_RULES:
        new_fixed, cnt = re.subn(pat, repl, fixed, flags=re.IGNORECASE if pat.startswith((r"\bduring", r"\bdidn", r"\bdiscuss", r"\bmarry", r"\bmore", r"\binformations", r"\badvices", r"\bequipments")) else 0)
        if cnt > 0 and new_fixed != fixed:
            notes.append(f"{desc} ({cnt}건)")
            fixed = new_fixed
    fixed = re.sub(r"  +", " ", fixed).strip()
    return fixed, notes


def run_grammar_qa_gate(data: Dict[str, Any], use_gemini: bool = False) -> Dict[str, Any]:
    """2-Pass Grammar QA Gate over all English questions, combo chunks, and AL cards."""
    audit_log: List[str] = []
    for combo in data.get("combos", []):
        if combo.get("question"):
            q_fixed, q_notes = sanitize_english_grammar(combo["question"])
            combo["question"] = q_fixed
            for n in q_notes:
                audit_log.append(f"[{combo.get('id', 'combo')} Q] {n}")
        for idx, ch in enumerate(combo.get("chunks", []), 1):
            if ch.get("en"):
                e_fixed, e_notes = sanitize_english_grammar(ch["en"])
                ch["en"] = e_fixed
                for n in e_notes:
                    audit_log.append(f"[{combo.get('id', 'combo')}#{idx}] {n}")
    for idx, card in enumerate(data.get("cards", []), 1):
        if card.get("good"):
            g_fixed, g_notes = sanitize_english_grammar(card["good"])
            card["good"] = g_fixed
            for n in g_notes:
                audit_log.append(f"[Card#{idx}] {n}")

    # Optional Pass-2: Gemini Native AL Grammar Critic (only when GEMINI_API_KEY is available)
    api_key = os.environ.get("GEMINI_API_KEY", "").strip()
    if use_gemini and api_key and data.get("combos"):
        try:
            payload_items = []
            for c in data.get("combos", []):
                payload_items.append({"id": f"{c.get('id')}_q", "text": c.get("question", "")})
                for i, ch in enumerate(c.get("chunks", [])):
                    payload_items.append({"id": f"{c.get('id')}_c{i}", "text": ch.get("en", "")})
            prompt = (
                "You are a strict native American English OPIc AL grammar editor.\n"
                "Inspect each English string below ONLY for real grammatical errors (subject-verb agreement, wrong preposition, article a/an error, broken tense, Konglish). "
                "Preserve ALL [bracket] highlights and / chunk slashes verbatim.\n"
                "Return ONLY valid JSON: {\"fixes\": [{\"id\": \"...\", \"corrected\": \"...\", \"reason\": \"short Korean reason\"}]}. "
                "If all strings are grammatically sound, return {\"fixes\": []}.\n"
                + json.dumps(payload_items, ensure_ascii=False)
            )
            url = f"https://generativelanguage.googleapis.com/v1beta/models/{GEMINI_MODEL_CANDIDATES[0]}:generateContent?key={api_key}"
            resp = requests.post(
                url,
                json={"contents": [{"parts": [{"text": prompt}]}], "generationConfig": {"temperature": 0.1, "responseMimeType": "application/json"}},
                timeout=35,
            )
            if resp.status_code == 200:
                raw_txt = resp.json()["candidates"][0]["content"]["parts"][0]["text"]
                parsed = json.loads(raw_txt)
                fix_map = {f["id"]: f for f in parsed.get("fixes", []) if f.get("id") and f.get("corrected")}
                for c in data.get("combos", []):
                    qk = f"{c.get('id')}_q"
                    if qk in fix_map:
                        c["question"] = fix_map[qk]["corrected"]
                        audit_log.append(f"[AI QA {qk}] {fix_map[qk].get('reason', '문법 교정')}")
                    for i, ch in enumerate(c.get("chunks", [])):
                        ck = f"{c.get('id')}_c{i}"
                        if ck in fix_map:
                            ch["en"] = fix_map[ck]["corrected"]
                            audit_log.append(f"[AI QA {ck}] {fix_map[ck].get('reason', '문법 교정')}")
        except Exception as exc:
            audit_log.append(f"[AI QA fallback] Pass-1 규칙 검증 완료 (Pass-2 skipped: {type(exc).__name__})")

    data["grammar_audit"] = audit_log
    return data


EXPRESSION_FUNCTIONS = [
    ("도입·필러", ["honest", "well", "let me think", "come to mind", "pops into", "actually", "you know", "guess", "first thing", "tough question", "start", "도입", "필러", "오프닝", "생각"]),
    ("감정·묘사", ["frustrated", "nervous", "thrilled", "awesome", "incredible", "unbelievable", "vibe", "mood", "stress", "comfort", "relax", "enjoy", "love", "감정", "묘사", "기분", "분위기", "힐링"]),
    ("과거·경험", ["other day", "back then", "back in", "ended up", "overslept", "remember", "used to", "last time", "memorable", "happened", "과거", "경험", "회상", "시제", "결국"]),
    ("비교·변화", ["compared", "change", "different", "these days", "nowadays", "before", "trend", "grow", "switch", "비교", "변화", "요즘", "예전"]),
    ("돌발·위기탈출", ["nothing really", "never really", "harder than", "not really into", "haven't really", "anyway", "long story short", "excuse", "돌발", "위기", "거절", "전환", "모르", "마감", "마무리"]),
]


def classify_expression_function(card: Dict[str, Any], topic: str = "") -> str:
    blob = f"{card.get('good', '')} {card.get('bad', '')} {card.get('note', '')} {topic}".lower()
    for func_name, kws in EXPRESSION_FUNCTIONS:
        if any(k in blob for k in kws):
            return func_name
    return "주제 특화"


def collect_overall_expressions(catalog: Optional[Dict[str, Any]] = None) -> List[Dict[str, Any]]:
    """Aggregates & deduplicates all AL expression cards across every registered OPIc lesson."""
    cat = catalog if catalog is not None else load_catalog()
    seen = set()
    items: List[Dict[str, Any]] = []
    for lesson in cat.get("lessons", []):
        folder = lesson.get("folder", "")
        dp = LESSONS_ROOT / folder / "data.json"
        if not dp.exists():
            continue
        data = json.loads(dp.read_text(encoding="utf-8"))
        topic = data.get("topic", lesson.get("topic", ""))
        title = data.get("title", lesson.get("title", ""))
        for card in data.get("cards", []):
            good = (card.get("good") or "").strip()
            if not good:
                continue
            norm = re.sub(r"[^a-z0-9]+", " ", good.lower()).strip()
            if not norm or norm in seen:
                continue
            seen.add(norm)
            items.append({
                "id": f"expr_{len(items)+1:03d}",
                "good": good,
                "bad": (card.get("bad") or "").strip(),
                "note": (card.get("note") or "").strip(),
                "func": classify_expression_function(card, topic),
                "topic": topic,
                "lesson_title": title,
                "lesson_href": f"lessons/{folder}/index.html",
            })
    return items


def rebuild_overall_expressions_page(catalog: Optional[Dict[str, Any]] = None) -> Dict[str, Any]:
    """Generates study/opic/overall.json, overall_data.js, and overall.html (Overall Expression Bank + Hands-Free Trainer)."""
    cat = catalog if catalog is not None else load_catalog()
    items = collect_overall_expressions(cat)
    payload = {
        "updated": datetime.date.today().strftime("%Y-%m-%d"),
        "lesson_count": len(cat.get("lessons", [])),
        "total_expressions": len(items),
        "expressions": items,
    }
    (OPIC_ROOT / "overall.json").write_text(json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    (OPIC_ROOT / "overall_data.js").write_text(
        "window.OPIC_OVERALL_DATA = " + json.dumps(payload, ensure_ascii=False, indent=2) + ";\n",
        encoding="utf-8",
    )

    overall_html = f"""<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>OPIc Overall 표현 은행 &amp; 핸즈프리 연습실 — KIHOKIL Lab</title>
<link rel="icon" href="data:,">
<link rel="manifest" href="../../manifest.json">
<meta name="theme-color" content="#2e5bff">
<link rel="stylesheet" href="../../assets/pwa_shell.css">
<style>
  :root {{ --bg:#ffffff; --surface:#f7f6f6; --surface-2:#f4f6ff; --border:#e0e0df; --text:#201f20; --text-2:#494949; --muted:#606060; --accent:#2e5bff; --emerald:#047857; --amber:#b45309; --rose:#be123c; --font:'Pretendard','Segoe UI',system-ui,sans-serif; }}
  * {{ box-sizing:border-box; }}
  body {{ margin:0; background:var(--bg); color:var(--text); font-family:var(--font); line-height:1.6; padding-bottom:84px; }}
  a {{ color:var(--accent); text-decoration:none; }}
  .wrap {{ max-width:1100px; margin:0 auto; padding:22px 18px 40px; }}
  .nav {{ display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; padding-bottom:14px; border-bottom:1px solid var(--border); margin-bottom:22px; font-size:13.5px; }}
  .hero {{ background:var(--surface); border:1px solid var(--border); border-left:5px solid var(--accent); border-radius:12px; padding:22px; margin-bottom:20px; }}
  .kicker {{ font-size:11.5px; font-weight:700; color:var(--accent); letter-spacing:0.06em; margin-bottom:6px; }}
  h1 {{ margin:0 0 8px; font-size:clamp(22px,3.2vw,30px); }}
  .lead {{ margin:0 0 14px; color:var(--text-2); font-size:14px; }}
  .player-bar {{ display:flex; flex-wrap:wrap; gap:8px; align-items:center; background:#eef2ff; border:1px solid #c7d2fe; border-radius:10px; padding:12px 14px; margin-bottom:18px; }}
  .btn {{ border:1px solid var(--border); background:#fff; color:var(--text); border-radius:9999px; padding:8px 14px; font-size:13px; font-weight:600; cursor:pointer; font-family:inherit; }}
  .btn:hover {{ border-color:var(--accent); color:var(--accent); }}
  .btn.primary {{ background:var(--accent); color:#fff; border-color:var(--accent); }}
  .btn.danger {{ background:#fee2e2; color:var(--rose); border-color:#fecaca; }}
  .tabs {{ display:flex; gap:6px; flex-wrap:wrap; margin-bottom:14px; }}
  .tab {{ border:1px solid var(--border); background:#fff; color:var(--muted); border-radius:9999px; padding:6px 13px; font-size:12.5px; font-weight:600; cursor:pointer; font-family:inherit; }}
  .tab.active {{ background:var(--accent); color:#fff; border-color:var(--accent); }}
  .toolbar {{ display:flex; gap:10px; flex-wrap:wrap; justify-content:space-between; align-items:center; margin-bottom:16px; }}
  .search {{ padding:9px 14px; border:1px solid var(--border); border-radius:9999px; font-size:13.5px; min-width:240px; flex:1; max-width:380px; font-family:inherit; }}
  .grid {{ display:grid; grid-template-columns:repeat(auto-fill, minmax(310px, 1fr)); gap:14px; }}
  .card {{ background:#fff; border:1px solid var(--border); border-radius:10px; padding:16px; display:flex; flex-direction:column; justify-content:space-between; gap:10px; transition:border-color 0.15s; }}
  .card.playing {{ border:2px solid var(--accent); background:#f4f6ff; }}
  .c-top {{ display:flex; justify-content:space-between; align-items:center; gap:6px; font-size:11.5px; }}
  .pill {{ background:var(--surface-2); color:var(--accent); padding:2px 9px; border-radius:9999px; font-weight:700; }}
  .good {{ font-size:16px; font-weight:700; color:#0f172a; line-height:1.4; }}
  .bad {{ font-size:12.5px; color:var(--rose); text-decoration:line-through; opacity:0.85; }}
  .note {{ font-size:13px; color:var(--text-2); }}
  .c-foot {{ display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px; border-top:1px solid var(--border); padding-top:10px; }}
  .m-btn {{ border:1px solid var(--border); background:#fff; border-radius:6px; padding:4px 8px; font-size:12px; cursor:pointer; font-family:inherit; }}
  .m-btn.on-hard {{ background:#fee2e2; border-color:#fca5a5; font-weight:700; }}
  .m-btn.on-mid {{ background:#fef3c7; border-color:#fcd34d; font-weight:700; }}
  .m-btn.on-ok {{ background:#dcfce7; border-color:#86efac; font-weight:700; }}
  #now-playing {{ font-size:13px; font-weight:700; color:#1e3a8a; margin-left:auto; }}
</style>
</head>
<body>
<div class="wrap">
  <nav class="nav">
    <a href="index.html" style="font-weight:700;color:#0f172a;">← OPIc 강의 허브</a>
    <div style="display:flex;gap:12px;flex-wrap:wrap;">
      <a href="../opic-my-story/index.html" style="font-weight:700;">📖 나의 OPIc 스토리북 →</a>
      <a href="../../index.html">🏠 메인 허브</a>
    </div>
  </nav>

  <section class="hero">
    <div class="kicker">OVERALL AL EXPRESSION BANK · AUTO-AGGREGATED FROM {len(cat.get('lessons', []))} LECTURES</div>
    <h1>📚 전 강의 통합 AL 표현 은행 &amp; Overall 연습실</h1>
    <p class="lead">YouTube 강의가 추가될 때마다 모든 AL 표현이 자동 집계·중복 제거됩니다. <strong>6대 실전 기능별 필터</strong>와 <strong>🔴 모름/🟡 애매 취약 표현 집중 핸즈프리 에코 쉐도잉</strong>으로 비선택 주제 강의의 만능 표현까지 내 것으로 만드세요.</p>
  </section>

  <div class="player-bar">
    <button class="btn primary" id="btn-play-all" onclick="togglePlaylist()">▶ 현재 필터 연속 에코 쉐도잉</button>
    <button class="btn" onclick="toggleWeakOnly()" id="btn-weak">🔴 모름·🟡 애매만 보기</button>
    <label style="font-size:12.5px;font-weight:600;">속도:
      <select id="tts-rate" style="padding:4px 8px;border-radius:6px;border:1px solid #cbd5e1;">
        <option value="0.85">0.85x</option><option value="0.95" selected>0.95x</option><option value="1.05">1.05x</option>
      </select>
    </label>
    <span id="now-playing">총 {len(items)}개 표현 준비됨</span>
  </div>

  <div class="tabs" id="func-tabs"></div>

  <div class="toolbar">
    <input class="search" id="q-search" type="search" placeholder="표현, 뜻, 주제 검색 (예: ended up, 감정, 커피)..." oninput="renderCards()">
    <span id="count-badge" style="font-size:13px;color:var(--muted);font-weight:600;"></span>
  </div>

  <div class="grid" id="expr-grid"></div>
</div>

<script src="overall_data.js"></script>
<script src="../../assets/pwa_shell.js"></script>
<script>
(function(){{
  var STORE_KEY = "opic_overall_mastery_v1";
  var allItems = (window.OPIC_OVERALL_DATA && window.OPIC_OVERALL_DATA.expressions) || [];
  var mastery = {{}};
  try {{ mastery = JSON.parse(localStorage.getItem(STORE_KEY) || "{{}}"); }} catch(e) {{}}
  var activeFunc = "전체";
  var weakOnly = false;
  var playing = false;
  var playIdx = 0;
  var playTimer = null;

  var funcs = ["전체", "도입·필러", "감정·묘사", "과거·경험", "비교·변화", "돌발·위기탈출", "주제 특화"];
  var tabsEl = document.getElementById("func-tabs");
  funcs.forEach(function(fn){{
    var b = document.createElement("button");
    b.className = "tab" + (fn === "전체" ? " active" : "");
    b.textContent = fn;
    b.onclick = function(){{
      activeFunc = fn;
      document.querySelectorAll(".tab").forEach(function(t){{ t.classList.remove("active"); }});
      b.classList.add("active");
      renderCards();
    }};
    tabsEl.appendChild(b);
  }});

  function filtered(){{
    var q = (document.getElementById("q-search").value || "").trim().toLowerCase();
    return allItems.filter(function(it){{
      if(activeFunc !== "전체" && it.func !== activeFunc) return false;
      if(weakOnly && mastery[it.id] === "ok") return false;
      if(q && !(it.good + " " + it.bad + " " + it.note + " " + it.topic).toLowerCase().includes(q)) return false;
      return true;
    }});
  }}

  window.setMastery = function(id, lv){{
    mastery[id] = lv;
    try {{ localStorage.setItem(STORE_KEY, JSON.stringify(mastery)); }} catch(e) {{}}
    renderCards();
  }};

  window.toggleWeakOnly = function(){{
    weakOnly = !weakOnly;
    var btn = document.getElementById("btn-weak");
    btn.classList.toggle("danger", weakOnly);
    btn.textContent = weakOnly ? "🔴 취약 표현 필터 ON" : "🔴 모름·🟡 애매만 보기";
    renderCards();
  }};

  window.speakOne = function(text, onEnd){{
    if(!window.speechSynthesis){{ if(onEnd) onEnd(); return; }}
    window.speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(text.replace(/\\([^)]*\\)/g, "").trim());
    u.lang = "en-US";
    u.rate = parseFloat(document.getElementById("tts-rate").value || "0.95");
    if(onEnd) u.onend = onEnd;
    window.speechSynthesis.speak(u);
  }};

  window.transplantToMyStory = function(exprText, noteText){{
    if(window.openQuickCapture){{
      window.openQuickCapture("mystory", "강의 표현 이식: \\"" + exprText + "\\" (" + noteText + ") -> 내 관련 스토리에 자연스럽게 녹여줘");
    }} else {{
      location.href = "../opic-my-story/index.html";
    }}
  }};

  function stepPlay(){{
    var list = filtered();
    if(!playing || !list.length){{ stopPlaylist(); return; }}
    if(playIdx >= list.length) playIdx = 0;
    var item = list[playIdx];
    document.querySelectorAll(".card").forEach(function(c){{ c.classList.remove("playing"); }});
    var cardEl = document.getElementById("card-" + item.id);
    if(cardEl){{ cardEl.classList.add("playing"); cardEl.scrollIntoView({{behavior:"smooth", block:"center"}}); }}
    document.getElementById("now-playing").textContent = "🎧 [" + (playIdx+1) + "/" + list.length + "] " + item.good;
    window.speakOne(item.good, function(){{
      if(!playing) return;
      document.getElementById("now-playing").textContent = "🗣️ 따라 말해보세요 (3초 에코 갭)...";
      playTimer = setTimeout(function(){{
        if(!playing) return;
        playIdx++;
        stepPlay();
      }}, 3000);
    }});
  }}

  function stopPlaylist(){{
    playing = false;
    clearTimeout(playTimer);
    if(window.speechSynthesis) window.speechSynthesis.cancel();
    document.getElementById("btn-play-all").textContent = "▶ 현재 필터 연속 에코 쉐도잉";
    document.getElementById("now-playing").textContent = "연속 재생 정지됨";
    document.querySelectorAll(".card").forEach(function(c){{ c.classList.remove("playing"); }});
  }}

  window.togglePlaylist = function(){{
    if(playing){{ stopPlaylist(); return; }}
    playing = true;
    playIdx = 0;
    document.getElementById("btn-play-all").textContent = "⏹ 연속 쉐도잉 정지";
    stepPlay();
  }};

  function esc(s){{ return String(s||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"); }}

  window.renderCards = function(){{
    var list = filtered();
    document.getElementById("count-badge").textContent = "표시 중: " + list.length + " / " + allItems.length + "개";
    var grid = document.getElementById("expr-grid");
    grid.innerHTML = list.map(function(it){{
      var st = mastery[it.id] || "";
      return '<article class="card" id="card-' + it.id + '">' +
        '<div>' +
          '<div class="c-top"><span class="pill">' + esc(it.func) + '</span><a href="' + esc(it.lesson_href) + '" style="color:var(--muted);">' + esc(it.topic) + ' ↗</a></div>' +
          '<div class="good" style="margin-top:8px;">' + esc(it.good) + '</div>' +
          (it.bad ? '<div class="bad">' + esc(it.bad) + '</div>' : '') +
          '<div class="note" style="margin-top:6px;">' + esc(it.note) + '</div>' +
        '</div>' +
        '<div class="c-foot">' +
          '<div style="display:flex;gap:4px;">' +
            '<button class="m-btn" onclick="speakOne(' + JSON.stringify(it.good) + ')">🔊</button>' +
            '<button class="m-btn ' + (st==="hard"?"on-hard":"") + '" onclick="setMastery(\\'' + it.id + '\\',\\'hard\\')">🔴</button>' +
            '<button class="m-btn ' + (st==="mid"?"on-mid":"") + '" onclick="setMastery(\\'' + it.id + '\\',\\'mid\\')">🟡</button>' +
            '<button class="m-btn ' + (st==="ok"?"on-ok":"") + '" onclick="setMastery(\\'' + it.id + '\\',\\'ok\\')">🟢</button>' +
          '</div>' +
          '<button class="m-btn" style="color:var(--accent);font-weight:700;" onclick="transplantToMyStory(' + JSON.stringify(it.good) + ',' + JSON.stringify(it.note) + ')">✨ 내 스토리에 이식</button>' +
        '</div>' +
      '</article>';
    }}).join("");
  }};

  renderCards();
}})();
</script>
</body>
</html>
"""
    (OPIC_ROOT / "overall.html").write_text(overall_html, encoding="utf-8")
    return payload


def slugify_ascii(text: str, fallback: str = "opic-lesson") -> str:
    s = re.sub(r"[^a-zA-Z0-9\s-]", " ", text or "").strip().lower()
    s = re.sub(r"[\s_-]+", "-", s).strip("-")
    return s[:48] if s else fallback


def parse_vtt_to_clean_lines(vtt_text: str) -> List[str]:
    blocks = re.split(r"\n\s*\n", vtt_text)
    raw_lines: List[str] = []
    last_text = ""
    for b in blocks:
        blines = [l.strip() for l in b.splitlines() if l.strip()]
        ts_line = next((l for l in blines if "-->" in l), None)
        if not ts_line:
            continue
        ts_start = ts_line.split("-->")[0].strip().split(".")[0]
        text_lines = [
            l for l in blines
            if "-->" not in l and not l.isdigit()
            and not l.startswith(("WEBVTT", "Kind:", "Language:"))
        ]
        t = re.sub(r"<[^>]+>", "", " ".join(text_lines))
        t = re.sub(r"\s+", " ", html.unescape(t)).strip()
        if not t or t == last_text:
            continue
        if last_text and t.startswith(last_text):
            diff = t[len(last_text):].strip()
            if diff:
                raw_lines.append(f"[{ts_start}] {diff}")
            last_text = t
            continue
        raw_lines.append(f"[{ts_start}] {t}")
        last_text = t

    dedup: List[str] = []
    prev_body = ""
    for line in raw_lines:
        m = re.match(r"^\[([^\]]+)\]\s*(.*)$", line)
        if not m:
            continue
        ts, body = m.group(1), m.group(2).strip()
        if not body or (prev_body and body in prev_body):
            continue
        if prev_body and body.startswith(prev_body[: min(15, len(prev_body))]):
            if dedup:
                dedup[-1] = f"[{ts}] {body}"
            else:
                dedup.append(f"[{ts}] {body}")
            prev_body = body
            continue
        dedup.append(f"[{ts}] {body}")
        prev_body = body
    return dedup


def fetch_youtube_metadata_and_transcript(video_url: str, video_id: str) -> Dict[str, Any]:
    watch_url = f"https://www.youtube.com/watch?v={video_id}"
    meta: Dict[str, Any] = {
        "youtube_id": video_id,
        "youtube_url": f"https://youtu.be/{video_id}",
        "watch_url": watch_url,
        "raw_title": f"OPIc YouTube Lecture ({video_id})",
        "channel": "YouTube",
        "duration": "-",
        "transcript": "",
    }

    # 1. Official YouTube oEmbed API (works reliably from cloud/GitHub Actions IPs!)
    try:
        r_oe = requests.get(
            "https://www.youtube.com/oembed",
            params={"url": watch_url, "format": "json"},
            timeout=10,
        )
        if r_oe.status_code == 200:
            oe = r_oe.json()
            meta["raw_title"] = oe.get("title") or meta["raw_title"]
            meta["channel"] = oe.get("author_name") or meta["channel"]
            print(f"[oEmbed] Title='{meta['raw_title']}' | Channel='{meta['channel']}'", flush=True)
    except Exception as e:
        print(f"[WARN] oEmbed check failed: {e}", flush=True)

    # 2. Optional yt-dlp metadata/subtitles (great on residential IP; may be skipped on datacenter IP)
    try:
        import yt_dlp
        with tempfile.TemporaryDirectory() as tmpd:
            ydl_opts = {
                "skip_download": True,
                "writesubtitles": True,
                "writeautomaticsub": True,
                "subtitleslangs": ["ko-orig", "ko", "en-orig", "en"],
                "subtitlesformat": "vtt",
                "outtmpl": str(Path(tmpd) / "sub.%(ext)s"),
                "quiet": True,
                "no_warnings": True,
            }
            with yt_dlp.YoutubeDL(ydl_opts) as ydl:
                info = ydl.extract_info(watch_url, download=True)
                meta["raw_title"] = info.get("title") or meta["raw_title"]
                meta["channel"] = info.get("channel") or info.get("uploader") or meta["channel"]
                meta["duration"] = info.get("duration_string") or str(info.get("duration") or "-")
            vtts = sorted(Path(tmpd).glob("*.vtt"))
            if vtts:
                chosen = next((p for p in vtts if "ko" in p.name), vtts[0])
                clean_lines = parse_vtt_to_clean_lines(chosen.read_text(encoding="utf-8", errors="ignore"))
                meta["transcript"] = "\n".join(clean_lines)
                print(f"[yt-dlp] Extracted {len(clean_lines)} transcript lines from {chosen.name}", flush=True)
    except Exception as e:
        print(f"[INFO] yt-dlp skipped/blocked on this IP (will use Gemini direct YouTube multimodal): {str(e)[:140]}", flush=True)

    return meta


def call_gemini_rest_json(
    api_key: str,
    prompt_text: str,
    youtube_watch_url: str = "",
) -> Dict[str, Any]:
    """
    Calls Gemini REST API directly.
    When `youtube_watch_url` is supplied, uses Google's official multimodal `file_data.file_uri`
    so Gemini watches/listens to the actual YouTube video directly without datacenter IP blocks!
    """
    parts: List[Dict[str, Any]] = []
    if youtube_watch_url:
        parts.append({"file_data": {"file_uri": youtube_watch_url}})
    parts.append({"text": prompt_text})

    payload = {
        "contents": [{"parts": parts}],
        "generationConfig": {
            "temperature": 0.2,
            "responseMimeType": "application/json",
        },
    }
    candidates = list(GEMINI_MODEL_CANDIDATES)
    try:
        r_list = requests.get(
            f"https://generativelanguage.googleapis.com/v1beta/models?key={api_key}",
            timeout=10,
        )
        if r_list.status_code == 200:
            for m in r_list.json().get("models", []):
                mn = m.get("name", "").replace("models/", "")
                if "gemini" in mn and "flash" in mn and "2.5" not in mn and "2.0" not in mn and mn not in candidates:
                    candidates.append(mn)
    except Exception as e:
        print(f"[WARN] Model discovery skipped: {e}", flush=True)

    timeout_sec = 180 if youtube_watch_url else 60
    last_err = ""
    for model_name in candidates:
        url = f"https://generativelanguage.googleapis.com/v1beta/models/{model_name}:generateContent?key={api_key}"
        try:
            mode = "YouTube Multimodal" if youtube_watch_url else "Text Transcript"
            print(f"[Gemini REST] Calling {model_name} ({mode}, timeout={timeout_sec}s)...", flush=True)
            resp = requests.post(url, json=payload, timeout=timeout_sec)
            if resp.status_code != 200:
                last_err = f"HTTP {resp.status_code}: {resp.text[:220]}"
                print(f"[WARN] {model_name} failed: {last_err}", flush=True)
                continue
            raw_text = (
                resp.json().get("candidates", [{}])[0]
                .get("content", {})
                .get("parts", [{}])[0]
                .get("text", "")
                .strip()
            )
            si, ei = raw_text.find("{"), raw_text.rfind("}")
            if si != -1 and ei != -1:
                raw_text = raw_text[si : ei + 1]
            data = json.loads(raw_text)
            print(f"[Gemini REST] Success with {model_name} ({mode})!", flush=True)
            return data
        except Exception as e:
            last_err = str(e)
            print(f"[WARN] {model_name} exception: {e}", flush=True)

    raise RuntimeError(f"All Gemini REST models failed ({'multimodal' if youtube_watch_url else 'text'}): {last_err}")


def synthesize_opic_lesson_data(meta: Dict[str, Any], user_note: str = "") -> Dict[str, Any]:
    api_key = os.environ.get("GEMINI_API_KEY", "").strip()
    if not api_key:
        raise RuntimeError("GEMINI_API_KEY environment variable is required for YouTube synthesis.")

    transcript = meta.get("transcript", "").strip()
    watch_url = meta.get("watch_url") or f"https://www.youtube.com/watch?v={meta['youtube_id']}"

    transcript_section = (
        f"\n[보조 자막 텍스트]\n{transcript[:45000]}\n"
        if transcript
        else "\n[안내] 첨부된 YouTube 영상의 음성과 화면 슬라이드를 직접 시청·청취하여 실제 강의 내용만 정확히 정리하세요. 영상에 없는 가짜 주제를 절대 지어내지 마세요!\n"
    )

    prompt = f"""당신은 OPIc(오픽) AL/IH 최고 전문 튜터이자 영어 쉐도잉 커리큘럼 설계자입니다.
첨부된 YouTube OPIc 강의 영상의 실제 내용(강사 설명, 기출 질문, 모범 답변, 화면 슬라이드 표현, 발음·억양 팁, 감점 주의사항)을 빠짐없이 분석하여, 학습자가 웹앱에서 바로 **원어민 TTS 섀도잉 · 에코 반복 · 녹음 A/B 비교 · STT 발음 채점 · 플래시카드 · 퀴즈**를 훈련할 수 있는 고밀도 JSON 데이터를 생성하세요.

[영상 메타데이터]
- 공식 제목: {meta['raw_title']}
- 채널: {meta['channel']}
- 길이: {meta['duration']}
- URL: {meta['youtube_url']}
- 사용자 추가 요청: {user_note or '없음'}
{transcript_section}
[엄격 작성 규칙]
1. 반드시 **실제 영상에서 다룬 정확한 주제·강사명·기출 콤보·표현**만 정리하세요!
2. `combos`: 영상에서 다룬 기출 질문(3단 콤보면 3개, 2문제면 2개)을 각각 `chunks` 3~4개 문단으로 나누어 영상 속 강사의 핵심 표현이 녹아든 AL/IH 모범 영어 스크립트로 정리하세요.
   - `en` 문장 안의 핵심 AL 표현은 `[대괄호]`로 감싸고 (예: `[pay close attention to]`), 호흡을 끊어 읽을 곳에 ` / `를 1~2군데 넣어 섀도잉하기 좋게 만드세요.
   - 영상에서 해당 문제가 시작되는 대략적인 초 단위 시간(`yt_start`, 정수)을 기록하세요.
3. `cards`: 영상에서 강사가 다룬 콩글리시/단조 표현 → AL 원어민 업그레이드 표현 10~16개. (표현이 여러 개면 `/`로 구분 — 예: `get some rest / take a break`)
4. `pronunciations`: 영상에서 강조한 발음/억양 주의 단어 3~5개 (`word`, `ipa`, `tip`).
5. `quiz`: 영상 속 핵심 표현·시제·전략 자가점검 객관식 4~5문항 (`ans`는 0-based index).
6. `penalties`: 영상에서 강사가 강조한 감점 회피 법칙 / 핵심 체크리스트 5~7개.
7. `slug_en`: 실제 주제와 강사명이 드러나는 영문 소문자 하이픈 슬러그 (예: `fashion-al-jihye`).

반드시 아래 JSON 스키마로만 응답하세요:
{{
  "slug_en": "topic-al-instructor",
  "title": "오픽 '실제주제' 완벽 대비! AL 실전 공략",
  "topic": "실제주제 (예: 패션 / Fashion)",
  "instructor": "강사명 (예: 해커스 임지혜)",
  "target_level": "IH ~ AL",
  "duration": "{meta['duration']}",
  "summary": "실제 영상 내용 기반 핵심 요약 2문장",
  "combos": [
    {{
      "id": "q1",
      "short_tab": "Q1. 묘사",
      "badge": "Q1 · 묘사 (현재 시제)",
      "yt_start": 60,
      "question": "Actual interview question from the video",
      "tip": "영상 속 강사의 핵심 평가 포인트와 한국어 공략 팁",
      "chunks": [
        {{
          "label": "도입 · 핵심 답변",
          "en": "Natural English chunk with [key AL expression] / and pause marker.",
          "ko": "자연스러운 한글 해석"
        }}
      ]
    }}
  ],
  "cards": [
    {{"bad": "피해야 할 콩글리시/단조 표현", "good": "AL 표현 1 / AL 표현 2", "note": "활용 팁"}}
  ],
  "pronunciations": [
    {{"word": "word", "ipa": "[ipa]", "tip": "발음 주의 팁"}}
  ],
  "quiz": [
    {{"q": "1. 질문", "opts": ["보기1", "보기2", "보기3", "보기4"], "ans": 1, "exp": "정답 해설"}}
  ],
  "penalties": [
    "감점 회피 핵심 규칙 1"
  ]
}}"""

    # Primary: Official Gemini YouTube URL direct multimodal watching (immune to datacenter IP blocks!)
    try:
        data = call_gemini_rest_json(api_key, prompt, youtube_watch_url=watch_url)
    except Exception as e:
        print(f"[WARN] Gemini direct YouTube multimodal failed: {e}", flush=True)
        if not transcript:
            raise RuntimeError(
                f"Both Gemini direct YouTube multimodal AND transcript extraction failed for {watch_url}. "
                "Aborting to prevent hallucinated content!"
            ) from e
        print("[Fallback] Falling back to extracted transcript text...", flush=True)
        data = call_gemini_rest_json(api_key, prompt, youtube_watch_url="")

    data["youtube_id"] = meta["youtube_id"]
    data["youtube_url"] = meta["youtube_url"]
    data["raw_title"] = meta["raw_title"]
    data["channel"] = meta["channel"]
    data["duration"] = data.get("duration") or meta["duration"]
    data["created"] = datetime.date.today().strftime("%Y-%m-%d")
    return data


def render_lesson_html(data: Dict[str, Any], folder_name: str) -> str:
    data_json = json.dumps(data, ensure_ascii=False).replace("</", "<\\/")
    title_esc = html.escape(data.get("title", "OPIc Shadowing Trainer"))
    topic_esc = html.escape(data.get("topic", "OPIc"))
    inst_esc = html.escape(data.get("instructor", ""))
    lvl_esc = html.escape(data.get("target_level", "IH ~ AL"))
    dur_esc = html.escape(str(data.get("duration", "-")))
    sum_esc = html.escape(data.get("summary", ""))
    yt_url = html.escape(data.get("youtube_url", "#"))
    combo_cnt = len(data.get("combos", []))
    card_cnt = len(data.get("cards", []))

    return f"""<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>{title_esc} — OPIc Shadowing Trainer</title>
<link rel="icon" href="data:,">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Host+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../../assets/shadowing_theme.css">
</head>
<body>
<div class="wrap">
  <nav class="nav-bar">
    <a class="nav-brand" href="../../index.html"><span class="nav-dot"></span> OPIc Study Hub</a>
    <div class="nav-links">
      <a href="../../../..">📚 Report Hub</a>
      <a href="../../index.html">🎙️ 전체 OPIc 강의</a>
      <a href="{yt_url}" target="_blank">🎬 원본 YouTube ↗</a>
      <a href="notes.md" target="_blank">📄 마크다운 노트</a>
    </div>
  </nav>

  <header class="hero">
    <div>
      <div class="kicker">{inst_esc} · {topic_esc} · {lvl_esc} ({dur_esc})</div>
      <h1>{title_esc}</h1>
      <p class="hero-sub">{sum_esc}</p>
      <div class="hero-actions">
        <a class="btn-pill primary" href="#trainer">🎙️ 쉐도잉 바로 시작</a>
        <a class="btn-pill" href="{yt_url}" target="_blank">🎬 원본 영상 보기 ↗</a>
        <a class="btn-pill" href="../../index.html">← 강의 목록</a>
      </div>
    </div>
    <div class="stats-panel">
      <div class="stat-box"><div class="stat-val">{combo_cnt}</div><div class="stat-lbl">실전 콤보 스크립트</div></div>
      <div class="stat-box"><div class="stat-val">{card_cnt}</div><div class="stat-lbl">AL 치환 플래시카드</div></div>
      <div class="stat-box"><div class="stat-val" id="stat-reps">0회</div><div class="stat-lbl">내 누적 쉐도잉</div></div>
      <div class="stat-box"><div class="stat-val">{lvl_esc}</div><div class="stat-lbl">목표 레벨</div></div>
    </div>
  </header>

  <!-- Enhanced Shadowing Control Toolbar -->
  <div class="toolbar" id="trainer">
    <div class="toolbar-row">
      <div class="btn-group">
        <strong>⏱️ 타이머:</strong>
        <span class="timer-display" id="timer">01:15</span>
        <button class="primary" onclick="OpicTrainer.startTimer()">시작</button>
        <button onclick="OpicTrainer.pauseTimer()">일시정지</button>
        <button onclick="OpicTrainer.resetTimer(75)">IH 75초</button>
        <button onclick="OpicTrainer.resetTimer(95)">AL 95초</button>
      </div>
      <div class="btn-group">
        <strong>🔊 속도:</strong>
        <button data-rate="0.75" onclick="OpicTrainer.setRate(0.75)">0.75x</button>
        <button data-rate="0.95" class="active" onclick="OpicTrainer.setRate(0.95)">0.95x</button>
        <button data-rate="1.05" onclick="OpicTrainer.setRate(1.05)">1.05x</button>
        <button data-rate="1.15" onclick="OpicTrainer.setRate(1.15)">1.15x</button>
        <button onclick="OpicTrainer.stopAllAudio()">⏹ 정지</button>
      </div>
    </div>
    <div class="toolbar-row">
      <div class="btn-group">
        <strong>🧠 암기 모드:</strong>
        <button data-blur="full" class="active" onclick="OpicTrainer.setBlurMode('full')">전체 보기</button>
        <button data-blur="keywords" onclick="OpicTrainer.setBlurMode('keywords')">키워드만 보기 (클릭 확인)</button>
        <button data-blur="blind" onclick="OpicTrainer.setBlurMode('blind')">🙈 Blind (한글만 보고 말하기)</button>
      </div>
      <div class="btn-group">
        <button id="btn-into" class="active" onclick="OpicTrainer.toggleIntonation()">↘/↗ 억양·청크 표시</button>
        <button id="btn-ko" onclick="OpicTrainer.toggleKo()">한글 숨기기</button>
      </div>
    </div>
    <div class="progress-bar"><div class="progress-fill" id="timer-bar"></div></div>
  </div>

  <!-- Live Echo Gap Status Banner -->
  <div class="echo-banner" id="echo-status">
    <span id="echo-text">🔊 에코 쉐도잉 진행 중...</span>
    <button onclick="OpicTrainer.stopAllAudio()" style="background:#ef4444;color:#fff;border:none;">⏹ 에코 중지</button>
  </div>

  <!-- Section 1: 3-Combo Shadowing Scripts -->
  <section class="section">
    <div class="sec-head">
      <h2>1. 실전 콤보 스크립트 · 6대 강화 쉐도잉</h2>
      <div class="btn-group" id="combo-tabs"></div>
    </div>
    <div id="combo-container"></div>
  </section>

  <!-- Section 2: Flashcards & Pronunciation -->
  <section class="section">
    <div class="sec-head">
      <h2>2. 콩글리시 ➔ AL 업그레이드 플래시카드</h2>
      <div class="btn-group">
        <button onclick="OpicTrainer.flipAll(true)">전체 정답 보기</button>
        <button onclick="OpicTrainer.flipAll(false)">전체 가리기</button>
      </div>
    </div>
    <div class="card-grid" id="card-grid"></div>
    <h3 style="margin:24px 0 8px;font-size:16px;font-weight:600;">⚠️ 원어민 채점관 주의 발음 (클릭해 듣기)</h3>
    <div class="pron-grid" id="pron-grid"></div>
  </section>

  <!-- Section 3: Quiz -->
  <section class="section">
    <div class="sec-head">
      <h2>3. 핵심 표현 & 시제 자가 점검 퀴즈</h2>
      <span id="quiz-score" style="font-size:13px;color:var(--muted);">풀이 대기 중</span>
    </div>
    <div id="quiz-container"></div>
  </section>

  <!-- Section 4: Checklist -->
  <section class="section">
    <div class="sec-head">
      <h2>4. 감점 회피 & 녹음 자가진단 체크리스트</h2>
      <span style="font-size:13px;color:var(--muted);">🎙️ 녹음 후 내 목소리를 들으며 체크하세요</span>
    </div>
    <ul class="pen-list" id="pen-list"></ul>
  </section>

  <footer class="closing">
    <div>
      <h3>다른 OPIc 유튜브 강의도 바로 추가하고 싶으신가요?</h3>
      <p>스마트폰 GitHub 앱에서 <code>[OPIc]</code> 이슈에 유튜브 링크만 붙여넣으면 1분 만에 이 쉐도잉 페이지가 자동 생성됩니다.</p>
    </div>
    <div class="btn-group">
      <a class="btn-pill primary" href="https://github.com/KIHOKIL/Report/issues/new?template=opic_youtube.md" target="_blank">+ 새 유튜브 강의 등록</a>
      <a class="btn-pill" href="../../index.html" style="background:transparent;color:#fcfcfd;border-color:#3f3f46;">OPIc 허브로</a>
    </div>
  </footer>
</div>

<script src="../../assets/shadowing_engine.js"></script>
<script>
var LESSON_DATA = {data_json};
OpicTrainer.init(LESSON_DATA, "{html.escape(folder_name)}");
</script>
<link rel="stylesheet" href="../../../assets/pwa_shell.css">
<script src="../../../assets/pwa_shell.js"></script>
</body>
</html>
"""


def render_lesson_markdown(data: Dict[str, Any]) -> str:
    lines = [
        f"# {data.get('title', 'OPIc Study Notes')}",
        "",
        f"> **강사:** {data.get('instructor', '-')}  ",
        f"> **주제:** {data.get('topic', '-')} | **목표 레벨:** {data.get('target_level', 'IH ~ AL')} | **영상 길이:** {data.get('duration', '-')}  ",
        f"> **유튜브 원문:** {data.get('youtube_url', '')}  ",
        f"> **생성일:** {data.get('created', datetime.date.today().strftime('%Y-%m-%d'))}",
        "",
        f"## 요약",
        data.get("summary", ""),
        "",
        "## 1. 실전 콤보 스크립트",
    ]
    for c in data.get("combos", []):
        lines.append(f"### {c.get('badge', c.get('id'))}")
        lines.append(f"> **Q.** {c.get('question', '')}")
        lines.append(f"- **팁:** {c.get('tip', '')}")
        lines.append("")
        for ch in c.get("chunks", []):
            en_clean = re.sub(r"\[([^\]]+)\]", r"**\1**", ch.get("en", "")).replace(" / ", " ")
            lines.append(f"**[{ch.get('label', '')}]**")
            lines.append(f"{en_clean}")
            lines.append(f"*{ch.get('ko', '')}*")
            lines.append("")

    lines.extend(["## 2. 콩글리시 ➔ AL 업그레이드 표현", "| 피해야 할 표현 | AL 업그레이드 표현 | 팁 |", "| :--- | :--- | :--- |"])
    for card in data.get("cards", []):
        lines.append(f"| {card.get('bad','')} | **{card.get('good','')}** | {card.get('note','')} |")

    lines.extend(["", "## 3. 감점 회피 체크리스트"])
    for idx, p in enumerate(data.get("penalties", []), 1):
        lines.append(f"{idx}. {p}")
    return "\n".join(lines) + "\n"


def load_catalog() -> Dict[str, Any]:
    if CATALOG_PATH.exists():
        return json.loads(CATALOG_PATH.read_text(encoding="utf-8"))
    return {"updated": datetime.date.today().strftime("%Y-%m-%d"), "lessons": []}


def save_catalog(cat: Dict[str, Any]):
    cat["updated"] = datetime.date.today().strftime("%Y-%m-%d")
    OPIC_ROOT.mkdir(parents=True, exist_ok=True)
    CATALOG_PATH.write_text(json.dumps(cat, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


def render_opic_hub_html(catalog: Dict[str, Any]) -> str:
    lessons = catalog.get("lessons", [])
    total_combos = sum(l.get("combo_count", 0) for l in lessons)
    total_cards = sum(l.get("card_count", 0) for l in lessons)

    cards_html = []
    for l in lessons:
        cards_html.append(f"""
        <article class="lesson-card" data-search="{html.escape((l.get('title','') + ' ' + l.get('topic','') + ' ' + l.get('instructor','')).lower())}">
          <div>
            <div class="meta-row">
              <span class="pill-tag">{html.escape(l.get('topic', 'OPIc'))}</span>
              <span class="meta-date">{html.escape(l.get('created', ''))} · {html.escape(l.get('duration', '-'))}</span>
            </div>
            <h2>{html.escape(l.get('title', ''))}</h2>
            <p class="instructor">{html.escape(l.get('instructor', ''))} · 목표 {html.escape(l.get('target_level', 'IH~AL'))}</p>
            <p class="summary">{html.escape(l.get('summary', ''))}</p>
            <div class="mini-stats">
              <div><strong>{l.get('combo_count', 0)}</strong><span>실전 콤보</span></div>
              <div><strong>{l.get('card_count', 0)}</strong><span>AL 표현카드</span></div>
              <div><strong>6종</strong><span>쉐도잉 기능</span></div>
            </div>
          </div>
          <div class="card-btns">
            <a class="btn-pill primary" href="lessons/{html.escape(l['folder'])}/index.html">🎙️ 쉐도잉 훈련 시작</a>
            <a class="btn-pill" href="{html.escape(l.get('youtube_url', '#'))}" target="_blank">🎬 영상 ↗</a>
          </div>
        </article>
        """)

    return f"""<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>OPIc Study Hub — KIHOKIL Report Hub</title>
<link rel="icon" href="../../assets/icon-192.png">
<link rel="manifest" href="../../manifest.json">
<meta name="theme-color" content="#2e5bff">
<link rel="stylesheet" href="../../assets/pwa_shell.css">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Host+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet">
<style>
  :root {{
    --bg:#ffffff; --surface:#f7f6f6; --surface-2:#f4f6ff; --border:#e0e0df;
    --text:#201f20; --text-2:#494949; --muted:#606060; --accent:#2e5bff; --inv:#141314;
    --font:'Host Grotesk','Pretendard','Apple SD Gothic Neo','Malgun Gothic',sans-serif;
  }}
  * {{ box-sizing:border-box; }}
  body {{ margin:0; background:var(--bg); color:var(--text); font-family:var(--font); line-height:1.6; padding-bottom:84px; }}
  a {{ color:var(--accent); text-decoration:none; }}
  .wrap {{ max-width:1120px; margin:0 auto; padding:24px 20px 72px; }}
  .nav {{ display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; padding-bottom:18px; border-bottom:1px solid var(--border); margin-bottom:32px; font-size:13.5px; }}
  .brand {{ font-weight:700; color:var(--text); display:flex; align-items:center; gap:8px; }}
  .dot {{ width:10px; height:10px; border-radius:9999px; background:var(--accent); display:inline-block; }}
  .hero {{ display:grid; grid-template-columns:1.5fr 1fr; gap:28px; padding-bottom:34px; border-bottom:1px solid var(--border); margin-bottom:32px; }}
  @media(max-width:780px){{ .hero{{ grid-template-columns:1fr; }} }}
  .kicker {{ font-size:12px; font-weight:600; letter-spacing:0.06em; text-transform:uppercase; color:var(--accent); margin-bottom:8px; }}
  h1 {{ margin:0 0 12px; font-size:clamp(28px,4vw,42px); font-weight:500; letter-spacing:-0.03em; line-height:1.18; }}
  .hero p {{ margin:0 0 20px; color:var(--text-2); font-size:15px; }}
  .btn-pill {{ display:inline-flex; align-items:center; gap:6px; padding:10px 18px; border-radius:9999px; font-size:13.5px; font-weight:500; border:1px solid var(--border); background:var(--bg); color:var(--text); transition:all 0.15s; }}
  .btn-pill:hover {{ border-color:var(--accent); color:var(--accent); }}
  .btn-pill.primary {{ background:var(--accent); color:#fcfcfd; border-color:var(--accent); }}
  .btn-pill.primary:hover {{ opacity:0.92; color:#fcfcfd; }}
  .stats {{ background:var(--surface); border-radius:8px; padding:20px; display:grid; grid-template-columns:repeat(3,1fr); gap:12px; align-content:center; }}
  .st {{ text-align:center; }}
  .st-v {{ font-size:30px; font-weight:500; color:var(--accent); line-height:1.1; }}
  .st-l {{ font-size:12px; color:var(--muted); margin-top:4px; }}
  .search-row {{ display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-bottom:20px; }}
  .search-input {{ padding:10px 16px; border:1px solid var(--border); border-radius:9999px; font-family:inherit; font-size:14px; min-width:260px; outline:none; }}
  .search-input:focus {{ border-color:var(--accent); }}
  .grid {{ display:grid; grid-template-columns:repeat(auto-fill, minmax(330px, 1fr)); gap:20px; }}
  .lesson-card {{ background:var(--surface); border-radius:8px; padding:22px; display:flex; flex-direction:column; justify-content:space-between; border:1px solid transparent; transition:all 0.15s; }}
  .lesson-card:hover {{ border-color:var(--accent); transform:translateY(-2px); }}
  .meta-row {{ display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; }}
  .pill-tag {{ background:var(--surface-2); color:var(--accent); font-size:11.5px; font-weight:600; padding:3px 10px; border-radius:9999px; }}
  .meta-date {{ font-size:12px; color:var(--muted); }}
  .lesson-card h2 {{ margin:0 0 6px; font-size:19px; font-weight:600; line-height:1.35; }}
  .instructor {{ margin:0 0 10px; font-size:13px; color:var(--accent); font-weight:600; }}
  .summary {{ margin:0 0 16px; font-size:13.5px; color:var(--text-2); line-height:1.6; }}
  .mini-stats {{ display:grid; grid-template-columns:repeat(3,1fr); gap:8px; background:var(--bg); border:1px solid var(--border); border-radius:8px; padding:10px; margin-bottom:16px; text-align:center; }}
  .mini-stats strong {{ display:block; font-size:16px; color:var(--text); }}
  .mini-stats span {{ font-size:11px; color:var(--muted); }}
  .card-btns {{ display:flex; gap:8px; flex-wrap:wrap; }}
  .card-btns .primary {{ flex:1; justify-content:center; }}
  .how-box {{ margin-top:44px; background:var(--inv); color:#fcfcfd; border-radius:8px; padding:28px; display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:18px; }}
  .how-box h3 {{ margin:0 0 8px; font-size:20px; font-weight:500; }}
  .how-box p {{ margin:0; font-size:14px; color:#d4d4d8; line-height:1.65; }}
</style>
</head>
<body>
<div class="wrap">
  <nav class="nav">
    <a class="brand" href="../../index.html"><span class="dot"></span> Report Hub / Study / OPIc</a>
    <div style="display:flex;gap:14px;align-items:center;">
      <a href="../../index.html">← 메인 허브</a>
      <a href="https://github.com/KIHOKIL/Report/issues/new?template=opic_youtube.md" target="_blank" style="font-weight:600;">+ 모바일 YouTube 추가 ↗</a>
    </div>
  </nav>

  <section class="hero">
    <div>
      <div class="kicker">STUDY · OPIC AL / IH SPEAKING LAB</div>
      <h1>OPIc 강의 &amp; 강화 쉐도잉 허브</h1>
      <p>유튜브 OPIc 강의를 모바일 GitHub Issue에 링크만 올려 자동 정리하고, <strong>원어민 TTS · 에코 반복 · 마이크 녹음 A/B 비교 · AI 실시간 발음 채점(STT) · Blur 암기 모드</strong>로 바로 쉐도잉할 수 있는 개인 학습실입니다.</p>
      <div style="display:flex;gap:10px;flex-wrap:wrap;">
        <a class="btn-pill primary" href="overall.html">📚 전체 강의 Overall 표현 연습실</a>
        <a class="btn-pill" href="../opic-my-story/index.html" style="border-color:#2e5bff;color:#2e5bff;font-weight:700;">📖 나의 OPIc 스토리북 (IH➔AL)</a>
        <a class="btn-pill" href="https://github.com/KIHOKIL/Report/issues/new?template=opic_youtube.md" target="_blank">+ 새 YouTube 강의 추가</a>
      </div>
    </div>
    <div class="stats">
      <div class="st"><div class="st-v">{len(lessons)}</div><div class="st-l">등록된 OPIc 강의</div></div>
      <div class="st"><div class="st-v">{total_combos}</div><div class="st-l">실전 콤보 스크립트</div></div>
      <div class="st"><div class="st-v">{total_cards}</div><div class="st-l">AL 표현 플래시카드</div></div>
    </div>
  </section>

  <div class="search-row">
    <h2 style="margin:0;font-size:20px;font-weight:500;">등록된 강의 목록 ({len(lessons)}건)</h2>
    <input class="search-input" type="search" placeholder="주제, 강사명 검색 (예: 자유시간, 건강, 임지혜)..." oninput="filterLessons(this.value)">
  </div>

  <div class="grid" id="lesson-grid">
    {''.join(cards_html)}
  </div>

  <div class="how-box">
    <div>
      <h3>📱 스마트폰에서 3초 만에 새 OPIc 강의 추가하기</h3>
      <p>
        1) GitHub 모바일 앱 → <code>KIHOKIL/Report</code> → <strong>Issues → New Issue</strong> → <strong>🎙️ OPIc 유튜브 강의 추가</strong> 선택<br>
        2) 본문에 <strong>YouTube 링크만 붙여넣고 Submit</strong> (제목은 <code>[OPIc]</code> 그대로 OK)<br>
        3) 약 1분 뒤 GitHub Actions가 자막 추출·AL 스크립트·쉐도잉 웹앱을 자동 빌드하고 이슈 댓글로 바로가기 URL을 보내드립니다!
      </p>
    </div>
    <a class="btn-pill primary" href="https://github.com/KIHOKIL/Report/issues/new?template=opic_youtube.md" target="_blank">지금 이슈 열기 ↗</a>
  </div>
</div>
<script>
function filterLessons(q) {{
  var kw = (q || '').trim().toLowerCase();
  document.querySelectorAll('.lesson-card').forEach(function(el) {{
    el.style.display = (!kw || el.getAttribute('data-search').indexOf(kw) !== -1) ? 'flex' : 'none';
  }});
}}
</script>
<script src="../../assets/pwa_shell.js"></script>
</body>
</html>
"""


def sync_root_index_opic_count(lesson_count: int, total_combos: int):
    root_idx = REPO_ROOT / "index.html"
    if not root_idx.exists():
        return
    txt = root_idx.read_text(encoding="utf-8")
    txt = re.sub(
        r'(<div class="stat-val" id="opic-lesson-count">)[^<]*(</div>)',
        rf"\g<1>{lesson_count}강\2",
        txt,
    )
    txt = re.sub(
        r'(<div class="stat-val" id="opic-combo-count">)[^<]*(</div>)',
        rf"\g<1>{total_combos}개\2",
        txt,
    )
    root_idx.write_text(txt, encoding="utf-8")


def safe_instructor_folder(instructor: str) -> str:
    raw = (instructor or "기타강사").strip()
    raw = re.sub(r"\([^)]*\)", "", raw).strip()
    raw = re.sub(r"^(해커스|해커스어학원|YBM|파고다|시원스쿨|에듀윌)\s*", "", raw).strip()
    raw = re.sub(r"\s*(선생님|강사|쌤)$", "", raw).strip()
    raw = re.sub(r'[\\/*?:"<>|]', "", raw).strip()
    return raw or "기타강사"


def render_obsidian_markdown(data: Dict[str, Any], pages_url: str) -> str:
    created = data.get("created") or datetime.date.today().strftime("%Y-%m-%d")
    title = (data.get("title") or "OPIc Study Notes").replace('"', "'")
    summary = (data.get("summary") or "").replace('"', "'")
    instructor = data.get("instructor") or "OPIc"
    topic_tag = slugify_ascii(data.get("slug_en") or data.get("topic") or "opic", "opic")
    body = render_lesson_markdown(data)
    fm = [
        "---",
        f'title: "{title}"',
        "category: study",
        "tags:",
        "  - opic",
        "  - english",
        "  - speaking",
        f"  - {topic_tag}",
        "sources:",
        f'  - "{data.get("youtube_url", "")}"',
        f'  - "{pages_url}"',
        f"created: {created}",
        f"updated: {created}",
        f'summary: "{summary}"',
        "---",
        "",
        f"> 🌐 **실시간 6대 강화 쉐도잉 웹앱 (GitHub Pages):** [{pages_url}]({pages_url})  ",
        f"> 🎙️ **OPIc Study Hub:** [https://kihokil.github.io/Report/study/opic/](https://kihokil.github.io/Report/study/opic/)  ",
        f"> 👤 **강사:** {instructor}",
        "",
    ]
    return "\n".join(fm) + body


def export_lesson_to_mywiki(data: Dict[str, Any], folder_name: str, mywiki_root: Path) -> str:
    """Writes an Obsidian-formatted study note into `MyWiki/_sources/Study/Opic/<강사>/<YYYYMMDD>/`."""
    created = data.get("created") or datetime.date.today().strftime("%Y-%m-%d")
    date_compact = created.replace("-", "")
    inst_folder = safe_instructor_folder(data.get("instructor", ""))
    slug = slugify_ascii(data.get("slug_en") or folder_name, "opic-lesson")
    pages_url = f"https://kihokil.github.io/Report/study/opic/lessons/{folder_name}/"

    target_dir = mywiki_root / "_sources" / "Study" / "Opic" / inst_folder / date_compact
    target_dir.mkdir(parents=True, exist_ok=True)
    note_file = target_dir / f"오픽_{slug}.md"
    note_file.write_text(render_obsidian_markdown(data, pages_url), encoding="utf-8")

    # Also update instructor README.md if not already listed
    readme_p = mywiki_root / "_sources" / "Study" / "Opic" / inst_folder / "README.md"
    rel_link = f"{date_compact}/{note_file.name}"
    entry_line = f"- **[{created}] {data.get('title', slug)}** — [마크다운 노트]({rel_link}) · [🎙️ 쉐도잉 웹앱]({pages_url})"
    if readme_p.exists():
        rtxt = readme_p.read_text(encoding="utf-8")
        if rel_link not in rtxt and pages_url not in rtxt:
            readme_p.write_text(rtxt.rstrip() + "\n" + entry_line + "\n", encoding="utf-8")
    else:
        readme_p.write_text(f"# {inst_folder} OPIc 강의 아카이브\n\n{entry_line}\n", encoding="utf-8")

    return note_file.relative_to(mywiki_root).as_posix()


def register_and_render_lesson(data: Dict[str, Any], folder_name: Optional[str] = None, mywiki_root: Optional[Path] = None) -> Dict[str, Any]:
    created = data.get("created") or datetime.date.today().strftime("%Y-%m-%d")
    slug = slugify_ascii(data.get("slug_en") or data.get("topic") or data.get("youtube_id") or "lesson")
    final_folder = folder_name or f"{created}_{slug}"
    lesson_dir = LESSONS_ROOT / final_folder
    lesson_dir.mkdir(parents=True, exist_ok=True)

    (lesson_dir / "data.json").write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    (lesson_dir / "notes.md").write_text(render_lesson_markdown(data), encoding="utf-8")
    (lesson_dir / "index.html").write_text(render_lesson_html(data, final_folder), encoding="utf-8")

    catalog = load_catalog()
    entry = {
        "folder": final_folder,
        "youtube_id": data.get("youtube_id", ""),
        "youtube_url": data.get("youtube_url", ""),
        "title": data.get("title", ""),
        "topic": data.get("topic", ""),
        "instructor": data.get("instructor", ""),
        "target_level": data.get("target_level", "IH ~ AL"),
        "duration": data.get("duration", "-"),
        "summary": data.get("summary", ""),
        "created": created,
        "combo_count": len(data.get("combos", [])),
        "card_count": len(data.get("cards", [])),
    }
    lessons = [l for l in catalog.get("lessons", []) if l.get("folder") != final_folder and l.get("youtube_id") != entry["youtube_id"]]
    lessons.insert(0, entry)
    catalog["lessons"] = lessons
    save_catalog(catalog)

    (OPIC_ROOT / "index.html").write_text(render_opic_hub_html(catalog), encoding="utf-8")
    rebuild_overall_expressions_page(catalog)
    total_combos = sum(l.get("combo_count", 0) for l in lessons)
    sync_root_index_opic_count(len(lessons), total_combos)

    mywiki_rel = ""
    if mywiki_root and mywiki_root.exists():
        mywiki_rel = export_lesson_to_mywiki(data, final_folder, mywiki_root)

    return {
        "folder": final_folder,
        "pages_url": f"https://kihokil.github.io/Report/study/opic/lessons/{final_folder}/",
        "hub_url": "https://kihokil.github.io/Report/study/opic/",
        "title": entry["title"],
        "mywiki_path": mywiki_rel,
    }


def rebuild_all_from_disk(mywiki_root: Optional[Path] = None):
    """Re-renders every lesson HTML from its data.json and refreshes study/opic/index.html."""
    catalog = load_catalog()
    updated_lessons = []
    for item in catalog.get("lessons", []):
        f = item["folder"]
        dp = LESSONS_ROOT / f / "data.json"
        if dp.exists():
            data = json.loads(dp.read_text(encoding="utf-8"))
            data = run_grammar_qa_gate(data, use_gemini=False)
            dp.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
            (LESSONS_ROOT / f / "index.html").write_text(render_lesson_html(data, f), encoding="utf-8")
            (LESSONS_ROOT / f / "notes.md").write_text(render_lesson_markdown(data), encoding="utf-8")
            item["combo_count"] = len(data.get("combos", []))
            item["card_count"] = len(data.get("cards", []))
            updated_lessons.append(item)
            if mywiki_root and mywiki_root.exists():
                export_lesson_to_mywiki(data, f, mywiki_root)
    catalog["lessons"] = updated_lessons
    save_catalog(catalog)
    (OPIC_ROOT / "index.html").write_text(render_opic_hub_html(catalog), encoding="utf-8")
    overall = rebuild_overall_expressions_page(catalog)
    total_combos = sum(l.get("combo_count", 0) for l in updated_lessons)
    sync_root_index_opic_count(len(updated_lessons), total_combos)
    print(f"[OK] Rebuilt {len(updated_lessons)} OPIc lessons, hub index, and Overall Bank ({overall['total_expressions']} expressions).")


def main():
    parser = argparse.ArgumentParser(description="OPIc YouTube Study & Shadowing Page Agent")
    parser.add_argument("--url", type=str, default="", help="Direct YouTube URL")
    parser.add_argument("--title", type=str, default="[OPIc]", help="GitHub Issue title")
    parser.add_argument("--body", type=str, default="", help="GitHub Issue body")
    parser.add_argument("--actor", type=str, default="", help="GitHub event actor")
    parser.add_argument("--rebuild", action="store_true", help="Re-render all existing lessons from data.json")
    parser.add_argument("--force", action="store_true", help="Force re-generation even if YouTube video_id already exists")
    parser.add_argument("--mywiki-root", type=str, default="", help="Optional path to MyWiki repo to mirror Obsidian markdown note")
    parser.add_argument("--sync-folder", type=str, default="", help="Export an existing lesson folder to --mywiki-root without calling Gemini")
    parser.add_argument("--output-json", type=str, default="", help="Optional path to write result JSON for Actions comment")
    args = parser.parse_args()

    mywiki_p = Path(args.mywiki_root) if args.mywiki_root else None

    if args.sync_folder and mywiki_p:
        dp = LESSONS_ROOT / args.sync_folder / "data.json"
        if not dp.exists():
            raise FileNotFoundError(f"Lesson data.json not found: {dp}")
        data = json.loads(dp.read_text(encoding="utf-8"))
        rel = export_lesson_to_mywiki(data, args.sync_folder, mywiki_p)
        print(f"[MyWiki Sync] Exported -> {rel}", flush=True)
        if args.output_json and Path(args.output_json).exists():
            res = json.loads(Path(args.output_json).read_text(encoding="utf-8"))
            res["mywiki_path"] = rel
            Path(args.output_json).write_text(json.dumps(res, ensure_ascii=False, indent=2), encoding="utf-8")
        return

    if args.rebuild:
        rebuild_all_from_disk(mywiki_root=mywiki_p)
        return

    if not is_allowed_actor(args.actor):
        print(f"[BLOCK] Unauthorized actor '{args.actor}'. Only repo owner KIHOKIL can trigger IssueOps.")
        sys.exit(0)

    if not args.url and not should_handle_opic_issue(args.title):
        print(f"[SKIP] Issue title '{args.title}' does not match [OPIc] prefix.")
        sys.exit(0)

    combined = f"{args.url}\n{args.title}\n{args.body}"
    yt_url, yt_id = extract_youtube_url_and_id(combined)
    if not yt_id:
        raise ValueError("No valid YouTube URL found in issue body or --url argument.")

    force_regen = args.force or bool(re.search(r"\[(강제재생성|force)\]", combined, flags=re.IGNORECASE))
    dup = find_duplicate_video_id(yt_id)
    if dup and not force_regen:
        existing_url = f"https://kihokil.github.io/Report/study/opic/lessons/{dup['folder']}/"
        dup_result = {
            "duplicate": True,
            "folder": dup["folder"],
            "youtube_id": yt_id,
            "title": dup.get("title", ""),
            "pages_url": existing_url,
            "hub_url": "https://kihokil.github.io/Report/study/opic/",
            "mywiki_path": "",
        }
        print(f"[DUPLICATE] Video ID={yt_id} already exists: {dup.get('title')} -> {existing_url}", flush=True)
        if args.output_json:
            Path(args.output_json).write_text(json.dumps(dup_result, ensure_ascii=False, indent=2), encoding="utf-8")
        return

    print(f"[OPIc Agent] Processing YouTube video ID={yt_id} ({yt_url})", flush=True)
    meta = fetch_youtube_metadata_and_transcript(yt_url, yt_id)
    user_note = re.sub(r"<!--.*?-->", "", args.body or "", flags=re.DOTALL).strip()
    data = synthesize_opic_lesson_data(meta, user_note=user_note)
    data = run_grammar_qa_gate(data, use_gemini=True)
    result = register_and_render_lesson(data, mywiki_root=mywiki_p)
    result["grammar_audit"] = data.get("grammar_audit", [])
    print(f"[OK] Generated OPIc Lesson: {result['title']} -> {result['pages_url']} (Grammar fixes: {len(result['grammar_audit'])})", flush=True)

    if args.output_json:
        Path(args.output_json).write_text(json.dumps(result, ensure_ascii=False, indent=2), encoding="utf-8")


if __name__ == "__main__":
    main()
