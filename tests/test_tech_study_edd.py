#!/usr/bin/env python3
"""
Deterministic EDD Verification Suite for Tech Study & Q&A IssueOps Agent
"""
import json
import sys
import tempfile
from pathlib import Path

REPORT_ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPORT_ROOT / "scripts"))
import tech_study_agent as agent  # noqa: E402


def main() -> None:
    # 1. Owner-only security guard
    assert agent.is_allowed_actor("KIHOKIL") is True
    assert agent.is_allowed_actor("github-actions[bot]") is True
    assert agent.is_allowed_actor("random-outsider") is False

    # 2. Strict Issue Non-Interference
    assert agent.should_handle_tech_study_issue("[TechStudy] AXI Bus QoS") is True
    assert agent.should_handle_tech_study_issue("[스터디] RISC-V CLIC") is True
    assert agent.should_handle_tech_study_issue("[질문] MIF DVFS 지연") is True
    assert agent.should_handle_tech_study_issue("Untitled", ["tech-study"]) is True
    assert agent.should_handle_tech_study_issue("[OPIc] Travel AL", ["opic"]) is False
    assert agent.should_handle_tech_study_issue("[독서] 리더의 용기") is False
    assert agent.should_handle_tech_study_issue("[주제추가] AI") is False
    assert agent.should_handle_tech_study_issue("[🚨 CI Failure]", ["ci-failure"]) is False

    # 3. Category hint parsing & fallback inference
    assert agent.parse_category_hint("- Category: `02_mem`\n") == "02_mem"
    assert agent.infer_category_fallback("AXI bus NoC QoS and MIF DRAM latency") == "02_mem"
    assert agent.infer_category_fallback("Pre-6G FR3 8Rx Rank 8 SRS t4r8") == "pre6g"

    # 4. Workflow YAML Owner-Only & Non-Interference static check
    wf_text = (REPORT_ROOT / ".github" / "workflows" / "agent_tech_study.yml").read_text(encoding="utf-8")
    assert "github.event.issue.user.login == 'KIHOKIL'" in wf_text
    assert "!startsWith(github.event.issue.title, '[OPIc]')" in wf_text
    assert "!startsWith(github.event.issue.title, '[독서]')" in wf_text
    assert "MYWIKI_PAT" in wf_text

    # 5. Sandbox E2E Generation + Idempotency + MyWiki Mirror + Glossary Upsert
    with tempfile.TemporaryDirectory() as tmp:
        tmp_path = Path(tmp)
        studies_root = tmp_path / "studies"
        cat_json = studies_root / "catalog.json"
        cat_js = studies_root / "catalog_data.js"
        g_json = tmp_path / "glossary.json"
        g_js = tmp_path / "glossary_data.js"
        g_json.write_text("[]", encoding="utf-8")
        g_js.write_text("window.TECH_GLOSSARY = [];", encoding="utf-8")

        fake_study = {
            "title": "AXI Outstanding Transaction과 NoC QoS가 모뎀 MIF 지연에 미치는 영향",
            "slug": "axi-outstanding-noc-qos-mif",
            "category": "02_mem",
            "summary": "AXI5 Outstanding과 NoC QoS 우선순위 설계를 통해 모뎀 MIF/DRAM 지연을 통제하는 원리.",
            "key_takeaways": ["AXI Outstanding 깊이가 버스 병렬성을 좌우한다", "NoC QoS로 PHY/L1 트래픽을 우선 보장한다"],
            "sections": [
                {"heading": "1. AXI Outstanding 원리", "paragraphs": ["파이프라인 병렬 전송 구조"], "bullets": ["**Read/Write ID:** 순서 보장"]}
            ],
            "glossary": [
                {"term": "AXI5", "full_name": "Advanced eXtensible Interface 5", "desc": "ARM AMBA 고대역폭 온칩 버스 표준", "domain": "Memory & Bus"}
            ],
            "sources": ["ARM AMBA AXI5 Specification"],
            "tags": ["axi", "noc-qos"],
        }

        res1 = agent.generate_study(
            raw_title="[TechStudy] AXI Outstanding & NoC QoS",
            body="- Category: `02_mem`\nMIF 지연 분석",
            actor="KIHOKIL",
            study_override=fake_study,
            studies_root=studies_root,
            catalog_json=cat_json,
            catalog_js=cat_js,
            glossary_json=g_json,
            glossary_js=g_js,
        )
        # Re-run to verify catalog idempotency
        res2 = agent.generate_study(
            raw_title="[TechStudy] AXI Outstanding & NoC QoS",
            body="- Category: `02_mem`\nMIF 지연 분석",
            actor="KIHOKIL",
            study_override=fake_study,
            studies_root=studies_root,
            catalog_json=cat_json,
            catalog_js=cat_js,
            glossary_json=g_json,
            glossary_js=g_js,
        )
        assert res1["folder"] == res2["folder"]
        assert (studies_root / res1["folder"] / "index.html").exists()
        assert (studies_root / res1["folder"] / "notes.md").exists()
        cat_data = json.loads(cat_json.read_text(encoding="utf-8"))
        assert len(cat_data["studies"]) == 1, "Idempotency failed"
        assert len(json.loads(g_json.read_text(encoding="utf-8"))) == 1, "Glossary dedup failed"

        # Mirror to fake MyWiki
        fake_wiki = tmp_path / "mywiki"
        (fake_wiki / "references").mkdir(parents=True)
        (fake_wiki / "references" / "modem-phy-glossary.md").write_text(
            "| **TCM** | Tightly Coupled Memory | 설명 | ARM |\n\n---\n\n## 🔗 연관 문서\n",
            encoding="utf-8",
        )
        rel = agent.sync_study_to_mywiki(res1["folder"], fake_wiki, studies_root=studies_root)
        assert rel.startswith("_sources/Study/Modem-CPU-Architecture/02_Memory-Bus-and-DMA/")
        assert (fake_wiki / rel).exists()
        assert "| **AXI5** |" in (fake_wiki / "references" / "modem-phy-glossary.md").read_text(encoding="utf-8")

    print("✅ ALL 5 TECH STUDY EDD CHECKS PASSED (Security · Non-Interference · Routing · Idempotency · MyWiki Mirror)!")


if __name__ == "__main__":
    main()
