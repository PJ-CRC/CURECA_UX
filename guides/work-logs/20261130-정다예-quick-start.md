---
status: 진행 중            # 진행 중 | 끝남 | 멈춤
requester: 정다예
menu: Quick Start (QUK)
cids: [LI-QUK]
policies: []
cid_system:
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4347-57288 (UX AI TEST 「Quick Start_tobe(작업중)」 페이지)
test: false
basis_start: 2026-11-30 19:40 · history 2076a8540
basis:
basis_versions:
  rules:
  policy:
  glossary:
  screens:
  common_ux:
started: 2026-11-30
---
# 작업 기록: Quick Start 화면을 Quick Start_asis 기준으로 Quick Start_tobe 페이지에 다시 그림

## 단계

| 단계 | 끝낸 날 | 마침 점검 | 남긴 것 |
| --- | --- | --- | --- |
| 1. 시작 · 요건 정의 | 2026-11-30 | 요청자 확인 (2026-11-30) | 겹치는 다른 작업: 없음 (진행 중인 20261130-정다예-run은 menu Run · cids LI-RUN-*로 겹치지 않음. LI-RUN-P를 이 화면이 부름) |
| 2. 근거 · 분석 | | | |
| 3. 화면 설계 | | | |
| 4. 수정 · 확인 | | | |
| 5. 완료 | | | |

이어서 작업할 곳: 2단계 · 처음부터 (1단계 요청자 확인 1 ~ 11 답 반영, 반영 대기 LI-QUK-R01 ~ R08 · R10 ~ R14 작업 중, R09 제외)

## 요청

- 요청 글: "quick start 옮겨줘 / 이전 작업물: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-95160" (링크 = 같은 파일 「Quick Start_asis」 페이지)
- 출처: Claude 앱 대화에서 받은 요청을 Workbench 요청 R003으로 등록 (정다예, 2026-11-30 19:38). 요청 페이지 「Quick Start_tobe(작업중)」
- 공유 파일 없음

## 요건 목록

### 요건 1. Quick Start 화면을 「Quick Start_asis」 기준으로 「Quick Start_tobe(작업중)」 페이지에 다시 그림
- 요청 상태: 최초
- 경로 분기 기준 (근거) · 읽는 강도: 8 옮겨 다시 그림 (케이스 3) (요청 글 "옮겨줘", 바꾸는 요건 없음) · 케이스 3 (다시 그리기)
- 지나가는 단계: 1 → 2 → 3 → 4 → 5
- UI 작업: 대상 아님 (케이스 3 기본값, 4단계 UX 확정 때 다시 정함)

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
| 1 | 1. 기능 정의가 안 된 요소: 값을 누를 수 있는지(재고 · 폐기함 수를 눌러 상세로 가는지), 표 안 숫자가 0일 때 모습이 없음 | LI-QUK #3 · #4 · #6 | 3단계 | |
| 2 | 1. 기능 정의가 안 된 요소: 팝업 닫기 [X]가 화면에 없음. Confirm_001 카탈로그 조건은 "Quick Start 진행 중 [X] 선택 시" (반영 대기 LI-QUK-R10과 같은 곳) | LI-QUK #7 | 2단계 | |
| 3 | 4. 요청과 기존 화면이 맞지 않는 곳: #8 [Quick Start] → Confirm_002. 카탈로그 Confirm_002 조건은 "[Run Start] 선택 시"만 | LI-QUK #8 | 2단계 | |
| 4 | 1. 기능 정의가 안 된 요소: Case 1 로딩 중 소모품 · 시약 · Protocol · 폐기함 칸에 무엇을 보여 주는지 (케이스 화면 글자에는 Sample 수 `-`만 있음) | LI-QUK Case 1 | 3단계 | |
| 5 | 3. 이번에 넣기로 한 `대기 (확인 필요)` 항목: LI-QUK-R06 STAT Storage Sample을 Total Sample · STAT Sample에 셈하는 법 (PD-0003) | LI-QUK #2 | 2단계 | |
| 6 | 3. 이번에 넣기로 한 `대기 (확인 필요)` 항목: LI-QUK-R10 [Cancel] → Confirm_001, 카탈로그 조건은 [X] (#2와 같은 곳) | LI-QUK #7 | 2단계 | |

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
<!-- 2단계. 틀은 flow/2-evidence.md "작업 기록에 쓰는 것"의 "근거 틀" -->

## 설계
<!-- 3단계. 틀은 flow/3-design.md "남는 것". 질문 대기 · 변경 확인은 이 절이 아니라 아래 표에 적음 -->

## 질문 대기
<!-- 사용자 확인 목록의 질문 대기. 원본은 이 표(화면 MD에는 두지 않음). 2단계(대조에서 나온 것) · 3단계(설계하며 나온 것)가 앞의 다섯 칸으로 줄을 만들고, 4단계가 "풀린 날 · 어떻게"를 채움. 번호 Q1 · Q2 …는 작업 하나에 통번호(2단계부터 이어 매김, T · L에 같은 것은 같은 번호)이고, 사용자 확인 라벨 · Figma 사용자 확인 목록에 같은 번호를 씀. "질문"은 요청자가 정할 것을 명사형으로, 근거는 괄호로(reference-rules/description.md 5절). 정책을 정해야 하는 질문은 논의 대상 ID를 적음. 줄은 지우지 않음 -->

| 번호 (Q) | 질문 | 관련된 곳 (CID · 디스크립션 번호) | 논의 대상 | T · L 같음 | 풀린 날 · 어떻게 |
| --- | --- | --- | --- | --- | --- |

## 변경 확인
<!-- 사용자 확인 목록의 변경 확인이자 이 작업으로 화면에서 바뀐 요소의 목록. 원본은 이 표(화면 MD에는 두지 않음). 2단계 · 3단계가 앞의 여덟 칸으로 줄을 만들고(오타 · 표기만 고친 줄은 3단계가 "확인한 날 · 답"에 `맞음 (오타, 날짜)`, Common UX · 기존 화면대로 설명을 더한 줄은 `맞음 (Common UX, 날짜)` · `맞음 (기존 화면, 날짜)`, 반영 대기 값을 그대로 쓴 줄은 3단계 마침 점검이 `맞음 (기계 검사, 날짜)`를 적음, reference-rules/description.md 5절), 4단계가 나머지 줄의 "확인한 날 · 답"을 채우고 답 · 검토 질의로 바뀐 줄을 더함. 번호 C1 · C2 …는 질문 대기와 같은 방식. "바꿔 그린 것"은 한 줄 요약, 근거는 괄호, 접두어 없음. "업데이트 메모"는 줄을 만들 때 채움: 보이는 것 · 동작 · 조건이 바뀌었거나 요소가 더해지거나 빠졌으면 O, 문서 정리(말투 · 용어 · 오타 · 번호 · 패널의 화면 정보)면 -(reference-rules/description.md 5절 "업데이트 메모"). "화면 표기 글자 (기존 → 새)"는 화면에 보이는 영어 글자가 바뀐 줄만 문구로 그대로 적음(`Statue → Status`, 새로 넣은 글자 `없음 → No results found.`, 지운 글자 `OPEN → 없음`). 여러 글자가 바뀌면 ` · `로 모두 적고 「등」으로 묶지 않음. 디스크립션 설명 글만 바뀐 줄은 비움. 4단계 언어셋이 이 칸으로 이번에 바뀐 글자를 가림(flow/4-revise-verify.md 절차 4). 줄은 지우지 않음 -->

| 번호 (C) | 기존 화면 | 바꿔 그린 것 | 화면 표기 글자 (기존 → 새) | 관련된 곳 (CID · 디스크립션 번호) | 근거 | T · L 같음 | 업데이트 메모 (O / -) | 확인한 날 · 답 (맞음 / 되돌림) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |

## 검토 질의
<!-- 4단계 절차 2번. 틀은 flow/4-revise-verify.md "검토 질의 틀" -->

## 언어셋
<!-- 4단계 절차 4번. 틀은 flow/4-revise-verify.md "언어셋 틀" -->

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

## 이 작업의 논의 대상
<!-- 2 · 3 · 4단계가 논의 대상을 만들거나 결정 줄을 더할 때마다 한 줄. 5단계는 `결정`인 줄을 반영함 (아래 "쓰는 법"의 "이 작업의 논의 대상") -->

| 논의 대상 | 상태 (논의 중 / 결정) | 내용 한 줄 | 5단계 반영 |
| --- | --- | --- | --- |

## 이 작업이 남긴 것

- 다른 화면의 반영 대기 항목: (전체 항목 ID)
- 고친 카탈로그 줄: (코드 · 무엇을 — 새 줄 / 사용 화면 더함 / 등급(Property) 채움, `alert/`)
