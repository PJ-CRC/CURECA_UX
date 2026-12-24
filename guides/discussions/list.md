# 논의 리스트

> 항목 머리말에서 다시 만드는 보기입니다. 손으로 고치지 않습니다(`node/ds-list.js`). 마지막으로 만든 날: 2026-12-24

각 줄: ID | 제목 | 누가 정하나 | 걸린 정책 | 걸린 화면 | 생긴 날 | 상태

## 1. 결정 · 반영할 것

| ID | 제목 | 누가 정하나 | 걸린 정책 | 걸린 화면 | 생긴 날 | 상태 |
| --- | --- | --- | --- | --- | --- | --- |
| [DS-0071](DS-0071.md) | T-IOS 설정 저장(적용)은 L-IOS에 가능 여부를 먼저 조회하고, L-IOS는 불가 사유를 3가지로 나눠 응답함 | 내부 | POL-TST-001, POL-TST-006 | TI-STN-01, TI-STN-03-01, TI-STN-03-02 | 2026-12-24 | 결정 |
| [DS-0072](DS-0072.md) | 소모품 Trolley 목록(LCR-01-01)에 [Reset]을 둠 — Ready · Preparing만 Reset, Completed · In use는 Undocking 뒤, 상태 없으면 버튼 없음 | 내부 | POL-MAT-007 | LI-TSS-PSI-LCR-01-01 | 2026-12-24 | 결정 |
| [DS-0073](DS-0073.md) | 소모품 Trolley를 도킹하면 Ready → In use가 되고 Completed 전까지 In use를 유지하며, In use에서는 Undocking할 수 없음 | 고객 | POL-LOD-001, POL-MAT-007 | LI-TSS-PSI-LCR-01-01 | 2026-12-24 | 결정 |
| [DS-0074](DS-0074.md) | In use 소모품 Trolley에 필요 수량이 추가되면(부족 예상 · 부족 Event 알림이 뜬 때) Warning · Error 아이콘을 보여 줌 | 고객 | POL-MAT-007, POL-INV-003 | LI-TSS-PSI-LCR-01-01 | 2026-12-24 | 결정 |
| [DS-0075](DS-0075.md) | 소모품 Trolley 상태값 Loading을 Preparing으로 바꿈 | 고객 | POL-MAT-007 | LI-TSS-PSI-LCR-01-01, LI-TSS-PSI-LCR-01-04 | 2026-12-24 | 결정 |
| [DS-0076](DS-0076.md) | Required quantity 노출 수량 정의 — LCR-01-01은 적재되지 않은 항목 · 수량만, LCR-01-04는 In use면 추가된 필요 수량만 | 고객 | POL-MAT-007 | LI-TSS-PSI-LCR-01-01, LI-TSS-PSI-LCR-01-04 | 2026-12-24 | 결정 |
| [DS-0077](DS-0077.md) | Run 준비의 Protocol 선택 단계(Check Test Protocol)와 Policy Setting의 Allow Protocol Changes Before Test 항목을 없앰 | 고객 | POL-TST-001, POL-SMP-007 | TI-STN-01, LI-RUN-02-01 | 2026-12-24 | 결정 |
| [DS-0078](DS-0078.md) | MS 소모품 Trolley 리뉴얼 화면 피드백 — Trolley name 체계, Guide는 팝업 하나로, Tray 5개 뒤 Add new 불가, STEP 4 [Done] | 고객 | POL-MAT-007, POL-MAT-002 | LI-TSS-PSI-LCR-01-03, LI-TSS-PSI-LCR-01-03-01, LI-TSS-PSI-LCR-01-04 | 2026-12-24 | 결정 |

## 2. 논의 중 · 고객

| ID | 제목 | 누가 정하나 | 걸린 정책 | 걸린 화면 | 생긴 날 | 상태 |
| --- | --- | --- | --- | --- | --- | --- |
| [DS-0067](DS-0067.md) | DX 소모품/시약 입고 정책 논의건 (사용 이력 있는 소모품 · 시약의 Dx 적재 제한) | 고객 | POL-LOD-002, POL-INV-007, POL-INV-004 | LI-TSS-DXI, LI-TSS-DXI-01, LI-TSS-DXI-02, LI-TSS-DXI-03, LI-TSS-DXI-04, LI-TSS-DXI-05, LI-TSS-DXI-06 | 2026-12-16 | 논의 중 |
| [DS-0068](DS-0068.md) | STAT 운영 정책 논의 (DWP 배치 계획 기준 소모품 Trolley 구성 · 교체, STAT Storage용 소모품 Trolley 우선 투입) | 고객 | POL-MAT-007, POL-LOD-001, POL-LOD-003, POL-SMP-008 | LI-TSS-PSI-01, LI-TSS-DXI-01 | 2026-12-16 | 논의 중 |

## 3. 논의 중 · 내부

| ID | 제목 | 누가 정하나 | 걸린 정책 | 걸린 화면 | 생긴 날 | 상태 |
| --- | --- | --- | --- | --- | --- | --- |
| [DS-0070](DS-0070.md) | 소모품 Trolley 장착 정보가 있으면 T-IOS Protocol · Policy Setting 저장(적용)을 막고 새 얼럿을 보여 줌 — 적용 조건이 두 가지로 적혀 있음 | 내부 | POL-TST-001, POL-TST-006, POL-MAT-007 | TI-STN-01, TI-STN-03-01, TI-STN-03-02 | 2026-12-24 | 논의 중 |
| [DS-0080](DS-0080.md) | 소모품 구성이 있는 검체 Trolley를 고칠 때 — 수정 불가 · 리셋 Confirm(12-15 회의)과 다시 계산(12-17 개선안) 중 무엇으로 할지 | 내부 | POL-MAT-007, POL-MAT-006 | LI-TSS-PSI-SAM-01-01, LI-TSS-PSI-SAM-03-02, LI-TSS-DXI-01, LI-TSS-PSI-LCR-01-01 | 2026-12-24 | 논의 중 |

## 4. 결정 · 작업 중

| ID | 제목 | 누가 정하나 | 걸린 정책 | 걸린 화면 | 생긴 날 | 상태 |
| --- | --- | --- | --- | --- | --- | --- |
| [DS-0069](DS-0069.md) | T-IOS Protocol · Policy · LIS · Tube · Assay Setting은 장비 통합 상태가 Not Initialized 또는 Ready일 때만 바꿀 수 있고, 그 밖에는 UI 입력 컨트롤을 비활성화함 | 내부 | POL-TST-001, POL-TST-006, POL-TST-009, POL-SYS-001 | TI-STN-01, TI-STN-03-01, TI-STN-03-02, TI-SVS-01, TI-STN-04-01-T | 2026-12-24 | 결정 |

## 5. 보류

| ID | 제목 | 누가 정하나 | 걸린 정책 | 걸린 화면 | 생긴 날 | 상태 |
| --- | --- | --- | --- | --- | --- | --- |
| [DS-0079](DS-0079.md) | 적재 단계 화면을 Sample 적재처럼 적재 현황 중심으로 개편 (가이드는 팝업, 메인은 현황) — 다음 버전에 소모품 · DX 함께 | 고객 | POL-MAT-007, POL-LOD-002 | LI-TSS-PSI-LCR-01-03, LI-TSS-DXI | 2026-12-24 | 보류 |

## 6. 후속 확인 필요

| ID | 제목 | 누가 정하나 | 걸린 정책 | 걸린 화면 | 생긴 날 | 상태 |
| --- | --- | --- | --- | --- | --- | --- |
| [DS-0033](DS-0033.md) | Today’s Orders의 Orders는 검체 수로 셈 | 내부 | POL-SMP-009 | TI-DAS, LI-DAS, TI-ADS | 2026-12-01 | 종료 |
| [DS-0040](DS-0040.md) | MS_Alert_001을 첫 스캔 · 완료 화면에도 둘지, 위치 스캔 전 항목 교체 때 Toast | 내부 | POL-MAT-005 | LI-TSS-PSI-SAM-01-01, LI-TSS-PSI-SAM-01-04, LI-TSS-PSI-SAM-02-01, LI-TSS-PSI-SAM-02-02, LI-TSS-PSI-SAM-02-03, LI-TSS-PSI-SAM-03-01, LI-TSS-PSI-SAM-03-02, LI-TSS-PSI-SAM-03-03 | 2026-12-03 | 종료 |
| [DS-0047](DS-0047.md) | STAT Sample을 「LIS에서 STAT 값으로 받은 Sample」로 고치고, STAT Storage에는 일반 Sample도 넣을 수 있게 정의를 바꿈 | 내부 | POL-SMP-008, POL-LOD-003, POL-SMP-004 | TI-INF-03-02, LI-TSS-DXI-01, TI-TMG-01, LI-TMG-01, TI-TMG-02, LI-TMG-02, LI-RUN-01, LI-QUK | 2026-12-08 | 종료 |
| [DS-0052](DS-0052.md) | 계정 만들기에서 고를 수 있는 User Type — Service · Admin 모두 Admin · User (Service 계정은 1개, 새로 만들지 않음. 2026-12-13 다시 결정) | 내부 | POL-ACC-002 | TI-STN-05-01-P | 2026-12-13 | 종료 |
| [DS-0054](DS-0054.md) | Service 계정의 User Type은 바꿀 수 없음 (2026-12-13 「마지막」 뺌) | 내부 | POL-ACC-002 | TI-STN-05-03-P | 2026-12-13 | 종료 |

## 종료 (따로 요청할 때만 보여 줌)

| ID | 제목 | 누가 정하나 | 걸린 정책 | 걸린 화면 | 생긴 날 | 상태 |
| --- | --- | --- | --- | --- | --- | --- |
| [DS-0066](DS-0066.md) | Extraction Protocol Setting (View) Plate 7 이름이 EB인지 — Plate 7도 N/A로 결정 (M9600 Plate 배치) | 내부 | POL-TST-007 | TI-STN-03-02-02-V | 2026-12-14 | 종료 |
| [DS-0065](DS-0065.md) | M9600 쓰지 않는 Plate 5 · 7 이름을 Not Used에서 N/A로 표시함 | 내부 | POL-TST-007 | TI-STN-03-02-02-V, TI-STN-03-02-02-M, LI-STN-03-02-02, TI-SPT-01-03, LI-SPT-01-03 | 2026-12-14 | 종료 |
| [DS-0064](DS-0064.md) | POL-SMP-002 cids에 Test TAT 화면(TI-STA-03-01 · TI-STA-03-02)을 더함 | 내부 | POL-SMP-002, POL-STA-004 | TI-STA-03-01, TI-STA-03-02 | 2026-12-11 | 종료 |
| [DS-0063](DS-0063.md) | POL-STA-003 Test Analytics Legend 구분을 지표마다 나눔 (Test Cost는 Product만, Test TAT는 Legend 없음) | 내부 | POL-STA-003 | TI-STA-01-01, TI-STA-01-02, TI-STA-02-01, TI-STA-02-02, TI-STA-03-01, TI-STA-03-02, TI-STA-04-01, TI-STA-04-02 | 2026-12-11 | 종료 |
| [DS-0062](DS-0062.md) | POL-STA-006 규칙 3이 가리키는 POL-STA-001 규칙 번호를 2에서 3으로 고침 | 내부 | POL-STA-006, POL-STA-001 | TI-STA-06-01, TI-STA-06-02 | 2026-12-10 | 종료 |
| [DS-0061](DS-0061.md) | Usage & Cost Trend 산출 기준(한 줄 단위)에 Unit을 넣어 POL-INV-006 Usage History 기준과 맞춤 | 내부 | POL-STA-006, POL-INV-006 | TI-STA-07-01, TI-STA-07-02 | 2026-12-10 | 종료 |
| [DS-0060](DS-0060.md) | SMTP Setting에서 Use SMTP Feature를 Enable에서 Disable로 바꾼 것도 변경으로 보고 [Save]로 저장함 | 내부 | POL-SYS-003 | TI-STN-06 | 2026-12-09 | 종료 |
| [DS-0059](DS-0059.md) | 통계 화면 [Export] 저장 방식을 POL-COM-006 규칙 3(T-IOS 웹 브라우저 다운로드)에 맞춰 POL-STA-003 규칙 7을 고침 | 내부 | POL-STA-003, POL-COM-006 | TI-STA-01-01, TI-STA-01-02, TI-STA-02-01 외 13개 | 2026-12-09 | 종료 |
| [DS-0058](DS-0058.md) | Instrument All Tab Module 목록에서 Run-time(h) 열을 없애 POL-EQP-005 cids에서 All Tab을 뺌 | 내부 | POL-EQP-005 | TI-INS-02-T, LI-INS-02-T | 2026-12-09 | 종료 |
| [DS-0057](DS-0057.md) | Test Forecasting Forecast Range 처음 값을 1 Week 선택으로 바꿈 | 내부 | POL-STA-005 | TI-STA-05 | 2026-12-09 | 종료 |
| [DS-0056](DS-0056.md) | POL-STA-003 cids에 Test Forecasting 화면을 더함 | 내부 | POL-STA-003 | TI-STA-05 | 2026-12-09 | 종료 |
| [DS-0055](DS-0055.md) | Test Forecasting 화면 ID를 TI-STA-05에서 TI-STA-09로 바꿈 | 내부 | POL-STA-001, POL-STA-005 | TI-STA-05 | 2026-12-09 | 종료 |
| [DS-0053](DS-0053.md) | [Generate] 난수 비밀번호는 영문 대문자 · 소문자 · 숫자만으로 만듦 (특수문자 넣지 않음) | 내부 | POL-ACC-006 | TI-STN-05-01-P, TI-STN-05-03-P | 2026-12-08 | 종료 |
| [DS-0051](DS-0051.md) | PCR Plate Details 화면을 검사 시각 · Product 단위 정책의 걸린 화면(cids)에 더함 | 내부 | POL-SMP-002, POL-SMP-005 | TI-SPT-03-01, LI-SPT-03-01 | 2026-12-08 | 종료 |
| [DS-0050](DS-0050.md) | Tube Setting 입력 값 조건(필수 항목 · 코드 중복 · 치수 범위)을 정책서에 정함 | 내부 | POL-TST-009 | TI-SVS-01, TI-SVS-01-P, LI-SVS-01, LI-SVS-01-P | 2026-12-08 | 종료 |
| [DS-0049](DS-0049.md) | 정책서의 Run Report 메뉴 이름을 IA대로 「Run Report (Information > Run Report)」로 맞추고, Run Report 화면을 걸린 정책 cids에 더함 | 내부 | POL-COM-006, POL-SMP-004, POL-EVT-001 | TI-INF-03-01, TI-INF-03-02 | 2026-12-08 | 종료 |
| [DS-0048](DS-0048.md) | Run Report Detail의 Module / Unit Current Run Run-time은 시간 · 분(h · m)으로 보여 줌 (POL-EQP-005 규칙 4 예외) | 내부 | POL-EQP-005 | TI-INF-03-02 | 2026-12-08 | 종료 |
| [DS-0046](DS-0046.md) | T-IOS Language는 Profile > General에서 고르고 로그인한 계정의 T-IOS에만 적용함 (POL-COM-004) | 내부 | POL-COM-004 | TI-CPW-01-P, TI-STN-02 | 2026-12-07 | 종료 |
| [DS-0045](DS-0045.md) | Samples Details · Protocol Info 화면을 Sample 상태 · Protocol 정책의 걸린 화면(cids)에 더함 | 내부 | POL-SMP-001, POL-TST-006, POL-TST-007, POL-SMP-007 | TI-SPT-01-01, LI-SPT-01-01, TI-SPT-01-02, LI-SPT-01-02, TI-SPT-01-03, LI-SPT-01-03 | 2026-12-07 | 종료 |
| [DS-0044](DS-0044.md) | Dx Storage를 변경 없이 닫으면 저장 · Toast 없이 돌아갈지 | 내부 | POL-LOD-002 | LI-TSS-DXI-01, LI-TSS-DXI-02, LI-TSS-DXI-03, LI-TSS-DXI-04, LI-TSS-DXI-05, LI-TSS-DXI-06 | 2026-12-04 | 종료 |
| [DS-0043](DS-0043.md) | MB Tube Storage · Tip/PCR Plate Storage에 [Remove](모두 제거)를 둘지 | 내부 | POL-MAT-004, POL-LOD-002 | LI-TSS-DXI-03, LI-TSS-DXI-05 | 2026-12-04 | 종료 |
| [DS-0042](DS-0042.md) | 96-DWP Details 화면을 검사 시각 · Sample 단위 정책의 걸린 화면(cids)에 더함 | 내부 | POL-SMP-002, POL-SMP-005 | TI-SPT-02-01, LI-SPT-02-01 | 2026-12-03 | 종료 |
| [DS-0041](DS-0041.md) | Select Trolley 목록에 나오는 Sample Trolley 조건 (Run Start 전 / 마지막 socket이 회수 trolley 반환 전) | 내부 | POL-MAT-007, POL-MAT-008 | LI-TSS-PSI-01 | 2026-12-03 | 종료 |
| [DS-0032](DS-0032.md) | Event를 한 건만 보여 주는 영역은 Error Level의 최신 Event를 우선함 | 내부 | POL-EVT-001 | TI-DAS, LI-DAS, TI-INS-01-T, LI-INS-01-T | 2026-12-01 | 종료 |
| [DS-0031](DS-0031.md) | 도킹된 Sample이 없으면 Run Preparation에 들어가지 못함 (LI-RUN-P 조건 추가) | 내부 | POL-SMP-007 | LI-RUN-01, LI-RUN-P | 2026-12-01 | 종료 |
| [DS-0030](DS-0030.md) | Run 진입은 LNB > Run만 있음 (Dashboard · Run Status에 [Run] 없음), POL-EQP-003을 바로잡음 | 내부 | POL-EQP-003 | LI-RUN-01, LI-RUN-P | 2026-12-01 | 종료 |
| [DS-0029](DS-0029.md) | 사용 중(Applied)인 Protocol을 지울 수 있는지 | 내부 | POL-TST-006 | TI-STN-03-01-01, TI-STN-03-02-01 | 2026-12-01 | 종료 |
| [DS-0028](DS-0028.md) | Pre-Treatment Protocol 검체별 Process 최대 개수 | 고객 | POL-TST-006 | TI-STN-03-01-02-01-M, TI-STN-03-01-02-01-V, LI-STN-03-01-02-01 | 2026-12-01 | 종료 |
| [DS-0027](DS-0027.md) | Pre-Treatment Protocol 최대 개수 | 고객 | POL-TST-006 | TI-STN-03-01, TI-STN-03-01-01, LI-STN-03-01 | 2026-12-01 | 종료 |
| [DS-0026](DS-0026.md) | 장비 통합 상태가 Paused일 때도 [Stop]을 활성화함 | 내부 | POL-EQP-003 | LI-DAS | 2026-11-30 | 종료 |
| [DS-0025](DS-0025.md) | Dashboard의 Inventory Status · Waste Bin/Bottle Status 영역을 재고 · 폐기함 정책 cids에 더함 | 내부 | POL-INV-003, POL-INV-005 | TI-DAS, LI-DAS | 2026-11-30 | 종료 |
| [DS-0024](DS-0024.md) | POL-TST-001 규칙 8의 Check Test Protocol 단계 위치(Step 4)와 설정 메뉴 이름(General Setting)을 바로잡음 | 내부 | POL-TST-001, POL-SMP-007 | LI-RUN-02-01 | 2026-11-30 | 종료 |
| [DS-0023](DS-0023.md) | Run 시작 전 확인(LI-RUN-P)에 Consumable Trolley 미감지 조건을 둘지 | 내부 | POL-SMP-007 | LI-RUN-P, LI-QUK | 2026-11-30 | 종료 |
| [DS-0022](DS-0022.md) | 5단계 완료 때 카탈로그에 더한 Alert · Confirm 줄을 작업 페이지와 상관없이 Alert / Confirm 페이지에 반영함 | 내부 (최고관리자) | - | - | 2026-11-30 | 종료 |
| [DS-0021](DS-0021.md) | System Setting General 설정은 CURECA Status가 Ready 또는 Not Initialized일 때만 저장함 (Alert_049) | 내부 | POL-SYS-004, POL-ACC-008, POL-COM-004 | LI-STN-02, TI-STN-02 | 2026-11-30 | 종료 |
| [DS-0020](DS-0020.md) | L-IOS Language는 그 PC의 L-IOS 프로그램에만 적용하고, 저장 뒤 다시 시작해야 적용함 (Confirm_032) | 내부 | POL-COM-004 | LI-STN-02 | 2026-11-30 | 종료 |
| [DS-0019](DS-0019.md) | T-IOS의 Log [Export]는 저장 경로를 고르지 않고 웹 브라우저 다운로드로 바로 내려받음 | 내부 | POL-SYS-004, POL-COM-006 | TI-STN-02, TI-EVT-P, TI-TMG-01, TI-SPT-01, TI-SPT-02, TI-SPT-03, TI-IVT-06-T, TI-STA-01-01, TI-STA-01-02, TI-STA-02-01, TI-STA-02-02, TI-STA-03-01, TI-STA-03-02, TI-STA-04-01, TI-STA-04-02, TI-STA-05-01, TI-STA-05-02, TI-STA-06-01, TI-STA-06-02, TI-STA-07-01, TI-STA-07-02, TI-STA-08-01, TI-STA-08-02, TI-INF-03-01 | 2026-11-30 | 종료 |
| [DS-0018](DS-0018.md) | Door가 여러 개인 Module의 도어 열림 상태 표시 규칙에 Sample Storage를 넣고 Door 구성을 Module-Unit 표에 맞춤 | 내부 | POL-EQP-001, POL-EQP-008 | TI-INS-02-T, LI-INS-02-T | 2026-11-30 | 종료 |
| [DS-0017](DS-0017.md) | Door는 Door Control의 [Lock]으로 잠그고, 닫아도 자동으로 잠기지 않음 (5초 자동 잠금 없앰) | 내부 | POL-EQP-008, POL-EQP-004 | LI-INS-01-P, LI-INS-02-T, LI-INS-01-T, LI-TSS-WBM-P | 2026-11-30 | 종료 |
| [DS-0016](DS-0016.md) | MS Cap 채우기 완료 버튼명을 [Confirm refill]에서 [Confirm]으로 줄임 | 고객 | - | LI-TSS-DXI-08, LI-TSS-DXI-09 | 2026-11-27 | 종료 |
| [DS-0015](DS-0015.md) | PCR Reagent Lot 구성 때 IC Tube만이 아니라 박스 안의 모든 Tube를 Lot으로 묶음 | 고객 | POL-MAT-009, POL-MAT-008, POL-INV-007 | LI-TSS-LTG, LI-TSS-LTG-02-01, LI-TSS-LTG-02-02 | 2026-11-27 | 종료 |
| [DS-0014](DS-0014.md) | Inventory Reagent의 Spare Cap 항목을 Tub 바로 아래에 두고, Cap을 채워야 Run을 마칠 수 있을 때만 부족으로 보여 줌 | 고객 | POL-INV-003, POL-INV-002, POL-LOD-004 | TI-IVT-04-T, LI-IVT-04-T | 2026-11-27 | 종료 |
| [DS-0013](DS-0013.md) | POL-INV-002 cids에 Item details Popup(TI/LI-IVT-03-T-P, TI/LI-IVT-04-T-P)을 더함 | 내부 | POL-INV-002 | TI-IVT-03-T-P, LI-IVT-03-T-P, TI-IVT-04-T-P, LI-IVT-04-T-P | 2026-11-27 | 종료 |
| [DS-0012](DS-0012.md) | Alert 카탈로그 Confirm_029 · Confirm_030 발생 조건을 POL-TST-008 규칙 6(File details에서 바꾸고 [Save])에 맞춤 | 내부 (최고관리자) | POL-TST-008 | TI-STN-08, TI-STN-08-P | 2026-11-25 | 종료 |
| [DS-0011](DS-0011.md) | Empty Waste Bin은 Console Mode에서만 제공함 | 내부 | POL-INV-005, POL-LOD-005 | LI-IVT-05-T | 2026-11-25 | 종료 |
| [DS-0010](DS-0010.md) | Run 중 Door 잠금을 해제한 뒤 Door를 열지 않아도 Paused를 유지함 | 내부 | POL-EQP-008, POL-EQP-004 | LI-INS-01-P | 2026-11-25 | 종료 |
| [DS-0009](DS-0009.md) | Error인 Module은 Door를 열어도 Error를 유지하고, 오류 복구가 끝날 때까지 Error로 둠 | 내부 | POL-EQP-004, POL-EQP-002 | LI-INS-01-P, LI-INS-01-T, LI-INS-02-T, TI-INS-01-T, TI-INS-02-T, TI-DAS, LI-DAS | 2026-11-25 | 종료 |
| [DS-0008](DS-0008.md) | 디스크립션 · 규칙 문서에서 "팝업 · 알럿 · 컨펌 · 토스트" 대신 Popup · Alert · Confirm · Toast (용어집 표준어) | 내부 (서보경) | - | - | 2026-11-20 | 종료 |
| [DS-0007](DS-0007.md) | 헌법 개정 v1.16 (공통 자료는 정책서와 룰 문서, 기준 자료는 흐름 문서가 정한 때에 고침) | 내부 (서보경) | - | - | 2026-11-19 | 종료 |
| [DS-0006](DS-0006.md) | 헌법 개정 v1.15 (개정 이력은 git 기록으로, 4조의 "함께 고침"을 뺌) | 내부 (서보경) | - | - | 2026-11-19 | 종료 |
| [DS-0005](DS-0005.md) | 씨젠 상태 정보 261119 반영 (Sample Pre-treatment 폐기함 Unit, 상태 전환 조건, 폐기함 상태) | 내부 (서보경) | POL-EQP-002, POL-INV-005 | - | 2026-11-19 | 종료 |
| [DS-0004](DS-0004.md) | Module · Unit 이름 바꿈 (Consumable Storage, Sample Pre-treatment, Sample Processing, Sample Aliquoting) | 내부 (서보경) | POL-COM-003, POL-EQP-001, POL-EQP-004, POL-EQP-005, POL-EQP-008, POL-EQP-009, POL-EQP-010, POL-INV-001, POL-INV-005, POL-INV-007, POL-LOD-001 ~ 004, POL-SMP-008 | Module · Unit 이름이 나오는 화면 36개 (Dashboard · Event History · Instruments · Inventory · Material Setup · Run · Sample Tracking · Statistical Analysis · Test Management) | 2026-11-18 | 종료 |
| [DS-0003](DS-0003.md) | 장비 통합 상태의 영문 · 화면 라벨을 CURECA Status로 정하고, 상태값 분류 이름을 Hardware Status로 바꿈 | 내부 (서보경) | POL-EQP-001 | LI-STN-02 | 2026-11-12 | 종료 |
| [DS-0002](DS-0002.md) | L-IOS Client Mode별 용도 설명을 새 기능 표에 맞게 다시 쓰기 | 고객 | POL-COM-001, POL-MAT-001 | LI-TSS-LTG, LI-TSS-PSI, LI-TSS-PSI-SAM, LI-TSS-PSI-LCR | 2026-11-12 | 종료 |
| [DS-0001](DS-0001.md) | Service Mode를 L-IOS Client Mode로 바꾸고 기능 표를 새 표로 고침 | 내부 (서보경) | POL-ACC-001, POL-ACC-008, POL-COM-001, POL-EVT-002, POL-EVT-003, POL-INV-005, POL-LOD-005, POL-MAT-001, POL-SYS-004, POL-TST-008, POL-TST-009 | Material Setup 30개, LI-STN-02 (이름 바꾸기는 화면 MD 187개를 함께 고침) | 2026-11-12 | 종료 |
