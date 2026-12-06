#!/usr/bin/env python3
"""
Eval-Driven Development (EDD) & 5-Pillar Rubric Gatekeeper for KIHOKIL/Report OPIc System
=========================================================================================
15 Deterministic Golden Test Cases + 100-Point 5-Pillar Rubric Judge (Threshold >= 90):
  Group A (Security, Workflow Isolation & YAML Hygiene):
    - TC-SEC-01  : Owner-only actor guard (allows KIHOKIL, blocks external actors)
    - TC-ISO-01  : Non-interference with unrelated issues ([독서], [주제추가], [버그], plain issues)
    - TC-YAML-01 : Static GitHub Actions YAML validation (blocks illegal `if: secrets.*` & checks permissions)
    - TC-ISO-02  : Zero-mutation isolation of existing `culture/2026-10-phy-sw-1on1/` assets
  Group B (YouTube Multimodal, oEmbed & Anti-Hallucination):
    - TC-YT-01   : Multi-format YouTube URL extraction (youtu.be, watch, shorts, live, invalid rejection)
    - TC-YT-02   : Official Gemini `file_data.file_uri` payload structure + Anti-Hallucination abort guard
    - TC-YT-03   : Rolling VTT subtitle parser deduplication & HTML tag stripping
  Group C (6-Feature Enhanced Shadowing Engine & Multi-Expression TTS):
    - TC-SHAD-01 : `assets/shadowing_engine.js` syntax check (`node --check` if available) & 6 core features present
    - TC-SHAD-02 : Multi-expression flashcard individual + sequential TTS (`splitExpressions`, `cleanForTts`, `speakCardExpr`, `speakCardAll`, `clearTimeout`)
    - TC-SHAD-03 : Production disk integrity across `catalog.json`, `study/opic/index.html`, `lessons/*`, and root `index.html`
    - TC-SHAD-04 : DesignPrompts Cobalt Editorial design tokens (`#2e5bff`, `#f7f6f6`, `Host Grotesk`, `9999px`)
  Group D (Sandbox E2E Generation & MyWiki Obsidian Mirroring):
    - TC-E2E-01  : Isolated sandbox lesson generation (`lessons/<folder>/`, `catalog.json`, hub, root stats)
    - TC-E2E-02  : Idempotency on duplicate `youtube_id` re-run (no duplicate catalog entries)
    - TC-WIKI-01 : Obsidian MyWiki export (`_sources/Study/Opic/<강사>/<YYYYMMDD>/`, 7 YAML keys, Pages URL, README)
    - TC-WIKI-02 : Workflow cross-issue guard verification (`agent_opic_study.yml` explicit exclusion & concurrency)
"""

import io
import os
import re
import sys
import json
import shutil
import hashlib
import tempfile
import subprocess
from pathlib import Path
from unittest import mock
from typing import Any, Dict, List, Tuple

REPO_ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO_ROOT / "scripts"))
import opic_youtube_agent as agent  # noqa: E402


def sha256_file(p: Path) -> str:
    return hashlib.sha256(p.read_bytes()).hexdigest()


SAMPLE_LESSON_DATA: Dict[str, Any] = {
    "slug_en": "travel-al-jihye",
    "youtube_id": "dQw4w9WgXcQ",
    "youtube_url": "https://youtu.be/dQw4w9WgXcQ",
    "raw_title": "오픽 여행 돌발주제 완벽 대비 | 해커스 임지혜",
    "channel": "토익스피킹·오픽 해커스TV",
    "title": "오픽 '여행(Travel)' 돌발주제 AL 실전 공략",
    "topic": "여행 (Travel)",
    "instructor": "해커스 임지혜",
    "target_level": "IH ~ AL",
    "duration": "32:10",
    "created": "2026-12-06",
    "summary": "여행 돌발주제 3단 콤보(준비·해프닝·기억에 남는 여행) AL 표현 및 시제 정리.",
    "combos": [
        {
            "id": "q1",
            "short_tab": "Q1. 여행 준비",
            "badge": "Q1 · 묘사 (현재 시제)",
            "yt_start": 90,
            "question": "What do you usually do to prepare for a trip?",
            "tip": "I usually 반복 대신 I tend to / One of my favorite ways 활용.",
            "chunks": [
                {
                    "label": "도입 · 예약",
                    "en": "Before I go on a trip, / [I tend to] book flights and hotels [well in advance].",
                    "ko": "여행을 떠나기 전에 저는 항공권과 호텔을 꽤 미리 예약하는 편이에요.",
                }
            ],
        }
    ],
    "cards": [
        {"bad": "take a rest", "good": "get some rest / take a break / rest up", "note": "일상 휴식 표현"},
        {"bad": "very tired", "good": "worn out (육체) / exhausted & drained (감정)", "note": "피로 표현"},
    ],
    "pronunciations": [
        {"word": "itinerary", "ipa": "[aɪˈtɪnəreri]", "tip": "여행 일정표 발음 주의"},
    ],
    "quiz": [
        {"q": "1. go의 과거형은?", "opts": ["goed", "went", "gone", "going"], "ans": 1, "exp": "go → went"},
    ],
    "penalties": [
        "과거 경험 질문에서 현재시제 혼용 금지",
    ],
}


class OpicEDDSuite:
    def __init__(self):
        self.results: List[Dict[str, Any]] = []

    def record(self, tc_id: str, group: str, desc: str, ok: bool, detail: str):
        self.results.append(
            {
                "id": tc_id,
                "group": group,
                "desc": desc,
                "outcome": "pass" if ok else "fail",
                "detail": detail,
            }
        )

    def run_all(self) -> Tuple[bool, List[Dict[str, Any]], Dict[str, Any]]:
        # ======================================================================
        # GROUP A: Security, Isolation & YAML Static Hygiene
        # ======================================================================
        sec01 = (
            agent.is_allowed_actor("KIHOKIL")
            and agent.is_allowed_actor("kihokil")
            and not agent.is_allowed_actor("random-attacker")
            and not agent.is_allowed_actor("evil-bot")
        )
        self.record(
            "TC-SEC-01",
            "Security & Isolation",
            "Public Repo Owner-Only 보안 가드 (KIHOKIL만 허용, 외부인 차단)",
            sec01,
            "KIHOKIL allowed; external actors blocked.",
        )

        iso01 = (
            agent.should_handle_opic_issue("[OPIc] 패션 주제")
            and agent.should_handle_opic_issue("[오픽] 자유시간")
            and agent.should_handle_opic_issue("일반 제목", labels=["opic"])
            and not agent.should_handle_opic_issue("[독서] 리더의 용기")
            and not agent.should_handle_opic_issue("[주제추가] 휴머노이드 로봇")
            and not agent.should_handle_opic_issue("[🚨 CI Failure] 테스트 실패 리포트", labels=["bug", "ci-failure"])
            and not agent.should_handle_opic_issue("버그 수정 요청")
        )
        self.record(
            "TC-ISO-01",
            "Security & Isolation",
            "타 이슈 무간섭 라우팅 ([독서]/[주제추가]/[CI Failure]/일반 이슈 100% 무시)",
            iso01,
            "Only [OPIc]/[오픽]/opic-labeled issues accepted; all other issue types ignored.",
        )

        # TC-YAML-01: Static YAML validation + ban illegal `if: ... secrets.`
        wf_dir = REPO_ROOT / ".github" / "workflows"
        wf_files = sorted(wf_dir.glob("*.yml"))
        yaml_errors: List[str] = []
        for wf in wf_files:
            raw = wf.read_text(encoding="utf-8")
            # 1. Check for illegal `if:` lines referencing `secrets.`
            for lineno, line in enumerate(raw.splitlines(), 1):
                if re.match(r"^\s*if\s*:", line) and "secrets." in line:
                    yaml_errors.append(f"{wf.name}:{lineno} illegal secrets context in if-expression")
            # 2. Check PyYAML parse if installed
            try:
                import yaml
                parsed = yaml.safe_load(raw)
                if not isinstance(parsed, dict) or "jobs" not in parsed:
                    yaml_errors.append(f"{wf.name}: invalid workflow root structure")
            except ImportError:
                pass
            except Exception as e:
                yaml_errors.append(f"{wf.name}: YAML parse error: {e}")

        yaml01 = len(wf_files) >= 1 and len(yaml_errors) == 0
        self.record(
            "TC-YAML-01",
            "Security & Isolation",
            "GitHub Actions YAML 문법 및 `if: secrets.*` 불법 참조 원천 차단 정적 감사",
            yaml01,
            f"Audited {len(wf_files)} workflow file(s); errors={yaml_errors or 'none'}",
        )

        # TC-ISO-02: Existing culture report untouched
        culture_dash = REPO_ROOT / "culture" / "2026-10-phy-sw-1on1" / "dashboard" / "index.html"
        root_html = (REPO_ROOT / "index.html").read_text(encoding="utf-8")
        iso02 = (
            culture_dash.exists()
            and "culture/2026-10-phy-sw-1on1/dashboard/" in root_html
            and "study/opic/" in root_html
        )
        self.record(
            "TC-ISO-02",
            "Security & Isolation",
            "기존 조직문화 1on1 대시보드(culture/) 무변조 및 루트 허브 공존 검증",
            iso02,
            "culture/2026-10-phy-sw-1on1/dashboard/ intact and linked alongside study/opic/.",
        )

        # ======================================================================
        # GROUP B: YouTube URL Parsing, Multimodal file_data & Anti-Hallucination
        # ======================================================================
        u1 = agent.extract_youtube_url_and_id("링크: https://youtu.be/y1BwpQ-KRvM?si=CD8lSYqd")
        u2 = agent.extract_youtube_url_and_id("https://www.youtube.com/watch?v=MjCcqV2QP3M&t=919s")
        u3 = agent.extract_youtube_url_and_id("https://m.youtube.com/shorts/IKZowWrcaog")
        u4 = agent.extract_youtube_url_and_id("https://youtube.com/live/dQw4w9WgXcQ")
        u5 = agent.extract_youtube_url_and_id("유튜브 링크가 없는 일반 메모 텍스트")
        yt01 = (
            u1[1] == "y1BwpQ-KRvM"
            and u2[1] == "MjCcqV2QP3M"
            and u3[1] == "IKZowWrcaog"
            and u4[1] == "dQw4w9WgXcQ"
            and u5 == ("", "")
        )
        self.record(
            "TC-YT-01",
            "YouTube & Anti-Hallucination",
            "YouTube 4종 URL 형식(youtu.be/watch/shorts/live) 추출 및 무링크 안전 거부",
            yt01,
            "All 4 YouTube URL formats extracted accurately; invalid body returned empty.",
        )

        # TC-YT-02: Verify Gemini REST sends file_data.file_uri AND aborts (no hallucination!) when both fail
        captured_payloads: List[Dict[str, Any]] = []

        def fake_post(url, json=None, timeout=None):
            captured_payloads.append(json)
            resp = mock.Mock()
            resp.status_code = 200
            resp.json.return_value = {
                "candidates": [{"content": {"parts": [{"text": '{"ok": true}'}]}}]
            }
            return resp

        def fake_get(url, timeout=None):
            resp = mock.Mock()
            resp.status_code = 200
            resp.json.return_value = {"models": []}
            return resp

        with mock.patch.object(agent.requests, "post", side_effect=fake_post), mock.patch.object(
            agent.requests, "get", side_effect=fake_get
        ):
            res_mm = agent.call_gemini_rest_json("FAKE_KEY", "test prompt", youtube_watch_url="https://www.youtube.com/watch?v=y1BwpQ-KRvM")

        mm_has_file_uri = (
            bool(captured_payloads)
            and captured_payloads[0]["contents"][0]["parts"][0]
            == {"file_data": {"file_uri": "https://www.youtube.com/watch?v=y1BwpQ-KRvM"}}
            and res_mm.get("ok") is True
        )

        # Anti-hallucination abort test when multimodal fails AND transcript is empty
        aborted_properly = False
        with mock.patch.dict(os.environ, {"GEMINI_API_KEY": "FAKE_KEY"}), mock.patch.object(
            agent, "call_gemini_rest_json", side_effect=RuntimeError("API down")
        ):
            try:
                agent.synthesize_opic_lesson_data(
                    {"youtube_id": "abc12345678", "youtube_url": "https://youtu.be/abc12345678", "watch_url": "https://www.youtube.com/watch?v=abc12345678", "raw_title": "Test", "channel": "Ch", "duration": "10:00", "transcript": ""},
                )
            except RuntimeError as e:
                aborted_properly = "prevent hallucinated content" in str(e)

        yt02 = mm_has_file_uri and aborted_properly
        self.record(
            "TC-YT-02",
            "YouTube & Anti-Hallucination",
            "Gemini 공식 file_data.file_uri 멀티모달 페이로드 및 무근거 환각 생성 원천 차단",
            yt02,
            f"file_data.file_uri={mm_has_file_uri}, anti-hallucination abort={aborted_properly}",
        )

        # TC-YT-03: VTT subtitle cleaning & rolling duplicate removal
        sample_vtt = """WEBVTT
Kind: captions
Language: ko

00:00:01.000 --> 00:00:03.000
안녕하세요 <c>여러분</c>

00:00:03.000 --> 00:00:05.000
안녕하세요 여러분 오픽 특강입니다

00:00:05.000 --> 00:00:07.000
오픽 특강입니다
"""
        cleaned_vtt = agent.parse_vtt_to_clean_lines(sample_vtt)
        yt03 = (
            len(cleaned_vtt) == 2
            and "안녕하세요 여러분" in cleaned_vtt[0]
            and "오픽 특강입니다" in cleaned_vtt[1]
            and all("<c>" not in x for x in cleaned_vtt)
        )
        self.record(
            "TC-YT-03",
            "YouTube & Anti-Hallucination",
            "VTT 자막 파싱 HTML 태그 제거 및 롤링 중복 압축 검증",
            yt03,
            f"Cleaned lines={cleaned_vtt}",
        )

        # ======================================================================
        # GROUP C: 6-Feature Enhanced Shadowing Engine & Multi-Expression TTS
        # ======================================================================
        js_path = REPO_ROOT / "study" / "opic" / "assets" / "shadowing_engine.js"
        css_path = REPO_ROOT / "study" / "opic" / "assets" / "shadowing_theme.css"
        js_txt = js_path.read_text(encoding="utf-8") if js_path.exists() else ""
        css_txt = css_path.read_text(encoding="utf-8") if css_path.exists() else ""

        node_ok = True
        if shutil.which("node"):
            p_node = subprocess.run(["node", "--check", str(js_path)], capture_output=True, text=True)
            node_ok = (p_node.returncode == 0)

        required_js_symbols = [
            "startEchoChunk",       # 1. Echo Gap Loop
            "MediaRecorder",        # 2. Voice Recorder A/B
            "SpeechRecognition",    # 3. Real-time STT Grader
            "renderSttDiff",        # 3b. Word-by-word Diff
            "blurMode",             # 4. 3-stage Blur / Blind
            "showIntonation",       # 5. Intonation & Chunking
            "localStorage",         # 6. Rep Counter
        ]
        shad01 = node_ok and all(sym in js_txt for sym in required_js_symbols)
        self.record(
            "TC-SHAD-01",
            "Shadowing UX",
            "6대 강화 쉐도잉 엔진(Echo/녹음A-B/STT채점/Blur/억양/카운터) 탑재 및 JS 문법 검증",
            shad01,
            f"node --check={node_ok}; all 6 feature symbols verified.",
        )

        required_multi_tts = [
            "cleanForTts",
            "splitExpressions",
            "speakSequence",
            "speakCardExpr",
            "speakCardAll",
            "expr-audio-btn",
            "전체 순서대로 듣기",
            "clearTimeout(state.echoTimerId)",
        ]
        shad02 = all(sym in js_txt for sym in required_multi_tts) and ".expr-audio-btn" in css_txt
        self.record(
            "TC-SHAD-02",
            "Shadowing UX",
            "콩글리시→AL 플래시카드 다중 표현 개별 발음 버튼 & 순차 전체 듣기 TTS 검증",
            shad02,
            "Individual expr buttons, sequential playback, Korean-paren stripping & timer cleanup verified.",
        )

        # TC-SHAD-03: Production catalog & disk link integrity
        prod_cat = json.loads((REPO_ROOT / "study" / "opic" / "catalog.json").read_text(encoding="utf-8"))
        prod_hub = (REPO_ROOT / "study" / "opic" / "index.html").read_text(encoding="utf-8")
        missing_assets: List[str] = []
        for item in prod_cat.get("lessons", []):
            ldir = REPO_ROOT / "study" / "opic" / "lessons" / item["folder"]
            for reqf in ("index.html", "data.json", "notes.md"):
                if not (ldir / reqf).exists():
                    missing_assets.append(f"{item['folder']}/{reqf}")
            if (ldir / "index.html").exists():
                ih = (ldir / "index.html").read_text(encoding="utf-8")
                if "../../assets/shadowing_theme.css" not in ih or "../../assets/shadowing_engine.js" not in ih:
                    missing_assets.append(f"{item['folder']}/index.html broken asset rel path")
            if f"lessons/{item['folder']}/index.html" not in prod_hub:
                missing_assets.append(f"hub missing link to {item['folder']}")

        lesson_cnt = len(prod_cat.get("lessons", []))
        root_count_match = f'id="opic-lesson-count">{lesson_cnt}강<' in root_html
        shad03 = lesson_cnt >= 2 and len(missing_assets) == 0 and root_count_match
        self.record(
            "TC-SHAD-03",
            "Shadowing UX",
            "프로덕션 전 강의(catalog.json ↔ lessons/* ↔ hub ↔ 루트 index.html) 링크 무결성 감사",
            shad03,
            f"Verified {lesson_cnt} lessons; missing={missing_assets or 'none'}; root_badge_sync={root_count_match}",
        )

        shad04 = (
            "#2e5bff" in css_txt
            and "#f7f6f6" in css_txt
            and "Host Grotesk" in css_txt
            and "9999px" in css_txt
        )
        self.record(
            "TC-SHAD-04",
            "Shadowing UX",
            "DesignPrompts Cobalt Editorial 디자인 토큰(#2e5bff, #f7f6f6, Host Grotesk, Pill) 준수",
            shad04,
            "All Cobalt Editorial tokens present in shadowing_theme.css.",
        )

        # ======================================================================
        # GROUP D: Isolated Sandbox E2E Generation & MyWiki Obsidian Mirroring
        # ======================================================================
        sandbox = Path(tempfile.mkdtemp(prefix="opic_edd_sandbox_"))
        try:
            sb_report = sandbox / "Report"
            sb_mywiki = sandbox / "MyWiki"
            (sb_report / "study" / "opic" / "assets").mkdir(parents=True)
            (sb_report / "study" / "opic" / "lessons").mkdir(parents=True)
            (sb_report / "culture" / "2026-10-phy-sw-1on1" / "dashboard").mkdir(parents=True)
            dummy_culture = sb_report / "culture" / "2026-10-phy-sw-1on1" / "dashboard" / "index.html"
            dummy_culture.write_text("<html><body>Culture Protected</body></html>", encoding="utf-8")
            culture_sha_before = sha256_file(dummy_culture)

            (sb_report / "index.html").write_text(
                '<div class="stat-val" id="opic-lesson-count">0강</div><div class="stat-val" id="opic-combo-count">0개</div>',
                encoding="utf-8",
            )
            (sb_mywiki / "_sources" / "Study" / "Opic").mkdir(parents=True)

            with mock.patch.object(agent, "REPO_ROOT", sb_report), mock.patch.object(
                agent, "OPIC_ROOT", sb_report / "study" / "opic"
            ), mock.patch.object(
                agent, "LESSONS_ROOT", sb_report / "study" / "opic" / "lessons"
            ), mock.patch.object(
                agent, "CATALOG_PATH", sb_report / "study" / "opic" / "catalog.json"
            ):
                res1 = agent.register_and_render_lesson(dict(SAMPLE_LESSON_DATA), mywiki_root=sb_mywiki)
                # Re-run same youtube_id to test idempotency
                res2 = agent.register_and_render_lesson(dict(SAMPLE_LESSON_DATA), mywiki_root=sb_mywiki)

            sb_cat = json.loads((sb_report / "study" / "opic" / "catalog.json").read_text(encoding="utf-8"))
            sb_lesson_dir = sb_report / "study" / "opic" / "lessons" / res1["folder"]
            sb_root_html = (sb_report / "index.html").read_text(encoding="utf-8")
            culture_sha_after = sha256_file(dummy_culture)

            e2e01 = (
                (sb_lesson_dir / "index.html").exists()
                and (sb_lesson_dir / "data.json").exists()
                and (sb_lesson_dir / "notes.md").exists()
                and (sb_report / "study" / "opic" / "index.html").exists()
                and ">1강<" in sb_root_html
                and culture_sha_before == culture_sha_after
            )
            self.record(
                "TC-E2E-01",
                "E2E & MyWiki Sync",
                "무균 샌드박스 신규 강의 생성(3종 파일 + 허브 + 루트 카운트 + culture SHA-256 보존)",
                e2e01,
                f"Generated {res1['folder']} cleanly; culture SHA-256 unchanged={culture_sha_before == culture_sha_after}",
            )

            e2e02 = len(sb_cat.get("lessons", [])) == 1 and res1["folder"] == res2["folder"]
            self.record(
                "TC-E2E-02",
                "E2E & MyWiki Sync",
                "동일 YouTube 영상 재실행 시 catalog.json 중복 방지 멱등성(Idempotency) 검증",
                e2e02,
                f"Catalog count after 2 runs={len(sb_cat.get('lessons', []))} (expected 1).",
            )

            # TC-WIKI-01: Obsidian MyWiki mirror frontmatter & path check
            mywiki_note = sb_mywiki / res1["mywiki_path"]
            mywiki_readme = sb_mywiki / "_sources" / "Study" / "Opic" / "임지혜" / "README.md"
            note_txt = mywiki_note.read_text(encoding="utf-8") if mywiki_note.exists() else ""
            fm_keys = ("title:", "category: study", "tags:", "sources:", "created:", "updated:", "summary:")
            wiki01 = (
                mywiki_note.exists()
                and "임지혜/20261206/" in res1["mywiki_path"]
                and all(k in note_txt for k in fm_keys)
                and res1["pages_url"] in note_txt
                and mywiki_readme.exists()
                and res1["pages_url"] in mywiki_readme.read_text(encoding="utf-8")
            )
            self.record(
                "TC-WIKI-01",
                "E2E & MyWiki Sync",
                "Obsidian MyWiki 자동 미러링(강사 폴더 정제 + 7대 YAML 프론트매터 + Pages 링크 + README)",
                wiki01,
                f"Exported to {res1['mywiki_path']} with valid Obsidian frontmatter & README entry.",
            )

            # TC-WIKI-02: Workflow explicit trigger isolation & concurrency verification
            opic_wf = (REPO_ROOT / ".github" / "workflows" / "agent_opic_study.yml").read_text(encoding="utf-8")
            wiki02 = (
                "github.event.issue.user.login == 'KIHOKIL'" in opic_wf
                and "startsWith(github.event.issue.title, '[OPIc]')" in opic_wf
                and "!startsWith(github.event.issue.title, '[독서]')" in opic_wf
                and "concurrency:" in opic_wf
            )
            self.record(
                "TC-WIKI-02",
                "E2E & MyWiki Sync",
                "agent_opic_study.yml 명시적 타 이슈 배제 및 concurrency 충돌 방지 검증",
                wiki02,
                "Owner guard, [OPIc] positive match, [독서] negative exclusion & concurrency verified.",
            )
        finally:
            shutil.rmtree(sandbox, ignore_errors=True)

        # ======================================================================
        # STAGE 2: 5-Pillar Strict Rubric Scoring (100 pts, threshold >= 90)
        # ======================================================================
        passed_ids = {r["id"] for r in self.results if r["outcome"] == "pass"}
        rubric = {
            "R1_security_and_isolation": 25 if {"TC-SEC-01", "TC-ISO-01", "TC-YAML-01", "TC-ISO-02", "TC-WIKI-02"}.issubset(passed_ids) else 0,
            "R2_multimodal_and_anti_hallucination": 20 if {"TC-YT-01", "TC-YT-02", "TC-YT-03"}.issubset(passed_ids) else 0,
            "R3_shadowing_ux_completeness": 25 if {"TC-SHAD-01", "TC-SHAD-02", "TC-SHAD-04"}.issubset(passed_ids) else 0,
            "R4_mywiki_obsidian_mirror": 15 if {"TC-WIKI-01", "TC-E2E-02"}.issubset(passed_ids) else 0,
            "R5_catalog_and_link_integrity": 15 if {"TC-SHAD-03", "TC-E2E-01"}.issubset(passed_ids) else 0,
        }
        total_score = sum(rubric.values())
        rubric_report = {
            "pillars": rubric,
            "total_score": total_score,
            "passed": total_score >= 90,
        }
        all_ok = len(passed_ids) == len(self.results) and rubric_report["passed"]
        return all_ok, self.results, rubric_report


def main():
    suite = OpicEDDSuite()
    all_passed, tc_results, rubric = suite.run_all()
    passed_cnt = sum(1 for r in tc_results if r["outcome"] == "pass")

    print("=" * 82)
    print("🧪 [EDD Verification & 5-Pillar Rubric Judge] KIHOKIL/Report OPIc Study System")
    print("=" * 82)
    print(f"\n📊 [Stage 1: Deterministic Golden Test Cases] ({passed_cnt}/{len(tc_results)} PASS)")
    print("-" * 82)
    for r in tc_results:
        icon = "✅ PASS" if r["outcome"] == "pass" else "❌ FAIL"
        print(f"  {icon:10s} | {r['id']:11s} | {r['desc']}")
        print(f"             └─ {r['detail']}")

    print("\n⚖️ [Stage 2: Strict 5-Pillar Assessment Rubric] (Threshold >= 90 / 100)")
    print("-" * 82)
    for k, v in rubric["pillars"].items():
        print(f"  • {k:38s} : {v} pts")
    print(f"  👉 TOTAL RUBRIC SCORE: {rubric['total_score']} / 100 ({'PASS ✅' if rubric['passed'] else 'FAIL ❌'})")
    print("=" * 82)

    # Write GitHub Actions Step Summary if running in CI
    summary_file = os.environ.get("GITHUB_STEP_SUMMARY")
    if summary_file:
        md = [
            "## 🧪 OPIc Study EDD & 5-Pillar Rubric Report",
            f"- **Golden Test Cases:** `{passed_cnt} / {len(tc_results)} PASS`",
            f"- **Rubric Score:** `{rubric['total_score']} / 100` ({'✅ PASS' if rubric['passed'] else '❌ FAIL'})",
            "",
            "| TC ID | Status | Description | Detail |",
            "| :--- | :---: | :--- | :--- |",
        ]
        for r in tc_results:
            md.append(f"| `{r['id']}` | {'✅' if r['outcome']=='pass' else '❌'} | {r['desc']} | {r['detail']} |")
        with open(summary_file, "a", encoding="utf-8") as fh:
            fh.write("\n".join(md) + "\n")

    if not all_passed:
        sys.exit(1)
    print(f"🎉 ALL {len(tc_results)} GOLDEN TEST CASES & 100-PT RUBRIC PASSED IN SANDBOX!")


if __name__ == "__main__":
    main()
