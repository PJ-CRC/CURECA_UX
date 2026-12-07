---
status: 끝남            # 진행 중 | 끝남 | 멈춤
requester: 서보경
menu: Dashboard(All)
cids: [TI-ADS, TI-ADS-P]
policies: []
cid_system:
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4710-56350 (작업방 `Dashboard-all_tobe(작업중)` 페이지)
test: false
basis_start: 2026-12-02 20:08 · history 8f668b856
basis: 2026-12-03 13:41 · history 94354f3bb
basis_versions:
  rules: CURECA 작업규칙 @2026-12-02 22:04
  policy: CURECA 정책서 @2026-12-03 10:57
  glossary: 기준데이터 @2026-12-03 13:30
  screens: 화면 정의서 @2026-12-03 13:38
  common_ux: Common UX (common-ux/comm-index.md) @2026-12-02 21:47
started: 2026-12-02
---
# 작업 기록: Dashboard(All) 메뉴를 asis에서 tobe로 옮겨 다시 그림 (케이스 3)

## 단계

| 단계 | 끝낸 날 | 마침 점검 | 남긴 것 |
| --- | --- | --- | --- |
| 1. 시작 · 요건 정의 | 2026-12-02 | 요청자 확인 (2026-12-02) | 겹치는 다른 작업: 없음 |
| 2. 근거 · 분석 | 2026-12-02 | 물을 것 없음 | 정책 수정 범위 없음 · 영향 화면 없음 · 질문 대기 Q1 · Q2 · 변경 확인 C1 ~ C9 |
| 3. 화면 설계 | 2026-12-02 | 기계 검사 통과 (2026-12-02) | 화면 MD 2 · Figma 섹션 2 · 케이스 1 (TI-ADS/Case) · 질문 대기 Q3 · Q4 · 변경 확인 C10 ~ C17 · 요청자 확인 6 |
| 4. 수정 · 확인 | 2026-12-03 | 통과 (2026-12-03) | UX 확정 (2026-12-03) · UI 확정 해당 없음 (요건 1 케이스 3 · UI 작업 줄 대상 아님) |
| 5. 완료 | 2026-12-03 | 통과 (2026-12-03) | 반영 |

이어서 작업할 곳: 5단계 · 끝남 (2026-12-03)

## 요청

- 요청 글: "dashboard(all) 메뉴 옮겨줘 / 이전 페이지: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-39155" (Workbench 요청 JKSB-R012, 서보경, 2026-12-02, 작업 페이지 `Dashboard-all_tobe(작업중)`)
- 무엇을 옮기는지: 같은 요청자의 앞선 「메뉴 옮겨줘」 요청(Test Status, 작업 기록 20261201-서보경-test-status 요청자 확인 1)에서 "케이스 3로 이동하는 것"이라고 답한 대로 케이스 3(기존 화면 다시 그리기)으로 봄 (Program Info 20261202-서보경-program-info와 같음)
- 공유 파일 없음. 이전 페이지 = `Dashboard-all_asis(작업중)` 페이지 (3543:39155)

## 요건 목록

### 요건 1. Dashboard(All) 메뉴의 기존 화면을 `Dashboard-all_tobe`에 다시 그림
- 요청 상태: 최초
- 경로 분기 기준 (근거) · 읽는 강도: 8 옮겨 다시 그림 (케이스 3) · 케이스 3 (다시 그리기)
- 지나가는 단계: 1 → 2 → 3 → 4 → 5
- UI 작업: 대상 아님 (확정 2026-12-03, 요청자 확인 8의 답 - C22 · C23은 UI 화면에 맞춘 것)

| 대상 화면 | 케이스 | 작업 대상 | 근거 |
| --- | --- | --- | --- |
| Dashboard(All) (TI-ADS) | 3 | O | |
| Edit Display Name Popup (TI-ADS-P) | 3 | O | |

- 짝 화면: IA에 짝 CID 없음 (두 화면 모두 T-IOS 단독, POL-COM-005 - 여러 대 CURECA는 T-IOS에서 관리)

작업이 지나가는 단계: 1 → 2 → 3 → 4 → 5

### 찾았지만 대상 아님

다른 화면 없음 (케이스 3 다시 그리기: 요청이 바꾸는 글자 · Common UX 규칙이 없음. 호출 관계로 찾은 화면은 Dashboard (TI-DAS) - TI-ADS #4 [Enter]로 이동하는 화면이고 이번 작업이 바꾸는 동작이 없어 넣지 않음. 호출되는 곳은 LNB)

### 영향 화면

없음 - 요청이 바꾸는 글자 · Common UX 번호 · 호출 관계가 없어 1단계에서 찾을 화면이 없음. 2단계에서 정책으로 찾은 것을 더함

## 읽은 화면

| 화면 (CID) | 읽은 것 (화면 MD / 기획 프레임 / 케이스 프레임 / 호출 화면) | Figma 링크 |
| --- | --- | --- |
| Dashboard(All) (TI-ADS) | 화면 MD (asis, 케이스 없음 · 참조 섹션 없음 - #11 "하단 이미지 참조"의 이미지가 추출에 없음, 요청자 확인 3) | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-39820 |
| Edit Display Name Popup (TI-ADS-P) | 화면 MD (asis, 케이스 없음 · 참조 섹션 없음) | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-39234 |

## 뒤 단계용 확인 항목(claude)

| # | 무엇 (절차 4번 순서 3 "뒤 단계로 넘김"의 1 ~ 5) | 관련된 곳 (CID · 디스크립션 번호) | 넘기는 곳 (2단계 / 3단계) | 이어진 번호 (Q · C · 논의 대상 ID / 근거로 풀림) |
| --- | --- | --- | --- | --- |
| 1 | 1. 기능 정의가 안 된 요소: #9 Instrument Status · #10 Instrument Info에서 값이 0인 칸을 화면은 `-`로 보임 - 디스크립션에 0일 때 표기가 없음 | TI-ADS #9 · #10 | 3단계 | C11 |
| 2 | 1. 기능 정의가 안 된 요소: 장비 카드의 순서(Index 순인지)가 디스크립션에 없음 | TI-ADS #1 · 장비 카드 | 3단계 | Q3 |
| 3 | 2. Alert · Confirm 보완 필요 지점: 이름을 바꾼 뒤 [Cancel]을 누르면 묻지 않고 닫힘("변경사항 저장되지 않음") - 다시 묻는 Confirm이 디스크립션에 없음 | TI-ADS-P #2 | 2단계 (Alert 카탈로그 · 정책 대조) | Q1 |
| 4 | 1. 기능 정의가 안 된 요소: #11 [전체화면 보기]의 전체 화면 모양(「하단 이미지 참조」)이 asis 화면 MD에 없음. 요청자가 asis 페이지에 이미지를 갖다 둠(UI 확정 뒤 UX 미반영분, 요청자 확인 5) - 3단계에서 그 이미지를 읽고 전체 화면 모드와 우측 상단 [X] 닫기 버튼을 보이는 케이스 하나를 만듦 (근거: 요청자) | TI-ADS #11 | 3단계 (케이스) | C10 (TI-ADS/Case Case 1, 근거: 요청자) |

- Module · Unit 이름 대조(케이스 3 순서 6): TI-ADS #10 Instrument Info의 Module 이름 8개(Sample Storage · Consumable Storage · Sample Pre-treatment · High-throughput Extraction · Flexible Extraction · PCR Setup · Plate Sealing · Universal PCR) 모두 `glossary/modules.csv`에 있음

## 대상 화면의 반영 대기 항목

| 묶음 (근거) | 화면 (CID) | 항목 ID | 변경 전 | 변경 후 | 반영 / 이번엔 안 함 / 제외 (바꾸지 않음) |
| --- | --- | --- | --- | --- | --- |
| 1 점검 발견 (오타 · 문법 · 화면) | Edit Display Name Popup (TI-ADS-P) | TI-ADS-P-R01 | 화면 이름 "Edit Display Nam Popup" | Edit Display Name Popup | 반영 (Q1, 안대로, 2026-12-02) |
| 1 점검 발견 (오타 · 문법 · 화면) | Edit Display Name Popup (TI-ADS-P) | TI-ADS-P-R02 | "Change how this instruments appears on your dashboard." | this instrument | 반영 (Q2, 안대로, 2026-12-02) |
| 1 점검 발견 (오타 · 문법 · 화면) | Edit Display Name Popup (TI-ADS-P) | TI-ADS-P-R03 | 값이 입력돼 있는데 글자 수가 "0 / 30" | 26 / 30 | 반영 (Q3, 안대로, 2026-12-02) |
| 1 점검 발견 (오타 · 문법 · 화면) | Dashboard(All) (TI-ADS) | TI-ADS-R02 | 장비명 형식이 디스크립션은 "CURECA (Index)", 화면은 "CURECA(1)", "CURECA #3" | GNB CURECA (1), 세 번째 카드 CURECA (3), 디스크립션 #1 그대로 | 반영 (Q4, 안대로, 2026-12-02) |
| 2 기준 자료 변경 (`glossary/status-values.csv` · 정책) | Dashboard(All) (TI-ADS) | TI-ADS-R03 | Not tested | Not Tested | 반영 (Q5, 안대로, 2026-12-02) |
| 2 기준 자료 변경 (`glossary/status-values.csv` · 정책) | Dashboard(All) (TI-ADS) | TI-ADS-R04 | 9 "지정된 4개의 상태값" | 9 「Module 상태 Ready · Running · Paused · Error 4개만 표시」 | 반영 (Q6, 안대로, 2026-12-02) |
| 2 기준 자료 변경 (`glossary/status-values.csv` · 정책) | Dashboard(All) (TI-ADS) | TI-ADS-R05 | 10 "사용 여부가 '사용' 상태인 Module" | 10 「Enabled인 Module」 | 반영 (Q7, 안대로, 2026-12-02) |
| 3 Claude가 안을 만든 항목 (`대기 (확인 필요)`) | Edit Display Name Popup (TI-ADS-P) | TI-ADS-P-R04 | Display Name 규칙(최대 30자, 빈 값 허용 여부, 누가 바꿀 수 있는지)이 정책에 없음 | #1에 「최대 30자. 비우고 저장하면 Display Name을 지우고 CURECA (Index)로 보임」, User Type 기존 그대로 (정책서는 고치지 않음) | 반영 (Q8, 안대로, 2026-12-02) |
| 3 Claude가 안을 만든 항목 (`대기 (확인 필요)`) | Dashboard(All) (TI-ADS) | TI-ADS-R01 | 0 "최대 3개 장비까지 보여지는 구조이며" 문장이 끊김 | 0에 「CURECA를 2대 이상 설치한 고객에게만 보이는 메뉴. 설치한 CURECA(최대 3대)를 장비 카드로 나란히 보여 줌」 | 반영 (Q9, 안대로, 2026-12-02) |

- 묶음 3의 Claude 안 (절차 5 질문 6으로 물음):
  - TI-ADS-P-R04: #1 Display Name에 「최대 30자. 비우고 저장하면 Display Name을 지우고 `CURECA (Index)`로 보임」을 적음, 바꿀 수 있는 User Type은 기존 화면 그대로(Service · Admin · User). 근거: POL-COM-005 정의(이름은 "CURECA (Index)" 또는 사용자가 정한 Display Name) · 기존 디스크립션 #1(최대 30자). 정책서에 따로 규칙을 만들지는 않음
  - TI-ADS-R01: #0에 「CURECA를 2대 이상 설치한 고객에게만 보이는 메뉴. 설치한 CURECA(최대 3대)를 장비 카드로 나란히 보여 줌」. 근거: POL-COM-005 정의(최대 3대 설치) · 규칙 1 · 2 - 3대를 넘는 경우는 없음

## 근거

**읽은 자료 목록**

| 요건 | 종류 | 자료 (ID · 파일) | 연결 근거 (왜 이 요건과 관련 있나) | 설계에 씀 (O / -) | 쓰는 화면 · 요소 | 설계에 쓸 규칙 (번호 · 문장, `-`면 쓰지 않는 이유) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 정책 | POL-COM-005 여러 대 CURECA 운영 | ① 정책 `cids`에 TI-ADS · TI-ADS-P | O | TI-ADS #0 · #1 · #3 · #4, TI-ADS-P #1 | 정의: 한 고객이 여러 대(최대 3대)를 설치 · CURECA 이름은 "CURECA (Index)" 또는 사용자가 정한 Display Name / 규칙 1: CURECA를 2대 이상 설치한 고객에게만 보임 / 규칙 2: 설치한 CURECA를 한 화면에 모아 요약해 보여 줌 (화면에는 최대 3대) / 규칙 4: [Enter]를 누르면 그 CURECA의 Dashboard로 이동하고 상단 CURECA 선택도 그 장비로 바뀜 |
| 1 | 정책 | POL-SMP-009 Today’s Orders와 검사 진행률 | ① 정책 `cids`에 TI-ADS | O | TI-ADS #2 총 Today’s Orders · #5 Today’s Orders · #6 Test Status | 정의: Orders = LIS로 받은 검체 수의 합, Pending = Ordered + Not Tested, In Progress = Ready + Running, Completed = Completed + Failed / 규칙 2: 총 Today’s Orders는 각 CURECA의 Today’s Orders를 더한 값 / 규칙 3: 진행률(%) = (완료 + 실패) ÷ 총 검사 수량 × 100 |
| 1 | 정책 | POL-TST-002 Test Cut-off Time | ① 정책 `cids`에 TI-ADS | O | TI-ADS #2 · #5 | 규칙 3: Today’s Orders의 "오늘"은 마지막 Test Cut-off Time부터 지금까지 |
| 1 | 정책 | POL-EQP-001 Hardware Status 구조 | ① 정책 `cids`에 TI-ADS · ③ 반영 대기 TI-ADS-R04 | O | TI-ADS #9 Instrument Status | 정의 표: 장비 모듈 상태 Not Initialized / Initializing / Ready / Running / Stopping / Pausing / Paused / Error - #9는 그 가운데 Ready · Running · Paused · Error 4개만 셈 (1단계 Q6 답) / 규칙 2: 어느 단계의 상태인지 함께 밝힘 ("장비 모듈 상태") |
| 1 | 정책 | POL-EQP-009 Management (Enabled 설정) | ① 정책 `cids`에 TI-ADS · ③ 반영 대기 TI-ADS-R05 | O | TI-ADS #10 Instrument Info | 정의: Enabled = Module의 사용 여부 - #10은 Enabled인 Module 수를 Type별로 셈 |
| 1 | 정책 | POL-EQP-002 | ④ POL-EQP-001 규칙 1이 가리킴 | - | | (장비 통합 상태를 정하는 규칙이라 Module 수를 세는 #9에 쓰이지 않음) |
| 1 | 장비 | `policy/modules/` 8개 (sample-storage · consumable-storage · sample-pretreatment · ht-extraction · flexible-extraction · pcr-setup · plate-sealing · universal-pcr) | ⑤ #10에 나오는 Module | - | | (관련 정책이 각 Module의 동작 규칙이라 Module 수만 보여 주는 #10에 쓰이지 않음. 이름은 modules.csv와 같음) |
| 1 | 기준데이터 | `glossary/status-values.csv` | ④ POL-EQP-001 · POL-SMP-009 `data` | O | TI-ADS #6 · #7 · #8 · #9 | Sample 상태 UI 표기 Not Tested / 재고 상태 Low · Insufficient / 폐기함/폐액통 상태 Almost Full · Full / 장비 모듈 상태 Ready · Running · Paused · Error |
| 1 | 기준데이터 | `glossary/modules.csv` | #10 Module 이름 대조 | O | TI-ADS #10 | Module UI 표기 8개 그대로 (Sample Storage · Consumable Storage · Sample Pre-treatment · High-throughput Extraction · Flexible Extraction · PCR Setup · Plate Sealing · Universal PCR) |
| 1 | 권한 표 | `policy/permission-matrix.csv` | 0번 User Type 확인 (케이스 3) | - | | (Menu (1) `Dashboard(All)` 줄이 없음 → Q2) |
| 1 | Alert 카탈로그 | `alert/alert-catalog.csv` | 뒤 단계용 확인 항목 3 (TI-ADS-P [Cancel]) | - | | (Popup에서 고친 뒤 [Cancel]에 묻는 Confirm 없음. Confirm_007 · 016은 메뉴 이탈, Confirm_035는 Assay Pack Import 전용 → Q1) |
| 1 | 논의 대상 | DS-0033 Orders는 검체 수로 셈 | `cids`에 TI-ADS | O | TI-ADS #2 · #5 | 종료 · 결정 (2026-12-01, 서보경): Orders는 LIS로 받은 검체 수 (고객 확인 전 내부 결정). TI-ADS #2 · #5는 「장비 Dashboard의 Today’s Orders와 동일」로 적어 바뀌는 문구 없음 |
| 1 | Common UX | COMM-5-t Text Field Type 1 Box Input (조건 줄) | TI-ADS-P #1 Display Name 필드 (정책 · 기준데이터에 입력 규칙 없음) | O | TI-ADS-P #1 | 글자 수 제한 표기와 함께 사용, Max 값은 SB 정의 (= 30자) · 오류 메시지는 SB 정의 · 라벨은 Popup 안에서 입력란을 쌓은 폼이면 필드 위 |
| 1 | Common UX | COMM-5-m Popup Type 1 Basic Popup (조건 줄) | TI-ADS-P 팝업 (정책 · 기준데이터에 팝업 규칙 없음) | O | TI-ADS-P | BG Dim · 화면 가운데 · 버튼 영역 항상 노출 · 케이스 2 입력 후 저장: 하단 취소(Outlined) + 저장(Filled) |

**관련 자료 없는 영역 · 요소**

| 화면 · 영역 · 요소 | 없는 것 (정책 / 기준데이터) | Common UX Type (COMM 번호 / 없음) | 2단계 처리 (C 번호 · Q 번호 / 3단계 요소 결정으로) |
| --- | --- | --- | --- |
| Dashboard(All) (TI-ADS) #11 [전체화면 보기] · 전체 화면 모드 | 정책 · 기준데이터 | 없음 | 3단계 요소 결정으로 (요청자가 asis 페이지에 둔 이미지로 케이스 하나, 뒤 단계용 확인 항목 4) |
| Dashboard(All) (TI-ADS) #9 · #10 값이 0인 칸 표기 | 정책 · 기준데이터 | 없음 | 3단계 요소 결정으로 (뒤 단계용 확인 항목 1) |
| Dashboard(All) (TI-ADS) 장비 카드 순서 | 정책 (POL-COM-005에 Index만 있고 순서 없음) | 없음 | 3단계 요소 결정으로 (뒤 단계용 확인 항목 2) |
| Edit Display Name Popup (TI-ADS-P) #1 입력 규칙 | 정책 · 기준데이터 | COMM-5-t Box Input | C9 (1단계 Q8 답) |

**대조**

| 요건 · 화면 · 요소 | 결과 | 근거 | 다음 |
| --- | --- | --- | --- |
| 1 · TI-ADS #0 메뉴 정의 | 기존 화면이 정책과 다름 (문장이 끊김) | POL-COM-005 정의 · 규칙 1 · 2, 반영 대기 TI-ADS-R01 (Q9) | C1 |
| 1 · TI-ADS #1 · GNB · 장비 카드 장비 이름 | 기존 화면이 정책과 다름 | POL-COM-005 정의 "CURECA (Index)", 반영 대기 TI-ADS-R02 (Q4) | C2 |
| 1 · TI-ADS #2 · #5 Today’s Orders | 정책에 있음 | POL-SMP-009 정의 · 규칙 2, POL-TST-002 규칙 3, DS-0033 | 3단계에서 정책 ID로 이음 |
| 1 · TI-ADS #4 [Enter] | 정책에 있음 | POL-COM-005 규칙 4 | 3단계에서 정책 ID로 이음 |
| 1 · TI-ADS #6 Test Status `Not tested` | 기존 화면이 정책과 다름 | `status-values.csv` Not Tested, 반영 대기 TI-ADS-R03 (Q5) | C3 |
| 1 · TI-ADS #6 진행률 | 정책에 있음 | POL-SMP-009 규칙 3 | 3단계에서 정책 ID로 이음 |
| 1 · TI-ADS #7 · #8 상태값 | 정책에 있음 (기준데이터와 같음) | `status-values.csv` | - |
| 1 · TI-ADS #9 Instrument Status | 기존 화면이 정책과 다름 (「지정된 4개」만 적힘) | POL-EQP-001, 반영 대기 TI-ADS-R04 (Q6) | C4 |
| 1 · TI-ADS #10 Instrument Info | 기존 화면이 정책과 다름 (「'사용' 상태」) | POL-EQP-009 정의 Enabled, 반영 대기 TI-ADS-R05 (Q7) | C5 |
| 1 · TI-ADS-P 화면 이름 | 기존 화면이 정책과 다름 (오타) | 반영 대기 TI-ADS-P-R01 (Q1) | C6 |
| 1 · TI-ADS-P 안내 문구 | 기존 화면이 정책과 다름 (문법) | 반영 대기 TI-ADS-P-R02 (Q2) | C7 |
| 1 · TI-ADS-P #1 글자 수 표시 | 기존 화면이 정책과 다름 (값과 글자 수가 안 맞음) | 반영 대기 TI-ADS-P-R03 (Q3), COMM-5-t 글자 수 제한 표기 | C8 |
| 1 · TI-ADS-P #1 Display Name 규칙 | 정책에 없음 → 1단계 Q8 답으로 디스크립션에만 적음 (정책서는 고치지 않음, 요청자 답) | POL-COM-005 정의, 반영 대기 TI-ADS-P-R04 (Q8) | C9 |
| 1 · TI-ADS-P 팝업 · 버튼 | Common UX와 같음 | COMM-5-m 케이스 2 | - |
| 1 · TI-ADS · TI-ADS-P 0번 User Type | 권한 표에 Dashboard(All) 줄 없음 | `permission-matrix.csv` | Q2 |
| 1 · TI-ADS-P #2 [Cancel] 다시 묻기 | Alert 카탈로그에 없음 | `alert-catalog.csv` | Q1 |

**정책 수정 범위**

없음 - TI-ADS-P Display Name 규칙은 1단계 Q8 답(정책서는 고치지 않음)대로 디스크립션에만 적음. 권한 표 Dashboard(All) 줄은 Q2 답을 받은 뒤 5단계에서 맞춤(템플릿 `user_type` 주석)

**용어 목록**

| 원래 표현 | 표준어 | 어디서 | 새 용어면 처리 | 찾은 때 (2단계 / 3단계) |
| --- | --- | --- | --- | --- |
| Not tested | Not Tested | TI-ADS #6 Test Status (화면 글자) | | 2단계 |
| 최초 진입 시 (Default를 뜻함) | Default | TI-ADS #1 "최초 진입 시 첫 번째 인덱스의 CURECA 장비가 기본 선택됨" | | 2단계 |
| 사용 여부가 '사용' 상태 | Enabled | TI-ADS #10 | | 2단계 |
| CURECA(1) · CURECA #3 | CURECA (1) · CURECA (3) | TI-ADS GNB · 세 번째 장비 카드 | | 2단계 |
| 팝업 | Popup | TI-ADS-P #0 · #2 · #3, TI-ADS #3 (팝업이 표시되며 → Popup 노출 : TI-ADS-P) | | 3단계 |
| 표시 (보여 준다는 뜻) | 노출 | TI-ADS #1 · #2 · #3 · #5 ~ #11 (16곳, 취소선 안 원문은 그대로) | | 3단계 |
| 장비 | Instrument (용어집 쓰지 않는 표현, 장비 통합 상태 제외) | TI-ADS · TI-ADS-P 디스크립션 여러 곳 (CURECA 장비) | 바꾸지 않고 요청자 확인 6으로 물음 (완료된 TI-DAS도 그대로 씀) | 3단계 |
| TIOS (LNB 로고) | 그대로 (로고 화면 글자, `terms.csv` T-IOS: TIOS는 문서 표기로 쓸 때만 쓰지 않음) | TI-ADS LNB | | 2단계 |

## 설계

### 화면별 작업
| T · L 한 쌍 | 따른 케이스 | 요건 번호 | 섹션 | 기획 프레임 | 상태 · 케이스 프레임 |
| --- | --- | --- | --- | --- | --- |
| Dashboard(All) (TI-ADS) · 짝 없음 | 3 | 1 | [TI-ADS](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4902-6) | [TI-ADS](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4906-190) | 다 그림 (2026-12-02) · [TI-ADS/Case](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4908-692) |
| Edit Display Name Popup (TI-ADS-P) · 짝 없음 | 3 | 1 | [TI-ADS-P](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4902-7) | [TI-ADS-P](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4910-692) | 다 그림 (2026-12-02) · 케이스 없음 |

- 그리기 메모: 메뉴 보드 `Dashboard(All)`(asis 보드에서 옮김) · 차수 보드 `2.1 2차`(asis 보드와 같은 값, 공통 4 모양) · 시스템 구분 `T-IOS - 2.1` · 기획 진행 표시 `검토 완료`, `✅ SB-Update : 2026.10.23 (검토 완료)`(asis `컨펌 완료`를 새 이름으로). 두 화면 모두 T-IOS 단독이라 L-IOS 줄 없음. 패널은 플러그인 꺼짐(`plugins` 0)이라 `tools/panel-direct.js` 줄 목록으로 직접 그림
- Common UX로 그린 것: Navigation/LNB(T-IOS (Multi), 열린 메뉴 없음, All Dashboard Selected) · Navigation/GNB(T-IOS (Multi), CURECA (1)) · Square Outlined S [Enter] ×3 (C14) · Floating Button Expand (#11) · Interface/Pencil_Outlined ×3 (C17) · TI-ADS-P Text Input(Top · M · Complete, Counter 26 / 30, C16) · Square Outlined L [Cancel] · Filled L [Save] (Popup 버튼 L, 원본 Cancel은 XL - C16 줄에 함께 적지 않고 크기 높이는 48로 같음)
- 따온 요소 안 인스턴스: 원격 사본을 Common UX 원본으로 바꿈 - Divider (Vertical ×6 · Horizontal ×3), layout/spacing 8 ×3, Status/Type=Running → Status/CURECA Running ×3 (C15, 옆 글 Running 지움), Status/Type=Error → Status Icon Base Error · Red ×3, Status/Type=Warning → Status Icon Base Warning · Orange ×3 (색은 원본 아이콘 색에 맞춰 고름 - 규칙에 없어 판단), Description Number는 SB-Components 원본으로
- 글꼴: 따온 요소의 Pretendard 글 9곳을 Inter로(같은 굵기)

### 컴포넌트 없이 그린 요소
| 요소 이름 (종류) | 하는 일 | 쓴 곳 (CID · 디스크립션 번호) | 어디서 (후보 ID / 신규로 만듦 / 기존 화면에서 따옴) | 원본 요약 (기존 화면에서 따옴만: 크기 · 모서리 · 줄 × 칸 · 도형 · 글자 · 인스턴스) | Figma 링크 |
| --- | --- | --- | --- | --- | --- |
| 콘텐츠 영역 바탕 (사각형) | 화면 콘텐츠 바탕 - 데이터 없는 틀 | TI-ADS (번호 없음) | 기존 화면에서 따옴 | 1701×1339, 모서리 0, 도형 1 · 글자 0 · 인스턴스 0 (`3543:39821`) | [TI-ADS](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4906-190) |
| 총 Today’s Orders 영역 (영역 틀 · 제목 · 요약 칸 4개) | 상태별 검체 수 합계 - Common UX에 없음 (가로로 놓인 상태별 수 칸. List Card(COMM-5-e)는 줄마다 항목명 · 값을 세로로 쌓아 담지 못함) | TI-ADS #2 | 기존 화면에서 따옴 | 1644×82, 제목 틀 1(글 1) + 칸 4 (362×52, 칸마다 글 2 · 아이콘 1), 인스턴스 0 (`3543:40439`) | [TI-ADS](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4906-190) |
| 장비 카드 바탕 3개 (사각형) | 장비 카드 바탕 - 데이터 없는 틀 | TI-ADS #3 ~ #12 | 기존 화면에서 따옴 | 534×1095 · 535×1095 · 534×1095, 도형 1씩 (`3543:39842` · `40041` · `40240`) | [TI-ADS](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4906-190) |
| 장비 카드 이름 (글자 3) | 카드 제목 - Common UX에 없음 (카드 제목 글자, comm-index에 Type 없음) | TI-ADS #3 | 기존 화면에서 따옴 | 글자 1씩 (`CURECA 1, Main building 2F` 239×23 · `CURECA 2, R&D building 5F` 231×23 · `CURECA #3` → `CURECA (3)` 139×23) | [TI-ADS](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4906-190) |
| Error · Warning 개수 (틀 3) | 카드 머리 Error · Warning 수 - Number Label로 바꿀 여지: 개수 숫자 (Number Badge는 색 Variant 없음) | TI-ADS #12 | 기존 화면에서 따옴 | 130×20, 칸 2(아이콘 1 · 글 1) + 구분선 1, 인스턴스 3 (Status Error · Warning → Status Icon Base, Divider) (`3543:39969` · `40168` · `40367`) | [TI-ADS](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4906-190) |
| Today’s Orders 카드 3개 (정보 칸) | 카드별 상태별 검체 수 - Common UX에 없음 (가로 4칸 수 요약, List Card는 세로 줄) | TI-ADS #5 | 기존 화면에서 따옴 | 466×113, 칸 4 × 글 2 (`3543:39844` · `40043` · `40242`) | [TI-ADS](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4906-190) |
| Test Status 카드 3개 (영역 틀 · 도넛 그림 · 요약) | 전체 배치 진행 요약 - Common UX에 없음 (진행률 도넛 · 집계, Progress Bar(COMM-5-n)는 단계 표시라 맞지 않음) | TI-ADS #6 | 기존 화면에서 따옴 | 466×381, 제목 줄(글 1 · 상태 1) + 본문 418×290 (도넛 · 글 14 · 구분선 3 · 간격 1), 인스턴스 Status/CURECA 1(C15) · Divider 3 · layout/spacing 1 (`3543:39900` · `40099` · `40298`) | [TI-ADS](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4906-190) |
| Inventory Status · Waste Bin/Bottle Status 카드 6개 (정보 칸) | 부족 재고 · 폐기함 상태 수 - List Card로 바꿀 여지: 항목명 · 값 2줄 (원본은 상태 색 글자 · 수 동그라미라 List Card 값 칸에 색 · 동그라미를 담지 못함) | TI-ADS #7 · #8 | 기존 화면에서 따옴 | 226×159, 제목 1 + 줄 2 (줄마다 글 2 · 동그라미 1) (`3543:39977` · `39992` · `40176` · `40191` · `40375` · `40390`) | [TI-ADS](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4906-190) |
| Instrument Status 카드 3개 (정보 칸) | Module 상태별 수 - Dot Label로 바꿀 여지: 점 (Frame/Instrument_Status Circle Icon Variant에 Ready · Paused 이름 없음) | TI-ADS #9 | 기존 화면에서 따옴 | 466×87, 제목 1 + 칸 4 (91×25, 점 1 · 글 2) (`3543:39866` · `40065` · `40264`) | [TI-ADS](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4906-190) |
| Instrument Info 카드 3개 (정보 칸) | Module Type별 Enabled 수 - List Card로 바꿀 여지: 항목명 · 값 (원본은 한 줄에 2쌍 × 4줄, List Card는 한 줄 1쌍이라 8줄로 바뀜) | TI-ADS #10 | 기존 화면에서 따옴 | 466×185, 제목 줄(글 2) + 줄 4 × 칸 2 (157×21, 칸마다 글 2) (`3543:40008` · `40207` · `40406`) | [TI-ADS](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4906-190) |
| 전체 화면 조각 (프레임) | Case 1-1 전체 화면 모습 - 요청자 요청 (asis 이미지), 안은 본 화면 콘텐츠 요소를 복제해 LNB · GNB 없이 놓고 Floating Button Close를 우측 하단에 둠 | TI-ADS/Case Case 1-1 | 신규로 만듦 (요청자 요청) | - | [TI-ADS/Case](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4908-692) |
| Dim (사각형) | Popup 뒤 화면을 가림 - 데이터 없는 틀 | TI-ADS-P (번호 없음) | 기존 화면에서 따옴 | 1919×819, #000 (원본 그대로 화면 높이보다 짧음), 도형 1 (`3543:39237`) | [TI-ADS-P](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4910-692) |
| Popup 틀 · 제목 · 안내 문구 (프레임 · 글자) | Popup 바탕과 제목 - COMM-5-m Popup 틀은 PC 컴포넌트 없음(데이터 없는 틀), Popup/Popup Middle Text는 Common UX 원본이 없어 떼어 냄(components.md 2026-12-01 요청자 결정과 같게) | TI-ADS-P #0 | 기존 화면에서 따옴 | 528×369, 제목 틀 576×28(글 1) · 안내 글 455×22, 안의 입력란 · 버튼은 Common UX로 바꿔 넣음 (`3543:39238`) | [TI-ADS-P](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4910-692) |

### 근거로 풀린 것
| 질문 | 푼 근거 |
| --- | --- |
| #9 · #10 값이 0인 칸 표기 (뒤 단계용 확인 항목 1) | 기존 화면에 '-'로 보임 → C11 |
| #11 [X] 버튼 페이드인 · 페이드아웃 | COMM-5-c Type 4 Expand Button 조건 (요청자 이미지 설명 글과 같음) → `공통 UX 참고`로만 적음 |

### 찾은 것
- 화면 MD 요약과 원본이 다른 곳: 요청자가 asis 페이지에 둔 전체 화면 이미지(`4887:21335`)는 모니터 목업 안의 UI 디자인 그림이고 [X]가 우측 하단 Floating Button임 (기존 디스크립션은 우측 상단) → C10
- 원본 그대로 둔 곳: TI-ADS-P Dim이 1919×819로 화면 높이(1080)보다 짧음, Popup 틀(528) 안 제목 줄이 576으로 틀보다 넓음 - 원본 값 그대로 따옴(마침 점검 14 · 16)
- 반영 대기 TI-ADS-R04 「변경 후」의 「4개만 표시」는 용어 점검으로 「4개만 노출」로 씀(C4 기계 검사는 뜻이 같아 통과로 봄)
- 4단계 (2026-12-03): 요청자 확인 6의 답(장비 → Instrument)은 3단계에서 용어 목록대로 바꾼 글과 같은 용어 정리라 빨간 표시를 하지 않음(C21, 업데이트 메모 -). Q3 · Q4의 답으로 더하거나 바꾼 줄(#0 노출 순서 · #12)은 빨간색. 용어집 표준어 「장비 모듈 상태」(#9)와 기존 원본 취소선 글은 그대로 둠
- 4단계 (2026-12-03, 요청자 확인 9 · 10의 답 → C22 · C23): 「컴포넌트 없이 그린 요소」의 Instrument Status 카드 3개 · Instrument Info 카드 3개를 요청자가 준 UI 화면(`4965:8956`, `Dashboard-all_asis` 페이지)과 비슷하게 한 카드로 묶음 - Instrument Status 카드(`4906:359` · `4906:562` · `4906:765`, Case 1-1 `4908:761` · `4908:963` · `4908:1165`)에 타이틀 `Instrument Status&Info` · 오른쪽 단위 글 `(Instrument Unit : ea)`(Info 카드에서 옮김), 상태 줄을 테두리 틀(`status box`, #E6E8F3 1px · 모서리 8 · 위아래 8, 가운데 정렬, 칸 사이 24 → 16)에 넣고, Info 카드의 Module 줄 4개를 아래로 옮긴 뒤 Info 카드를 지움. 카드 높이는 두 카드가 차지하던 자리(287) 그대로. 번호 표시 (10)은 Module 줄 왼쪽 위로 옮김. UI 화면은 디자인 화면이지만 요청자가 「이 부분만 UI와 비슷하게」라고 해서 따름. 패널 9 · 10행은 빨간 줄을 행 안 글에 직접 더함(채우기 작업은 행을 새로 만드는 도구라 이미 있는 행 글 두 곳만 고침)
- 4단계 검토 질의 1 · 2 (2026-12-03, C24 · C25): Case 1-1 조각(`4908:695`)을 1920×1080으로 줄이고 콘텐츠가 화면을 채우게 다시 배치함 - 2009×1130(16:9)에서 여백 16 · 카드 사이 12 · Instrument 카드 651(블록 583, Inventory · Waste 284)로 넓히고(안쪽 틀은 FILL), 세로 간격을 줄이고 Instrument Status&Info 카드는 내용 높이(235)로 둔 뒤 조각 전체를 0.956배로 맞춤(번호 표시 (11)은 원래 크기). 케이스 프레임 높이 1599 → 1397. 패널 9 · 10 · 11행 · 케이스 설명 글은 행 안 글을 직접 다시 씀(이미 있는 행)
- 규칙에 없어 판단한 곳: 3단계 시작 때 tobe 화면 MD 두 개가 이미 채워져 있었음(앞 세션이 기록 없이 씀, 2026-12-02 20:35). 결과물 기준으로 이어 씀. 용어 목록대로 바꾼 글(최초 진입 시 → Default, 팝업 → Popup)은 변경 확인이 아니라서 빨간 표시를 지움(`flow/3-design-case3.md` 3-2)

## 질문 대기

| 번호 (Q) | 질문 | 관련된 곳 (CID · 디스크립션 번호) | 논의 대상 | T · L 같음 | 풀린 날 · 어떻게 |
| --- | --- | --- | --- | --- | --- |
| Q1 | 이름을 고친 뒤 [Cancel]을 누를 때 다시 묻는 Confirm (기존: 묻지 않고 닫힘, 변경사항 저장 안 됨 / Alert 카탈로그에 팝업용 Confirm 없음 - Confirm_007 · 016은 메뉴 이탈용) 먼저 그림: 기존 | Edit Display Name Popup (TI-ADS-P) #2 | | 단독 | 2026-12-03 · 기존대로 묻지 않고 닫음 (화면 바뀌지 않음) |
| Q2 | 0번 User Type (권한 표 `permission-matrix.csv`에 Dashboard(All) 줄 없음. 기존 화면 Service · Admin · User, TI-ADS-P 이름 바꾸기는 1단계 Q8 답으로 기존 그대로) 먼저 그림: 기존 | Dashboard(All) (TI-ADS) #0 · Edit Display Name Popup (TI-ADS-P) #0 | | 단독 | 2026-12-03 · 기존대로 Service · Admin · User (화면 바뀌지 않음, 권한 표는 5단계에서 맞춤) |
| Q3 | 장비 카드 노출 순서 (기존 디스크립션에 없음, 기존 화면은 CURECA 1 · 2 · (3) 순서로 보여 Index 오름차순으로 씀 · 정책 POL-COM-005에 순서 없음) 먼저 그림: 기존 화면 | Dashboard(All) (TI-ADS) #0 | | 단독 | 2026-12-03 · 요청자가 입력한 순서 그대로 (프로세스별 순서로 입력한 것이라 다시 정렬하지 않음) → C19 · 검토 질의 4로 고침: CURECA Index 순서 → C27 |
| Q4 | 장비 카드 머리 Error · Warning 개수가 무엇을 세는지 (기존 디스크립션에 번호 · 설명 없음 - 번호 (12)를 새로 붙이고 화면에 보이는 것만 씀) 먼저 그림: 기존 화면 | Dashboard(All) (TI-ADS) #12 | | 단독 | 2026-12-03 · CURECA마다 Open인 Error · Warning 개수, 그 CURECA를 골라 들어가면 GNB의 Error · Warning 개수와 같음 → C20 |

## 변경 확인

| 번호 (C) | 기존 화면 | 바꿔 그린 것 | 화면 표기 글자 (기존 → 새) | 관련된 곳 (CID · 디스크립션 번호) | 근거 | T · L 같음 | 업데이트 메모 (O / -) | 확인한 날 · 답 (맞음 / 되돌림) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| C1 | #0 「최대 3개 장비까지 보여지는 구조이며」(끊긴 문장) | #0에 「CURECA를 2대 이상 설치한 고객에게만 보이는 메뉴. 설치한 CURECA(최대 3대)를 장비 카드로 나란히 보여 줌」 (POL-COM-005, 반영 대기 TI-ADS-R01) | | TI-ADS #0 | POL-COM-005 정의 · 규칙 1 · 2, 1단계 Q9 | 단독 | - | 맞음 (기계 검사, 2026-12-02) |
| C2 | GNB `CURECA(1)`, 세 번째 장비 카드 `CURECA #3` | `CURECA (1)` · `CURECA (3)`, 디스크립션 #1 "CURECA (Index)" 그대로 (반영 대기 TI-ADS-R02) | CURECA(1) → CURECA (1) · CURECA #3 → CURECA (3) | TI-ADS GNB · #1 · 장비 카드 | POL-COM-005 정의, 1단계 Q4 | 단독 | - | 맞음 (기계 검사, 2026-12-02) |
| C3 | Test Status `Not tested` | `Not Tested` (반영 대기 TI-ADS-R03) | Not tested → Not Tested | TI-ADS #6 | `status-values.csv`, 1단계 Q5 | 단독 | - | 맞음 (기계 검사, 2026-12-02) |
| C4 | #9 「지정된 4개의 상태값만 표시」 | 「장비 모듈 상태 Ready · Running · Paused · Error 4개만 표시」 (반영 대기 TI-ADS-R04) | | TI-ADS #9 | POL-EQP-001, 1단계 Q6 | 단독 | - | 맞음 (기계 검사, 2026-12-02) |
| C5 | #10 「사용 여부가 '사용' 상태인 Module」 | 「Enabled인 Module」 (반영 대기 TI-ADS-R05) | | TI-ADS #10 | POL-EQP-009, 1단계 Q7 | 단독 | - | 맞음 (기계 검사, 2026-12-02) |
| C6 | 화면 정보 화면 이름 `Edit Display Nam Popup` | `Edit Display Name Popup` (반영 대기 TI-ADS-P-R01) | | TI-ADS-P 화면 정보 | 오타, 1단계 Q1 | 단독 | - | 맞음 (오타, 2026-12-02) |
| C7 | 안내 문구 `Change how this instruments appears on your dashboard.` | `this instrument` (반영 대기 TI-ADS-P-R02) | Change how this instruments appears on your dashboard. → Change how this instrument appears on your dashboard. | TI-ADS-P 안내 문구 | 영어 문법, 1단계 Q2 | 단독 | - | 맞음 (오타, 2026-12-02) |
| C8 | #1 값이 있는데 글자 수 `0 / 30` | `26 / 30` (입력값 「CURECA 1, Main building 2F」 26자, 반영 대기 TI-ADS-P-R03) | | TI-ADS-P #1 | COMM-5-t 글자 수 제한 표기, 1단계 Q3 | 단독 | - | 맞음 (기계 검사, 2026-12-02) |
| C9 | #1 「최대 30자까지 입력 가능」만 있음 | #1에 「최대 30자. 비우고 저장하면 Display Name을 지우고 CURECA (Index)로 보임」, 바꿀 수 있는 User Type은 기존 그대로 (반영 대기 TI-ADS-P-R04) | | TI-ADS-P #1 | POL-COM-005 정의, COMM-5-t, 1단계 Q8 | 단독 | O | 맞음 (기계 검사, 2026-12-02) |
| C10 | #11 「전체 화면 모드에서는 우측 상단의 [X] 버튼」, 전체 화면 모양은 「하단 이미지 참조」(이미지 없음) | [X] 위치 우측 상단 → 우측 하단 Floating Button, 전체 화면 모습을 Case 1로 그림 (요청자가 asis 페이지에 둔 이미지 · COMM-5-c Type 4 Expand Button) | | TI-ADS #11 · TI-ADS/Case Case 1 | 요청자 (2026-12-02 이미지, 요청자 확인 5), COMM-5-c Type 4 | 단독 | O | 맞음 (2026-12-03) |
| C11 | #9 · #10 값이 0인 칸 표기 정의 없음 (화면은 '-') | #9 · #10에 「집계 값이 0이면 '-' 노출」 | | TI-ADS #9 · #10 | 기존 화면 (뒤 단계용 확인 항목 1) | 단독 | - | 맞음 (기존 화면, 2026-12-02) |
| C12 | 장비 카드 머리 Error · Warning 개수에 번호 · 디스크립션 없음 | 번호 (12) Error · Warning 개수 추가, 화면에 보이는 것만 씀 | | TI-ADS #12 | 기존 화면 (`reference-rules/description.md` 4절 "빠짐없이") | 단독 | - | 맞음 (기존 화면, 2026-12-02) |
| C13 | #11 · TI-ADS-P #0 · #1에 `공통 UX 참고` 없음 | `공통 UX 참고 : COMM-5-c` (#11) · `COMM-5-m` (TI-ADS-P #0) · `COMM-5-t` (TI-ADS-P #1) 추가 | | TI-ADS #11, TI-ADS-P #0 · #1 | Common UX (`flow/3-design.md` 공통 3-3) | 단독 | - | 맞음 (Common UX, 2026-12-02) |
| C14 | #4 [Enter] 둥근 글자 버튼 (원본 틀 97×27) | Square Button Outlined S (너비 97, 높이 32) | | TI-ADS #4 | COMM-5-c Type 1 (카드 머리의 다른 화면 이동 → Outlined · S) | 단독 | - | 맞음 (2026-12-03) |
| C15 | #6 Test Status 머리 Running 아이콘 + 글 | 상태 Text Label (Status/CURECA Running) 하나로 | | TI-ADS #6 | COMM-5-j Type 2, `glossary/status-values.csv` 장비 통합 상태 | 단독 | - | 맞음 (2026-12-03) |
| C16 | TI-ADS-P #1 입력란 (프레임, 글자 수 표시 입력란 오른쪽 아래 글) | Text Input (Label Top · Size M · Complete, 글자 수 표시는 컴포넌트 Counter 자리 = 입력란 아래) | | TI-ADS-P #1 | COMM-5-t Type 1 Box Input | 단독 | - | 맞음 (2026-12-03) |
| C18 | 카드 1만 블록 위치가 어긋남 (Test Status y 355 · Inventory · Waste Bin/Bottle 757 · Instrument Status 936, 카드 2 · 3은 370 · 764 · 938), 카드 3 Inventory Status 높이 162 (나머지 159) | 카드 1의 세 블록을 카드 2 · 3 자리로 내림(+15 · +7 · +2, 번호 표시 (6) ~ (9) · 라벨 C15도 함께), 카드 3 Inventory 높이 159 - 본 화면과 Case 1-1 조각 모두 | | TI-ADS #6 ~ #9 · TI-ADS/Case Case 1-1 | 요청자 (2026-12-02 채팅 「맞춰줘」, 원본의 어긋남) | 단독 | - | 맞음 (2026-12-02) |
| C17 | #3 수정 아이콘 12×12 | Interface/Pencil_Outlined 원본 크기 | | TI-ADS #3 | Common UX 아이콘 (`flow/3-design.md` 마침 점검 7 - 아이콘은 원본 크기) | 단독 | - | 맞음 (2026-12-03) |
| C19 | #0 장비 카드 노출 순서 정의 없음 (3단계에서 기존 화면대로 Index 오름차순으로 씀) | #0 Instrument 카드 노출 순서 : 사용자가 입력한 CURECA 순서 그대로 (왼쪽부터, 다시 정렬하지 않음) | | TI-ADS #0 | Q3의 답 | 단독 | O | 맞음 (2026-12-03) |
| C20 | #12 「해당 CURECA 장비의 Error 개수 · Warning 개수 노출」 | #12 「상태가 Open인 Event의 Error 개수 · Warning 개수」 · 「그 CURECA를 골라 들어가면 GNB의 Error · Warning 개수와 같음」 | | TI-ADS #12 | Q4의 답 | 단독 | O | 맞음 (2026-12-03) |
| C21 | 디스크립션의 「장비」 (용어집 쓰지 않는 표현) | 「Instrument」 (장비 카드 → Instrument 카드, 장비명 → Instrument 이름 등. 용어집 표준어 「장비 모듈 상태」는 그대로) | | TI-ADS #0 · #1 · #3 · #4 · #5 · #6 · #7 · #8 · #10 · #12, TI-ADS-P #0 | 요청자 확인 6의 답, `glossary/terms.csv` Instrument | 단독 | - | 맞음 (2026-12-03) |
| C22 | #9 Instrument Status · #10 Instrument Info 카드 따로 (타이틀 둘, 단위는 Instrument Info 타이틀 오른쪽) | 두 카드를 한 카드로 묶음 - 타이틀 `Instrument Status&Info` 하나 · 오른쪽 단위, 위에 장비 모듈 상태 줄(테두리 틀 안, 가운데 정렬) · 아래 Module Type별 수 (요청자가 준 UI 화면 `4965:8956`과 비슷하게) - 본 화면 카드 3개와 Case 1-1 조각 모두 | Instrument Status · Instrument Info → Instrument Status&Info | TI-ADS #9 · #10 · TI-ADS/Case Case 1-1 | 요청자 확인 9의 답 (DB 글자 · UI 화면대로) | 단독 | O | 맞음 (2026-12-03) |
| C23 | #10 단위 `(Unit: ea)` | `(Instrument Unit : ea)` (묶은 카드 타이틀 오른쪽) | (Unit: ea) → (Instrument Unit : ea) | TI-ADS #10 · TI-ADS/Case Case 1-1 | 요청자 확인 10의 답 (DB 글자) | 단독 | O | 맞음 (2026-12-03) |
| C24 | Case 1-1 전체 화면 조각 1920×1282 - 콘텐츠(1644 너비)가 가운데에 있고 좌우 · 아래에 빈 여백 | 브라우저 전체 화면 모드처럼 1920×1080(16:9) 조각을 콘텐츠가 채움: 여백 16 · 카드 사이 12, Instrument 카드 너비를 화면에 맞춰 넓힘(안쪽 블록도 함께), 세로 간격을 줄여 한 화면에 들어오게 한 뒤 조각 전체를 0.956배로 맞춤. [X] Floating Button은 우측 하단 24 | | TI-ADS/Case Case 1-1 | 검토 질의 1 | 단독 | O | 맞음 (2026-12-03) |
| C25 | #11 「콘텐츠 영역이 전체 화면으로 확대되어 노출」 · Case 1-1 설명 같은 글, #9 · #10 (C22 · C23 때 더한 줄) | #11 · Case 1-1: 「브라우저 전체 화면 모드로 전환, LNB · GNB 없이 콘텐츠 영역(총 Today’s Orders · Instrument 카드)만 화면 전체에 맞춰 노출」 · 「[X] 버튼 클릭 시 전체 화면 모드를 끝내고 기존 화면으로 복귀」로 다시 씀. #9 · #10 더한 줄을 짧게 고쳐 씀(#9 영역 위쪽 테두리 틀, #10 영역 아래쪽 · 타이틀 오른쪽 단위) | | TI-ADS #9 · #10 · #11 · TI-ADS/Case Case 1-1 | 검토 질의 2 | 단독 | O | 맞음 (2026-12-03) |
| C26 | 디스크립션의 빨간 취소선 문구 5곳 (이번 작업에서 지운 글: #0 「최대 3개 장비까지 보여지는 구조이며」 · #9 「지정된 4개의 상태값만 표시하며, 각 상태값에 해당하는 Module 수를 집계하여 표시」 · #10 「사용 여부가 '사용' 상태인」 · #11 「클릭 시 콘텐츠 영역이 전체 화면으로 확대되어 노출 (상세 UI는 하단 이미지 참조)」 · 「전체 화면 모드에서는 우측 상단의 [X] 버튼을 통해 기존 화면으로 복귀 가능」) | 취소선 문구를 디스크립션에서 지움 (바뀐 글의 빨간색은 그대로) | | TI-ADS #0 · #9 · #10 · #11 | 검토 질의 3 | 단독 | - | 맞음 (2026-12-03) |
| C27 | #0 「Instrument 카드 노출 순서 : 사용자가 입력한 CURECA 순서 그대로 (왼쪽부터, 다시 정렬하지 않음)」 (C19) | 「Instrument 카드 노출 순서 : CURECA Index 순서 (왼쪽부터 오름차순)」 | | TI-ADS #0 | 검토 질의 4 | 단독 | O | 맞음 (2026-12-03) |
| C28 | #12 「해당 CURECA Instrument에서 상태가 Open인 Event의 Error 개수 · Warning 개수 노출」 (C20 · C21에서 「Instrument」로 씀) | #12 「해당 CURECA 전체(장비 통합) 기준으로 상태가 Open인 Event의 Error 개수 · Warning 개수 노출 (Module별 개수가 아님)」 | | TI-ADS #12 | 검토 질의 5 | 단독 | - | 맞음 (2026-12-03) |
| C29 | 디스크립션의 빨간 글 (변경 확인 · 질문 대기의 답으로 바뀐 글: TI-ADS #0 · #9 · #10 · #11 · #12 · TI-ADS/Case Case 1-1 설명, TI-ADS-P #0 · #1) | 빨간색을 검정(행의 기본 글색)으로 바꿈 - 글은 그대로 | | TI-ADS #0 · #9 ~ #12 · TI-ADS/Case Case 1-1 · TI-ADS-P #0 · #1 | 검토 질의 6 | 단독 | - | 맞음 (2026-12-03) |
| C30 | 디스크립션에서 CURECA 한 대(여러 Module을 묶은 장비 전체)를 부르는 말: 「CURECA Instrument」 · 「각 Instrument」 · 「선택한 Instrument」 · 「Instrument 이름」 · 「(CURECA) Instrument Dashboard」 · #12 「CURECA 전체(장비 통합)」 · TI-ADS-P 「CURECA 전체 Instrument」 | 「CURECA 통합 장비」(「Instrument Dashboard의」 → 「CURECA 통합 장비 Dashboard의」, 「CURECA Instrument Dashboard에」 → 「CURECA 통합 장비의 Dashboard에」). 화면 라벨(Instrument Status&Info · Instrument Status · Instrument Info · Instrument Unit)과 카드 이름 「Instrument 카드」는 그대로. 글색은 C29대로 검정 | | TI-ADS #0 · #1 · #2 · #3 · #4 · #5 · #6 · #7 · #8 · #10 · #12, TI-ADS-P #0 | 요청자 확인 17의 답, `glossary/terms.csv` CURECA 통합 장비 | 단독 | - | 맞음 (2026-12-03) |
| C31 | 디스크립션의 카드 이름 「Instrument 카드」 (C30에서 그대로 둠) | 「CURECA 통합 장비 카드」 (화면 MD 「화면에 넣은 값」 표의 같은 말도) | | TI-ADS #0 · #11 · TI-ADS/Case Case 1-1 | 요청자 확인 18의 답 | 단독 | - | 맞음 (2026-12-03) |
| C32 | #6 Test Status 시간 값 `7 h 51 m` · `14 h 55 m` (숫자 · 단위 띄어 씀) | 언어셋 DB 표기(LID-TMG-028 `00h 00m`)대로 `07h 51m` · `14h 55m` - 본 화면 카드 3개와 Case 1-1 조각 모두 | 7 h 51 m → 07h 51m · 14 h 55 m → 14h 55m (표기 `00h 00m`) | TI-ADS #6 · TI-ADS/Case Case 1-1 | 요청자 확인 21의 답 | 단독 | O | 맞음 (2026-12-03) |

## 검토 질의

| 번호 | 받은 날 | 출처 (요청자 · 고객 UX 검토 · 고객 UI 검토) | 질의 | 관련된 곳 (CID · 디스크립션 번호) | 처리 | 처리한 날 |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 2026-12-03 | 요청자 (R012) | Case 전체 화면 보기를 브라우저 전체 화면 모드처럼 그림 - 빈 여백 없이 모니터 비율로 | TI-ADS/Case Case 1-1 | 고침 (C24) | 2026-12-03 |
| 2 | 2026-12-03 | 요청자 (R012) | 그 뒤 디스크립션을 다시 검토해 명료하게 다시 씀 | TI-ADS #9 · #10 · #11 · TI-ADS/Case Case 1-1 | 고침 (C25) | 2026-12-03 |
| 3 | 2026-12-03 | 요청자 (R012) | 디스크립션 취소선을 지움 (작업규칙 `flow/3-design-case3.md` 3-2 「바뀐 글 표시」는 제거 문구를 빨간 취소선으로 남기게 함 - 요청대로 이 화면만 지우고, 같은 주제의 논의 대상 DS-0036 논의 기록에 남김) | TI-ADS #0 · #9 · #10 · #11 | 고침 (C26) | 2026-12-03 |
| 4 | 2026-12-03 | 요청자 (R012) | #0 카드 노출 순서는 CURECA Index 순서 - 「사용자가 입력한 순서」라는 정의는 없음 (Q3 답을 잘못 옮긴 것을 고침) | TI-ADS #0 | 고침 (C27) | 2026-12-03 |
| 5 | 2026-12-03 | 요청자 (R012) | #12는 CURECA 통합 장비의 Error · Warning 개수 - 「Instrument」라고 쓰니 Module의 Warning 값으로 읽힘 | TI-ADS #12 | 고침 (C28) | 2026-12-03 |
| 6 | 2026-12-03 | 요청자 (R012) | 디스크립션 빨간색을 지움 (작업규칙 케이스 3 「바뀐 글 표시」와 다름 - 요청대로 이 작업 화면만, DS-0036 논의 기록에 남김) | TI-ADS · TI-ADS/Case · TI-ADS-P 디스크립션 | 고침 (C29) | 2026-12-03 |
| 7 | 2026-12-03 | 요청자 (R012) | 용어집에서 CURECA 장비 전체를 부르는 말을 「CURECA Instrument」로 하기로 했는지 (용어집: Instrument = CURECA 장비 · CURECA = 장비 이름, 「CURECA Instrument」는 없음 - C21 때 「CURECA 장비」를 바꿔 쓴 말) | TI-ADS #0 · #1 · #2 · #3 · #4 · #5 · #6 · #7 · #8 · #10 | 고침 (요청자 확인 17의 답: 「CURECA 통합 장비」를 용어집에 올리고 바꿈 → C30) | 2026-12-03 |

## 언어셋

(4단계 절차 4, 2026-12-03. 언어셋 DB는 읽기만 함 - 5단계 절차 2 순서 5에서 고침. 공통 글자 규칙으로 표를 훑어 다른 글자 없음. GNB · LNB 공통 영역 글자(Event · Instrument · Shut Down · Admin · User)는 보지 않음)

| 변경 상태 | CID · 출처 | Language ID | English (변경은 변경 전 → 변경 후) | 번역 대상 (O / - 이유) | 언어셋 DB 대조 |
| --- | --- | --- | --- | --- | --- |
| 신규 | TI-ADS 화면 6 | LID-DAS-019 | Not Tested (C3, 기존 Not tested는 언어셋 DB에 없음) | O | 있음 |
| 신규 | TI-ADS-P 화면 안내 문구 | LID-DAS-034 | Change how this instrument appears on your dashboard. (C7, 기존 instruments는 언어셋 DB에 없음) | O | 있음 |
| 변경 | TI-ADS 화면 9 · 10 | LID-DAS-008 · LID-EVT-032 (기준 밖: Dashboard TI-DAS · Event History TI-EVT-01-P) | Instrument Status · Instrument Info → Instrument Status&Info (C22) | O | 있음 (LID-DAS-036) |
| 변경 | TI-ADS 화면 10 ((Instrument Unit : ea)) | LID-EVT-013 (기준 밖: Event History 등 Unit) | Unit → Instrument Unit (C23, 기존 (Unit: ea)) | O | 있음 (LID-DAS-037) |
| DB 맞춤 (CID 추가) | TI-ADS 화면 10 | LID-EVT-048 · LID-EVT-049 · LID-EVT-050 · LID-EVT-051 · LID-EVT-052 · LID-SPT-026 · LID-SPT-032 · LID-EVT-053 (Dashboard 메뉴 파일) | 8개 (Module 이름) | DB 그대로 | 있음 |
| 신규 | TI-ADS 화면 6 (Elapsed · Estimated Total 값) | LID-TMG-028 | 00h 00m (C32, 기존 7 h 51 m 표기는 언어셋 DB에 없음 - 요청자 확인 21 「DB 글자로」, 화면 표기 글자 표에 줄 더함) | O | 있음 |

**새로 넣을 줄**: 없음 (모든 줄이 언어셋 DB에 있음)

- 바뀌지 않은 37줄(TI-ADS 33, Module 이름 8개 포함 · TI-ADS-P 4)과 신규 3줄(LID-TMG-028은 요청자 확인 21 답 뒤 더함)은 화면 MD 표에 Language ID를 채움, 변경 2줄은 5단계에서 채움. C2(CURECA 이름 표기)는 장비 이름 · 값이라 화면 표기 글자 표에 없음
- UI팀에 넘길 것: 만들지 않음 (요건 1이 케이스 3이고 UI 작업 줄 「대상 아님」, 절차 4 순서 5)

## 요청자 확인

| # | 생긴 날 | 단계 · 절차 (질문 번호 또는 `예외`) | 물은 것 | 관련된 곳 (CID · 디스크립션 번호 · Language ID) | 답을 받을 때까지 둔 모습 (예외 질문만) | 답 (날짜) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 2026-12-02 | 1단계 · 절차 5 (질문 6, 묶음 1 · 2 항목, R012 Q1 ~ Q7) | 반영 대기 항목마다 바뀔 글을 넣을지: 화면 이름 오타 · 안내 문구 문법 · 글자 수 표시 · 장비명 형식 · Not Tested · #9 상태값 4개 · #10 Enabled | TI-ADS-P-R01 · R02 · R03, TI-ADS-R02 · R03 · R04 · R05 | | Q1 ~ Q7 모두 안대로 넣음 (2026-12-02) |
| 2 | 2026-12-02 | 1단계 · 절차 5 (질문 6, 묶음 3 Claude 안, R012 Q8 · Q9) | Display Name 규칙 · #0 끊긴 문장의 Claude 안을 넣을지 | TI-ADS-P-R04, TI-ADS-R01 | | Q8 · Q9 안대로 넣음 (2026-12-02) |
| 3 | 2026-12-02 | 1단계 · 절차 4 (asis 추출 빠짐, R012 Q10) | TI-ADS #11 [전체화면 보기] 디스크립션이 가리키는 「하단 이미지」가 asis 화면 MD에 없음 - 추출해 더할지 | TI-ADS #11 | | 답 없음 (Q10 빠짐) → 다시 물음 (2026-12-02) |
| 4 | 2026-12-02 | 1단계 · 절차 5 (질문 7, R012 Q11) | 요건 목록과 흐름대로 진행할지 (2단계로 넘어갈지 함께) | 요건 1 | | 답 없음 (Q11 빠짐) → 다시 물음 (2026-12-02) |
| 5 | 2026-12-02 | 1단계 · 절차 4 · 5 (3 · 4번 줄 다시, R012 Q10 · Q11) | 3번 줄(asis 이미지 추출) · 4번 줄(요건 목록대로 진행, 2단계로)을 다시 물음 | TI-ADS #11, 요건 1 | | Q10: 요청자가 asis 페이지에 이미지를 갖다 둠(UI 확정 뒤 UX에 반영하지 않아 생긴 것) - 닫기 [X] 버튼이 있다는 것을 케이스 예시 하나로 만들어 넣어 달라 · Q11: 나머지는 그대로 진행 (2026-12-02) |

| 6 | 2026-12-02 | 3단계 · 절차 3 (예외, R012 Q5) | 디스크립션의 「장비」(용어집 쓰지 않는 표현, 표준어 Instrument)를 바꿀지 - 완료된 TI-DAS 화면도 「장비」를 그대로 씀 | TI-ADS · TI-ADS-P 디스크립션 | 그대로 둠 | Instrument로 바꿈 (2026-12-03) → C21 |
| 7 | 2026-12-03 | 4단계 · 절차 3 (UX 확정, R012 Q7) | 사용자 확인 목록과 질의가 모두 풀림 - 최종으로 UX 확정을 할지 (절차 1 뒤로 고친 화면이 없어 기계 검사 한 번 더는 묻지 않음, 케이스 3이라 Ver은 묻지 않음) | 요건 1 | | 아직 (2026-12-03) - 고객 UX 검토 기다림 |
| 8 | 2026-12-03 | 4단계 · 절차 3 순서 3 (UI 작업 줄, R012 Q8) | 요건 1 UI 작업 줄: 대상 (화면 표기 글자 바뀜 C2 · C3 · C7, 요소 바뀜 C10 · C14 ~ C17) / 대상 아님 (1단계 임시 값) | 요건 1 | | 대상 아님 (2026-12-03) - UX 확정 때 요건 목록 UI 작업 줄에 기입 |
| 9 | 2026-12-03 | 4단계 · 절차 4 (예외, 미리 찾음, R012 Q9) | 영역 타이틀 글자: 화면 「Instrument Status」 · 「Instrument Info」 두 타이틀 ↔ 언어셋 DB 「Instrument Status&Info」 한 타이틀 (그 밖이 다름) | TI-ADS #9 · #10, LID-DAS-036 (AI 번역) · LID-DAS-008 Instrument Status (Dashboard, 법인 검토 완료) | 화면 그대로 | DB 글자로 (2026-12-03) - UI 화면(`4965:8956`)과 화면이 맞지 않으니 이 부분만 UI와 비슷하게 UX 화면설계를 바꿈 → C22 |
| 10 | 2026-12-03 | 4단계 · 절차 4 (예외, 미리 찾음, R012 Q10) | 단위 글자: 화면 「Unit: ea」 ↔ 언어셋 DB 「(Instrument Unit : ea)」 (그 밖이 다름) | TI-ADS #10, LID-DAS-037 (AI 번역) | 화면 그대로 | DB 글자로 (2026-12-03) - Q9와 같이 UX도 바꿈 → C23 |
| 11 | 2026-12-03 | 4단계 · 절차 3 (UX 확정, R012 Q11) | 사용자 확인 목록과 검토 질의 1 ~ 4가 모두 풀림 - 최종으로 UX 확정을 할지 | 요건 1 | | 답 없음 - 검토 질의 5가 옴 (2026-12-03) → 다시 물음 |
| 12 | 2026-12-03 | 4단계 · 절차 3 순서 2 (기계 검사 한 번 더, R012 Q12) | UX 확정이면 절차 1 기계 검사 뒤로 고친 화면(TI-ADS · TI-ADS/Case, C22 ~ C27)에 기계 검사를 한 번 더 할지 (UI 작업 줄은 요청자 확인 8 답 「대상 아님」, 케이스 3이라 Ver은 묻지 않음) | TI-ADS · TI-ADS/Case | | 답 없음 - 검토 질의 5가 옴 (2026-12-03) → 다시 물음 |
| 13 | 2026-12-03 | 4단계 · 절차 3 (UX 확정, R012 Q13) | 검토 질의 1 ~ 5가 모두 풀림 - 최종으로 UX 확정을 할지 | 요건 1 | | 답 없음 - 검토 질의 6이 옴 (2026-12-03) → 다시 물음 |
| 14 | 2026-12-03 | 4단계 · 절차 3 순서 2 (기계 검사 한 번 더, R012 Q14) | UX 확정이면 C22 ~ C28 화면(TI-ADS · TI-ADS/Case)에 기계 검사를 한 번 더 할지 | TI-ADS · TI-ADS/Case | | 답 없음 - 검토 질의 6이 옴 (2026-12-03) → 다시 물음 |
| 15 | 2026-12-03 | 4단계 · 절차 3 (UX 확정, R012 Q15) | 검토 질의 1 ~ 6이 모두 풀림 - 최종으로 UX 확정을 할지 | 요건 1 | | 답 없음 - 검토 질의 7이 옴 (2026-12-03) |
| 16 | 2026-12-03 | 4단계 · 절차 3 순서 2 (기계 검사 한 번 더, R012 Q16) | UX 확정이면 C22 ~ C29 화면(TI-ADS · TI-ADS/Case · TI-ADS-P)에 기계 검사를 한 번 더 할지 | TI-ADS · TI-ADS/Case · TI-ADS-P | | 답 없음 - 검토 질의 7이 옴 (2026-12-03) |
| 17 | 2026-12-03 | 4단계 · 절차 2 순서 5 (검토 질의 7, R012 Q17) | TI-ADS 디스크립션 13곳의 「CURECA Instrument」를 「CURECA」로 바꿀지 / 지금 그대로 / 논의 대상으로 | TI-ADS #0 · #1 · #2 · #3 · #4 · #5 · #6 · #7 · #8 · #10 | 지금 그대로 | 「CURECA 통합 장비」로 (2026-12-03) - 장비 시스템 전체를 하나로 묶어 CURECA 장비를 총칭할 때 우선 이 말로 지칭, 디스크립션에서 이 뜻으로 쓰인 곳을 찾아 바꿈 → 용어집 후보로 올림 · C30 |
| 18 | 2026-12-03 | 4단계 · 절차 2 순서 5 (C30 범위, R012 Q18) | 카드 이름 「Instrument 카드」도 「CURECA 통합 장비 카드」로 바꿀지 (화면 요소 이름이라 C30에서 바꾸지 않음) | TI-ADS #0 · #11 · TI-ADS/Case Case 1-1 | 지금 그대로 | 카드도 바꿈 (2026-12-03) → C31 |
| 19 | 2026-12-03 | 4단계 · 절차 3 (UX 확정, R012 Q19) | 검토 질의 1 ~ 7이 모두 풀림 - 최종으로 UX 확정을 할지 (18이 「카드도 바꿈」이면 고친 뒤 다시 물음) | 요건 1 | | 확정 (2026-12-03) |
| 20 | 2026-12-03 | 4단계 · 절차 3 순서 2 (기계 검사 한 번 더, R012 Q20) | UX 확정이면 C22 ~ C30 화면(TI-ADS · TI-ADS/Case · TI-ADS-P)에 기계 검사를 한 번 더 할지 | TI-ADS · TI-ADS/Case · TI-ADS-P | | 검토함 (2026-12-03) |
| 21 | 2026-12-03 | 4단계 · 절차 4 (언어셋 그 밖이 다름 - 띄어쓰기, R012 Q21) | TI-ADS #6 시간 값: 화면 「7 h 51 m」 ↔ 언어셋 DB 「00h 00m」 (LID-TMG-028) - 화면 글자로 / DB 글자로 / 다른 글자 | TI-ADS #6, LID-TMG-028 | 화면 그대로 | DB 글자로 (2026-12-03) - UX 화면도 DB 글자에 맞춰 바꿈 → C32 |

## 이 작업의 논의 대상

| 논의 대상 | 상태 (논의 중 / 결정) | 내용 한 줄 | 5단계 반영 |
| --- | --- | --- | --- |

## 이 작업이 남긴 것

- 다른 화면의 반영 대기 항목: 없음 (영향 화면 없음)
- 고친 카탈로그 줄: 없음
- 5단계 정보 업데이트 (2026-12-03, Workbench R012):
  - 1 IA: 해당 없음 (새 CID · 바뀐 IA 내용 없음 - TI-ADS · TI-ADS-P 모두 `ia/ia-screens.csv`에 있고 이름 그대로. 화면 정보 이름 오타 C6은 화면 MD만)
  - 2 반영 대기: TI-ADS-R01 ~ R05 · TI-ADS-P-R01 ~ R04 9개 `반영 완료 (2026-12-03)`, `pending/closed.md`로 옮김
  - 3 User Type · L-IOS Client Mode: `policy/permission-matrix.csv`에 `Dashboard(All),,All,O,O,O,T-IOS만` 줄 더함 (질문 대기 Q2 답). L-IOS Client Mode는 해당 없음 (두 화면 T-IOS 단독, `client_mode: []`)
  - 4 정책: 해당 없음 (이 작업의 논의 대상 없음)
  - 5 언어셋: `db/dashboard-all.md`에 Module 이름 ref 8줄 더함 (DB 맞춤 (CID 추가)), 변경 2줄 LID-DAS-036 · 037은 CID가 이미 있어 이력만 (`변경 (ID 변경)`), 신규 3줄(LID-DAS-019 · 034 · TMG-028)은 CID가 이미 있음. `db/history.md` 10줄, 화면 MD TI-ADS 표기 글자 표 2칸 채움
  - 6 Common UX: 하지 않음 (규칙)
  - 7 화면 변경 이력: TI-ADS · TI-ADS-P 2줄
  - 8 Alert · Confirm 페이지: 해당 없음 (고친 카탈로그 줄 없음)
  - 9 모아 둔 질문: 없음
- 고친 기준 자료: `glossary/terms.csv` 「CURECA 통합 장비」 줄 더함 (후보, 2026-12-03 요청자 확인 17의 답)
