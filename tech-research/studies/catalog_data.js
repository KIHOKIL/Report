window.TECH_STUDY_CATALOG = {
  "updated": "2026-12-18",
  "studies": [
    {
      "folder": "2026-12-18_mediatek-5g-modem-architecture-arm-dsp",
      "date": "2026-12-18",
      "title": "MediaTek 5G 모뎀(M80·M85·M90·T900) 아키텍처 분석: ARM CPU 및 Vector DSP 하이브리드 구조와 HW-SW Co-design",
      "summary": "MediaTek 5G 모뎀(M80·M85·M90·T900)은 단일 CPU가 아닌, 프로토콜 상위 계층(L2/L3) 제어를 담당하는 ARM Cortex-R/A 시리즈 CPU와 신호처리(L1 PHY)를 담당하는 고성능 Vector DSP 및 전용 HW 가속기가 결합된 하이브리드 헤테로지니어스(Heterogeneous) 아키텍처입니다.",
      "category": "01_cpu",
      "category_label": "CPU Core & ISA",
      "track": "Track B",
      "badge_color": "#2e5bff",
      "href": "studies/2026-12-18_mediatek-5g-modem-architecture-arm-dsp/index.html",
      "mywiki_subdir": "Modem-CPU-Architecture/01_CPU-Core-and-ISA"
    },
    {
      "folder": "2026-12-13_tim-tcm-sizing-dci-ul-zero-ipc-and-uci-on-pusch-",
      "date": "2026-12-13",
      "title": "소용량 TIM/TCM PHY 코드 이관 · DCI-to-UL Zero-IPC & UCI-on-PUSCH MSP/HW 4단 분할 아키텍처",
      "summary": "수 MB 규모의 현행 A55 PHY 코드를 소용량 TIM/TCM 기반 MSP/MVP로 이관하는 4대 전략(Hot 5~10% 분리·Overlay/Demand Paging·RVC/Zcb 압축·LUT), DCI 수신 후 DL/UL HARQ·CSI·SRS를 Zero-IPC로 직결하는 Slot Timeline Board 구조, 그리고 5G/6G 최고 난제인 UCI-on-PUSCH(HARQ-ACK+CSI Part1/2+MAC TB)의 MSP vs HW 4단 분할(값과 크기 분리 + Late-Binding HW Multiplexer) 설계를 정리.",
      "category": "03_rtos",
      "category_label": "Full-Stack SW & RTOS",
      "track": "Track B",
      "badge_color": "#0f766e",
      "href": "studies/2026-12-13_tim-tcm-sizing-dci-ul-zero-ipc-and-uci-on-pusch-/index.html",
      "mywiki_subdir": "Modem-CPU-Architecture/03_FullStack-SW-and-RTOS"
    },
    {
      "folder": "2026-12-13_arm-a55-to-c1nano-r82-custom-cpu-and-core-qa",
      "date": "2026-12-13",
      "title": "ARM Cortex-A55 ➔ A510/A520/C1-Nano · Cortex-R82 비교, Custom vs ARM 판단 및 핵심 CPU/HW 용어 6대 Q&A",
      "summary": "Cortex-A55(Armv8.2-A)의 64-bit·NEON·MTE 미지원 한계부터 후속 세대(A510·A520·C1-Nano·Cortex-R82) 비교표, Custom CPU vs ARM 계층별 하이브리드 판단표, 그리고 MTE·PAC·MPU/MMU·cL4·Embedded Rust·64-bit 유불리·NEON/SIMD/SIMT·Thumb·LLVM 핵심 Q&A 완전 정복.",
      "category": "01_cpu",
      "category_label": "CPU Core & ISA",
      "track": "Track B",
      "badge_color": "#2e5bff",
      "href": "studies/2026-12-13_arm-a55-to-c1nano-r82-custom-cpu-and-core-qa/index.html",
      "mywiki_subdir": "Modem-CPU-Architecture/01_CPU-Core-and-ISA"
    },
    {
      "folder": "2026-12-13_scu-and-noc-modem-architecture",
      "date": "2026-12-13",
      "title": "SCU(Snoop Control Unit)와 Interconnect(NoC)의 하드웨어 구조 및 모뎀 서브시스템 동작 원리",
      "summary": "SCU는 CPU 클러스터 내부의 멀티코어 L1/L2 캐시 일관성(Cache Coherency)을 하드웨어로 유지하는 유닛이며, Interconnect(NoC)는 CPU, L1 DSP, 베이스밴드 가속기, LPDDR 컨트롤러 간 트래픽을 중재·라우팅하는 SoC 전역의 고속 데이터 고속도로입니다.",
      "category": "02_mem",
      "category_label": "Memory · Bus · DMA",
      "track": "Track B",
      "badge_color": "#0284c7",
      "href": "studies/2026-12-13_scu-and-noc-modem-architecture/index.html",
      "mywiki_subdir": "Modem-CPU-Architecture/02_Memory-Bus-and-DMA"
    }
  ]
};
