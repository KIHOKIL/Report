// Auto-generated from MyWiki/references/modem-phy-glossary.md
window.TECH_GLOSSARY = [
  {
    "term": ":---",
    "aliases": [
      ":---"
    ],
    "full": ":---",
    "desc": ":---",
    "cat": "CPU · DSP",
    "vendor": ":---"
  },
  {
    "term": "VLIW",
    "aliases": [
      "VLIW"
    ],
    "full": "Very Long Instruction Word",
    "desc": "하드웨어 스케줄러 대신 컴파일러가 4개 명령어를 한 패킷(128-bit)으로 미리 묶어 1사이클에 동시 실행하는 초저전력 CPU/DSP 구조",
    "cat": "CPU · DSP",
    "vendor": "Qualcomm Hexagon"
  },
  {
    "term": "OoO",
    "aliases": [
      "OoO"
    ],
    "full": "Out-of-Order Execution",
    "desc": "범용 CPU가 런타임에 명령어 순서를 바꿔 성능을 높이는 방식. 면적과 전력 소모(ROB 등)가 커서 모뎀 DSP에서는 주로 배제됨",
    "cat": "CPU · DSP",
    "vendor": "ARM Cortex-A / 범용 CPU"
  },
  {
    "term": "IMT",
    "aliases": [
      "IMT"
    ],
    "full": "Interleaved Multi-Threading",
    "desc": "매 클럭 사이클마다 하드웨어 스레드를 0→1→2 순으로 교대 실행해 파이프라인 지연을 원천 은폐하는 멀티스레딩 기법",
    "cat": "CPU · DSP",
    "vendor": "Qualcomm Hexagon"
  },
  {
    "term": "DMT",
    "aliases": [
      "DMT"
    ],
    "full": "Dynamic Multi-Threading",
    "desc": "실행 중인 스레드가 캐시 미스 등으로 멈추면 즉시 다른 대기 스레드에 실행 슬롯을 넘겨주는 동적 멀티스레딩 기법",
    "cat": "CPU · DSP",
    "vendor": "Qualcomm Hexagon"
  },
  {
    "term": "SMT",
    "aliases": [
      "SMT"
    ],
    "full": "Simultaneous Multi-Threading",
    "desc": "단일 물리 파이프라인의 유휴 슬롯을 여러 하드웨어 스레드가 같은 사이클에 동시에 나눠 쓰는 실행 방식",
    "cat": "CPU · DSP",
    "vendor": "Qualcomm Hexagon"
  },
  {
    "term": "SIMT",
    "aliases": [
      "SIMT"
    ],
    "full": "Single Instruction, Multiple Tasks/Threads",
    "desc": "하나의 명령어를 여러 독립 벡터 연산 유닛(VEU)에 비동기로 뿌려 FFT·행렬 연산을 병렬 처리하는 방식",
    "cat": "CPU · DSP",
    "vendor": "MediaTek Coresonic"
  },
  {
    "term": "mDSP",
    "aliases": [
      "mDSP"
    ],
    "full": "Modem Digital Signal Processor",
    "desc": "L1 물리계층 제어뿐 아니라 L2/L3 프로토콜 스택까지 통합 실행하는 퀄컴 모뎀의 핵심 스칼라+벡터 프로세서",
    "cat": "CPU · DSP",
    "vendor": "Qualcomm"
  },
  {
    "term": "MDMCU",
    "aliases": [
      "MDMCU"
    ],
    "full": "Modem Microcontroller Unit",
    "desc": "미디어텍 모뎀 내부에서 L2/L3 프로토콜(RRC/NAS/MM)과 제어 플레인을 총괄하는 제어 코어(ARM R4 → 멀티스레드 MIPS 진화)",
    "cat": "CPU · DSP",
    "vendor": "MediaTek"
  },
  {
    "term": "HVX",
    "aliases": [
      "HVX"
    ],
    "full": "Hexagon Vector eXtensions",
    "desc": "1024-bit 초광폭 SIMD 벡터 연산을 지원하는 퀄컴 Hexagon 내장 코프로세서 (스레드별 동적 점유·반환)",
    "cat": "CPU · DSP",
    "vendor": "Qualcomm"
  },
  {
    "term": "HMX",
    "aliases": [
      "HMX"
    ],
    "full": "Hexagon Matrix eXtensions",
    "desc": "AI 추론·빔포밍·행렬 곱셈(Tensor)을 가속하는 퀄컴 Hexagon 전용 매트릭스 연산 가속기",
    "cat": "CPU · DSP",
    "vendor": "Qualcomm"
  },
  {
    "term": "IEU",
    "aliases": [
      "IEU"
    ],
    "full": "Integer Execution Unit",
    "desc": "Coresonic DSP에서 제어 흐름·주소 계산·스칼라 정수 연산을 전담하는 제어 유닛",
    "cat": "CPU · DSP",
    "vendor": "MediaTek Coresonic"
  },
  {
    "term": "VEU",
    "aliases": [
      "VEU"
    ],
    "full": "Vector Execution Unit",
    "desc": "Coresonic DSP에서 자체 로컬 컨트롤러와 벡터 메모리를 갖고 독립적으로 복소수 벡터 연산을 수행하는 실행 유닛",
    "cat": "CPU · DSP",
    "vendor": "MediaTek Coresonic"
  },
  {
    "term": "CALU",
    "aliases": [
      "CALU"
    ],
    "full": "Complex Arithmetic Logic Unit",
    "desc": "통신 I/Q 신호의 복소수 덧셈·뺄셈·논리 연산을 1사이클에 처리하는 전용 연산기",
    "cat": "CPU · DSP",
    "vendor": "MediaTek Coresonic"
  },
  {
    "term": "CMAC",
    "aliases": [
      "CMAC"
    ],
    "full": "Complex Multiply-Accumulate",
    "desc": "복소수 곱셈-누적 연산기. 채널 추정·필터·FFT·MIMO 행렬 곱셈의 핵심 하드웨어 블록",
    "cat": "CPU · DSP",
    "vendor": "MediaTek Coresonic / PHY"
  },
  {
    "term": "ISA",
    "aliases": [
      "ISA"
    ],
    "full": "Instruction Set Architecture",
    "desc": "CPU가 이해하는 기계어 명령어 집합 규격 (예: Armv8-A, Armv8-R, MIPS16e2, Hexagon, RISC-V)",
    "cat": "CPU · DSP",
    "vendor": "공통"
  },
  {
    "term": ":---",
    "aliases": [
      ":---"
    ],
    "full": ":---",
    "desc": ":---",
    "cat": "메모리 · TCM",
    "vendor": ":---"
  },
  {
    "term": "TCM",
    "aliases": [
      "TCM"
    ],
    "full": "Tightly Coupled Memory",
    "desc": "캐시 태그 탐색 없이 CPU가 0-wait으로 즉시 접근하는 온칩 스크래치패드 SRAM. 캐시 미스가 절대 불가한 실시간 L1/HARQ 코드의 생명줄",
    "cat": "메모리 · TCM",
    "vendor": "ARM Cortex-R / Hexagon"
  },
  {
    "term": "ITCM",
    "aliases": [
      "ITCM"
    ],
    "full": "Instruction Tightly Coupled Memory",
    "desc": "최우선 실시간 인터럽트(ISR)·핫 함수 기계어 코드를 고정 배치해 I-Cache 미스를 0으로 만드는 명령어 전용 TCM",
    "cat": "메모리 · TCM",
    "vendor": "ARM Cortex-R"
  },
  {
    "term": "DTCM",
    "aliases": [
      "DTCM"
    ],
    "full": "Data Tightly Coupled Memory",
    "desc": "슬롯 스케줄링 테이블·채널 상태 등 초저지연 데이터를 고정 배치하는 데이터 전용 TCM",
    "cat": "메모리 · TCM",
    "vendor": "ARM Cortex-R"
  },
  {
    "term": "L2TCM",
    "aliases": [
      "L2TCM"
    ],
    "full": "L2 Cache-Configured TCM",
    "desc": "퀄컴 Hexagon에서 L2 캐시의 일부 또는 전체를 무손실 결정론적 TCM 영역으로 전환해 사용하는 메모리 구역",
    "cat": "메모리 · TCM",
    "vendor": "Qualcomm"
  },
  {
    "term": "VTCM",
    "aliases": [
      "VTCM"
    ],
    "full": "Vector Tightly Coupled Memory",
    "desc": "HVX/HMX 벡터·매트릭스 엔진에 직결된 초고대역폭 전용 스크래치패드 (vgather/vscatter 전용)",
    "cat": "메모리 · TCM",
    "vendor": "Qualcomm"
  },
  {
    "term": "L2LOCKA",
    "aliases": [
      "L2LOCKA"
    ],
    "full": "L2 Cache Line Locking",
    "desc": "대용량 데이터 스트림에 밀려 중요한 RTOS/프로토콜 테이블이 L2 캐시에서 쫓겨나지 않도록 특정 라인을 영구 잠그는 기능",
    "cat": "메모리 · TCM",
    "vendor": "Qualcomm"
  },
  {
    "term": "l2fetch",
    "aliases": [
      "l2fetch"
    ],
    "full": "L2 Asynchronous 2D Prefetch",
    "desc": "퀄컴 Slot 0 전용 명령어로, 연산 루프가 도는 동안 백그라운드에서 외부 DRAM의 2D 데이터 블록을 L2 캐시로 미리 가져옴",
    "cat": "메모리 · TCM",
    "vendor": "Qualcomm"
  },
  {
    "term": "SLC",
    "aliases": [
      "SLC"
    ],
    "full": "System-Level Cache",
    "desc": "AP·GPU·모뎀 등 SoC 전체 블록이 공유하는 대용량 최후단 온칩 캐시 (외부 LPDDR 접근·전력 절감)",
    "cat": "메모리 · TCM",
    "vendor": "MediaTek / 공통"
  },
  {
    "term": "DSU",
    "aliases": [
      "DSU"
    ],
    "full": "DynamIQ Shared Unit",
    "desc": "ARM 멀티코어 클러스터에서 코어 간 L3 캐시와 캐시 일관성(스누핑)을 중재하는 공유 유닛",
    "cat": "메모리 · TCM",
    "vendor": "ARM Cortex-A"
  },
  {
    "term": "SCU",
    "aliases": [
      "SCU"
    ],
    "full": "Snoop Control Unit",
    "desc": "멀티코어 CPU 사이에서 L1/L2 데이터 일관성(Cache Coherency)을 유지하기 위해 버스 스누핑을 수행하는 하드웨어 블록",
    "cat": "메모리 · TCM",
    "vendor": "ARM"
  },
  {
    "term": "MPKI",
    "aliases": [
      "MPKI"
    ],
    "full": "Misses Per Kilo-Instruction",
    "desc": "명령어 1,000개 실행당 발생하는 캐시 미스 횟수. CPU 메모리 병목을 정량 진단하는 핵심 프로파일링 지표",
    "cat": "메모리 · TCM",
    "vendor": "프로파일링 공통"
  },
  {
    "term": "LLRAM",
    "aliases": [
      "LLRAM"
    ],
    "full": "Low-Latency RAM",
    "desc": "ARM Cortex-R82에서 TCM 외에 외부 저지연 온칩 SRAM에 직접 접근하기 위해 제공하는 전용 포트",
    "cat": "메모리 · TCM",
    "vendor": "ARM Cortex-R82"
  },
  {
    "term": "BEOL",
    "aliases": [
      "BEOL"
    ],
    "full": "Back-End of Line",
    "desc": "반도체 공정에서 트랜지스터 위를 다층 금속 배선(예: Apple C1 16-layer Cu/Al)으로 연결하는 배선 층 구조",
    "cat": "메모리 · TCM",
    "vendor": "반도체 공정 / Apple C1"
  },
  {
    "term": ":---",
    "aliases": [
      ":---"
    ],
    "full": ":---",
    "desc": ":---",
    "cat": "RTOS · IPC",
    "vendor": ":---"
  },
  {
    "term": "RTOS",
    "aliases": [
      "RTOS"
    ],
    "full": "Real-Time Operating System",
    "desc": "정해진 마감 시간(Deadline) 안에 태스크 실행을 보장하는 실시간 운영체제 (QuRT, ThreadX, Nucleus, cL4 등)",
    "cat": "RTOS · IPC",
    "vendor": "공통"
  },
  {
    "term": "QuRT",
    "aliases": [
      "QuRT"
    ],
    "full": "Qualcomm Real-Time OS",
    "desc": "퀄컴 Hexagon mDSP 위에서 동작하는 독자 마이크로커널 RTOS (Zero-Stack 스레드 전환, 정적 메모리 풀 관리)",
    "cat": "RTOS · IPC",
    "vendor": "Qualcomm"
  },
  {
    "term": "L2VIC",
    "aliases": [
      "L2VIC"
    ],
    "full": "Level 2 Vectored Interrupt Controller",
    "desc": "외부 인터럽트를 항상 최하위 우선순위 하드웨어 스레드로만 라우팅해 최우선 HARQ 스레드의 선점 지터를 0으로 만드는 컨트롤러",
    "cat": "RTOS · IPC",
    "vendor": "Qualcomm"
  },
  {
    "term": "cL4",
    "aliases": [
      "cL4"
    ],
    "full": "Apple Secure Microkernel RTOS",
    "desc": "Apple *Exclave* 보안 아키텍처에서 파생된 seL4 계열 마이크로커널 RTOS (Apple C1/C1X/C2 모뎀 구동)",
    "cat": "RTOS · IPC",
    "vendor": "Apple C1/C2"
  },
  {
    "term": "WCET",
    "aliases": [
      "WCET"
    ],
    "full": "Worst-Case Execution Time",
    "desc": "특정 함수·ISR이 최악의 조건(캐시 미스·버스 경합)에서 걸리는 최대 실행 시간. 모뎀에서는 평균보다 WCET가 슬롯 마진을 결정",
    "cat": "RTOS · IPC",
    "vendor": "PHY 실시간 검증"
  },
  {
    "term": "MCPS",
    "aliases": [
      "MCPS"
    ],
    "full": "Million Cycles Per Second",
    "desc": "초당 소모되는 백만 CPU 클럭 사이클 수. 모뎀 L1/L2/L3 부하와 필요 코어 수를 산정하는 표준 연산 지표",
    "cat": "RTOS · IPC",
    "vendor": "모뎀 프로파일링"
  },
  {
    "term": "CPI",
    "aliases": [
      "CPI"
    ],
    "full": "Cycles Per Instruction",
    "desc": "명령어 1개 실행에 평균 몇 클럭이 걸리는지 나타내는 지표 (값이 클수록 메모리/MMIO 스톨이 심함)",
    "cat": "RTOS · IPC",
    "vendor": "모뎀 프로파일링"
  },
  {
    "term": "MMIO",
    "aliases": [
      "MMIO"
    ],
    "full": "Memory-Mapped I/O",
    "desc": "PHY HW 블록의 제어 레지스터를 메모리 주소처럼 읽고 쓰는 방식 (Read-back 시 버스 대기 스톨 유발 주의)",
    "cat": "RTOS · IPC",
    "vendor": "임베디드 PHY"
  },
  {
    "term": "IPI",
    "aliases": [
      "IPI"
    ],
    "full": "Inter-Processor Interrupt",
    "desc": "멀티코어 환경에서 한 CPU 코어가 다른 코어를 깨우거나 작업을 알리기 위해 보내는 코어 간 인터럽트",
    "cat": "RTOS · IPC",
    "vendor": "멀티코어 공통"
  },
  {
    "term": "CCCI",
    "aliases": [
      "CCCI"
    ],
    "full": "Cross-Core Communication Interface",
    "desc": "미디어텍 AP(Linux)와 모뎀(RTOS) 간 공유 메모리·제어 메시지·AT 명령을 중계하는 통합 IPC 프레임워크",
    "cat": "RTOS · IPC",
    "vendor": "MediaTek"
  },
  {
    "term": "MHCCIF",
    "aliases": [
      "MHCCIF"
    ],
    "full": "Modem Host Cross-Core Interface",
    "desc": "PCIe 기반 AP-모뎀 간 도어벨(Doorbell) 인터럽트와 예외 핸드셰이크를 담당하는 하드웨어 전송 계층",
    "cat": "RTOS · IPC",
    "vendor": "MediaTek"
  },
  {
    "term": "CLDMA",
    "aliases": [
      "CLDMA"
    ],
    "full": "Cross Layer DMA",
    "desc": "미디어텍 모뎀에서 AT 명령·MBIM·RRC/NAS 등 제어 플레인 메시지를 전송하는 전용 DMA 엔진",
    "cat": "RTOS · IPC",
    "vendor": "MediaTek"
  },
  {
    "term": "DPMAIF",
    "aliases": [
      "DPMAIF"
    ],
    "full": "Data Plane Modern AP Interface",
    "desc": "멀티 기가비트 5G IP 패킷을 CPU 복사 없이 호스트 메모리로 직송하는 미디어텍 L2 데이터 플레인 하드웨어 DMA 엔진",
    "cat": "RTOS · IPC",
    "vendor": "MediaTek"
  },
  {
    "term": "DRB",
    "aliases": [
      "DRB"
    ],
    "full": "Data Radio Bearer",
    "desc": "5G/LTE에서 사용자 데이터(IP 패킷)가 기지국과 단말 사이를 오가는 논리적 무선 전송 통로",
    "cat": "RTOS · IPC",
    "vendor": "3GPP L2"
  },
  {
    "term": "RX PIT",
    "aliases": [
      "RX PIT"
    ],
    "full": "Receive Packet Information Table",
    "desc": "DPMAIF 수신 경로에서 도착한 패킷의 메타데이터(길이·주소·오류 여부)를 기록하는 하드웨어 디스크립터 테이블",
    "cat": "RTOS · IPC",
    "vendor": "MediaTek"
  },
  {
    "term": "FastRPC",
    "aliases": [
      "FastRPC"
    ],
    "full": "Fast Remote Procedure Call",
    "desc": "호스트 ARM CPU가 퀄컴 Hexagon DSP의 함수를 저지연으로 원격 호출하기 위한 RPC 프레임워크",
    "cat": "RTOS · IPC",
    "vendor": "Qualcomm"
  },
  {
    "term": "SMMU",
    "aliases": [
      "SMMU"
    ],
    "full": "System Memory Management Unit",
    "desc": "CPU 외에 모뎀·DMA·가속기가 시스템 메모리에 접근할 때 가상 주소를 물리 주소로 변환·격리하는 IOMMU",
    "cat": "RTOS · IPC",
    "vendor": "ARM / Qualcomm"
  },
  {
    "term": ":---",
    "aliases": [
      ":---"
    ],
    "full": ":---",
    "desc": ":---",
    "cat": "MIMO · 보안",
    "vendor": ":---"
  },
  {
    "term": "FR1 / FR2 / FR3",
    "aliases": [
      "FR1",
      "FR2",
      "FR3"
    ],
    "full": "Frequency Range 1 / 2 / 3",
    "desc": "FR1: Sub-6GHz(410MHz~7.125GHz), FR2: 밀리미터파 mmWave(24~71GHz), FR3: Pre-6G 핵심 Upper Mid-Band(7~24GHz)",
    "cat": "MIMO · 보안",
    "vendor": "3GPP / Pre-6G"
  },
  {
    "term": "2-CW",
    "aliases": [
      "2-CW"
    ],
    "full": "Dual Codeword",
    "desc": "3GPP NR에서 1~4 Layer는 1개 코드워드(1-CW)지만, 5~8 Layer(8Rx Rank 8)부터는 2개의 독립 전송 블록(CW0+CW1)으로 처리해야 하는 규격",
    "cat": "MIMO · 보안",
    "vendor": "Pre-6G 8Rx"
  },
  {
    "term": "HARQ",
    "aliases": [
      "HARQ"
    ],
    "full": "Hybrid Automatic Repeat Request",
    "desc": "수신 오류 시 이전 신호(LLR)를 Soft Buffer에 보관해 재전송 신호와 결합·복호하는 초저지연 오류 정정 기법 (<1ms 데드라인)",
    "cat": "MIMO · 보안",
    "vendor": "3GPP L1/L2"
  },
  {
    "term": "SRS t4r8",
    "aliases": [
      "SRS t4r8"
    ],
    "full": "Sounding Reference Signal 4T8R Switching",
    "desc": "TDD 대역에서 단말이 4개 송신기로 8개 안테나 포트를 순회 송신해 기지국이 8Rx 채널을 역추정(가역성)하게 하는 기능",
    "cat": "MIMO · 보안",
    "vendor": "Pre-6G 8Rx/4Tx"
  },
  {
    "term": "TPMI",
    "aliases": [
      "TPMI"
    ],
    "full": "Transmitted Precoding Matrix Indicator",
    "desc": "기지국이 단말에 지시하는 상향링크(4Tx) 코드북 프리코딩 행렬 인덱스",
    "cat": "MIMO · 보안",
    "vendor": "3GPP UL MIMO"
  },
  {
    "term": "PTRS",
    "aliases": [
      "PTRS"
    ],
    "full": "Phase Tracking Reference Signal",
    "desc": "FR2/FR3 고주파 대역에서 발진기 위상 잡음(Phase Noise)을 추적·보상하기 위해 삽입하는 기준 신호",
    "cat": "MIMO · 보안",
    "vendor": "3GPP / FR3"
  },
  {
    "term": "NB-NTN / NR-NTN",
    "aliases": [
      "NB-NTN",
      "NR-NTN"
    ],
    "full": "Narrowband / New Radio Non-Terrestrial Network",
    "desc": "저궤도(LEO)·정지궤도(GEO) 위성을 통한 3GPP 표준 비지상 통신 (NB-NTN: 저속 메시지, NR-NTN: 광대역 데이터)",
    "cat": "MIMO · 보안",
    "vendor": "3GPP Rel-17/18"
  },
  {
    "term": "RoT / PQC",
    "aliases": [
      "RoT",
      "PQC"
    ],
    "full": "Root of Trust / Post-Quantum Cryptography",
    "desc": "하드웨어 신뢰 기반(RoT) 위에서 양자컴퓨터 공격에도 안전한 양자내성암호(PQC)로 IMEI·통신 키를 보호하는 보안 기술",
    "cat": "MIMO · 보안",
    "vendor": "Exynos 5410 / 보안"
  }
];
