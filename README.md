# 📚 Report & Study Hub (`KIHOKIL/Report`)

개인 연구, 엔지니어링 분석, 조직문화 진단 리포트와 **OPIc 강화 쉐도잉 학습실(YouTube IssueOps 자동화)**을 통합 운영하는 GitHub Pages 포털 허브입니다.

🌐 **웹 포털 바로가기 (GitHub Pages):** [https://kihokil.github.io/Report/](https://kihokil.github.io/Report/)  
🎙️ **OPIc 강화 쉐도잉 허브:** [https://kihokil.github.io/Report/study/opic/](https://kihokil.github.io/Report/study/opic/)

---

## 🗂️ 전체 카탈로그 (Hub Index)

| 분야 | 항목 | 주요 내용 | 바로가기 | 상태 |
| :---: | :--- | :--- | :---: | :---: |
| **🎓 Study** | **OPIc 강의 정리 & 강화 쉐도잉 랩** | · 모바일 YouTube 링크 등록 ➔ 1분 자동 생성 (IssueOps)<br>· 6대 쉐도잉 기능 (TTS · 에코 반복 · 녹음 A/B · AI STT 채점 · Blur · 타이머)<br>· Obsidian `MyWiki/_sources/Study/Opic/` 마크다운 노트 자동 미러링 | [🎙️ OPIc 허브](https://kihokil.github.io/Report/study/opic/)<br>[+ YouTube 추가](https://github.com/KIHOKIL/Report/issues/new?template=opic_youtube.md) | `Active` |
| **🧭 조직문화** | **PHY SW Group 1on1 조직문화 진단 (v2.0)** | · 구성원 21명 전원 173건 피드백 전수 분석<br>· 12대 카테고리 히트맵, Stop-List 10선, 15대 대책, 빅테크 벤치마크 | [📊 대시보드](https://kihokil.github.io/Report/culture/2026-10-phy-sw-1on1/dashboard/)<br>[📄 보고서](culture/2026-10-phy-sw-1on1/docs/) | `Done (v2.0)` |
| **💻 AI/ML** | **Semantic CodeGraph Indexer 연구** | · 대규모 C/C++ 코드베이스 의미론적 AST 그래프 인덱싱 | [📁 폴더](tech-research/) | `Planning` |
| **📈 금융/경제** | **채권 래더링(Bond Laddering) 전략** | · 금리 변동기 만기 분산 포트폴리오 시뮬레이션 | [📁 폴더](finance/) | `Planning` |

---

## 🏗️ 디렉터리 아키텍처

```text
Report/
├── index.html                              # 🌐 GitHub Pages 메인 포털 (Study + Reports)
├── README.md                               # 전체 아키텍처 & 운영 가이드
├── .gitignore                              # 민감 원본(*.xlsx), 로컬(.claude/), 캐시 차단
│
├── .github/
│   ├── ISSUE_TEMPLATE/
│   │   └── opic_youtube.md                 # 📱 모바일 OPIc 유튜브 3초 등록 템플릿
│   └── workflows/
│       └── agent_opic_study.yml            # 🤖 YouTube 추출 → 쉐도잉 웹앱 → MyWiki 자동 미러링
│
├── scripts/
│   └── opic_youtube_agent.py               # OPIc 자막/Gemini/HTML/Obsidian 노트 생성 엔진
│
├── study/                                  # 🎓 [학습 영역] 어학 · 강의 · 쉐도잉
│   └── opic/
│       ├── index.html                      # OPIc Study Hub 메인 (검색·카탈로그)
│       ├── catalog.json                    # 전체 OPIc 강의 레지스트리 (SSOT)
│       ├── assets/                         # 공통 6대 강화 쉐도잉 엔진 & 스타일시트
│       │   ├── shadowing_engine.js
│       │   └── shadowing_theme.css
│       └── lessons/                        # 개별 OPIc 강의 폴더 (자동 누적)
│           ├── 2026-12-06_free-time-al-jihye/
│           │   ├── index.html              # 6대 강화 쉐도잉 웹앱
│           │   ├── notes.md                # 강의 마크다운 정리 노트
│           │   └── data.json               # 구조화 콤보·플래시카드·퀴즈 데이터
│           └── 2026-09-20_health-surprise-chloe/
│
├── culture/                                # 🧭 [리포트 1] 조직문화 / 1on1 진단
│   └── 2026-10-phy-sw-1on1/
│       ├── dashboard/                      # 인터랙티브 대시보드
│       ├── docs/                           # 01~05 진단 보고서
│       └── archive/                        # v1.0 스냅샷
│
├── tech-research/                          # 💻 [리포트 2] AI / SW 엔지니어링 연구
└── finance/                                # 📈 [리포트 3] 경제 / 금융 / 투자 전략
```

---

## 📱 모바일 OPIc 강의 3초 자동 등록 & MyWiki 동기화 흐름

1. 스마트폰 GitHub 앱 ➔ `KIHOKIL/Report` ➔ **Issues → New Issue** ➔ **`🎙️ OPIc 유튜브 강의 추가`** 선택
2. 본문에 **YouTube 링크만 붙여넣고 Submit** (`KIHOKIL` 본인 계정만 실행되는 Owner-Only 보안 가드 적용)
3. GitHub Actions(`agent_opic_study.yml`)가 자동으로:
   - `study/opic/lessons/<YYYY-MM-DD>_<slug>/`에 **`index.html` (쉐도잉 웹앱) + `notes.md` + `data.json`** 생성 및 GitHub Pages 배포
   - `KIHOKIL/MyWiki` 저장소의 **`_sources/Study/Opic/<강사명>/<YYYYMMDD>/`**에 Obsidian YAML 프론트매터가 포함된 마크다운 노트를 자동 미러링 + `_sources/_index.md` 갱신
   - 이슈 댓글로 **GitHub Pages 쉐도잉 바로가기 URL**과 **MyWiki 저장 경로**를 회신하고 이슈 종료
