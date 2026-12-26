#!/usr/bin/env python3
"""
Tech Study & Q&A Auto-Research Agent (scripts/tech_study_agent.py)
===================================================================
Triggered by GitHub IssueOps (`[TechStudy]` / `[스터디]` / `[질문]`) from the Report Web UI
or GitHub Mobile App:
1. Parses topic, category (`auto` or explicit), user question/details, and optional URL/YouTube link.
2. Calls Gemini REST API (with model fallback + optional YouTube multimodal file_uri) to synthesize
   a deep, structured engineering study note tailored to Mobile Modem PHY / Protocol SW & CPU/HW Architecture.
3. Generates:
   - `tech-research/studies/<YYYY-MM-DD>_<slug>/data.json`
   - `tech-research/studies/<YYYY-MM-DD>_<slug>/notes.md` (Obsidian YAML frontmatter + mini-glossary)
   - `tech-research/studies/<YYYY-MM-DD>_<slug>/index.html` (Light Editorial theme + glossary tooltips)
4. Idempotently updates `tech-research/studies/catalog.json` & `catalog_data.js`, and upserts
   newly discovered acronyms into `tech-research/assets/glossary.json` & `glossary_data.js`.
5. Supports `--sync-folder <folder> --mywiki-root <path>` to mirror the Markdown note into the exact
   matching `MyWiki/_sources/Study/<category_folder>/` directory and update `references/modem-phy-glossary.md`.
"""

import argparse
import datetime
import html
import json
import os
import re
import sys
from pathlib import Path
from typing import Any, Dict, List, Optional, Tuple

import requests

REPO_ROOT = Path(__file__).resolve().parent.parent
TECH_ROOT = REPO_ROOT / "tech-research"
STUDIES_ROOT = TECH_ROOT / "studies"
CATALOG_JSON = STUDIES_ROOT / "catalog.json"
CATALOG_JS = STUDIES_ROOT / "catalog_data.js"
GLOSSARY_JSON = TECH_ROOT / "assets" / "glossary.json"
GLOSSARY_JS = TECH_ROOT / "assets" / "glossary_data.js"

GEMINI_MODEL_CANDIDATES = [
    "gemini-3.5-flash-lite",
    "gemini-3.8-flash",
    "gemini-3.5-flash",
]

CATEGORY_MAP: Dict[str, Dict[str, str]] = {
    "01_cpu": {
        "label": "CPU Core & ISA",
        "track": "Track B",
        "mywiki_subdir": "Modem-CPU-Architecture/01_CPU-Core-and-ISA",
        "badge_color": "#2e5bff",
    },
    "02_mem": {
        "label": "Memory · Bus · DMA",
        "track": "Track B",
        "mywiki_subdir": "Modem-CPU-Architecture/02_Memory-Bus-and-DMA",
        "badge_color": "#0284c7",
    },
    "03_rtos": {
        "label": "Full-Stack SW & RTOS",
        "track": "Track B",
        "mywiki_subdir": "Modem-CPU-Architecture/03_FullStack-SW-and-RTOS",
        "badge_color": "#0f766e",
    },
    "04_bench": {
        "label": "Competitor Benchmarking",
        "track": "Track B",
        "mywiki_subdir": "Modem-CPU-Architecture/04_Competitor-Benchmarking",
        "badge_color": "#b45309",
    },
    "05_opt": {
        "label": "Optimization & HW-SW Co-design",
        "track": "Track B",
        "mywiki_subdir": "Modem-CPU-Architecture/05_Optimization-Methodology",
        "badge_color": "#be123c",
    },
    "pre6g": {
        "label": "Pre-6G & 6G MIMO",
        "track": "Track A",
        "mywiki_subdir": "Pre-6G-MIMO/01_Standards-and-Spectrum",
        "badge_color": "#6d28d9",
    },
}


def is_allowed_actor(actor: str) -> bool:
    a = (actor or "").strip().lower()
    if not a:
        return True
    return a in ("kihokil", "github-actions[bot]")


def should_handle_tech_study_issue(title: str, labels: Optional[List[str]] = None) -> bool:
    t = (title or "").strip()
    lbls = [l.lower() for l in (labels or [])]
    if any(x in lbls for x in ("opic", "study-opic", "ci-failure")):
        return False
    if re.match(r"^\[(opic|오픽|독서|주제추가|🚨)", t, flags=re.IGNORECASE):
        return False
    if "tech-study" in lbls:
        return True
    return bool(re.match(r"^\[(techstudy|스터디|질문)\]", t, flags=re.IGNORECASE))


def extract_youtube_url(text: str) -> str:
    if not text:
        return ""
    patterns = [
        r"(https?://(?:www\.)?youtu\.be/[A-Za-z0-9_-]{11}(?:[^\s)\]]*)?)",
        r"(https?://(?:www\.|m\.)?youtube\.com/watch\?[^\s)\]]*v=[A-Za-z0-9_-]{11}(?:[^\s)\]]*)?)",
        r"(https?://(?:www\.|m\.)?youtube\.com/(?:shorts|live|embed)/[A-Za-z0-9_-]{11}(?:[^\s)\]]*)?)",
    ]
    for pat in patterns:
        m = re.search(pat, text)
        if m:
            return m.group(1)
    return ""


def extract_urls(text: str) -> List[str]:
    if not text:
        return []
    return list(dict.fromkeys(re.findall(r"https?://[^\s)\]>\"']+", text)))


def parse_category_hint(body: str) -> str:
    m = re.search(r"Category:\s*`?([a-z0-9_]+)`?", body or "", flags=re.IGNORECASE)
    if m:
        val = m.group(1).strip().lower()
        if val in CATEGORY_MAP:
            return val
    return "auto"


def infer_category_fallback(text: str) -> str:
    low = (text or "").lower()
    if any(k in low for k in ("pre-6g", "6g", "mimo", "8rx", "4tx", "fr3", "srs", "t4r8", "3gpp", "ptrs", "dmrs", "ntn")):
        return "pre6g"
    if any(k in low for k in ("axi", "chi", "noc", "dma", "cache", "tcm", "tim", "sram", "dram", "mif", "dsu", "llram", "snoop")):
        return "02_mem"
    if any(k in low for k in ("rtos", "irq", "interrupt", "clic", "gic", "ipc", "rust", "lock-free", "thread", "mpu", "mmu")):
        return "03_rtos"
    if any(k in low for k in ("qualcomm", "hexagon", "mediatek", "coresonic", "apple c1", "apple c2", "exynos", "benchmark")):
        return "04_bench"
    if any(k in low for k in ("pmu", "etm", "wcet", "stage manager", "lmac", "rf mcu", "co-design", "profiling", "dvfs", "thermal")):
        return "05_opt"
    return "01_cpu"


def slugify_ascii(text: str, fallback: str = "tech-study") -> str:
    s = re.sub(r"[^a-zA-Z0-9\s-]", " ", text or "").strip().lower()
    s = re.sub(r"[\s_-]+", "-", s).strip("-")
    return s[:48] if s else fallback


def clean_issue_title(raw_title: str) -> str:
    return re.sub(r"^\[(?:TechStudy|스터디|질문)\]\s*", "", (raw_title or "").strip(), flags=re.IGNORECASE).strip()


def build_prompt(topic: str, body: str, cat_hint: str) -> str:
    cat_list = ", ".join(f"{k} ({v['label']})" for k, v in CATEGORY_MAP.items())
    return f"""You are a Principal Mobile Modem Systems Architect & Technical Educator helping a Group Leader in Mobile SW communication protocol & Physical Layer (PHY) embedded SW.

The user submitted the following study topic / technical question:
- Topic: {topic}
- Requested Category Hint: {cat_hint}
- User Question & Context:
{body}

Respond ONLY with a valid JSON object (no markdown fences) matching this exact schema:
{{
  "title": "명확하고 전문적인 한국어 스터디 노트 제목",
  "slug": "short-english-kebab-case-slug",
  "category": "one of: 01_cpu | 02_mem | 03_rtos | 04_bench | 05_opt | pre6g (if hint is valid use it, else choose best from: {cat_list})",
  "summary": "핵심 결론을 담은 1~2문장 한국어 요약",
  "key_takeaways": ["핵심 인사이트 1", "핵심 인사이트 2", "핵심 인사이트 3"],
  "sections": [
    {{
      "heading": "1. 핵심 개념 및 동작 원리",
      "paragraphs": ["명확한 설명 문단..."],
      "mermaid": "Optional valid Mermaid flowchart/sequenceDiagram string (quote labels containing parentheses/brackets, omit if not needed)",
      "table": {{
        "headers": ["비교 항목", "옵션 A", "옵션 B"],
        "rows": [["항목 1", "값 A", "값 B"]]
      }},
      "bullets": ["**포인트:** 구체적 설명..."]
    }},
    {{
      "heading": "2. 모뎀 PHY · L1/L2/L3 · HW-SW Co-design 관점 심층 분석",
      "paragraphs": ["실무 관점 연결 설명..."],
      "bullets": ["**설계 포인트:** 구체적 적용 방법..."]
    }},
    {{
      "heading": "3. 실무 적용 체크리스트 및 트레이드오프",
      "paragraphs": [],
      "bullets": ["**체크 항목:** 실측/검증 포인트..."]
    }}
  ],
  "glossary": [
    {{"term": "약어", "full_name": "Full English Name", "desc": "모뎀·PHY 관점 1줄 쉬운 한국어 설명", "domain": "연관 분야"}}
  ],
  "sources": ["근거 표준/아키텍처 레퍼런스 (예: ARM AMBA AXI5 Spec, 3GPP TS 38.214 등)"],
  "tags": ["modem-cpu", "hw-architecture"]
}}

Rules:
1. Write all explanations in crisp, high-density Korean with accurate English technical terms.
2. Whenever comparing architectures, versions, trade-offs, or specs, ALWAYS include a structured `table` (`headers` + `rows`) inside that section instead of flattening comparisons into prose bullets.
3. Whenever explaining a dataflow, hardware pipeline, or cross-layer interaction, include a clean `mermaid` diagram (`flowchart LR`/`flowchart TD`/`sequenceDiagram`, quoting labels with special chars) in that section.
4. Focus deeply on hardware-software co-design, real-time determinism (WCET), memory/bus bottlenecks, and 5G-A/6G modem applicability.
5. Never fabricate undisclosed vendor internals; clearly distinguish established specs vs general design patterns.
6. Keep JSON strictly valid (escape quotes and newlines properly).
"""


def call_gemini_study(topic: str, body: str, cat_hint: str, api_key: str) -> Dict[str, Any]:
    if not api_key:
        raise RuntimeError("GEMINI_API_KEY is required to run tech_study_agent.py")

    prompt = build_prompt(topic, body, cat_hint)
    yt_url = extract_youtube_url(body)
    parts: List[Dict[str, Any]] = []
    if yt_url:
        parts.append({"file_data": {"file_uri": yt_url}})
    parts.append({"text": prompt})

    payload: Dict[str, Any] = {
        "contents": [{"parts": parts}],
        "generationConfig": {
            "temperature": 0.25,
            "responseMimeType": "application/json",
        },
    }

    last_err = ""
    for model in GEMINI_MODEL_CANDIDATES:
        url = f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent?key={api_key}"
        try:
            resp = requests.post(url, json=payload, timeout=150)
            if resp.status_code != 200:
                last_err = f"{model} HTTP {resp.status_code}: {resp.text[:300]}"
                continue
            data = resp.json()
            text = data["candidates"][0]["content"]["parts"][0]["text"].strip()
            text = re.sub(r"^```(?:json)?\s*", "", text)
            text = re.sub(r"\s*```$", "", text)
            return json.loads(text)
        except Exception as exc:
            last_err = f"{model} error: {exc}"
            continue

    raise RuntimeError(f"All Gemini models failed: {last_err}")


def render_markdown(study: Dict[str, Any], date_str: str, pages_url: str) -> str:
    cat_key = study["category"]
    cat_info = CATEGORY_MAP.get(cat_key, CATEGORY_MAP["01_cpu"])
    tags = list(dict.fromkeys(["tech-study", "visibility/public"] + (study.get("tags") or [])))
    sources = study.get("sources") or ["Gemini Deep Study Synthesis"]
    lines = [
        "---",
        f'title: "{study["title"].replace(chr(34), chr(39))}"',
        "category: study",
        "tags:",
    ]
    for t in tags:
        lines.append(f"  - {t}")
    lines.append("sources:")
    for s in sources:
        lines.append(f'  - "{str(s).replace(chr(34), chr(39))}"')
    lines.extend([
        f"created: {date_str}",
        f"updated: {date_str}",
        f'summary: "{study.get("summary", "").replace(chr(34), chr(39))}"',
        "---",
        "",
        f'# 🧠 {study["title"]}',
        "",
        f'> **분류:** `{cat_info["track"]} · {cat_info["label"]}` | **웹 리포트:** {pages_url}',
        "",
    ])

    glossary = study.get("glossary") or []
    if glossary:
        lines.append("> [!info]- 📖 본 문서 핵심 약어 미니 사전 (전체 사전: [[references/modem-phy-glossary|모뎀·PHY 용어 사전]])")
        for g in glossary:
            lines.append(f'> - **{g.get("term", "")}** ({g.get("full_name", "")}): {g.get("desc", "")}')
        lines.append("")

    takeaways = study.get("key_takeaways") or []
    if takeaways:
        lines.append("## 🎯 핵심 요약 (Key Takeaways)")
        for item in takeaways:
            lines.append(f"- {item}")
        lines.append("")

    for sec in study.get("sections") or []:
        lines.append(f'## {sec.get("heading", "상세 분석")}')
        for p in sec.get("paragraphs") or []:
            lines.append(p)
            lines.append("")
        mmd = str(sec.get("mermaid") or "").strip()
        if mmd:
            lines.append("```mermaid")
            lines.append(mmd)
            lines.append("```")
            lines.append("")
        tbl = sec.get("table")
        if isinstance(tbl, dict) and tbl.get("headers") and tbl.get("rows"):
            headers = [str(h) for h in tbl["headers"]]
            lines.append("| " + " | ".join(headers) + " |")
            lines.append("| " + " | ".join([":---"] * len(headers)) + " |")
            for row in tbl["rows"]:
                cells = [str(c).replace("\n", "<br>") for c in row]
                lines.append("| " + " | ".join(cells) + " |")
            lines.append("")
        for b in sec.get("bullets") or []:
            lines.append(f"- {b}")
        lines.append("")

    lines.extend([
        "---",
        "## 🔗 연관 문서",
        "- [[Projects/Modem-CPU-Optimization|모뎀 전체 SW & CPU 최적화 프로젝트]]",
        "- [[Projects/Pre6G-8Rx4Tx-Demo|Pre-6G 8Rx/4Tx DEMO 프로젝트]]",
        "- [[references/modem-phy-glossary|모뎀 · PHY 용어 사전]]",
        "- [[Projects/Report-Hub|KIHOKIL/Report 포털]]",
    ])
    return "\n".join(lines).strip() + "\n"


def fmt_inline_html(text: str) -> str:
    s = html.escape(text or "")
    s = s.replace("&lt;br&gt;", "<br>").replace("&lt;br/&gt;", "<br>")
    s = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", s)
    s = re.sub(r"`([^`]+)`", r"<code>\1</code>", s)
    return s


def render_html(study: Dict[str, Any], date_str: str) -> str:
    cat_key = study["category"]
    cat_info = CATEGORY_MAP.get(cat_key, CATEGORY_MAP["01_cpu"])
    esc = html.escape

    takeaways_html = "".join(f"<li>{fmt_inline_html(t)}</li>" for t in (study.get("key_takeaways") or []))
    sections_html = []
    has_mermaid = False
    for sec in study.get("sections") or []:
        ps = "".join(f"<p>{fmt_inline_html(p)}</p>" for p in (sec.get("paragraphs") or []))
        mmd_html = ""
        mmd = str(sec.get("mermaid") or "").strip()
        if mmd:
            has_mermaid = True
            mmd_html = (
                '<div class="mermaid-box">'
                '<div class="mermaid-toolbar">'
                '<span class="mmd-hint">💡 도식을 클릭하거나 버튼을 눌러 전체화면 확대·드래그 이동</span>'
                '<button type="button" class="mmd-btn" onclick="openMermaidModal(this)">🔍 크게 보기 / 확대</button>'
                '</div>'
                f'<div class="mermaid-scroll"><pre class="mermaid">{esc(mmd)}</pre></div>'
                '</div>'
            )
        tbl_html = ""
        tbl = sec.get("table")
        if isinstance(tbl, dict) and tbl.get("headers") and tbl.get("rows"):
            ths = "".join(f"<th>{fmt_inline_html(str(h))}</th>" for h in tbl["headers"])
            trs = "".join(
                "<tr>" + "".join(f"<td>{fmt_inline_html(str(c))}</td>" for c in row) + "</tr>"
                for row in tbl["rows"]
            )
            tbl_html = f'<div class="tbl-wrap" style="margin:12px 0;"><table><thead><tr>{ths}</tr></thead><tbody>{trs}</tbody></table></div>'
        bs = "".join(f"<li>{fmt_inline_html(b)}</li>" for b in (sec.get("bullets") or []))
        ul = f"<ul>{bs}</ul>" if bs else ""
        sections_html.append(f'<div class="card"><h2>{esc(sec.get("heading", ""))}</h2>{ps}{mmd_html}{tbl_html}{ul}</div>')

    glossary_rows = "".join(
        f"<tr><td><strong>{esc(g.get('term',''))}</strong></td><td>{esc(g.get('full_name',''))}</td><td>{esc(g.get('desc',''))}</td></tr>"
        for g in (study.get("glossary") or [])
    )
    glossary_block = ""
    if glossary_rows:
        glossary_block = f"""
  <div class="card">
    <h2>📖 본 노트 핵심 약어 정리</h2>
    <div class="tbl-wrap"><table><thead><tr><th>약어</th><th>원어</th><th>모뎀 · PHY 관점 설명</th></tr></thead><tbody>{glossary_rows}</tbody></table></div>
  </div>"""

    return f"""<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>{esc(study["title"])} — KIHOKIL Tech Study</title>
<link rel="icon" href="data:,">
<link rel="stylesheet" href="../../assets/glossary_widget.css">
<style>
  :root {{ --bg:#f8fafc; --surface:#ffffff; --surface2:#f1f5f9; --border:#e2e8f0; --text:#0f172a; --muted:#475569; --accent:{cat_info["badge_color"]}; }}
  * {{ box-sizing:border-box; }}
  body {{ margin:0; padding:26px 22px 84px; max-width:1060px; margin-inline:auto; background:var(--bg); color:var(--text); font-family:'Pretendard','Segoe UI',system-ui,sans-serif; line-height:1.7; }}
  a {{ color:#2e5bff; text-decoration:none; }} a:hover {{ text-decoration:underline; }}
  .top-bar {{ display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; padding-bottom:16px; border-bottom:1px solid var(--border); margin-bottom:24px; font-size:13px; }}
  .pill {{ background:#eef2ff; color:var(--accent); border:1px solid #c7d2fe; padding:3px 10px; border-radius:9999px; font-size:11.5px; font-weight:700; }}
  .hero {{ background:var(--surface); border:1px solid var(--border); border-left:5px solid var(--accent); border-radius:12px; padding:26px; margin-bottom:22px; box-shadow:0 2px 10px rgba(15,23,42,0.04); }}
  h1 {{ margin:10px 0 10px; font-size:clamp(22px,3vw,30px); line-height:1.28; }}
  .lead {{ margin:0; color:var(--muted); font-size:14.5px; }}
  .card {{ background:var(--surface); border:1px solid var(--border); border-radius:10px; padding:20px 22px; margin-bottom:16px; box-shadow:0 1px 4px rgba(15,23,42,0.03); }}
  .card h2 {{ margin:0 0 12px; font-size:17.5px; border-left:4px solid var(--accent); padding-left:10px; }}
  .card p {{ margin:0 0 10px; font-size:14.2px; color:#1e293b; }}
  .card ul {{ margin:0; padding-left:19px; font-size:14px; color:#1e293b; }}
  .card li {{ margin-bottom:7px; }}
  .tbl-wrap {{ overflow-x:auto; }}
  .mermaid-box {{ background:#f8fafc; border:1px solid var(--border); border-radius:10px; padding:12px 14px 16px; margin:14px 0; }}
  .mermaid-toolbar {{ display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px; padding-bottom:8px; border-bottom:1px dashed #cbd5e1; }}
  .mmd-hint {{ font-size:12px; color:var(--muted); }}
  .mmd-btn {{ background:#eef2ff; color:#1d4ed8; border:1px solid #c7d2fe; border-radius:6px; padding:5px 11px; font-size:12px; font-weight:700; cursor:pointer; font-family:inherit; }}
  .mmd-btn:hover {{ background:#2e5bff; color:#ffffff; border-color:#2e5bff; }}
  .mermaid-scroll {{ overflow-x:auto; cursor:zoom-in; padding:4px 0; text-align:center; }}
  .mermaid-scroll pre.mermaid {{ margin:0; background:transparent; font-family:inherit; }}
  .mermaid-scroll svg {{ max-width:none !important; height:auto !important; min-width:100%; }}
  #mmd-modal {{ display:none; position:fixed; inset:0; z-index:9999; background:rgba(15,23,42,0.82); backdrop-filter:blur(4px); flex-direction:column; padding:16px; }}
  #mmd-modal.open {{ display:flex; }}
  .mmd-modal-bar {{ display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; background:#ffffff; border-radius:10px 10px 0 0; padding:10px 16px; border-bottom:1px solid #e2e8f0; }}
  .mmd-modal-controls {{ display:flex; gap:6px; flex-wrap:wrap; align-items:center; }}
  .mmd-zoom-val {{ font-family:ui-monospace,Consolas,monospace; font-size:12.5px; font-weight:700; color:#0f172a; min-width:48px; text-align:center; }}
  #mmd-stage {{ flex:1; background:#ffffff; border-radius:0 0 10px 10px; overflow:auto; position:relative; cursor:grab; padding:24px; }}
  #mmd-stage.dragging {{ cursor:grabbing; user-select:none; }}
  #mmd-canvas {{ transform-origin:0 0; display:inline-block; min-width:100%; }}
  #mmd-canvas svg {{ max-width:none !important; height:auto !important; }}
  code {{ font-family:ui-monospace,Consolas,monospace; background:#eef2ff; color:#1d4ed8; padding:1px 6px; border-radius:4px; font-size:12.5px; }}
  table {{ width:100%; border-collapse:collapse; font-size:13.5px; }}
  th, td {{ padding:10px 12px; border-bottom:1px solid var(--border); text-align:left; }}
  th {{ background:var(--surface2); font-weight:700; }}
  .footer-note {{ margin-top:36px; padding:14px 18px; background:var(--surface); border:1px solid var(--border); border-radius:10px; font-size:12.5px; color:var(--muted); display:flex; justify-content:space-between; flex-wrap:wrap; gap:10px; }}
</style>
</head>
<body>
  <header class="top-bar">
    <a href="../../index.html#study-archive" style="font-weight:700;color:#0f172a;">← Tech Study &amp; Q&amp;A 허브로 돌아가기</a>
    <span class="pill">{esc(cat_info["track"])} · {esc(cat_info["label"])} · {esc(date_str)}</span>
  </header>

  <section class="hero">
    <div style="font-family:ui-monospace,Consolas,monospace;font-size:11.5px;font-weight:700;color:var(--accent);">AUTO-CURATED TECH STUDY NOTE · {esc(date_str)}</div>
    <h1>{esc(study["title"])}</h1>
    <p class="lead">{esc(study.get("summary", ""))}</p>
  </section>

  <div class="card" style="background:#f0fdf4;border-color:#bbf7d0;">
    <h2 style="border-left-color:#047857;">🎯 핵심 요약 (Key Takeaways)</h2>
    <ul>{takeaways_html}</ul>
  </div>

  {"".join(sections_html)}
  {glossary_block}

  <footer class="footer-note">
    <span>© 2026 KIHOKIL Tech Study Hub · Auto-synced with Obsidian MyWiki</span>
    <a href="../../index.html#study-archive">📚 전체 스터디 아카이브 보기 →</a>
  </footer>

<script src="../../assets/glossary_data.js"></script>
<script src="../../assets/glossary_widget.js"></script>
{('''<div id="mmd-modal" role="dialog" aria-modal="true">
  <div class="mmd-modal-bar">
    <strong style="font-size:14px;color:#0f172a;">🔎 아키텍처 도식 / MSC 확대 뷰어 (휠·버튼으로 확대, 드래그로 이동)</strong>
    <div class="mmd-modal-controls">
      <button type="button" class="mmd-btn" onclick="zoomMermaid(-0.25)">➖ 축소</button>
      <span id="mmd-zoom-val" class="mmd-zoom-val">130%</span>
      <button type="button" class="mmd-btn" onclick="zoomMermaid(0.25)">➕ 확대</button>
      <button type="button" class="mmd-btn" onclick="setMermaidZoom(1.0)">100%</button>
      <button type="button" class="mmd-btn" onclick="setMermaidZoom(1.6)">160%</button>
      <button type="button" class="mmd-btn" onclick="setMermaidZoom(2.2)">220%</button>
      <button type="button" class="mmd-btn" style="background:#fee2e2;color:#be123c;border-color:#fecaca;" onclick="closeMermaidModal()">✕ 닫기 (ESC)</button>
    </div>
  </div>
  <div id="mmd-stage"><div id="mmd-canvas"></div></div>
</div>
<script src="https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.min.js"></script>
<script>
mermaid.initialize({startOnLoad:true, theme:"default", securityLevel:"loose", flowchart:{useMaxWidth:false}, sequence:{useMaxWidth:false}});
(function(){
  var zoom = 1.3;
  var modal = document.getElementById("mmd-modal");
  var stage = document.getElementById("mmd-stage");
  var canvas = document.getElementById("mmd-canvas");
  var zLabel = document.getElementById("mmd-zoom-val");
  function applyZoom(){
    canvas.style.transform = "scale(" + zoom + ")";
    zLabel.textContent = Math.round(zoom * 100) + "%";
  }
  window.setMermaidZoom = function(v){ zoom = Math.min(4.0, Math.max(0.5, v)); applyZoom(); };
  window.zoomMermaid = function(d){ window.setMermaidZoom(zoom + d); };
  window.openMermaidModal = function(el){
    var box = el.closest(".mermaid-box");
    var svg = box && box.querySelector("svg");
    if(!svg) return;
    var clone = svg.cloneNode(true);
    clone.removeAttribute("style");
    canvas.innerHTML = "";
    canvas.appendChild(clone);
    zoom = 1.3;
    applyZoom();
    modal.classList.add("open");
    stage.scrollLeft = 0; stage.scrollTop = 0;
  };
  window.closeMermaidModal = function(){ modal.classList.remove("open"); };
  document.addEventListener("click", function(e){
    var sc = e.target.closest && e.target.closest(".mermaid-scroll");
    if(sc && sc.querySelector("svg")) window.openMermaidModal(sc);
  });
  document.addEventListener("keydown", function(e){ if(e.key === "Escape") window.closeMermaidModal(); });
  modal.addEventListener("click", function(e){ if(e.target === modal) window.closeMermaidModal(); });
  stage.addEventListener("wheel", function(e){
    if(e.ctrlKey || e.metaKey){ e.preventDefault(); window.zoomMermaid(e.deltaY < 0 ? 0.15 : -0.15); }
  }, {passive:false});
  var down = false, sx = 0, sy = 0, sl = 0, st = 0;
  stage.addEventListener("mousedown", function(e){
    down = true; stage.classList.add("dragging");
    sx = e.pageX; sy = e.pageY; sl = stage.scrollLeft; st = stage.scrollTop;
  });
  window.addEventListener("mouseup", function(){ down = false; stage.classList.remove("dragging"); });
  window.addEventListener("mousemove", function(e){
    if(!down) return;
    stage.scrollLeft = sl - (e.pageX - sx);
    stage.scrollTop = st - (e.pageY - sy);
  });
})();
</script>''' if has_mermaid else '')}
</body>
</html>
"""


def update_catalog(entry: Dict[str, Any], catalog_json: Path = CATALOG_JSON, catalog_js: Path = CATALOG_JS) -> None:
    catalog_json.parent.mkdir(parents=True, exist_ok=True)
    if catalog_json.exists():
        data = json.loads(catalog_json.read_text(encoding="utf-8"))
    else:
        data = {"updated": entry["date"], "studies": []}

    studies = [s for s in data.get("studies", []) if s.get("folder") != entry["folder"]]
    studies.insert(0, entry)
    data["updated"] = entry["date"]
    data["studies"] = studies

    catalog_json.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    catalog_js.write_text(
        "window.TECH_STUDY_CATALOG = " + json.dumps(data, ensure_ascii=False, indent=2) + ";\n",
        encoding="utf-8",
    )


def upsert_report_glossary(new_terms: List[Dict[str, str]], g_json: Path = GLOSSARY_JSON, g_js: Path = GLOSSARY_JS) -> int:
    if not new_terms or not g_json.exists():
        return 0
    existing = json.loads(g_json.read_text(encoding="utf-8"))
    seen = {str(item.get("term", "")).strip().lower() for item in existing}
    added = 0
    for item in new_terms:
        term = str(item.get("term", "")).strip()
        if not term or term.lower() in seen:
            continue
        existing.append({
            "term": term,
            "full": str(item.get("full_name", "")).strip(),
            "desc": str(item.get("desc", "")).strip(),
            "domain": str(item.get("domain", "Tech Study")).strip(),
        })
        seen.add(term.lower())
        added += 1
    if added:
        g_json.write_text(json.dumps(existing, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        g_js.write_text(
            "window.TECH_GLOSSARY = " + json.dumps(existing, ensure_ascii=False, indent=2) + ";\n",
            encoding="utf-8",
        )
    return added


def sync_study_to_mywiki(folder: str, mywiki_root: Path, studies_root: Path = STUDIES_ROOT) -> str:
    study_dir = studies_root / folder
    data = json.loads((study_dir / "data.json").read_text(encoding="utf-8"))
    notes_md = (study_dir / "notes.md").read_text(encoding="utf-8")

    cat_info = CATEGORY_MAP.get(data["category"], CATEGORY_MAP["01_cpu"])
    date_compact = data["date"].replace("-", "")
    dest_dir = mywiki_root / "_sources" / "Study" / Path(cat_info["mywiki_subdir"])
    dest_dir.mkdir(parents=True, exist_ok=True)
    dest_file = dest_dir / f'{date_compact}_{data["slug"]}.md'
    dest_file.write_text(notes_md, encoding="utf-8")

    # Upsert new glossary entries into MyWiki/references/modem-phy-glossary.md
    glossary_md = mywiki_root / "references" / "modem-phy-glossary.md"
    if glossary_md.exists() and data.get("glossary"):
        g_text = glossary_md.read_text(encoding="utf-8")
        new_rows = []
        for g in data["glossary"]:
            term = str(g.get("term", "")).strip()
            if not term or f"| **{term}** |" in g_text:
                continue
            new_rows.append(
                f'| **{term}** | {g.get("full_name","")} | {g.get("desc","")} | {g.get("domain","Tech Study")} |'
            )
        if new_rows:
            anchor = "\n---\n\n## 🔗 연관 문서"
            if anchor in g_text:
                g_text = g_text.replace(anchor, "\n" + "\n".join(new_rows) + anchor, 1)
                glossary_md.write_text(g_text, encoding="utf-8")

    return dest_file.relative_to(mywiki_root).as_posix()


def generate_study(
    raw_title: str,
    body: str,
    actor: str = "",
    api_key: str = "",
    study_override: Optional[Dict[str, Any]] = None,
    studies_root: Path = STUDIES_ROOT,
    catalog_json: Path = CATALOG_JSON,
    catalog_js: Path = CATALOG_JS,
    glossary_json: Path = GLOSSARY_JSON,
    glossary_js: Path = GLOSSARY_JS,
) -> Dict[str, Any]:
    if not is_allowed_actor(actor):
        raise PermissionError(f"Actor '{actor}' is not allowed to trigger Tech Study IssueOps.")

    topic = clean_issue_title(raw_title)
    cat_hint = parse_category_hint(body)
    date_str = datetime.date.today().isoformat()

    if study_override is not None:
        study = dict(study_override)
    else:
        study = call_gemini_study(topic, body, cat_hint, api_key or os.environ.get("GEMINI_API_KEY", ""))

    cat_key = str(study.get("category", "")).strip().lower()
    if cat_key not in CATEGORY_MAP:
        cat_key = cat_hint if cat_hint in CATEGORY_MAP else infer_category_fallback(topic + "\n" + body)
    study["category"] = cat_key
    study["slug"] = slugify_ascii(study.get("slug") or topic, fallback="tech-study")
    study["date"] = date_str
    cat_info = CATEGORY_MAP[cat_key]

    folder = f'{date_str}_{study["slug"]}'
    study_dir = studies_root / folder
    study_dir.mkdir(parents=True, exist_ok=True)

    pages_url = f"https://kihokil.github.io/Report/tech-research/studies/{folder}/index.html"
    md_text = render_markdown(study, date_str, pages_url)
    html_text = render_html(study, date_str)

    (study_dir / "data.json").write_text(json.dumps(study, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    (study_dir / "notes.md").write_text(md_text, encoding="utf-8")
    (study_dir / "index.html").write_text(html_text, encoding="utf-8")

    catalog_entry = {
        "folder": folder,
        "date": date_str,
        "title": study["title"],
        "summary": study.get("summary", ""),
        "category": cat_key,
        "category_label": cat_info["label"],
        "track": cat_info["track"],
        "badge_color": cat_info["badge_color"],
        "href": f"studies/{folder}/index.html",
        "mywiki_subdir": cat_info["mywiki_subdir"],
    }
    update_catalog(catalog_entry, catalog_json=catalog_json, catalog_js=catalog_js)
    upsert_report_glossary(study.get("glossary") or [], g_json=glossary_json, g_js=glossary_js)

    return {
        "folder": folder,
        "title": study["title"],
        "category": cat_key,
        "category_label": cat_info["label"],
        "pages_url": pages_url,
        "hub_url": "https://kihokil.github.io/Report/tech-research/#study-archive",
        "mywiki_path": "",
    }


def main() -> None:
    parser = argparse.ArgumentParser(description="Tech Study & Q&A IssueOps Agent")
    parser.add_argument("--title", default="")
    parser.add_argument("--body", default="")
    parser.add_argument("--actor", default="")
    parser.add_argument("--sync-folder", default="")
    parser.add_argument("--mywiki-root", default="")
    parser.add_argument("--output-json", default="")
    args = parser.parse_args()

    if args.sync_folder and args.mywiki_root:
        rel_path = sync_study_to_mywiki(args.sync_folder, Path(args.mywiki_root))
        if args.output_json and Path(args.output_json).exists():
            res = json.loads(Path(args.output_json).read_text(encoding="utf-8"))
            res["mywiki_path"] = rel_path
            Path(args.output_json).write_text(json.dumps(res, ensure_ascii=False, indent=2), encoding="utf-8")
        print(f"[OK] Mirrored Tech Study note to MyWiki: {rel_path}")
        return

    res = generate_study(args.title, args.body, actor=args.actor)
    if args.output_json:
        Path(args.output_json).write_text(json.dumps(res, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"[OK] Generated Tech Study note: {res['folder']} -> {res['pages_url']}")


if __name__ == "__main__":
    main()
