---
status: 진행 중            # 진행 중 | 끝남 | 멈춤
requester: 서보경
menu: Dashboard (DAS)
cids: [TI-DAS, LI-DAS]
policies: [POL-INV-003, POL-INV-005, POL-EQP-003, POL-EVT-001, POL-SMP-009]
cid_system:
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4195-41590 (UX AI TEST 「Dashboard_tobe(작업중)」 페이지)
test: false
basis_start: 2026-11-30 19:49 · history 8843e154d
basis: 2026-12-01 16:32 · history d512a6016
basis_versions:
  rules: CURECA 작업규칙 @2026-12-01 15:35
  policy: 정책서 @2026-11-30 19:08
  glossary: 기준데이터 @2026-11-30 19:08
  screens: 화면 정의서 @2026-11-26 03:39
  common_ux: Common UX (common-ux/comm-index.md) @2026-12-01 16:32
started: 2026-11-30
---
# 작업 기록: Dashboard 화면을 Dashboard_asis 기준으로 Dashboard_tobe 페이지에 다시 그림

## 단계

| 단계 | 끝낸 날 | 마침 점검 | 남긴 것 |
| --- | --- | --- | --- |
| 1. 시작 · 요건 정의 | 2026-11-30 | 요청자 확인 (2026-11-30) | 겹치는 다른 작업: 없음 |
| 2. 근거 · 분석 | 2026-11-30 | 요청자 확인 (2026-11-30) | 논의 대상 DS-0025(종료, cids만) · DS-0026(결정) 만듦, Q1(풀림) · C1 ~ C16, 고친 카탈로그 줄 Confirm_014 |
| 3. 화면 설계 | 2026-12-01 | 기계 검사 통과 (2026-12-01) | 화면 MD 2개 · 섹션 2개(케이스 프레임 포함), Q2 · Q3 · C17 ~ C19 더함, C2 · C3 · C4 · C5 · C6 · C8 · C13 맞음 (기계 검사), 고친 카탈로그 줄 Confirm_013 · 014 · Alert_021 · 022 · 023 (사용 화면 LI-DAS) |
| 4. 수정 · 확인 | 2026-12-02 | 통과 (2026-12-02) | UX 확정 (2026-12-02, 다시 확정 · 처음 2026-12-01, 기계 검사 통과 2026-12-02) · 내부 검토 반영 (요청자 서보경 확정, 고객 UX 검토 없이) · UI 확정 해당 없음 (UI 작업 대상 아님, 요청자) |
| 5. 완료 | | | |

이어서 작업할 곳: 5단계 · 절차 1 최종 확인 보고함 · 절차 2 순서 1 IA (해당 없음: 새 CID 없음) · 2 반영 대기 (13개 반영 완료, 새 TI-INS-01-T-R07 · LI-INS-01-T-R06) · 3 User Type · Mode (해당 없음: 표와 같음) · 4 정책 (DS-0026 · 0032 · 0033 반영 · 종료, list.md 다시 만듦) · 5 언어셋 (원본 반영 · 화면 MD ID 채움) · 7 화면 변경 이력 (2줄) · 8 Alert / Confirm (Alert_056 줄 더함) 넣음. 순서 9 요청자 확인 24 · 25 답 기다림 → 답대로 (25 고침이면 Figma Confirm_014 Note 고치고 「고친 카탈로그 줄」에 Figma 반영) 한 뒤 절차 3 (다시 읽을 곳: `flow/5-done.md` 절차 2 순서 9 · 절차 3 · 마침 점검 / 작업 기록 "요청자 확인")

## 요청

- 요청 글: "Dashboard 옮겨줘 / 이전 작업페이지: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3538-16293" (링크 = 같은 파일 「Dashboard_asis(작업중)」 페이지)
- 출처: Workbench 요청 JKSB-R004 (서보경, 2026-11-30 19:42). 요청 페이지 「Dashboard_tobe(작업중)」
- 공유 파일 없음

## 요건 목록

### 요건 1. Dashboard 화면을 「Dashboard_asis(작업중)」 기준으로 「Dashboard_tobe(작업중)」 페이지에 다시 그림
- 요청 상태: 최초
- 경로 분기 기준 (근거) · 읽는 강도: 8 옮겨 다시 그림 (케이스 3) (요청 글 "옮겨줘", 바꾸는 요건 없음) · 케이스 3 (다시 그리기)
- 지나가는 단계: 1 → 2 → 3 → 4 → 5
- UI 작업: 대상 아님 (확정 2026-12-01, 서보경: UX 확정 때 「UI 컨펌은 필요 없음」. 화면 표기 글자 · [View All] 제거가 있어 Claude는 대상을 제안했으나 요청자가 대상 아님으로 정함)

| 대상 화면 | 케이스 | 작업 대상 | 근거 |
| --- | --- | --- | --- |
| Dashboard (TI-DAS) | 3 | O | 요청 글 "Dashboard" (asis 페이지의 T-IOS 기획 프레임) |
| Dashboard (LI-DAS) | 3 | O | 짝 화면 · 함께 고침 (요청 글이 메뉴 전체, 두 화면에 같은 Today's Orders · Test Status · Instrument Status · Inventory Status · Waste Bin/Bottle Status 영역, L-IOS에 구동 컨트롤러 4-1 · [Door control] 5-2 더 있음) |

- 케이스: `screens/tobe/`에 두 화면의 To-Be 화면 MD가 없어 케이스 3. 작업방 「Dashboard_tobe(작업중)」 페이지는 비어 있음(2026-11-30 Figma에서 확인)
- 같은 asis 페이지의 `SB_Dashboard Info` 프레임(T 3543:8244 · L 3543:8378)과 `구동 프로세스` 섹션(3543:7603)은 기획 프레임이 아니라 디스크립션이 참고하라고 가리키는 참조 프레임이라 대상 화면에 넣지 않음. 내용은 asis 화면 MD 케이스 · 참조 섹션 절로 읽음

### 찾았지만 대상 아님

| 찾은 화면 (CID) | 찾은 법 (말 · 번호 · CID) | 대상이 아닌 이유 |
| --- | --- | --- |
| Door Control Popup (LI-INS-01-P) | CID `LI-DAS` (호출되는 곳) | LI-DAS 5-2가 여는 팝업. 옮겨 다시 그리는 요건이라 여는 동작은 그대로이고 팝업은 바뀌지 않음 |
| Run 단계 화면 (LI-RUN-P · LI-RUN-01 ~ 04) | 말 `Dashboard` (호출 관계) | 경로 · 진입 방법 · Alert 뒤 이동 곳으로 Dashboard를 적음. 옮겨 다시 그리는 요건이라 Run 화면은 바뀌지 않음 (Dashboard > [Run]은 아래 "뒤 단계용 확인 항목(claude)" 7) |

- 옮겨 다시 그리는 요건이라 같은 글자 · Common UX 번호로 찾을 바뀌는 요소가 없음

### 영향 화면

| 화면 (CID) | 작성자 | 영향 (화면 변경 / 디스크립션 변경 / 확인 필요) | 무엇 때문 (요건 번호 · 정책) | 찾은 곳 (1단계 글자 · Common UX 번호 · 호출 관계 / 2단계 정책) | 처리 (반영 대기 항목 ID) |
| --- | --- | --- | --- | --- | --- |
| Run Preparation Popup (LI-RUN-P) · Run 단계 화면 (LI-RUN-01) | 정다예 | 디스크립션 변경 | 요건 1 · Q1 답 ([Run] · [Quick Start]는 Dashboard에 없고 LNB 하단에만 있음) | 2단계 (Q1 답으로 찾음) | 반영 대기 안 만듦 (Run 작업 20261130-정다예-run에서 이미 반영: LI-RUN-01 #0 진입 방법 취소선, LI-RUN-P 경로에 Dashboard 없음, 2026-12-02 확인) |
| Instrument Overview Tab (TI-INS-01-T · LI-INS-01-T) | 최고관리자 | 디스크립션 변경 | DS-0032 (Event 한 건 표시는 Error 최신 우선) | 4단계 정책 (POL-EVT-001 규칙 6) | 반영 대기 (TI-INS-01-T-R07 · LI-INS-01-T-R06), 그 화면은 Instrument 작업에서 UI 확정까지 마침 → 요청자 확인 24 |
| Dashboard(All) (TI-ADS) | 각 화면 작성자 | 디스크립션 변경 | DS-0033 (Orders는 검체 수) | 4단계 정책 (POL-SMP-009) | 반영 대기 안 만듦 (TI-ADS #2 · #5는 「장비 Dashboard의 Today’s Orders와 동일」로만 적어 바뀌는 문구 없음, 2026-12-02 확인) |

- 1단계: 글자 · Common UX 번호 · 호출 관계로 찾은 다른 메뉴 화면 없음
- 2단계: LI-RUN-P 경로 `LNB > Run / Dashboard > Run`, LI-RUN-01 #0 진입 방법 `Dashboard > [Run] 버튼 선택 시 진입`이 Q1 답과 다름 (Run 작업 `20261130-정다예-run.md` 진행 중이라 완료 때 반영 대기로 알림)

작업이 지나가는 단계: 1 → 2 → 3 → 4 → 5

## 읽은 화면

| 화면 (CID) | 읽은 것 (화면 MD / 기획 프레임 / 케이스 프레임 / 호출 화면) | Figma 링크 |
| --- | --- | --- |
| Dashboard (TI-DAS) | 화면 MD (asis, 2026-11-25 추출 · 2026-11-26 케이스 절 보탬. 케이스 절: `SB_Dashboard Info` 안 Inventory Status · Waste Bin/Bottle Status 노출 케이스 하나) | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-7110 |
| Dashboard (LI-DAS) | 화면 MD (asis, 같은 날 추출. 케이스 절: 같은 노출 케이스 하나, 참조 섹션 절: CURECA 구동 컨트롤러 표 · 구동 프로세스 흐름도) | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-7731 |

- 1단계 읽기는 asis 화면 MD로만 함(케이스 3 (이행 기간) 1)
- 호출하는 화면: Test Status (TI-TMG-02, asis만 있음), Overview Tab (TI-INS-01-T · LI-INS-01-T), Inventory Summary (TI-IVT-01-T · LI-IVT-01-T), Door Control Popup (LI-INS-01-P)는 To-Be 화면 MD가 있음 — 여는 곳 · 이동하는 곳만 확인함. 구동 프로세스의 Confirm_013 · 014, Alert_021 · 022 · 023은 2단계에서 카탈로그로 읽음
- Module · Unit 이름: Module 8개(Sample Storage ~ Universal PCR)는 `glossary/modules.csv`와 같음. Unit은 MB Storage · Trolley · Buffer Cartridge Storage · Inbound Trolley · Waste Bin · Liquid Waste Bottle이 `module-units.csv`에 있음. High-throughput Extraction의 `Waste Bin`은 구성이 다름(아래 "뒤 단계용 확인 항목(claude)" 5)
- To-Be 화면 MD 빈 틀: `screens/tobe/dashboard/TI-DAS.md` · `LI-DAS.md`를 `templates/screen.md` 빈 틀로 만듦 (2026-11-30)

## 뒤 단계용 확인 항목(claude)

| # | 무엇 (절차 4번 순서 3 "뒤 단계로 넘김"의 1 ~ 5) | 관련된 곳 (CID · 디스크립션 번호) | 넘기는 곳 (2단계 / 3단계) | 이어진 번호 (Q · C · 논의 대상 ID / 근거로 풀림) |
| --- | --- | --- | --- | --- |
| 1 | 1. 기능 정의가 안 된 요소: Instrument Status 영역의 [View All]에 디스크립션이 없음 (5-1은 [+More]만). 요청자 답(요청자 확인 7): Dashboard에서는 제공하지 않는 기능이고 Instrument에만 있음 → TI-DAS · LI-DAS에서 [View All]을 제거된 요소로 그림 | TI-DAS · LI-DAS #5 | 3단계 (변경 확인) | 요청자 답 (요청자 확인 7) |
| 2 | 1. 기능 정의가 안 된 요소: Instrument Status 행(Status · Door Status · Event) 값의 뜻이 없고 "Instrument 메뉴와 동일한 구조로 해당 페이지 참고 · 표기되는 정보는 살짝 상이"라고만 적음 | TI-DAS · LI-DAS #5 | 3단계 질문 대기 | Q2 |
| 3 | 1. 기능 정의가 안 된 요소: 4 "CURECA 전체 구동 상태"가 가리키는 [전체 Cureca 구동 상태 값]이 asis 페이지 어디에도 없음 (원본에 없음, 추출 빠짐 아님). 장비 통합 상태 정책(POL-EQP-001 · 002)으로 풀릴 수 있음 | TI-DAS · LI-DAS #4 | 2단계 | 근거로 풀림 (POL-EQP-001 정의 표 · POL-EQP-002, DS-0003 CURECA Status) |
| 4 | 1. 기능 정의가 안 된 요소: Today's Orders 값이 0일 때 · 리셋 직후 보이는 것이 없음 | TI-DAS · LI-DAS #1 | 3단계 질문 대기 | Q3 |
| 5 | 5. 대상 화면에서 찾은 고칠 점: 화면 예시 Waste Bin/Bottle 줄 `Waste Bin | Full | High-throughput Extraction(1)` — `module-units.csv`의 High-throughput Extraction에는 `Waste Bin`이 없고 `DWP Waste Bin` · `DWP Film Waste Bin`만 있음 (케이스 절 예시도 같음) | TI-DAS · LI-DAS #7, 케이스 | 3단계 (용어 점검) | C12 |
| 6 | 5. 대상 화면에서 찾은 고칠 점: 화면 예시 시약 줄 `5X GI-B(I) MOM … | High-throughput Extraction(1) / MB Storage` — `pcr-reagents.csv` 저장 위치는 `Plate Sealing > Cold Storage` | TI-DAS · LI-DAS #6 | 2단계 (기준데이터 대조) | C13 |
| 7 | 4. 요청과 기존 화면이 맞지 않는 곳: 진행 중인 Run 작업(`20261130-정다예-run.md`)의 LI-RUN-01 #0 · LI-RUN-P 경로에 "Dashboard > [Run]" 진입이 있으나 기존 LI-DAS에는 [Run] 버튼이 없음. POL-EQP-003의 [Run] 위치(Dashboard · Run · Quick Start)와 함께 대조 | LI-DAS #3 · #4-1 | 2단계 | Q1 |
| 8 | 5. 대상 화면에서 찾은 고칠 점: 디스크립션 머리 `Inventory status 영역`(T #6) / `Inventory Status 영역`(L #6) 대소문자가 다름, `Insufficient  및` 띄어쓰기 두 칸 | TI-DAS #6, LI-DAS #6 | 3단계 | C17 |

## 대상 화면의 반영 대기 항목

| 묶음 (근거) | 화면 (CID) | 항목 ID | 변경 전 | 변경 후 | 반영 / 이번엔 안 함 / 제외 (바꾸지 않음) |
| --- | --- | --- | --- | --- | --- |
| 1 용어 · 표기 (`glossary/terms.csv`, `status-values.csv`, 이름 (번호) 띄어쓰기) | Dashboard (TI-DAS) | TI-DAS-R01 | Inventory Status 탭 "Empty \| Low" | Insufficient / Low (디스크립션 6과 LI-DAS는 Insufficient) | 반영 (2026-11-30, 요청자 확인 1) |
| 1 | Dashboard (TI-DAS) | TI-DAS-R03 | 4 "CURECA 전체 구동 상태", "전체 Cureca 구동 상태 값" | 장비 통합 상태 (POL-EQP-001·002 참조) | 반영 (2026-11-30, 요청자 확인 1) |
| 1 | Dashboard (TI-DAS) | TI-DAS-R04 | "Cureca", "Lis" | CURECA, LIS | 반영 (2026-11-30, 요청자 확인 1) |
| 1 | Dashboard (TI-DAS) | TI-DAS-R07 | Module 이름과 번호 붙여 씀: High-throughput Extraction(1), PCR Setup(1) | High-throughput Extraction (1) | 반영 (2026-11-30, 요청자 확인 1) |
| 1 | Dashboard (LI-DAS) | LI-DAS-R03 | 4 "CURECA 전체 구동 상태", "Cureca", "Lis" | 장비 통합 상태, CURECA, LIS | 반영 (2026-11-30, 요청자 확인 1) |
| 1 | Dashboard (LI-DAS) | LI-DAS-R06 | Module 이름과 번호 붙여 씀, "Door control" 소문자 | High-throughput Extraction (1), 버튼 대소문자는 PD-0001 결정 후 | 반영 (2026-11-30, 요청자 확인 1 · 4) |
| 2 Event 툴팁 예시 글 (`old-rules/language-set.md`) — 항목으로 꺼내 물음 | Dashboard (TI-DAS) | TI-DAS-R08 | Event 툴팁 예시 "ER-0112, 유닛의 상태를 확인해주세요." (한국어) | 영어 화면 문구로 | 반영 (2026-11-30, 요청자 확인 2) |
| 3 Reagent 수량 표기 (`glossary/glossary.md` 표기 규칙, Common UX COMM-4-b) — 항목으로 꺼내 물음 | Dashboard (TI-DAS) | TI-DAS-R02 | "270 rxns (3 sockets)" (LI-DAS는 "3 sets") | Reagent 수량 표기 규칙으로 하나로 통일 | 반영 (2026-11-30, 요청자 확인 3) |
| 3 | Dashboard (LI-DAS) | LI-DAS-R05 | "270 rxns (3 sets)" (TI-DAS는 "3 sockets") | Reagent 수량 표기 규칙으로 하나로 통일 | 반영 (2026-11-30, 요청자 확인 3) |
| 4 Door 버튼 이름 (POL-EQP-008) — 항목으로 꺼내 물음 | Dashboard (LI-DAS) | LI-DAS-R02 | 5-2 [Unlock] "공통 UX 참고 : COMM-3-a" | 잠금 해제 조건은 POL-EQP-008 참조. 화면 라벨 "Door control"과 디스크립션 "[Unlock] 버튼" 하나로 통일 | 반영 (2026-11-30, 요청자 확인 4) |
| 5 정책 참조로 풀어 씀 (헌법 3조, POL-EQP-003) | Dashboard (LI-DAS) | LI-DAS-R01 | 4-1 "Dashboard Info 내 [CURECA 구동 컨트롤러] 참고", "공통 UX 참고 : COMM-3-a" | 버튼 활성 조건과 동작은 POL-EQP-003 참조 | 반영 (2026-11-30, 요청자 확인 5) |
| 5 | Dashboard (LI-DAS) | LI-DAS-R07 | Dashboard Info의 "Patial Running", 화면 정보 칸 비어 있음 | Partial Running. 정책으로 옮긴 뒤 프레임은 정책 ID 참조로 바꿈 | 반영 (2026-11-30, 요청자 확인 5) |
| 5 | Dashboard (TI-DAS) | TI-DAS-R06 | "Dashboard Info 페이지"를 참고하라고만 적음 | 정의는 정책 ID로 참조 (Today’s Orders 집계 기준은 SMP·TST 정책, 노출 조건은 INV 정책을 쓸 때 옮김) | 반영 (2026-11-30, 요청자 확인 5) |

- 대상 화면에 `대기 (확인 필요)` 항목 없음
- 케이스 규칙과 부딪혀 후보에서 뺌: TI-DAS-R05 · LI-DAS-R04 (번호 2가 없음 → 번호 정리. 케이스 3은 빈 번호를 그대로 둠) — `제외 (2026-11-30, 케이스 3 규칙과 부딪힘: 빈 번호를 그대로 둠)`으로 `pending/closed.md`로 옮김

## 근거

- 읽는 강도: 요건 1 = 경로 8 · 케이스 3 (다시 그리기). 정책 찾는 길 ① ~ ⑤, 디스크립션 · 구동 프로세스의 Alert · Confirm 카탈로그 줄, 권한 · 모드 표, 용어는 asis 화면 MD 전체. Common UX는 3단계에서 읽음
- `basis` 없는 화면(케이스 3)이라 basis 뒤 바뀐 정책 확인은 해당 없음

### 읽은 자료 목록

| 요건 | 종류 | 자료 (ID · 파일) | 연결 근거 (왜 이 요건과 관련 있나) | 설계에 씀 (O / -) | 쓰는 화면 · 요소 | 설계에 쓸 규칙 (번호 · 문장, `-`면 쓰지 않는 이유) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 정책 | POL-SMP-009 Today’s Orders와 검사 진행률 | ① cids (TI-DAS · LI-DAS), ③ 화면 MD 관련 정책 | O | TI-DAS · LI-DAS #1 Today's Orders | 정의: Orders = LIS로 받은 오더 수의 합(오늘 받은 검사) / Pending = Ordered + Not Tested / In Progress = Ready + Running / Completed = Completed + Failed. 규칙 1 "오늘은 Test Cut-off Time 기준이며, Cut-off Time이 되면 Today’s Orders를 새로 셈 (POL-TST-002)" |
| 1 | 정책 | POL-TST-002 Test Cut-off Time | ① cids | O | TI-DAS · LI-DAS #1 리셋 기준 | 규칙 1 "기본값은 06:00이며 Policy Setting > General Setting에서 바꿈", 규칙 3 "Today’s Orders의 오늘은 마지막 Test Cut-off Time부터 지금까지" |
| 1 | 정책 | POL-SMP-001 Sample 상태와 전환 | ① cids, ③ | O | TI-DAS · LI-DAS #1 (Sample 상태값) | 정의 "Sample 상태: Ordered, Ready, Running, Completed, Failed, Not Tested (`glossary/status-values.csv`)" — #1의 「Dashboard Info 내 Sample 상태값 참고」를 이 정책 ID로 바꿈 |
| 1 | 정책 | POL-SMP-004 Batch와 Batch 카드 | ① cids, ③ | - | | (Test Status의 Batch 카드 규칙. Dashboard #3은 Test Status 요약만 보여 주고 Batch 카드가 없음) |
| 1 | 정책 | POL-EQP-001 Hardware Status 구조 | ① cids, ③, 반영 대기 TI-DAS-R03 | O | TI-DAS · LI-DAS #4 장비 통합 상태, #5 Instrument Status | 정의 표 "장비 통합 상태: Not Initialized / Initializing / Ready / Running / Partial Running / Stopping / Paused / Error". 예외 "Dashboard는 공간이 부족해 Closed인 Door의 개수를 표시하지 않음" |
| 1 | 정책 | POL-EQP-002 장비 통합 상태 전환 | ① cids, ③ | O | TI-DAS · LI-DAS #4 | 정의 "전환 조건 전체는 `policy/integrated-state-transitions.csv`가 기준" — #4는 값 정의 대신 POL-EQP-001 · 002를 참고로 이음 |
| 1 | 정책 | POL-EQP-003 Initialize, Stop, Run, Quick Start 버튼 | ① cids (LI-DAS), ③, 반영 대기 LI-DAS-R01 · R07 | O | LI-DAS #4-1 [Initialize] · [Stop] | 규칙 1 "Not Initialized일 때만 [Initialize] 활성", 2 "누르면 Initializing, 진행바, 모든 기능 사용 제한, 완료 신호 받으면 Ready로 전환하고 완료 안내", 3 "Running 또는 Partial Running일 때만 [Stop] 활성", 4 "누르면 Stopping, 진행바 Popup, 모든 기능 일시 제한, 완료되면 Ready로 자동 전환하고 완료 안내", 5 "[Stop]은 Instrument 전체를 멈춤", 7 "Not Initialized일 때는 초기화 필요 안내 Popup을 표시하고, 초기화 관련 메뉴 외에는 비활성화". 규칙 6 [Run] · [Quick Start]는 질문 대기 Q1 |
| 1 | 정책 | POL-EQP-004 Pausing과 Paused | ① cids, ③ | - | | (Door 잠금 해제 뒤 Module 상태 규칙. Dashboard는 상태값을 보여 주기만 하고 잠금 해제는 Door Control Popup LI-INS-01-P에서 함) |
| 1 | 정책 | POL-EQP-008 Door 잠금 해제와 자동 잠금 | ① cids, ③, 반영 대기 LI-DAS-R02 | O | LI-DAS #5-2 [Door Control] | 규칙 2 "잠금 해제는 L-IOS Door Control Popup(LI-INS-01-P)의 [Unlock]으로 요청함". 장비 통합 상태별 허용 · 조건부 Module은 Popup에서 Door마다 적용(`policy/equipment-states.md` 5절) |
| 1 | 정책 | POL-EVT-001 Event 구분과 표시 | ① cids | O | TI-DAS #5-2 · LI-DAS #5-3 Event 표기 영역 | 정의 "Level: Warning / Error", 규칙 5 "화면에 보여 주는 Event 개수(Dashboard 등)는 Status가 Open인 Event만 셈", 규칙 6 "Event를 한 건만 보여 주는 영역은 Open인 Event 중 가장 최근 것" |
| 1 | 정책 | POL-COM-005 여러 대 CURECA 운영 | ① cids (TI-DAS) | O | TI-DAS #0 | 규칙 3 "Dashboard(All)를 뺀 메뉴는 상단에서 고른 CURECA 기준의 데이터를 보여 줌", 규칙 4 "Dashboard(All)에서 [Enter]를 누르면 그 CURECA의 Dashboard로 이동" |
| 1 | 정책 | POL-INV-003 Required Qty와 재고 상태 | ③ 디스크립션 6 (Inventory Summary와 같은 기준), ⑤ Consumable Storage 관련 정책 | O | TI-DAS · LI-DAS #6 Inventory Status | 규칙 2 "Required Qty와 Status는 Sample Storage에 Inbound Trolley가 도킹되어 있음 / [Run Start]로 Run이 시작된 뒤 진행 중인 Batch가 끝나지 않음(Partial Running · Error여도) 중 하나라도 맞으면 보여 줌", 규칙 7 "부족한 Consumable·Reagent를 Insufficient, Low 순으로, 같은 상태에서는 부족 수량이 많은 순, 같으면 Name 오름차순", 규칙 8 "규칙 2 조건이 모두 아니면 Shown only if system running or Inbound Trolley docked, 부족한 품목이 없으면 No actions required". `cids`에 Dashboard 없음 → DS-0025 |
| 1 | 정책 | POL-INV-005 Waste Bin/Bottle 상태와 Fill Level | ③ 디스크립션 7, ⑤ 추출 · PCR Module 관련 정책 | O | TI-DAS · LI-DAS #7 Waste Bin/Bottle Status | 규칙 9 "Full, Almost Full인 것만 Full, Almost Full 순으로, 같은 상태에서는 Fill Level이 높은 순, 같으면 Name 오름차순. 없으면 No actions required". 정의 "Available(70% 미만), Almost Full(70% 이상), Full(100%)". `cids`에 Dashboard 없음 → DS-0025 |
| 1 | 정책 | POL-EQP-005, POL-INV-001 · 002, POL-LOD-001 · 002 · 004, POL-MAT-001 · 006 · 007 · 009 · 010, POL-SMP-002 · 007, POL-TST-004 | ⑤ Module 문서 8개의 관련 정책 | - | | (Run-time · Inventory 화면 구성 · 적재 · Material Setup · 추출 할당 규칙. 본문에 Dashboard가 없고 Dashboard 요소에 걸리지 않음) |
| 1 | 기준 자료 | `policy/equipment-states.md` 2 · 3 · 5 · 7절 | ④ POL-EQP-001 · 003 · 008 `data` | O | LI-DAS #4-1, #5-2 | 3절 구동 버튼 표(Initialize: Not Initialized / Stop: Running, Partial Running, 그 외 비활성)가 POL-EQP-003과 같음 |
| 1 | 기준 자료 | `glossary/status-values.csv` 장비 통합 상태 · 재고 상태 · 폐기함/폐액통 상태 · Event Level · Status · Sample 상태 | ④ | O | TI-DAS · LI-DAS #4 · #5 · #6 · #7 탭 · 예시 | 재고 상태 Sufficient / Low / Insufficient (Empty 없음), 폐기함/폐액통 상태 Available / Almost Full / Full, 도어 열림 상태 Open / Closed |
| 1 | 기준 자료 | `glossary/modules.csv` · `module-units.csv` · `pcr-reagents.csv` | 용어 대조 | O | 화면 예시 Module · Unit 이름, 시약 저장 위치 | High-throughput Extraction의 Waste Bin/Bottle Unit = DWP Waste Bin · DWP Film Waste Bin. 5X GI-B(I) MOM 저장 위치 = Plate Sealing > Cold Storage, 수량 단위 100 rxns/set |
| 1 | 권한 · 모드 | `policy/permission-matrix.csv` Dashboard 줄 | IA Lv.1 Dashboard | O | TI-DAS · LI-DAS #0 User Type | `Dashboard,,All,O,O,O` = Service · Admin · User 모두 (asis `user_type`과 같음) |
| 1 | 권한 · 모드 | `policy/client-mode-matrix.csv` Dashboard 줄 4개 | IA Lv.1 Dashboard (L-IOS) | O | LI-DAS #0 · #4-1 · #5-2 | View: Main O · Console O · MS O / Initialize · Stop · Door Control: Main O · Console O · MS X |
| 1 | Alert | `alert/alert-catalog.csv` Confirm_013 · Confirm_014 · Alert_021 · Alert_022 · Alert_023 | 구동 프로세스 (LI-DAS 참조 섹션)에 나옴 | O | LI-DAS #4 · #4-1 Alert · Confirm 표 | Confirm_013 `System initialization.` / `The system must be initialized before running a test.` [Initialize] [Cancel], Confirm_014 `Stop the Run?` / `All tests in progress will be discarded.` [Stop] [Cancel], Alert_021 `Initialization complete.`, Alert_022 `All tests have been completed.`, Alert_023 `System stopped successfully.`. 사용 화면 칸이 `(Dashboard 구동 프로세스 프레임, CID 없음)` → LI-DAS로 고침(3단계, 고친 카탈로그 줄) |
| 1 | 논의 대상 | DS-0003 (종료) | 장비 통합 상태 라벨 | O | #4 | 장비 통합 상태의 영문 · 화면 라벨은 CURECA Status |
| 1 | 논의 대상 | DS-0004 · DS-0009 · DS-0017 · DS-0018 (종료) | list.md 걸린 화면 TI-DAS · LI-DAS | - | | (이름 바꿈은 용어집에 반영됨, Error · Door 규칙은 Door Control Popup · Instrument 쪽. 정책서에 반영돼 있음) |
| 1 | 화면 | Instrument Overview Tab To-Be 화면 MD `screens/tobe/instrument/TI-INS-01-T.md` 3-5 · 3-6 (3단계에서 추가) | 기존 원본 #5가 「Instrument 메뉴와 동일한 구조로 해당 페이지 참고」 | O | TI-DAS · LI-DAS #5 노출 항목 | 3-5 「Status : 장비 모듈 상태별 Module 수, Door Status : 도어 열림 상태별 Module 수」, 3-6 「Event Status가 Open인 Event만, Error · Warning 수를 따로」 — Dashboard는 Open 개수만(POL-EQP-001 예외). 기존 원본이 「표기 정보는 살짝 상이」라 Q2 |
| 1 | 기준 자료 | `glossary/consumables.csv` 추출 시약 UI 표기 (3단계에서 추가) | 용어 점검 (화면 예시 품목 이름) | O | TI-DAS · LI-DAS #6 부족 리스트 | `BB Tub` · `WB1 Tub` · `WB2 Tub` · `WB3 Tub` · `EB Tub` (기존 화면 `TUB`) → C19 |
| 1 | Common UX | `common-ux/comm-index.md` 컴포넌트 고르는 법 · COMM-5-c · 5-e · 5-j · 5-v · 컴포넌트 키 (3단계에서 추가) | 3단계 읽을 것 4 | O | [More] · [Initialize] · [Stop] · [Door Control], #4, #5-2 · 5-3, 카드 · 표 | [More] = Square Outlined (다른 화면으로 이동), 장비 통합 상태 = Text Label Status/CURECA, Event 아이콘 · 툴팁 = Event Tooltip, Header Table Card는 열 최대 4개라 Module 8열 표에 쓰지 않음 |

### 관련 자료 없는 영역 · 요소

| 화면 · 영역 · 요소 | 근거로 삼는 것 |
| --- | --- |
| TI-DAS · LI-DAS #3 Test Status 영역 (TI-TMG-02 요약과 같음) | 기존 UX 화면설계서만 근거 (Test Status 화면 MD는 asis만 있음) |
| LI-DAS 구동 프로세스의 진행 중 Popup `Initialization in Progress` · `Run(Test) is being stopped` (카탈로그에 없음) | 기존 UX 화면설계서만 근거 (POL-EQP-003 규칙 2 · 4의 진행바 · Popup) |

### 대조

| 요건 · 화면 · 요소 | 결과 | 근거 | 다음 |
| --- | --- | --- | --- |
| TI-DAS · LI-DAS #1 Today's Orders 집계 · 리셋 | 정책에 있음 | POL-SMP-009, POL-TST-002 (기존 화면과 같음) | 3단계 정책 ID로 이음, 「Dashboard Info 참고」는 C10 |
| TI-DAS · LI-DAS #4 장비 통합 상태 | 정책에 있음 | POL-EQP-001 · 002 | C8 · C10 |
| LI-DAS #4-1 [Initialize] · [Stop] 조건 · 동작 | 정책에 있음 | POL-EQP-003 규칙 1 ~ 5 · 7 (기존 참조 표와 같음) | C9 |
| LI-DAS #4-1 · #5-2 MS Mode | 기존 화면이 정책과 다름 | client-mode-matrix: Initialize · Stop · Door Control은 MS Mode X, 기존 디스크립션에 Mode 조건 없음 | C7 |
| LI-DAS [Run] · [Quick Start] | 질문 대기 → 풀림 | 기존 화면에 없음. 요청자 답(2026-11-30): 나중에 제거됨, LNB 하단에만 있음 | Q1 (풀림), LI-RUN-01 · LI-RUN-P는 영향 화면 |
| LI-DAS #5-2 Door 버튼 | 기존 화면이 정책과 다름 | POL-EQP-008 규칙 2, 요청자 답(요청자 확인 4) | C6 |
| TI-DAS #5-2 · LI-DAS #5-3 Event 표기 | 정책에 있음 | POL-EVT-001 규칙 5 · 6 | 3단계 정책 ID로 이음 |
| TI-DAS · LI-DAS #6 Inventory Status 노출 조건 | 기존 화면이 정책과 다름 | 기존 "통합 상태 Running 또는 Inbound Trolley Docking" ↔ POL-INV-003 규칙 2 "Inbound Trolley 도킹 또는 Run Start 뒤 Batch 진행 중" | C1 |
| TI-DAS · LI-DAS #6 · #7 정렬 · 안내 문구 | 정책에 있음 (cids 빠짐) | POL-INV-003 규칙 7 · 8, POL-INV-005 규칙 9 | 3단계 정책 ID로 이음, cids는 DS-0025 |
| TI-DAS #6 탭 `Empty` | 기존 화면이 정책과 다름 | status-values 재고 상태, TI-DAS-R01 | C2 |
| TI-DAS 시약 수량 `3 sockets` | 기존 화면이 정책과 다름 | glossary.md Reagent 수량 표기, 요청자 답(요청자 확인 3) | C3 |
| TI-DAS Event 툴팁 예시 (한국어) | 기존 화면이 정책과 다름 | 화면 문구는 영어, 요청자 답(요청자 확인 2) | C4 |
| TI-DAS · LI-DAS 화면 예시 Module 이름 (번호) | 기존 화면이 정책과 다름 | 이름 (번호) 띄어쓰기, modules.csv (`HT Extraction` 줄임말 포함) | C5 |
| TI-DAS · LI-DAS #5 [View All] | 기존 화면이 정책과 다름 | 요청자 답(요청자 확인 7): Dashboard에서 제공하지 않음 | C11 |
| TI-DAS · LI-DAS 화면 예시 Waste Bin (High-throughput Extraction) | 기존 화면이 정책과 다름 | module-units.csv: DWP Waste Bin · DWP Film Waste Bin | C12 |
| TI-DAS · LI-DAS 화면 예시 5X GI-B(I) MOM 저장 위치 | 기존 화면이 정책과 다름 | pcr-reagents.csv: Plate Sealing > Cold Storage | C13 |
| LI-DAS Confirm_014 [Stop] 동작 | 기존 화면이 정책과 다름 (표기) | 카탈로그 「Stop 선택 시 → 초기화 진행」. Stop 안에 실제 초기화가 포함되나 Stop 과정으로 봄 (POL-EQP-003 정의) → 「중지 진행」으로 씀 (2026-11-30, 서보경) | C14, 카탈로그 줄 고침 (2026-11-30) |
| TI-DAS · LI-DAS #0 User Type | 정책에 있음 | permission-matrix Dashboard All (Service · Admin · User) = asis | 3단계 #0 |
| LI-DAS #0 L-IOS Client Mode | 정책에 있음 | client-mode-matrix View: Main · Console · MS = asis | 3단계 #0 |
| TI-DAS #0 고른 CURECA 기준 | 정책에 있음 | POL-COM-005 규칙 3 · 4 | 3단계 정책 ID로 이음 |

### 정책 수정 범위

| # | 바꿈 / 더함 | 정책 ID · 규칙 (또는 기준 자료) | 변경 전 | 변경 후 (안) | 논의 대상 |
| --- | --- | --- | --- | --- | --- |
| 1 | 더함 (cids) | POL-INV-003 `cids`, POL-INV-005 `cids` | `cids`에 TI-DAS · LI-DAS 없음 | `cids`에 TI-DAS · LI-DAS 더함, 규칙 문장은 그대로 (2026-11-30 반영) | DS-0025 (종료: 요청자가 논의 대상 없이 cids만 더하라고 함) |
| 2 | 바꿈 | POL-EQP-003 규칙 3, `policy/equipment-states.md` 3절 Stop 활성 조건 | 「Running 또는 Partial Running일 때만 [Stop] 활성」 | 「Running, Partial Running 또는 Paused일 때만 [Stop] 활성」 (씨젠 상태 정보 261119 전환 13). 정의 표 「Initializing을 거쳐 Ready」는 그대로 (실제 초기화 과정을 Stop으로 봄) | DS-0026 (결정) |
| 3 | 바꿈 | POL-EQP-003 규칙 4 | 「완료되면 Ready로 자동 전환되고 완료를 안내함」 | 「완료 신호를 받으면 모든 Module이 Ready면 Ready로 자동 전환되고 완료를 안내함. Ready가 아닌 Module이 1개 이상이면 Error로 전환됨」 (씨젠 전환 6 · 22) | DS-0026 (결정) |

### 용어 목록

| 원래 표현 | 표준어 | 어디서 | 새 용어면 처리 | 찾은 때 (2단계 / 3단계) |
| --- | --- | --- | --- | --- |
| CURECA 전체 구동 상태, 전체 Cureca 구동 상태 값, 통합 구동상태, 통합 상태 | 장비 통합 상태 | TI-DAS · LI-DAS #4 · #6 | | 2단계 |
| Cureca | CURECA | TI-DAS · LI-DAS #0 | | 2단계 |
| Lis | LIS | TI-DAS · LI-DAS #1 | | 2단계 |
| Empty (재고 상태) | Insufficient | TI-DAS 화면 글자 Inventory Status 탭 | | 2단계 |
| Patial Running | Partial Running | LI-DAS 참조 섹션 (Dashboard Info 구동 컨트롤러 표) | | 2단계 |
| HT Extraction(3) | High-throughput Extraction (3) | TI-DAS · LI-DAS Event 툴팁 예시 | | 2단계 |
| High-throughput Extraction(1), Flexible Extraction(1) · (2), PCR Setup(1) · (2) | 이름 (번호) 띄어 씀: High-throughput Extraction (1) 등 | TI-DAS · LI-DAS 화면 글자 Inventory Status · Waste Bin/Bottle Status, 케이스 | | 2단계 |
| Waste Bin (High-throughput Extraction) | DWP Waste Bin | TI-DAS · LI-DAS 화면 글자 Waste Bin/Bottle Status, 케이스 | | 2단계 |
| Docking (Inbound Trolley) | Docked (저장 장치 도킹 상태) | TI-DAS · LI-DAS #6 | | 2단계 |
| door (소문자), Door control | Door, Door Control | TI-DAS · LI-DAS #5, LI-DAS 화면 글자 | | 2단계 |
| Waste bin/bottle | Waste Bin/Bottle | TI-DAS · LI-DAS #0 · #7 | | 2단계 |
| Inventory status | Inventory Status | TI-DAS #6 머리 | | 2단계 |
| 3 sockets | 3 sets | TI-DAS 화면 글자 시약 줄 | | 2단계 |
| BB TUB, WB1 TUB, WB2 TUB, WB3 TUB, EB TUB | BB Tub, WB1 Tub, WB2 Tub, WB3 Tub, EB Tub (`consumables.csv` UI 표기) | TI-DAS · LI-DAS 화면 글자 #6 부족 리스트 | | 3단계 |
## 설계
<!-- 3단계. 틀은 flow/3-design.md "남는 것". 질문 대기 · 변경 확인은 이 절이 아니라 아래 표에 적음 -->

### 화면별 작업
| T · L 한 쌍 | 따른 케이스 | 요건 번호 | 섹션 | 기획 프레임 | 상태 · 케이스 프레임 |
| --- | --- | --- | --- | --- | --- |
| Dashboard (TI-DAS) · Dashboard (LI-DAS) | 3 | 1 | [TI-DAS](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4385-156) · [LI-DAS](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4385-162) | [TI-DAS](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4385-157) · [LI-DAS](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4385-163) | 다 그림 (2026-12-01) · [TI-DAS/Case](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4392-2458) · [LI-DAS/Case](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4395-1864) |

### 컴포넌트 없이 그린 요소
| 요소 이름 (종류) | 하는 일 | 쓴 곳 (CID · 디스크립션 번호) | 어디서 (후보 ID / 신규로 만듦 / 기존 화면에서 따옴) | 원본 요약 (기존 화면에서 따옴만: 크기 · 모서리 · 줄 × 칸 · 도형 · 글자 · 인스턴스) | Figma 링크 |
| --- | --- | --- | --- | --- | --- |
| 콘텐츠 영역 바탕 (바탕 도형) | 화면 콘텐츠 바탕 | TI-DAS · LI-DAS - | 기존 화면에서 따옴 (3543:7111 · 7732) | 1701×1027, r0 | 4385:157 · 4385:163 |
| Today’s Orders 영역 틀 · 제목 · 요약 칸 4개 (영역 틀 · 글 · 정보 칸) | 상태별 검체 수 요약 | TI-DAS · LI-DAS 1 | 기존 화면에서 따옴 (3543:7550 ~ 7576 · 7998 ~ 8024) | 틀 1185×146 r3 / 제목 글 1 / 칸 267×82 · 265×81 · 251×81 · 267×81 r10, 칸마다 글 2 · 자식 1 | 4385:157 · 4385:163 |
| Test Status 영역 틀 · 제목 · 요약 그림 (영역 틀 · 글 · 그림) | 전체 검사 요약 (TI-TMG-02 요약과 같음) | TI-DAS · LI-DAS 3 | 기존 화면에서 따옴 (3543:7585 ~ 7587 · 8033 ~ 8035) | 틀 1188×273 r5 / 그림 1163×175 r0 (원본도 그림) / 제목 글 1 | 4385:157 · 4385:163 (4단계: 요약 그림은 Test Status To-Be TotalBatchCard 복제로 바꿈, C38) |
| Instrument Status 영역 틀 · 제목 · Module 머리 열 8개 · Module 그림 8개 (영역 틀 · 글 · 그림) | Module Type별 열 | TI-DAS · LI-DAS 5 | 기존 화면에서 따옴 (3543:7304 · 7329 · 7305 ~ 7324 · 7315 ~ 7319 · 7525 ~ 7527 / L 같은 이름) | 틀 1190×496 r5 / 머리 열 117 · 127 · 128 · 110 · 103 · 110 · 98 · 128 × 432 r2, 열마다 글 1 / 그림 100 · 109 · 109 · 94 · 88 × 203 r1.9, 110 · 68 · 85 × 203 r0 | 4385:157 · 4385:163 |
| Instrument Status 값 열 8개 · 행 머리 (표, 맞는 Variant 없음: Header Table Card 열 최대 4개, Module 8열) | Status · Door Status · Event 값 | TI-DAS · LI-DAS 5 | 기존 화면에서 따옴 (3543:7330 ~ 7491 · 7514 / L 8059 ~ 8220 · 7956) | 값 열 79×165 (2열 86×165) r0, 열마다 줄 3 · 글 6 · 인스턴스 Frame/Instrument_Status×4 · Table/Filled Table Cell×1 · Tag Status×2 / 행 머리 93×167 줄 3 · 인스턴스 Title×3. Frame/Instrument_Status Circle Icon(점) · Number Badge(Event 수, 색 Variant 없음)로 바꿀 여지: 점 · 숫자 | 4385:157 · 4385:163 |
| Inventory Status 영역 틀 · 제목 · 요약 칸 2개 · 부족 리스트 줄 5개 (영역 틀 · 글 · 정보 칸) | 부족 Consumable · Reagent 요약 | TI-DAS · LI-DAS 6 | 기존 화면에서 따옴 (3543:7112 ~ 7204 · 7733 ~ 7825) | 틀 432×470 r5 / 요약 칸 193×55 · 189×55 r10, 글 2 · 자식 1 / 줄 395×54 r10, 줄마다 글 4 · 자식 4. Status/Inventory로 바꿀 여지: 요약 칸 상태 이름 | 4385:157 · 4385:163 |
| Waste Bin/Bottle Status 영역 틀 · 제목 · 요약 칸 2개 · 리스트 (영역 틀 · 글 · 정보 칸) | Full · Almost Full 폐기함 요약 | TI-DAS · LI-DAS 7 | 기존 화면에서 따옴 (3543:7212 ~ 7295 · 7833 ~ 7916) | 틀 432×462 r3 / 요약 칸 189×48 r10, 글 2 · 자식 1 / 리스트 391×327 r0, 줄 5 · 글 15. Status/Waste Bin로 바꿀 여지: Full 표기 | 4385:157 · 4385:163 |
| 케이스 조각 카드 4개 (Inventory Status · Waste Bin/Bottle Status, 항목 있음 · 없음) | Case 1 조각 | TI-DAS/Case · LI-DAS/Case Case 1-1 · 1-2 | 기존 화면에서 따옴 (SB_Dashboard Info 3543:8244 · 8378) | 틀 432×522 r5 · 432×502 r3 / 요약 칸 193×55 · 189×55 · 189×45 r10 / 줄 395×54 r10 글 4 / 리스트 391×126 줄 2 · 글 6 / 안내 글 432×44 · 432×22 | 4392:2458 · 4395:1864 |
| 구동 컨트롤러 조각 틀 2개 (조각 틀) | Case 2 첫 장면: 장비 통합 상태 · [Initialize] · [Stop] | LI-DAS/Case Case 2-1 · 2-2 | 신규로 만듦 (흰 바탕 476×88, 테두리 · 모서리는 Case 1 카드 4395:1871과 같게. 안은 기획 프레임의 Status/CURECA · Square L 인스턴스를 복제해 상태만 바꿈) | - | 4466:6727 · 4466:6875 |

### 근거로 풀린 것
| 질문 | 푼 근거 |
| --- | --- |
| Door Status에 Closed 개수를 둘지 | POL-EQP-001 예외 「Dashboard는 Closed인 Door의 개수를 표시하지 않음」 |
| Event 개수에 넣는 Event | POL-EVT-001 규칙 5 「Status가 Open인 Event만 셈」 |
| 구동 컨트롤러를 장비 통합 상태 Running일 때 어떻게 보일지 | POL-EQP-003 규칙 1 · 3, DS-0026 → [Initialize] 비활성 · [Stop] 활성 |

### 찾은 것
- 규칙에 없어 판단한 곳
  - 기존 원본에서 콘텐츠 영역 틀 아래에 가려져 보이지 않던 요소 2개(Icon/Alert Error 1234,570 · [View All] 562,708, T · L 같음)는 그리지 않음. [View All]은 C11대로 디스크립션에 빨간 취소선
  - 원본 케이스(SB_Dashboard Info)에 Case 번호 · 노란 띠 · 설명 글이 없어 Case 1로 적고, 노란 띠는 조각 모습대로 1-1 「표시할 항목이 있을 때」 · 1-2 「표시할 항목이 없을 때」, 설명 글은 두지 않음. 원본 케이스 제목의 띄어쓰기 두 칸은 한 칸으로(C17)
  - [More]: 원본 Round(+ More) → Common UX Square Outlined S (Left Icon = Interface/Plus). 모양이 같아 변경 확인을 두지 않음
  - 장비 통합 상태: 원본 Running 칸(168×50) → Status/CURECA (Running), 너비 168 · 높이 25(컴포넌트 높이 그대로), 원본 세로 가운데에 맞춤 → 4단계(2026-12-01, 요청자 지적): 너비를 글자에 맞춤(63), [Initialize] 왼쪽 16에 두고 [More] · 버튼과 세로 가운데를 맞춤(TI는 버튼이 없어 같은 오른쪽 끝 1418에 둠). 번호 표시 4 · 4-1도 함께 옮김. Case 2 구동 컨트롤러 조각도 같게(조각 301×72 · 269×72, 옆 장면 · 노란 띠 너비를 당김)
  - 구동 컨트롤러(L): 원본 Round 버튼 2개(123×47) → Square Outlined L(123×48) → 4단계(2026-12-01, 요청자 지적) Square Outlined S(71×32, 두 버튼 같은 너비, 사이 8)로 줄임. 원본은 두 버튼 모양이 같았으나 장비 통합 상태 Running이라 [Initialize] Disabled · [Stop] Enabled (POL-EQP-003)
  - [Door Control] 8개(L): 글자가 길어져 버튼 너비 98(원본 75). Sample Storage · Consumable Storage · Sample Pre-treatment 버튼을 -5 · -5 · +9px 옮겨 겹침 없앰(배치 넓힘, 버튼 사이 5px 이상) → 4단계(2026-12-01, 요청자 지적 「삐뚤빼뚤」): 8개를 같은 높이(y 761)에 두고 Module 열 가운데에 맞춤. Consumable Storage 열(80)이 버튼(98)보다 좁아 앞 세 개만 열 가운데에서 가장 적게 벗어나게(-5 · -5 · +10, 버튼 사이 6) 둠. 번호 표시 5-2도 따라 옮김
  - Instrument Status Module 열 · [More] (4단계, 2026-12-01, 요청자 지적): 원본에서 따온 Module 머리 열 8개의 너비가 128 · 80 · 98 · 117 · 127 · 128 · 110 · 103으로 제각각이던 것을 모두 112로 맞춤(Prep 3열과 Dx 5열 사이 6px 틈은 그대로). 열 안의 이미지 · 상태값 열 · Event 아이콘 · [Door Control]은 열 가운데에, Event 툴팁 · 번호 표시는 붙어 있던 요소를 따라 옮김. 이로써 [Door Control] 8개 모두 열 가운데(사이 14). [More]는 영역마다 안쪽 요소의 오른쪽 끝(Inventory · Waste 1866, Instrument 표 끝 LI 1331 · TI 1301)에 맞추고 제목과 세로 가운데를 맞춤. Test Status [More]는 오른쪽에 상태 · 버튼이 있어 제목 옆 그대로. 케이스 Case 1 카드의 [More]도 같게. TI · LI 같음
  - [Door Control] 8개(L) 배경 (4단계, 2026-12-01): 3단계에서 Square Outlined 기본값(배경 없음)으로 그려 회색 카드 위에서 투명하게 보였음. 원본(3543:7951 등)은 Outlined에 흰 배경을 덮어씀 → 요청자 답대로 원본처럼 흰 배경을 깖. Gray는 Common UX COMM-5-c에서 조회 조건 초기화(Reset) 전용이라 쓰지 않음. 같은 모양인 Instrument LI-INS-01-T [Door Control]은 이번에 고치지 않음
  - Event 아이콘: 원본 Icon/Alert Error(32) → Interface/Exclamation_Circle_Solid(24)를 원본 가운데에 둠. 3단계에서 색을 칠하지 않아 검정으로 남았던 것을 4단계(2026-12-01, 요청자 지적)에 Common UX COMM-5-v(Error 빨강 · Warning 주황) · Instrument To-Be(TI-INS-01-T Event Icon (Error) · (Warning))와 같게 원본 색으로 칠함: Error 205/50/50(Flexible Extraction 열) · Warning 237/200/50(High-throughput Extraction 열), 이름 Event Icon (Error) · (Warning). TI · LI 같음
  - Instrument Status 값 열 안 점 · Event 숫자는 따온 표 안의 인스턴스라 원본 컴포넌트 그대로 둠(Instrument Overview To-Be TI-INS-01-T와 같음)
  - Test Status 요약은 원본도 그림이라 그대로 따옴. 그림 안 글자는 화면 표기 글자 표에 넣지 않음 → 4단계(2026-12-01, 요청자 지적 · C38): 그림 대신 Test Status To-Be 요약 카드(TotalBatchCard T 4478:26078 · L 4483:28502)를 복제해 0.722배로 그림. 글자는 화면 표기 글자 표에 넣음
  - Test Status · Instrument Status 여백 (4단계, 2026-12-01, 요청자 지적 · 답): 요약 카드는 단계 칸 안 진행바 · 글이 고정 너비라 좁혀 다시 배치할 수 없어(1350에서 31 ~ 37px 넘침) 원본 배치를 영역 안 너비 1154에 맞춰 0.717배(1154×168)로 그림. Test Status 영역을 위 12 · 머리 줄 32(세로 가운데 맞춤) · 사이 12 · 카드 · 아래 16으로 줄여 273 → 240. 남은 33px은 요청자 답대로 Instrument Status에 줌(33 위로 올리고 33 늘림, 제목 줄과 표 사이 +16 · 아래 여백 +17). 왼쪽 열 아래 끝 1015 그대로, 번호 표시는 요소를 따라 옮김. TI · LI 같음
  - 따온 요소의 글 상자가 보이지 않는 묶음 틀(Paragraph · Text 틀)보다 넓은 곳은 원본도 같고, 보이는 칸(카드 · 줄 · 요약 칸) 안이라 고치지 않음
  - 패널이 길어 기획 프레임 높이를 패널에 맞춤(T 1760 · L 2292, 원본 1424)
  - 업데이트 메모: 원본 메모와 색이 같은 ver Variant(v1.0)로 옮김
  - 반영 대기 · 찾은 고칠 점에서 값이 정해진 변경 확인(C2 · C3 · C4 · C5 · C6 · C8 · C13)은 마침 점검 18대로 라벨 · 목록 없이 `맞음 (기계 검사)`. C3 · C4 · C6은 1단계 요청자 확인 3 · 2 · 4에서 값을 고름
- Case 2 (4단계 검토 질의 1, 2026-12-01): 근거 요청자. 기존 원본 구동 프로세스 섹션(3543:7603)의 흐름 가운데 지금 디스크립션 4 · 4-1과 같은 길만 그림(진입 시 Confirm_013 → Initialize, [Stop] → Confirm_014, Run 완료 Alert_022). 흐름도의 [Run] · [Quick Start] 길은 Dashboard에 버튼이 없어(Q1) 넣지 않음. 장면은 옆으로 나란히, 설명 글은 장면 순서대로 `1.` ~ `4.`. Popup은 Common UX Popup/Alert(Confirm Warning · Alert Done · Alert Progress), 진행 Popup은 버튼만 숨겨 Footer 자리를 남기고, 부제가 없는 Alert(021 · 022 · 023)도 부제 자리를 둬 모든 Popup을 컴포넌트 기본 높이 238로 맞춤(처음에 Footer째 숨겨 진행 Popup이 잘렸던 것을 요청자 지적으로 고침). 노란 띠와 설명 글 사이 16px(요청자 지적). 구동 컨트롤러 조각은 기획 프레임의 Status/CURECA · Square L을 복제해 상태만 바꿈(Not Initialized: [Initialize] Enabled · [Stop] Disabled). 번호 표시는 첫 장면(4-1)과 2-3(4)에 붙임
- Case 1 배치 (4단계, 2026-12-01, 요청자 지적): 원본처럼 Inventory Status 위 · Waste Bin/Bottle Status 아래로 세로로 쌓아 오른쪽이 비어 있던 것을, 공통 5 「조각을 옆으로 나란히, 너비를 넘으면 줄 바꿈」대로 1-1(Inventory · Waste Bin/Bottle) | 1-2(같음)를 한 줄로 놓음. 노란 띠 너비 904(카드 2장 + 40), 1-1과 1-2 사이 100. TI-DAS/Case · LI-DAS/Case 같게, 케이스 프레임 552px 줄고 LI Case 2는 그만큼 올림. 카드 · 안 요소는 그대로 옮김(크기 · 글 바뀜 없음)
- 취소선 지움 (4단계, 2026-12-01, 요청자 결정 · 요청자 확인 14): 화면 MD · Figma 패널에서 빨간 취소선 글을 모두 지움(TI-DAS 9줄 · LI-DAS 13줄: 「Dashboard Info 참고」 줄, [View All] 버튼 블록 줄, 예전 Inventory 노출 조건 6줄, COMM-3-a 참고 · 「기능 활성화 조건」 머리). 작업규칙(케이스 3 「제거된 요소 · 문구는 빨간 취소선」)과 다름. 지운 내용은 「변경 확인」 C1 · C9 · C10 · C11에 남아 있음
- Case 2 케이스 참고 줄 누락 고침 (4단계, 2026-12-01): 검토 질의 1 때 화면 MD #4 · #4-1에만 「케이스 참고 : LI-DAS/Case > Case 2」를 넣고 Figma 패널에 빠뜨렸던 것을, 화면 MD = Figma 전체 블록 대조에서 찾아 패널에 더함. 대조 결과 TI-DAS 12블록 · LI-DAS 14블록 모두 같음
- UX 확정 기계 검사 (4단계, 2026-12-01): 화면 MD 틀 · Alert 코드 · 케이스 참고 · 반영 대기(작업 중 13) · 화면 MD = Figma(TI 12 · LI 14블록) · 케이스 띠 · 사용자 확인 라벨 없음 · 섹션 여백 100 · 배경 #3E3E3E · 케이스 간격 100 · 번호 표시 레이어 통과. 글 넘침 6곳(Inventory 요약 칸 Insufficient · 3이 보이지 않는 Paragraph 틀보다 넓음)은 공통 3-10 예외(원본도 같고 보이는 칸 안). 변경 확인 C2 · C12 줄의 글 속 | 문자로 표가 밀린 것을 | 로 고침. basis_start 뒤 바뀐 Common UX는 컴포넌트 키 · Tag 규칙 추가뿐이라 이 화면에 영향 없음
- 재설계 후 변경 내역 메모 (4단계 UX 확정, 2026-12-01): 변경 확인 맞음 · O 줄로 화면마다 만듦. TI-DAS C1 · C2 · C11 · C19 · C20 · C33 · C35 (6줄, Figma 4575:1544), LI-DAS C1 · C7 · C11 · C15 · C16 · C19 · C20 · C33 · C34 · C35 · C36 (9줄, 4575:1546). 옮겨 온 asis 메모 아래 10, ver 인스턴스 회색 #E5E5E5
- 화면 MD 요약과 원본이 다른 곳: 없음
- 원본 케이스와 디스크립션이 다른 곳: 없음

## 질문 대기

| 번호 (Q) | 질문 | 관련된 곳 (CID · 디스크립션 번호) | 논의 대상 | T · L 같음 | 풀린 날 · 어떻게 |
| --- | --- | --- | --- | --- | --- |
| Q1 | LI-DAS에 [Run] · [Quick Start] 버튼을 둘지 (기존 화면에 없음. LI-RUN-01 #0 진입 방법 · LI-RUN-P 경로에 Dashboard > Run, POL-EQP-003 규칙 6은 활성 조건만 정함) | LI-DAS #4-1 | | L 단독 | 2026-11-30 · 서보경 (2단계 중 답): 두 버튼은 나중에 Dashboard에서 제거됨, LNB 하단에만 있음 → 기존 화면대로 두지 않음. 라벨 · 목록에 두지 않음 |
| Q2 | Instrument Status 행(Status · Door Status · Event) 값의 뜻 (기존 원본은 Instrument 메뉴 참고 · 「표기되는 정보는 살짝 상이」, Instrument Overview TI-INS-01-T 3-5 · 3-6 정의로 그림) | TI-DAS · LI-DAS #5 | | O | 2026-12-01 · 서보경: Instrument와 같은 방식으로 셈해 표기 → #5 노출 항목(Status · Door Status · Event) 그린 대로, 화면 바뀜 없음 |
| Q3 | Today’s Orders 값이 0일 때 · 리셋 직후 표기 (기존 원본 · 정책 · Common UX에 정의 없음, 기존 화면대로 숫자만 그림) | TI-DAS · LI-DAS #1 | | O | 2026-12-01 · 서보경: 0으로 표기 → C20 |

## 변경 확인

| 번호 (C) | 기존 화면 | 바꿔 그린 것 | 화면 표기 글자 (기존 → 새) | 관련된 곳 (CID · 디스크립션 번호) | 근거 | T · L 같음 | 업데이트 메모 (O / -) | 확인한 날 · 답 (맞음 / 되돌림) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| C1 | #6 노출: 장비 통합 상태 Running 또는 Inbound Trolley Docking이면 부족량 노출 | Inbound Trolley가 도킹되어 있거나 [Run Start] 뒤 진행 중인 Batch가 끝나지 않았으면(Partial Running · Error여도) 부족량 노출 (POL-INV-003 규칙 2) |  | TI-DAS · LI-DAS #6 | POL-INV-003 규칙 2 · 8 | O | O | 맞음 (2026-12-01) |
| C2 | Inventory Status 탭 Empty \| Low | Insufficient \| Low | Empty → Insufficient | TI-DAS #6 | status-values 재고 상태, TI-DAS-R01 | T 단독 | O | 맞음 (기계 검사, 2026-12-01) |
| C3 | 시약 줄 270 rxns (3 sockets) | 270 rxns (3 sets) (LI-DAS와 같게) | 270 rxns (3 sockets) → 270 rxns (3 sets) | TI-DAS #6 | glossary.md Reagent 수량 표기, TI-DAS-R02, 요청자 확인 3 | T 단독 | - | 맞음 (기계 검사, 2026-12-01 · 요청자 확인 3 값) |
| C4 | Event 툴팁 예시 한국어 문구 | LI-DAS와 같은 영어 예시 | [HT Extraction(3)] ER-0112, 유닛의 상태를 확인해주세요. → [High-throughput Extraction (3)] E0001, Plate Gripper Failure. | TI-DAS #5-2 | TI-DAS-R08, 요청자 확인 2 | T 단독 | - | 맞음 (기계 검사, 2026-12-01 · 요청자 확인 2 값) |
| C5 | 화면 예시 Module 이름과 번호를 붙여 씀, 툴팁 HT Extraction 줄임말 | 이름 (번호) 띄어 씀, Module 이름은 modules.csv UI 표기 | High-throughput Extraction(1) → High-throughput Extraction (1) · Flexible Extraction(1) → Flexible Extraction (1) · Flexible Extraction(2) → Flexible Extraction (2) · PCR Setup(1) → PCR Setup (1) · PCR Setup(2) → PCR Setup (2) · [HT Extraction(3)] → [High-throughput Extraction (3)] | TI-DAS · LI-DAS #5 툴팁 · #6 · #7, 케이스 | 이름 (번호) 띄어쓰기, modules.csv, TI-DAS-R07 · LI-DAS-R06 | O | - | 맞음 (기계 검사, 2026-12-01) |
| C6 | Module마다 [Door control], 디스크립션 5-2 [Unlock] 버튼 | 화면 · 디스크립션 모두 [Door Control], 누르면 Door Control Popup(LI-INS-01-P) (LI-INS-01-T #6과 같게) | Door control → Door Control | LI-DAS #5-2 | POL-EQP-008 규칙 2, LI-DAS-R02 · R06, 요청자 확인 4 | L 단독 | - | 맞음 (기계 검사, 2026-12-01 · 요청자 확인 4 값) |
| C7 | #4-1 · #5-2에 L-IOS Client Mode 조건 없음 | [Initialize] · [Stop] · [Door Control]은 MS Mode에서 보여 주지 않음 |  | LI-DAS #4-1 · #5-2 | client-mode-matrix Dashboard Initialize · Stop · Door Control (MS X) | L 단독 | O | 맞음 (2026-12-01, 디스크립션 노출 조건만. 케이스 프레임은 두지 않음) |
| C8 | #4 CURECA 전체 구동 상태, Cureca, Lis | 장비 통합 상태, CURECA, LIS (설명 글) |  | TI-DAS · LI-DAS #0 · #1 · #4 | terms.csv, TI-DAS-R03 · R04 · LI-DAS-R03 | O | - | 맞음 (기계 검사, 2026-12-01) |
| C9 | #4-1 「Dashboard Info 내 [CURECA 구동 컨트롤러] 참고」, 공통 UX 참고 COMM-3-a | [Initialize] · [Stop] 활성 조건 · 동작을 풀어 쓰고 정책 참고 POL-EQP-003 (Patial Running → Partial Running), 「기능 활성화 조건」 머리 지움 |  | LI-DAS #4-1 | POL-EQP-003 규칙 1 ~ 5 · 7, LI-DAS-R01 · R07 | L 단독 | - | 맞음 (2026-12-01, 남아 있던 「기능 활성화 조건」 머리도 빨간 취소선으로 지움 — 요청자 지적) |
| C10 | #1 · #4 「Dashboard Info 페이지 참고」 | 집계 기준 · 장비 통합 상태를 풀어 쓰고 정책 참고 POL-SMP-009 · POL-TST-002 · POL-SMP-001 · POL-EQP-001 · 002 |  | TI-DAS · LI-DAS #1 · #4 | 헌법 3조, TI-DAS-R06 | O | - | 맞음 (2026-12-01) |
| C11 | Instrument Status 머리에 [+More] · [View All] | [View All]을 제거된 요소로 그림 (빨간 취소선) | View All → 없음 | TI-DAS · LI-DAS #5 | 요청자 확인 7: Dashboard에서 제공하지 않음, Instrument에만 있음 | O | O | 맞음 (2026-12-01) |
| C12 | Waste Bin/Bottle 예시 Waste Bin \| Full \| High-throughput Extraction(1) | High-throughput Extraction의 Unit 이름 DWP Waste Bin | Waste Bin → DWP Waste Bin (High-throughput Extraction (1) 줄) | TI-DAS · LI-DAS #7, 케이스 | module-units.csv HtExtraction | O | - | 맞음 (2026-12-01, DWP Waste Bin · DWP Film Waste Bin 중 하나의 예시면 됨) |
| C13 | 시약 예시 5X GI-B(I) MOM … 저장 위치 High-throughput Extraction(1) / MB Storage | Plate Sealing (1) / Cold Storage | High-throughput Extraction(1) / MB Storage → Plate Sealing (1) / Cold Storage (5X GI-B(I) MOM 줄) | TI-DAS · LI-DAS #6 | pcr-reagents.csv 저장 위치 | O | - | 맞음 (기계 검사, 2026-12-01) |
| C14 | Confirm_014 [Stop] 선택 시 → 초기화 진행 | [Stop] 선택 시 → 중지 진행 (Stop은 실제로 멈춘 뒤 초기화가 진행되고 그 과정을 Stop으로 봄, POL-EQP-003 정의) |  | LI-DAS #4-1 Alert · Confirm 표 | POL-EQP-003 정의, 요청자 답 (2026-11-30), alert-catalog Confirm_014 | L 단독 | - | 맞음 (2026-11-30, 서보경: 「초기화 진행」 → 「중지 진행」으로 써 줘) |
| C15 | 구동 컨트롤러 [Stop] 클릭 조건 Running, Patial Running / 그 외 비활성 | [Stop]은 장비 통합 상태가 Running, Partial Running, Paused일 때 활성 | | LI-DAS #4-1 | DS-0026 (결정, 씨젠 전환 13), POL-EQP-003 규칙 3 (5단계에 고침) | L 단독 | O | 맞음 (2026-12-01) |
| C16 | 구동 컨트롤러 [Stop] UX action 완료 시 준비 완료 상태로 자동 전환 | Stop 완료 신호를 받으면 모든 Module이 Ready면 Ready로 전환하고 Alert_023, Ready가 아닌 Module이 있으면 Error로 전환 | | LI-DAS #4-1 | DS-0026 (결정, 씨젠 전환 6 · 22), POL-EQP-003 규칙 4 (5단계에 고침) | L 단독 | O | 맞음 (2026-12-01) |
| C17 | 디스크립션 표기: Inventory status, Insufficient  및(두 칸), Waste bin/bottle, door, (L-IOS Only), 케이스 제목 두 칸 띄어쓰기, 참고 줄 · 번호 가리키기 모양 | Inventory Status, Insufficient 및, Waste Bin/Bottle, Door, (L-IOS Only) 뗌, 한 칸, `○○ 참고 : 코드` · `TI-TMG-02 (2)` 모양 (오타 · 표기) |  | TI-DAS · LI-DAS #0 · #3 · #5 · #5-2(L) · #6 · #7, 케이스 Case 1 | 뒤 단계용 확인 항목 8, 용어 목록, description.md 2절 | O | - | 맞음 (오타, 2026-12-01) |
| C18 | [+More] · CURECA 전체 구동 상태 · Event 표기 · [Unlock] 블록에 공통 UX 참고 없음(L 4-1 · 5-2는 COMM-3-a) | [More] (3-1 · 5-1 · 6-1 · 7-1)에 COMM-5-c, 장비 통합 상태(4)에 COMM-5-j, Event 표기(T 5-2 · L 5-3)에 COMM-5-v, [Door Control](L 5-2)에 COMM-5-c를 적음 (Common UX 컴포넌트로 그린 요소) |  | TI-DAS · LI-DAS #3-1 · #4 · #5-1 · #5-2 · #5-3 · #6-1 · #7-1 | 3단계 공통 3-3 「Common UX를 적용한 영역은 공통 UX 참고」 | O | - | 맞음 (Common UX, 2026-12-01) |
| C19 | 부족 리스트 시약 이름 BB TUB, WB1 TUB, WB2 TUB, WB3 TUB, EB TUB | BB Tub, WB1 Tub, WB2 Tub, WB3 Tub, EB Tub (`consumables.csv` UI 표기) | BB TUB → BB Tub · WB1 TUB → WB1 Tub · WB2 TUB → WB2 Tub · WB3 TUB → WB3 Tub · EB TUB → EB Tub | TI-DAS · LI-DAS #6 | glossary/consumables.csv (3단계 용어 점검) | O | O | 맞음 (2026-12-01) |
| C20 | #1 값이 0일 때 · 리셋 직후 표기 정의 없음 | 집계된 검체가 없으면 0 노출 | | TI-DAS · LI-DAS #1 | Q3의 답 | O | O | 맞음 (2026-12-01) |
| C21 | 구동 컨트롤러의 초기화 · 중단 흐름은 기획 프레임 밖 Dashboard Info · 구동 프로세스 섹션(흐름도)에만 있음 | LI-DAS/Case에 Case 2 「구동 컨트롤러 프로세스」를 더함: 2-1 초기화(구동 컨트롤러 → Confirm_013 → 초기화 진행 Popup → Alert_021) · 2-2 중단(구동 컨트롤러 → Confirm_014 → 중단 진행 Popup → Alert_023) · 2-3 Run 완료(Alert_022), 4 · 4-1에 케이스 참고 | 없음 → Not Initialized · Initialization in Progress · Please wait while the system is being initialized. · Run(Test) is being stopped · System is stopping. Please wait. (진행 Popup은 카탈로그에 없어 기존 흐름도 글자) | LI-DAS #4 · #4-1, 케이스 Case 2 | 검토 질의 1 | L 단독 | - | 맞음 (2026-12-01, 요청자 질의대로) |
| C22 | #5 「장비의 상태값과 Door를 컨트롤할 수 있음」 | 「장비의 상태값을 확인할 수 있음」 (T-IOS에는 Door Control 없음) |  | TI-DAS #5 | 요청자 확인 15 (A1) | T 단독 | - | 맞음 (2026-12-01, 요청자 답) |
| C23 | #3 참고 · 화면 참고 TI-TMG-02 | LI-TMG-02 |  | LI-DAS #3 | 요청자 확인 15 (A2) | L 단독 | - | 맞음 (2026-12-01, 요청자 답) |
| C24 | #1 카운팅 기준 「오늘 날짜로 접수된 검사」 · 리셋 기준 「Policy Setting > Test Cut-off Time」 | 카운팅 기준 「마지막 Test Cut-off Time부터 지금까지 접수된 검사」, 리셋 기준 「Test Cut-off Time이 되면 새로 셈 (기본값 06:00, Policy Setting > General Setting에서 설정)」, 겹친 줄 합침 |  | TI-DAS · LI-DAS #1 | POL-TST-002 규칙 1 · 3, 요청자 확인 15 (A3 · A4) | O | - | 맞음 (2026-12-01, 요청자 답) |
| C25 | #0 정책 참고 POL-COM-005만 있음 | 「GNB에서 고른 CURECA 기준으로 데이터 노출」 더함 |  | TI-DAS #0 | POL-COM-005 규칙 3, 요청자 확인 15 (A5) | T 단독 | - | 맞음 (2026-12-01, 요청자 답) |
| C26 | #5 「Instrument 메뉴와 동일한 구조로 해당 페이지 참고 / 표기되는 정보는 살짝 상이함」 | 두 줄 지우고 Door Status 줄에 「Instrument Overview와 달리 Closed인 Door의 개수는 표시하지 않음」 |  | TI-DAS · LI-DAS #5 | 요청자 확인 15 (A6) | O | - | 맞음 (2026-12-01, 요청자 답) |
| C27 | #5 Status 「장비 모듈 상태별 Module 수」 | 「장비 모듈 상태(Running · Paused · Error · Ready)별 Module 수」 |  | TI-DAS · LI-DAS #5 | TI-INS-01-T 3-5, 요청자 확인 15 (B1) | O | - | 맞음 (2026-12-01, 요청자 답) |
| C28 | #6 「위 두 조건이 모두 아닐 경우」 | 「Inbound Trolley가 Docked 상태가 아니고 진행 중인 Batch도 없을 경우」 |  | TI-DAS · LI-DAS #6 | 요청자 확인 15 (B3) | O | - | 맞음 (2026-12-01, 요청자 답) |
| C29 | #6 · #7 정렬 기준 「Summary Tab과 동일하여 해당 페이지 참고」 | 정렬 기준을 풀어 씀 (#6 Insufficient → Low · 부족 수량 많은 순 · Name 오름차순, #7 Full → Almost Full · Fill Level 높은 순 · Name 오름차순) |  | TI-DAS · LI-DAS #6 · #7 | POL-INV-003 규칙 7, POL-INV-005 규칙 9, 요청자 확인 15 (B4) | O | - | 맞음 (2026-12-01, 요청자 답) |
| C30 | #1 「Completed : Completed, Failed」 | 「Completed : 검사가 끝난 검체 수량 (Completed + Failed)」 |  | TI-DAS · LI-DAS #1 | 요청자 확인 15 (B5) | O | - | 맞음 (2026-12-01, 요청자 답) |
| C31 | #4-1 「진행바 노출」 · 「진행바 Popup 노출 · 모든 기능 일시 제한」 | 「진행 Popup 노출, 모든 기능 사용 제한」으로 통일 (Case 2-2 설명도) |  | LI-DAS #4-1, 케이스 Case 2-2 | 요청자 확인 15 (B6) | L 단독 | - | 맞음 (2026-12-01, 요청자 답) |
| C32 | #3-1 · #5-1 · #6-1 · #7-1 이동할 화면 CID 없음 | [TI-TMG-02] · [TI-INS-01-T] · [TI-IVT-01-T] (L은 LI-) 붙임 |  | TI-DAS · LI-DAS #3-1 · #5-1 · #6-1 · #7-1 | 요청자 확인 15 (B7) | O | - | 맞음 (2026-12-01, 요청자 답) |
| C33 | #5-2(T) · #5-3(L) 표시 기준 「Open 상태 Event 중 최신 1건」 | Error Level의 최신 1건 우선, 없으면 Warning 최신 1건. 함께 있으면 Error로 표현 |  | TI-DAS #5-2 · LI-DAS #5-3 | DS-0032 (결정), 요청자 확인 15 (C-1) | O | O | 맞음 (2026-12-01, 요청자 답) |
| C34 | #4-1 「초기화 관련 메뉴 외 기능은 비활성화」 | 「Not Initialized인 동안 [Run Start] · [Quick Start]만 비활성화 (Run 구동 불가), 그 외 메뉴 · 기능은 사용 가능」, Case 2-1 설명 1 「[Initialize] 활성화, [Stop] 비활성화」 |  | LI-DAS #4-1, 케이스 Case 2-1 | DS-0026 안 D (결정), 요청자 확인 15 (C-2) | L 단독 | O | 맞음 (2026-12-01, 요청자 답) |
| C35 | #1 「Orders : LIS를 통해 접수된 Order 수의 총합」 | 「LIS를 통해 접수된 검체 수의 총합」 |  | TI-DAS · LI-DAS #1 | DS-0033 (결정, 고객 후속 확인), 요청자 확인 15 (C-5) | O | O | 맞음 (2026-12-01, 요청자 답) |
| C36 | Stop 완료 때 Error로 바뀌면 안내 없음 | Error로 전환 후 Alert 노출 : Alert_056 (새 Alert), Case 2-2에 Alert_056 장면 더함 | 없음 → System stopped with an error. · Some modules did not return to Ready. Check the module status in Instrument. · OK | LI-DAS #4-1, 케이스 Case 2-2 | 요청자 확인 16 답, DS-0026 | L 단독 | O | 맞음 (2026-12-01, 요청자 답) |
| C37 | Event 툴팁 예시 [High-throughput Extraction (3)]가 Error 아이콘이 있는 Flexible Extraction 열에 붙어 있음 (원본 예시 그대로) | 툴팁 예시 Module 이름을 아이콘 열과 맞춤 | [High-throughput Extraction (3)] → [Flexible Extraction (3)] | TI-DAS #5-2 · LI-DAS #5-3 화면 예시 | 요청자 답 (2026-12-01) | O | - | 맞음 (2026-12-01, 요청자 답) |
| C38 | #3 Test Status 요약이 기존 원본 그림(이미지 1163×175) | Test Status To-Be(TI-TMG-02 · LI-TMG-02)의 요약 카드(TotalBatchCard)를 복제해 너비에 맞춰 0.722배(1163×170)로 실제 요소로 그림. 값은 Test Status To-Be 값 | 그림 안 글자 → 실제 글자: Total Batches · Remaining Time · Elapsed Time · Estimated Total Time · Progress (Processed / Total) · STAT · Completed · Failed · Not Tested · Sample Preparation · Nucleic Acid Extraction · PCR Setup · Plate Sealing · PCR · Running · hr · min (그림의 Total Batches 5 → 3, Not tested → Not Tested) | TI-DAS · LI-DAS #3 | 요청자 답 (2026-12-01) | O | - | 맞음 (2026-12-01, 요청자 답) |
| C39 | 안내 문구 마침표 없음, 진행 Popup 메인 문장 대소문자 | 공통 글자 규칙대로: 안내 문구 끝 마침표, Popup 메인은 타이틀 대소문자 | Shown only if system running or Inbound Trolley docked → Shown only if system running or Inbound Trolley docked. · No actions required → No actions required. · Run(Test) is being stopped → Run(Test) Is Being Stopped (LI-DAS만) | TI-DAS · LI-DAS 디스크립션 6 · 7, 케이스 Case 1-2 · LI-DAS 케이스 Case 2-2 | 요청자 확인 21의 답 (UX가이드 4장 공통 글자 규칙) | O | O | 맞음 (2026-12-02, 요청자 답) |
| C40 | #3 Test Status 요약 글자가 언어셋 DB와 다름 (Test Status To-Be 화면을 복제, C38) | 언어셋 DB Test Status 단어로 고침 (요청자: DB가 맞고 UX에 반영 안 된 것) | Elapsed Time → Elapsed · Estimated Total Time → Estimated Total · 7 hr 51 min → 07h 51m · 14 hr 55 min → 14h 55m (LID-TMG-028 `00h 00m` 형식) · Progress (Processed / Total) → Processed / Total (Test Status 언어셋에 Progress 줄 없음, LID-TMG-029 Processed/Total은 삭제 · Processed · Total로 나뉨) | TI-DAS · LI-DAS 화면 3 | 요청자 답 (2026-12-02, 검토 질의 5) · 언어셋 LID-TMG-026 ~ 028 · LID-DAS-017 · LID-SPT-023 | O | O | 맞음 (2026-12-02, 요청자 답) |

## 검토 질의
<!-- 4단계 절차 2번. 틀은 flow/4-revise-verify.md "검토 질의 틀" -->

| 번호 | 받은 날 | 출처 (요청자 · 고객 UX 검토 · 고객 UI 검토) | 질의 | 관련된 곳 (CID · 디스크립션 번호) | 처리 | 처리한 날 |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 2026-12-01 | 요청자 | Dashboard Info(구동 컨트롤러 · 구동 프로세스)를 케이스 형태로, 구동 컨트롤러 프로세스 케이스 하나로 넣어 그림 | LI-DAS #4 · #4-1 | 고침 (C21) | 2026-12-01 |
| 2 | 2026-12-02 | 요청자 | 「디스크립션 문구 빨간색 제거해줘」: 바뀐 글 표시(빨간 글씨)를 지움 | TI-DAS · LI-DAS 디스크립션 패널 전체 | 고침 (글자 색만, 화면 바뀜 없어 변경 확인 줄 없음. 빨간 글 → 검정, 참고 코드는 파란색. 화면 MD의 빨간 태그도 뗌. 이 뒤에 고치는 글자도 검정 — 작업규칙 `reference-rules/description.md` 7절 「바뀐 글 표시」와 다르게 함, 요청자 결정) | 2026-12-02 |
| 3 | 2026-12-02 | 요청자 | 「추천답으로 하다니, 아니야. 언어셋 이거 Test Status에 있는 화면 그대로 사용하는 건데, 추가한다는 의미가 어떤 거야? 원래 다른 곳에서 사용하는 단어에 사용하는 화면에 CID 추가했다는 의미니?」 | TI-DAS · LI-DAS 화면 3, 요청자 확인 17 ~ 22 | 답함: CID 추가 = 다른 메뉴 줄에 TI-DAS · LI-DAS를 더함(새 줄 아님). Test Status 요약 글자는 언어셋에 이미 Test Status 줄(LID-TMG-026 · 027 · 028 · LID-DAS-017 · LID-SPT-023)을 Dashboard가 ref로 쓰고 있음 → 요청자 확인 17 ~ 22 다시 물음(추천: Test Status 줄 그대로) | 2026-12-02 |
| 5 | 2026-12-02 | 요청자 | 「Elapsed Time · Estimated Total Time · hr · min · Progress 이런 것들 언어셋 DB가 맞고, UX에 반영이 안 되어 있던 부분이라 신규 추가가 아니라 해당 단어가 맞음. 신규 추가해 주는 거 다시 제거하고, Test Status DB에 있는 단어와 맞춰서 추가해 주면 될 것 같아」 | TI-DAS · LI-DAS 화면 3, 요청자 확인 17 ~ 20 | 고침 (C40, 맞음 2026-12-02): Figma 화면 3 글자 5곳 × 2화면을 DB 단어로, 화면 MD 예시 값 · Language ID를 DB 줄로. Test Status 작업 기록 「뒤 단계용 확인 항목」 7도 같은 뜻으로 고침 | 2026-12-02 |
| 4 | 2026-12-02 | 요청자 | 「(Elapsed Time · Estimated Total Time · hr) 이거 자체가 Test Status에 있어야 하는 글자야. 언어셋 DB 다시 확인해 줘」 | TI-DAS · LI-DAS 화면 3, 요청자 확인 17 ~ 20 | 확인함: DB의 Test Status 줄은 옛 글자(LID-TMG-026 Elapsed · 027 Estimated Total · 028 00h 00m), Progress · hr · min 줄 없음, Elapsed Time · Estimated Total Time은 Dashboard 삭제 줄(LID-DAS-003 · 004)뿐 → 17 ~ 20 = Test Status 줄을 따름. Test Status 작업 기록 「뒤 단계용 확인 항목」으로 넘김. C1로 확인 받음 | 2026-12-02 |

## 언어셋
<!-- 4단계 절차 4번. 틀은 flow/4-revise-verify.md "언어셋 틀" -->

- 2026-12-02 정리. 기준: `language-set/db/dashboard.md`에서 CID가 TI-DAS · LI-DAS인 `사용` 줄. 공통 영역(LNB Shut Down · Admin · User, LID-EVT-005 Instrument 연결 상태)은 보지 않음
- Alert_056(C36) 글자는 화면 MD 표에 없고 Alert · Confirm 글자는 언어셋 메뉴 파일에 두지 않아 대상 아님(`alert/` 카탈로그)
- 진행 Popup 4줄은 `LID-DAS-010 ~ 013`이 `삭제`(v0.05, 하승현)로만 있어 대조 `없음`. 새로 넣을 줄의 번역은 그 삭제 줄의 번역을 옮김(검증 상태는 규칙대로 `AI 번역`)
- `Door`(LID-INS-011)는 언어셋 v0.05에서 Dashboard 버튼을 `Door Control` → `Door`로 바꾼 줄이나, 화면은 요청자 확인 4대로 `Door Control`
- 요청자 확인 17 ~ 22 답대로 고침 (2026-12-02): 17 · 18 · 19 다른 글자(새 줄, Elapsed · Estimated Total · 00h 00m은 CID 뺌), 20 나눔(Progress · Processed · Total), 21 규칙대로 고침(C39, 화면 · 디스크립션 글자 고침), 22 화면 MD 표에 상태값 줄 더함(DB 그대로라 이 표에 옮기지 않음) → 추천값으로 본 것이라 요청자가 아니라고 함(검토 질의 3), 다시 묻는 중. Test Status 요약은 Test Status 화면을 그대로 쓰므로 언어셋도 Test Status 줄(LID-TMG-026 · 027 · 028 · LID-DAS-017 · LID-SPT-023, Dashboard ref 이미 있음)을 그대로 쓰는 것이 새 추천
- 요청자 확인 17 ~ 20 다시 받은 답 (2026-12-02, 검토 질의 4): Test Status 요약 글자는 Test Status에 있어야 하는 글자 → Dashboard는 Test Status 언어셋 줄을 따름. 앞 차례의 새 줄(Elapsed Time · Estimated Total Time · hr) · CID 추가(min LID-STN-173 · Progress LID-SPT-003) · CID 빼기(LID-TMG-026 ~ 028)는 지움. → 다시 받은 답 (2026-12-02, 검토 질의 5): 언어셋 DB(Elapsed · Estimated Total · 00h 00m · Processed · Total)가 맞고 UX 화면에 반영이 안 된 것 → 화면 글자를 DB 단어로 고침(C40), Language ID를 DB 줄로 채움

| 변경 상태 | CID · 출처 | Language ID | English (변경은 변경 전 → 변경 후) | 번역 대상 (O / - 이유) | 언어셋 DB 대조 |
| --- | --- | --- | --- | --- | --- |
| 변경 | TI-DAS 화면 6 · 케이스 Case 1-1 · 1-2 (C2) | LID-MAS-462 (기준 밖, Material Setup) | Empty → Insufficient | O | 있음 (LID-DAS-028) |
| 신규 | LI-DAS 케이스 Case 2-1 (C21) | LID-DAS-020 | Not Initialized | O | 있음 |
| 신규 | LI-DAS 케이스 Case 2-1 (진행 Popup, C21) | | Initialization in Progress | O | 없음 |
| 신규 | LI-DAS 케이스 Case 2-1 (진행 Popup, C21) | | Please wait while the system is being initialized. | O | 없음 |
| 신규 | LI-DAS 케이스 Case 2-2 (진행 Popup, C21 · C39) | | Run(Test) Is Being Stopped | O | 없음 (표기는 요청자 확인 21 → 타이틀 대소문자) |
| 신규 | LI-DAS 케이스 Case 2-2 (진행 Popup, C21) | | System is stopping. Please wait. | O | 없음 |
| 신규 | LI-DAS 화면 5-2 (C6, 기존 Door control) | LID-INS-007 | Door Control | O | 있음 (Instrument) |
| 신규 | TI-DAS · LI-DAS 화면 6 · 케이스 Case 1-1 (품목 이름, C19 기존 BB TUB 등) | LID-IVT-059 · LID-IVT-060 · LID-IVT-061 · LID-IVT-062 · LID-IVT-063 | BB Tub · WB1 Tub · WB2 Tub · WB3 Tub · EB Tub | - (품목 이름, 공통 미번역) | 있음 (Inventory) |
| 신규 | TI-DAS · LI-DAS 화면 6 (Unit 이름, C13) | LID-IVT-120 | Cold Storage | - (Unit 이름, 공통 미번역) | 있음 (Inventory) |
| 신규 | TI-DAS · LI-DAS 화면 7 · 케이스 Case 1-1 (Unit 이름, C12) | LID-IVT-122 | DWP Waste Bin | - (Unit 이름) | 있음 (Inventory) |
| 신규 | TI-DAS 화면 6 (수량 단위, C3 기존 sockets) | | sets | - (단위, 공통 미번역) | 공통에 있음 (LID-COM-TRM-167) |
| 제거 | TI-DAS · LI-DAS (asis 화면 5 [View All], C11) | LID-INS-060 | View All | - (제거) | 있음 (Instrument, CID에 이 화면 없음 → 5단계 할 일 없음) |
| DB 맞춤 (CID 추가) | TI-DAS · LI-DAS | LID-INS-016 · LID-RUN-009 · LID-EVT-048 · LID-EVT-049 · LID-EVT-050 · LID-EVT-051 · LID-EVT-052 · LID-SPT-026 · LID-SPT-032 · LID-EVT-053 · LID-SPT-024 · LID-SPT-025 · LID-SPT-033 · LID-IVT-054 · LID-IVT-119 · LID-IVT-112 · LID-IVT-108 · LID-IVT-071 · LID-IVT-056 · LID-IVT-064 · LID-EVT-056 · LID-EVT-063 · LID-IVT-067 · LID-IVT-066 | 24개 (Status · Door Status, Module 이름 8, 검사 단계 3, 품목 6, Unit 5) | DB 그대로 | 있음 |
| DB 맞춤 (추가) | TI-DAS · LI-DAS 화면 6 (품목 이름) | | GI-B(I) PC | - (품목 이름, 공통 미번역) | 공통에 있음 (LID-COM-TRM-126) |
| DB 맞춤 (추가) | TI-DAS · LI-DAS 화면 6 (수량 단위) | | rxns · DWPs · ea · racks · rack · set | - (단위, 공통 미번역) | 공통에 있음 (LID-COM-TRM-173 · 163 · 174 · 161 · 160 · 166) |
| DB 맞춤 (추가) | LI-DAS 화면 6 (수량 단위, 기존 화면도 sets) | | sets | - (단위, 공통 미번역) | 공통에 있음 (LID-COM-TRM-167) |
| DB 맞춤 (제거) | LI-DAS (DB 비고: Door Control Popup 버튼) | LID-INS-011 | Door | - (제거) | 있음 |
| DB 맞춤 (제거) | TI-DAS · LI-DAS (DB 비고: 문 상태) | LID-EVT-043 | Closed | - (제거) | 있음 (Closed Door 개수는 표시하지 않음, POL-EQP-001 예외) |
| 신규 (화면 글자만, DB 줄 있음) | TI-DAS · LI-DAS 화면 3 (Test Status 요약, 요청자 확인 17 ~ 20 · C40) | LID-TMG-026 · LID-TMG-027 · LID-TMG-028 · LID-DAS-017 · LID-SPT-023 (Dashboard ref 이미 있음) | Elapsed Time → Elapsed · Estimated Total Time → Estimated Total · 7 hr 51 min → 07h 51m (00h 00m) · Progress (Processed / Total) → Processed / Total | - (DB 그대로) | 있음. 언어셋 DB가 맞고 화면이 반영 안 된 것(요청자 답). 새 줄 · CID 추가 · CID 빼기 없음 |
| 변경 | TI-DAS · LI-DAS 디스크립션 6 · 케이스 Case 1-2 (C39) | LID-DAS-009 | Shown only if system running or Inbound Trolley docked → Shown only if system running or Inbound Trolley docked. (표기 규칙) | O | 있음 (LID-DAS-009, 표기 규칙: 5단계에 그 줄 영어 · 번역 문장 끝 마침표만 고침) |
| 변경 | TI-DAS · LI-DAS 디스크립션 6 · 7 · 케이스 Case 1-2 (C39) | LID-IVT-009 | No actions required → No actions required. (표기 규칙) | O | 있음 (LID-IVT-009, 표기 규칙: 같음. 같은 ID를 쓰는 TI-IVT-01-T · LI-IVT-01-T는 5단계에 반영 대기로 남김) |

**새로 넣을 줄** (언어셋 DB 대조가 `없음`이고 `제거`가 아닌 줄만)

| English | Type | German | Portuguese | Spanish | Italian | French | 검증 상태 | 가장 긴 언어 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Initialization in Progress | alt-txt | Initialisierung läuft | Inicialização em Andamento | Inicialización en Curso | Inizializzazione in Corso | Initialisation en cours | AI 번역 (LID-DAS-010 삭제 줄 번역) | PT |
| Please wait while the system is being initialized. | alt-txt | Bitte warten, während das System initialisiert wird. | Aguarde enquanto o sistema é inicializado. | Espere mientras se inicializa el sistema. | Attendere durante l'inizializzazione del sistema. | Veuillez patienter pendant l'initialisation du système. | AI 번역 (LID-DAS-011 삭제 줄 번역) | FR |
| Run(Test) Is Being Stopped | alt-txt | Run(Test) wird gestoppt | Run(Test) está sendo interrompido | Run(Prueba) se está deteniendo | Run(Test) in fase di arresto | Le Run (Test) est en cours d'arrêt | AI 번역 (LID-DAS-012 삭제 줄 번역) | FR |
| System is stopping. Please wait. | alt-txt | System wird gestoppt. Bitte warten. | O sistema está a parar. Aguarde. | El sistema se está deteniendo. Espere. | Il sistema si sta arrestando. Attendere. | Le système est en cours d'arrêt. Veuillez patienter. | AI 번역 (LID-DAS-013 삭제 줄 번역) | FR |

## 요청자 확인

| # | 생긴 날 | 단계 · 절차 (질문 번호 또는 `예외`) | 물은 것 | 관련된 곳 (CID · 디스크립션 번호 · Language ID) | 답을 받을 때까지 둔 모습 (예외 질문만) | 답 (날짜) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 2026-11-30 | 1단계 · 절차 5 (질문 6) | 반영 대기 묶음 1 (용어 · 표기) 반영 여부 | TI-DAS-R01 · R03 · R04 · R07, LI-DAS-R03 · R06 | | 반영 (2026-11-30, 채팅: 추천대로) |
| 2 | 2026-11-30 | 1단계 · 절차 5 (질문 6) | TI-DAS-R08 Event 툴팁 예시 글: 안 1 `[High-throughput Extraction (3)] / E0001, Plate Gripper Failure.` (LI-DAS와 같게) / 바꾸지 않음 / 이번엔 안 함 | TI-DAS #5-2 | | 안 1 (2026-11-30, 채팅: 추천대로) |
| 3 | 2026-11-30 | 1단계 · 절차 5 (질문 6) | Reagent 수량 표기: 안 1 `270 rxns (3 sets)` (T · L 같게, `pcr-reagents.csv` 수량 단위 `rxns/set`, TI-IVT-01-T 형식 `{n} rxns ({m} sets)`) / 안 2 `270 rxns (3 sockets)` / 이번엔 안 함 | TI-DAS-R02 · LI-DAS-R05 | | sets (2026-11-30, 채팅: 추천대로) |
| 4 | 2026-11-30 | 1단계 · 절차 5 (질문 6) | LI-DAS 5-2 버튼 이름: 안 1 `Door Control` (LI-INS-01-T #6과 같게) / 안 2 `Unlock` / 이번엔 안 함. 잠금 해제 조건은 POL-EQP-008 참고로 씀 | LI-DAS-R02 · R06 (대소문자) | | Door Control (2026-11-30, 채팅: 추천대로) |
| 5 | 2026-11-30 | 1단계 · 절차 5 (질문 6) | 반영 대기 묶음 5 (Dashboard Info 참고 → 정책 ID 참고로 풀어 씀) 반영 여부 | LI-DAS-R01 · R07, TI-DAS-R06 | | 반영 (2026-11-30, 채팅: 추천대로) |
| 6 | 2026-11-30 | 1단계 · 절차 5 (질문 7) | 위 요건 목록과 흐름대로 진행 · 2단계로 넘어갈지 | 요건 1 | | 이대로 진행 · 2단계로 넘어감 (2026-11-30, 채팅: 추천대로) |
| 7 | 2026-11-30 | 1단계 · 절차 5 (요청자가 먼저 답함) | Instrument Status 영역의 [View All] 동작 (디스크립션 없음) | TI-DAS · LI-DAS #5 | | Dashboard에서는 제공하지 않는 기능, Instrument에만 있음 (2026-11-30, 서보경 채팅) |
| 8 | 2026-11-30 | 2단계 · 절차 6 (질문 1) | 정책 수정 범위 1 (DS-0025): 안 A 이대로 결정 / 안 B / 논의 중으로 둠. 3단계로 넘어갈지 함께 | POL-INV-003 · 005, TI-DAS · LI-DAS #6 · #7 | | 논의 대상 없이 현재 정책대로 cids만 더함 (2026-11-30, 서보경 채팅) |
| 9 | 2026-11-30 | 2단계 · 절차 6 (질문 1) | POL-EQP-003 [Stop] 규칙 3 · 4를 씨젠 전환표대로 고칠지 (정의 「Initializing을 거쳐」는 그대로 · Confirm_014는 「중지 진행」으로 고침: 실제 초기화 과정을 Stop으로 봄): 완료 때 Error 경우 더하기, [Stop] 활성에 Paused 더하기 | LI-DAS #4-1, Confirm_014, POL-EQP-003 | | 규칙 3: Paused에서도 [Stop] 활성 (DS-0026 결정). 정의 · Confirm_014는 위 답대로 (2026-11-30, 서보경 채팅) |
| 10 | 2026-11-30 | 2단계 · 절차 6 (질문 1) | POL-EQP-003 규칙 4에 Stop 완료 때 Ready가 아닌 Module이 있으면 Error (씨젠 전환 22)를 더할지 | LI-DAS #4-1, POL-EQP-003 | | 전환표대로 더함 (DS-0026 결정, 2026-11-30, 서보경 채팅) |
| 11 | 2026-12-01 | 4단계 · 절차 1 (예외) | LI-DAS [Door Control] 8개 버튼 모양: Gray로 바꿈 / Outlined + 흰 배경 (요청자가 「왜 투명?」이라고 물음. 3단계가 Outlined 기본값(배경 없음)으로 그림, 원본은 Outlined에 흰 배경, Common UX COMM-5-c Gray는 Reset 전용) | LI-DAS #5-2 | | Outlined + 흰 배경 (2026-12-01, 서보경) |
| 12 | 2026-12-01 | 4단계 · 절차 1 (예외) | C7 「추가해줘」의 뜻: 케이스 프레임(L-IOS Client Mode별)도 추가 / 디스크립션만 (맞음) | LI-DAS #4-1 · #5-2 | | 디스크립션만 (맞음) (2026-12-01, 서보경) |
| 13 | 2026-12-01 | 4단계 · 절차 3 (언제) | 사용자 확인 목록과 질의가 모두 풀림 → 최종으로 UX 확정을 할지, 하면 UI 작업 줄(요건 1: 대상 제안) 확인 | 요건 1 | | UX 확정 · UI 컨펌 필요 없음 → UI 작업 대상 아님, 기계 검사 한 번 더 (2026-12-01, 서보경 채팅) |
| 14 | 2026-12-01 | 4단계 · 검토 질의 (예외) | 「취소선들은 모두 제거해 줘」: 이번 작업에서 지운 문구의 빨간 취소선 글(TI-DAS 9줄 · LI-DAS 13줄)을 지울지 — 작업규칙(케이스 3 · description.md 7절)은 빨간 취소선으로 남김 | TI-DAS #1 · #4 · #5 · #6, LI-DAS #1 · #4 · #4-1 · #5 · #5-2 · #6 | | 이 화면에서 모두 지움 (2026-12-01, 서보경. 작업규칙과 다르게 함 — 요청자 결정) |
| 15 | 2026-12-01 | 4단계 · 검토 질의 (예외) | 디스크립션 검토(요청자 요청)에서 찾은 명료하지 않은 곳 18곳: A1 ~ A6 · B1 ~ B7 고칠 안, C-1 Event 우선 · C-2 초기화 관련 메뉴 · C-3 Stop 뒤 Error 안내 · C-4 리스트 줄 수 · C-5 Orders 단위 | TI-DAS · LI-DAS #0 · #1 · #3 · #3-1 · #4-1 · #5 · #5-1 · #5-2 · #5-3 · #6 · #6-1 · #7 · #7-1 | | A 모두 · B1 · B3 ~ B7 제안대로, B2 그대로(색은 쓰지 않음). C-1 Error 중 최신 건 최우선(DS-0032), C-2 Run Start · Quick Start만 비활성(DS-0026 안 D), C-3 Alert 하나 추천해 달라(요청자 확인 16), C-4 UI 화면에 정의돼 있어 디스크립션에 두지 않음, C-5 검체 수로 정리 · 고객 확인 예정(DS-0033) (2026-12-01, 서보경) |
| 16 | 2026-12-01 | 4단계 · 검토 질의 (예외) | Stop 완료 때 Error로 바뀌면 띄울 Alert 추천: 새 Alert (Error) 제목 「System stopped with an error.」 부제 「Some modules did not return to Ready. Check the module status in Instrument.」 [OK] | LI-DAS #4-1, alert-catalog | 디스크립션에 「Ready가 아닌 Module이 1개 이상이면 Error로 전환」까지만 둠 | 새 Alert 추가 (2026-12-01, 서보경) → Alert_056, C36 |
| 17 | 2026-12-02 | 4단계 · 절차 4 (비슷한 글자) | 화면 3 `Elapsed Time`과 언어셋 `Elapsed`(LID-TMG-026, DB의 Dashboard 줄): 같은 글자로 볼지. 다른 글자 (새 줄, 추천: 화면 · Test Status To-Be가 `Elapsed Time`) / 같은 글자 (LID-TMG-026) | TI-DAS · LI-DAS 화면 3, LID-TMG-026 | Language ID 비움 | 다른 글자 (새 줄) (2026-12-02, 서보경 — 「고른 답 확인해 줘」로 답함, `Q: 값` 줄이 오지 않아 처음 골라 둔 추천값으로 봄) → **다시 물음** (2026-12-02 요청자: 「추천답 아님」, 검토 질의 3. 지금 화면 · 기록은 추천값으로 고친 모습 그대로 두고 답 받으면 맞춤) → **Test Status 줄을 따름** (2026-12-02, 서보경: 「Test Status에 있어야 하는 글자」, 검토 질의 4) → **화면을 언어셋 Test Status 단어로 고침** (2026-12-02, 서보경: 「언어셋 DB가 맞고 UX에 반영이 안 된 것, 신규 추가 아님」, 검토 질의 5 · C40) |
| 18 | 2026-12-02 | 4단계 · 절차 4 (비슷한 글자) | 화면 3 `Estimated Total Time`과 언어셋 `Estimated Total`(LID-TMG-027): 다른 글자 (새 줄, 추천) / 같은 글자 (LID-TMG-027) | TI-DAS · LI-DAS 화면 3, LID-TMG-027 | Language ID 비움 | 다른 글자 (새 줄) (2026-12-02, 서보경 — 추천값, 17과 같음) → **다시 물음** (2026-12-02 요청자: 「추천답 아님」, 검토 질의 3. 지금 화면 · 기록은 추천값으로 고친 모습 그대로 두고 답 받으면 맞춤) → **Test Status 줄을 따름** (2026-12-02, 서보경: 「Test Status에 있어야 하는 글자」, 검토 질의 4) → **화면을 언어셋 Test Status 단어로 고침** (2026-12-02, 서보경: 「언어셋 DB가 맞고 UX에 반영이 안 된 것, 신규 추가 아님」, 검토 질의 5 · C40) |
| 19 | 2026-12-02 | 4단계 · 절차 4 (비슷한 글자) | 화면 3 시간 `7 hr 51 min`(단위 hr · min)과 언어셋 `00h 00m`(LID-TMG-028): 다른 글자 (hr 새 줄 · min LID-STN-173, 00h 00m은 CID 뺌, 추천) / 같은 글자 (LID-TMG-028) | TI-DAS · LI-DAS 화면 3, LID-TMG-028 | Language ID 비움 | 다른 글자 (hr 새 줄 · min LID-STN-173, 00h 00m은 CID 뺌) (2026-12-02, 서보경 — 추천값) → **다시 물음** (2026-12-02 요청자: 「추천답 아님」, 검토 질의 3. 지금 화면 · 기록은 추천값으로 고친 모습 그대로 두고 답 받으면 맞춤) → **Test Status 줄을 따름** (2026-12-02, 서보경: 「Test Status에 있어야 하는 글자」, 검토 질의 4) → **화면을 언어셋 Test Status 단어로 고침** (2026-12-02, 서보경: 「언어셋 DB가 맞고 UX에 반영이 안 된 것, 신규 추가 아님」, 검토 질의 5 · C40) |
| 20 | 2026-12-02 | 4단계 · 절차 4 (한 줄로 이어진 글) | 화면 3 `Progress (Processed / Total)`을 어느 문구로 볼지: 나눔 Progress (LID-SPT-003) · Processed (LID-DAS-017) · Total (LID-SPT-023) (추천, TI-TMG-02 표도 나눔) / 한 글자로 새 줄 | TI-DAS · LI-DAS 화면 3 | Language ID 비움 | 나눔 (2026-12-02, 서보경 — 추천값) → **다시 물음** (2026-12-02 요청자: 「추천답 아님」, 검토 질의 3. 지금 화면 · 기록은 추천값으로 고친 모습 그대로 두고 답 받으면 맞춤) → **Test Status 줄을 따름** (2026-12-02, 서보경: 「Test Status에 있어야 하는 글자」, 검토 질의 4) → **화면을 언어셋 Test Status 단어로 고침** (2026-12-02, 서보경: 「언어셋 DB가 맞고 UX에 반영이 안 된 것, 신규 추가 아님」, 검토 질의 5 · C40) |
| 21 | 2026-12-02 | 4단계 · 절차 4 (공통 글자 규칙과 다른 화면 글자) | 규칙대로 고칠지: `Shown only if system running or Inbound Trolley docked` → 끝에 `.` (안내 문구 마침표, 디스크립션 6 · 케이스 Case 1-2) / `No actions required` → `No actions required.` (안내 문구, 디스크립션 6 · 7 · 케이스 Case 1-2) / `Run(Test) is being stopped` → `Run(Test) Is Being Stopped` (Popup 메인 = 타이틀 대소문자, 케이스 Case 2-2). 규칙대로 고침 (추천) / 그대로 | TI-DAS · LI-DAS, LID-DAS-009 · LID-IVT-009 | 화면 · 언어셋 그대로 | 규칙대로 고침 (2026-12-02, 서보경 — 추천값) → C39 → 다시 물어 같은 답 「규칙대로 고침」 (2026-12-02, 서보경 `Q21:` 답) |
| 22 | 2026-12-02 | 4단계 · 절차 4 (DB 맞춤 제거 여부) | 언어셋 DB의 Dashboard 상태값 줄(Initializing · Ready · Stopping · Partial Running · Paused · Error, TI-DAS는 Not Initialized도)은 화면 4 장비 통합 상태 · 5 장비 모듈 상태 값으로 나오지만 화면 MD 표에는 예시 Running만 있음: 표에 더하고 CID 남김 (추천) / DB 맞춤 (제거) | TI-DAS · LI-DAS 화면 4 · 5 | 언어셋 그대로 | 표에 더하고 CID 남김 (2026-12-02, 서보경 — 추천값) → 다시 물어 같은 답 「표에 더함」 (2026-12-02, 서보경 `Q22:` 답) |
| 23 | 2026-12-02 | 4단계 · 절차 3 (UX 확정 뒤에 고칠 때) | UX 확정 뒤 C39 (요청자 확인 21) · 검토 질의 2로 고침 → 사용자 확인 목록 · 질의가 모두 풀림. 최종으로 UX 확정을 다시 할지, 하면 기계 검사를 한 번 더 할지 | TI-DAS · LI-DAS | | 확정 · 기계 검사 (2026-12-02, 서보경 `Q23:` 답. C40 맞음과 함께) → 기계 검사 통과 (2026-12-02) |
| 24 | 2026-12-02 | 5단계 · 절차 1 순서 2 (UI 확정을 마친 영향 화면) | DS-0032 반영 대기 TI-INS-01-T-R07 · LI-INS-01-T-R06: Instrument 작업(20261130-최고관리자-instrument)이 UI 확정까지 마친 화면이라 어떻게 둘지. 대기로 둠 (추천) / Instrument 작업에 넣음 | TI-INS-01-T · LI-INS-01-T 4-1 | 반영 대기 `대기` | 대기로 둠 (2026-12-02, 서보경 `Q24:` 답. 반영 대기 `대기` 그대로) |
| 25 | 2026-12-02 | 5단계 · 절차 2 순서 8 (있던 줄의 다른 칸) | Alert / Confirm 페이지 Confirm_014 Note 「Stop 선택 시 → 초기화 진행」을 카탈로그 「중지 진행」으로 고칠지. 고침 (추천) / 그대로 | Confirm_014 (Figma 4180:33368) | Figma 표 그대로 | 고침 (2026-12-02, 서보경 `Q25:` 답) → Figma Note 「Stop 선택 시 → 중지 진행」 (2026-12-02) |

## 이 작업의 논의 대상

| 논의 대상 | 상태 (논의 중 / 결정) | 내용 한 줄 | 5단계 반영 |
| --- | --- | --- | --- |
| DS-0026 | 종료 | [Stop]을 Paused일 때도 활성, 완료 때 Ready가 아닌 Module이 있으면 Error (POL-EQP-003 규칙 3 · 4, equipment-states.md 3절), Not Initialized일 때는 Run · Quick Start만 비활성 (POL-EQP-003 규칙 7) | 반영함 (2026-12-02, POL-EQP-003 규칙 3 · 4 · 7, equipment-states.md) · 종료 |
| DS-0032 | 종료 | Event 한 건 표시 영역은 Error Level 최신 건 우선 (POL-EVT-001 규칙 6) | 반영함 (2026-12-02, POL-EVT-001 규칙 6, 반영 대기 TI-INS-01-T-R07 · LI-INS-01-T-R06) · 종료 |
| DS-0033 | 종료 | Orders는 검체 수로 셈 (POL-SMP-009, 고객 후속 확인) | 반영함 (2026-12-02, POL-SMP-009 Orders 줄) · 종료 (후속 확인 필요 줄 남음) |
| DS-0025 | 종료 | POL-INV-003 · 005 cids에 TI-DAS · LI-DAS만 더함 (요청자 결정, 논의 대상으로 다루지 않음) | 반영함 (2026-11-30, cids) |

## 이 작업이 남긴 것

- 다른 화면의 반영 대기 항목:
- 고친 카탈로그 줄: Confirm_014 · 버튼 동작 「Stop 선택 시 → 초기화 진행」 → 「Stop 선택 시 → 중지 진행」 (2026-11-30, 요청자 답) / Confirm_013 · Confirm_014 · Alert_021 · Alert_022 · Alert_023 · 사용 화면 「(Dashboard 구동 프로세스 프레임, CID 없음)」 → LI-DAS (2026-12-01, 3단계) · Alert_056 새 줄 (Stop 완료 때 Error, 2026-12-01, 요청자 확인 16) — Figma 반영 (2026-12-02): Alert_056 새 줄 · Confirm_013 · 014 · Alert_021 ~ 023 사용 화면은 이미 LI-DAS 있음. Confirm_014 Note 「초기화 진행」은 요청자 확인 25 답 기다림
