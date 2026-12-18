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
    "term": "RVV",
    "aliases": [
      "RVV"
    ],
    "full": "RISC-V Vector Extension (`v1.0`)",
    "desc": "벡터 레지스터 길이에 독립적인(VLA) RISC-V 공식 벡터 연산 확장. OFDM FFT·MIMO 행렬·복소수 MAC 가속의 표준 기반",
    "cat": "CPU · DSP",
    "vendor": "RISC-V"
  },
  {
    "term": "VLEN",
    "aliases": [
      "VLEN"
    ],
    "full": "Vector Register Length",
    "desc": "RVV 하드웨어 구현에서 단일 벡터 레지스터의 비트 폭(128~1024-bit). 바이너리 재컴파일 없이 병렬도 확장 가능",
    "cat": "CPU · DSP",
    "vendor": "RISC-V RVV"
  },
  {
    "term": "VCIX",
    "aliases": [
      "VCIX"
    ],
    "full": "Vector Coprocessor Interface Extension",
    "desc": "SiFive RISC-V 코어가 외부 전용 가속기(FFT/필터/NPU)를 초저지연으로 직결 제어하는 코프로세서 인터페이스",
    "cat": "CPU · DSP",
    "vendor": "SiFive / RISC-V"
  },
  {
    "term": "ACE",
    "aliases": [
      "ACE"
    ],
    "full": "Andes Custom Extension",
    "desc": "표준 RISC-V ISA 위에 3GPP 채널 추정·비트 조작 등 도메인 전용 커스텀 명령어를 추가하는 확장 프레임워크",
    "cat": "CPU · DSP",
    "vendor": "Andes / RISC-V"
  },
  {
    "term": "Zcb / Zcmp / Zcmt",
    "aliases": [
      "Zcb",
      "Zcmp",
      "Zcmt"
    ],
    "full": "RISC-V Code-Size Reduction Extensions (`Zce`)",
    "desc": "16-bit 빈번 연산(Zcb), 다중 레지스터 Push/Pop(Zcmp), 점프 테이블(Zcmt)로 ARM Thumb-2급 코드 밀도를 구현하는 비준 확장",
    "cat": "CPU · DSP",
    "vendor": "RISC-V"
  },
  {
    "term": "MSP / MVP",
    "aliases": [
      "MSP",
      "MVP"
    ],
    "full": "Modem Scalar Processor / Modem Vector Processor",
    "desc": "차세대 모뎀에서 스칼라 실시간 제어(MSP)와 모듈형 베이스밴드 벡터 연산(MVP)을 분리·스케일링하는 이원화 서브시스템",
    "cat": "CPU · DSP",
    "vendor": "차세대 모뎀 / RISC-V"
  },
  {
    "term": "SIMD",
    "aliases": [
      "SIMD"
    ],
    "full": "Single Instruction, Multiple Data",
    "desc": "명령어 1개로 여러 데이터를 동시에 연산하는 범용 병렬 처리 개념 (ARM NEON/SVE2, x86 AVX, RISC-V RVV, 퀄컴 HVX 모두 SIMD 계열)",
    "cat": "CPU · DSP",
    "vendor": "공통 CPU/DSP"
  },
  {
    "term": "NEON",
    "aliases": [
      "NEON"
    ],
    "full": "ARM Advanced SIMD Engine",
    "desc": "ARM CPU에 내장된 128-bit 고정폭 SIMD 벡터 연산 엔진의 브랜드명 (A55는 64-bit Load 폭 한계)",
    "cat": "CPU · DSP",
    "vendor": "ARM"
  },
  {
    "term": "SVE / SVE2",
    "aliases": [
      "SVE",
      "SVE2"
    ],
    "full": "Scalable Vector Extension (v1/v2)",
    "desc": "벡터 길이에 독립적(VLA)으로 동작하는 ARMv9 차세대 벡터 확장 (Cortex-A510부터 도입, 128~2048-bit)",
    "cat": "CPU · DSP",
    "vendor": "ARMv9"
  },
  {
    "term": "SME2",
    "aliases": [
      "SME2"
    ],
    "full": "Scalable Matrix Extension 2",
    "desc": "2D 행렬 곱셈·외적 연산을 CPU 파이프라인에서 직접 가속하는 ARMv9.3+ AI/신호처리 확장 (Arm C1-Nano 탑재)",
    "cat": "CPU · DSP",
    "vendor": "ARMv9.3 / AI"
  },
  {
    "term": "Thumb / Thumb-2",
    "aliases": [
      "Thumb",
      "Thumb-2"
    ],
    "full": "ARM 16/32-bit Compressed Instruction Mode",
    "desc": "32-bit ARM(AArch32)에서 빈번한 명령어를 16-bit로 압축해 코드 크기를 25~30% 줄이는 모드 (AArch64에서는 제거됨)",
    "cat": "CPU · DSP",
    "vendor": "ARM 32-bit"
  },
  {
    "term": "AArch64 / AArch32",
    "aliases": [
      "AArch64",
      "AArch32"
    ],
    "full": "ARM 64-bit / 32-bit Execution State",
    "desc": "64-bit 실행 상태(AArch64: 31개 64b 레지스터, MTE/SVE2 지원)와 레거시 32-bit 상태(AArch32: A520/C1-Nano부터 제거)",
    "cat": "CPU · DSP",
    "vendor": "ARM"
  },
  {
    "term": "LLVM",
    "aliases": [
      "LLVM"
    ],
    "full": "Low Level Virtual Machine (Compiler Infrastructure)",
    "desc": "C/C++(Clang)·Rust 등을 공통 중간언어(LLVM IR)로 최적화(LTO/PGO)해 ARM·RISC-V·Hexagon 기계어로 번역하는 현대 표준 컴파일러 플랫폼",
    "cat": "CPU · DSP",
    "vendor": "컴파일러 공통"
  },
  {
    "term": "LTO / PGO",
    "aliases": [
      "LTO",
      "PGO"
    ],
    "full": "Link-Time Optimization / Profile-Guided Optimization",
    "desc": "전체 바이너리 링크 단계에서 불필요 코드를 줄이고(LTO), 실제 실행 빈도 데이터를 반영해 핫 경로를 밀집 배치(PGO)하는 컴파일러 최적화",
    "cat": "CPU · DSP",
    "vendor": "컴파일러 최적화"
  },
  {
    "term": "Stage Manager",
    "aliases": [
      "Stage Manager"
    ],
    "full": "Autonomous PHY Hardware Chain Sequencer",
    "desc": "CPU 개입 없이 하위 가속기 체인(FFT➔CE➔TI➔SD➔Dec 및 UL Tx)을 자율 연속 구동하고 완료 인터럽트만 발생시키는 HW 시퀀서",
    "cat": "CPU · DSP",
    "vendor": "모뎀 HW-SW 디커플링"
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
    "term": "TIM",
    "aliases": [
      "TIM"
    ],
    "full": "Tightly Integrated Memory",
    "desc": "RISC-V 실시간 코어(SiFive 등)에서 ARM의 ITCM/DTCM에 해당하는 0-wait 결정론적 온칩 로컬 메모리",
    "cat": "메모리 · TCM",
    "vendor": "RISC-V"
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
    "term": "MIF",
    "aliases": [
      "MIF"
    ],
    "full": "Memory Interface (LPDDR Controller Domain)",
    "desc": "외부 LPDDR DRAM과 SoC 내부 버스를 연결하는 메모리 인터페이스 클럭 도메인. 저전력 DVFS 하향 시 캐시 미스 지연이 급증함",
    "cat": "메모리 · TCM",
    "vendor": "모뎀 DVFS / 메모리"
  },
  {
    "term": "MMU / MPU",
    "aliases": [
      "MMU",
      "MPU"
    ],
    "full": "Memory Management Unit / Memory Protection Unit",
    "desc": "MMU는 가상주소 변환+보호(Linux용, TLB 지연 존재), MPU는 물리주소 그대로 영역별 R/W/X 권한만 0-wait으로 차단(RTOS/PHY 결정론 격리)",
    "cat": "메모리 · TCM",
    "vendor": "ARM / RISC-V 메모리"
  },
  {
    "term": "MTE",
    "aliases": [
      "MTE"
    ],
    "full": "Memory Tagging Extension (`Armv8.5-A` / `Armv9`)",
    "desc": "포인터와 메모리에 4-bit 태그(열쇠·자물쇠)를 붙여 Buffer Overflow/Use-After-Free를 HW가 실시간 탐지 (Asymmetric 모드는 저오버헤드 상용 적용 가능)",
    "cat": "메모리 · TCM",
    "vendor": "ARMv9 메모리 안전"
  },
  {
    "term": "PAC",
    "aliases": [
      "PAC"
    ],
    "full": "Pointer Authentication Code",
    "desc": "함수 복귀 주소·포인터 상위 비트에 암호 서명을 삽입해 스택/포인터 변조 공격을 차단하는 하드웨어 보안 기능 (QARMA3 <1% 오버헤드)",
    "cat": "메모리 · TCM",
    "vendor": "ARMv8.3+/v9 보안"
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
    "term": "PLIC",
    "aliases": [
      "PLIC"
    ],
    "full": "Platform-Level Interrupt Controller",
    "desc": "RISC-V 시스템 버스에 부착되는 외부 인터럽트 컨트롤러. MMIO claim/complete 지연과 Tail-Chaining 부재로 Hard-RT PHY에는 부적합",
    "cat": "RTOS · IPC",
    "vendor": "RISC-V"
  },
  {
    "term": "CLIC",
    "aliases": [
      "CLIC"
    ],
    "full": "Core-Local Interrupt Controller (`Smclic`)",
    "desc": "RISC-V 코어 파이프라인 내부에 직결되어 하드웨어 벡터링(SHV)·다단계 선점·mnxti Tail-Chaining을 제공하는 ARM NVIC급 실시간 컨트롤러",
    "cat": "RTOS · IPC",
    "vendor": "RISC-V"
  },
  {
    "term": "SHV / mnxti",
    "aliases": [
      "SHV",
      "mnxti"
    ],
    "full": "Selective Hardware Vectoring / Machine Next Interrupt",
    "desc": "CLIC에서 ISR 분기를 하드웨어가 직접 점프(SHV)하고, 종료 시 스택 복원 없이 다음 대기 ISR로 즉시 연결(mnxti)하는 기능",
    "cat": "RTOS · IPC",
    "vendor": "RISC-V CLIC"
  },
  {
    "term": "AIA",
    "aliases": [
      "AIA"
    ],
    "full": "Advanced Interrupt Architecture",
    "desc": "MSI(메시지 기반 인터럽트)와 가상화를 지원하는 차세대 RISC-V 인터럽트 아키텍처 (실시간 확장 RTIA 논의 병행)",
    "cat": "RTOS · IPC",
    "vendor": "RISC-V"
  },
  {
    "term": "N-Trace / E-Trace",
    "aliases": [
      "N-Trace",
      "E-Trace"
    ],
    "full": "Nexus Trace (IEEE-5001) / Efficient Trace",
    "desc": "실시간 슬롯을 멈추지 않고 풀스피드로 CPU 실행 흐름·WCET를 추적하는 RISC-V 공식 비침습 하드웨어 트레이스 양대 표준",
    "cat": "RTOS · IPC",
    "vendor": "RISC-V 프로파일링"
  },
  {
    "term": "no_std",
    "aliases": [
      "no_std"
    ],
    "full": "Rust Core-Only Bare-Metal Mode",
    "desc": "OS 표준 라이브러리와 힙 할당 없이도 임베디드 펌웨어·모뎀 코어에서 안전하게 실행되는 Embedded Rust 모드",
    "cat": "RTOS · IPC",
    "vendor": "Embedded Rust"
  },
  {
    "term": "Embassy / RTIC",
    "aliases": [
      "Embassy",
      "RTIC"
    ],
    "full": "Embedded Rust Async / Real-Time Interrupt-driven Concurrency",
    "desc": "no_std 환경에서 메모리 안전성을 보장하며 비동기(Embassy) 또는 컴파일 타임 정적 우선순위 실시간 제어(RTIC)를 구현하는 Rust 프레임워크",
    "cat": "RTOS · IPC",
    "vendor": "Embedded Rust"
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
    "term": "DSU / MPAM",
    "aliases": [
      "DSU",
      "MPAM"
    ],
    "full": "DynamIQ Shared Unit / Memory System Resource Partitioning & Monitoring",
    "desc": "ARM Cortex-A 클러스터의 공용 L3 캐시·스누프 제어 유닛(DSU)과 코어/태스크별 L3 캐시 Way 및 메모리 대역폭을 하드웨어로 격리하는 확장 규격(MPAM)",
    "cat": "RTOS · IPC",
    "vendor": "ARM Cortex-A"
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
  },
  {
    "term": "ELAA",
    "aliases": [
      "ELAA"
    ],
    "full": "Extremely Large Aperture Array",
    "desc": "FR3(7~24GHz) 및 6G 기지국에서 고이득 빔포밍과 근거리(Near-Field) 구면파 공간 다중화를 구현하는 초대형 안테나 배열",
    "cat": "MIMO · 보안",
    "vendor": "3GPP Rel-19/20 FR3"
  },
  {
    "term": "STxMP",
    "aliases": [
      "STxMP"
    ],
    "full": "Simultaneous Transmission across Multi-Panel",
    "desc": "단말의 다중 안테나 패널(예: 2개 패널 × 2Tx)에서 동시에 상향링크를 송신해 UL 처리량과 커버리지를 높이는 기법",
    "cat": "MIMO · 보안",
    "vendor": "3GPP Rel-18/19 UL"
  },
  {
    "term": "eDMRS",
    "aliases": [
      "eDMRS"
    ],
    "full": "Enhanced Demodulation Reference Signal",
    "desc": "Rel-18에서 FD-OCC 길이 4 확장을 통해 최대 24개 직교 DMRS 포트를 지원하는 고밀도 MU-MIMO/8-Layer 기준 신호",
    "cat": "MIMO · 보안",
    "vendor": "3GPP Rel-18 MIMO"
  },
  {
    "term": "MMSE-IRC",
    "aliases": [
      "MMSE-IRC"
    ],
    "full": "Minimum Mean Square Error - Interference Rejection Combining",
    "desc": "간섭 공분산 행렬 역연산($O(N^3)$)으로 인접 셀·레이어 간섭을 억제하는 선형 MIMO 검출기",
    "cat": "MIMO · 보안",
    "vendor": "8Rx DL PHY"
  },
  {
    "term": "K-Best SD",
    "aliases": [
      "K-Best SD"
    ],
    "full": "K-Best Sphere Decoding",
    "desc": "QR 분해 후 트리 탐색으로 상위 $K$개 후보만 유지해 고상관 채널에서 선형 MMSE 대비 Rank 8 성능을 높이는 비선형 검출기",
    "cat": "MIMO · 보안",
    "vendor": "8Rx DL PHY"
  },
  {
    "term": "LBRM",
    "aliases": [
      "LBRM"
    ],
    "full": "Limited Buffer Rate Matching",
    "desc": "단말의 HARQ Soft Buffer 크기 한계에 맞춰 코드블록당 저장 비트 수를 제한하는 3GPP 레이트 매칭 규격",
    "cat": "MIMO · 보안",
    "vendor": "3GPP TS 38.212"
  },
  {
    "term": "SRI",
    "aliases": [
      "SRI"
    ],
    "full": "SRS Resource Indicator",
    "desc": "Non-Codebook 기반 UL MIMO에서 기지국이 단말의 프리코딩된 SRS 리소스 조합을 지시하는 DCI 필드",
    "cat": "MIMO · 보안",
    "vendor": "3GPP UL MIMO"
  },
  {
    "term": "Full-Power UL Mode 1/2",
    "aliases": [
      "Full-Power UL Mode 1",
      "2"
    ],
    "full": "Uplink Full Power Transmission Mode 1 / Mode 2",
    "desc": "Rel-16에 도입된 4Tx UL 최대 출력 보장 규격. 비대칭 PA·비코히런트 단말의 3~6 dB 출력 손실을 방지(s=1)",
    "cat": "MIMO · 보안",
    "vendor": "3GPP Rel-16 4Tx UL"
  },
  {
    "term": "N1 / N2",
    "aliases": [
      "N1",
      "N2"
    ],
    "full": "PDSCH Decoding Time (`N1`) / PUSCH Prep Time (`N2`)",
    "desc": "N1: PDSCH 수신 후 HARQ-ACK 송신까지 최소 처리 시간, N2: UL Grant 수신 후 PUSCH 송신까지 최소 준비 시간(심볼 단위)",
    "cat": "MIMO · 보안",
    "vendor": "3GPP TS 38.214"
  },
  {
    "term": "PHR",
    "aliases": [
      "PHR"
    ],
    "full": "Power Headroom Report",
    "desc": "단말의 4PA 동시 송신 시 잔여 전력 여유($P_{\\text{CMAX}}$ 대비)를 기지국 MAC 스케줄러에 보고하는 제어 요소(MAC CE)",
    "cat": "MIMO · 보안",
    "vendor": "3GPP L2 MAC"
  },
  {
    "term": "DPD / CFR",
    "aliases": [
      "DPD",
      "CFR"
    ],
    "full": "Digital Pre-Distortion / Crest Factor Reduction",
    "desc": "4PA 동시 고출력 송신 시 PA 비선형성(ACLR/EVM)을 디지털 역보상(DPD)하고 PAPR을 억제(CFR)하는 송신 신호처리 블록",
    "cat": "MIMO · 보안",
    "vendor": "RF / Baseband"
  },
  {
    "term": "DFE",
    "aliases": [
      "DFE"
    ],
    "full": "Digital Front-End",
    "desc": "RF 트랜시버 직후단에서 DC Remover, IQ Compensation, Decimation, Digital Mixer, DGC(이득 제어)를 수행하는 디지털 전단 블록",
    "cat": "MIMO · 보안",
    "vendor": "L1 / PHY"
  },
  {
    "term": "LMAC",
    "aliases": [
      "LMAC"
    ],
    "full": "Hardware Lower MAC",
    "desc": "PHY와 상위 L2 MAC 사이에서 DL 디코딩 TB 전달·헤더 파싱 및 UL MAC 프레임 처리를 하드웨어로 중계·가속하는 블록",
    "cat": "MIMO · 보안",
    "vendor": "PHY ↔ L2 MAC"
  },
  {
    "term": "SM / FEM",
    "aliases": [
      "SM",
      "FEM"
    ],
    "full": "Supply Modulator / Front-End Module",
    "desc": "PA 전원 전압을 포락선(ET/APT)에 맞춰 동적 조절하는 모듈(SM)과 PA·LNA·스위치·필터를 집적한 RFFE 패키지(FEM)",
    "cat": "MIMO · 보안",
    "vendor": "RFFE / UL Tx"
  },
  {
    "term": "RF MCU",
    "aliases": [
      "RF MCU"
    ],
    "full": "RF Dedicated Microcontroller",
    "desc": "6G 8Rx/4Tx 다중 RFFE(PA·SM·FEM·Switch)의 MIPI/제어 트랜잭션을 시간 태그(Time-Triggered) 기반으로 전담 처리해 PHY 지연을 은폐하는 보조 코어",
    "cat": "MIMO · 보안",
    "vendor": "PHY ↔ RF"
  },
  {
    "term": "IRAT HO",
    "aliases": [
      "IRAT HO"
    ],
    "full": "Inter-RAT Handover",
    "desc": "4G · 5G · 6G · NTN 등 서로 다른 무선 접속 기술(시간축·프레임 구조 상이) 간 끊김 없이 연결을 전환하는 핸드오버 시나리오",
    "cat": "MIMO · 보안",
    "vendor": "Multi-RAT L1/L3"
  },
  {
    "term": "RAT-Agnostic HAL",
    "aliases": [
      "RAT-Agnostic HAL"
    ],
    "full": "Radio Access Technology Agnostic Hardware Abstraction Layer",
    "desc": "4G/5G/6G/NTN 공통 하드웨어 제어 인터페이스를 추상화해 사일로별 코드 복제(DRAM 고갈)와 하위 레지스터 종속성을 제거하는 계층",
    "cat": "MIMO · 보안",
    "vendor": "Multi-RAT SW Reuse"
  },
  {
    "term": "ARB",
    "aliases": [
      "ARB"
    ],
    "full": "Architecture Review Board",
    "desc": "분리된 조직(L1·L2·L3·RF·PHY·Framework) 사이의 책임 공백(Gray 영역) 경계 계약과 HW-SW 분할을 최종 의결하는 상위 아키텍처 위원회",
    "cat": "MIMO · 보안",
    "vendor": "엔지니어링 거버넌스"
  },
  {
    "term": "NoC",
    "aliases": [
      "NoC"
    ],
    "full": "Network-on-Chip",
    "desc": "SoC 내부의 CPU, DSP, 가속기, 메모리 간 데이터를 라우터 기반 패킷 통신으로 고속 중재하는 온칩 네트워크 백본",
    "cat": "MIMO · 보안",
    "vendor": "SoC / Bus Interconnect"
  },
  {
    "term": "I/O Coherency",
    "aliases": [
      "I",
      "O Coherency"
    ],
    "full": "Input/Output Cache Coherency",
    "desc": "DMA 또는 베이스밴드 가속기가 CPU 캐시 플러시 없이도 최신 CPU 캐시 데이터를 직접 스누핑하여 읽고 쓰는 구조",
    "cat": "MIMO · 보안",
    "vendor": "HW-SW Co-design"
  },
  {
    "term": "QoS",
    "aliases": [
      "QoS"
    ],
    "full": "Quality of Service",
    "desc": "NoC 상에서 대역폭 점유율과 전송 지연 시간을 트래픽 클래스별로 차등 보장하여 모뎀 실시간 데드라인을 유지하는 기법",
    "cat": "MIMO · 보안",
    "vendor": "Bus Architecture"
  },
  {
    "term": "SVE2",
    "aliases": [
      "SVE2"
    ],
    "full": "Scalable Vector Extension 2",
    "desc": "벡터 길이 비종속(VLA) ARMv9 차세대 벡터 확장(A510부터 도입)",
    "cat": "MIMO · 보안",
    "vendor": "ARMv9"
  },
  {
    "term": "UCI",
    "aliases": [
      "UCI"
    ],
    "full": "Uplink Control Information",
    "desc": "단말이 기지국으로 보내는 상향링크 제어 정보(HARQ-ACK, SR, CSI Part 1/2). PUCCH 또는 PUSCH에 다중화(UCI-on-PUSCH)되어 전송됨.",
    "cat": "MIMO · 보안",
    "vendor": "3GPP PHY / UL"
  },
  {
    "term": "K0/K1/K2",
    "aliases": [
      "K0",
      "K1",
      "K2"
    ],
    "full": "3GPP NR Slot Timing Offsets (DCI->PDSCH, PDSCH->HARQ, DCI->PUSCH)",
    "desc": "NR 슬롯 타이밍 예산 파라미터. K0는 DCI->PDSCH, K1은 PDSCH->HARQ-ACK, K2는 DCI->PUSCH 전송까지의 슬롯 간격을 정의.",
    "cat": "MIMO · 보안",
    "vendor": "3GPP PHY / Timing"
  },
  {
    "term": "Demand Paging",
    "aliases": [
      "Demand Paging"
    ],
    "full": "On-Demand Code/Data Paging",
    "desc": "전체 펌웨어가 TCM보다 클 때 Cold 코드/데이터를 DDR에 두고 실행 시점에만 동적으로 TCM/캐시에 적재하는 RTOS(QuRT 등) 메모리 기법.",
    "cat": "MIMO · 보안",
    "vendor": "RTOS / Memory"
  },
  {
    "term": "Overlay",
    "aliases": [
      "Overlay"
    ],
    "full": "Dynamic Memory Overlay",
    "desc": "상호 배타적인 RAT/모드별 코드(예: LTE vs NR vs Idle)를 동일한 소용량 TCM 영역에 시분할로 교체 적재해 SRAM 면적을 절감하는 기법.",
    "cat": "MIMO · 보안",
    "vendor": "Embedded Memory"
  },
  {
    "term": "Late-Binding",
    "aliases": [
      "Late-Binding"
    ],
    "full": "Late-Binding Hardware/Data Injection",
    "desc": "UCI-on-PUSCH 등에서 MAC TB/LDPC를 크기 정보만으로 병렬 선행하고, 늦게 확정되는 HARQ-ACK/CSI 값만 전송 직전 HW 버퍼에 직결하는 파이프라인 기법.",
    "cat": "MIMO · 보안",
    "vendor": "PHY HW-SW Co-Design"
  },
  {
    "term": "Puncturing",
    "aliases": [
      "Puncturing"
    ],
    "full": "Bit/RE Puncturing (TS 38.212)",
    "desc": "O_ACK <= 2bit 등 소량 UCI를 PUSCH에 실을 때 UL-SCH Rate-Matching을 다시 하지 않고 이미 매핑된 RE 위에 덮어써 지연을 줄이는 기법.",
    "cat": "MIMO · 보안",
    "vendor": "3GPP PHY / Coding"
  },
  {
    "term": "RVC",
    "aliases": [
      "RVC"
    ],
    "full": "RISC-V Compressed Instruction Set Extension",
    "desc": "16-bit 압축 명령어를 도입하는 RISC-V 확장. Zcb/Zcmp/Zcmt와 결합해 AArch64 대비 코드 크기를 25~35% 줄여 소용량 TIM 수용력을 극대화.",
    "cat": "MIMO · 보안",
    "vendor": "RISC-V / ISA"
  },
  {
    "term": "ARM Cortex-R82",
    "full": "ARM Cortex-R82 Real-Time Processor",
    "desc": "64-bit ARMv8-R 아키텍처 기반 최초의 실시간 프로세서로, 하드웨어 실시간성과 MMU 기반 림식 메모리 관리를 동시에 제공하여 차세대 5G 모뎀 L2/L3 통신에 활용됨.",
    "domain": "CPU Architecture"
  },
  {
    "term": "Vector DSP",
    "full": "Vector Digital Signal Processor",
    "desc": "SIMD/VLIW 아키텍처 기반으로 기저대역(Baseband) 신호의 복소수 연산, FFT, 빔포밍 Matrix 연산을 병렬 처리하는 모뎀 core 칩셋.",
    "domain": "Modem PHY Architecture"
  }
];
