---
status: 끝남            # 진행 중 | 끝남 | 멈춤
requester: 서보경
menu: Test Management · Test Status
cids: [TI-TMG-02, LI-TMG-02]
policies: []
cid_system:
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4379-101133 (작업방 `Test Status_tobe(작업중)-bk` 페이지)
test: false
basis_start: 2026-12-01 10:19 · history 529f95bc2
basis: 2026-12-02 11:47 · history eb3671e3d
basis_versions:
  rules: CURECA 작업규칙 @2026-12-02 11:03
  policy: CURECA 정책서 @2026-12-02 10:53
  glossary: 기준데이터 @2026-11-30 19:08
  screens: 화면 정의서 @2026-12-02 11:46
  common_ux: Common UX (common-ux/comm-index.md) @2026-12-02 09:09
started: 2026-12-01
---
# 작업 기록: Test Status 메뉴를 asis에서 tobe로 옮겨 다시 그림 (케이스 3)

## 단계

| 단계 | 끝낸 날 | 마침 점검 | 남긴 것 |
| --- | --- | --- | --- |
| 1. 시작 · 요건 정의 | 2026-12-01 | 요청자 확인 (2026-12-01) | 겹치는 다른 작업: 없음 |
| 2. 근거 · 분석 | 2026-12-01 | 요청자 확인 (2026-12-01) | |
| 3. 화면 설계 | 2026-12-01 | 기계 검사 통과 (2026-12-01) | |
| 4. 수정 · 확인 | 2026-12-02 | 통과 (2026-12-02) | UX 확정 (2026-12-02, 검토 질의 1 뒤 다시 확정 - 요청자 확인 22) · UI 확정 (2026-12-02, 고객 UI 검토에서 바뀐 것 없음 - 요청자 확인 24) |
| 5. 완료 | 2026-12-02 | 통과 (2026-12-02) | 반영 |

이어서 작업할 곳: 5단계 · 끝남 (2026-12-02)

## 요청

- 요청 글: "Test status 메뉴 옮겨줘 / 이전 작업페이지: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-97052" (Workbench 요청 R005, 서보경, 2026-12-01). 무엇을 옮기는지 물은 답: "케이스 3로 이동하는 것을 말하는거야." (2026-12-01 10:17)
- 공유 파일 없음. 이전 작업 페이지 = `Test Status_asis(작업중)` (3543:97052)

## 요건 목록

### 요건 1. Test Status 메뉴의 기존 화면을 `Test Status_tobe`에 다시 그림
- 요청 상태: 최초
- 경로 분기 기준 (근거) · 읽는 강도: 8 옮겨 다시 그림 (케이스 3) · 케이스 3 (다시 그리기)
- 지나가는 단계: 1 → 2 → 3 → 4 → 5
- UI 작업: 대상 (2026-12-02, 정다예, 요청자 확인 18) · ~~대상 아님 (2026-12-02, 정다예, UX 확정 때 확인)~~ 바뀜 (2026-12-02, 정다예, 요청자 확인 16 답(C10)으로 화면 표기 글자 Elapsed · Estimated Total · 시간 값 꼴이 바뀜)

| 대상 화면 | 케이스 | 작업 대상 | 근거 |
| --- | --- | --- | --- |
| Test Status (TI-TMG-02) | 3 | O | |
| Test Status (LI-TMG-02) | 3 | O | 짝 화면 · 함께 고침 (요청 글이 메뉴 전체, 두 화면에 같은 기능 - asis 디스크립션 같음) |

작업이 지나가는 단계: 1 → 2 → 3 → 4 → 5

### 찾았지만 대상 아님

다른 화면 없음 (케이스 3 다시 그리기: 요청이 바꾸는 글자 · Common UX 규칙 · 호출 관계가 없음)

### 영향 화면

없음 - 요청이 바꾸는 글자 · Common UX 번호 · 호출 관계가 없어 1단계에서 찾을 화면이 없음. 2단계에서 정책으로 찾은 것을 더함

## 읽은 화면

| 화면 (CID) | 읽은 것 (화면 MD / 기획 프레임 / 케이스 프레임 / 호출 화면) | Figma 링크 |
| --- | --- | --- |
| Test Status (TI-TMG-02) | 화면 MD (asis, 케이스 절 포함. 참조 섹션 없음) | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-120734 |
| Test Status (LI-TMG-02) | 화면 MD (asis, 케이스 절 포함. 참조 섹션 없음) | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-117342 |
| Dashboard (TI-DAS · LI-DAS) | 호출 화면: #3 Test Status 영역 [+More] → Test Status 이동 (asis 화면 MD 해당 줄) | |
| Dashboard(All) (TI-ADS) | 호출 화면: #6 Test Status 요약 (장비 Dashboard의 Test Status와 같은 기준) | |

## 뒤 단계용 확인 항목(claude)

| # | 무엇 (절차 4번 순서 3 "뒤 단계로 넘김"의 1 ~ 5) | 관련된 곳 (CID · 디스크립션 번호) | 넘기는 곳 (2단계 / 3단계) | 이어진 번호 (Q · C · 논의 대상 ID / 근거로 풀림) |
| --- | --- | --- | --- | --- |
| 1 | 1. 기능 정의가 안 된 요소: Remaining Time 표기 `07 : 04`의 형식(시 : 분)과 Elapsed · Estimated Total Time `hr min` 표기 규칙이 디스크립션에 없음 | TI-TMG-02 · LI-TMG-02 #2-1 · #3-1 | 3단계 | Q2 |
| 2 | 5. 대상 화면에서 찾은 고칠 점: `Completed 1532` → `Completed 1,532` (다른 수량은 천 단위 쉼표) | TI-TMG-02 · LI-TMG-02 Batch 카드 · Case 1-1 | 3단계 | C8 |
| 3 | 5. 대상 화면에서 찾은 고칠 점: `D.A.PC` → `D.A PC` (용어집 표준어, D.A.PC는 쓰지 않는 말) | TI-TMG-02 · LI-TMG-02 #3-1 End Date/Time | 3단계 | C5 |
| 4 | 5. 대상 화면에서 찾은 고칠 점: Case 1-1 "장비가 Ready상태가 될 때까지 노출 이후 해당 페이지에서 사라짐"과 #3 · Case 4 "다음 Running 시작 시 초기화"가 다름 (반영 대기 LI-TMG-02-R04 · TI-TMG-02-R06과 같은 것, 요청자 확인 5의 답으로 고침) | TI-TMG-02 · LI-TMG-02 #3 · Case 1-1 · Case 4 | 3단계 | C4 (근거로 풀림: POL-SMP-004 규칙 1) |
| 5 | 3. 이번에 넣기로 한 `대기 (확인 필요)` 항목: #1 Initializing · Stopping · Paused 때 화면 (안: Initializing = Not Initialized / Ready와 같음, Stopping = Run Stop 시점 수치에서 멈춤, Paused = Partial Running / Error와 같음) | TI-TMG-02-R05 · LI-TMG-02-R03, #1 | 2단계 (정책 · 상태값으로 근거 찾음, 없으면 3단계 질문 대기) | Q1 |
| 6 | 4. 요청과 기존 자료가 맞지 않는 곳: `policy/policy-backlog.md` 14 · POL-SMP-004 규칙 4는 Completed · Failed · Not Tested · Partially Completed · Stopped를 "검사 배치 완료 상태"라 부르나, 요청자는 검체 상태값이고 배치 완료는 End Date/Time으로 판단한다고 답함 (요청자 확인 9) | TI-TMG-02 · LI-TMG-02 #2-2 · #3-1 · #3-2 | 2단계 (정책 대조, 정책서 표현이 다르면 논의 대상) | 요청자 확인 13 (그대로 둠, 2026-12-01). 정정 (2026-12-02, 서보경): 정책서 · 기준데이터(씨젠 상태 정보)가 맞음 — 검사 배치 완료 상태는 있는 상태값이고 Run Report에서 씀, Test Status에는 쓰지 않음. 「검체 상태값」이라 한 답은 틀림 |
| 7 | 언어셋(4단계 절차 4): 화면 글자 `Elapsed Time` · `Estimated Total Time` · `hr` · `min` · `Progress`와 언어셋 DB Test Status 줄이 다름 — DB는 `Elapsed` LID-TMG-026 · `Estimated Total` LID-TMG-027 · `00h 00m` LID-TMG-028이고 Progress · hr · min 줄 없음. 언어셋 DB가 맞고 UX 화면에 반영이 안 된 것(요청자 답) → 화면 글자를 DB 단어로 고침: Elapsed Time → Elapsed (LID-TMG-026) · Estimated Total Time → Estimated Total (LID-TMG-027) · `7 hr 51 min` → `07h 51m` (LID-TMG-028 `00h 00m`) · Progress (Processed / Total) → Processed / Total (LID-DAS-017 · LID-SPT-023). 새 줄은 만들지 않음. Dashboard #3은 2026-12-02에 먼저 이렇게 고침(C40) (2026-12-02, 작업 기록 20261130-서보경-dashboard 검토 질의 4 · 5, 서보경) | TI-TMG-02 · LI-TMG-02 #2-1 · #2-2 · #3-1 · #3-2, TI-DAS · LI-DAS #3 | 4단계 | - |

- Module · Unit 이름 대조(케이스 3 순서 6): 단계 이름 Sample Preparation · Nucleic Acid Extraction · PCR Setup · Plate Sealing · PCR은 `glossary/modules.csv` 검사 단계와 같음. 다른 Module · Unit 이름 없음

## 대상 화면의 반영 대기 항목

| 묶음 (근거) | 화면 (CID) | 항목 ID | 변경 전 | 변경 후 | 반영 / 이번엔 안 함 / 제외 (바꾸지 않음) |
| --- | --- | --- | --- | --- | --- |
| 1 용어 표기 (`glossary/terms.csv`) | Test Status (LI-TMG-02) | LI-TMG-02-R01 | 1 "Patial Running", 화면 글자 "Not tested" | Partial Running, Not Tested | 반영 (2026-12-01) |
| 1 용어 표기 (`glossary/terms.csv`) | Test Status (LI-TMG-02) | LI-TMG-02-R02 | 1 "CURECA 구동 상태", "장비 구동 상태" | 장비 통합 상태 | 반영 (2026-12-01) |
| 1 용어 표기 (`glossary/terms.csv`) | Test Status (TI-TMG-02) | TI-TMG-02-R02 | 1 "Patial Running" | Partial Running | 반영 (2026-12-01) |
| 1 용어 표기 (`glossary/terms.csv`) | Test Status (TI-TMG-02) | TI-TMG-02-R03 | 화면 글자 "Not tested" (디스크립션은 Not Tested) | Not Tested | 반영 (2026-12-01) |
| 1 용어 표기 (`glossary/terms.csv`) | Test Status (TI-TMG-02) | TI-TMG-02-R04 | 1 "CURECA 구동 상태", "장비 구동 상태" | 장비 통합 상태 | 반영 (2026-12-01) |
| 2 케이스 참조 (케이스 프레임 이름) | Test Status (TI-TMG-02) | TI-TMG-02-R01 | 1·3 케이스 참조가 "LI-TMG-02/Case" | TI-TMG-02/Case | 반영 (2026-12-01) |
| 3 Batch 카드 유지 시점 (항목으로 꺼내 물음) | Test Status (LI-TMG-02) | LI-TMG-02-R04 | 3 Batch 카드 유지·초기화 시점이 모호함 | 모든 Batch가 끝나 장비가 Ready가 된 뒤에도 카드를 남겨 두고, 다음 Running이 시작될 때 지운 뒤 새로 쌓음 (Case 4와 같음, Case 1-1 "Ready가 되면 사라짐" 글을 고침) | 반영 · 안 1 (2026-12-01) |
| 3 Batch 카드 유지 시점 (항목으로 꺼내 물음) | Test Status (TI-TMG-02) | TI-TMG-02-R06 | 3 "Ready 상태 도달 전까지 카드 누적"과 "다음 Running 시작 시 초기화"가 함께 있어 Ready 뒤 카드가 남는지 모호함 (Case 4) | 모든 Batch가 끝나 장비가 Ready가 된 뒤에도 카드를 남겨 두고, 다음 Running이 시작될 때 지운 뒤 새로 쌓음 (Case 4와 같음, Case 1-1 "Ready가 되면 사라짐" 글을 고침) | 반영 · 안 1 (2026-12-01) |
| 4 Progress 표기 (항목으로 꺼내 물음) | Test Status (LI-TMG-02) | LI-TMG-02-R05 | 2-2 "Progress>Total", 3-2 "Progress/Total" 표기 다름 | #2-2 · #3-2 같은 글: Progress (Processed / Total) 항목 아래 Processed (검사가 종료된 Product 수량) · Total (검사 대상 Product 수량) · STAT (Total 가운데 응급 상태 Product 수량, Total 뒤 괄호) 하위 줄로 정리 (2026-12-01 서보경 답: 같은 내용이라 같게, 보기 좋게 정리) | 반영 · 안 1 (2026-12-01) |
| 4 Progress 표기 (항목으로 꺼내 물음) | Test Status (TI-TMG-02) | TI-TMG-02-R08 | 2-2 "Progress>Total", 3-2 "Progress/Total" 표기 다름 | #2-2 · #3-2 같은 글: Progress (Processed / Total) 항목 아래 Processed (검사가 종료된 Product 수량) · Total (검사 대상 Product 수량) · STAT (Total 가운데 응급 상태 Product 수량, Total 뒤 괄호) 하위 줄로 정리 (2026-12-01 서보경 답: 같은 내용이라 같게, 보기 좋게 정리) | 반영 · 안 1 (2026-12-01) |
| 5 정책 반영 대기 14 (`policy/policy-backlog.md` 14) | Test Status (TI-TMG-02) | TI-TMG-02-R07 | 2-2·3-2에 Completed, Failed, Not Tested (Product 수량) 표시. 검사 배치 완료 상태값은 화면에 없음 | 배치 상태값을 넣지 않음. 배치 완료는 End Date/Time(날짜)으로 보임 (2026-12-01 서보경 답). 정정 (2026-12-02): 검사 배치 완료 상태는 씨젠 상태 정보 기준대로 있는 상태값이고 Run Report에서 씀, Test Status에는 쓰지 않음(POL-SMP-004 규칙 4). 「검체 상태값」이라 한 앞 답은 틀림 | 반영 (2026-12-01) |
| 6 무엇으로 바꿀지 아직 정해지지 않은 항목 | Test Status (LI-TMG-02) | LI-TMG-02-R03 | 1 상태별 동작에 Initializing, Stopping, Paused 없음 | #1에 줄 더함: Initializing - Not Initialized / Ready와 같음 / Stopping - Run Stop 시점 수치에서 멈춤 / Paused - Partial Running / Error와 같음 (2026-12-01 서보경 답 안대로, 2단계 정책 확인 · 근거 없으면 질문 대기) | 반영 (2026-12-01) |
| 6 무엇으로 바꿀지 아직 정해지지 않은 항목 | Test Status (TI-TMG-02) | TI-TMG-02-R05 | 1 상태별 동작에 Not Initialized / Ready, Running, Partial Running / Error만 있음 (Initializing, Stopping, Paused 없음) | #1에 줄 더함: Initializing - Not Initialized / Ready와 같음 / Stopping - Run Stop 시점 수치에서 멈춤 / Paused - Partial Running / Error와 같음 (2026-12-01 서보경 답 안대로, 2단계 정책 확인 · 근거 없으면 질문 대기) | 반영 (2026-12-01) |

## 근거

요건 1 · 읽는 강도: 케이스 3 (다시 그리기). basis 없는 화면(케이스 3)이라 basis 뒤 바뀐 것 보기는 하지 않음.

**읽은 자료 목록**

| 요건 | 종류 | 자료 (ID · 파일) | 연결 근거 (왜 이 요건과 관련 있나) | 설계에 씀 (O / -) | 쓰는 화면 · 요소 | 설계에 쓸 규칙 (번호 · 문장, `-`면 쓰지 않는 이유) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 정책 | POL-SMP-001 | ① cids에 TI-TMG-02 · LI-TMG-02 | O | #2-2 · #3-2 Completed · Failed · Not Tested | 정의: Sample 상태는 Ordered, Ready, Running, Completed, Failed, Not Tested. 규칙 4: Ready였던 Sample이 Prep 시스템에서 검사가 진행되지 못한 채 회수되면 Not Tested |
| 1 | 정책 | POL-SMP-002 | ① cids, ③ 화면 본문 | O | #3-1 Start · End Date/Time | 정의 Batch: Start = Run 또는 Quick Start에서 [Run Start]를 요청한 시점, End = Batch의 마지막 Sample 결과를 L-IOS가 D.A PC에서 받은 시점. 규칙 4: 일시는 YYYY-MM-DD hh:mm:ss |
| 1 | 정책 | POL-SMP-004 | ① cids, ③ 화면 본문 · 반영 대기 | O | #3 Batch List · #3-1 Batch ID · Case 1-1 · Case 4 | 정의: Batch = [Run Start] 한 번으로 시작된 검사 묶음, Batch ID = 시스템이 주는 고유 번호. 규칙 1: Batch 카드는 장비 통합 상태가 Running을 시작할 때부터 Ready에 이를 때까지 쌓아 보여 주고, 다음 Running이 시작될 때 지우고 새로 쌓음. 규칙 2: 진행 중인 카드는 Start Date/Time 최신순, 끝난 카드는 그 아래. 규칙 3: 검사 중 STAT Storage에 넣으면 별도 Batch 카드. 규칙 4: 검사 배치 완료 상태는 Test Status 화면에 우선 넣지 않음 |
| 1 | 정책 | POL-SMP-005 | ① cids, ③ | O | #2-2 · #3-2 수량 | 규칙 2: Test Status는 검사 항목(Product) 단위로 보여 줌 |
| 1 | 정책 | POL-SMP-008 | ① cids, ③ | O | #2-2 · #3-2 STAT | 정의: STAT Sample = STAT Storage로 넣는 응급 Sample. 규칙 2: STAT Sample은 별도 Batch로 잡힘 |
| 1 | 정책 | POL-SMP-009 | ① cids, ③ | O | #2-3 · #3-3 Progress (%) | 규칙 3: 단계별 진행률(%) = (완료 + 실패) ÷ 총 검사 수량 × 100. 앞 단계에서 Failed나 Not Tested가 된 검사는 다음 단계의 분모에서 뺌 |
| 1 | 정책 | POL-TST-002 · POL-COM-005 | ④ POL-SMP-009가 가리킴 | - | | (Today's Orders · Dashboard(All) 규칙이라 Test Status에 쓰이지 않음) |
| 1 | 기준 자료 | `glossary/status-values.csv` 장비 통합 상태 | ④ POL-SMP-001 · 004 · 009 data, #1 상태값 | O | #1 장비 통합 상태 | Not Initialized / Initializing / Ready / Running / Partial Running / Stopping / Paused / Error (8개) |
| 1 | 기준 자료 | `glossary/status-values.csv` 검사 배치 완료 상태 | ④ POL-SMP-004 data | O | #3 Batch 카드 (넣지 않음의 근거) | Completed · Failed · Not Tested · Partially Completed · Stopped (분류 Batch). POL-SMP-004 규칙 4로 Test Status에는 넣지 않음 |
| 1 | 기준 자료 | `policy/equipment-states.md` | #1 장비 통합 상태 (Q11 안의 근거 찾기) | O | #1 Initializing · Stopping · Paused | 2절: Initializing = 초기화 진행, 모든 기능 사용 제한, 완료 시 Ready. Stopping = 사용자 Stop, 전체 장비가 멈춤, 완료 시 Ready. Paused = 가동 중 Paused인 Module이 1대 이상이고 나머지는 Paused 또는 Ready. Test Status에 무엇을 보여 주는지는 없음 |
| 1 | 기준 자료 | `policy/permission-matrix.csv` Test Management | 0번 User Type 확인 | O | TI · LI #0 User Type | Test Management: Service O · Admin O · User O |
| 1 | 기준 자료 | `policy/client-mode-matrix.csv` Test Management > Test Status | 0번 L-IOS Client Mode 확인 (LI만) | O | LI #0 L-IOS Client Mode | Main Mode O · Console Mode O · MS Mode O |
| 1 | 장비 | `policy/modules/` | ⑤ 화면에 Module 이름 없음 (검사 단계 이름만) | - | | (검사 단계 이름은 `glossary/modules.csv` 검사 단계와 같음, Module 문서를 쓸 요소 없음) |
| 1 | 논의 대상 | DS-0001 · DS-0004 · DS-0005 | 글자로 찾음 (Test Status · POL-SMP-008) | - | | (모두 종료, Test Status에 바꿀 것 없음) |
| 1 | Alert · Toast | 카탈로그 | 디스크립션에 Alert · Toast 없음 | - | | (조회만 하는 화면) |

**관련 자료 없는 영역 · 요소**

| 화면 · 영역 · 요소 | 근거로 삼는 것 |
| --- | --- |
| TI · LI #1 Initializing · Stopping · Paused 때 화면 | 관련 자료 없음 (equipment-states는 기능 제한만). 요청자 답(요청자 확인 11)의 안대로 그리고 질문 대기 Q1 |
| TI · LI #2-1 · #3-1 Remaining · Elapsed · Estimated Total Time 표기 | 관련 자료 없음. 기존 UX 화면설계서만 근거 |
| TI · LI #3 Batch 카드 앵커 (Case 3) · 세로 스크롤 | 관련 자료 없음. 기존 UX 화면설계서만 근거 (Common UX는 3단계) |

**대조**

| 요건 · 화면 · 요소 | 결과 | 근거 | 다음 |
| --- | --- | --- | --- |
| 1 · TI · LI #1 "CURECA 구동 상태" · "장비 구동 상태" | 기존 화면이 정책과 다름 | `glossary/terms.csv` 장비 통합 상태, 반영 대기 LI-TMG-02-R02 · TI-TMG-02-R04 | C1 |
| 1 · TI · LI #1 "Patial Running" | 기존 화면이 정책과 다름 | `glossary/terms.csv` Partial Running, 반영 대기 LI-TMG-02-R01 · TI-TMG-02-R02 | C2 |
| 1 · TI · LI 화면 글자 "Not tested" (기본 화면 · Case 1 · 2 · 4) | 기존 화면이 정책과 다름 | `glossary/terms.csv` Not Tested, 반영 대기 LI-TMG-02-R01 · TI-TMG-02-R03 | C3 |
| 1 · TI · LI #3 · Case 1-1 Batch 카드 유지 · 초기화 | 기존 화면이 정책과 다름 (Case 1-1 "Ready가 되면 사라짐") | POL-SMP-004 규칙 1, 요청자 확인 5 안 1 | C4 |
| 1 · TI · LI #3-1 "D.A.PC" | 기존 화면이 정책과 다름 | `glossary/terms.csv` D.A PC, POL-SMP-002 | C5 |
| 1 · TI · LI #2-2 · #3-2 Progress 하위 항목 표기 | 기존 화면이 정책과 다름 (두 곳 표기가 다름) | 반영 대기 LI-TMG-02-R05 · TI-TMG-02-R08, 요청자 확인 10 | C6 |
| 1 · TI #1 · #3 케이스 참조 "LI-TMG-02/Case" | 기존 화면이 정책과 다름 | 반영 대기 TI-TMG-02-R01 | C7 |
| 1 · TI · LI #1 Initializing · Stopping · Paused | 정책에 없음 (이 화면만의 표시, 논의 대상 만들지 않음) | `policy/equipment-states.md`, 요청자 확인 11 | Q1 |
| 1 · TI · LI #3 정렬 | 정책에 있음 | POL-SMP-004 규칙 2 | 3단계 정책 ID로 이음 |
| 1 · TI · LI #3-1 Start · End Date/Time | 정책에 있음 | POL-SMP-002 정의 · 규칙 4 | 3단계 정책 ID로 이음 |
| 1 · TI · LI #2-2 · #3-2 Product 단위 · STAT | 정책에 있음 | POL-SMP-005 규칙 2, POL-SMP-008 | 3단계 정책 ID로 이음 |
| 1 · TI · LI #2-3 · #3-3 진행률 | 정책에 있음 | POL-SMP-009 규칙 3 | 3단계 정책 ID로 이음 |
| 1 · TI · LI #3 검사 배치 완료 상태를 넣지 않음 | 정책에 있음 (규칙 4). 단 요청자 답(요청자 확인 9)은 Completed 등을 검체 상태값으로 보아, POL-SMP-004 정의 · `status-values.csv` 검사 배치 완료 상태(분류 Batch)와 다르게 말함 → 정정 (2026-12-02, 서보경): 정책 정의 · 기준데이터가 맞고, Test Status에 쓰지 않는 것만 맞음 | POL-SMP-004 정의 · 규칙 4, `glossary/status-values.csv` | 요청자 확인 13 (예외) |
| 1 · TI · LI #0 User Type · LI L-IOS Client Mode | 정책에 있음 (asis 머리말과 같음) | `policy/permission-matrix.csv`, `policy/client-mode-matrix.csv` | 3단계 0번에 그대로 |

**정책 수정 범위**

| # | 바꿈 / 더함 | 정책 ID · 규칙 (또는 기준 자료) | 변경 전 | 변경 후 (안) | 논의 대상 |
| --- | --- | --- | --- | --- | --- |
| (없음 - 요청자 확인 13 답: 그대로 둠) | | | | | |

**용어 목록**

| 원래 표현 | 표준어 | 어디서 | 새 용어면 처리 | 찾은 때 (2단계 / 3단계) |
| --- | --- | --- | --- | --- |
| CURECA 구동 상태, 장비 구동 상태 | 장비 통합 상태 | TI · LI #1 | | 2단계 |
| Patial Running | Partial Running | TI · LI #1 | | 2단계 |
| Not tested | Not Tested | TI · LI 화면 글자 (기본 화면 · Case 1 · 2 · 4) | | 2단계 |
| D.A.PC | D.A PC | TI · LI #3-1 | | 2단계 |
| 검체 | Sample | TI · LI #3-1 End Date/Time · Case 1-1 · 1-2 | | 2단계 |
| 표출 (항목) | 노출 | TI · LI #2-1 · #2-2 · #2-3 · #3-1 · #3-2 · #3-3 · Case 2 제목 | | 2단계 |

## 설계

### 화면별 작업
| T · L 한 쌍 | 따른 케이스 | 요건 번호 | 섹션 | 기획 프레임 | 상태 · 케이스 프레임 |
| --- | --- | --- | --- | --- | --- |
| Test Status (TI-TMG-02 / LI-TMG-02) | 3 | 1 | T https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4478-26062 · L https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4478-26067 | T https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4478-26072 · L https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4483-28496 | T https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4479-370 · L https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4483-28987 |

### 컴포넌트 없이 그린 요소
| 요소 이름 (종류) | 하는 일 | 쓴 곳 (CID · 디스크립션 번호) | 어디서 (후보 ID / 신규로 만듦 / 기존 화면에서 따옴) | 원본 요약 (기존 화면에서 따옴만: 크기 · 모서리 · 줄 × 칸 · 도형 · 글자 · 인스턴스) | Figma 링크 |
| --- | --- | --- | --- | --- | --- |
| 콘텐츠 영역 바탕 (바탕 도형) | 화면 콘텐츠 바탕 | TI-TMG-02 · LI-TMG-02 - | 기존 화면에서 따옴 (3543:120738 · 117346) | 사각형 1701×1129, 모서리 0, 도형 1, 글자 0 · 인스턴스 0 | 4478:26073 · L 같은 자리 |
| 화면 제목 (글) | Test Status 제목 | TI-TMG-02 · LI-TMG-02 - | 기존 화면에서 따옴 (3543:120756 · 117366) | 글 상자 134×34, 글자 1 | 4478:26074 · L 같은 자리 |
| 검사 현황 콘텐츠: 전체 요약 카드 · Batch List · Batch 카드 3개 (영역 틀 · 정보 칸 · 진행 막대) | 전체 요약 · Batch별 현황 | TI-TMG-02 · LI-TMG-02 2 · 2-1 · 2-2 · 2-3 · 3 · 3-1 · 3-2 · 3-3 | 기존 화면에서 따옴 (3543:120758 · 117368). 맞는 Common UX 카드 없음(Card/List · Table · Header Table은 진행 막대 · 요약 칸 · 단계 열을 담지 못함). Card/List로 바꿀 여지: Batch 기본 정보의 항목명 · 값(Start · End Date/Time) | 프레임 1647×973, 모서리 0, 글자 178, 도형 35, 인스턴스 Arrow/Chevron_Right 19 · Contents/Scroll Bar 1. Arrow/Chevron_Right는 이 파일 Common UX 원본(1319:115223)으로 바꿈, Contents/Scroll Bar는 이 파일에 원본이 없어 그대로 | 4478:26075 · L 같은 자리 (Batch 카드 003 · 002 · 001 순서) |
| 영역 표시 점선 사각형 6개 (영역 틀) | 2-1 · 2-2 · 2-3 · 3-1 · 3-2 · 3-3 영역 표시 | TI-TMG-02 · LI-TMG-02 2-1 ~ 3-3 | 기존 화면에서 따옴 (3543:121227 ~ 121234) | 사각형 1284×95 · 1284×111 · 273×216 · 273×178 · 1266×65 · 1266×97, 도형 6 | 4478:26544 ~ 26549 · L 같은 자리 |
| 케이스 조각: Batch 카드 2개 (정보 칸) | Case 1-1 · 1-2 | TI-TMG-02/Case · LI-TMG-02/Case Case 1 | 기존 화면에서 따옴 (3543:119321 · 119443) | 프레임 1607×190 2개, 모서리 0, 글자 45 · 45, 인스턴스 Arrow/Chevron_Right 4 · 5 (원본 컴포넌트로 바꿈) | 4479:376 · 4479:501 · L 같은 자리 |
| 케이스 조각: 장비 미구동 화면 2개 (화면 조각) | Case 2-1 · 2-2 | TI-TMG-02/Case · LI-TMG-02/Case Case 2 | 기존 화면에서 따옴 (3543:119565 · 119665) | 그룹 902×484 2개, 글자 44, 인스턴스 Label/Status/Round 1 · Arrow/Chevron_Right 5 · Square 1. Label/Status/Round는 Common UX Status/CURECA(Ready · Not Initialized, 같은 너비)로, Arrow · Square는 이 파일 원본으로 바꿈 | 4479:629 · 4479:729 · L 같은 자리 |
| 케이스 조각: Batch 카드 앵커 화면 (화면 조각) | Case 3-1 | TI-TMG-02/Case · LI-TMG-02/Case Case 3 | 기존 화면에서 따옴 (3543:119786) | 프레임 1169×691, 글자 178, 인스턴스 Arrow/Chevron_Right 19 · Square 5 · Contents/Scroll Bar 1 · Description Number 1 (Arrow · Square 원본으로 바꿈) | 4479:834 · L 같은 자리 |
| 케이스 조각: 모든 Batch 완료 화면 (화면 조각) | Case 4-1 | TI-TMG-02/Case · LI-TMG-02/Case Case 4 | 기존 화면에서 따옴 (3543:120263) | 그룹 1150×763, 글자 179, 인스턴스 Frame 1 · Label/Status/Round 1 · Arrow/Chevron_Right 16 · Contents/Scroll Bar 1 · Description Number 1 (Label → Status/CURECA Ready, Arrow 원본으로 바꿈, Frame은 이 파일에 원본이 없어 그대로) | 4479:1316 · L 같은 자리 |

### 근거로 풀린 것
| 질문 | 푼 근거 |
| --- | --- |
| Batch 카드 유지 · 초기화 시점 (뒤 단계용 4) | POL-SMP-004 규칙 1, 요청자 확인 5 |

### 찾은 것
- 화면 MD 3-2: 기존 참고 줄(`참고 예시 : …`, `(참고 : …)`, `상태값 : COMM-4-a`)을 `케이스 참고` · `공통 UX 참고` 줄로 옮김(모양만). Case 2 원본 케이스 패널에 디스크립션이 없어 노란 띠 설명을 비워 둠. Case 3 케이스 패널 1번 내용을 Case 3-1 노란 띠 설명에 더함(`flow/3-design-case3.md` 공통 5)
- 용어 목록대로 디스크립션의 검체 → Sample, 표출 → 노출로 씀(변경 확인 없음, 디스크립션 설명 글만)
- 그리는 곳: 요청 때 페이지 `Test Status_tobe(작업중)`가 `Test Status_tobe(작업중)-bk`로 이름이 바뀌어 있어 물음 → 「-bk 페이지에 그대로 그리기」(서보경, 2026-12-01 14:52). 페이지 이름이 `{메뉴}_tobe` 꼴이 아님
- 장비 통합 상태 표시: 원본 Label/Status/Round(Running) → Common UX Status/CURECA (Running), 너비 110(원본) · 높이 25(컴포넌트 그대로), 원본 세로 가운데. GNB · LNB는 Common UX Navigation/GNB · LNB T-IOS (Single) · L-IOS, 열린 메뉴 Test Management, Test Status Selected On(Dashboard 작업과 같은 System 값)
- 원본 기획 프레임 안의 빈 프레임(3543:120735, 프레임 밖 2113,3101)과 크기 0 그룹(3543:120736, 프레임 밖 -1225,1256 Icon 1개)은 화면에 보이지 않는 찌꺼기라 옮기지 않음. 케이스 프레임의 같은 빈 프레임 2개도 옮기지 않음
- 원본 케이스 프레임은 Case 3 · 4에 노란 띠가 없고 Case 1 · 2만 노란 띠(Table 인스턴스)가 있음. 화면 MD 케이스 블록대로 3-1 · 4-1 노란 띠를 둠. 원본 케이스 패널(Case 3 패널 1번)은 옮기지 않고 3-1 설명에 더함(화면 MD와 같음)
- 차수 보드 값은 요청자에게 받지 않아 원본 차수 보드 · 시스템 구분 글(`2.1 2차`)대로 `2.1 2차`로 둠. 기획 진행 표시는 원본 `✅ SB-Update : 2026.04.28 (컨펌 완료)` → `검토 완료`로 옮김
- L 화면: 원본 L의 Batch 카드 순서가 003 · 002 · 001이라 복제한 T에서 카드 순서만 바꿈(글자 · 수는 T와 같음, 원본 대조로 확인). LI 화면 MD 화면 예시 글자 표의 「001 카드 Completed 1532」는 1532가 003 카드에 있어 「003 카드」로 고침
- 화면 예시 글자 표(Case 1 ~ 4)대로 Case 3 · 4 조각의 Completed 1532도 1,532로 고침(C8 관련된 곳에 더함), Case 3 조각에도 Not tested가 있어 Not Tested로 고침(C3 관련된 곳에 더함)
- 케이스 3 마무리 확인: 따온 요소 9개 · 점선 사각형 6개의 크기 · 모서리 · 글자 수가 원본과 같음. 인스턴스 안쪽 도형 · 글자 수만 다른데, 원격 사본을 이 파일 원본 컴포넌트(Arrow/Chevron_Right · Square · Status/CURECA)로 바꾼 데서 생김

## 질문 대기

| 번호 (Q) | 질문 | 관련된 곳 (CID · 디스크립션 번호) | 논의 대상 | T · L 같음 | 풀린 날 · 어떻게 |
| --- | --- | --- | --- | --- | --- |
| Q1 | 장비 통합 상태가 Initializing · Stopping · Paused일 때 Test Status 표시 (안: Initializing은 Not Initialized / Ready와 같음, Stopping은 Run Stop 시점 수치에서 멈춤, Paused는 Partial Running / Error와 같음. 요청자 확인 11, 정책 · equipment-states에 없음) | TI-TMG-02 · LI-TMG-02 #1 | | O | 2026-12-02 · 안대로 (정다예) → C9 |
| Q2 | Remaining Time `07 : 04` · Elapsed · Estimated Total Time `hr min` 표기 형식 (기존 디스크립션에 형식 없음, 기존 화면대로 그림) | TI-TMG-02 · LI-TMG-02 #2-1 · #3-1 | | O | 2026-12-02 · 기존대로 (정다예, 화면 그대로). hr · min 표기는 뒤에 요청자 확인 16 답(2026-12-02)으로 `00h 00m` 꼴로 바뀜 → C10 |

## 변경 확인

| 번호 (C) | 기존 화면 | 바꿔 그린 것 | 화면 표기 글자 (기존 → 새) | 관련된 곳 (CID · 디스크립션 번호) | 근거 | T · L 같음 | 업데이트 메모 (O / -) | 확인한 날 · 답 (맞음 / 되돌림) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| C1 | CURECA 구동 상태, 장비 구동 상태 | 장비 통합 상태로 씀 (용어집) | | TI-TMG-02 · LI-TMG-02 #1 | `glossary/terms.csv`, 반영 대기 LI-TMG-02-R02 · TI-TMG-02-R04 | O | - | 맞음 (2026-12-02) |
| C2 | Patial Running | Partial Running으로 씀 (용어집) | | TI-TMG-02 · LI-TMG-02 #1 | `glossary/terms.csv`, 반영 대기 LI-TMG-02-R01 · TI-TMG-02-R02 | O | - | 맞음 (2026-12-02) |
| C3 | 화면 글자 Not tested | Not Tested로 씀 (용어집) | Not tested → Not Tested | TI-TMG-02 · LI-TMG-02 #2-2 · #3-2 · Case 1 · 2 · 3 · 4 | `glossary/terms.csv`, 반영 대기 LI-TMG-02-R01 · TI-TMG-02-R03 | O | - | 맞음 (2026-12-02) |
| C4 | Case 1-1 "Ready가 될 때까지 노출 이후 사라짐" | 모든 Batch가 끝나 Ready가 된 뒤에도 카드를 남겨 두고 다음 Running 시작 때 지움 (POL-SMP-004 규칙 1) | | TI-TMG-02 · LI-TMG-02 #3 · Case 1-1 · Case 4 | POL-SMP-004 규칙 1, 반영 대기 LI-TMG-02-R04 · TI-TMG-02-R06 (요청자 답 안 1) | O | O | 맞음 (2026-12-02) |
| C5 | D.A.PC | D.A PC로 씀 (용어집) | | TI-TMG-02 · LI-TMG-02 #3-1 | `glossary/terms.csv`, POL-SMP-002 | O | - | 맞음 (2026-12-02) |
| C6 | #2-2 Progress>Total · #3-2 Progress/Total 등 표기 다름 | 두 곳 같은 글: Progress (Processed / Total) 아래 Processed · Total · STAT 하위 줄 | | TI-TMG-02 · LI-TMG-02 #2-2 · #3-2 | 반영 대기 LI-TMG-02-R05 · TI-TMG-02-R08 (요청자 답 안 1) | O | - | 맞음 (2026-12-02) |
| C7 | 케이스 참조 LI-TMG-02/Case | TI-TMG-02/Case로 씀 | | TI-TMG-02 #1 · #3 | 반영 대기 TI-TMG-02-R01 | X (TI만) | - | 맞음 (2026-12-02) |
| C8 | Completed 1532 | 천 단위 쉼표 (다른 수량과 같게) | 1532 → 1,532 | TI-TMG-02 · LI-TMG-02 #3-2 Batch 카드 · Case 1-1 · Case 3 · Case 4 | 뒤 단계용 확인 항목 2 (표기) | O | - | 맞음 (오타, 2026-12-01) |
| C9 | #1 장비 통합 상태별 표시에 Initializing · Stopping · Paused 줄 없음 | Initializing = Not Initialized / Ready와 같음, Paused = Partial Running / Error와 같음, Stopping = Run Stop 시점 수치 · 상태 멈춤 줄 | | TI-TMG-02 · LI-TMG-02 #1 | Q1의 답 | O | O | 맞음 (2026-12-02) |
| C10 | #2-1 · #3-1 Elapsed Time · Estimated Total Time, 시간 값 `7 hr 51 min` 꼴 | 언어셋 글자로 씀: Elapsed · Estimated Total, 시간 값 `07h 51m` 꼴 (Case 조각 포함), Case 2 빈 시간 값 `-` | Elapsed Time → Elapsed · Estimated Total Time → Estimated Total · 7 hr 51 min → 07h 51m · 14 hr 55 min → 14h 55m · - min → - | TI-TMG-02 · LI-TMG-02 #2-1 · #3-1 · Case 1 · 2 · 3 · 4 | 요청자 확인 16의 답 (LID-TMG-026 · 027 · 028), Case 2 빈 값은 요청자 확인 19의 답 | O | O | 맞음 (2026-12-02) |
| C11 | #3-1 Batch 카드 항목명 Remaining Time | 언어셋 Batch별 글자로 씀: Remaining (Batch 카드 · Case 조각 포함. #2-1 전체 요약은 Remaining Time 그대로) | Remaining Time → Remaining | TI-TMG-02 · LI-TMG-02 #3-1 · Case 1 · 3 · 4 | 검토 질의 1 (LID-TMG-025) | O | O | 맞음 (2026-12-02) |

## 검토 질의

| 번호 | 받은 날 | 출처 (요청자 · 고객 UX 검토 · 고객 UI 검토) | 질의 | 관련된 곳 (CID · 디스크립션 번호) | 처리 | 처리한 날 |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 2026-12-02 | 요청자 (정다예, R008) | #3-1 Batch 카드 항목명 Remaining Time을 언어셋 기준 Remaining(LID-TMG-025, Batch별 잔여 검사 시간)으로 고침 (요청자 확인 20 답 「화면 그대로」를 Remaining만 바꿈. Start · End는 그대로) | TI-TMG-02 · LI-TMG-02 #3-1 | 고침 (C11) | 2026-12-02 |

## 언어셋

<!-- 4단계 절차 4 순서 1 ~ 4 (2026-12-02). T · L 화면 표기 글자 표가 같아 한 줄로 합침. 공통 글자 규칙(UX가이드 4장)과 다른 글자 없음 -->

| 변경 상태 | CID · 출처 | Language ID | English (변경은 변경 전 → 변경 후) | 번역 대상 (O / - 이유) | 언어셋 DB 대조 |
| --- | --- | --- | --- | --- | --- |
| 신규 | TI-TMG-02 · LI-TMG-02 화면 2-2 · 3-2 · 케이스 Case 1 · 2 · 3 · 4 (C3, 기존 Not tested는 DB에 없음) | LID-DAS-019 | Not Tested | O | 있음 |
| 신규 | TI-TMG-02 · LI-TMG-02 화면 2-1 · 3-1 (C10, 기존 Elapsed Time은 DB에서 삭제된 줄뿐) | LID-TMG-026 | Elapsed | O | 있음 |
| 신규 | TI-TMG-02 · LI-TMG-02 화면 2-1 · 3-1 (C10, 기존 Estimated Total Time은 DB에서 삭제된 줄뿐) | LID-TMG-027 | Estimated Total | O | 있음 |
| 변경 | TI-TMG-02 · LI-TMG-02 화면 2-1 · 3-1 (C10, 시간 값 꼴). 기존 hr은 DB에 없음, min은 기준 밖(System Setting)에 있음. Case 2 `- min`은 `-`로 바뀌어(요청자 확인 19) min이 화면에 남지 않음 | LID-STN-173 | hr · min → 00h 00m | O | 있음 (LID-TMG-028) |
| DB 맞춤 (CID 추가) | TI-TMG-02 · LI-TMG-02 | LID-SPT-003 · LID-SPT-024 · LID-SPT-025 · LID-SPT-026 · LID-SPT-032 · LID-SPT-033 · LID-TMG-004 · LID-TMG-005 | 8개 (Progress · 검사 단계 이름 5개 · Start Date/Time · End Date/Time) | DB 그대로 | 있음 |
| DB 맞춤 (CID 추가) | TI-TMG-02 · LI-TMG-02 화면 1 (장비 통합 상태 값, 요청자 확인 17) | LID-DAS-023 | 1개 (Running - 장비 통합 상태 줄, 참조 시트 LID-COM-SCD-015. 화면 2-3 · 3-3 단계별 진행 Running은 LID-TMG-038 그대로) | DB 그대로 | 있음 |
| 신규 | TI-TMG-02 · LI-TMG-02 화면 3-1 · 케이스 Case 1 · 3 · 4 (C11, 기존 Remaining Time은 화면 2-1에 남아 `신규`) | LID-TMG-025 | Remaining | O | 있음 |
| DB 맞춤 (제거) | TI-TMG-02 · LI-TMG-02 (DB 비고: 일자 정보 · 일자 정보) | LID-TMG-032 · LID-TMG-033 | Start · End (화면은 Start Date/Time · End Date/Time 그대로 - 요청자 확인 20) | - (제거) | 있음 |

- 바뀌지 않아 ID만 채울 줄(화면 MD 표): Test Status LID-TMG-022 · Ready LID-DAS-022 · Not Initialized LID-DAS-020 · Total Batches LID-TMG-023 · Remaining Time LID-TMG-024 · Processed LID-DAS-017 · Total LID-SPT-023 · STAT LID-RUN-024 · Completed LID-TMG-039 · Failed LID-DAS-018 · Batch List LID-TMG-030 · Batch ({n}) LID-TMG-031 · There are no tests in progress. LID-TMG-034, 신규 · 있음 줄의 Elapsed · Estimated Total · Not Tested도 이 화면 줄이라 ID를 채움. Running은 요청자 확인 17 답(장비 상태 줄)으로 화면 MD 표를 두 줄로 나눔: 화면 1 상태값 LID-DAS-023(다른 메뉴 Dashboard 줄, 참조 LID-COM-SCD-015 · 가동 중) · 화면 2-3 · 3-3 단계별 진행 LID-TMG-038(이 화면 줄 · 검사 중)
- LID-TMG-001 Test Order는 LNB 글자라 보지 않음

**새로 넣을 줄**: 없음 (대조가 모두 `있음`)

## 요청자 확인

| # | 생긴 날 | 단계 · 절차 (질문 번호 또는 `예외`) | 물은 것 | 관련된 곳 (CID · 디스크립션 번호 · Language ID) | 답을 받을 때까지 둔 모습 (예외 질문만) | 답 (날짜) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 2026-12-01 | 1단계 · 시작 전 (예외) | 이전 작업 페이지(Test Status_asis)의 무엇을 작업 페이지로 옮길지 | 요청 R005 | 보류 | 케이스 3로 이동 (2026-12-01) |
| 2 | 2026-12-01 | 1단계 · 절차 5 (질문 6, 묶음 1) | 용어 표기 묶음 반영할지 | LI-TMG-02-R01 · R02, TI-TMG-02-R02 · R03 · R04 | | 반영 (2026-12-01) |
| 3 | 2026-12-01 | 1단계 · 절차 5 (질문 6, 묶음 2) | 케이스 참조 이름 반영할지 | TI-TMG-02-R01 | | 반영 (2026-12-01) |
| 4 | 2026-12-01 | 1단계 · 절차 5 (질문 6, 묶음 5) | 반영 대기 14(배치 완료 상태 넣지 않음) 반영할지 | TI-TMG-02-R07 | | 설명 요청 → 요청자 확인 9로 다시 물음 (2026-12-01) |
| 5 | 2026-12-01 | 1단계 · 절차 5 (질문 6, 묶음 3 항목) | Batch 카드 유지 · 초기화 시점 글 | LI-TMG-02-R04 · TI-TMG-02-R06, #3 · Case 1-1 · Case 4 | | 안 1 (2026-12-01) |
| 6 | 2026-12-01 | 1단계 · 절차 5 (질문 6, 묶음 4 항목) | Progress 하위 항목 표기 | LI-TMG-02-R05 · TI-TMG-02-R08, #2-2 · #3-2 | | 예시 다시 정리 요청 → 요청자 확인 10으로 다시 물음 (2026-12-01) |
| 7 | 2026-12-01 | 1단계 · 절차 5 (질문 6, 묶음 6) | 정해지지 않은 항목(상태별 동작) 반영할지 | LI-TMG-02-R03 · TI-TMG-02-R05 | | 설명 요청 → 요청자 확인 11로 다시 물음 (2026-12-01) |
| 8 | 2026-12-01 | 1단계 · 절차 5 (질문 7) | 요건 목록 · 흐름대로 진행하고 2단계로 넘어갈지 | 요건 1 | | 추가 답변 받고 확인 → 요청자 확인 12로 다시 물음 (2026-12-01) |
| 9 | 2026-12-01 | 1단계 · 절차 5 (질문 6, 묶음 5 다시) | 배치 완료 상태값을 Test Status에 넣지 않는 정책(넣자는 것이 아님) 반영할지 | TI-TMG-02-R07 | | 반영 - 배치 상태값을 넣지 않음, 배치 완료는 End Date/Time으로 판단 (Completed 등은 검체 상태값) (2026-12-01). 정정 (2026-12-02, 서보경): Completed 등은 씨젠 상태 정보의 검사 배치 완료 상태가 맞음 — Run Report에서 쓰고 Test Status에는 쓰지 않음 |
| 10 | 2026-12-01 | 1단계 · 절차 5 (질문 6, 묶음 4 항목 다시) | Progress 하위 항목 표기: 안 1 `Progress (Processed / Total)` 아래 Processed · Total · STAT / 안 2 `>`로 맞춤 | LI-TMG-02-R05 · TI-TMG-02-R08, #2-2 · #3-2 | | 안 1 - #2-2 · #3-2 같은 글로, 보기 좋게 정리 (2026-12-01) |
| 11 | 2026-12-01 | 1단계 · 절차 5 (질문 6, 묶음 6 다시) | #1에 Initializing(Not Initialized / Ready와 같음) · Stopping(Run Stop 시점 수치에서 멈춤) · Paused(Partial Running / Error와 같음) 줄을 넣을지 | LI-TMG-02-R03 · TI-TMG-02-R05, #1 | | 안대로 넣음 (2026-12-01) |
| 12 | 2026-12-01 | 1단계 · 절차 5 (질문 7 다시) | 요건 목록 · 흐름대로 진행하고 2단계로 넘어갈지 | 요건 1 | | 이대로 진행 (2026-12-01) |
| 13 | 2026-12-01 | 2단계 · 절차 6 (예외) | 요청자 답(요청자 확인 9: Completed 등은 검체 상태값, 배치 완료는 End Date/Time으로 판단)이 POL-SMP-004 정의 · `glossary/status-values.csv` "검사 배치 완료 상태"(분류 Batch, 씨젠 상태 정보 261119)와 다름 - 정책 · 기준데이터를 고칠지 | POL-SMP-004 정의 · 규칙 4, `glossary/status-values.csv` | Test Status 화면은 규칙 4대로 배치 완료 상태를 넣지 않고 End Date/Time으로 끝남을 보임 (어느 답이든 같음) | 그대로 둠 (추천대로, 2026-12-01). 정정 (2026-12-02, 서보경): 정책서 · 기준데이터가 맞아 그대로 두는 것이 맞음(요청자 확인 9의 「검체 상태값」은 틀림). Test Status 화면 · 화면 MD는 바꿀 것 없음 |
| 14 | 2026-12-01 | 2단계 · 절차 6 (단계 전환) | 3단계(화면 설계)로 넘어갈지 | 요건 1 | | 넘어감 (추천대로, 2026-12-01) |
| 15 | 2026-12-02 | 4단계 · 절차 1 (예외, 이어 가기 순서 6) | basis_start 뒤 바뀐 `policy/equipment-states.md`(DS-0026: Stopping 완료 때 Ready가 아닌 Module이 있으면 Error, Paused에서 Stop 가능)를 이번 작업에 넣을지 (추천: 넣지 않음 - #1이 Ready · Error 표시를 이미 다루고 Q1 안의 Stopping 표시는 바뀌지 않음). POL-SMP-009 변경(DS-0033, Dashboard Orders)은 Test Status 진행률과 상관없어 해당 없음 | TI-TMG-02 · LI-TMG-02 #1 | 화면 그대로 | 넣지 않음 (2026-12-02, 정다예) |
| 16 | 2026-12-02 | 4단계 · 절차 4 (예외, UX 확정 질문과 함께 미리 물음) | 비슷한 글자를 같은 글자로 볼지: `Elapsed Time` ↔ `Elapsed` (LID-TMG-026), `Estimated Total Time` ↔ `Estimated Total` (LID-TMG-027), `hr` · `min` ↔ `00h 00m` (LID-TMG-028). 추천 다른 글자 (Q2 답 기존대로) | TI-TMG-02 · LI-TMG-02 #2-1 · #3-1 | 언어셋 정리 전이라 둔 것 없음 | 언어셋 기준으로 화면 수정 (2026-12-02, 정다예) → C10 |
| 17 | 2026-12-02 | 4단계 · 절차 4 (예외, UX 확정 질문과 함께 미리 물음) | #1 장비 통합 상태 `Running`이 같은 글자인데 번역이 다름: 이 화면 줄 LID-TMG-038 (검체 상태 · 검사 중) ↔ 공통 LID-COM-SCD-015 (장비구동상태 · 가동 중). 추천 장비 상태 줄 | TI-TMG-02 · LI-TMG-02 #1 | 언어셋 정리 전이라 둔 것 없음 | 설명 요청 (2026-12-02) → 같은 번호로 자세히 다시 물음 (R008 Q1, 2026-12-02). 「언어셋에 반영한다는 이야기인지」 되물음 → 화면은 그대로이고 언어셋 줄 · 화면 MD Language ID만 정하는 것이라 답하고 다시 물음 (2026-12-02) → 장비 상태 줄 (추천대로, 2026-12-02, 정다예) - 화면 1 Running = LID-DAS-023(참조 LID-COM-SCD-015), 화면 2-3 · 3-3 단계별 진행 Running은 LID-TMG-038 그대로 |
| 18 | 2026-12-02 | 4단계 · 절차 3 순서 3 (예외, UI 작업 줄 다시) | UI 작업 줄: 앞 답 「대상 아님」(2026-12-02)은 화면 글자가 바뀌지 않는다는 전제였고, 요청자 확인 16 답(C10)으로 화면 표기 글자가 바뀌어 표상 「대상」. 추천 대상 | 요건 1 · TI-TMG-02 · LI-TMG-02 #2-1 · #3-1 | 요건 목록 UI 작업 줄 「대상 아님」(앞 답) | 대상 (추천대로, 2026-12-02, 정다예) |
| 19 | 2026-12-02 | 4단계 · 절차 3 UX 확정 뒤 고칠 때 (예외) | 요청자 확인 16 답(시간 값 `00h 00m` 꼴)으로 고칠 때 Case 2(장비 미구동) Elapsed · Estimated Total 값 `- min`의 표기 (언어셋에 빈 값 꼴 없음). 추천 `-` | TI-TMG-02/Case · LI-TMG-02/Case Case 2-1 · 2-2 | Figma `- min` 그대로 | `-` (추천대로, 2026-12-02, 정다예) → C10 |
| 20 | 2026-12-02 | 4단계 · 절차 4 (예외, 언어셋 대조) | #3-1 Batch 카드 항목명이 언어셋 이 화면 줄과 다름: 화면 `Remaining Time` · `Start Date/Time` · `End Date/Time` ↔ DB `Remaining` (LID-TMG-025, Batch별 잔여 검사 시간) · `Start` (LID-TMG-032) · `End` (LID-TMG-033). 규칙대로면 화면 그대로 · DB 맞춤 (제거)(같은 글자가 LID-TMG-024 · 004 · 005에 있음), 요청자 확인 16 답과 같게 하면 화면을 언어셋대로 고침. 추천 화면 그대로 | TI-TMG-02 · LI-TMG-02 #3-1 | 언어셋 절 DB 맞춤 (제거) 줄로 둠, 화면 그대로 | 화면 그대로 (추천대로, 2026-12-02, 정다예). Remaining만 언어셋 기준으로 고치기로 바꿈 (2026-12-02, 정다예) → 검토 질의 1 · C11 |
| 21 | 2026-12-02 | 4단계 · 절차 4 (UI팀에 넘길 것을 보여 줌) | UI팀에 넘길 것(`templates/ui-handover.md`)을 보여 줌: 작업 범위 TI-TMG-02 / LI-TMG-02 다시 그리기 (글자만), 언어셋 4줄(신규 Not Tested · Elapsed · Estimated Total, 변경 hr · min → 00h 00m) | 요청 R008 | | 보여 줌 (2026-12-02) - UI팀 작업 · 고객 UI 검토 기다림 |
| 22 | 2026-12-02 | 4단계 · 절차 3 UX 확정 뒤 고칠 때 (R008 Q1 · Q2) | 검토 질의 1(C11)로 고친 뒤 최종으로 UX 확정을 할지 · 기계 검사를 한 번 더 할지 (추천 UX 확정 · 하지 않음 - 글자 1개만 바뀜) | 요건 1 · TI-TMG-02 · LI-TMG-02 #3-1 | | UX 확정 · 기계 검사 하지 않음 (추천대로, 2026-12-02, 정다예) |
| 23 | 2026-12-02 | 4단계 · 절차 3 UX 확정 뒤 고칠 때 (UI팀에 넘길 것을 다시 보여 줌) | 바뀐 화면 표기 글자만 `templates/ui-handover.md`로 보여 줌: 작업 범위 TI-TMG-02 / LI-TMG-02 다시 그리기 (글자만), 언어셋 1줄(신규 Remaining LID-TMG-025, 가장 긴 언어 DE Verbleibend) | 요청 R008 | | 보여 줌 (2026-12-02) - UI팀 작업 · 고객 UI 검토 기다림 |
| 24 | 2026-12-02 | 4단계 · 절차 5 (UI 확정) | UI 확정 여부와 고객 UI 검토에서 바뀐 것 | 요청 R008 | | UI 확정됨 - 바뀐 것 없음 (2026-12-02, 정다예) |

## 이 작업의 논의 대상

| 논의 대상 | 상태 (논의 중 / 결정) | 내용 한 줄 | 5단계 반영 |
| --- | --- | --- | --- |

## 이 작업이 남긴 것

- 다른 화면의 반영 대기 항목: 없음 (영향 화면 없음)
- 고친 카탈로그 줄: 없음
- 5단계 정보 업데이트 (2026-12-02, 정다예가 R008로 이어 받음): IA 해당 없음 (새 CID · 바뀐 IA 없음) · 반영 대기 LI-TMG-02-R01 ~ R05 · TI-TMG-02-R01 ~ R08 반영 완료 (closed.md로 옮김) · User Type · L-IOS Client Mode 해당 없음 (권한 · 모드 표와 같음) · 정책 해당 없음 (논의 대상 없음) · 언어셋 test-management.md 재사용 줄 7 · CID 추가 2 · 삭제 2 · ID 변경 기록 1, 화면 MD Language ID 9줄 채움 (Progress · 검사 단계 이름 5 · Start Date/Time · End Date/Time · 00h 00m) · 화면 변경 이력 1줄 (TI-TMG-02 · LI-TMG-02) · Alert / Confirm 해당 없음
