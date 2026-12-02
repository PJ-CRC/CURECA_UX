---
status: 끝남              # 진행 중 | 끝남 | 멈춤
requester: 서보경
menu: Information · Program Info
cids: [TI-INF, LI-INF, TI-INF-01-P, LI-INF-01-P, TI-INF-02-P, LI-INF-02-P]
policies: []
cid_system:
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4710-30361 (작업방 `Program Info_tobe(작업중)` 페이지)
test: false
basis_start: 2026-12-02 11:11 · history 4e0011637
basis: 2026-12-02 19:47 · history ce813e50c
basis_versions:
  rules: CURECA 작업규칙 @2026-12-02 19:20
  policy: CURECA 정책서 @2026-12-02 10:53
  glossary: 기준데이터 @2026-11-30 19:08
  screens: 화면 정의서 @2026-12-02 19:46
  common_ux: Common UX (common-ux/comm-index.md) @2026-12-02 19:42
started: 2026-12-02
---
# 작업 기록: Program Info 메뉴를 asis에서 tobe로 옮겨 다시 그림 (케이스 3)

## 단계

| 단계 | 끝낸 날 | 마침 점검 | 남긴 것 |
| --- | --- | --- | --- |
| 1. 시작 · 요건 정의 | 2026-12-02 | 요청자 확인 (2026-12-02) | 겹치는 다른 작업: 없음 |
| 2. 근거 · 분석 | 2026-12-02 | 물을 것 없음 | 정책 수정 범위 없음 · 영향 화면 없음 |
| 3. 화면 설계 | 2026-12-02 | 기계 검사 통과 (2026-12-02) | 섹션 6개 (T · L), 화면 MD 6개, 질문 대기 1 · 변경 확인 4 남음 |
| 4. 수정 · 확인 | 2026-12-02 | 통과 (2026-12-02) | UI 확정 해당 없음 (요건 1 UI 작업 줄 대상 아님 - 요청자 확인 8, 케이스 3), UX 확정 (2026-12-02) · 내부 검토 반영 (요청자 서보경이 R008 Q1 「밑에거(Q3 · Q4 · Q5) 다하고 확정」, 고객 검토 없음), 기계 검사 한 번 더 통과 (2026-12-02, TI-INF · LI-INF - 검토 질의 2 · C15 뒤), 재설계 후 변경 내역 메모 4개 (TI-INF 4856:3884 · LI-INF 4856:3886 · TI-INF-02-P 4856:3888 · LI-INF-02-P 4856:3890) |
| 5. 완료 | 2026-12-02 | 통과 (2026-12-02) | 반영 |

이어서 작업할 곳: 5단계 · 끝남 (2026-12-02)

(4단계 때 줄) 4단계 · 절차 1 사용자 확인 목록 반영함 · 기계 검사 통과, 그 뒤 검토 질의 2로 TI-INF · LI-INF #2 버전을 V1.01.005로 되돌림(C13 되돌림), 요청자 확인 8 UI 작업 줄 = 대상 아님 받음, 요청자 확인 7 · 9 · 10 · 11(UX 확정 · Program Purpose 본문 3줄 · 기계 검사 한 번 더 · 제목 · 부제 마침표) → Q4 검토함 · Q5 DB 글자로(C15) 반영, 기계 검사 통과, UX 확정 기입 (2026-12-02), 업데이트 메모 4개, 절차 4 언어셋 대조함 - 요청자 확인 9(Program Purpose 본문: 언어셋 3줄 그대로 / 한 줄로 합침) 답 기다림(R008 Q3). 답 받으면 "언어셋" 절 본문 줄 · 화면 MD Language ID를 정하고, UI 작업 대상 아님이라 UI 확정 해당 없음으로 절차 6(마침 점검)부터 (다시 읽을 곳: 4단계 `flow/4-revise-verify.md` 절차 4 순서 5 · 절차 6 · 마침 점검 / 작업 기록 "요청자 확인" · "언어셋")

## 요청

- 요청 글: "Program info 메뉴 옮겨줘 / 이전 작업방: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-499739" (Workbench 요청 JKSB-R007, 서보경, 2026-12-02. 그릴 곳을 Dashboard_tobe(완료)로 잘못 보내 멈춤) → "Dashboard 작업페이지로 요청했던 'JKSB-R007' 이거 다시 여기 작업페이지로 해줘" (Workbench 요청 JKSB-R008, 서보경, 2026-12-02, 작업 페이지 `Program Info_tobe(작업중)`)
- 무엇을 옮기는지: 같은 요청자의 앞선 「메뉴 옮겨줘」 요청(Test Status, 작업 기록 20261201-서보경-test-status 요청자 확인 1)에서 "케이스 3로 이동하는 것"이라고 답한 대로 케이스 3(기존 화면 다시 그리기)으로 봄
- 공유 파일 없음. 이전 작업방 = `Program Info_asis(작업중)` 페이지 (3543:499739)

## 요건 목록

### 요건 1. Program Info 메뉴의 기존 화면을 `Program Info_tobe`에 다시 그림
- 요청 상태: 최초
- 경로 분기 기준 (근거) · 읽는 강도: 8 옮겨 다시 그림 (케이스 3) · 케이스 3 (다시 그리기)
- 지나가는 단계: 1 → 2 → 3 → 4 → 5
- UI 작업: 대상 아님 (2026-12-02 UX 확정 때 요청자 서보경 확인, 요청자 확인 8 - 화면 표기 글자는 바뀜: 화면 제목 · Installation Information · Data Reset · Program Purpose 제목 · 부제 마침표)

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
| 1 | 1. 기능 정의가 안 된 요소: Release Notes 버전 목록의 정렬 순서가 디스크립션에 없음 (화면은 최신 버전 V1.01.005가 맨 위) | TI-INF-01-P · LI-INF-01-P #1 | 3단계 | C7 |
| 2 | 1. 기능 정의가 안 된 요소: #2 버전 표기 형식(`V1.01.005`)과 #5 Program Purpose 문구의 출처(고정 문구인지)가 디스크립션에 없음 | TI-INF · LI-INF #2 · #5 | 3단계 | Q1 (#2 버전 표기 형식) · 근거로 풀림 (#5 기존 디스크립션 "현재 화면기준으로 문구 적용") |
| 3 | 5. 대상 화면에서 찾은 고칠 점: 패널 경로 `Information > Program` (TI-INF) · `Information` (LI-INF) → IA 경로 `Information > Program Info` | TI-INF · LI-INF 화면 정보 | 3단계 | C3 |
| 4 | 5. 대상 화면에서 찾은 고칠 점: 로고 옆 글자 `TIOS` · `LIOS` → `T-IOS` · `L-IOS` (용어집 표준어인지 2단계 용어 대조에서 확인) | TI-INF · LI-INF #1 · LNB | 2단계 (용어 대조) | 근거로 풀림 (`glossary/terms.csv` T-IOS / L-IOS: TIOS · LIOS는 문서 표기로 쓸 때만 쓰지 않음 - 로고 화면 글자는 바꾸지 않음, 용어 목록) |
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

요건 1 (경로 분기 기준 8 · 케이스 3 다시 그리기)만 2단계를 지나감. 읽은 강도: 케이스 3 (다시 그리기) 그대로. 대상 화면에 `basis`가 없어(To-Be 화면 MD 빈 틀) basis 뒤 바뀐 정책은 보지 않음.

**읽은 자료 목록**

| 요건 | 종류 | 자료 (ID · 파일) | 연결 근거 (왜 이 요건과 관련 있나) | 설계에 씀 (O / -) | 쓰는 화면 · 요소 | 설계에 쓸 규칙 (번호 · 문장, `-`면 쓰지 않는 이유) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 정책 | 정책 찾는 길 ① ~ ③ (`policy/` 머리말 `cids` · 화면 MD 머리말 `policies` · 본문 · 반영 대기 줄) | 대상 6개 CID를 찾음 | - | | 대상 CID가 걸린 정책 없음. `cids`에 INF가 있는 POL-COM-006 · POL-SMP-002 · POL-SMP-004는 Run Report (TI-INF-03-01 · TI-INF-03-02)만이라 이 작업 화면이 아님. 화면 MD `policies: []`, 본문 · 반영 대기 줄에 정책 ID 없음 |
| 1 | 정책 | POL-COM-004 (다국어) | 뒤 단계용 확인 항목 5 · 반영 대기 TI-INF-02-P-R02 (Language)가 가리킴 | O | Installation information Popup (TI-INF-02-P · LI-INF-02-P) #3 Language, 대상 6개 화면 디스크립션 | 규칙 2: "Language 목록은 7개 언어를 그 언어 이름(Deutsch, English, Español, Français, Italiano, Português, 한국어)으로 오름차순으로 보여 줌" - #3 값은 이 가운데 최초 설치 때 고른 언어 그대로 (R008 Q9 고객 결정) / 규칙 4: "화면설계서의 디스크립션에는 다국어 관련 내용(문구별 언어셋 ID, 가장 긴 언어, 언어에 따라 바뀌는 날짜·숫자 표기가 있으면 그 규칙)을 함께 적음" |
| 1 | 정책 | ⑤ 장비 (`policy/modules/`) | 화면에 나오는 Module | - | | 대상 화면에 Module 없음 |
| 1 | 권한 표 | `policy/permission-matrix.csv` Information > Program Info | IA Lv.1 · Lv.2 = Information · Program Info (Popup은 속한 메뉴 줄) | O | 대상 6개 화면 0번 User Type | `Information,Program Info,All,O,O,O` → Service · Admin · User 모두 (asis 머리말 `user_type`과 같음) |
| 1 | 모드 표 | `policy/client-mode-matrix.csv` Information > Program Info | 같은 줄 (L-IOS 화면만) | O | Program Info (LI-INF) · Release Notes Popup (LI-INF-01-P) · Installation information Popup (LI-INF-02-P) 0번 L-IOS Client Mode | `Information,Program Info,,,All,O,O,O` → Main Mode · Console Mode · MS Mode 모두 (asis 머리말 `client_mode`와 같음) |
| 1 | Alert · Toast | `alert/alert-catalog.csv` · `alert/toast-catalog.csv` | 디스크립션의 Alert ID · Toast 문구 | - | | 디스크립션에 Alert ID · Toast 문구 없음 |
| 1 | 논의 대상 | `discussions/list.md` | 대상 CID · 걸린 정책 | - | | 대상 CID가 걸린 논의 대상 없음 (DS-0004 · DS-0019는 TI-INF-03-xx). DS-0020 (POL-COM-004, 종료)은 System Setting Language 저장 · 재시작 규칙이라 이 화면에 쓰이지 않음 |
| 1 | Common UX | `common-ux/comm-index.md` COMM-5-m(1/4) Basic Popup 조건 | 정책 · 기준데이터 없는 요소 (Popup 틀 · 스크롤 · 버튼 영역) | O | Release Notes Popup (TI-INF-01-P · LI-INF-01-P) 틀 · #2 스크롤, Installation information Popup (TI-INF-02-P · LI-INF-02-P) 틀 | 조건: "필요 시 BG Dim 처리" · "화면 가운데 배치" · "버튼 영역은 스크롤과 무관하게 항상 노출" · "목록이 팝업 높이를 넘을 경우 스크롤 노출" (기존 화면 동작과 같음) |
| 1 | Common UX | `common-ux/comm-index.md` COMM-5-c Button | Program Info #3 · #4 버튼, Popup [OK] | - | | 조건 줄 없음(Style · 크기 · 가르는 법은 모양 · 컴포넌트라 3단계 몫) |
| 1 | 용어 | `glossary/terms.csv` · `glossary/glossary.md` 표기 규칙 · `status-values.csv` · `module-units.csv` | asis 화면 MD 전체 대조 | O | 아래 용어 목록대로 | CURECA "장비 이름. 항상 대문자" / Popup "디스크립션에서 뜨는 것을 말할 때도 컴포넌트 이름으로 씀(Popup 노출)" / T-IOS · L-IOS "TIOS; LIOS (문서 표기로 쓸 때)"만 쓰지 않음. 상태값 · Module · Unit 이름 없음 |
| 1 | IA | `ia/ia-screens.csv` | 화면 이름 · 경로 · 짝 CID | O | 대상 6개 화면 화면 정보 | Information > Program Info (TI-INF · LI-INF), > Release Note (→ Release Notes, R008 Q5), > Installation information. 짝 CID TI ↔ LI |
| 1 | UX가이드 (3단계에서 추가) | `Common UX 가이드.md` 4장 공통 글자 규칙 · 4-a (1/4) 날짜 · 시간 | 화면 글자 · Date/Time 표기 (3단계 읽을 것 7) | O | 대상 6개 화면 글자, Installation Information Popup (TI-INF-02-P · LI-INF-02-P) #1 | 공통 글자 규칙: 타이틀 · 버튼 글자는 단어마다 첫 글자 대문자 (C10 · C11) / 4-a: 년 · 월 · 일 · 시각 `YYYY-MM-DD hh:mm` (C8) |
| 1 | Common UX (3단계에서 추가) | `common-ux/comm-index.md` 컴포넌트 고르는 법 · COMM-5-c Type 1 · 2 · COMM-5-m(1/4) 컴포넌트 · COMM-5-e Type 1 List Card | Program Info #3 · #4 버튼, Popup [X] · [OK], Installation Information 항목 줄 (그리기 요소 고르기) | O | Program Info (TI-INF · LI-INF) #3 · #4, 4개 Popup [X] · [OK] · #1 ~ #4 | Text Button 가르는 법: "누르면 다른 곳(화면 · 팝업 · 문서)으로 가면 Underline" / Popup: 팝업 틀 PC 컴포넌트 없음, 닫기 X Interface/Close, 하단 Square / List Card: "카드 제목 끌 수 없음" → 제목 없는 Popup 줄은 기존 화면에서 따옴 |

**관련 자료 없는 영역 · 요소**

| 화면 · 영역 · 요소 | 없는 것 (정책 / 기준데이터) | Common UX Type (COMM 번호 / 없음) | 2단계 처리 (C 번호 · Q 번호 / 3단계 요소 결정으로) |
| --- | --- | --- | --- |
| Program Info (TI-INF · LI-INF) #1 로고 영역 | 정책 · 기준데이터 | 없음 | 3단계 요소 결정으로 |
| Program Info (TI-INF · LI-INF) #2 버전 | 정책 · 기준데이터 (버전 표기 형식) | 없음 | 3단계 요소 결정으로 (뒤 단계용 확인 항목 2) |
| Program Info (TI-INF · LI-INF) #3 Release Notes · #4 Installation information 버튼 | 정책 | COMM-5-c (조건 줄 없음) | 3단계 요소 결정으로 |
| Program Info (TI-INF · LI-INF) #5 Program Purpose | 정책 · 기준데이터 (문구 출처) | 없음 | 3단계 요소 결정으로 (뒤 단계용 확인 항목 2) |
| Release Notes Popup (TI-INF-01-P · LI-INF-01-P) #1 내용 (버전별 목록) | 정책 · 기준데이터 (정렬 순서) | COMM-5-m(1/4) (조건 같음) | 3단계 요소 결정으로 (뒤 단계용 확인 항목 1) |
| Release Notes Popup (TI-INF-01-P · LI-INF-01-P) #2 스크롤 · [OK] · [X] | 정책 | COMM-5-m(1/4) (조건 같음) | 3단계 요소 결정으로 |
| Installation information Popup (TI-INF-02-P · LI-INF-02-P) #1 Date/Time | 정책 · 기준데이터 (날짜 · 시간 표기) | COMM-4-a(1/4) Data Notation Rules (comm-index에 조건 줄 없음, Figma 918:2771) | 3단계 요소 결정으로 |
| Installation information Popup (TI-INF-02-P · LI-INF-02-P) #2 Version · #4 Data reset · [OK] · [X] | 정책 · 기준데이터 | COMM-5-m(1/4) (Popup 틀만, 조건 같음) | 3단계 요소 결정으로 |

**대조**

| 요건 · 화면 · 요소 | 결과 | 근거 | 다음 |
| --- | --- | --- | --- |
| 요건 1 · 대상 6개 화면 · 0번 User Type | 정책에 있음 | `policy/permission-matrix.csv` Information > Program Info | 3단계에서 0번에 Service · Admin · User |
| 요건 1 · LI-INF · LI-INF-01-P · LI-INF-02-P · 0번 L-IOS Client Mode | 정책에 있음 | `policy/client-mode-matrix.csv` Information > Program Info | 3단계에서 0번에 Main Mode · Console Mode · MS Mode |
| 요건 1 · Installation information Popup (TI-INF-02-P · LI-INF-02-P) #3 Language | 정책에 있음 | POL-COM-004 규칙 2 (언어 이름), 값의 기준 시점은 R008 Q9 (최초 설치 때 언어, 고객 결정) | 3단계에서 디스크립션 끝에 POL-COM-004 |
| 요건 1 · Release Notes Popup · Installation information Popup 틀 · 스크롤 | Common UX 동작과 같음 | COMM-5-m(1/4) 조건 | 줄 만들지 않음 (설계에 쓸 규칙에 옮김) |
| 요건 1 · Installation Information Popup (TI-INF-02-P · LI-INF-02-P) #1 Date/Time (3단계에서 추가) | 기존 화면이 정책과 다름 | COMM-4-a(1/4) `YYYY-MM-DD hh:mm` (기존 `2026-04-05 11:22:33`) | C8 |
| 요건 1 · Installation Information Popup (TI-INF-02-P · LI-INF-02-P) 화면 정보 경로 (3단계에서 추가) | 기존 화면이 정책과 다름 | `ia/ia-screens.csv` Information > Program Info > Installation information | C4 |
| 요건 1 · Program Info (LI-INF) 화면 이름 (3단계에서 추가) | 기존 화면이 정책과 다름 | `ia/ia-screens.csv` LI-INF Program Info | C2 |

- 2단계에서는 기존 화면이 정책과 다른 곳 · 정책에 없음 · 정책을 바꿔야 함이 없었음. 위 (3단계에서 추가) 줄은 3단계에서 UX가이드 4장 · IA를 더 읽어 찾음

**정책 수정 범위**

없음

**용어 목록**

| 원래 표현 | 표준어 | 어디서 | 새 용어면 처리 | 찾은 때 (2단계 / 3단계) |
| --- | --- | --- | --- | --- |
| Cureca (프로그램) | CURECA | Program Info (TI-INF · LI-INF) #0 (반영 대기 TI-INF-R01 · LI-INF-R02와 같음) | | 2단계 |
| 팝업 | Popup | Program Info (TI-INF · LI-INF) #3 · #4, Release Notes Popup (TI-INF-01-P · LI-INF-01-P) #0, Installation information Popup (TI-INF-02-P · LI-INF-02-P) #0 (디스크립션 글만) | | 2단계 |
| TIOS · LIOS | 바꾸지 않음 (LNB 로고 화면 글자. terms.csv는 문서 표기로 쓸 때만 쓰지 않음 - 20261130-서보경-system-setting과 같게) | Program Info (TI-INF · LI-INF) LNB 로고 · #1 로고 영역 | | 2단계 |

## 설계
<!-- 3단계. 틀은 flow/3-design.md "남는 것". 질문 대기 · 변경 확인은 이 절이 아니라 아래 표에 적음 -->

### 화면별 작업
| T · L 한 쌍 | 따른 케이스 | 요건 번호 | 섹션 | 기획 프레임 | 상태 · 케이스 프레임 |
| --- | --- | --- | --- | --- | --- |
| Program Info (TI-INF · LI-INF) | 3 | 1 | [TI-INF](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4788-15864) · [LI-INF](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4788-15871) | [TI-INF](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4788-15878) · [LI-INF](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4790-1240) | 케이스 없음 |
| Release Notes Popup (TI-INF-01-P · LI-INF-01-P) | 3 | 1 | [TI-INF-01-P](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4788-15865) · [LI-INF-01-P](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4788-15872) | [TI-INF-01-P](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4791-670) · [LI-INF-01-P](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4791-1092) | 케이스 없음 |
| Installation Information Popup (TI-INF-02-P · LI-INF-02-P) | 3 | 1 | [TI-INF-02-P](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4788-15866) · [LI-INF-02-P](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4788-15873) | [TI-INF-02-P](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4791-720) · [LI-INF-02-P](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4791-1209) | 케이스 없음 |

### 컴포넌트 없이 그린 요소
| 요소 이름 (종류) | 하는 일 | 쓴 곳 (CID · 디스크립션 번호) | 어디서 (후보 ID / 신규로 만듦 / 기존 화면에서 따옴) | 원본 요약 (기존 화면에서 따옴만: 크기 · 모서리 · 줄 × 칸 · 도형 · 글자 · 인스턴스) | Figma 링크 |
| --- | --- | --- | --- | --- | --- |
| 콘텐츠 영역 바탕 (사각형) | 화면 콘텐츠 영역 바탕 - 데이터 없는 틀 | TI-INF · LI-INF (번호 없음) | 기존 화면에서 따옴 | 1701×983, 모서리 0, 도형 1 · 글자 0 · 인스턴스 0 (TI-INF `3543:499850`) | [TI-INF](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4788-15879) |
| 화면 제목 Information (글자) | 화면 제목 - Common UX에 없음 (화면 제목 그냥 글자, comm-index에 Type 없음) | TI-INF · LI-INF (번호 없음) | 기존 화면에서 따옴 | 글자 1 (`Information`), 160×39 (`3543:499851`) | [TI-INF](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4788-15880) |
| 로고 영역 바탕 (사각형) | 로고 · 버전 · 소개 글을 놓는 흰 바탕 - 데이터 없는 틀 | TI-INF · LI-INF #1 ~ #5 | 기존 화면에서 따옴 | 697×697, 모서리 0, 도형 1 (`3543:499852`) | [TI-INF](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4788-15881) |
| CURECA 로고 (벡터 그룹) | CURECA 로고 · TIOS / LIOS 표시 - Common UX에 없음 (로고 그림, comm-index에 Type 없음) | TI-INF · LI-INF #1 | 기존 화면에서 따옴 | 296×76 그룹, 벡터 그룹 2 + 표시 틀 1(54×24, 글자 1 `TIOS` / `LIOS`), 인스턴스 0 (T `3543:499855`, L는 LI-INF 원본 로고 그룹) | [TI-INF](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4788-15882) |
| 버전 글 (글자) | 설치된 버전 표기 - Common UX에 없음 (글자) | TI-INF · LI-INF #2 | 기존 화면에서 따옴 | 글자 1 (`V1.01.005`), 123×23 (`3543:499853`) | [TI-INF](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4788-15899) |
| Program Purpose 제목 · 부제 · 본문 (글자 3) | 프로그램 소개 글 - Common UX에 없음 (글자) | TI-INF · LI-INF #5 | 기존 화면에서 따옴 | 글자 3 (제목 420×23 · 부제 그룹 536×22 · 본문 556×176), 인스턴스 0 (`3543:499877` · `3543:499879` · `3543:499878`) | [TI-INF](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4788-15900) |
| Dim (프레임 + 사각형) | Popup 뒤 화면을 가림 - 데이터 없는 틀 | TI-INF-01-P · LI-INF-01-P · TI-INF-02-P · LI-INF-02-P (번호 없음) | 기존 화면에서 따옴 | 1920×1031 프레임(#171717 20%) + scrim 사각형 1, 글자 0 (`3543:499759` · `3543:499784`) | [TI-INF-01-P](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4791-670) |
| Popup 틀 (프레임) | Popup 바탕 · 테두리 - COMM-5-m(1/4) 팝업 틀은 PC 컴포넌트 없음(데이터 없는 틀). 안의 닫기 X · [OK]는 Common UX(Interface/Close · Square Filled L)로 바꿔 넣음 | TI-INF-01-P · LI-INF-01-P (651×774), TI-INF-02-P · LI-INF-02-P (498×329) | 기존 화면에서 따옴 | 흰 바탕 · 테두리 #D6DBE1 1, 모서리 0. 01-P: 제목 줄 1(제목 + Interface/Close) · 스크롤 막대 1 · Square 1 · 번호 2 / 02-P: 제목 줄 1 · 항목 줄 4 · Square 1 · 번호 4 (`3543:499761` · `3543:499786`) | [TI-INF-02-P](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4791-723) |
| Popup 제목 (Popup/Popup Middle Text 떼어 낸 프레임 · 글자) | Popup 제목 - Common UX에 없음 (Popup 제목 글자, 원본 컴포넌트가 Common UX에 없어 떼어 냄 - components.md 2026-12-01 요청자 결정과 같게) | 4개 Popup 화면 제목 | 기존 화면에서 따옴 | 542×28(01-P) · 384×28(02-P) 프레임, 글자 1 (`Release Notes` / `Installation information`), Inter 28 | [TI-INF-01-P](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4791-673) |
| 스크롤 막대 (프레임) | 내용 영역 스크롤 표시 - 데이터 없는 틀 (COMM-5-o는 컴포넌트 없음) | TI-INF-01-P · LI-INF-01-P #2 | 기존 화면에서 따옴 | 7×188, 모서리 4, #A2ADC1 · 테두리 흰색 1 (`3543:499765`) | [TI-INF-01-P](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4791-673) |
| Release Notes 버전별 내용 (글자) | 버전별 변경 내역 - Common UX에 없음 (글머리 글 목록, comm-index 「정보를 보여 줌」에 맞는 Type 없음) | TI-INF-01-P · LI-INF-01-P #1 | 기존 화면에서 따옴 | 글자 1, 572×567, Inter 15, 버전 5개 글머리 (`3543:499779`, 원본은 Popup 밖 같은 자리 → Popup 안으로 옮겨 넣음) | [TI-INF-01-P](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4791-673) |
| 설치 정보 줄 (프레임 4줄 × 2칸) | 항목명 · 값 줄 - Card/List로 바꿀 여지: 항목명 · 값 2열 줄. List Card(COMM-5-e Type 1)는 카드 제목 칸이 늘 보여(Title 끌 수 없음) 제목 없는 Popup 안 줄 4개를 그대로 담지 못함 | TI-INF-02-P · LI-INF-02-P #1 ~ #4 | 기존 화면에서 따옴 | 346×120, 줄 4 × 칸 2, 글자 8, 인스턴스 0 (`3543:499790`) | [TI-INF-02-P](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4791-723) |

### 근거로 풀린 것
| 질문 | 푼 근거 |
| --- | --- |
| Program Purpose (5) 문구의 출처 (뒤 단계용 확인 항목 2) | 기존 디스크립션 "프로그램 소개 영역으로 현재 화면기준으로 문구 적용" - 화면 문구 그대로 쓰는 영역. 디스크립션 원문 그대로 둠 |
| Release Notes 정렬 순서 (뒤 단계용 확인 항목 1) | 기존 화면 목록이 V1.01.005 → V1.01.001 (최신 버전이 위) → 정렬 Default 버전 최신순(내림차순)으로 적음 (C7) |
| LNB 로고 · 로고 영역 `TIOS` · `LIOS` (뒤 단계용 확인 항목 4) | 용어 목록 - 로고 화면 글자라 그대로 |

### 찾은 것
- Installation Information: IA(`ia/ia-screens.csv`) 화면 이름은 `Installation information`(소문자 i). 화면 글자 · 제목은 Common UX 4장 공통 글자 규칙(타이틀 · 버튼 단어마다 첫 글자 대문자)으로 `Installation Information`, 패널 화면 이름 · 경로도 화면 글자에 맞춤 (C4 · C10 · C11)
- Program Purpose 부제 `From managing instruments to operating a laboratory that runs itself`: 마침표 없는 부제라 타이틀처럼 보고 공통 글자 규칙으로 고치지 않음(규칙에 없어 판단, Common UX 4장 "타이틀로 볼지 애매한 글자는 작업자가 판단")
- Release Notes 버전별 내용 · Installation Information 값(V1.01.005 · English · Y)은 예시 데이터라 화면 표기 글자 표에 넣지 않음
- 0 블록 제목은 원문 `메뉴 정의` 대신 틀 모양 `○○ 화면` · `○○ Popup`으로, 버튼 블록 제목은 `[버튼 이름] 버튼` 모양으로 씀(모양만 바꿈)
- (3단계 그리기) ~~화면 제목 `Information`은 그대로 둠~~ 바뀜 (12-02, 서보경, 검토 질의 1: 화면 제목도 바뀐 메뉴 이름으로 → `Program Info`, C14): TI-INF-R02 변경 후가 「화면 정보 Title · 0 메뉴 정의」만이라 화면 글자는 바꾸지 않음. 화면 MD "화면 표기 글자" 표에 빠져 있던 `Information` (화면 제목) 줄을 더함 (TI-INF · LI-INF)
- (3단계 그리기) #3 · #4는 원본에서 글자 한 줄(`Release Notes   Installation information`)이던 것을 Common UX Text Button Underline M 두 개로 그림(COMM-5-c Type 2 가르는 법: 누르면 Popup으로 감 → Underline, 원본 글자 15 → 가까운 M 16). [OK]는 Square Filled L (공통 3-9, 원본 XL)
- (3단계 그리기) 번호 표시 자리: 원본 자리에서 글자 영역을 덮는 #2 · #3 · #4 · #5(TI-INF · LI-INF), Popup #2(스크롤) · X 번호는 마침 점검 22대로 가리키는 요소 옆을 벗어나지 않게 글자 밖으로 옮김. TI-INF-02-P · LI-INF-02-P #3 C9 라벨은 네 방향 모두 5px 안에서 글자를 가려 규칙대로 오른쪽에 둠
- (3단계 그리기) 원본에서 따온 글 상자(Popup 제목 · 항목명)가 칸보다 커서 공통 3-10대로 글 상자만 칸에 맞춤(보이는 글자 그대로)
- (3단계 그리기) L-IOS LNB `열린 메뉴=Information` 변형에 IA에 없는 하위 메뉴 `Sub menu`가 있음(Selected = On). 화면에서는 Program Info만 On, Sub menu는 Off로 둠. 변형 고치는 일은 요청자 확인 6
- (3단계 그리기) 변경 확인 C1 · C3 · C5 · C6은 반영 대기 · 찾은 고칠 점의 "변경 후" 값이 그대로 적힌 항목이라 마침 점검 18 기계 검사로 확인(`맞음 (기계 검사)`), 사용자 확인 라벨 · 목록 없음

## 질문 대기

| 번호 (Q) | 질문 | 관련된 곳 (CID · 디스크립션 번호) | 논의 대상 | T · L 같음 | 풀린 날 · 어떻게 |
| --- | --- | --- | --- | --- | --- |
| Q1 | 버전 표기 형식 (기존 화면 예시 `V1.01.005`뿐, 자리 규칙 정의 없음 - 기존 화면대로 그림) | TI-INF · LI-INF #2 (뒤 단계용 확인 항목 2) | | O | 2026-12-02 · 요청자 답 「버전 2.0.00으로」 → 화면 버전 V2.0.00, 디스크립션 표기 예 더함 (→ C13) → 요청자가 다시 「우리 Ver이 아니라 화면 표기, V1.01.005로」 (검토 질의 2) → 기존 화면대로 V1.01.005, 표기 예 줄 지움 (C13 되돌림) |

## 변경 확인

| 번호 (C) | 기존 화면 | 바꿔 그린 것 | 화면 표기 글자 (기존 → 새) | 관련된 곳 (CID · 디스크립션 번호) | 근거 | T · L 같음 | 업데이트 메모 (O / -) | 확인한 날 · 답 (맞음 / 되돌림) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| C1 | TI-INF 화면 이름 "Information" | Program Info (화면 정보 화면 · 0 블록 제목, Popup 0 진입 방법 "Program Info 내") | | TI-INF #0 · 화면 정보, TI-INF-01-P · TI-INF-02-P #0 | TI-INF-R02 (요청자 확인 2, R008 Q7) | - (LI-INF는 C2) | - | 맞음 (기계 검사, 2026-12-02) |
| C2 | LI-INF 화면 이름 "Information" | Program Info (IA 화면 이름, TI-INF와 같게) | | LI-INF #0 · 화면 정보, LI-INF-01-P · LI-INF-02-P #0 | `ia/ia-screens.csv` LI-INF "Program Info", R008 Q7 답 (TI-INF-R02) - LI-INF 반영 대기 항목은 없어 3단계에서 맞춤 | - (L만) | - | 맞음 (2026-12-02) |
| C3 | 패널 화면 정보: TI-INF 경로 "Information > Program", LI-INF CID "LI-STN-02" · 경로 "Information", TI-INF-01-P · LI-INF-01-P 경로 "Information > Installation information Popup", LI-INF-02-P CID "LI-INF-01-P" | TI-INF · LI-INF 경로 Information > Program Info, LI-INF CID LI-INF (Ver 1.0 그대로), TI-INF-01-P · LI-INF-01-P 경로 Information > Program Info > Release Notes, LI-INF-02-P CID LI-INF-02-P | | 화면 정보 (TI-INF · LI-INF · TI-INF-01-P · LI-INF-01-P · LI-INF-02-P) | LI-INF-R01 · TI-INF-01-P-R01 · LI-INF-01-P-R01 · LI-INF-02-P-R01, 뒤 단계용 확인 항목 3 | O | - | 맞음 (기계 검사, 2026-12-02) |
| C4 | Installation information Popup 경로 "Information > Installation information Popup" | Information > Program Info > Installation Information (IA 경로) | | TI-INF-02-P · LI-INF-02-P 화면 정보 | `ia/ia-screens.csv` (3단계에서 찾음, 반영 대기 항목 없음) | O | - | 맞음 (2026-12-02) |
| C5 | 0 정의 "Cureca 프로그램", 진입 방법 "LNB의 ‘Information’" | CURECA 프로그램, LNB의 Information > Program Info를 통해 진입 | | TI-INF · LI-INF #0 | TI-INF-R01 · R03, LI-INF-R02 · R03 | O | - | 맞음 (기계 검사, 2026-12-02) |
| C6 | [X] · [OK] 버튼 번호 · 동작 없음 | [X] · [OK] 버튼 번호 더함, 동작: 클릭 시 Popup 닫힘 | | TI-INF-01-P · LI-INF-01-P #3 · #4, TI-INF-02-P · LI-INF-02-P #5 · #6 | TI-INF-01-P-R03 · LI-INF-01-P-R02 · TI-INF-02-P-R01 · LI-INF-02-P-R02 | O | - | 맞음 (기계 검사, 2026-12-02) |
| C7 | Release Notes 정렬 정의 없음 | 정렬 Default : 버전 최신순(내림차순) (기존 화면 목록 순서) | | TI-INF-01-P · LI-INF-01-P #1 | 기존 화면 (뒤 단계용 확인 항목 1) | O | - | 맞음 (기존 화면, 2026-12-02) |
| C8 | Date/Time 값 "2026-04-05 11:22:33" (표기 정의 없음) | 표기 : YYYY-MM-DD hh:mm (값 2026-04-05 11:22) | | TI-INF-02-P · LI-INF-02-P #1 | COMM-4-a(1/4) 날짜 · 시간 `YYYY-MM-DD hh:mm` (UX가이드 4-a, 3단계에서 읽음) | O | O | 맞음 (2026-12-02) |
| C9 | Language 값 표기 정의 없음 | 표기 : 언어 이름 (Deutsch, English, Español, Français, Italiano, Português, 한국어), 정책 참고 POL-COM-004 | | TI-INF-02-P · LI-INF-02-P #3 | POL-COM-004 규칙 2, R008 Q9 (최초 설치 때 언어) | O | - | 맞음 (2026-12-02) |
| C10 | Program Info 버튼 글자 | 공통 글자 규칙(대소문자 · 마침표) 적용 | `Installation information → Installation Information` | TI-INF · LI-INF #4 | Common UX 4장 공통 글자 규칙 | O | O | 맞음 (Common UX, 2026-12-02) |
| C11 | Installation information Popup 제목 · 항목 글자 | 공통 글자 규칙(대소문자 · 마침표) 적용 | `Installation information → Installation Information` · `Data reset → Data Reset` | TI-INF-02-P · LI-INF-02-P 화면 제목 · #0 · #4 | Common UX 4장 공통 글자 규칙 | O | O | 맞음 (Common UX, 2026-12-02) |
| C12 | 영역 · 요소 블록에 Common UX 참고 줄이 없음 | 공통 UX 참고 줄 더함 (COMM-5-c · COMM-5-m(1/4) · COMM-4-a(1/4)) | | 대상 6개 화면 | `flow/3-design.md` 공통 3-3 "공통 UX 참고" | O | - | 맞음 (Common UX, 2026-12-02) |
| C13 | 버전 예시 `V1.01.005` (표기 형식 정의 없음) | 버전 `V2.0.00`, 디스크립션에 「표기 예 : V2.0.00」 더함 | | TI-INF · LI-INF #2 | Q1의 답 | O | O | 되돌림 (2026-12-02, 검토 질의 2 - 기존 V1.01.005, 표기 예 줄 지움) |
| C14 | 화면 제목 `Information` | 화면 제목 `Program Info` (바뀐 메뉴 이름) | `Information → Program Info` | TI-INF · LI-INF 화면 제목 (번호 없음) | 검토 질의 1 | O | O | 맞음 (2026-12-02) |
| C15 | Program Purpose 제목 · 부제 끝에 마침표 없음 | 끝에 마침표 더함 (언어셋 DB 글자대로) | `Re-Architecting High-Multiplex Laboratories → Re-Architecting High-Multiplex Laboratories.` · `From managing instruments to operating a laboratory that runs itself → From managing instruments to operating a laboratory that runs itself.` | TI-INF · LI-INF #5 | 요청자 확인 11의 답 (R008 Q5 DB 글자로) | O | O | 맞음 (2026-12-02) |

## 검토 질의
<!-- 4단계 절차 2번. 틀은 flow/4-revise-verify.md "검토 질의 틀" -->

| 번호 | 받은 날 | 출처 (요청자 · 고객 UX 검토 · 고객 UI 검토) | 질의 | 관련된 곳 (CID · 디스크립션 번호) | 처리 | 처리한 날 |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 2026-12-02 | 요청자 (R008) | 화면 제목 `Information`(화면 왼쪽 위 메뉴 제목)도 바뀐 메뉴 이름으로 | TI-INF · LI-INF 화면 제목 | 고침 (C14) | 2026-12-02 |
| 2 | 2026-12-02 | 요청자 (R008) | 버전은 우리 Ver이 아니라 화면 표기이니 V1.01.005로 다시 | TI-INF · LI-INF #2 | 고침 (C13 되돌림 - 화면 V1.01.005, 디스크립션 표기 예 줄 지움) | 2026-12-02 |

## 언어셋
<!-- 4단계 절차 4번. 틀은 flow/4-revise-verify.md "언어셋 틀" -->

절차 4 (2026-12-02, UX 확정 뒤). 6개 화면 MD "화면 표기 글자" 표를 공통 글자 규칙으로 훑고 언어셋 DB와 대조함. 바뀌지 않은 글자(Release Notes · OK · Date/Time · Version · Language)는 ID만 채움. TI-INF-02-P · LI-INF-02-P 표에 빠져 있던 Data Reset 값 Y · N을 더하고 ID를 채움(LID-INF-010 · 011, 언어셋 DB에 이 CID가 있음).

| 변경 상태 | CID · 출처 | Language ID | English (변경은 변경 전 → 변경 후) | 번역 대상 (O / - 이유) | 언어셋 DB 대조 |
| --- | --- | --- | --- | --- | --- |
| 신규 | TI-INF · LI-INF 화면 제목 (C14, 기존 Information은 공통 LID-COM-MEN-033에만 있음) | | Program Info | O | 없음 (5단계에서 LID-INF-049로 넣음) |
| 변경 | TI-INF · LI-INF 화면 4, TI-INF-02-P · LI-INF-02-P 화면 제목 (C10 · C11) | LID-INF-002 | Installation information → Installation Information (표기 규칙) | O | 있음 (LID-INF-002, 표기 규칙) |
| 변경 | TI-INF-02-P · LI-INF-02-P 화면 4 (C11) | LID-INF-009 | Data reset → Data Reset (표기 규칙) | O | 있음 (LID-INF-009, 표기 규칙) |
| 신규 | TI-INF · LI-INF 화면 5 제목 (C15, 마침표 없던 글자는 언어셋에 없음) | LID-INF-003 | Re-Architecting High-Multiplex Laboratories. | O | 있음 |
| 신규 | TI-INF · LI-INF 화면 5 부제 (C15) | LID-INF-004 | From managing instruments to operating a laboratory that runs itself. | O | 있음 |

**새로 넣을 줄**

| English | Type | German | Portuguese | Spanish | Italian | French | 검증 상태 | 가장 긴 언어 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Program Info | title | Programminfo | Informações do programa | Información del programa | Informazioni sul programma | Informations sur le programme | AI 번역 | FR |

- 화면 5 본문은 바뀌지 않음(화면 글 = LID-INF-005 · 006 · 007 세 줄을 띄어쓰기 하나로 이은 글과 같음) - 요청자 확인 9 답(3줄 그대로)대로 화면 MD 표에 세 줄로 나눠 적고 ID만 채움(TI-INF · LI-INF), Figma 화면은 한 덩어리 그대로라 이 절에 옮기지 않음
- 공통 글자 규칙으로 언어셋 2줄의 표기를 화면에 맞춤: LID-INF-002 · LID-INF-009 (5단계에서 고침)
- UI팀에 넘길 것: 만들지 않음 - UI 작업 줄 `대상 아님` (요청자 확인 8)

## 요청자 확인

| # | 생긴 날 | 단계 · 절차 (질문 번호 또는 `예외`) | 물은 것 | 관련된 곳 (CID · 디스크립션 번호 · Language ID) | 답을 받을 때까지 둔 모습 (예외 질문만) | 답 (날짜) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 2026-12-02 | 1단계 · 절차 5 (질문 6, 묶음 1 ~ 3) | 반영 대기 묶음 1 IA 경로 · CID 맞춤 · 묶음 2 용어 표기 · 묶음 3 [OK] · [X] 버튼 동작을 반영할지 (R008 Q1 ~ Q3) | LI-INF-01-P-R01 · R02, TI-INF-01-P-R01 · R03, LI-INF-02-P-R01 · R02, TI-INF-02-P-R01, LI-INF-R02 · R03, TI-INF-R01 · R03 | | Q1 · Q2 · Q3 모두 반영 (2026-12-02) |
| 2 | 2026-12-02 | 1단계 · 절차 5 (질문 6, 묶음 4 ~ 7 항목) | LI-INF 화면 정보 Ver · Release Notes 이름 · Data reset 기준 시점 · 화면 이름 · Manual 메뉴 · Language 값을 어떻게 할지 (R008 Q4 ~ Q9) | LI-INF-R01 · R04, TI-INF-01-P-R02, TI-INF-R02 · R04 · R05, TI-INF-02-P-R02 · R03 | | Q4 1.0 그대로 · Q5 Release Notes · Q6 되물음 (Data reset이 어디 있는지, 무슨 말인지 → 4번 줄로 다시 물음) · Q7 Program Info · Q8 이번엔 안 함 · Q9 최초 설치 때 언어만 남김 (고객 결정) (2026-12-02) |
| 3 | 2026-12-02 | 1단계 · 절차 5 (질문 7) | 요건 목록과 흐름대로 진행할지 (2단계로 넘어갈지 함께, R008 Q10) | 요건 1 | | 고칠 곳 있음 - 고칠 곳은 적지 않음 (→ 5번 줄로 다시 물음) (2026-12-02) |
| 4 | 2026-12-02 | 1단계 · 절차 5 (질문 6 다시, R008 Q6) | Installation information #4 Data reset(「최초 설치 시, 데이터 초기화 여부에 Y/N 선택한 정보 표기」)의 기준 시점: 최초 설치 / 최신 설치 · 업데이트 / 이번엔 안 함 - 항목 설명을 붙여 다시 물음 | TI-INF-02-P-R03, TI-INF-02-P · LI-INF-02-P #4 | | 1 · 2 일시 · 버전은 최신 설치 버전 기준, 4 Data reset은 최초 설치 때 선택한 내역 → 지금 디스크립션 그대로, TI-INF-02-P-R03 제외 (2026-12-02) |
| 5 | 2026-12-02 | 1단계 · 절차 5 (질문 7 다시, R008 Q10) | 「고칠 곳 있음」의 고칠 곳이 Q6뿐인지, 다른 곳이 있는지 | 요건 1 | | Q6만 → 요건 목록 · 흐름 그대로 진행 (2026-12-02) |
| 6 | 2026-12-02 | 3단계 · 예외 | Common UX `Navigation/LNB` `System=L-IOS, 열린 메뉴=Information` 변형에 IA(L-IOS Information 아래 Program Info만)에 없는 하위 메뉴 `Sub menu`가 있음 - 변형을 고칠지(공통 3-2 LNB: 화면에서 고치지 않고 Common UX 변형을 고침, 작업 페이지 밖이라 Claude는 못 고침) | LI-INF LNB | 화면에서 Program Info만 Selected = On, Sub menu는 Off로 둠 | 지금대로 둠 - Common UX 변형은 고치지 않고, 화면은 Program Info만 Selected = On · Sub menu Off 그대로 (R008 Q11, 2026-12-02) |
| 7 | 2026-12-02 | 4단계 · 절차 3 (UX 확정, R008 Q1) | 사용자 확인 목록과 질의가 모두 풀렸으니 최종으로 UX 확정을 할지 (기계 검사 한 번 더는 절차 1 기계 검사 뒤 고친 화면이 없어 묻지 않음) | 요건 1 · 6개 화면 | | 답 없음 - 검토 질의 2로 화면을 고쳐 다시 물음 → 「밑에거 다하고 확정」 - Q4 · Q5 반영 뒤 UX 확정 (R008 Q1, 2026-12-02) |
| 8 | 2026-12-02 | 4단계 · 절차 3 순서 3 (UI 작업 줄, R008 Q2) | 요건 1 UI 작업 줄: 대상 (추천 - 화면 표기 글자 바뀜: 화면 제목 Information → Program Info, Installation information → Installation Information, Data reset → Data Reset) / 대상 아님. Ver은 케이스 3이라 묻지 않음 | 요건 1 · TI-INF · LI-INF 화면 제목 · #4, TI-INF-02-P · LI-INF-02-P 제목 · #4 | | 대상 아님 (2026-12-02) - UX 확정 때 요건 목록 UI 작업 줄에 적음 |
| 9 | 2026-12-02 | 4단계 · 예외 (절차 4 언어셋 대조를 미리 찾음, R008 Q3) | #5 Program Purpose 본문이 화면은 한 덩어리 글, 언어셋은 같은 글 3줄(LID-INF-005 · 006 · 007, 법인 검토 완료): 3줄로 나눔 (추천) / 한 줄로 합침 | TI-INF · LI-INF #5 · LID-INF-005 · 006 · 007 | 화면 MD 화면 표기 글자 표에 한 줄 그대로, Language ID 비움 | 「어떤 단어인지 확인해 줘」 → 화면 글과 언어셋 3줄을 나란히 두고 다시 물음 → 「화면은 하나로」 → 3줄 그대로 (화면은 한 덩어리 그대로, 화면 MD 화면 표기 글자 표만 LID-INF-005 · 006 · 007 세 줄로 나눠 ID를 채움 - 요청자가 「화면 표기 문구에 3줄로 나눠 표기하는 뜻인지」 되물어 그 뜻이 맞다고 note에 답함) (R008 Q3, 2026-12-02) |
| 10 | 2026-12-02 | 4단계 · 절차 3 순서 2 (기계 검사 한 번 더, R008 Q4) | UX 확정이면 기계 검사를 한 번 더 할지 - 절차 1 기계 검사 뒤 TI-INF · LI-INF #2를 고침(검토 질의 2) | TI-INF · LI-INF | | 검토함 → TI-INF · LI-INF 기계 검사 통과 (3 · 6 · 11 · 19 · 20 · 22, 2026-12-02) |
| 11 | 2026-12-02 | 4단계 · 예외 (절차 4 언어셋 대조를 미리 찾음, R008 Q5) | #5 Program Purpose 제목 · 부제가 화면은 마침표 없음, 언어셋은 마침표 있음(LID-INF-003 · 004, 법인 검토 완료). 공통 글자 규칙에 이 종류의 마침표 규칙 없음 | TI-INF · LI-INF #5 · LID-INF-003 · 004 | 화면 그대로(마침표 없음), Language ID 비움 | DB 글자로 - 화면 제목 · 부제 끝에 마침표 더함 (→ C15, R008 Q5, 2026-12-02) |

## 이 작업의 논의 대상

| 논의 대상 | 상태 (논의 중 / 결정) | 내용 한 줄 | 5단계 반영 |
| --- | --- | --- | --- |

## 5단계 정보 업데이트 (2026-12-02)

| 순서 | 넣은 것 |
| --- | --- |
| 1 IA | `ia/ia-screens.csv` T · L Lv.3 Release Note → Release Notes, Installation information → Installation Information (`ia/change-requests.md` 19 · 20, 반영 2026-12-02) |
| 2 반영 대기 | 작업 중 15개 → 반영 완료 (2026-12-02), `pending/closed.md`로 옮김. 이번엔 안 함 TI-INF-R05 · LI-INF-R04는 `대기` 그대로 |
| 3 User Type · L-IOS Client Mode | 해당 없음 (권한 · 모드 표 Information > Program Info 값이 화면 MD 머리말과 같음) |
| 4 정책 | 해당 없음 (이 작업의 논의 대상 없음) |
| 5 언어셋 | 신규 LID-INF-049 Program Info (AI 번역) · 변경 (표기 규칙) LID-INF-002 Installation Information · LID-INF-009 Data Reset, `db/history.md` 3줄. 화면 MD Language ID 채움 (TI-INF · LI-INF · TI-INF-02-P · LI-INF-02-P) |
| 7 화면 변경 이력 | `screen-history.md` 3줄 (TI-INF · LI-INF / TI-INF-01-P · LI-INF-01-P / TI-INF-02-P · LI-INF-02-P) |
| 8 Alert · Confirm 페이지 | 해당 없음 (고친 카탈로그 줄 없음) |
| 9 모아 둔 질문 | 없음 |

## 이 작업이 남긴 것

- 다른 화면의 반영 대기 항목: 없음 (영향 화면 없음, 언어셋 표기 규칙 줄 LID-INF-002 · 009를 쓰는 화면이 모두 이 작업 화면)
- 고친 카탈로그 줄: 없음
