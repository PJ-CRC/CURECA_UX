---
status: 진행 중            # 진행 중 | 끝남 | 멈춤
requester: 정다예
menu: Quick Start (QUK)
cids: [LI-QUK]
policies: [POL-SMP-007]
cid_system:
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4347-57288 (UX AI TEST 「Quick Start_tobe(작업중)」 페이지)
test: false
basis_start: 2026-11-30 19:40 · history 2076a8540
basis: 2026-12-01 11:00 · history 5b3f55d9b
basis_versions:
  rules: CURECA 작업규칙 @2026-12-01 10:53
  policy: CURECA 정책서 @2026-11-30 19:08
  glossary: 기준데이터 @2026-11-30 19:08
  screens: 화면 정의서 @2026-11-26 03:39
  common_ux: Common UX (common-ux/comm-index.md) @2026-11-30 19:21
started: 2026-11-30
---
# 작업 기록: Quick Start 화면을 Quick Start_asis 기준으로 Quick Start_tobe 페이지에 다시 그림

## 단계

| 단계 | 끝낸 날 | 마침 점검 | 남긴 것 |
| --- | --- | --- | --- |
| 1. 시작 · 요건 정의 | 2026-11-30 | 요청자 확인 (2026-11-30) | 겹치는 다른 작업: 없음 (진행 중인 20261130-정다예-run은 menu Run · cids LI-RUN-*로 겹치지 않음. LI-RUN-P를 이 화면이 부름) |
| 2. 근거 · 분석 | 2026-11-30 | 요청자 확인 (2026-11-30) | 정책 수정 범위 없음, DS-0023 정책서 반영(요청자 요청), Q1 · C1 ~ C14 |
| 3. 화면 설계 | 2026-11-30 | 기계 검사 통과 (2026-11-30) | LI-QUK 화면 MD · Figma 섹션 4367:6 (기획 프레임 · 케이스 프레임), 질문 대기 Q2 · Q3 · 변경 확인 C15 ~ C20 더함, 카탈로그 Confirm_001 · 002 조건 고침 |
| 4. 수정 · 확인 | 2026-12-01 | 통과 (2026-12-01) | UX 확정 (2026-12-01) · 내부 검토 반영 (요청자 정다예 확정, R003 답 2026-12-01), 기계 검사 통과 (2026-12-01, C22 고친 뒤 한 번 더), 업데이트 메모 「재설계 후 변경 내역」 (fill J215), UI 확정 해당 없음 (요건 1 UI 작업 줄 대상 아님, 요청자 확인 17) |
| 5. 완료 | | | |

이어서 작업할 곳: 5단계 · 최종 확인 보고함 · 절차 2 순서 1 IA(해당 없음) · 2 반영 대기(R01 ~ R08 · R10 ~ R14 반영 완료) · 3 User Type(해당 없음) · 4 정책(해당 없음) · 5 언어셋 · 7 화면 변경 이력 넣음, 순서 8 Alert / Confirm 페이지는 넣지 않고 둠(요청자 확인 19), 순서 9 요청자 확인 19 · 20 답 기다림 (다시 읽을 곳: 5단계 flow/5-done.md 절차 2 순서 8 · 9 · 절차 3 · "마침 점검" / 작업 기록 "요청자 확인" · "이 작업의 논의 대상" · "이 작업이 남긴 것")

## 요청

- 요청 글: "quick start 옮겨줘 / 이전 작업물: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-95160" (링크 = 같은 파일 「Quick Start_asis」 페이지)
- 출처: Claude 앱 대화에서 받은 요청을 Workbench 요청 R003으로 등록 (정다예, 2026-11-30 19:38). 요청 페이지 「Quick Start_tobe(작업중)」
- 공유 파일 없음

## 요건 목록

### 요건 1. Quick Start 화면을 「Quick Start_asis」 기준으로 「Quick Start_tobe(작업중)」 페이지에 다시 그림
- 요청 상태: 최초
- 경로 분기 기준 (근거) · 읽는 강도: 8 옮겨 다시 그림 (케이스 3) (요청 글 "옮겨줘", 바꾸는 요건 없음) · 케이스 3 (다시 그리기)
- 지나가는 단계: 1 → 2 → 3 → 4 → 5
- UI 작업: 대상 아님 (확정 2026-12-01, 정다예, 4단계 UX 확정 때 요청자 확인 17)

| 대상 화면 | 케이스 | 작업 대상 | 근거 |
| --- | --- | --- | --- |
| Quick Start (LI-QUK) | 3 | O | 요청 글 "quick start" (asis 페이지의 기획 프레임 하나) |

- 짝 화면 없음: L-IOS 단독 (IA에 TI 짝 없음, asis 화면 MD `tl_relation: 단독`)
- 케이스: `screens/tobe/`에 LI-QUK 화면 MD가 없어 케이스 3. 빈 틀(`templates/screen.md`)로 `screens/tobe/quick-start/LI-QUK.md`를 만듦 (2026-11-30)

작업이 지나가는 단계: 1 → 2 → 3 → 4 → 5

### 찾았지만 대상 아님

| 찾은 화면 (CID) | 찾은 법 (말 · 번호 · CID) | 대상이 아닌 이유 |
| --- | --- | --- |
| Run Preparation Popup (LI-RUN-P, tobe) | 호출 관계 (LI-QUK #0 "Run 실행 조건이 불만족 시 LI-RUN-P 팝업 노출") | 이 화면이 부르기만 하고, 이번 작업은 다시 그리기라 부르는 동작이 바뀌지 않음. LI-RUN-P는 진행 중인 작업 20261130-정다예-run의 대상 |
| Test Status (LI-TMG-02 asis) | 같은 글자 "Quick Start" (Start Date/Time 설명 "Run 또는 Quick Start를 통해 Run Start를 요청한 시점") | 이름만 나옴. 이번 작업으로 바뀌지 않음 |

### 영향 화면

없음 — 호출 관계 · 같은 글자로 찾았으나 다른 메뉴에서 맞춰 고칠 화면이 없음 (LNB의 Quick Start 메뉴는 LNB 글자일 뿐 바뀌지 않음)

## 읽은 화면

| 화면 (CID) | 읽은 것 (화면 MD / 기획 프레임 / 케이스 프레임 / 호출 화면) | Figma 링크 |
| --- | --- | --- |
| Quick Start (LI-QUK) | asis 화면 MD (케이스 절: Case 1 소모품 / 시약 데이터 로딩 중 `LI-QUK/Case`), 호출 Confirm_001 · Confirm_002 · LI-RUN-P (이름 · 여는 곳만) | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-95245 |

- asis 화면 MD에 "asis 추출 빠짐"(링크만 있고 내용이 없는 케이스 · 섹션) 없음
- Module · Unit 이름 대조 (`glossary/modules.csv` · `module-units.csv`): 화면 · 디스크립션에 Module · Unit 이름이 없음 (#3 · #4 "모듈 하위의 Unit 기준", #6 "모듈별 하위 폐기함"만). 폐기함 표기는 반영 대기 LI-QUK-R08

## 뒤 단계용 확인 항목(claude)

| # | 무엇 (절차 4번 순서 3 "뒤 단계로 넘김"의 1 ~ 5) | 관련된 곳 (CID · 디스크립션 번호) | 넘기는 곳 (2단계 / 3단계) | 이어진 번호 (Q · C · 논의 대상 ID / 근거로 풀림) |
| --- | --- | --- | --- | --- |
| 1 | 1. 기능 정의가 안 된 요소: 값을 누를 수 있는지(재고 · 폐기함 수를 눌러 상세로 가는지), 표 안 숫자가 0일 때 모습이 없음 | LI-QUK #3 · #4 · #6 | 3단계 | Q2 |
| 2 | 1. 기능 정의가 안 된 요소: 팝업 닫기 [X]가 화면에 없음. Confirm_001 카탈로그 조건은 "Quick Start 진행 중 [X] 선택 시" (반영 대기 LI-QUK-R10과 같은 곳) | LI-QUK #7 | 2단계 | 근거로 풀림 (POL-SMP-007 규칙 6 · 7: [Cancel] → Confirm_001, [X]는 3단계 Common UX Popup대로) · C11 |
| 3 | 4. 요청과 기존 화면이 맞지 않는 곳: #8 [Quick Start] → Confirm_002. 카탈로그 Confirm_002 조건은 "[Run Start] 선택 시"만 | LI-QUK #8 | 2단계 | 근거로 풀림 (POL-SMP-007 규칙 6) · C12 |
| 4 | 1. 기능 정의가 안 된 요소: Case 1 로딩 중 소모품 · 시약 · Protocol · 폐기함 칸에 무엇을 보여 주는지 (케이스 화면 글자에는 Sample 수 `-`만 있음) | LI-QUK Case 1 | 3단계 | 근거로 풀림 (COMM-5-k Spinner, 기존 원본 케이스) · C17 |
| 5 | 3. 이번에 넣기로 한 `대기 (확인 필요)` 항목: LI-QUK-R06 STAT Storage Sample을 Total Sample · STAT Sample에 셈하는 법 (PD-0003) | LI-QUK #2 | 2단계 | 근거로 풀림 (POL-SMP-007 정의 · POL-SMP-008 규칙 3) · C3 |
| 6 | 3. 이번에 넣기로 한 `대기 (확인 필요)` 항목: LI-QUK-R10 [Cancel] → Confirm_001, 카탈로그 조건은 [X] (#2와 같은 곳) | LI-QUK #7 | 2단계 | 근거로 풀림 (POL-SMP-007 규칙 6 · 7) · C11 |

## 대상 화면의 반영 대기 항목

| 묶음 (근거) | 화면 (CID) | 항목 ID | 변경 전 | 변경 후 | 반영 / 이번엔 안 함 / 제외 (바꾸지 않음) |
| --- | --- | --- | --- | --- | --- |
| 1 용어 · 표기 (`glossary/terms.csv`, 오타) | Quick Start (LI-QUK) | LI-QUK-R02 | 4 "nsufficient" | Insufficient | 반영 (2026-11-30 정다예 답) |
| 1 용어 · 표기 (`glossary/terms.csv`, 오타) | Quick Start (LI-QUK) | LI-QUK-R05 | 4-1 "유효기한", 버전 메모 "유효기간" | Expiration Date | 반영 (2026-11-30 정다예 답) |
| 1 용어 · 표기 (`glossary/terms.csv`, 오타) | Quick Start (LI-QUK) | LI-QUK-R08 | 6 "장비 내 waste bin/bottle", "폐기함", 화면 "Check waste bin/bottle" | Waste Bin/Bottle | 반영 (2026-11-30 정다예 답) |
| 2 재고 상태 (`glossary/status-values.csv 재고 상태`, POL-INV-003) | Quick Start (LI-QUK) | LI-QUK-R04 | 4 Reagent에 재고 상태(Insufficient / Low / Sufficient)를 씀 | 디스크립션에 넣음: Reagent도 Consumable과 같은 재고 상태(Sufficient, Low, Insufficient)를 씀 | 반영 (2026-11-30 정다예 답) |
| 2 재고 상태 (`glossary/status-values.csv 재고 상태`, POL-INV-003) | Quick Start (LI-QUK) | LI-QUK-R03 | 3 Insufficient "재고가 0인", Low "재고가 부족한" | TI-IVT-03-T 반영 대기 목록 1과 같이 (정의는 상태값 표, 화면 문구는 예시) — 바뀔 글 안: 묻기 | 반영 — 안 1: 3 Insufficient "재고가 0인(Insufficient: 그 품목을 쓰는 단계에서 Error로 가동 중단) 소모품 항목 수", Low "필요 수량보다 1개 이상 적으나 가동은 가능한(Low) 소모품 항목 수" (4도 같게) (2026-11-30 정다예 답) |
| 3 정책 (POL-SMP-007 규칙 8) | Quick Start (LI-QUK) | LI-QUK-R07 | 5 Protocol은 Applied 값만 보여 줌. Allow Protocol Changes Before Test가 ON이어도 Quick Start에서는 바꿀 수 없는지 설명 없음 | 디스크립션에 넣음: Quick Start는 Protocol Setting의 Applied Protocol로만 Run함. Allow Protocol Changes Before Test가 On이어도 여기서는 Protocol을 고를 수 없음 | 반영 (2026-11-30 정다예 답) |
| 4 디스크립션 정리 (점검 발견) | Quick Start (LI-QUK) | LI-QUK-R01 | 0 표출 항목에 Check test protocol(5), Check waste bin/bottle(6)이 빠짐. "시약 유효기한 상태"는 4-1 문구만 남음 | 표출 항목을 1~6과 맞춤 — 바뀔 글 안: 묻기 | 반영 — 검사 대상 검체 수(2) · 소모품 재고 상태(3) · 시약 재고 상태(4) · 만료 시약 안내 문구(4-1) · 적용 Protocol(5) · Waste Bin/Bottle 상태(6) (2026-11-30 정다예 답) |
| 4 디스크립션 정리 (점검 발견) | Quick Start (LI-QUK) | LI-QUK-R09 | 화면 "SG protocol" | LI-RUN-02-01 반영 대기 목록 6과 같이 통일 — LI-RUN-02-01-R06 값은 `SG protocol`(2026-11-30 정다예 답). 이 화면은 이미 `SG protocol` | 제외 (2026-11-30, 바꾸지 않음: 이미 `SG protocol`) (2026-11-30 정다예 답) |
| 5 무엇으로 바꿀지 아직 정해지지 않은 항목 | Quick Start (LI-QUK) | LI-QUK-R06 | 2 "(트롤리에 도킹된)" | STAT Storage Sample을 Total Sample·STAT Sample에 어떻게 셈할지 팀 논의 후 정함 (PD-0003, 상태 대기) | 반영 (2단계로 넘김) (2026-11-30 정다예 답) |
| 5 무엇으로 바꿀지 아직 정해지지 않은 항목 | Quick Start (LI-QUK) | LI-QUK-R10 | 7 [Cancel] → Confirm_001. 카탈로그 Confirm_001 조건은 "Quick Start 진행 중 [X] 선택 시" | 조건을 [Cancel]로 맞추거나 [X]를 화면에 둠 | 반영 (2단계로 넘김) (2026-11-30 정다예 답) |
| 6 1단계 질문에서 빠진 항목 (2026-11-30 추가, 요청자 확인 8 ~ 11) | Quick Start (LI-QUK) | LI-QUK-R11 | 8 [Quick Start] → Confirm_002. 카탈로그 조건은 "[Run Start] 선택 시" | 조건에 Quick Start 추가 | 반영 (2026-11-30 정다예 답) |
| 6 1단계 질문에서 빠진 항목 (2026-11-30 추가, 요청자 확인 8 ~ 11) | Quick Start (LI-QUK) | LI-QUK-R12 | 0 "Run 실행 조건" 내용이 없음 (LI-RUN-P 항목을 가리키는 것으로 보임) | LI-RUN-P 항목으로 적고, POL-EQP-003 규칙 6(장비 통합 상태)과 함께 적음 — 바뀔 글 안: 묻기 | 반영 — 안 1: [Quick Start]는 장비 통합 상태가 Ready, Running, Partial Running일 때만 누를 수 있음(POL-EQP-003 규칙 6). 누른 때 Sample 정보 로드 · Consumable Trolley 감지 · Trolley 1층 Tray · 네트워크 연결 · Module Door 닫힘이 모두 만족되면 이 Popup을, 하나라도 아니면 [LI-RUN-P] Run Notification을 띄움 (2026-11-30 정다예 답) |
| 6 1단계 질문에서 빠진 항목 (2026-11-30 추가, 요청자 확인 8 ~ 11) | Quick Start (LI-QUK) | LI-QUK-R13 | 경로 "LNB > Quick Start / Test Status > Quick Start" | IA 경로 Quick Start. Test Status 화면(TI-TMG-02/LI-TMG-02)에 Quick Start 진입이 있는지 확인 (대기 (확인 필요)) — 바뀔 값 안: 묻기 | 반영 — LNB > Quick Start ("Test Status > Quick Start" 지움) (2026-11-30 정다예 답) |
| 6 1단계 질문에서 빠진 항목 (2026-11-30 추가, 요청자 확인 8 ~ 11) | Quick Start (LI-QUK) | LI-QUK-R14 | 4-1 만료 Reagent 안내 "Expired reagents are discarded or returned unused, depending on the instrument." | LI-RUN-03 반영 대기 목록 13과 같이 문구 유지. 만료 Reagent가 있어도 [Quick Start]를 할 수 있음 | 반영 (2026-11-30 정다예 답) |

## 근거

### 읽은 자료 목록

| 요건 | 종류 | 자료 (ID · 파일) | 연결 근거 (왜 이 요건과 관련 있나) | 설계에 씀 (O / -) | 쓰는 화면 · 요소 | 설계에 쓸 규칙 (번호 · 문장, `-`면 쓰지 않는 이유) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 정책 | POL-EQP-003 | ① `cids` LI-QUK | O | LI-QUK #0 노출 조건 | 규칙 6: 장비 통합 상태가 Ready, Running, Partial Running일 때만 [Run]과 [Quick Start]는 활성화됨. 정의: [Quick Start]는 Run Preparation 단계 대신 요약 Popup 하나만 확인하고 검사 실행 |
| 1 | 정책 | POL-SMP-007 | ① `cids` LI-QUK | O | LI-QUK #0 · #2 · #3 · #4 · #4-1 · #5 · #6 · #7 · #8 | 정의: Run 대상 Sample은 검사 접수된 Sample 중 Trolley 또는 STAT Storage로 도킹된 Sample. 규칙 2: [Run]이나 [Quick Start]를 누를 때 Sample 정보 로드 실패 · Consumable Trolley 1층 Tray 없음 · 네트워크(Instrument, T-IOS, D.A PC) 오프라인 · Module Door(Storage, Waste Bin 문 제외) Open 중 하나라도 있으면 LI-RUN-P. 규칙 3: 만료 Reagent가 있어도 Run Start 가능(Dx 폐기, Prep 반환). 규칙 4: 재고 상태(Insufficient, Low) · Waste Bin/Bottle 상태(Full, Almost Full)와 관계없이 Run Start 가능, 부족 · 가득 찬 항목은 그 단계에서 Error. 규칙 6: [Run Start]와 [Quick Start] 실행은 Confirm_002, Run 준비 중 [Cancel] · 메뉴 이동은 Confirm_001. 규칙 7: Quick Start는 규칙 2 조건을 모두 통과할 때 요약 Popup 하나로 Run 준비를 대신함. 규칙 8: Quick Start는 Applied Protocol로만 Run, Allow Protocol Changes Before Test가 On이어도 Protocol을 고를 수 없음 |
| 1 | 정책 | POL-SMP-005 | ① `cids` LI-QUK | O | LI-QUK #2 | 규칙 1: Sample 단위로 보여 주는 화면: Run 준비 단계(Check Run Samples), Quick Start, 96-DWP |
| 1 | 정책 | POL-SMP-008 | ④ (Run 작업에서 Total · STAT Sample 근거, POL-SMP-007 정의의 STAT Storage) | O | LI-QUK #2 | 정의: STAT Sample은 STAT Storage로 넣는 응급 Sample. 규칙 3: Run 준비 화면은 Total Sample과 함께 STAT Sample 수를 따로 보여 줌 |
| 1 | 정책 | POL-INV-002 | ① `cids` LI-QUK | - | | (Remaining Qty · Capacity · 수량 표기 규칙. LI-QUK는 상태별 항목 수만 보여 주고 수량 · Capacity를 보여 주지 않음) |
| 1 | 정책 | POL-INV-003 | ① `cids` LI-QUK | O | LI-QUK #3 · #4 | 정의: 재고 상태는 `glossary/status-values.csv` 기준, Consumable과 Reagent에 같은 값. Sufficient = 잔여 수량 ≥ 필요 수량, Low = 필요 수량보다 1개 이상 적음(예: 1000개 필요, 999개 이하) · 지금 Run은 계속할 수 있음, Insufficient = 잔여 수량 0 · 그 품목을 쓰는 단계에서 Error가 생겨 Run이 중단됨. 필요 수량은 진행 중인 Run 포함 |
| 1 | 정책 | POL-INV-004 | ③ 반영 대기 LI-QUK-R14 | O | LI-QUK #4-1 | 규칙 4: Instrument는 Reagent를 쓰기 직전에 Barcode로 Expiration Date를 확인함. 지났으면 Dx 시스템은 자동 폐기, Prep 시스템은 쓰지 않고 Trolley로 반환. 이 때문에 [Run Start]를 막지 않음 |
| 1 | 정책 | POL-INV-005 | ① `cids` LI-QUK | O | LI-QUK #6 | 정의: Available(적재율 70% 미만), Almost Full(70% 이상), Full(100%). 규칙 1 ~ 4: Available · Almost Full은 계산값으로, Full은 만재 센서로 정함. 센서가 감지하지 않으면 계산값이 100% 이상이어도 99% · Almost Full. 센서가 없는 Waste Bin/Bottle은 계산값 100%에 이르면 Full |
| 1 | 기준데이터 | `glossary/status-values.csv` 재고 상태 · 폐기함/폐액통 상태 | POL-INV-003 · 005 `data` | O | LI-QUK #3 · #4 · #6 | 재고 상태 Sufficient(충분) · Low(부족 임박) · Insufficient(부족, 예전 표기 Empty). Waste Bin/Bottle Status Available(여유) · Almost Full(만재 임박) · Full(가득 참, 만재 센서 작동 · 적재율 100%로 표시) |
| 1 | 기준데이터 | `policy/equipment-states.md` | POL-EQP-003 `data` | - | | (장비 통합 상태 이름은 POL-EQP-003 규칙 6 문장으로 충분) |
| 1 | Alert | Confirm_001 (`alert/alert-catalog.csv`) | 디스크립션 #7 | O | LI-QUK #7 [Cancel] | 조건 「Run Preparation 진행 중 [Cancel] 선택 시 / Run Preparation 페이지 이탈 시도 시 (LNB 메뉴 선택) / Quick Start 진행 중 [X] 선택 시」, 제목 `Stop Run Preparation?` |
| 1 | Alert | Confirm_002 (`alert/alert-catalog.csv`) | 디스크립션 #8 | O | LI-QUK #8 [Quick Start] | 조건 「Run 실행 조건이 만족한 상태에서 [Run Start] 선택 시」, 제목 `Run Start.`, OK → Confirm이 닫힌 후 Dashboard로 이동 |
| 1 | 권한 · 모드 | `policy/permission-matrix.csv` Quick Start 줄 | 0번 User Type 확인 | O | LI-QUK 0번 | Quick Start · All: Service O, Admin O, User O (2026-10-30 결정, 확정) |
| 1 | 권한 · 모드 | `policy/client-mode-matrix.csv` Quick Start 줄 | 0번 L-IOS Client Mode 확인 | O | LI-QUK 0번 | Quick Start · All: Main Mode O, Console Mode O, MS Mode X |
| 1 | 논의 대상 | DS-0023 (결정, work 20261130-정다예-run) | `cids`에 LI-QUK | O | LI-QUK #0 노출 조건 | 결정(2026-11-30 정다예): POL-SMP-007 규칙 2에 「Consumable Trolley가 도킹되지 않았거나, 도킹했는데 읽은 Consumable 데이터가 없음」을 더함. 2026-11-30 요청자 요청으로 POL-SMP-007 규칙 2에 반영함 |
| 1 | 논의 대상 | DS-0013 (종료) | POL-INV-002 `cids` 이야기에 LI-QUK가 나옴 | - | | (Item details Popup `cids` 일이라 LI-QUK와 상관없음) |
| 1 | 논의 대상 | DS-0001 (종료) | client-mode-matrix Quick Start 줄 | - | | (L-IOS Client Mode 이름 바꿈. asis 화면 MD는 이미 `client_mode`) |
| 1 | Common UX (3단계에서 추가) | `common-ux/comm-index.md` COMM-5-e Card · 5-i Info Box · 5-k Loading · 5-m(1/4) Basic Popup · 5-c Button | 그리는 요소의 컴포넌트 고르기 | O | LI-QUK #0 · #3 · #4-1 · #6 · #7 · #8, Case 1 | Table Card: 제목 띠 · 열 제목 한 줄 · 줄 1~10 · 열 최대 4. Info Box: 안내 문구 상자. Spinner: 로딩 중 값 '-' · 관련 버튼 비활성. Basic Popup: 팝업 틀은 직접 그림, 하단 Square. Popup 안 Square는 L |
| 1 | 예전 논의 | PD-0003 (`old-pending/`, 대기) | 반영 대기 LI-QUK-R06 | - | | (정해지지 않았는지 확인용. POL-SMP-007 정의 · POL-SMP-008 규칙 3으로 Total · STAT Sample 셈이 정해져 C3으로 그림) |

### 관련 자료 없는 영역 · 요소

| 화면 · 영역 · 요소 | 근거로 삼는 것 |
| --- | --- |
| LI-QUK #1 Popup 제목 · 문구 | 기존 UX 화면설계서만 근거 |
| LI-QUK #3 · #4 · #6 데이터 집계 기준 (Module 하위 Unit 기준 카운팅) | 기존 UX 화면설계서만 근거 (재고 상태 · Waste Bin/Bottle 상태 정의는 정책) |
| LI-QUK Case 1 소모품 / 시약 데이터 로딩 중 | 기존 UX 화면설계서만 근거 (칸마다 보여 줄 것은 뒤 단계용 4 → 3단계) |

### 대조

| 요건 · 화면 · 요소 | 결과 | 근거 | 다음 |
| --- | --- | --- | --- |
| 요건 1 · LI-QUK #0 노출 조건 | 기존 화면이 정책과 다름 (「Run 실행 조건」 내용 없음) | POL-EQP-003 규칙 6, POL-SMP-007 규칙 2 (Consumable Trolley 미감지 포함, DS-0023 2026-11-30 반영) · 7, 반영 대기 LI-QUK-R12 | C2 |
| 요건 1 · LI-QUK #0 표출 항목 | 기존 화면이 정책과 다름 (디스크립션 정리) | 반영 대기 LI-QUK-R01 (요청자 답) | C1 |
| 요건 1 · LI-QUK #2 Total · STAT Sample 셈 | 기존 화면이 정책과 다름 (「트롤리에 도킹된」만 적힘) | POL-SMP-007 정의 (Trolley 또는 STAT Storage), POL-SMP-008 정의 · 규칙 3, POL-SMP-005 규칙 1, 반영 대기 LI-QUK-R06 | C3 |
| 요건 1 · LI-QUK #3 · #4 재고 상태 정의 · Reagent 재고 상태 | 기존 화면이 정책과 다름 (설명 빠짐 · 오타) | POL-INV-003 정의, status-values 재고 상태, 반영 대기 LI-QUK-R02 · R03 · R04 | C4 · C5 · C6 |
| 요건 1 · LI-QUK #3 · #4 · #6 재고 · Waste 상태와 [Quick Start] | 기존 화면이 정책과 다름 (설명 빠짐) | POL-SMP-007 규칙 4 · 7 | C14 |
| 요건 1 · LI-QUK #4-1 만료 Reagent 안내 | 기존 화면이 정책과 다름 (용어 · 설명 빠짐) | POL-INV-004 규칙 4, POL-SMP-007 규칙 3, `glossary/terms.csv`, 반영 대기 LI-QUK-R05 · R14 | C7 |
| 요건 1 · LI-QUK #5 Protocol | 기존 화면이 정책과 다름 (설명 빠짐) | POL-SMP-007 규칙 8, 반영 대기 LI-QUK-R07 | C8 |
| 요건 1 · LI-QUK #6 Waste Bin/Bottle 상태 기준 | 기존 화면이 정책과 다름 (Full을 적재율 100%로만 정의, 만재 센서 · 99% 없음) | POL-INV-005 정의 · 규칙 1 ~ 4, status-values | C9 |
| 요건 1 · LI-QUK #6 용어 (waste bin/bottle · 폐기함) | 기존 화면이 정책과 다름 (용어) | `glossary/terms.csv`, 반영 대기 LI-QUK-R08 | C10, 영역 타이틀 표기는 질문 대기 Q1 |
| 요건 1 · LI-QUK #7 [Cancel] → Confirm_001 | 정책에 있음 (카탈로그 조건만 [X]로 적힘) | POL-SMP-007 규칙 6 · 7 (Quick Start는 Run 준비를 대신함, Run 준비 중 [Cancel]은 Confirm_001), 반영 대기 LI-QUK-R10 | C11 (카탈로그 조건 고침은 3단계 "이 작업이 남긴 것") |
| 요건 1 · LI-QUK #8 [Quick Start] → Confirm_002 | 정책에 있음 (카탈로그 조건에 [Quick Start] 없음) | POL-SMP-007 규칙 6, 반영 대기 LI-QUK-R11 | C12 (카탈로그 조건 고침은 3단계 "이 작업이 남긴 것") |
| 요건 1 · LI-QUK 패널 경로 | 기존 화면이 정책과 다름 (IA) | `ia/ia-screens.csv` Quick Start, 반영 대기 LI-QUK-R13 (요청자 답) | C13 |
| 요건 1 · LI-QUK 0번 User Type · L-IOS Client Mode | 정책에 있음 | permission-matrix · client-mode-matrix Quick Start 줄 (asis `user_type` · `client_mode`와 같음) | 그대로 |
| 요건 1 · LI-QUK #5 SG protocol | 정책에 있음 | POL-TST-006 정의 (LI-RUN-02-01-R06 값 `SG protocol`), 반영 대기 LI-QUK-R09 제외 | 그대로 |

### 정책 수정 범위

없음 — 대조에서 「정책에 없음」 · 「정책을 바꿔야 함」이 나오지 않음 (#0 Consumable Trolley 조건은 DS-0023에서 이미 결정, Confirm_001 · 002 조건은 기준 자료(카탈로그)라 3단계에서 고침)

### 용어 목록

| 원래 표현 | 표준어 | 어디서 | 새 용어면 처리 | 찾은 때 (2단계 / 3단계) |
| --- | --- | --- | --- | --- |
| 검체 | Sample | LI-QUK #0 · #2 | | 2단계 |
| 응급 검체 | STAT Sample | LI-QUK #2 (POL-SMP-008 정의) | | 2단계 |
| 트롤리 | Trolley | LI-QUK #2 | | 2단계 |
| 소모품 | Consumable | LI-QUK #0 · #3 · Case 1 제목 | | 2단계 |
| 시약 | Reagent | LI-QUK #0 · #4 · #4-1 · Case 1 제목 | | 2단계 |
| 유효기한, 유효기간 | Expiration Date | LI-QUK #0 · #4-1, 버전 메모 (반영 대기 LI-QUK-R05) | | 2단계 |
| 모듈 | Module | LI-QUK #3 · #4 · #6 | | 2단계 |
| 프로토콜 | Protocol | LI-QUK #5 | | 2단계 |
| 팝업 | Popup | LI-QUK #0 · #7 · #8 | | 2단계 |
| 표출 | 노출 | LI-QUK #0 | | 2단계 |
| 공통 UX | Common UX | LI-QUK #3 · #4 · #6 | | 2단계 |
| 장비 | Instrument | LI-QUK #6 | | 2단계 |
| waste bin/bottle, 폐기함/폐액통, 폐기함 | Waste Bin/Bottle | LI-QUK #6 (반영 대기 LI-QUK-R08). 영역 타이틀 화면 글자 「Check waste bin/bottle」는 질문 대기 Q1 | | 2단계 |
| 적재율 | Fill Level | LI-QUK #6 (POL-INV-005 정의) | | 2단계 |
| 만재, 만재 임박, 여유 | Full, Almost Full, Available (status-values 한글 표기: 가득 참, 만재 임박, 여유) | LI-QUK #6 | | 2단계 |
| nsufficient | Insufficient | LI-QUK #4 (반영 대기 LI-QUK-R02) | | 2단계 |

## 설계
<!-- 3단계. 틀은 flow/3-design.md "남는 것". 질문 대기 · 변경 확인은 이 절이 아니라 아래 표에 적음 -->

### 화면별 작업
| T · L 한 쌍 | 따른 케이스 | 요건 번호 | 섹션 | 기획 프레임 | 상태 · 케이스 프레임 |
| --- | --- | --- | --- | --- | --- |
| LI-QUK (L 단독) | 3 | 1 | [4367:6](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4367-6) | [4367:7](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4367-7) | 그림 · [LI-QUK/Case 4368:113](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4368-113) |

### 컴포넌트 없이 그린 요소
| 요소 이름 (종류) | 하는 일 | 쓴 곳 (CID · 디스크립션 번호) | 어디서 (후보 ID / 신규로 만듦 / 기존 화면에서 따옴) | 원본 요약 (기존 화면에서 따옴만: 크기 · 모서리 · 줄 × 칸 · 도형 · 글자 · 인스턴스) | Figma 링크 |
| --- | --- | --- | --- | --- | --- |
| Popup 틀 (Dim · Popup 바탕 · 제목 줄 아이콘 · 문구) | Quick Start Popup의 틀과 제목 · 문구 | LI-QUK #0 · #1 | 기존 화면에서 따옴 (팝업 틀은 Common UX에 컴포넌트 없음 COMM-5-m(1/4). 안의 Square는 Common UX Square Outlined · Filled L로 바꿈) | 원본 노드 복제: scrim 1920×1230 (검정), Popup 728×1053 (흰색), 제목 줄 639×30 (Exclude 아이콘 30×30 청록 · Popup/Popup Middle Text Title), 문구 Popup/Popup Middle Text Body 550×22, Contents/Scroll Bar 1 | [4367:10](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4367-10) |
| Sample 수 요약 타일 (정보 타일) | Total Sample · STAT Sample 수 | LI-QUK #2 | 기존 화면에서 따옴 | 원본 노드 복제: 250×65 ×2 (모서리 8, 회색 · 분홍), 글 4, 숨은 Checkbox 2 · 아이콘 2 | [4367:10](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4367-10) |
| Reagent 재고 카드 (카드) | 제목 · 만료 안내 · 상태별 항목 수 | LI-QUK #4 · #4-1 | 기존 화면에서 따옴 (Card/Table: 맞는 Variant 없음 — 안내 문구 상자를 담을 자리 없음. Card/Table로 바꿀 여지: 제목 · 열 3개 표. 안의 안내 문구 상자는 Common UX Info Box로 바꿈 C18) | 원본 노드 복제: 650×196, 제목 띠 650×40 (청록, 체크 아이콘 1, 글 1), 본문 650×156 (안내 문구 상자 610×34 → Info Box, 표 610×72 머리 1 + 1행 × 3칸, 글 6). 원본 안 번호 표시 4-1은 기획 프레임 맨 위 레이어로 옮김 | [4367:54](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4367-54) |
| Protocol 카드 (카드) | 제목 · 적용 Protocol | LI-QUK #5 | 기존 화면에서 따옴 (Card/Table: 맞는 Variant 없음 — Square Text Badge를 담을 Cell 없음. Card/Table로 바꿀 여지: 제목 · 열 2개 표) | 원본 노드 복제: 650×152 (제목 띠 650×40 청록 · 체크 아이콘 1, 본문 650×112), 표 610×72 머리 1 + 1행 × 2칸, Square Text Badge 1 | [4367:90](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4367-90) |
| Consumable 재고 카드 (카드) | 제목 · 상태별 항목 수 | LI-QUK #3 | 기존 화면에서 따옴 (4단계 Q3의 답으로 Card/Table에서 되돌림 C20. Card/Table: 맞는 Variant 없음 — 제목 띠 체크 아이콘 · 열 제목 색을 담을 자리 없음. Card/Table로 바꿀 여지: 제목 · 열 3개 표) | 원본 노드 복제 (`3543:95380`): 650×152, 제목 띠 650×40 (청록, 체크 아이콘 1, 글 1 — Pretendard라 Inter 글로 바꿔 넣음), 본문 650×112, 표 610×72 머리 1 + 1행 × 3칸, FRAME 20 · GROUP 1 · ELLIPSE 1 · 인스턴스 8 (Interface/Check · Table · Table/Filled Table Cell · Contents/Scroll Bar) | [4404:501](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4404-501) |
| Waste Bin/Bottle 상태 카드 (카드) | 제목 · 상태별 수 | LI-QUK #6 | 기존 화면에서 따옴 (위 Consumable 재고 카드와 같음, C20 되돌림) | 원본 노드 복제 (`3543:95412`): 650×152, 제목 띠 650×40 (청록, 체크 아이콘 1, 글 1 — Inter 글로 바꿔 넣음), 본문 650×112, 표 610×72 머리 1 + 1행 × 3칸, FRAME 20 · GROUP 1 · ELLIPSE 1 · 인스턴스 8 | [4404:550](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4404-550) |
| 케이스 Popup 조각 (로딩 바탕) | 로딩 중 Popup 모습 | LI-QUK/Case Case 1-1 | 기존 화면에서 따옴 (로딩 표시는 Common UX Basic (Loading) Circular로 바꿈 C19, Square는 Common UX L로 바꿈) | 원본 노드 복제: Popup 728×780, 로딩 바탕 650×436 (모서리 8, #F9F9F9), 타일 250×65 ×2, 제목 줄 · 문구 Popup/Popup Middle Text 2 | [4368:119](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4368-119) |

### 근거로 풀린 것
| 질문 | 푼 근거 |
| --- | --- |
| Case 1 로딩 중 Consumable · Reagent · Protocol · Waste Bin/Bottle 칸에 보여 줄 것 (뒤 단계용 4) | Common UX COMM-5-k Type 1 Spinner 조건 「로딩 중 해당 영역 값은 '-' 표시, 관련 버튼 비활성」, 기존 원본 케이스(Spinner · Sample 수 `-` · [Quick Start] Disabled). #0 동작 · #8 활성화 조건에 적음 (C17) |

### 찾은 것
- 기존 원본 케이스 프레임에 노란 띠가 없고 화살표 설명 「Disabled 상태」만 있음 → asis 화면 MD 케이스 조건(소모품 · 시약 데이터를 불러오는 중)을 노란 띠 `1-1.`로, 화살표 설명을 띠 아래 설명 글로 옮김. 케이스 패널은 화면 정보만 있고 디스크립션이 없어(번호 칸 0) 케이스 조각에 번호 표시를 두지 않음
- 규칙에 없어 판단한 곳: 사용자 확인 라벨은 번호 표시 오른쪽에 두면 카드 제목 글을 가려 왼쪽(Dim 위)에 둠. 질문 대기 · 변경 확인 그룹 (n)은 Item 수로 셈. 차수 보드 값은 asis 보드와 Run_tobe의 값 「2.1 2차」를 씀. 카드 3 · 6을 Card/Table로 바꿔 높이(109)가 원본(152)보다 낮아 아래 요소 자리는 원본대로 둠(`공통 3-2` 높이는 건드리지 않음)
- 영역 타이틀 「Check waste bin/bottle」은 공통 글자 규칙(타이틀)대로 「Check Waste Bin/Bottle」로 그림(Run 작업 LI-RUN-01 ~ 04와 같음, C15). 2단계 질문 Q1은 그대로 둠
- 화면 버튼: 기존 Cancel은 Square Outlined XL(높이 48로 줄여 씀), Quick Start는 Square가 아닌 직접 그린 틀(120×48) → 둘 다 Common UX Square L(48)로 그림(`공통 3-9` Popup 안 Square는 L). 높이 · 색이 같아 보이는 것이 바뀌지 않아 변경 확인을 두지 않음

## 질문 대기
<!-- 사용자 확인 목록의 질문 대기. 원본은 이 표(화면 MD에는 두지 않음). 2단계(대조에서 나온 것) · 3단계(설계하며 나온 것)가 앞의 다섯 칸으로 줄을 만들고, 4단계가 "풀린 날 · 어떻게"를 채움. 번호 Q1 · Q2 …는 작업 하나에 통번호(2단계부터 이어 매김, T · L에 같은 것은 같은 번호)이고, 사용자 확인 라벨 · Figma 사용자 확인 목록에 같은 번호를 씀. "질문"은 요청자가 정할 것을 명사형으로, 근거는 괄호로(reference-rules/description.md 5절). 정책을 정해야 하는 질문은 논의 대상 ID를 적음. 줄은 지우지 않음 -->

| 번호 (Q) | 질문 | 관련된 곳 (CID · 디스크립션 번호) | 논의 대상 | T · L 같음 | 풀린 날 · 어떻게 |
| --- | --- | --- | --- | --- | --- |
| Q1 | 영역 타이틀 화면 글자 「Check waste bin/bottle」의 표기 (반영 대기 LI-QUK-R08은 Waste Bin/Bottle, IA · LI-RUN-04 단계 이름은 「Check waste bin/bottle」 그대로) | LI-QUK #6 | | L 단독 | 2026-12-01 · 「Check Waste Bin/Bottle」로 정함 (지금 그린 대로, 요청 R003 Q16 「이렇게 반영해줘」). 화면 바뀌지 않음 |
| Q2 | 상태별 항목 수를 눌러 상세로 갈 수 있는지와 수가 0일 때 표기 (기존 원본 · 정책서 · Common UX · 같은 메뉴에 없음, 뒤 단계용 1) | LI-QUK #3 · #4 · #6 | | L 단독 | 2026-12-01 · 항목 수를 눌러 상세로 가는 기능 없음, 영역이 노출되는 한 0일 때도 0 표기 (요청 R003 Q17) → C21 |
| Q3 | Card/Table에 맞는 Variant가 없어 Item=1, Columns=3로 그림 (기존 카드의 상태별 열 제목 색 · 제목 띠 체크 아이콘 없음) | LI-QUK #3 · #6 | | L 단독 | 2026-12-01 · Check Reagent Stock 영역과 같은 모양으로 (Check Consumables Stock 영역 포함) (요청 R003 Q18) → C20 되돌림 |

## 변경 확인
<!-- 사용자 확인 목록의 변경 확인이자 이 작업으로 화면에서 바뀐 요소의 목록. 원본은 이 표(화면 MD에는 두지 않음). 2단계 · 3단계가 앞의 여덟 칸으로 줄을 만들고(오타 · 표기만 고친 줄은 3단계가 "확인한 날 · 답"에 `맞음 (오타, 날짜)`, Common UX · 기존 화면대로 설명을 더한 줄은 `맞음 (Common UX, 날짜)` · `맞음 (기존 화면, 날짜)`, 반영 대기 값을 그대로 쓴 줄은 3단계 마침 점검이 `맞음 (기계 검사, 날짜)`를 적음, reference-rules/description.md 5절), 4단계가 나머지 줄의 "확인한 날 · 답"을 채우고 답 · 검토 질의로 바뀐 줄을 더함. 번호 C1 · C2 …는 질문 대기와 같은 방식. "바꿔 그린 것"은 한 줄 요약, 근거는 괄호, 접두어 없음. "업데이트 메모"는 줄을 만들 때 채움: 보이는 것 · 동작 · 조건이 바뀌었거나 요소가 더해지거나 빠졌으면 O, 문서 정리(말투 · 용어 · 오타 · 번호 · 패널의 화면 정보)면 -(reference-rules/description.md 5절 "업데이트 메모"). "화면 표기 글자 (기존 → 새)"는 화면에 보이는 영어 글자가 바뀐 줄만 문구로 그대로 적음(`Statue → Status`, 새로 넣은 글자 `없음 → No results found.`, 지운 글자 `OPEN → 없음`). 여러 글자가 바뀌면 ` · `로 모두 적고 「등」으로 묶지 않음. 디스크립션 설명 글만 바뀐 줄은 비움. 4단계 언어셋이 이 칸으로 이번에 바뀐 글자를 가림(flow/4-revise-verify.md 절차 4). 줄은 지우지 않음 -->

| 번호 (C) | 기존 화면 | 바꿔 그린 것 | 화면 표기 글자 (기존 → 새) | 관련된 곳 (CID · 디스크립션 번호) | 근거 | T · L 같음 | 업데이트 메모 (O / -) | 확인한 날 · 답 (맞음 / 되돌림) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| C1 | 표출 항목 「검사 대상 검체 수 · 소모품 재고 상태 · 시약 재고 상태 · 시약 유효기한 상태」 | 노출 항목을 1 ~ 6과 맞춤: Sample 수(2) · Consumable 재고 상태(3) · Reagent 재고 상태(4) · 만료 Reagent 안내 문구(4-1) · 적용 Protocol(5) · Waste Bin/Bottle 상태(6) | | LI-QUK #0 | 반영 대기 LI-QUK-R01 (요청자 답 2026-11-30) | L 단독 | - | 맞음 (기계 검사, 2026-11-30) |
| C2 | 노출 조건 「Run 실행 조건이 모두 만족할 시, 불만족 시 LI-RUN-P」 | [Quick Start]는 장비 통합 상태가 Ready, Running, Partial Running일 때만 누를 수 있음. 누른 때 Sample 정보 로드 · Consumable Trolley 감지 · Trolley 1층 Tray · 네트워크 연결 · Module Door 닫힘이 모두 만족되면 이 Popup을, 하나라도 아니면 [LI-RUN-P] | | LI-QUK #0 | 반영 대기 LI-QUK-R12 (요청자 답 2026-11-30), POL-EQP-003 규칙 6, POL-SMP-007 규칙 2 · 7, DS-0023 (Consumable Trolley 조건, 2026-11-30 정책서 반영) | L 단독 | O | 맞음 (기계 검사, 2026-11-30) |
| C3 | Total Sample · STAT Sample 「(트롤리에 도킹된)」 | Total Sample = Trolley 또는 STAT Storage로 도킹된 Run 대상 Sample 수(Sample 단위), STAT Sample = ~~그중 STAT Storage로 넣은 Sample 수~~ 그중 STAT(응급) 상태인 Sample 수, Total Sample에 포함됨 바뀜 (2026-12-01, 정다예, 요청 R003 C3 답) | | LI-QUK #2 | 반영 대기 LI-QUK-R06, POL-SMP-007 정의, POL-SMP-008 정의 · 규칙 3, POL-SMP-005 규칙 1 | L 단독 | O | 맞음 (2026-12-01, STAT Sample 글을 답대로 고침) |
| C4 | Insufficient 「재고가 0인」, Low 「재고가 부족한」 | 지금 글에 재고 상태 정의를 덧붙임: 재고가 0인(Insufficient: 그 품목을 쓰는 단계에서 Error로 가동 중단), 필요 수량보다 1개 이상 적으나 가동은 가능한(Low) | | LI-QUK #3 · #4 | 반영 대기 LI-QUK-R03 안 1 (요청자 답 2026-11-30), POL-INV-003 정의, status-values 재고 상태 | L 단독 | - | 맞음 (기계 검사, 2026-11-30) |
| C5 | Reagent에 재고 상태를 쓰는지 없음 | Reagent도 Consumable과 같은 재고 상태(Sufficient, Low, Insufficient) | | LI-QUK #4 | 반영 대기 LI-QUK-R04, POL-INV-003 정의 | L 단독 | - | 맞음 (기계 검사, 2026-11-30) |
| C6 | 「nsufficient」 | Insufficient (오타) | | LI-QUK #4 | 반영 대기 LI-QUK-R02 | L 단독 | - | 맞음 (오타, 2026-11-30) |
| C7 | 4-1 「유효기한」, 만료 Reagent가 있을 때 [Quick Start]가 되는지 없음 | Expiration Date로 씀. 문구는 그대로, 만료 Reagent가 있어도 [Quick Start]를 누를 수 있음(Instrument가 쓰기 직전 확인해 Dx 폐기 · Prep 반환) | | LI-QUK #4-1 | 반영 대기 LI-QUK-R05 · R14, POL-INV-004 규칙 4, POL-SMP-007 규칙 3 | L 단독 | O | 맞음 (기계 검사, 2026-11-30) |
| C8 | Protocol은 Applied 값만 보여 줌, 고를 수 있는지 없음 | Quick Start는 Protocol Setting의 Applied Protocol로만 Run함. Allow Protocol Changes Before Test가 On이어도 여기서는 Protocol을 고를 수 없음 | | LI-QUK #5 | 반영 대기 LI-QUK-R07, POL-SMP-007 규칙 8 | L 단독 | O | 맞음 (기계 검사, 2026-11-30) |
| C9 | Full 「적재율이 100%인 경우」, Almost Full 「70% 이상」, Available 「70% 미만」 | Waste Bin/Bottle Status 정의대로: Available · Almost Full은 Fill Level 계산값, Full은 만재 센서가 감지한 때(센서가 없으면 계산값 100%). 센서가 감지하지 않으면 100% 이상이어도 Almost Full | | LI-QUK #6 | POL-INV-005 정의 · 규칙 1 ~ 4, status-values 폐기함/폐액통 상태 | L 단독 | O | 맞음 (2026-12-01) |
| C10 | 「장비 내 waste bin/bottle」, 「폐기함/폐액통」, 「폐기함」 | Waste Bin/Bottle (디스크립션 설명 글) | | LI-QUK #6 | 반영 대기 LI-QUK-R08, `glossary/terms.csv` | L 단독 | - | 맞음 (기계 검사, 2026-11-30) |
| C11 | [Cancel] → Confirm_001 (카탈로그 조건은 「Quick Start 진행 중 [X] 선택 시」) | [Cancel] → Confirm_001 그대로, 카탈로그 Confirm_001 조건을 「Quick Start [Cancel] 선택 시」로 맞춤 | | LI-QUK #7 | 반영 대기 LI-QUK-R10, POL-SMP-007 규칙 6 · 7 | L 단독 | - | 맞음 (2026-12-01) |
| C12 | [Quick Start] → Confirm_002 (카탈로그 조건에 없음) | 카탈로그 Confirm_002 조건을 「[Run Start] · [Quick Start] 선택 시」로 맞춤, 화면은 그대로 | | LI-QUK #8 | 반영 대기 LI-QUK-R11, POL-SMP-007 규칙 6 | L 단독 | - | 맞음 (기계 검사, 2026-11-30) |
| C13 | 경로 「LNB > Quick Start / Test Status > Quick Start」 | LNB > Quick Start | | LI-QUK 패널 경로 | 반영 대기 LI-QUK-R13 (요청자 답 2026-11-30), `ia/ia-screens.csv` | L 단독 | - | 맞음 (기계 검사, 2026-11-30) |
| C14 | 재고 상태 · Waste Bin/Bottle 상태에 따라 [Quick Start]가 되는지 없음 | 재고 상태(Insufficient, Low) · Waste Bin/Bottle 상태(Full, Almost Full)와 관계없이 [Quick Start]를 누를 수 있음. 부족 · 가득 찬 항목은 그것을 쓰는 단계에서 Error | | LI-QUK #3 · #4 · #6 · #8 | POL-SMP-007 규칙 4 · 7 | L 단독 | O | 맞음 (2026-12-01) |
| C15 | 화면 글자 대소문자 · 마침표 | 공통 글자 규칙(대소문자 · 마침표) 적용 | Check samples, consumables, and reagents for the run → Check samples, consumables, and reagents for the run. · Check consumables stock → Check Consumables Stock · Check reagent stock → Check Reagent Stock · Check test protocol → Check Test Protocol · Check waste bin/bottle → Check Waste Bin/Bottle | LI-QUK #1 · #3 · #4 · #5 · #6, Case 1-1 | Common UX 4장 공통 글자 규칙 | L 단독 | O | 맞음 (Common UX, 2026-11-30) |
| C16 | Popup 유형 · 참고 줄 없음 | 0에 Popup 유형(Basic Popup, 하단 [Cancel] · [Quick Start] 버튼), Common UX로 그린 요소에 공통 UX 참고(COMM-5-m(1/4) · COMM-5-e · COMM-5-i · COMM-5-c), 영역마다 정책 참고 줄을 더함. 기존 COMM-4-a → COMM-4-a(4/4) · (3/4) | | LI-QUK #0 · #2 ~ #8 | Common UX COMM-5-m(1/4) · 5-e · 5-i · 5-c, `reference-rules/description.md` 3절 "Common UX가 화면에 맡긴 것" | L 단독 | - | 맞음 (Common UX, 2026-11-30) |
| C17 | 로딩 중 모습 설명 없음 (기존 케이스 화면에만 있음) | 0 동작에 로딩 중 Spinner · Sample 수 '-' · [Quick Start] 비활성화, 8 활성화 조건에 로딩 중 비활성화, 케이스 참고 줄을 더함 | | LI-QUK #0 · #8, Case 1 | Common UX COMM-5-k Type 1 Spinner, 기존 원본 케이스 (뒤 단계용 4) | L 단독 | - | 맞음 (Common UX, 2026-11-30) |
| C18 | 4-1 안내 문구 상자 (직접 그린 틀, 연한 청록 바탕 · 테두리) | Common UX Info Box로 그림 (바탕 · 테두리 색 바뀜) | | LI-QUK #4-1 | Common UX COMM-5-i (`flow/3-design-case3.md` 공통 3-3 표 ①) | L 단독 | O | 맞음 (2026-12-01) |
| C20 | Consumable · Waste Bin/Bottle 상태 카드 (청록 제목 띠 · 체크 아이콘 · 상태별 열 제목 색, 650×152) | Common UX Card/Table(Item=1, Columns=3)로 그림 (제목 띠 · 열 제목 색 · 체크 아이콘 없어짐, 높이 109) | | LI-QUK #3 · #6 | Common UX COMM-5-e Type 2 Table Card (`flow/3-design-case3.md` 공통 3-3 표 ①, 마침 점검 14) | L 단독 | O | 되돌림 (2026-12-01, Q3의 답 — 기존 카드를 따옴 4404:501 · 4404:550, #3 · #6 `공통 UX 참고`의 COMM-5-e 지움) |
| C19 | Case 1 로딩 표시 (⛔️ Item_Loading, 청록) | Common UX Basic (Loading) Circular Indicator로 그림 (색 바뀜) | | LI-QUK #0 · Case 1-1 | Common UX COMM-5-k Type 1 Spinner | L 단독 | O | 맞음 (2026-12-01) |
| C21 | 상태별 항목 수를 눌렀을 때 · 0일 때 표기 없음 | 항목 수가 0이어도 0으로 노출, 항목 수를 선택해도 상세 화면으로 이동하지 않음 | | LI-QUK #3 · #4 · #6 | Q2의 답 | L 단독 | O | 맞음 (2026-12-01) |
| C22 | 「Total Sample」 · 「STAT Sample」 | 「Total Samples」 · 「STAT Samples」로 고침 (화면 · 케이스 · 디스크립션) | Total Sample → Total Samples · STAT Sample → STAT Samples | LI-QUK #0 · #2, Case 1-1 | 요청자 확인 15의 답 | L 단독 | O | 맞음 (2026-12-01) |

## 검토 질의
<!-- 4단계 절차 2번. 틀은 flow/4-revise-verify.md "검토 질의 틀" -->

## 언어셋
<!-- 4단계 절차 4번. 틀은 flow/4-revise-verify.md "언어셋 틀" -->

| 변경 상태 | CID · 출처 | Language ID | English (변경은 변경 전 → 변경 후) | 번역 대상 (O / - 이유) | 언어셋 DB 대조 |
| --- | --- | --- | --- | --- | --- |
| 변경 | LI-QUK 화면 1 · 케이스 Case 1-1 (C15) | LID-QUK-002 | Check samples, consumables, and reagents for the run → Check samples, consumables, and reagents for the run. (표기 규칙) | O | 있음 (LID-QUK-002) |
| 변경 | LI-QUK 화면 3 (C15) | LID-QUK-003 | Check consumables stock → Check Consumables Stock (표기 규칙) | O | 있음 (LID-QUK-003) |
| 변경 | LI-QUK 화면 4 (C15) | LID-QUK-004 | Check reagent stock → Check Reagent Stock (표기 규칙) | O | 있음 (LID-QUK-004) |
| 변경 | LI-QUK 화면 5 (C15) | LID-RUN-014 | Check test protocol → Check Test Protocol (표기 규칙) | O | 있음 (LID-RUN-014) |
| 변경 | LI-QUK 화면 6 (C15) | LID-RUN-042 | Check waste bin/bottle → Check Waste Bin/Bottle (표기 규칙) | O | 있음 (LID-RUN-042) |
| 신규 | LI-QUK 화면 2 · 케이스 Case 1-1 (C22) | LID-RUN-017 | Total Samples | O | 있음 |
| 신규 | LI-QUK 화면 2 · 케이스 Case 1-1 (C22) | LID-RUN-018 | STAT Samples | O | 있음 |

- 새로 넣을 줄: 없음 (모든 줄이 언어셋 DB에 있음)
- 그 밖의 화면 표기 글자 12줄은 바뀌지 않음 (언어셋 DB quick-start.md의 LI-QUK 줄과 같음, Language ID를 화면 MD에 채움). 화면 표기 글자 표에 없는데 LI-QUK CID가 있는 DB 줄은 위 `변경` 5줄의 변경 전 글자뿐
- 번역 고침 (요청자 확인 14, 2026-12-01): LID-QUK-001 「Quick Start」 Korean 「빠른 시작」 → 「빠른 검사 시작」 (공통 LID-COM-MEN-037과 같게). 화면 글자는 바뀌지 않아 변경 상태 줄로 두지 않음 — 5단계 언어셋 DB 반영 때 고침

## 요청자 확인
<!-- 요청자에게 물은 것을 모두 한 줄씩 적음. 정해진 확인의 질문(단계 문서 "물을 것"의 번호)은 물을 때 적고, 작업하다 생긴 예외 질문(flow/README.md "단계를 지나는 규칙" 9)은 생길 때 답을 비운 줄로 적었다가 다음 정해진 확인에서 물음. 답은 이 표에만 적고, 답대로 고친 곳(요건 목록 · 반영 대기 등)에 다시 옮겨 적지 않음. 사용자 확인 목록의 질문 대기 · 변경 확인(Q · C)은 이 표에 적지 않고, 답은 "질문 대기" · "변경 확인" 표에만 적음. 줄은 지우지 않음 -->

| # | 생긴 날 | 단계 · 절차 (질문 번호 또는 `예외`) | 물은 것 | 관련된 곳 (CID · 디스크립션 번호 · Language ID) | 답을 받을 때까지 둔 모습 (예외 질문만) | 답 (날짜) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 2026-11-30 | 1단계 · 절차 5 (6) | 반영 대기 묶음 1 용어 · 표기(LI-QUK-R02 · R05 · R08) 반영 여부 | LI-QUK #4 · #4-1 · #6 | | 추천대로 진행 (2026-11-30) |
| 2 | 2026-11-30 | 1단계 · 절차 5 (6) | 반영 대기 묶음 2 재고 상태 LI-QUK-R04 반영 여부, LI-QUK-R03 바뀔 글(안 1 정의를 덧붙임 / 안 2 정의로 바꿈) | LI-QUK #3 · #4 | | 추천대로 진행 (2026-11-30) |
| 3 | 2026-11-30 | 1단계 · 절차 5 (6) | 반영 대기 묶음 3 LI-QUK-R07 (Applied Protocol로만 Run) 반영 여부 | LI-QUK #5 | | 추천대로 진행 (2026-11-30) |
| 4 | 2026-11-30 | 1단계 · 절차 5 (6) | 반영 대기 LI-QUK-R01 #0 표출 항목 바뀔 글 | LI-QUK #0 | | 추천대로 진행 (2026-11-30) |
| 5 | 2026-11-30 | 1단계 · 절차 5 (6) | 반영 대기 LI-QUK-R09 (이미 `SG protocol`이라 바꾸지 않음 / 이번엔 안 함) | LI-QUK #5 화면 글자 | | 추천대로 진행 (2026-11-30) |
| 6 | 2026-11-30 | 1단계 · 절차 5 (6) | 반영 대기 묶음 5 `대기 (확인 필요)` LI-QUK-R06 · LI-QUK-R10 반영 여부 | LI-QUK #2 · #7 | | 추천대로 진행 (2026-11-30) |
| 7 | 2026-11-30 | 1단계 · 절차 5 (7) | 요건 목록과 흐름대로 진행 · 2단계로 넘어갈지 | LI-QUK | | 추천대로 진행 (2026-11-30) |
| 8 | 2026-11-30 | 1단계 · 절차 5 (6) 다시 물음 — 처음 질문에서 빠진 반영 대기 (Q10) | LI-QUK-R11 Confirm_002 카탈로그 조건에 [Quick Start]를 더할지 | LI-QUK #8 | | 추천대로 진행 (2026-11-30, Claude 앱 대화) |
| 9 | 2026-11-30 | 1단계 · 절차 5 (6) 다시 물음 (Q11) | LI-QUK-R12 #0 노출 조건 바뀔 글 | LI-QUK #0 | | 추천대로 진행 (2026-11-30, Claude 앱 대화) |
| 10 | 2026-11-30 | 1단계 · 절차 5 (6) 다시 물음 (Q12) | LI-QUK-R13 패널 경로 값 | LI-QUK 패널 경로 | | 추천대로 진행 (2026-11-30, Claude 앱 대화) |
| 11 | 2026-11-30 | 1단계 · 절차 5 (6) 다시 물음 (Q13) | LI-QUK-R14 #4-1에 만료 Reagent가 있어도 [Quick Start]를 할 수 있음을 넣을지 | LI-QUK #4-1 | | 추천대로 진행 (2026-11-30, Claude 앱 대화) |
| 12 | 2026-11-30 | 2단계 · 절차 6 (2) | DS-0023 결정(Consumable Trolley 미감지면 LI-RUN-P)을 Run 작업(20261130-정다예-run)이 반영하는 중 — LI-QUK #0을 새 결정대로 그릴지 / 기다릴지 | LI-QUK #0 | | 질문 대신 정책서에 바로 반영 — 「정책서에 추가해줘」 · 「지금 넣어줘」 (2026-11-30): POL-SMP-007 규칙 2 · consumable-storage 규칙 3에 더함, LI-QUK #0은 정책서대로 그림 |
| 13 | 2026-11-30 | 2단계 · 절차 6 (3단계로 넘어갈지) | 3단계로 넘어갈지 (R003 Q15) | LI-QUK | | 넘어감 (2026-11-30, Claude 앱 대화) |
| 14 | 2026-12-01 | 4단계 · `예외` (절차 4 언어셋 대조를 미리 함) | 같은 글자 「Quick Start」의 한국어 번역이 다름: LID-QUK-001 「빠른 시작」 / LID-COM-MEN-037 「빠른 검사 시작」 — 어느 것으로 할지 (R003 Q3) | LI-QUK #1 · #8 | 정하지 않음 (Language ID 비움) | 「빠른 검사 시작」으로 (2026-12-01, R003 Q3) — 5단계에서 LID-QUK-001 한국어를 LID-COM-MEN-037에 맞춤 |
| 15 | 2026-12-01 | 4단계 · `예외` (절차 4 언어셋 대조를 미리 함) | 비슷한 글자: 화면 「Total Sample」 · 「STAT Sample」 / 언어셋 LID-RUN-017 「Total Samples」 · LID-RUN-018 「STAT Samples」 — 같은 글자로 볼지 (R003 Q4) | LI-QUK #2 · Case 1-1 | 정하지 않음 (Language ID 비움) | 화면을 Total Samples · STAT Samples로 고침 (2026-12-01, 「워딩이 Total Samples, STAT Samples로 수정되었어」) → C22 |
| 16 | 2026-12-01 | 4단계 · 절차 3 (언제) | 최종으로 UX 확정을 하시겠습니까? (R003 Q1) | LI-QUK | | 확정 (2026-12-01, R003 Q1) |
| 17 | 2026-12-01 | 4단계 · 절차 3 순서 3 (UI 작업 줄, 함께 물음) | 요건 1 UI 작업 줄: 대상(추천 — C15 화면 표기 글자, C18 Info Box, C19 로딩 표시) / 대상 아님. 디자인 화면은 읽지 않았음을 알림 (R003 Q2) | LI-QUK | | 대상 아님 (2026-12-01, R003 Q2) |
| 18 | 2026-12-01 | 4단계 · 절차 3 순서 2 | 기계 검사를 한 번 더 검토할지 (C22를 절차 1 기계 검사 뒤에 고침, R003 Q1) | LI-QUK | | 검토함 (2026-12-01) — 기계 검사 통과, 더한 질문 대기 없음 |
| 19 | 2026-12-01 | 5단계 · `예외` (절차 2 순서 8) | Alert / Confirm 페이지 Confirm 표(4180:33206) Confirm_001 · 002 Case 칸이 3단계에서 고친 카탈로그 조건과 다름 — 고칠지 (5단계는 Menu (CID) 칸만 고침, Menu 칸에는 이미 LI-QUK 있음) (R003 Q1) | Alert / Confirm 페이지 4180:33215 · 4180:33232 | 고치지 않음 | |
| 20 | 2026-12-01 | 5단계 · `예외` (절차 1 순서 1 · 마침 점검) | DS-0023(work 20261130-정다예-run, 상태 결정)을 지금 종료할지 Run 작업이 닫을 때 종료할지 (R003 Q2) | DS-0023 | 상태 그대로 | |

## 이 작업의 논의 대상
<!-- 2 · 3 · 4단계가 논의 대상을 만들거나 결정 줄을 더할 때마다 한 줄. 5단계는 `결정`인 줄을 반영함 (아래 "쓰는 법"의 "이 작업의 논의 대상") -->

| 논의 대상 | 상태 (논의 중 / 결정) | 내용 한 줄 | 5단계 반영 |
| --- | --- | --- | --- |
| DS-0023 | 결정 | [Run] · [Quick Start] 때 Consumable Trolley 미감지면 LI-RUN-P (Run 작업의 결정) | 반영함 (2026-11-30, 요청자 요청으로 이 작업 2단계에서 POL-SMP-007 규칙 2 · consumable-storage 규칙 3에 반영) |

## 이 작업이 남긴 것

- 다른 화면의 반영 대기 항목: 없음 (영향 화면 없음. 언어셋 LID-RUN-014 · 042 표기 규칙을 쓰는 LI-RUN-01 · 02 · 02-01 · 03은 tobe 화면 MD가 이미 새 표기라 만들지 않음, 2026-12-01)
- 고친 카탈로그 줄: Confirm_001 — 발생 조건 「Quick Start 진행 중 [X] 선택 시」 → 「Quick Start [Cancel] 선택 시」 (C11) / Confirm_002 — 발생 조건 「[Run Start] 선택 시」 → 「[Run Start] · [Quick Start] 선택 시」 (C12) (`alert/alert-catalog.csv`, 사용 화면에는 이미 LI-QUK 있음)
