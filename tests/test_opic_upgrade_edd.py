#!/usr/bin/env python3
"""
5-Gate EDD Verification Suite for OPIc Study v3.0 Upgrade
(YouTube Dedup · Grammar QA · Overall Expression Bank · My Story Evolution & PII Guard · PWA Shell)
"""

import json
import shutil
import sys
import tempfile
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO_ROOT / "scripts"))
import opic_youtube_agent as yt
import opic_mystory_agent as ms


def test_gate1_duplicate_video_blocking():
    cat = yt.load_catalog()
    assert cat["lessons"], "Catalog must have at least 1 lesson"
    sample_id = cat["lessons"][0]["youtube_id"]
    for url in [
        f"https://youtu.be/{sample_id}",
        f"https://www.youtube.com/watch?v={sample_id}&t=42s",
        f"https://www.youtube.com/shorts/{sample_id}",
    ]:
        _, parsed_id = yt.extract_youtube_url_and_id(url)
        assert parsed_id == sample_id, f"Failed to parse ID from {url}"
        dup = yt.find_duplicate_video_id(parsed_id, catalog=cat)
        assert dup is not None, f"Duplicate not detected for {url}"
    assert yt.find_duplicate_video_id("NONEXIST999", catalog=cat) is None
    print("✅ PASS | Gate 1: YouTube Duplicate Video Blocking (youtu.be / watch / shorts)")


def test_gate2_grammar_qa():
    dirty = {
        "combos": [{
            "id": "q1",
            "question": "Tell me about problems during using a app.",
            "chunks": [{
                "label": "test",
                "en": "We had a unbelievable time at an university, and I didn't went because I was go to discuss about more better informations."
            }]
        }],
        "cards": [{"good": "a honest mistake"}]
    }
    clean = yt.run_grammar_qa_gate(dirty, use_gemini=False)
    q = clean["combos"][0]["question"]
    en = clean["combos"][0]["chunks"][0]["en"]
    card = clean["cards"][0]["good"]
    assert "while using" in q and "an app" in q, f"Question not fixed: {q}"
    assert "an unbelievable" in en and "a university" in en, f"Articles not fixed: {en}"
    assert "didn't go" in en and "I went" in en, f"Verb tense not fixed: {en}"
    assert "discuss about" not in en and "much better" in en and "information." in en, f"Idioms/nouns not fixed: {en}"
    assert card == "an honest mistake", f"Card not fixed: {card}"
    assert len(clean["grammar_audit"]) >= 7
    print(f"✅ PASS | Gate 2: Grammar QA Gate ({len(clean['grammar_audit'])} defects caught & fixed)")


def test_gate3_overall_expression_bank():
    items = yt.collect_overall_expressions()
    assert len(items) >= 60, f"Expected >=60 aggregated expressions, got {len(items)}"
    funcs = {it["func"] for it in items}
    assert len(funcs) >= 4, f"Expected diverse functional categories, got {funcs}"
    overall_html = (REPO_ROOT / "study" / "opic" / "overall.html").read_text(encoding="utf-8")
    assert "overall_data.js" in overall_html and "pwa_shell.js" in overall_html
    assert overall_html.count("pwa_shell.js") == 1, "Duplicate pwa_shell.js detected in overall.html"
    print(f"✅ PASS | Gate 3: Overall Expression Bank ({len(items)} unique expressions across {len(funcs)} categories)")


def test_gate4_mystory_evolution_and_pii_guard():
    with tempfile.TemporaryDirectory() as td:
        tmp = Path(td)
        sj = tmp / "stories.json"
        sjs = tmp / "stories_data.js"
        shutil.copy(REPO_ROOT / "study" / "opic" / "my-story" / "stories.json", sj)
        before = json.loads(sj.read_text(encoding="utf-8"))
        cafe_before = next(s for s in before["stories"] if s["id"] == "survey-cafe-cooking")
        orig_ih = cafe_before["ih_script"]

        res = ms.apply_mystory_update(
            raw_title="[MyStory] 카페 에피소드",
            body="카페에서 Kiho Kil이 Samsung 직원과 a unbelievable 커피를 마신 썰",
            actor="KIHOKIL",
            api_key="",
            stories_json=sj,
            stories_js=sjs,
            mywiki_root=tmp,
        )
        assert res["story_id"] == "survey-cafe-cooking"
        assert res["version"] != cafe_before["version"] and "AL" in res["version"]
        after_txt = sj.read_text(encoding="utf-8")
        assert "Kiho Kil" not in after_txt, "PII leak: real full name found!"
        assert "Samsung" not in after_txt, "Company name leak found!"
        after = json.loads(after_txt)
        cafe_after = next(s for s in after["stories"] if s["id"] == "survey-cafe-cooking")
        assert "a unbelievable" not in json.dumps(cafe_after, ensure_ascii=False), "Grammar error leaked into story!"
        assert cafe_after["ih_script"] == orig_ih, "Original IH backbone was altered!"
        assert (tmp / "_sources" / "Study" / "Opic" / "My-Story" / "00_My_OPIc_Story_Bank_Seed.md").exists()

        # Unauthorized actor must be blocked
        blocked = False
        try:
            ms.apply_mystory_update("[MyStory]", "hack", actor="random_user", stories_json=sj, stories_js=sjs)
        except PermissionError:
            blocked = True
        assert blocked, "Unauthorized actor was not blocked!"
    print("✅ PASS | Gate 4: My Story Incremental Evolution, IH Backbone Preservation, Owner-Only & 0% PII Leak")


def test_gate5_pwa_and_non_interference():
    manifest = json.loads((REPO_ROOT / "manifest.json").read_text(encoding="utf-8"))
    assert manifest["display"] == "standalone"
    for p in [
        REPO_ROOT / "sw.js",
        REPO_ROOT / "assets" / "icon-192.png",
        REPO_ROOT / "assets" / "icon-512.png",
        REPO_ROOT / "assets" / "pwa_shell.css",
        REPO_ROOT / "assets" / "pwa_shell.js",
        REPO_ROOT / "study" / "opic" / "my-story" / "index.html",
    ]:
        assert p.exists() and p.stat().st_size > 0, f"Missing PWA/App file: {p}"
    wf_opic = (REPO_ROOT / ".github" / "workflows" / "agent_opic_study.yml").read_text(encoding="utf-8")
    wf_ms = (REPO_ROOT / ".github" / "workflows" / "agent_opic_mystory.yml").read_text(encoding="utf-8")
    assert "!startsWith(github.event.issue.title, '[MyStory]')" in wf_opic
    assert "!startsWith(github.event.issue.title, '[OPIc]')" in wf_ms
    print("✅ PASS | Gate 5: PWA Manifest/Icons/SW & Cross-Workflow Non-Interference")


def test_gate6_al_variant_generation():
    with tempfile.TemporaryDirectory() as td:
        tmp = Path(td)
        sj = tmp / "stories.json"
        sjs = tmp / "stories_data.js"
        shutil.copy(REPO_ROOT / "study" / "opic" / "my-story" / "stories.json", sj)
        before = json.loads(sj.read_text(encoding="utf-8"))
        movie_before = next(s for s in before["stories"] if s["id"] == "survey-movie")
        orig_chunks_len = len(movie_before["al_chunks"])
        orig_var_len = len(movie_before.get("al_variants", []))

        res = ms.apply_mystory_update(
            raw_title="[MyStory] [AL생성] 영화 트렌드 AL 답변",
            body="mode: generate-al\n대상 스토리: survey-movie\n유형: Q14~15: 사회 트렌드·이슈 의견 AL\n개인 힌트: Kiho Kil과 Samsung 동료들이 a unbelievable OTT 트렌드 얘기",
            actor="KIHOKIL",
            api_key="",
            stories_json=sj,
            stories_js=sjs,
            mywiki_root=tmp,
        )
        assert res["story_id"] == "survey-movie"
        assert res["version"] != movie_before["version"] and "AL" in res["version"]
        assert len(movie_before.get("questions", [])) >= 4, "Expected >=4 expected questions in survey-movie!"
        after = json.loads(sj.read_text(encoding="utf-8"))
        movie_after = next(s for s in after["stories"] if s["id"] == "survey-movie")
        assert len(movie_after["al_chunks"]) == orig_chunks_len, "Base al_chunks should not be overwritten!"
        assert len(movie_after.get("al_variants", [])) == orig_var_len + 1, "Expected 1 new generated AL variant!"
        var_json = json.dumps(movie_after["al_variants"][-1], ensure_ascii=False)
        assert "Kiho Kil" not in var_json and "Samsung" not in var_json, "PII leak in generated AL variant!"
        assert "a unbelievable" not in var_json, "Grammar error leaked into generated AL variant!"
        md_txt = (tmp / "_sources" / "Study" / "Opic" / "My-Story" / "00_My_OPIc_Story_Bank_Seed.md").read_text(encoding="utf-8")
        assert f"추가 AL 답변 #{orig_var_len + 1}" in md_txt
    print("✅ PASS | Gate 6: Theme-Based LLM AL Variant Generator (Preserves Base · Grammar QA · 0% PII · MyWiki Export)")


def test_gate7_custom_qa_import():
    with tempfile.TemporaryDirectory() as td:
        tmp = Path(td)
        sj = tmp / "stories.json"
        sjs = tmp / "stories_data.js"
        shutil.copy(REPO_ROOT / "study" / "opic" / "my-story" / "stories.json", sj)
        before = json.loads(sj.read_text(encoding="utf-8"))
        park_before = next(s for s in before["stories"] if s["id"] == "survey-park")
        orig_q_cnt = len(park_before["questions"])

        body = (
            "[직접추가] mode: add-custom-qa\n"
            "대상: survey-park\n"
            "라벨: 💬 ChatGPT · 공원 피크닉\n"
            "출처: ChatGPT\n"
            "질문: Tell me about a fun picnic you had at a park.\n"
            "영어 답변:\n"
            "Last spring, I went on a unbelievable picnic with my family. "
            "We brought homemade kimbap and played catch on the grass. "
            "Kiho Kil and Samsung friends loved the breeze during walking around the lake.\n"
            "한글 해석:\n"
            "지난봄 가족들과 공원 피크닉을 갔어요."
        )
        res = ms.apply_mystory_update(
            raw_title="[MyStory] [직접추가] 공원 피크닉 ChatGPT Q&A",
            body=body,
            actor="KIHOKIL",
            api_key="",
            stories_json=sj,
            stories_js=sjs,
            mywiki_root=tmp,
        )
        assert res["story_id"] == "survey-park"
        after = json.loads(sj.read_text(encoding="utf-8"))
        park_after = next(s for s in after["stories"] if s["id"] == "survey-park")
        assert len(park_after["questions"]) == orig_q_cnt + 1, "Custom Q&A not appended!"
        added = park_after["questions"][-1]
        added_json = json.dumps(added, ensure_ascii=False)
        assert len(added["al_chunks"]) >= 2, "Expected auto-chunking into >=2 shadowing chunks!"
        assert "an unbelievable" in added_json and "while walking" in added_json, f"Grammar QA missed error: {added_json}"
        assert "Kiho Kil" not in added_json and "Samsung" not in added_json, "PII leak in custom Q&A!"
        assert "homemade kimbap" in added_json, "User pasted wording was lost!"
    print("✅ PASS | Gate 7: ChatGPT/Custom Q&A Import (Auto-Chunking · Preserves Wording · Grammar QA · 0% PII)")


def test_gate8_approved_as_is_to_be_apply():
    with tempfile.TemporaryDirectory() as td:
        tmp = Path(td)
        sj = tmp / "stories.json"
        sjs = tmp / "stories_data.js"
        shutil.copy(REPO_ROOT / "study" / "opic" / "my-story" / "stories.json", sj)
        approved_chunks = [
            {"label": "도입", "en": "I had a unbelievable espresso with Kiho Kil from Samsung, and it really [suited my mood].", "ko": "기분에 딱 맞는 에스프레소를 마셨어요."},
            {"label": "마무리", "en": "Looking back, it helped me [unwind] and recharge.", "ko": "돌이켜보면 긴장을 풀고 재충전할 수 있었어요."},
        ]
        body = (
            "[승인반영] mode: apply-approved\n"
            "대상 테마: survey-cafe-cooking\n"
            "대상 질문: cafe-q1\n"
            "사유: YouTube 표현(suit my mood) 1회성 이식 승인\n"
            "추가 표현: suit my mood (YT), looking back (YT)\n"
            "승인 JSON:\n"
            + json.dumps(approved_chunks, ensure_ascii=False)
        )
        res = ms.apply_mystory_update(
            raw_title="[MyStory] [승인반영] 카페 Q1 YouTube 표현 이식",
            body=body,
            actor="KIHOKIL",
            api_key="",
            stories_json=sj,
            stories_js=sjs,
            mywiki_root=tmp,
        )
        assert res["story_id"] == "survey-cafe-cooking"
        after = json.loads(sj.read_text(encoding="utf-8"))
        cafe = next(s for s in after["stories"] if s["id"] == "survey-cafe-cooking")
        q1 = next(q for q in cafe["questions"] if q["qid"] == "cafe-q1")
        q1_txt = json.dumps(q1, ensure_ascii=False)
        assert "an unbelievable espresso" in q1_txt, f"Grammar QA missed error: {q1_txt}"
        assert "Kiho Kil" not in q1_txt and "Samsung" not in q1_txt, "PII leaked in approved apply!"
        assert "suited my mood" in q1_txt, "Approved wording not preserved!"
        assert "suit my mood (YT)" in q1["yt_expressions_used"]
    print("✅ PASS | Gate 8: Human-in-the-Loop Approved As-Is/To-Be Apply (Preserves Approved Wording · Grammar QA · 0% PII)")


def test_gate9_app_pages_render_and_features_smoke():
    """Verify every app HTML page renders all expected features, zero broken local assets, and valid JS."""
    import re
    import subprocess

    # 1. Check all core pages + all lesson pages for broken local refs & JS syntax
    pages = [
        REPO_ROOT / "index.html",
        REPO_ROOT / "study" / "opic" / "index.html",
        REPO_ROOT / "study" / "opic" / "overall.html",
        REPO_ROOT / "study" / "opic" / "my-story" / "index.html",
    ] + sorted((REPO_ROOT / "study" / "opic" / "lessons").glob("*/index.html"))
    assert len(pages) >= 10, f"Expected >=10 app pages, got {len(pages)}"

    for page in pages:
        txt = page.read_text(encoding="utf-8")
        assert len(txt) > 500, f"Page looks empty: {page}"
        # Local CSS/JS/manifest refs must exist
        for ref in re.findall(r'(?:href|src)="([^"]+)"', txt):
            if ref.startswith(("http", "https", "#", "data:", "javascript:", "mailto:")) or "' +" in ref:
                continue
            clean = ref.split("?")[0].split("#")[0]
            if not clean:
                continue
            target = (page.parent / clean).resolve()
            assert target.exists(), f"Broken local ref in {page.relative_to(REPO_ROOT)}: {ref}"
        # Inline JS syntax check via node --check
        for idx, sc in enumerate(re.findall(r"<script(?:\s[^>]*)?>(.*?)</script>", txt, re.S)):
            if not sc.strip():
                continue
            with tempfile.NamedTemporaryFile("w", suffix=".js", delete=False, encoding="utf-8") as tf:
                tf.write(sc)
                tp = tf.name
            r = subprocess.run(["node", "--check", tp], capture_output=True, text=True)
            Path(tp).unlink(missing_ok=True)
            assert r.returncode == 0, f"Inline JS syntax error in {page.relative_to(REPO_ROOT)} #{idx}: {r.stderr}"

    # 2. Verify expected features on each key app page
    ms_html = (REPO_ROOT / "study" / "opic" / "my-story" / "index.html").read_text(encoding="utf-8")
    for required_tok in [
        "yt-transplant-box", "edit-diff-box", "custom-qa-box", "dict-modal", "strategy-box",
        "playCurrentQuestionContinuous", "playCurrentQuestionEcho", "restartCurrentQuestion",
        "playFromChunk", "restartFullPlaylist", "jumpPlaylistTo", "stepPlaylist", "pl-start-select",
        "pl-seek", "pl-queue-list", "cyclePlLoop", "togglePlShuffle", "setPlSleepTimer", "togglePlBookmarkFilter",
        "openDictionary", "runHitlPreview", "approveHitlApply", "addCustomQaInstant", "dictionary_data.js", "overall_data.js",
    ]:
        assert required_tok in ms_html, f"Missing expected feature '{required_tok}' in my-story/index.html"
    assert "ai-gen-box" not in ms_html, "Removed legacy 'ai-gen-box' still present in my-story/index.html"

    opic_hub = (REPO_ROOT / "study" / "opic" / "index.html").read_text(encoding="utf-8")
    for required_tok in ["쉐도잉 훈련 시작", "my-story/index.html", "overall.html", "forceRefreshApp"]:
        assert required_tok in opic_hub, f"Missing '{required_tok}' in study/opic/index.html"

    # 3. Execute data bundles in Node to guarantee runtime hydration of all app pages
    node_probe = (
        "global.window = global;"
        "require('./study/opic/my-story/stories_data.js');"
        "require('./study/opic/my-story/dictionary_data.js');"
        "require('./study/opic/overall_data.js');"
        "if(!window.OPIC_MY_STORIES || window.OPIC_MY_STORIES.stories.length < 11) process.exit(11);"
        "if(window.OPIC_MY_STORIES.total_questions < 100) process.exit(12);"
        "if(!window.OPIC_DICTIONARY || window.OPIC_DICTIONARY.length < 150) process.exit(13);"
        "if(!window.OPIC_OVERALL_DATA || window.OPIC_OVERALL_DATA.expressions.length < 60) process.exit(14);"
        "console.log('HYDRATION_OK:' + window.OPIC_MY_STORIES.total_questions + 'qs/' + window.OPIC_DICTIONARY.length + 'dict/' + window.OPIC_OVERALL_DATA.expressions.length + 'yt');"
    )
    res = subprocess.run(["node", "-e", node_probe], cwd=str(REPO_ROOT), capture_output=True, text=True)
    assert res.returncode == 0 and "HYDRATION_OK:" in res.stdout, f"Node data hydration failed: {res.stdout} {res.stderr}"
    print(f"✅ PASS | Gate 9: All {len(pages)} App Pages Render, Zero Broken Assets, Feature DOM & Runtime Hydration ({res.stdout.strip()})")


if __name__ == "__main__":
    test_gate1_duplicate_video_blocking()
    test_gate2_grammar_qa()
    test_gate3_overall_expression_bank()
    test_gate4_mystory_evolution_and_pii_guard()
    test_gate5_pwa_and_non_interference()
    test_gate6_al_variant_generation()
    test_gate7_custom_qa_import()
    test_gate8_approved_as_is_to_be_apply()
    test_gate9_app_pages_render_and_features_smoke()
    print("\n🎉 ALL 9 OPIC UPGRADE EDD GATES PASSED (100% GREEN)!")
