| 이대로 진행 (2026-12-08) || 바꾸지 않음 (2026-12-08) || 직접 적음 — 안이 잘못됨. Trolley로 넣으면 그 Trolley의 Sample만 Batch에 들어가고 STAT은 그중 STAT 값인 Sample 수. STAT Storage로 넣으면 따로 Batch가 생김. STAT Sample은 LIS에서 STAT 값으로 받은 Sample이고, STAT Storage(응급 검사용 Storage 이름)에는 일반 Sample · STAT Sample 모두 넣을 수 있음 (정책서 참고) (2026-12-08) || 안대로 넣음 (2026-12-08) || 안대로 넣음 (2026-12-08) || 안대로 넣음 (2026-12-08) || 안대로 넣음 (2026-12-08) || 지움 (2026-12-08) || 안대로 넣음 (2026-12-08) || 안대로 넣음 (2026-12-08) || 「리포트」로 맞춤 (2026-12-08) || 지금 그대로 (2026-12-08) || 안 1 새 탭에 상세 화면 (2026-12-08) || 안대로 넣음 (2026-12-08) || 안대로 넣음 (2026-12-08) || 안대로 넣음 (2026-12-08) || 안대로 넣음 (2026-12-08) || 안대로 넣음 (2026-12-08) || 지금 그대로 (2026-12-08) |---
status: 진행 중            # 진행 중 | 끝남 | 멈춤
requester: 서보경
menu: Information · Run Report (INF-03)
cids: [TI-INF-03-01, TI-INF-03-02]
policies: []
cid_system:
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5354-12616 (작업방 UX-AI-TEST · Run Report_tobe(작업중) 페이지)
test: false
basis_start: 2026-12-08 09:05 · history dee6d6a6a
basis:
basis_versions:
  rules:
  policy:
  glossary:
  screens:
  common_ux:
started: 2026-12-08
---
# 작업 기록: Run Report 메뉴를 tobe 페이지로 옮겨 다시 그리기

## 단계

| 단계 | 끝낸 날 | 마침 점검 | 남긴 것 |
| --- | --- | --- | --- |
| 1. 시작 · 요건 정의 | 2026-12-08 | 요청자 확인 (2026-12-08) | 겹치는 다른 작업: 없음 |
| 2. 근거 · 분석 | | | |
| 3. 화면 설계 | | | |
| 4. 수정 · 확인 | | | |
| 5. 완료 | | | |

이어서 작업할 곳: 2단계 · 시작 (1단계 요청자 확인 답 Q1 ~ Q19 기입, 반영 대기 목록 고침 2026-12-08)

## 요청

- 요청 글: 「Run Report 메뉴 옮겨줘」
- 출처: Workbench 요청 R016 (JKSB-R016, 서보경, 2026-12-08)
- 공유 파일: 이전 페이지 [Run Report_asis(작업중)](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-503421) (작업방 UX-AI-TEST)

## 요건 목록

### 요건 1. Run Report 메뉴(TI-INF-03-01 · TI-INF-03-02)를 Run Report_asis에서 Run Report_tobe로 옮겨 다시 그림
- 요청 상태: 최초
- 경로 분기 기준 (근거) · 읽는 강도: 8 옮겨 다시 그림 (케이스 3, 바꾸는 요건 없이 asis 화면을 tobe에 다시 그림) · 케이스 3 (다시 그리기)
- 지나가는 단계: 1 → 2 → 3 → 4 → 5
- UI 작업: 대상 아님 (케이스 3 기본값, 4단계 UX 확정 때 다시 정함)

| 대상 화면 | 케이스 | 작업 대상 | 근거 |
| --- | --- | --- | --- |
| Run Report (TI-INF-03-01) | 3 | O | |
| Run Report Detail (TI-INF-03-02) | 3 | O | IA Run Report 메뉴 아래 화면 (`ia/ia-screens.csv`) |

- 짝 화면: 두 화면 모두 IA에 짝 CID 없음 (T-IOS 단독)

작업이 지나가는 단계: 1 → 2 → 3 → 4 → 5

### 찾았지만 대상 아님

| 찾은 화면 (CID) | 찾은 법 (말 · 번호 · CID) | 대상이 아닌 이유 |
| --- | --- | --- |
| Program Info (TI-INF) · (LI-INF) | 같은 글자 "Run Report" (화면 MD 머리 T/L 차이 줄) | LNB Information 하위 메뉴 목록을 적은 것뿐이고, 옮겨 다시 그리는 요건이라 메뉴 이름 · 위치가 바뀌지 않음 |

### 영향 화면

없음 — 같은 글자 · Common UX 번호 · 호출 관계로 찾았으나 다른 메뉴에서 맞춰 고칠 화면이 없음 (2단계에서 정책으로 다시 찾음)

## 읽은 화면

| 화면 (CID) | 읽은 것 (화면 MD / 기획 프레임 / 케이스 프레임 / 호출 화면) | Figma 링크 |
| --- | --- | --- |
| Run Report (TI-INF-03-01) | 화면 MD (asis, 케이스 없음) | [3543:503700](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-503700) |
| Run Report Detail (TI-INF-03-02) | 화면 MD (asis, 케이스 Case1 포함) | [3543:503969](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-503969) · Case1 [3543:513703](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-513703) |
| Program Info (TI-INF) | 호출 화면 (tobe 화면 MD 머리 T/L 차이 줄만, LNB 하위 메뉴) | |

- Module · Unit 이름은 `glossary/modules.csv` · `module-units.csv`에 대어 봄 (다른 곳은 아래 뒤 단계용 확인 항목 6 · 7)
- To-Be 화면 MD 2개(`screens/tobe/information/TI-INF-03-01.md` · `TI-INF-03-02.md`)를 `templates/screen.md` 빈 틀로 만듦 (2026-12-08)

## 뒤 단계용 확인 항목(claude)

| # | 무엇 (절차 4번 순서 3 "뒤 단계로 넘김"의 1 ~ 5) | 관련된 곳 (CID · 디스크립션 번호) | 넘기는 곳 (2단계 / 3단계) | 이어진 번호 (Q · C · 논의 대상 ID / 근거로 풀림) |
| --- | --- | --- | --- | --- |
| 1 | 1. 기능 정의가 안 된 요소: 목록 머리 체크박스(전체 선택) · 검색 [Reset] · [Search] 동작 · 검색 결과가 없을 때 보이는 것이 디스크립션에 없음 (COMM-5-s · COMM-5-m에 있는지 3단계에서 봄) | TI-INF-03-01 #1 · #2 | 3단계 | |
| 2 | 1. 기능 정의가 안 된 요소: 목록 위 `10 items` 드롭다운(한 페이지에 보이는 개수)과 `Items 638`(전체 개수) 설명이 없음 | TI-INF-03-01 #2 | 3단계 | |
| 3 | 1. 기능 정의가 안 된 요소: Ratio 표기 "소수점 없이 정수 또는 반올림"이 하나로 정해지지 않음, 비율 합이 100%가 안 될 때 처리 없음 | TI-INF-03-02 #2-2 | 3단계 질문 대기 | |
| 4 | 4. 요청과 기존 화면이 맞지 않는 곳(정책으로 풀릴 수 있음): 1-3 Module 대수 기준이 "장비 구성에 등록된 대수"와 "사용중인 모듈 기준"으로 두 가지로 적혀 있음 | TI-INF-03-02 #1-3 | 2단계 | |
| 5 | 5. 대상 화면에서 찾은 고칠 점: 이벤트 표 제목이 기획 화면 `Event History (Instrument Type Only)`, Case1 `Instrument Error-Level Event History`로 다름. 3-3 정의는 Instrument 타입이면서 Error 등급 | TI-INF-03-02 #3-3 · Case1 | 3단계 | |
| 6 | 5. 대상 화면에서 찾은 고칠 점: Module 이름 오타 · 띄어쓰기 `High-throughoutput Extraction` → `High-throughput Extraction`, `Universal PCR(1)` → `Universal PCR (1)` | TI-INF-03-02 #3-3 화면 예시 | 3단계 | |
| 7 | 5. 대상 화면에서 찾은 고칠 점: Module / Unit 표에서 Flexible Extraction 아래 Unit 줄이 `Flexible Extraction`으로 적힘 → `STARlet` (`glossary/module-units.csv` FlexibleExtraction · Starlet) | TI-INF-03-02 #4-3 화면 예시 | 3단계 | |
| 8 | 5. 대상 화면에서 찾은 고칠 점: 머리 `REPORT ID`가 목록 컬럼 `Report ID`와 대소문자가 다름 | TI-INF-03-02 #1-1 | 3단계 | |
| 9 | 4. 요청과 정책이 맞지 않는 곳: 요청자 답 Q17(STAT Sample = LIS에서 STAT 값으로 받은 Sample, STAT Storage에는 일반 · STAT Sample 모두 넣음)이 정책서 정의(POL-SMP-008 · POL-LOD-003 「STAT Sample: STAT Storage로 넣는 응급 Sample」)와 다름. POL-SMP-004 규칙 3 단서(Trolley 장착과 동시에 STAT에 넣고 Run하면 Batch 하나)일 때 Total에 STAT Storage Sample이 들어가는지도 봄 | TI-INF-03-02 #2-1 (TI-INF-03-02-R11) | 2단계 | |

## 대상 화면의 반영 대기 항목

| 묶음 (근거) | 화면 (CID) | 항목 ID | 변경 전 | 변경 후 | 반영 / 이번엔 안 함 / 제외 (바꾸지 않음) |
| --- | --- | --- | --- | --- | --- |
| 1 IA · 권한 기준 자료 | Run Report Detail (TI-INF-03-02) | TI-INF-03-02-R01 | IA 화면 이름 "Datail", Figma 화면 이름 "Run Report" | Run Report Detail (IA 「Datail」 → 「Detail」), 패널 화면 이름 Run Report → Run Report Detail | 반영 (2026-12-08 요청자 답 Q2) |
| 1 IA · 권한 기준 자료 | Run Report (TI-INF-03-01) · Run Report Detail (TI-INF-03-02) | TI-INF-03-01-R02 · TI-INF-03-02-R02 | User Type별 접근 정의 없음 | #0 「User Type : T-IOS에서만 보이는 메뉴이며 Service · Admin · User 모두 볼 수 있음」 | 반영 (2026-12-08 요청자 답 Q3) |
| 2 상태값 · 용어 기준 자료 | Run Report (TI-INF-03-01) | TI-INF-03-01-R03 | 1-2 "검사 상태를 단일 선택" | #1-2 「검사 배치 완료 상태를 단일 선택하여 데이터 조회」 (값 All, Completed, Failed, Not Tested, Partially Completed, Stopped 그대로) | 반영 (2026-12-08 요청자 답 Q4) |
| 2 상태값 · 용어 기준 자료 | Run Report (TI-INF-03-01) · Run Report Detail (TI-INF-03-02) | TI-INF-03-01-R04 · TI-INF-03-02-R08 | Generated Date/Time "배치 종료(정상 완료 또는 실패) 후" | 「배치 종료 후 리포트가 생성된 일시」 | 반영 (2026-12-08 요청자 답 Q5) |
| 2 상태값 · 용어 기준 자료 | Run Report (TI-INF-03-01) | TI-INF-03-01-R05 | 1-1 "구동 ID(Run By)" | #1-1 「리포트 ID, 배치 ID, 실행한 User ID(Run By)를 입력하여 데이터 조회」 | 반영 (2026-12-08 요청자 답 Q6) |
| 2 상태값 · 용어 기준 자료 | Run Report Detail (TI-INF-03-02) | TI-INF-03-02-R06 | "Not tested" (화면, 2-1) | 화면 · 디스크립션 「Not Tested」 | 반영 (2026-12-08 요청자 답 Q14) |
| 2 상태값 · 용어 기준 자료 | Run Report Detail (TI-INF-03-02) | TI-INF-03-02-R09 | 3-1 "Error 상태 이벤트", "Warning 상태 이벤트" | 「Error : Error 등급 이벤트 발생 건수」 · 「Warning : Warning 등급 이벤트 발생 건수」 | 반영 (2026-12-08 요청자 답 Q15) |
| 3 정책 | Run Report Detail (TI-INF-03-02) | TI-INF-03-02-R12 | 4-3 Run-time Current Run "h · m", Cumulative "h" 표기. Instruments Run-time은 h만 | Run-time 표기를 POL-EQP-005와 맞춤 | 제외 (2026-12-08, 바꾸지 않음 — 요청자 답 Q18) |
| 3 정책 · 논의 결정 | Run Report (TI-INF-03-01) | TI-INF-03-01-R09 | [Export] 저장 방식: OS 파일 탐색기에서 저장 경로와 파일 이름을 정함 (POL-COM-006 규칙 3 이전 문장, 디스크립션에 적힌 경우) | #2-3 [Download] 「웹 브라우저 다운로드로 바로 내려받음(저장 경로를 고르지 않음, 저장 위치는 브라우저 설정을 따름)」 | 반영 (2026-12-08 요청자 답 Q10) |
| 4 점검 발견 (디스크립션) | Run Report (TI-INF-03-01) | TI-INF-03-01-R08 | 레포트 / 리포트 섞어 씀 | 「리포트」로 통일 (#0 「Batch단위로 생성되는 리포트 확인 화면」) | 반영 (2026-12-08 요청자 답 Q9) |
| 4 점검 발견 (디스크립션) | Run Report Detail (TI-INF-03-02) | TI-INF-03-02-R03 | 2-3 제목이 2-2와 같은 "Tests by Product Group" | 「2-3. Tests by Process」 | 반영 (2026-12-08 요청자 답 Q11) |
| 4 점검 발견 (디스크립션) | Run Report Detail (TI-INF-03-02) | TI-INF-03-02-R04 | 2-3에 "도넛 차트 ... 검사군별 비율" 문장이 있으나 화면은 단계별 표 | 도넛 차트 · 검사군별 비율 두 줄을 지움 | 반영 (2026-12-08 요청자 답 Q12) |
| 4 점검 발견 (디스크립션) | Run Report Detail (TI-INF-03-02) | TI-INF-03-02-R05 | 2-3 "딴," | 「단, 특정 공정에서 실패 건수가 0건일 경우 0으로 표기」 | 반영 (2026-12-08 요청자 답 Q13) |
| 4 점검 발견 (디스크립션) | Run Report Detail (TI-INF-03-02) | TI-INF-03-02-R10 | 1-2 SW 버전 4종이 어떤 시스템인지 디스크립션에 없음 (화면은 T-IOS, L-IOS, CFX96, SG Viewer) | 「SW 버전 정보 (4종) : T-IOS, L-IOS, CFX96, SG Viewer」 | 반영 (2026-12-08 요청자 답 Q16) |
| 5 Claude가 안을 만든 항목 (`대기 (확인 필요)`) | Run Report (TI-INF-03-01) | TI-INF-03-01-R01 | 화면 이름 "Run Report", 경로 "Information > Run Report" | IA는 "Report" (Information > Report). 어느 쪽으로 맞출지 정함 — 지금 IA는 "Run Report"로 바뀌어 있음. 안 → Q1 | 제외 (2026-12-08, 바꾸지 않음 — 요청자 답 Q1, IA가 이미 Run Report) |
| 5 Claude가 안을 만든 항목 (`대기 (확인 필요)`) | Run Report (TI-INF-03-01) | TI-INF-03-01-R06 | 2-2 "새 탭 PDF 뷰어 호출"과 "TI-INF-03-02 노출"이 함께 있음 | #2-2 「선택 시 브라우저 새 탭(_blank)으로 TI-INF-03-02 Run Report Detail 노출 (리포트 문서를 브라우저 내장 PDF 뷰어로 보여 줌)」 | 반영 (2026-12-08 요청자 답 Q7 안 1) |
| 5 Claude가 안을 만든 항목 (`대기 (확인 필요)`) | Run Report (TI-INF-03-01) | TI-INF-03-01-R07 | LNB Information 아래 "Manual" | IA에 User Manual 화면 없음. 메뉴 유지 여부 확인 — 지금 IA T-IOS에 User Manual 줄이 있음(L-IOS만 뺌, `ia/change-requests.md` 18). 안 → Q8 | 제외 (2026-12-08, 바꾸지 않음 — 요청자 답 Q8, IA T-IOS에 User Manual 있음) |
| 5 Claude가 안을 만든 항목 (`대기 (확인 필요)`) | Run Report Detail (TI-INF-03-02) | TI-INF-03-02-R11 | 2-1 Samples Total "Trolley에 적재되어 검사된 전체 검체 수" | #2-1 「Total : 이 Batch에 포함되어 검사된 전체 Sample 수 (Trolley로 넣었으면 그 Trolley의 Sample, STAT Storage로 넣은 Sample은 따로 Batch가 생김)」 · 「STAT : 그중 LIS에서 STAT으로 받은 Sample 수」 (요청자가 직접 정함) | 반영 (2026-12-08 요청자 답 Q17) |

- TI-INF-03-02-R07 (번호 4 아래 4-3만 있음 → 번호 정리)은 케이스 3 규칙(빈 번호를 채우지 않음)과 부딪혀 묻지 않고 `제외 (2026-12-08, 케이스 3 규칙과 부딪힘: 빈 번호를 채우지 않음)`으로 `pending/closed.md`로 옮김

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
| Q1 | 2026-12-08 | 1단계 · 절차 5 (질문 6) | 목록 화면 이름 · 경로 | TI-INF-03-01 #0 (TI-INF-03-01-R01) | | |
| Q2 | 2026-12-08 | 1단계 · 절차 5 (질문 6) | 상세 화면 이름 (패널 · IA) | TI-INF-03-02 #0 (TI-INF-03-02-R01) | | |
| Q3 | 2026-12-08 | 1단계 · 절차 5 (질문 6) | 두 화면의 User Type 접근 설명 | TI-INF-03-01 #0 · TI-INF-03-02 #0 (TI-INF-03-01-R02 · TI-INF-03-02-R02) | | |
| Q4 | 2026-12-08 | 1단계 · 절차 5 (질문 6) | End Status 드롭다운 기능 설명 | TI-INF-03-01 #1-2 (TI-INF-03-01-R03) | | |
| Q5 | 2026-12-08 | 1단계 · 절차 5 (질문 6) | Generated Date/Time 설명 | TI-INF-03-01 #2-1 · TI-INF-03-02 #1-1 (TI-INF-03-01-R04 · TI-INF-03-02-R08) | | |
| Q6 | 2026-12-08 | 1단계 · 절차 5 (질문 6) | 검색 입력 칸 설명의 Run By | TI-INF-03-01 #1-1 (TI-INF-03-01-R05) | | |
| Q7 | 2026-12-08 | 1단계 · 절차 5 (질문 6) | [View] 동작 설명 | TI-INF-03-01 #2-2 (TI-INF-03-01-R06) | | |
| Q8 | 2026-12-08 | 1단계 · 절차 5 (질문 6) | LNB Information 아래 User Manual | TI-INF-03-01 LNB (TI-INF-03-01-R07) | | |
| Q9 | 2026-12-08 | 1단계 · 절차 5 (질문 6) | 레포트 · 리포트 표기 | TI-INF-03-01 #0 (TI-INF-03-01-R08) | | |
| Q10 | 2026-12-08 | 1단계 · 절차 5 (질문 6) | [Download] 저장 방식 | TI-INF-03-01 #2-3 (TI-INF-03-01-R09) | | |
| Q11 | 2026-12-08 | 1단계 · 절차 5 (질문 6) | 2-3 제목 | TI-INF-03-02 #2-3 (TI-INF-03-02-R03) | | |
| Q12 | 2026-12-08 | 1단계 · 절차 5 (질문 6) | 2-3 도넛 차트 문장 | TI-INF-03-02 #2-3 (TI-INF-03-02-R04) | | |
| Q13 | 2026-12-08 | 1단계 · 절차 5 (질문 6) | 2-3 오타 「딴,」 | TI-INF-03-02 #2-3 (TI-INF-03-02-R05) | | |
| Q14 | 2026-12-08 | 1단계 · 절차 5 (질문 6) | Not tested 표기 | TI-INF-03-02 #2-1 (TI-INF-03-02-R06) | | |
| Q15 | 2026-12-08 | 1단계 · 절차 5 (질문 6) | Events by Type 설명의 상태 · 등급 | TI-INF-03-02 #3-1 (TI-INF-03-02-R09) | | |
| Q16 | 2026-12-08 | 1단계 · 절차 5 (질문 6) | SW 버전 4종 설명 | TI-INF-03-02 #1-2 (TI-INF-03-02-R10) | | |
| Q17 | 2026-12-08 | 1단계 · 절차 5 (질문 6) | Samples Total · STAT 세는 법 | TI-INF-03-02 #2-1 (TI-INF-03-02-R11, PD-0003) | | |
| Q18 | 2026-12-08 | 1단계 · 절차 5 (질문 6) | Module / Unit Run-time 표기 | TI-INF-03-02 #4-3 (TI-INF-03-02-R12) | | |
| Q19 | 2026-12-08 | 1단계 · 절차 5 (질문 7) | 요건 목록과 흐름대로 진행하고 2단계로 넘어갈지 | 요건 1 | | |

## 이 작업의 논의 대상

| 논의 대상 | 상태 (논의 중 / 결정) | 내용 한 줄 | 5단계 반영 |
| --- | --- | --- | --- |

## 이 작업이 남긴 것

- 다른 화면의 반영 대기 항목:
- 고친 카탈로그 줄:
