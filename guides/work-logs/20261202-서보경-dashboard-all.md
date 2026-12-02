---
status: 진행 중            # 진행 중 | 끝남 | 멈춤
requester: 서보경
menu: Dashboard(All)
cids: [TI-ADS, TI-ADS-P]
policies: []
cid_system:
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4710-56350 (작업방 `Dashboard-all_tobe(작업중)` 페이지)
test: false
basis_start: 2026-12-02 20:08 · history 8f668b856
basis:
basis_versions:
  rules:
  policy:
  glossary:
  screens:
  common_ux:
started: 2026-12-02
---
# 작업 기록: Dashboard(All) 메뉴를 asis에서 tobe로 옮겨 다시 그림 (케이스 3)

## 단계

| 단계 | 끝낸 날 | 마침 점검 | 남긴 것 |
| --- | --- | --- | --- |
| 1. 시작 · 요건 정의 | 2026-12-02 | 요청자 확인 (2026-12-02) | 겹치는 다른 작업: 없음 |
| 2. 근거 · 분석 | | | |
| 3. 화면 설계 | | | |
| 4. 수정 · 확인 | | | |
| 5. 완료 | | | |

이어서 작업할 곳: 2단계 · 처음부터 (1단계 마침 점검 통과 2026-12-02)

## 요청

- 요청 글: "dashboard(all) 메뉴 옮겨줘 / 이전 페이지: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-39155" (Workbench 요청 JKSB-R012, 서보경, 2026-12-02, 작업 페이지 `Dashboard-all_tobe(작업중)`)
- 무엇을 옮기는지: 같은 요청자의 앞선 「메뉴 옮겨줘」 요청(Test Status, 작업 기록 20261201-서보경-test-status 요청자 확인 1)에서 "케이스 3로 이동하는 것"이라고 답한 대로 케이스 3(기존 화면 다시 그리기)으로 봄 (Program Info 20261202-서보경-program-info와 같음)
- 공유 파일 없음. 이전 페이지 = `Dashboard-all_asis(작업중)` 페이지 (3543:39155)

## 요건 목록

### 요건 1. Dashboard(All) 메뉴의 기존 화면을 `Dashboard-all_tobe`에 다시 그림
- 요청 상태: 최초
- 경로 분기 기준 (근거) · 읽는 강도: 8 옮겨 다시 그림 (케이스 3) · 케이스 3 (다시 그리기)
- 지나가는 단계: 1 → 2 → 3 → 4 → 5
- UI 작업: 대상 아님 (케이스 3 기본값, 4단계 UX 확정 때 다시 정함)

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
| 1 | 1. 기능 정의가 안 된 요소: #9 Instrument Status · #10 Instrument Info에서 값이 0인 칸을 화면은 `-`로 보임 - 디스크립션에 0일 때 표기가 없음 | TI-ADS #9 · #10 | 3단계 | |
| 2 | 1. 기능 정의가 안 된 요소: 장비 카드의 순서(Index 순인지)가 디스크립션에 없음 | TI-ADS #1 · 장비 카드 | 3단계 | |
| 3 | 2. Alert · Confirm 보완 필요 지점: 이름을 바꾼 뒤 [Cancel]을 누르면 묻지 않고 닫힘("변경사항 저장되지 않음") - 다시 묻는 Confirm이 디스크립션에 없음 | TI-ADS-P #2 | 2단계 (Alert 카탈로그 · 정책 대조) | |
| 4 | 1. 기능 정의가 안 된 요소: #11 [전체화면 보기]의 전체 화면 모양(「하단 이미지 참조」)이 asis 화면 MD에 없음. 요청자가 asis 페이지에 이미지를 갖다 둠(UI 확정 뒤 UX 미반영분, 요청자 확인 5) - 3단계에서 그 이미지를 읽고 전체 화면 모드와 우측 상단 [X] 닫기 버튼을 보이는 케이스 하나를 만듦 (근거: 요청자) | TI-ADS #11 | 3단계 (케이스) | |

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
| 1 | 2026-12-02 | 1단계 · 절차 5 (질문 6, 묶음 1 · 2 항목, R012 Q1 ~ Q7) | 반영 대기 항목마다 바뀔 글을 넣을지: 화면 이름 오타 · 안내 문구 문법 · 글자 수 표시 · 장비명 형식 · Not Tested · #9 상태값 4개 · #10 Enabled | TI-ADS-P-R01 · R02 · R03, TI-ADS-R02 · R03 · R04 · R05 | | Q1 ~ Q7 모두 안대로 넣음 (2026-12-02) |
| 2 | 2026-12-02 | 1단계 · 절차 5 (질문 6, 묶음 3 Claude 안, R012 Q8 · Q9) | Display Name 규칙 · #0 끊긴 문장의 Claude 안을 넣을지 | TI-ADS-P-R04, TI-ADS-R01 | | Q8 · Q9 안대로 넣음 (2026-12-02) |
| 3 | 2026-12-02 | 1단계 · 절차 4 (asis 추출 빠짐, R012 Q10) | TI-ADS #11 [전체화면 보기] 디스크립션이 가리키는 「하단 이미지」가 asis 화면 MD에 없음 - 추출해 더할지 | TI-ADS #11 | | 답 없음 (Q10 빠짐) → 다시 물음 (2026-12-02) |
| 4 | 2026-12-02 | 1단계 · 절차 5 (질문 7, R012 Q11) | 요건 목록과 흐름대로 진행할지 (2단계로 넘어갈지 함께) | 요건 1 | | 답 없음 (Q11 빠짐) → 다시 물음 (2026-12-02) |
| 5 | 2026-12-02 | 1단계 · 절차 4 · 5 (3 · 4번 줄 다시, R012 Q10 · Q11) | 3번 줄(asis 이미지 추출) · 4번 줄(요건 목록대로 진행, 2단계로)을 다시 물음 | TI-ADS #11, 요건 1 | | Q10: 요청자가 asis 페이지에 이미지를 갖다 둠(UI 확정 뒤 UX에 반영하지 않아 생긴 것) - 닫기 [X] 버튼이 있다는 것을 케이스 예시 하나로 만들어 넣어 달라 · Q11: 나머지는 그대로 진행 (2026-12-02) |

## 이 작업의 논의 대상

| 논의 대상 | 상태 (논의 중 / 결정) | 내용 한 줄 | 5단계 반영 |
| --- | --- | --- | --- |

## 이 작업이 남긴 것

- 다른 화면의 반영 대기 항목:
- 고친 카탈로그 줄:
