---
status: 진행 중            # 진행 중 | 끝남 | 멈춤
requester: 서보경
menu: Information · Program Info
cids: [TI-INF, LI-INF, TI-INF-01-P, LI-INF-01-P, TI-INF-02-P, LI-INF-02-P]
policies: []
cid_system:
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4710-30361 (작업방 `Program Info_tobe(작업중)` 페이지)
test: false
basis_start: 2026-12-02 11:11 · history 4e0011637
basis:
basis_versions:
  rules:
  policy:
  glossary:
  screens:
  common_ux:
started: 2026-12-02
---
# 작업 기록: Program Info 메뉴를 asis에서 tobe로 옮겨 다시 그림 (케이스 3)

## 단계

| 단계 | 끝낸 날 | 마침 점검 | 남긴 것 |
| --- | --- | --- | --- |
| 1. 시작 · 요건 정의 | 2026-12-02 | 요청자 확인 (2026-12-02) | 겹치는 다른 작업: 없음 |
| 2. 근거 · 분석 | | | |
| 3. 화면 설계 | | | |
| 4. 수정 · 확인 | | | |
| 5. 완료 | | | |

이어서 작업할 곳: 1단계 · 절차 5 Q1 ~ Q5 · Q7 ~ Q9 답 반영함(반영 대기 목록 고침). 요청자 확인 4 (Q6 Data reset 기준 시점) · 5 (Q10 고칠 곳) 답 기다림 (Workbench JKSB-R008) - 답 받으면 Q6 답대로 TI-INF-02-P-R03 고치고, 고칠 곳이 없으면 마침 점검 뒤 2단계로 (다시 읽을 곳: 1단계 `flow/1-requirements.md` 절차 5 "답을 받은 뒤" · "대상 화면의 반영 대기 항목 틀" / 작업 기록 "요청자 확인" · "대상 화면의 반영 대기 항목")

## 요청

- 요청 글: "Program info 메뉴 옮겨줘 / 이전 작업방: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-499739" (Workbench 요청 JKSB-R007, 서보경, 2026-12-02. 그릴 곳을 Dashboard_tobe(완료)로 잘못 보내 멈춤) → "Dashboard 작업페이지로 요청했던 'JKSB-R007' 이거 다시 여기 작업페이지로 해줘" (Workbench 요청 JKSB-R008, 서보경, 2026-12-02, 작업 페이지 `Program Info_tobe(작업중)`)
- 무엇을 옮기는지: 같은 요청자의 앞선 「메뉴 옮겨줘」 요청(Test Status, 작업 기록 20261201-서보경-test-status 요청자 확인 1)에서 "케이스 3로 이동하는 것"이라고 답한 대로 케이스 3(기존 화면 다시 그리기)으로 봄
- 공유 파일 없음. 이전 작업방 = `Program Info_asis(작업중)` 페이지 (3543:499739)

## 요건 목록

### 요건 1. Program Info 메뉴의 기존 화면을 `Program Info_tobe`에 다시 그림
- 요청 상태: 최초
- 경로 분기 기준 (근거) · 읽는 강도: 8 옮겨 다시 그림 (케이스 3) · 케이스 3 (다시 그리기)
- 지나가는 단계: 1 → 2 → 3 → 4 → 5
- UI 작업: 대상 아님 (케이스 3 기본값, 4단계 UX 확정 때 다시 정함)

| 대상 화면 | 케이스 | 작업 대상 | 근거 |
| --- | --- | --- | --- |
| Information (TI-INF) | 3 | O | |
| Information (LI-INF) | 3 | O | 짝 화면 · 함께 고침 (요청 글이 메뉴 전체, 두 화면에 같은 기능 - asis 디스크립션 같음) |
| Release Notes Popup (TI-INF-01-P) | 3 | O | |
| Release Notes Popup (LI-INF-01-P) | 3 | O | 짝 화면 · 함께 고침 (요청 글이 메뉴 전체, 두 화면에 같은 기능) |
| Installation information Popup (TI-INF-02-P) | 3 | O | |
| Installation information Popup (LI-INF-02-P) | 3 | O | 짝 화면 · 함께 고침 (요청 글이 메뉴 전체, 두 화면에 같은 기능) |

작업이 지나가는 단계: 1 → 2 → 3 → 4 → 5

### 찾았지만 대상 아님

다른 화면 없음 (케이스 3 다시 그리기: 요청이 바꾸는 글자 · Common UX 규칙이 없고, 호출 관계로 찾은 화면 MD가 Program Info 메뉴 안의 화면뿐임 - 호출되는 곳은 LNB). 같은 CID 체계의 Run Report (TI-INF-03-01 · TI-INF-03-02)는 Program Info 메뉴가 아니고 `Program Info_asis` 페이지에 없어 넣지 않음

### 영향 화면

없음 - 요청이 바꾸는 글자 · Common UX 번호 · 호출 관계가 없어 1단계에서 찾을 화면이 없음. 2단계에서 정책으로 찾은 것을 더함

## 읽은 화면

| 화면 (CID) | 읽은 것 (화면 MD / 기획 프레임 / 케이스 프레임 / 호출 화면) | Figma 링크 |
| --- | --- | --- |
| Information (TI-INF) | 화면 MD (asis, 케이스 없음 · 참조 섹션 없음) | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-499834 |
| Information (LI-INF) | 화면 MD (asis, 케이스 없음 · 참조 섹션 없음) | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-499930 |
| Release Notes Popup (TI-INF-01-P) | 화면 MD (asis, 케이스 없음 · 참조 섹션 없음) | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-499755 |
| Release Notes Popup (LI-INF-01-P) | 화면 MD (asis, 케이스 없음 · 참조 섹션 없음) | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-499979 |
| Installation information Popup (TI-INF-02-P) | 화면 MD (asis, 케이스 없음 · 참조 섹션 없음) | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-499780 |
| Installation information Popup (LI-INF-02-P) | 화면 MD (asis, 케이스 없음 · 참조 섹션 없음) | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-500004 |

## 뒤 단계용 확인 항목(claude)

| # | 무엇 (절차 4번 순서 3 "뒤 단계로 넘김"의 1 ~ 5) | 관련된 곳 (CID · 디스크립션 번호) | 넘기는 곳 (2단계 / 3단계) | 이어진 번호 (Q · C · 논의 대상 ID / 근거로 풀림) |
| --- | --- | --- | --- | --- |
| 1 | 1. 기능 정의가 안 된 요소: Release Notes 버전 목록의 정렬 순서가 디스크립션에 없음 (화면은 최신 버전 V1.01.005가 맨 위) | TI-INF-01-P · LI-INF-01-P #1 | 3단계 | |
| 2 | 1. 기능 정의가 안 된 요소: #2 버전 표기 형식(`V1.01.005`)과 #5 Program Purpose 문구의 출처(고정 문구인지)가 디스크립션에 없음 | TI-INF · LI-INF #2 · #5 | 3단계 | |
| 3 | 5. 대상 화면에서 찾은 고칠 점: 패널 경로 `Information > Program` (TI-INF) · `Information` (LI-INF) → IA 경로 `Information > Program Info` | TI-INF · LI-INF 화면 정보 | 3단계 | |
| 4 | 5. 대상 화면에서 찾은 고칠 점: 로고 옆 글자 `TIOS` · `LIOS` → `T-IOS` · `L-IOS` (용어집 표준어인지 2단계 용어 대조에서 확인) | TI-INF · LI-INF #1 · LNB | 2단계 (용어 대조) | |
| 5 | 4. 요청과 기존 화면이 맞지 않는 곳: Installation information #3 Language "최초 설치 시 선택한 언어"와 System Setting의 Language 변경(POL-COM-004 규칙 2 · 5) - 설치 뒤 언어를 바꿀 수 있으면 무엇을 보이는지 (반영 대기 TI-INF-02-P-R02) | TI-INF-02-P · LI-INF-02-P #3 | 2단계 (정책 대조, 못 풀면 3단계 질문 대기) | 1단계 요청자 답으로 풀림 (R008 Q9: 최초 설치 때 언어 그대로, 고객 결정, 2026-12-02) |

- Module · Unit 이름 대조(케이스 3 순서 6): 대상 화면에 Module · Unit 이름 없음

## 대상 화면의 반영 대기 항목

| 묶음 (근거) | 화면 (CID) | 항목 ID | 변경 전 | 변경 후 | 반영 / 이번엔 안 함 / 제외 (바꾸지 않음) |
| --- | --- | --- | --- | --- | --- |
| 1 IA 경로 · CID 맞춤 (`ia/ia-screens.csv`) | Release Notes Popup (LI-INF-01-P) | LI-INF-01-P-R01 | 경로 "Information > Installation information Popup" | Information > Program Info > Release Notes | 반영 (Q1) |
| 1 IA 경로 · CID 맞춤 (`ia/ia-screens.csv`) | Release Notes Popup (TI-INF-01-P) | TI-INF-01-P-R01 | 경로 "Information > Installation information Popup" | Information > Program Info > Release Notes | 반영 (Q1) |
| 1 IA 경로 · CID 맞춤 (`ia/ia-screens.csv`) | Installation information Popup (LI-INF-02-P) | LI-INF-02-P-R01 | 화면 정보 CID "LI-INF-01-P" | LI-INF-02-P | 반영 (Q1) |
| 1 IA 경로 · CID 맞춤 (`ia/ia-screens.csv`) | Information (LI-INF) | LI-INF-R03 | 0 진입 방법 "LNB의 ‘Information’" | LNB의 Information > Program Info | 반영 (Q1) |
| 1 IA 경로 · CID 맞춤 (`ia/ia-screens.csv`) | Information (TI-INF) | TI-INF-R03 | 0 진입 방법 "LNB의 ‘Information’" | "LNB의 Information > Program Info" | 반영 (Q1) |
| 2 용어 표기 (`glossary/terms.csv`) | Information (LI-INF) | LI-INF-R02 | 0 "Cureca 프로그램" | CURECA | 반영 (Q2) |
| 2 용어 표기 (`glossary/terms.csv`) | Information (TI-INF) | TI-INF-R01 | 0 "Cureca 프로그램" | CURECA | 반영 (Q2) |
| 3 [OK] · [X] 버튼 동작 (화면 글자) | Release Notes Popup (LI-INF-01-P) | LI-INF-01-P-R02 | [OK], [X] 버튼 동작 설명 없음 | 버튼 동작 추가 (팝업 닫힘) | 반영 (Q3) |
| 3 [OK] · [X] 버튼 동작 (화면 글자) | Release Notes Popup (TI-INF-01-P) | TI-INF-01-P-R03 | [OK], [X] 버튼 동작 설명 없음 | 버튼 동작 추가 (팝업 닫힘) | 반영 (Q3) |
| 3 [OK] · [X] 버튼 동작 (화면 글자) | Installation information Popup (TI-INF-02-P) | TI-INF-02-P-R01 | [OK], [X] 버튼 동작 설명 없음 | 버튼 동작 추가 (팝업 닫힘) | 반영 (Q3) |
| 3 [OK] · [X] 버튼 동작 (화면 글자) | Installation information Popup (LI-INF-02-P) | LI-INF-02-P-R02 | [OK], [X] 버튼 동작 설명 없음, Language·Data reset 기준 시점 | TI-INF-02-P 반영 대기 목록 1~3과 같이 | 반영 (Q3, Language는 Q9 · Data reset은 Q6 답을 따름: 둘 다 최초 설치 때 값 그대로) |
| 4 LI-INF 화면 정보 (항목으로 꺼내 물음) | Information (LI-INF) | LI-INF-R01 | 화면 정보 CID "LI-STN-02", 경로 "Information", Ver 1.0 (TI-INF는 2.0) | LI-INF, Information > Program Info, 버전 확인 | 반영 (Q4, Ver 1.0 그대로) |
| 5 Release Notes 이름 (항목으로 꺼내 물음) | Release Notes Popup (TI-INF-01-P) | TI-INF-01-P-R02 | "Release Notes"(화면), "Release Note"(IA) | 하나로 통일 | 반영 (Q5, Release Notes) |
| 5 Release Notes 이름 (항목으로 꺼내 물음) | Information (TI-INF) | TI-INF-R04 | 버튼 "Release Notes", IA "Release Note" | 하나로 통일 | 반영 (Q5, Release Notes) |
| 6 Data reset 기준 시점 (항목으로 꺼내 물음) | Installation information Popup (TI-INF-02-P) | TI-INF-02-P-R03 | 4 Data reset이 최초 설치 때 값인지, 업데이트 때 값인지 (1은 최신 업데이트 일시) | 기준 시점을 1과 맞춤 | 제외 (Q6, 바꾸지 않음: 1 · 2 설치 일시 · 버전은 최신 설치 기준, 4 Data reset은 최초 설치 때 선택한 값 - 지금 디스크립션 그대로) |
| 7 무엇으로 바꿀지 아직 정해지지 않은 항목 | Information (TI-INF) | TI-INF-R02 | 화면 이름 "Information", IA 화면 이름 "Program Info" | 하나로 맞춤 | 반영 (Q7, Program Info) |
| 7 무엇으로 바꿀지 아직 정해지지 않은 항목 | Information (TI-INF) | TI-INF-R05 | LNB Information 아래 "Manual" | IA에 User Manual 화면 없음. 메뉴 유지 여부 확인 | 이번엔 안 함 (Q8) |
| 7 무엇으로 바꿀지 아직 정해지지 않은 항목 | Information (LI-INF) | LI-INF-R04 | LNB Information 아래 "Manual" | IA에 User Manual 화면 없음. 메뉴 유지 여부 확인 | 이번엔 안 함 (Q8) |
| 7 무엇으로 바꿀지 아직 정해지지 않은 항목 | Installation information Popup (TI-INF-02-P) | TI-INF-02-P-R02 | 3 Language "최초 설치 시 선택한 언어" | 설치 후 언어를 바꿀 수 있으면 현재 언어인지 설치 시 언어인지 정함 | 제외 (Q9, 바꾸지 않음: 최초 설치 때 언어 그대로, 고객 결정) |

## 근거
<!-- 2단계. 틀은 flow/2-evidence.md "작업 기록에 쓰는 것"의 "근거 틀" -->

## 설계
<!-- 3단계. 틀은 flow/3-design.md "남는 것". 질문 대기 · 변경 확인은 이 절이 아니라 아래 표에 적음 -->

## 질문 대기

| 번호 (Q) | 질문 | 관련된 곳 (CID · 디스크립션 번호) | 논의 대상 | T · L 같음 | 풀린 날 · 어떻게 |
| --- | --- | --- | --- | --- | --- |

## 변경 확인

| 번호 (C) | 기존 화면 | 바꿔 그린 것 | 화면 표기 글자 (기존 → 새) | 관련된 곳 (CID · 디스크립션 번호) | 근거 | T · L 같음 | 업데이트 메모 (O / -) | 확인한 날 · 답 (맞음 / 되돌림) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |

## 검토 질의
<!-- 4단계 절차 2번. 틀은 flow/4-revise-verify.md "검토 질의 틀" -->

## 언어셋
<!-- 4단계 절차 4번. 틀은 flow/4-revise-verify.md "언어셋 틀" -->

## 요청자 확인

| # | 생긴 날 | 단계 · 절차 (질문 번호 또는 `예외`) | 물은 것 | 관련된 곳 (CID · 디스크립션 번호 · Language ID) | 답을 받을 때까지 둔 모습 (예외 질문만) | 답 (날짜) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 2026-12-02 | 1단계 · 절차 5 (질문 6, 묶음 1 ~ 3) | 반영 대기 묶음 1 IA 경로 · CID 맞춤 · 묶음 2 용어 표기 · 묶음 3 [OK] · [X] 버튼 동작을 반영할지 (R008 Q1 ~ Q3) | LI-INF-01-P-R01 · R02, TI-INF-01-P-R01 · R03, LI-INF-02-P-R01 · R02, TI-INF-02-P-R01, LI-INF-R02 · R03, TI-INF-R01 · R03 | | Q1 · Q2 · Q3 모두 반영 (2026-12-02) |
| 2 | 2026-12-02 | 1단계 · 절차 5 (질문 6, 묶음 4 ~ 7 항목) | LI-INF 화면 정보 Ver · Release Notes 이름 · Data reset 기준 시점 · 화면 이름 · Manual 메뉴 · Language 값을 어떻게 할지 (R008 Q4 ~ Q9) | LI-INF-R01 · R04, TI-INF-01-P-R02, TI-INF-R02 · R04 · R05, TI-INF-02-P-R02 · R03 | | Q4 1.0 그대로 · Q5 Release Notes · Q6 되물음 (Data reset이 어디 있는지, 무슨 말인지 → 4번 줄로 다시 물음) · Q7 Program Info · Q8 이번엔 안 함 · Q9 최초 설치 때 언어만 남김 (고객 결정) (2026-12-02) |
| 3 | 2026-12-02 | 1단계 · 절차 5 (질문 7) | 요건 목록과 흐름대로 진행할지 (2단계로 넘어갈지 함께, R008 Q10) | 요건 1 | | 고칠 곳 있음 - 고칠 곳은 적지 않음 (→ 5번 줄로 다시 물음) (2026-12-02) |
| 4 | 2026-12-02 | 1단계 · 절차 5 (질문 6 다시, R008 Q6) | Installation information #4 Data reset(「최초 설치 시, 데이터 초기화 여부에 Y/N 선택한 정보 표기」)의 기준 시점: 최초 설치 / 최신 설치 · 업데이트 / 이번엔 안 함 - 항목 설명을 붙여 다시 물음 | TI-INF-02-P-R03, TI-INF-02-P · LI-INF-02-P #4 | | 1 · 2 일시 · 버전은 최신 설치 버전 기준, 4 Data reset은 최초 설치 때 선택한 내역 → 지금 디스크립션 그대로, TI-INF-02-P-R03 제외 (2026-12-02) |
| 5 | 2026-12-02 | 1단계 · 절차 5 (질문 7 다시, R008 Q10) | 「고칠 곳 있음」의 고칠 곳이 Q6뿐인지, 다른 곳이 있는지 | 요건 1 | | Q6만 → 요건 목록 · 흐름 그대로 진행 (2026-12-02) |

## 이 작업의 논의 대상

| 논의 대상 | 상태 (논의 중 / 결정) | 내용 한 줄 | 5단계 반영 |
| --- | --- | --- | --- |

## 이 작업이 남긴 것

- 다른 화면의 반영 대기 항목:
- 고친 카탈로그 줄:
