---
status: 진행 중            # 진행 중 | 끝남 | 멈춤
requester: 서보경
menu: Test Management · Test Status
cids: [TI-TMG-02, LI-TMG-02]
policies: []
cid_system:
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4379-101133 (작업방 `Test Status_tobe(작업중)-bk` 페이지)
test: false
basis_start: 2026-12-01 10:19 · history 529f95bc2
basis:
basis_versions:
  rules:
  policy:
  glossary:
  screens:
  common_ux:
started: 2026-12-01
---
# 작업 기록: Test Status 메뉴를 asis에서 tobe로 옮겨 다시 그림 (케이스 3)

## 단계

| 단계 | 끝낸 날 | 마침 점검 | 남긴 것 |
| --- | --- | --- | --- |
| 1. 시작 · 요건 정의 | 2026-12-01 | 요청자 확인 (2026-12-01) | 겹치는 다른 작업: 없음 |
| 2. 근거 · 분석 | | | |
| 3. 화면 설계 | | | |
| 4. 수정 · 확인 | | | |
| 5. 완료 | | | |

이어서 작업할 곳: 2단계 · 처음부터 (1단계 요청자 확인 2026-12-01 끝남)

## 요청

- 요청 글: "Test status 메뉴 옮겨줘 / 이전 작업페이지: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-97052" (Workbench 요청 R005, 서보경, 2026-12-01). 무엇을 옮기는지 물은 답: "케이스 3로 이동하는 것을 말하는거야." (2026-12-01 10:17)
- 공유 파일 없음. 이전 작업 페이지 = `Test Status_asis(작업중)` (3543:97052)

## 요건 목록

### 요건 1. Test Status 메뉴의 기존 화면을 `Test Status_tobe`에 다시 그림
- 요청 상태: 최초
- 경로 분기 기준 (근거) · 읽는 강도: 8 옮겨 다시 그림 (케이스 3) · 케이스 3 (다시 그리기)
- 지나가는 단계: 1 → 2 → 3 → 4 → 5
- UI 작업: 대상 아님 (케이스 3 기본값, 4단계 UX 확정 때 다시 정함)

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
| 1 | 1. 기능 정의가 안 된 요소: Remaining Time 표기 `07 : 04`의 형식(시 : 분)과 Elapsed · Estimated Total Time `hr min` 표기 규칙이 디스크립션에 없음 | TI-TMG-02 · LI-TMG-02 #2-1 · #3-1 | 3단계 | |
| 2 | 5. 대상 화면에서 찾은 고칠 점: `Completed 1532` → `Completed 1,532` (다른 수량은 천 단위 쉼표) | TI-TMG-02 · LI-TMG-02 Batch 카드 · Case 1-1 | 3단계 | |
| 3 | 5. 대상 화면에서 찾은 고칠 점: `D.A.PC` → `D.A PC` (용어집 표준어, D.A.PC는 쓰지 않는 말) | TI-TMG-02 · LI-TMG-02 #3-1 End Date/Time | 3단계 | |
| 4 | 5. 대상 화면에서 찾은 고칠 점: Case 1-1 "장비가 Ready상태가 될 때까지 노출 이후 해당 페이지에서 사라짐"과 #3 · Case 4 "다음 Running 시작 시 초기화"가 다름 (반영 대기 LI-TMG-02-R04 · TI-TMG-02-R06과 같은 것, 요청자 확인 5의 답으로 고침) | TI-TMG-02 · LI-TMG-02 #3 · Case 1-1 · Case 4 | 3단계 | |
| 5 | 3. 이번에 넣기로 한 `대기 (확인 필요)` 항목: #1 Initializing · Stopping · Paused 때 화면 (안: Initializing = Not Initialized / Ready와 같음, Stopping = Run Stop 시점 수치에서 멈춤, Paused = Partial Running / Error와 같음) | TI-TMG-02-R05 · LI-TMG-02-R03, #1 | 2단계 (정책 · 상태값으로 근거 찾음, 없으면 3단계 질문 대기) | |
| 6 | 4. 요청과 기존 자료가 맞지 않는 곳: `policy/policy-backlog.md` 14 · POL-SMP-004 규칙 4는 Completed · Failed · Not Tested · Partially Completed · Stopped를 "검사 배치 완료 상태"라 부르나, 요청자는 검체 상태값이고 배치 완료는 End Date/Time으로 판단한다고 답함 (요청자 확인 9) | TI-TMG-02 · LI-TMG-02 #2-2 · #3-1 · #3-2 | 2단계 (정책 대조, 정책서 표현이 다르면 논의 대상) | |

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
| 5 정책 반영 대기 14 (`policy/policy-backlog.md` 14) | Test Status (TI-TMG-02) | TI-TMG-02-R07 | 2-2·3-2에 Completed, Failed, Not Tested (Product 수량) 표시. 검사 배치 완료 상태값은 화면에 없음 | 배치 상태값을 넣지 않음. Completed · Failed · Not Tested 등은 검체(Product) 상태값이고, 배치 완료는 End Date/Time(날짜)으로 판단 (2026-12-01 서보경 답) | 반영 (2026-12-01) |
| 6 무엇으로 바꿀지 아직 정해지지 않은 항목 | Test Status (LI-TMG-02) | LI-TMG-02-R03 | 1 상태별 동작에 Initializing, Stopping, Paused 없음 | #1에 줄 더함: Initializing - Not Initialized / Ready와 같음 / Stopping - Run Stop 시점 수치에서 멈춤 / Paused - Partial Running / Error와 같음 (2026-12-01 서보경 답 안대로, 2단계 정책 확인 · 근거 없으면 질문 대기) | 반영 (2026-12-01) |
| 6 무엇으로 바꿀지 아직 정해지지 않은 항목 | Test Status (TI-TMG-02) | TI-TMG-02-R05 | 1 상태별 동작에 Not Initialized / Ready, Running, Partial Running / Error만 있음 (Initializing, Stopping, Paused 없음) | #1에 줄 더함: Initializing - Not Initialized / Ready와 같음 / Stopping - Run Stop 시점 수치에서 멈춤 / Paused - Partial Running / Error와 같음 (2026-12-01 서보경 답 안대로, 2단계 정책 확인 · 근거 없으면 질문 대기) | 반영 (2026-12-01) |

## 근거

## 설계

## 질문 대기

| 번호 (Q) | 질문 | 관련된 곳 (CID · 디스크립션 번호) | 논의 대상 | T · L 같음 | 풀린 날 · 어떻게 |
| --- | --- | --- | --- | --- | --- |

## 변경 확인

| 번호 (C) | 기존 화면 | 바꿔 그린 것 | 화면 표기 글자 (기존 → 새) | 관련된 곳 (CID · 디스크립션 번호) | 근거 | T · L 같음 | 업데이트 메모 (O / -) | 확인한 날 · 답 (맞음 / 되돌림) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |

## 검토 질의

## 언어셋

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
| 9 | 2026-12-01 | 1단계 · 절차 5 (질문 6, 묶음 5 다시) | 배치 완료 상태값을 Test Status에 넣지 않는 정책(넣자는 것이 아님) 반영할지 | TI-TMG-02-R07 | | 반영 - 배치 상태값을 넣지 않음, 배치 완료는 End Date/Time으로 판단 (Completed 등은 검체 상태값) (2026-12-01) |
| 10 | 2026-12-01 | 1단계 · 절차 5 (질문 6, 묶음 4 항목 다시) | Progress 하위 항목 표기: 안 1 `Progress (Processed / Total)` 아래 Processed · Total · STAT / 안 2 `>`로 맞춤 | LI-TMG-02-R05 · TI-TMG-02-R08, #2-2 · #3-2 | | 안 1 - #2-2 · #3-2 같은 글로, 보기 좋게 정리 (2026-12-01) |
| 11 | 2026-12-01 | 1단계 · 절차 5 (질문 6, 묶음 6 다시) | #1에 Initializing(Not Initialized / Ready와 같음) · Stopping(Run Stop 시점 수치에서 멈춤) · Paused(Partial Running / Error와 같음) 줄을 넣을지 | LI-TMG-02-R03 · TI-TMG-02-R05, #1 | | 안대로 넣음 (2026-12-01) |
| 12 | 2026-12-01 | 1단계 · 절차 5 (질문 7 다시) | 요건 목록 · 흐름대로 진행하고 2단계로 넘어갈지 | 요건 1 | | 이대로 진행 (2026-12-01) |

## 이 작업의 논의 대상

| 논의 대상 | 상태 (논의 중 / 결정) | 내용 한 줄 | 5단계 반영 |
| --- | --- | --- | --- |

## 이 작업이 남긴 것

- 다른 화면의 반영 대기 항목:
- 고친 카탈로그 줄:
