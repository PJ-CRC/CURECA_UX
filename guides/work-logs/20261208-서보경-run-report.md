---
status: 끝남            # 진행 중 | 끝남 | 멈춤
requester: 서보경
menu: Information · Run Report (INF-03)
cids: [TI-INF-03-01, TI-INF-03-02]
policies: [POL-SMP-008, POL-LOD-003, POL-SMP-004, POL-COM-006, POL-EVT-001]
cid_system:
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5354-12616 (작업방 UX-AI-TEST · Run Report_tobe(작업중) 페이지)
test: false
basis_start: 2026-12-08 09:05 · history dee6d6a6a
basis: 2026-12-09 15:45 · history a5c0e57dd
basis_versions:
  rules: CURECA 작업규칙 @2026-12-07 13:28
  policy: 정책서 @2026-12-09 15:12
  glossary: 기준데이터 @2026-12-09 15:12
  screens: 화면 정의서 @2026-12-09 15:43
  common_ux: Common UX (common-ux/comm-index.md) @2026-12-09 14:23
started: 2026-12-08
---
# 작업 기록: Run Report 메뉴를 tobe 페이지로 옮겨 다시 그리기

## 단계

| 단계 | 끝낸 날 | 마침 점검 | 남긴 것 |
| --- | --- | --- | --- |
| 1. 시작 · 요건 정의 | 2026-12-08 | 요청자 확인 (2026-12-08) | 겹치는 다른 작업: 없음 |
| 2. 근거 · 분석 | 2026-12-08 | 요청자 확인 (2026-12-08) | 논의 대상 DS-0047 · DS-0049 결정, DS-0048 종료 (하지 않음) |
| 3. 화면 설계 | 2026-12-08 | 기계 검사 통과 (2026-12-08) | 질문 대기 Q1 ~ Q4 · 변경 확인 C1 ~ C8 (확인 대기), 요청자 확인 Q24 (예외) |
| 4. 수정 · 확인 | 2026-12-09 | 통과 (2026-12-09) | UX 확정 (2026-12-09) · 내부 검토 반영 (요청자 정다예 확정, R017 Q25 답, 검토 질의 없음). 기계 검사 한 번 더는 묻지 않음 (절차 1 기계 검사 뒤 고친 화면 없음). 업데이트 메모 `재설계 후 변경 내역` 2개 (TI-INF-03-01 5687:1752 · TI-INF-03-02 5687:1754, 회색 #E5E5E5. 채우기 J340 · J341이 플러그인 Figma 연결 오류로 실패해 use_figma로 만듦). 언어셋 정리함 (2026-12-09, 요청자 확인 Q27 · Q28 답 대기). 기획 진행 표시는 케이스 3이라 바꾸지 않음. UI 확정 해당 없음 (요건 1 UI 작업 `대상 아님`, 요청자 확인 Q26) |
| 5. 완료 | 2026-12-09 | 통과 (2026-12-09) | 반영 |

이어서 작업할 곳: 5단계 · 끝남 (2026-12-09)

## 요청

- 요청 글: 「Run Report 메뉴 옮겨줘」
- 출처: Workbench 요청 R016 (JKSB-R016, 서보경, 2026-12-08)
- 이어 받음: 정다예, 2026-12-09 (Workbench 요청 R017, HVT8-R017 「작업 이어서 진행」)
- 공유 파일: 이전 페이지 [Run Report_asis(작업중)](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-503421) (작업방 UX-AI-TEST)

## 요건 목록

### 요건 1. Run Report 메뉴(TI-INF-03-01 · TI-INF-03-02)를 Run Report_asis에서 Run Report_tobe로 옮겨 다시 그림
- 요청 상태: 최초
- 경로 분기 기준 (근거) · 읽는 강도: 8 옮겨 다시 그림 (케이스 3, 바꾸는 요건 없이 asis 화면을 tobe에 다시 그림) · 케이스 3 (다시 그리기)
- 지나가는 단계: 1 → 2 → 3 → 4 → 5
- UI 작업: 대상 아님 (확정 2026-12-09, 정다예 - 요청자 확인 Q26. 화면 표기 글자가 바뀌었지만 요청자가 지금 값 `대상 아님`으로 정함)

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

1단계: 같은 글자 · Common UX 번호 · 호출 관계로 찾았으나 다른 메뉴에서 맞춰 고칠 화면이 없음

| 화면 (CID) | 찾은 곳 | 영향 | 처리 |
| --- | --- | --- | --- |
| Test Order (TI-TMG-01 · LI-TMG-01) | 2단계 정책 (POL-SMP-008, DS-0047) | 확인 필요 (STAT Sample 수 정의) | 반영 대기 (TI-TMG-01-R10 · LI-TMG-01-R08) |
| Test Status (TI-TMG-02 · LI-TMG-02) | 2단계 정책 (POL-SMP-008 · POL-SMP-004, DS-0047) | 확인 필요 (STAT Sample · 별도 Batch) | 반영 대기 (TI-TMG-02-R09 · LI-TMG-02-R06) |
| Run (LI-RUN-01) | 2단계 정책 (POL-SMP-008 · POL-LOD-003, DS-0047) | 확인 필요 (Total · STAT Sample 수) | 반영 대기 (LI-RUN-01-R08) |
| Quick Start (LI-QUK) | 2단계 정책 (POL-SMP-008, DS-0047 · 예전 PD-0003) | 확인 필요 (Total · STAT Sample 수) | 반영 대기 (LI-QUK-R16) |
| STAT Storage 적재 (LI-TSS-DXI-01) | 2단계 정책 (POL-LOD-003, DS-0047) | 확인 필요 (STAT Storage에 넣는 Sample) | 반영 대기 (LI-TSS-DXI-01-R12 · LI-TSS-DXI-01-R05) |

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
| 1 | 1. 기능 정의가 안 된 요소: 목록 머리 체크박스(전체 선택) · 검색 [Reset] · [Search] 동작 · 검색 결과가 없을 때 보이는 것이 디스크립션에 없음 (COMM-5-s · COMM-5-m에 있는지 3단계에서 봄) | TI-INF-03-01 #1 · #2 | 3단계 | C6 · C9 · C10 (3단계 [Search] · 체크박스 정의) |
| 2 | 1. 기능 정의가 안 된 요소: 목록 위 `10 items` 드롭다운(한 페이지에 보이는 개수)과 `Items 638`(전체 개수) 설명이 없음 | TI-INF-03-01 #2 | 3단계 | 근거로 풀림 (COMM-5-g Type 1 Items · 노출 개수 드롭다운) |
| 3 | 1. 기능 정의가 안 된 요소: Ratio 표기 "소수점 없이 정수 또는 반올림"이 하나로 정해지지 않음, 비율 합이 100%가 안 될 때 처리 없음 | TI-INF-03-02 #2-2 | 3단계 질문 대기 | Q1 |
| 4 | 4. 요청과 기존 화면이 맞지 않는 곳(정책으로 풀릴 수 있음): 1-3 Module 대수 기준이 "장비 구성에 등록된 대수"와 "사용중인 모듈 기준"으로 두 가지로 적혀 있음 | TI-INF-03-02 #1-3 | 2단계 | Q2 |
| 5 | 5. 대상 화면에서 찾은 고칠 점: 이벤트 표 제목이 기획 화면 `Event History (Instrument Type Only)`, Case1 `Instrument Error-Level Event History`로 다름. 3-3 정의는 Instrument 타입이면서 Error 등급 | TI-INF-03-02 #3-3 · Case1 | 3단계 | Q4 |
| 6 | 5. 대상 화면에서 찾은 고칠 점: Module 이름 오타 · 띄어쓰기 `High-throughoutput Extraction` → `High-throughput Extraction`, `Universal PCR(1)` → `Universal PCR (1)` | TI-INF-03-02 #3-3 화면 예시 | 3단계 | C3 |
| 7 | 5. 대상 화면에서 찾은 고칠 점: Module / Unit 표에서 Flexible Extraction 아래 Unit 줄이 `Flexible Extraction`으로 적힘 → `STARlet` (`glossary/module-units.csv` FlexibleExtraction · Starlet) | TI-INF-03-02 #4-3 화면 예시 | 3단계 | C4 |
| 8 | 5. 대상 화면에서 찾은 고칠 점: 머리 `REPORT ID`가 목록 컬럼 `Report ID`와 대소문자가 다름 | TI-INF-03-02 #1-1 | 3단계 | C7 |
| 9 | 4. 요청과 정책이 맞지 않는 곳: 요청자 답 Q17(STAT Sample = LIS에서 STAT 값으로 받은 Sample, STAT Storage에는 일반 · STAT Sample 모두 넣음)이 정책서 정의(POL-SMP-008 · POL-LOD-003 「STAT Sample: STAT Storage로 넣는 응급 Sample」)와 다름. POL-SMP-004 규칙 3 단서(Trolley 장착과 동시에 STAT에 넣고 Run하면 Batch 하나)일 때 Total에 STAT Storage Sample이 들어가는지도 봄 | TI-INF-03-02 #2-1 (TI-INF-03-02-R11) | 2단계 | DS-0047 |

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
| 3 정책 | Run Report Detail (TI-INF-03-02) | TI-INF-03-02-R12 | 4-3 Run-time Current Run "h · m", Cumulative "h" 표기. Instruments Run-time은 h만 | Run-time 표기를 POL-EQP-005와 맞춤 | ~~제외 (2026-12-08, 바꾸지 않음 — 요청자 답 Q18)~~ 반영 바뀜 (12-08, 서보경, 요청자 답 Q21 「정책대로 Current Run도 h만, 분은 버림」) |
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

**읽은 자료 목록**

| 요건 | 종류 | 자료 (ID · 파일) | 연결 근거 (왜 이 요건과 관련 있나) | 설계에 씀 (O / -) | 쓰는 화면 · 요소 | 설계에 쓸 규칙 (번호 · 문장, `-`면 쓰지 않는 이유) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 정책 | POL-SMP-004 | ① 정책 cids에 TI-INF-03-01 · 02 | O | Run Report (TI-INF-03-01) #0 · #1-2 · #2-1, Run Report Detail (TI-INF-03-02) #0 · #1-2 · #2-1 | 정의: 검사 배치 완료 상태 Completed, Failed, Not Tested, Partially Completed, Stopped. 규칙 5: "Run Report는 Batch가 끝난 뒤 Batch 단위로 생기며, Run By는 [Run Start]를 실행한 계정의 ID, Batch ID는 Test Status의 Batch 카드 ID와 같음." 규칙 6: "Run Report는 T-IOS에서만 보이며, User Type과 관계없이 모든 계정이 볼 수 있음." 규칙 3: STAT Storage로 넣으면 별도 Batch (Trolley 장착과 동시에 STAT에 넣고 Run하면 Batch 하나) |
| 1 | 정책 | POL-SMP-002 | ① 정책 cids에 TI-INF-03-02 | O | TI-INF-03-02 #2-1 Start · End Date/Time, TI-INF-03-01 · 02 일시 표기 | 정의 Batch: Start = "Run 또는 Quick Start에서 [Run Start]를 요청한 시점", End = "Batch의 마지막 Sample 결과를 L-IOS가 D.A PC에서 받은 시점". 규칙 4: 일시는 YYYY-MM-DD hh:mm:ss |
| 1 | 정책 | POL-COM-006 | ① 정책 cids에 TI-INF-03-01 | O | TI-INF-03-01 #2-3 [Download] | 규칙 2: "Run Report의 [Download]: 리포트 문서 파일로 받음" (.csv 규칙에서 뺌). 규칙 3: T-IOS는 웹 브라우저 다운로드로 바로 내려받음(저장 경로를 고르지 않음), 저장 위치는 브라우저 설정 (DS-0019) |
| 1 | 정책 | POL-EQP-005 | ③ 반영 대기 TI-INF-03-02-R12 근거 | O | TI-INF-03-02 #4 · #4-3 Run-time | 정의: 집계 대상은 Module 전체, Device Unit 중 Sample Processing, Sample Aliquoting, M9600, STARlet, Sealer, CFX96. 규칙 4: "Run-time은 시간(h) 단위로 표시하고 분은 버림" ~~(Current Run h · m은 DS-0048)~~ Current Run도 h만, 분은 버림 바뀜 (12-08, 서보경, 요청자 답 Q21 · DS-0048 종료) |
| 1 | 정책 | POL-SMP-008 | ③ 반영 대기 TI-INF-03-02-R11 (PD-0003) | O | TI-INF-03-02 #2-1 Samples STAT | 정의 "STAT Sample: STAT Storage로 넣는 응급 Sample"은 요청자 답 Q17과 다름 → DS-0047. 규칙 3: Total Sample과 함께 STAT Sample 수를 따로 보여 줌 |
| 1 | 정책 | POL-LOD-003 | ④ POL-SMP-008이 가리킴 | - | | (STAT Storage 적재 규칙. 이 화면은 정의만 걸림 → DS-0047) |
| 1 | 정책 | POL-EVT-001 | ⑤ 화면의 Event Level · Type (glossary status-values) | O | TI-INF-03-02 #3-1 · #3-2 · #3-3 · #4-3 Instrument Events | 정의: Level Warning / Error, Type Instrument / Inventory / Sample / System. 항목 Event Code, Description, Module · Unit · Process. 규칙 4: Module 단위 Event면 Unit '-', Instrument와 관계없으면 Module · Unit · Process '-' |
| 1 | 정책 | POL-SMP-007 | ④ PD-0003 · Total Sample 정의 확인 | - | | (Run 준비 조건. 정의 "Run 대상 Sample: Trolley 또는 STAT Storage로 도킹된 Sample"만 참고) |
| 1 | 정책 | POL-STA-006 · POL-STA-003 | ⑤ Run-time · Event 통계 | - | | (Statistical Analysis 화면 정책. 이 화면에 쓰지 않음) |
| 1 | Module 문서 | `policy/modules/README.md` | ⑤ 화면의 Module 8종 | O | TI-INF-03-02 #1-3 · #3-2 | "8종을 모두 갖춘 하나의 시스템만 지원합니다. 같은 Module은 여러 대일 수 있고" · "장비 구성(Module · Unit 수와 배치)은 장비 사이 통신으로 자동 설정됨" (Q2) |
| 1 | 기준데이터 | `glossary/status-values.csv` | ④ POL-SMP-004 data | O | TI-INF-03-01 #1-2 · #2-1 End Status, TI-INF-03-02 #1-2 · #2-1 · #3 | 검사 배치 완료 상태 Completed (Navy) · Failed (Red) · Not Tested (Orange) · Partially Completed · Stopped (Red), Tag Status/Batch. 이벤트 등급 Warning · Error, 이벤트 종류 Instrument · Inventory · Sample · System |
| 1 | 기준데이터 | `glossary/modules.csv` · `module-units.csv` | ④ POL-EQP-005 data | O | TI-INF-03-02 #1-3 · #3-2 · #3-3 · #4-3 | Module UI 표기 8종. Unit: Sample Storage = Inbound Trolley · Outbound Trolley · Door, HT Extraction = M9600 · Spin Tip Storage 등, Flexible Extraction = STARlet 등, Universal PCR = CFX96 (#) 0..N · Waste Bin · Door (Trolley 없음) |
| 1 | 권한 표 | `policy/permission-matrix.csv` 24행 | 0번 User Type 대조 | O | TI-INF-03-01 · 02 #0 | Information > Report: All, Service O · Admin O · User O, T-IOS만 (asis user_type [Service, Admin, User]와 같음. 메뉴 이름은 DS-0049) |
| 1 | 논의 대상 | DS-0019 (종료) | cids에 TI-INF-03-01 | O | TI-INF-03-01 #2-3 | POL-COM-006 규칙 3과 같음 |
| 1 | 논의 대상 | DS-0004 (종료) | cids에 TI-INF-03-02 | O | TI-INF-03-02 Module · Unit 이름 | Consumable Storage, Sample Pre-treatment, Sample Processing, Sample Aliquoting |
| 1 | 예전 논의 | PD-0003 (`old-pending/`, 대기) | 반영 대기 TI-INF-03-02-R11 | - | | (정해지지 않았는지 확인용. DS-0047로 옮김) |
| 1 | Common UX | COMM-5-g Type 1 Basic Table · No Data | 관련 자료 없는 요소 (목록) | O | TI-INF-03-01 #2 | 노출 개수 10개, T-IOS 노출 개수 드롭다운 Default 10 items (10·30·50·100 items), Items = 현재 리스트에 로드된 데이터 개수 · 검색 조건 변경 시 즉시 업데이트, 초과 시 Pagination. No Data: 헤더는 유지하고 목록 영역에 안내 문구 |
| 1 | Common UX | COMM-5-p Type 1 Search Area | 관련 자료 없는 요소 (검색) | O | TI-INF-03-01 #1 | 조회 조건이 3개 이상이면 Reset 버튼 제공, 각 조회 조건의 입력 규칙 · Default는 화면별 정의 |
| 1 | Common UX | COMM-5-d Type 1 Date Calendar | 관련 자료 없는 요소 (기간) | O | TI-INF-03-01 #1-3 | 최초 진입 Default 오늘 기준 7일 전 ~ 오늘, 선택일로부터 최대 1년 |
| 1 | Common UX | COMM-5-l Type 1 Number Pagination | 관련 자료 없는 요소 (페이지) | O | TI-INF-03-01 #3 | 최대 10페이지씩 노출, 10 단위로 번호 변경 |

**관련 자료 없는 영역 · 요소**

| 화면 · 영역 · 요소 | 없는 것 (정책 / 기준데이터) | Common UX Type (COMM 번호 / 없음) | 2단계 처리 (C 번호 · Q 번호 / 3단계 요소 결정으로) |
| --- | --- | --- | --- |
| Run Report (TI-INF-03-01) #1 검색 영역 · #1-1 입력 칸 · [Search] | 정책 · 기준데이터 | COMM-5-p Type 1 | 3단계 요소 결정으로 (Reset 조건은 같음) |
| Run Report (TI-INF-03-01) #2 목록 (Items · 노출 개수 · 검색 결과 없음) | 정책 · 기준데이터 | COMM-5-g Type 1 · No Data | C6 |
| Run Report (TI-INF-03-01) #1-3 Generated Date | 정책 · 기준데이터 | COMM-5-d Type 1 | 3단계 요소 결정으로 (조건 같음) |
| Run Report (TI-INF-03-01) #3 Pagination | 정책 · 기준데이터 | COMM-5-l Type 1 | 3단계 요소 결정으로 (조건 같음) |
| Run Report (TI-INF-03-01) #2-3 [Download] 활성 조건 · 여러 건 | 정책 (POL-COM-006은 형식 · 받는 법만) | 없음 | 3단계 요소 결정으로 |
| Run Report Detail (TI-INF-03-02) #1-3 Module 대수 기준 | 정책 | 없음 | Q2 |
| Run Report Detail (TI-INF-03-02) #2-1 Products · Total TAT 표기 | 정책 · 기준데이터 | 없음 | 3단계 요소 결정으로 |
| Run Report Detail (TI-INF-03-02) #2-2 도넛 차트 · Ratio | 정책 · 기준데이터 | 없음 | Q1 |
| Run Report Detail (TI-INF-03-02) #3-1 · #3-2 차트 모양 | 정책 (값은 POL-EVT-001) | 없음 | 3단계 요소 결정으로 |

**대조**

| 요건 · 화면 · 요소 | 결과 | 근거 | 다음 |
| --- | --- | --- | --- |
| 1 · TI-INF-03-01 · 02 #0 User Type | 정책에 있음 | POL-SMP-004 규칙 6, 권한 표 24행 (반영 대기 R02와 같음) | 정책 ID 이음 |
| 1 · TI-INF-03-01 #1-2 · #2-1 End Status, TI-INF-03-02 #1-2 | 정책에 있음 | POL-SMP-004 정의, status-values 검사 배치 완료 상태 | 정책 ID 이음 |
| 1 · TI-INF-03-01 #2-1 Run By, TI-INF-03-02 #2-1 Run By · Start Date/Time | 기존 화면이 정책과 다름 | POL-SMP-002 정의 (Run 또는 Quick Start에서 [Run Start]), asis "Run Preparation 메뉴에서" | C1 |
| 1 · TI-INF-03-02 #2-1 End Date/Time | 기존 화면이 정책과 다름 | POL-SMP-002 정의 Batch End | C2 |
| 1 · TI-INF-03-01 #2-3 [Download] | 정책에 있음 | POL-COM-006 규칙 2 · 3 (반영 대기 R09와 같음) | 정책 ID 이음 |
| 1 · TI-INF-03-02 #2-1 Samples Total · STAT | 정책을 바꿔야 함 | 요청자 답 Q17 ≠ POL-SMP-008 · POL-LOD-003 정의 | 정책 수정 범위 1 (DS-0047) |
| 1 · TI-INF-03-02 #4-3 Run-time Current Run | ~~정책을 바꿔야 함~~ 기존 화면이 정책과 다름 바뀜 (12-08, 서보경, 요청자 답 Q21) | 기존 h · m ≠ POL-EQP-005 규칙 4 (h만, 분은 버림) | ~~정책 수정 범위 2 (DS-0048)~~ 변경 확인 C8 바뀜 (12-08, 서보경, Q21) |
| 1 · 정책서 메뉴 이름 · cids | 정책을 바꿔야 함 | 요청자 답 Q1 (Run Report), POL-COM-006 규칙 2 · POL-SMP-004 규칙 4 · 권한 표 "Report", POL-EVT-001 cids | 정책 수정 범위 3 (DS-0049) |
| 1 · TI-INF-03-02 #3-3 화면 예시 Module · Unit | 기존 화면이 정책과 다름 | module-units.csv (Universal PCR에 Outbound Trolley 없음, 이름 오타 · 띄어쓰기) | C3 · C5 |
| 1 · TI-INF-03-02 #4-3 화면 예시 Unit | 기존 화면이 정책과 다름 | module-units.csv FlexibleExtraction · Starlet | C4 |
| 1 · TI-INF-03-02 #1-1 머리 REPORT ID | 기존 화면이 정책과 다름 | 목록 컬럼 Report ID (COMM-4-a(1/4) 대소문자) | C7 |
| 1 · TI-INF-03-01 #2 검색 결과 없음 | 기존 화면이 정책과 다름 (Common UX) | COMM-5-g No Data | C6 |
| 1 · TI-INF-03-02 #3 Event Level · Type | 정책에 있음 | POL-EVT-001 정의 (반영 대기 R09와 같음) | 정책 ID 이음 |
| 1 · TI-INF-03-02 #1-3 · #3-2 Module 대수 | 정책에 없음 (대수 기준) | modules/README "8종 모두 갖춘 시스템", 대수 기준 규칙 없음 | Q2 |
| Alert · Confirm | 해당 없음 | 두 화면 디스크립션에 Alert · Confirm · Toast 없음, 사용자 실수 지점 없음(조회 · 내려받기만) | - |

**정책 수정 범위**

| # | 바꿈 / 더함 | 정책 ID · 규칙 (또는 기준 자료) | 변경 전 | 변경 후 (안) | 논의 대상 |
| --- | --- | --- | --- | --- | --- |
| 1 | 바꿈 | POL-SMP-008 정의 · 규칙 1 ~ 5 · cids, POL-LOD-003 정의 | STAT Sample: STAT Storage로 넣는 응급 Sample | STAT Sample: LIS에서 오더를 받을 때 STAT 값이 체크되어 온 Sample. STAT Storage: 응급으로 검사할 Sample을 넣는 Storage(일반 Sample도 넣을 수 있음). 먼저 처리 · 별도 Batch · 96-DWP 나눔은 STAT Storage에 넣은 Sample 기준. cids에 TI-INF-03-02 | DS-0047 |
| 2 | 바꿈 | POL-EQP-005 규칙 4 · cids | Run-time은 시간(h) 단위, 분은 버림 | ~~단, Run Report Detail의 Current Run은 h · m, 초는 버림. cids에 TI-INF-03-02~~ 바꾸지 않음 바뀜 (12-08, 서보경, 요청자 답 Q21 — 정책대로) | DS-0048 (종료) |
| 3 | 바꿈 | POL-COM-006 규칙 2, POL-SMP-004 규칙 4, `policy/permission-matrix.csv` 24행, POL-EVT-001 cids | Run Report(Information > Report), 권한 표 "Report" | Run Report(Information > Run Report), 권한 표 "Run Report", POL-EVT-001 cids에 TI-INF-03-02 | DS-0049 |

**용어 목록**

| 원래 표현 | 표준어 | 어디서 | 새 용어면 처리 | 찾은 때 (2단계 / 3단계) |
| --- | --- | --- | --- | --- |
| 구동 | Run (실행) | TI-INF-03-01 #1-1 (반영 대기 R05), TI-INF-03-02 #1 "구동 당시" · #2 "구동 요약" · #3 · #4 "배치 구동 중" | | 2단계 |
| 검체 | Sample | TI-INF-03-02 #2-1 Total · Processed · STAT, #2-3 "검체 검사 상태" | | 2단계 |
| 모듈 | Module | TI-INF-03-02 #1 · #1-3 · #3-2 · #4 · #4-3 | | 2단계 |
| 장비 (CURECA 장비, 장비 모듈, 장비 에러, 장비 이벤트) | CURECA 통합 장비 / Instrument / Module | TI-INF-03-02 #1 · #3 · #3-2 · #4 | | 2단계 |
| 이벤트 · 에러 | Event · Error | TI-INF-03-02 #3 · #3-1 · #3-2 · #3-3 · #4-3 | | 2단계 |
| 심각도 (Error, Warning) | Level (이벤트 등급) | TI-INF-03-02 #3-1 · #3-2 · #3-3 | | 2단계 |
| 배치 · 레포트 | Batch · 리포트 | TI-INF-03-01 #0 · #2 · #2-1, TI-INF-03-02 #0 · #1 · #2 (레포트는 반영 대기 R08) | | 2단계 |
| Run Preparation 메뉴 | Run · Quick Start | TI-INF-03-01 #2-1 Run By, TI-INF-03-02 #2-1 Run By · Start Date/Time (C1) | | 2단계 |
| Not tested | Not Tested | TI-INF-03-02 화면 #2-1 · 디스크립션 #2-1 (반영 대기 R06) | | 2단계 |
| High-throughoutput Extraction · Universal PCR(1) | High-throughput Extraction · Universal PCR (1) | TI-INF-03-02 #3-3 화면 예시 (C3) | | 2단계 |
| Flexible Extraction (Unit 줄) | STARlet | TI-INF-03-02 #4-3 화면 예시 (C4) | | 2단계 |

## 설계

### 화면별 작업

| T · L 한 쌍 | 따른 케이스 | 요건 번호 | 섹션 | 기획 프레임 | 상태 · 케이스 프레임 |
| --- | --- | --- | --- | --- | --- |
| Run Report (TI-INF-03-01) · L 없음 | 3 | 1 | [5370:6](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5370-6) | [5370:7](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5370-7) | 검토 완료 (asis 표시 옮김) · 케이스 없음 |
| Run Report Detail (TI-INF-03-02) · L 없음 | 3 | 1 | [5375:1687](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5375-1687) | [5375:1688](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5375-1688) | 검토 완료 · [5375:3777](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5375-3777) |

### 컴포넌트 없이 그린 요소

| 요소 이름 (종류) | 하는 일 | 쓴 곳 (CID · 디스크립션 번호) | 어디서 (후보 ID 또는 작업 기록 · CID / 신규로 만듦 / 기존 화면에서 따옴) | 원본 요약 (기존 화면에서 따옴만: 크기 · 모서리 · 줄 × 칸 · 도형 · 글자 · 인스턴스) | Figma 링크 |
| --- | --- | --- | --- | --- | --- |
| 콘텐츠 영역 바탕 (바탕 도형) | 화면 콘텐츠 바탕 | TI-INF-03-01 0 | 기존 화면에서 따옴 (3543:503757 복제) | Rectangle 1701×1031 · 모서리 0 · #E9EDF4 · 도형 1 · 글자 0 · 인스턴스 0 (데이터 없는 틀) | [5370:8](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5370-8) |
| 화면 제목 (글자) | Run Report 제목 | TI-INF-03-01 0 | 기존 화면에서 따옴 (3543:503759 복제) | 글 1 (Inter Bold 24, #000000) — Common UX에 없음 (화면 제목, COMM-2-a · 3-a는 틀만) | [5370:9](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5370-9) |
| 검색 영역 바탕 (바탕 도형) | 검색 조건 바탕 | TI-INF-03-01 1 | 기존 화면에서 따옴 (3543:503760 복제). 안의 입력 칸 · 버튼은 Common UX (Text Input · Dropdown · Square) | Rectangle 1639×68 · 모서리 0 · #FFFFFF · 도형 1 (데이터 없는 틀) | [5370:10](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5370-10) |
| 목록 바탕 (바탕 도형) | 목록 · 페이지 바탕 | TI-INF-03-01 2 · 3 | 기존 화면에서 따옴 (3543:503771 table/row-base 바탕 값으로) | Rectangle 1639×746 · #FFFFFF · 테두리 없음 (데이터 없는 틀) | [5379:1968](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5379-1968) |
| 목록 요약 줄 (요약 줄 틀) | Items · 개수 | TI-INF-03-01 2 | 기존 화면에서 따옴 (3543:503772 복제, 안의 예전 Dropdown Outlined · 숨긴 Worklist는 지우고 Common UX Dropdown을 둠) | 1639×56 · #FFFFFF · 테두리 #E3EBF2 1 · 글자 2 (Items · 638) · 인스턴스 0 | [5370:7](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5370-7) |
| 체크박스 칸 (선택 컨트롤 칸, Table/Header Cell · Table/Cell은 글자만) | [Download] 대상 선택 · 전체 선택 | TI-INF-03-01 2-1 체크박스 칸 11 (머리 1 · 행 10) | 기존 화면에서 따옴 (칸 틀, 색 · 테두리는 Table/Header Cell · Table/Cell과 같게). 안은 Common UX Square Checkbox | 80×36 · 80×48, 인스턴스 Square Checkbox 1 | [5370:7](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5370-7) |
| End Status 칸 (상태 칸, Table/Cell은 글자만) | Batch 종료 상태 표시 | TI-INF-03-01 2-1 End Status 칸 10 | 기존 화면에서 따옴 (칸 틀). 안은 Common UX Status/Batch | 225×48, 인스턴스 Status/Batch 1 | [5370:7](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5370-7) |
| View 칸 (버튼 칸, Table/Cell은 글자만) | 리포트 보기 | TI-INF-03-01 2-2 View 칸 10 | 기존 화면에서 따옴 (칸 틀). 안은 Common UX Square Outlined S | 150×48, 인스턴스 Square 1 | [5370:7](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5370-7) |
| 리포트 뷰어 바탕 · Dim (바탕 도형) | PDF 뷰어 바탕 | TI-INF-03-02 0 | 기존 화면에서 따옴 (국가 선택 프레임 #171717 1920×3959 값으로 · scrim 3543:503974 복제) | Frame 1920×3959 #171717 · Rectangle 1920×3959 #000000 · 도형 2 (데이터 없는 틀) | [5375:1689](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5375-1689) |
| 리포트 문서 (리포트 본문: 기본 정보 카드 · Run Summary · 차트 · 표 4개 · 영역 강조 틀 4) | Run Report 내용 전체 | TI-INF-03-02 1 ~ 4-3 | 기존 화면에서 따옴 (3543:503975 가동리포트 초안 복제, 글꼴 Inter로). Table/Header Cell · Table/Cell로 바꿀 여지: 표 칸 (Group · Product · Count · Ratio, No · Process, Type · Error · Warning, Event History, Module / Unit). Card/Header Table로 바꿀 여지: 기본 정보 카드 | 1500×3678 · #FFFFFF · 영역 프레임 4 (1400×307 · 1400×785 · 1400×834 · 1400×1436) · 강조 틀 4 · 원본 인스턴스 그대로(예전 라이브러리 Table · Data Table · Checkbox · Icon · Check/Line). End Status 태그만 Common UX Status/Batch로 | [5375:1691](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5375-1691) |
| 케이스 조각 (Run Events Summary 영역) | Instrument Error 0건 모습 | TI-INF-03-02/Case Case 1 | 기존 화면에서 따옴 (3543:513718 복제) | 1400×768 · 프레임 3 (제목 줄 241×34 · 차트 1400×445 · 표 1400×249) | [5375:3782](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5375-3782) |

### 근거로 풀린 것

| 질문 | 푼 근거 |
| --- | --- |
| 1단계 확인 항목 2 (Items · 노출 개수) | COMM-5-g Type 1 Basic Table |
| 1단계 확인 항목 1 [Reset] · [Search] · 머리 줄 체크박스 | COMM-5-p Type 1 (Reset 제공 · Search), COMM-5-q Type 1 (Square Checkbox Mix Selected) → C9 · C10 |

### 찾은 것

- 원본 TI-INF-03-02 #2-1 디스크립션의 구분선 줄(`- ------`) 두 개는 글이 아니라 옮기지 않음 (모양만)
- 원본 TI-INF-03-02 #3 「Case / 표출 예시 : TI-INF-03-02/Case1」 → 「케이스 참고 : TI-INF-03-02/Case > Case 1」 (결정표 3-3)
- Case 1 원본 프레임에는 노란 띠가 없고 제목 띠와 조각만 있음. 노란 띠 조건은 asis 화면 MD 케이스 표 「조건」 칸(Instrument Error 0건)
- Case 1 원본 패널은 화면 정보와 디스크립션 0만 있어 옮길 설명이 없음 (Case/Description 두지 않음)
- 원본 TI-INF-03-02 화면 번호 표시가 「4-1」인데 디스크립션 번호는 「4-3」(4-1 · 4-2 없음). 번호 표시를 디스크립션 번호 4-3으로 맞춤 → C27
- 원본 TI-INF-03-02 번호 표시 (2-2) · (2-3) · (3-1) · (3-2) · (3-3)이 제목 앞 「❖」 글자를 덮어 글자 바로 왼쪽으로 24 ~ 26px 옮김 (C18)
- 사용자 확인 라벨은 번호 오른쪽이 제목 글을 가리는 곳(1-1 · 1-3 · 2-2 · 3-2 · 3-3)은 왼쪽에 둠 (리포트 바깥 여백이면 화면 바탕 프레임에 둠). 03-01 (2)는 네 방향 모두 글을 가려 오른쪽에 둠
- 따온 리포트 글꼴 Pretendard → Inter (예전 라이브러리 인스턴스 안 글 포함)
- 원본 TI-INF-03-02 End Status 태그(예전 Tag Status)는 Common UX Status/Batch(Failed)로 바꿈 (결정표 3-1 ①)
- GNB · LNB는 T-IOS (Single), 열린 메뉴 Information, Run Report Selected (asis는 예전 LNB · GNB)
- [Search] · [Reset]은 Common UX Size M (asis L), [Download]는 Square Filled S Disabled (디스크립션 Default 비활성, asis Outlined Enabled) — 재료만 바뀜
- 원본 Run Report 목록 예시 10행은 Generated Date/Time 내림차순이 아님 (기존 원본 10행 그대로 옮김)

## 질문 대기

| 번호 (Q) | 질문 | 관련된 곳 (CID · 디스크립션 번호) | 논의 대상 | T · L 같음 | 풀린 날 · 어떻게 |
| --- | --- | --- | --- | --- | --- |
| Q1 | Run Report Detail (TI-INF-03-02) #2-2 Ratio 표기: 기존 "소수점 없이 정수 또는 반올림"이 하나로 정해지지 않았고, 비율 합이 100%가 안 될 때 처리가 없음. 정책 · 기준데이터 · Common UX에 없음. 먼저 그림: 기존 (예시 39% · 11% · 43% · 7%) | TI-INF-03-02 #2-2 | | 단독 (T-IOS) | 2026-12-09 반올림 — 「소수점 첫째 자리에서 반올림한 정수」 → C28 |
| Q2 | Run Report Detail (TI-INF-03-02) #1-3 Module 대수 기준: 기존이 "장비 구성에 등록된 타입별 실제 대수"와 "사용중인 모듈을 기준으로 카운팅" 두 가지로 적힘. 또 "설치된 모듈 대수가 없을 경우 0" · #3-2 "모듈 대수가 0인 항목은 차트에서 제외"가 있으나 Module 문서는 8종을 모두 갖춘 시스템만 지원. 먼저 그림: 기존 (두 문장 모두 둠) | TI-INF-03-02 #1-3 · #3-2 | | 단독 (T-IOS) | 2026-12-09 등록된 대수 — 「사용중인 Module을 기준으로 카운팅」 줄을 취소선으로 → C29 |
| Q3 | Run Report (TI-INF-03-01) #2 검색 결과가 없을 때 목록 영역에 보일 안내 문구 (Common UX는 화면마다 정하게 했고 기존 원본 · 정책 · 같은 메뉴에 문구 없음). 먼저 그림: 디스크립션에 「안내 문구 노출」만, 문구 없음 | TI-INF-03-01 #2 | | 단독 (T-IOS) | 2026-12-09 No results found. (COMM-5-g Case 2 No Results) → C30 |
| Q4 | Run Report Detail (TI-INF-03-02) #3-3 Instrument Error 이력 표 제목: 기획 화면 「Event History (Instrument Type Only)」, Case 1 「Instrument Error-Level Event History」로 다름. 먼저 그림: 기존 그대로 (둘 다) | TI-INF-03-02 #3-3 · Case 1 | | 단독 (T-IOS) | 2026-12-09 Event History (Instrument Type Only) — Case 1 표 제목도 이것으로 → C31 |

## 변경 확인

| 번호 (C) | 기존 화면 | 바꿔 그린 것 | 화면 표기 글자 (기존 → 새) | 관련된 곳 (CID · 디스크립션 번호) | 근거 | T · L 같음 | 업데이트 메모 (O / -) | 확인한 날 · 답 (맞음 / 되돌림) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| C1 | Run By "Run Preparation 메뉴에서 [Run Start]를 실행한 계정", Start Date/Time "Run Preparation 메뉴에서 [Run Start]를 실행한 시점" | Run By "Run 또는 Quick Start에서 [Run Start]를 실행한 계정", Start Date/Time "Run 또는 Quick Start에서 [Run Start]를 요청한 시점" | - | TI-INF-03-01 #2-1 · TI-INF-03-02 #2-1 | POL-SMP-002 정의 · POL-SMP-004 규칙 5 | 단독 | O | 맞음 (2026-12-09) |
| C2 | End Date/Time "해당 배치가 종료된 시점" | "Batch의 마지막 Sample 결과를 L-IOS가 D.A PC에서 받은 시점" | - | TI-INF-03-02 #2-1 | POL-SMP-002 정의 | 단독 | O | 맞음 (2026-12-09) |
| C3 | Event History 화면 예시 Module "High-throughoutput Extraction", "Universal PCR(1)" | Module 이름 오타 · 띄어쓰기 고침 | High-throughoutput Extraction → High-throughput Extraction, Universal PCR(1) → Universal PCR (1) | TI-INF-03-02 #3-3 | `glossary/modules.csv`, glossary.md 표기 규칙 (이름과 번호 띄어 씀) | 단독 | O | 맞음 (2026-12-09) |
| C4 | Module / Unit 표 Flexible Extraction 아래 Unit 줄 "Flexible Extraction" | Unit 줄을 STARlet으로 | Flexible Extraction (Unit) → STARlet | TI-INF-03-02 #4-3 | `glossary/module-units.csv` FlexibleExtraction · Starlet | 단독 | O | 맞음 (2026-12-09) |
| C5 | Event History 화면 예시 Universal PCR(1)의 Unit "Outbound Trolley" | Universal PCR의 Unit으로 바꿈 (Universal PCR에는 Trolley가 없음) | Outbound Trolley → CFX96 (1) | TI-INF-03-02 #3-3 | `glossary/module-units.csv` UniversalPcr (CFX96 (#) · Waste Bin · Door) | 단독 | O | 맞음 (2026-12-09) |
| C6 | 검색 결과가 없을 때 정의 없음 | 목록 머리 줄은 두고 목록 영역에 안내 문구 (COMM-5-g No Data) | (안내 문구는 3단계에서 정함) | TI-INF-03-01 #2 | COMM-5-g No Data | 단독 | O | 맞음 (2026-12-09) |
| C7 | 머리 "REPORT ID" | 목록 컬럼과 같게 "Report ID" | REPORT ID → Report ID | TI-INF-03-02 #1-1 | TI-INF-03-01 #2-1 컬럼 Report ID, COMM-4-a(1/4) 대소문자 | 단독 | O | 맞음 (2026-12-09) |
| C8 | Module / Unit Run-time Current Run 「시간·분 단위 정수, h · m 표기 (예: 29 h 15 m, 0 h 45 m), 초 단위는 버림」 | Current Run도 시간(h) 단위 정수, 분은 버림 (Cumulative와 같은 모양) | 29 h 15 m → 29 h, 0 h 45 m → 0 h | TI-INF-03-02 #4-3 | POL-EQP-005 규칙 4, 요청자 답 Q21 (DS-0048 종료) | 단독 | O | 맞음 (2026-12-09) |
| C9 | 검색 영역 [Reset] · [Search] 번호 · 설명 없음 | 1-4 [Reset] 버튼 · 1-5 [Search] 버튼 번호 · 정의 더함 | - | TI-INF-03-01 #1-4 · #1-5 | COMM-5-p Type 1 | 단독 | - | 맞음 (Common UX, 2026-12-08) |
| C10 | 목록 노출 개수 Dropdown · 체크박스 설명 없음 | #2 노출 개수 · 검색 결과 없음, #2-1 체크박스(전체 선택) 설명 더함 | - | TI-INF-03-01 #2 · #2-1 | 기존 화면 (Items · 10 items · 체크박스가 이미 보임), COMM-5-g · COMM-5-q | 단독 | - | 맞음 (기존 화면, 2026-12-08) |
| C11 | 페이지네이션 유형 없음 | Pagination 유형 : Type 1 Number | - | TI-INF-03-01 #3 | COMM-5-l, 기존 화면 번호 페이지네이션 | 단독 | - | 맞음 (Common UX, 2026-12-08) |
| C12 | 0번 User Type 없음 | User Type : Service, Admin, User | - | TI-INF-03-01 #0 · TI-INF-03-02 #0 | 반영 대기 TI-INF-03-01-R02 · TI-INF-03-02-R02 (요청자 답 Q3), POL-SMP-004 | 단독 | - | 맞음 (기계 검사, 2026-12-08) |
| C13 | 검사 상태를 단일 선택 | 검사 배치 완료 상태를 단일 선택 | - | TI-INF-03-01 #1-2 | 반영 대기 TI-INF-03-01-R03 (Q4) | 단독 | - | 맞음 (기계 검사, 2026-12-08) |
| C14 | 배치 종료(정상 완료 또는 실패) 후 리포트가 생성된 일시 | 배치 종료 후 리포트가 생성된 일시 | - | TI-INF-03-01 #2-1 · TI-INF-03-02 #1-1 | 반영 대기 TI-INF-03-01-R04 · TI-INF-03-02-R08 (Q5) | 단독 | - | 맞음 (기계 검사, 2026-12-08) |
| C15 | 구동 ID(Run By) | 실행한 User ID(Run By) | - | TI-INF-03-01 #1-1 | 반영 대기 TI-INF-03-01-R05 (Q6) | 단독 | - | 맞음 (기계 검사, 2026-12-08) |
| C16 | [View] 「새 탭 PDF 뷰어 호출」 · 「TI-INF-03-02 노출」 두 줄 | 새 탭(_blank)으로 Run Report Detail 노출 · 리포트 문서를 브라우저 내장 PDF 뷰어로 보여 줌 | - | TI-INF-03-01 #2-2 | 반영 대기 TI-INF-03-01-R06 (Q7 안 1) | 단독 | O | 맞음 (기계 검사, 2026-12-08) |
| C17 | 레포트 | 리포트 | - | TI-INF-03-01 #0 | 반영 대기 TI-INF-03-01-R08 (Q9) | 단독 | - | 맞음 (오타, 2026-12-08) |
| C18 | [Download] 저장 방식 없음 | 웹 브라우저 다운로드로 바로 내려받음 (저장 경로를 고르지 않음) | - | TI-INF-03-01 #2-3 | 반영 대기 TI-INF-03-01-R09 (Q10), POL-COM-006 규칙 3 | 단독 | O | 맞음 (기계 검사, 2026-12-08) |
| C19 | 패널 화면 이름 Run Report | Run Report Detail | - | TI-INF-03-02 패널 | 반영 대기 TI-INF-03-02-R01 (Q2) | 단독 | - | 맞음 (기계 검사, 2026-12-08) |
| C20 | 2-3 제목 Tests by Product Group | Tests by Process | - | TI-INF-03-02 #2-3 | 반영 대기 TI-INF-03-02-R03 (Q11) | 단독 | - | 맞음 (기계 검사, 2026-12-08) |
| C21 | 2-3 도넛 차트 두 줄 | 빨간 취소선 (제거) | - | TI-INF-03-02 #2-3 | 반영 대기 TI-INF-03-02-R04 (Q12) | 단독 | - | 맞음 (기계 검사, 2026-12-08) |
| C22 | 딴, | 단, | - | TI-INF-03-02 #2-3 | 반영 대기 TI-INF-03-02-R05 (Q13) | 단독 | - | 맞음 (오타, 2026-12-08) |
| C23 | Not tested (화면 · 디스크립션) | Not Tested | Not tested → Not Tested | TI-INF-03-02 #2-1 | 반영 대기 TI-INF-03-02-R06 (Q14), status-values | 단독 | O | 맞음 (기계 검사, 2026-12-08) |
| C24 | Error 상태 · Warning 상태 이벤트 | Error 등급 · Warning 등급 이벤트 | - | TI-INF-03-02 #3-1 | 반영 대기 TI-INF-03-02-R09 (Q15), POL-EVT-001 | 단독 | - | 맞음 (기계 검사, 2026-12-08) |
| C25 | SW 버전 4종 이름 없음 | T-IOS, L-IOS, CFX96, SG Viewer | - | TI-INF-03-02 #1-2 | 반영 대기 TI-INF-03-02-R10 (Q16) | 단독 | - | 맞음 (기계 검사, 2026-12-08) |
| C26 | Total 「Trolley에 적재되어 검사된 전체 검체 수」 · STAT 「응급 검체 /검사 건수」 | Total 「이 Batch에 포함되어 검사된 전체 Sample 수 (Trolley로 넣었으면 그 Trolley의 Sample, STAT Storage로 넣은 Sample은 따로 Batch가 생김)」 · STAT 「그중 LIS에서 STAT으로 받은 Sample 수」 | - | TI-INF-03-02 #2-1 | 반영 대기 TI-INF-03-02-R11 (Q17), DS-0047 결정 | 단독 | O | 맞음 (기계 검사, 2026-12-08) |
| C27 | Run Report Detail 화면 번호 표시 4-1 | 번호 표시 4-3 (디스크립션 번호와 같게) | - | TI-INF-03-02 #4-3 | 디스크립션 번호 4-3 (원본 번호 표시 오기) | 단독 | - | 맞음 (오타, 2026-12-08) |
| C28 | Ratio 「전체 대비 점유 백분율 (%, 소수점 없이 정수 또는 반올림)」 | 「소수점 첫째 자리에서 반올림한 정수」 | - | TI-INF-03-02 #2-2 | Q1의 답 | 단독 | O | 맞음 (2026-12-09) |
| C29 | Module 대수 「장비 구성에 등록된 타입별 실제 대수(수량) 노출」 · 「사용중인 Module을 기준으로 카운팅」 두 줄 | 「사용중인 Module을 기준으로 카운팅」 빨간 취소선 (제거) | - | TI-INF-03-02 #1-3 | Q2의 답 | 단독 | O | 맞음 (2026-12-09) |
| C30 | 검색 결과 없음 안내 문구 없음 | 안내 문구 「No results found.」 | 없음 → No results found. | TI-INF-03-01 #2 | Q3의 답 | 단독 | O | 맞음 (2026-12-09) |
| C31 | Case 1 표 제목 「Instrument Error-Level Event History」 | 기획 화면과 같게 「Event History (Instrument Type Only)」 | Instrument Error-Level Event History → Event History (Instrument Type Only) | TI-INF-03-02 #3-3 · Case 1 | Q4의 답 | 단독 | O | 맞음 (2026-12-09) |
| C32 | Tests by Process 표 머리 「No」 | 언어셋 DB 글자대로 「No.」 (UX 확정 뒤 고침) | No → No. | TI-INF-03-02 #2-3 | 요청자 확인 Q27의 답 | 단독 | O | 맞음 (2026-12-09) |

## 검토 질의

## 언어셋

| 변경 상태 | CID · 출처 | Language ID | English (변경은 변경 전 → 변경 후) | 번역 대상 (O / - 이유) | 언어셋 DB 대조 |
| --- | --- | --- | --- | --- | --- |
| 신규 | TI-INF-03-01 디스크립션 2 | LID-STN-015 | No results found. (C30) | O | 있음 |
| 신규 | TI-INF-03-02 화면 1-1 | LID-INF-022 | Report ID (C7, 원본에 REPORT ID 없음) | O | 있음 |
| 신규 | TI-INF-03-02 화면 2-1 | LID-DAS-019 | Not Tested (C23, 원본에 Not tested 없음) | O | 있음 |
| 신규 | TI-INF-03-02 화면 3-3 | LID-EVT-051 | High-throughput Extraction (C3, 원본에 High-throughoutput Extraction 없음. Universal PCR(1) → Universal PCR (1)은 번호만 달라 같은 글자) | - (공통 미번역 LID-COM-TRM-009) | 있음 |
| 변경 | TI-INF-03-02 화면 3-3 | LID-EVT-055 | Outbound Trolley → CFX96 (C5, CFX96 (1)은 번호를 빼 CFX96) | - (공통 미번역 LID-COM-TRM-029) | 있음 (LID-EVT-060) |
| 신규 | TI-INF-03-02 화면 4-3 | LID-EVT-059 | STARlet (C4, 바뀌기 전 Flexible Extraction은 Module 줄에 남음) | - (공통 미번역 LID-COM-TRM-027) | 있음 |
| 신규 | TI-INF-03-02 케이스 Case 1-1 | LID-INF-041 | Event History (Instrument Type Only) (C31, 원본에 Instrument Error-Level Event History 없음) | O | 있음 |
| DB 맞춤 (표기) | TI-INF-03-02 화면 4-3 (Run-time 값, C8로 Current Run도 이 모양) | LID-INF-047 | 00h → 00 h (표기 규칙) (화면 29 h · 21,900 h, 띄어쓰기는 화면이 기준) | O | 있음 |
| DB 맞춤 (CID 추가) | TI-INF-03-01 | LID-STN-006 · LID-IVT-151 | 2개 (Items · {n} items) | DB 그대로 | 있음 |
| DB 맞춤 (CID 추가) | TI-INF-03-02 | LID-RUN-007 · LID-EVT-048 · LID-EVT-049 · LID-EVT-050 · LID-EVT-052 · LID-SPT-026 · LID-SPT-032 · LID-EVT-053 · LID-SPT-024 · LID-SPT-025 · LID-SPT-033 · LID-SPT-055 · LID-SPT-056 · LID-EVT-054 · LID-EVT-056 · LID-EVT-061 · LID-EVT-057 · LID-STA-059 · LID-STA-057 · LID-STA-058 · LID-EVT-058 · LID-INS-058 | 22개 (T-IOS · Module · Unit · 검사 단계 · 품목 이름) | DB 그대로 | 있음 |
| DB 맞춤 (CID 추가) | TI-INF-03-02 화면 1-2 | | L-IOS | - (공통 미번역) | 공통에 있음 (LID-COM-MEN-044) |
| DB 맞춤 (추가) | TI-INF-03-02 화면 1-2 | | SG Viewer | - (SW 이름) | 없음 |
| DB 맞춤 (추가) | TI-INF-03-02 화면 2-2 | | GI | - (검사군 이름) | 없음 |
| DB 맞춤 (추가) | TI-INF-03-02 화면 2-2 | | HPV | - (검사군 이름) | 없음 |
| DB 맞춤 (추가) | TI-INF-03-02 화면 2-2 | | RP | - (검사군 이름) | 없음 |
| DB 맞춤 (추가) | TI-INF-03-02 화면 2-2 | | RTI | - (검사군 이름) | 없음 |
| DB 맞춤 (추가) | TI-INF-03-02 화면 2-2 | | GI-V, GI-B1, GI-B2, GI-P | - (품목 이름) | 없음 |
| DB 맞춤 (추가) | TI-INF-03-02 화면 2-2 | | RP1, RP2, RP3, PB | - (품목 이름) | 없음 |
| DB 맞춤 (추가) | TI-INF-03-02 화면 3-3 | | Pick Up Fail | O | 없음 |
| DB 맞춤 (추가) | TI-INF-03-02 화면 3-3 | | Open the door | O | 없음 |
| DB 맞춤 (제거) | TI-INF-03-01 (DB 비고: 검색 플레이스홀더 · 목록 개수 · 테이블 컬럼, 화면에 없음) | LID-INF-016 · LID-EVT-044 · LID-STN-012 | Enter Report ID, Batch ID, Run By · {N} of {M} Items · Details | - (제거) | 있음 |
| DB 맞춤 (제거) | TI-INF-03-02 (DB 비고: 리포트 하단 저작권, 화면에 없음) | LID-INF-037 | Copyright © CURECA™ All Rights Reserved. | - (제거) | 있음 |
| 신규 | TI-INF-03-02 화면 2-3 | LID-STN-146 | No. (C32, 요청자 확인 Q27 DB 글자로. 원본에 No 없음) | O | 있음 |
| DB 맞춤 (표기) | TI-INF-03-02 화면 4-3 | LID-INF-046 | Instrument Events → Instrument Events ( Error / Warning ) (요청자 확인 Q28 화면 글자로) | O | 있음 |

- 요청자 확인 Q27 (No ↔ No. LID-STN-146)은 DB 글자로 (2026-12-09): 화면 표 머리를 「No.」로 고침 (C32, UX 확정 뒤 고침 — 업데이트 메모에 더함), 위 표에 `신규` 줄을 더하고 화면 MD Language ID를 채움. 앞서 2026-12-09 요청자가 「언어셋 No는 아니요 뜻 아닌지」 확인을 요청함 → LID-STN-146은 Korean 「번호」 · 이 화면 줄 비고 「순번 컬럼」으로 뜻이 같고 마침표만 다름, 「아니요」 뜻의 No 줄은 언어셋 DB에 없음을 보여 주고 다시 물음 (R017)
- Q28 (Instrument Events ( Error / Warning ) ↔ Instrument Events LID-INF-046)은 화면 글자로 (2026-12-09): 위 표에 줄을 더하고 화면 MD Language ID를 채움
- 바뀌지 않은 줄은 표에 옮기지 않고 화면 MD Language ID만 채움 (TI-INF-03-01 21칸 · TI-INF-03-02 74칸). LNB(Program · Manual, LID-INF-013 · 014)는 공통 영역이라 보지 않음
- 화면 MD 표 고침: TI-INF-03-02 「CURECA」 · 「Module Count by Type」 두 줄 → 화면대로 「CURECA (Module Count by Type)」 한 줄, 값 표기 「{n}h {n}m」(Total TAT) · 「{n} h」(Run-time) 줄 더함, CFX96 출처에 화면 3-3 (C5)
- UI팀에 넘길 것: 만들지 않음 (요건 1 UI 작업 `대상 아님`, 요청자 확인 Q26)

**새로 넣을 줄**

| English | Type | German | Portuguese | Spanish | Italian | French | 검증 상태 | 가장 긴 언어 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| SG Viewer | txt | - | - | - | - | - | AI 번역 | - |
| GI | txt | - | - | - | - | - | AI 번역 | - |
| HPV | txt | - | - | - | - | - | AI 번역 | - |
| RP | txt | - | - | - | - | - | AI 번역 | - |
| RTI | txt | - | - | - | - | - | AI 번역 | - |
| GI-V, GI-B1, GI-B2, GI-P | txt | - | - | - | - | - | AI 번역 | - |
| RP1, RP2, RP3, PB | txt | - | - | - | - | - | AI 번역 | - |
| Pick Up Fail | txt | Aufnahme fehlgeschlagen | Falha na coleta | Fallo de recogida | Prelievo non riuscito | Échec de la prise | AI 번역 | DE |
| Open the door | txt | Öffnen Sie die Tür | Abra a porta | Abra la puerta | Aprire lo sportello | Ouvrez la porte | AI 번역 | IT |

## 요청자 확인

| # | 생긴 날 | 단계 · 절차 (질문 번호 또는 `예외`) | 물은 것 | 관련된 곳 (CID · 디스크립션 번호 · Language ID) | 답을 받을 때까지 둔 모습 (예외 질문만) | 답 (날짜) |
| --- | --- | --- | --- | --- | --- | --- |
| Q1 | 2026-12-08 | 1단계 · 절차 5 (질문 6) | 목록 화면 이름 · 경로 | TI-INF-03-01 #0 (TI-INF-03-01-R01) | | 지금 그대로 (2026-12-08) |
| Q2 | 2026-12-08 | 1단계 · 절차 5 (질문 6) | 상세 화면 이름 (패널 · IA) | TI-INF-03-02 #0 (TI-INF-03-02-R01) | | 안대로 넣음 (2026-12-08) |
| Q3 | 2026-12-08 | 1단계 · 절차 5 (질문 6) | 두 화면의 User Type 접근 설명 | TI-INF-03-01 #0 · TI-INF-03-02 #0 (TI-INF-03-01-R02 · TI-INF-03-02-R02) | | 안대로 넣음 (2026-12-08) |
| Q4 | 2026-12-08 | 1단계 · 절차 5 (질문 6) | End Status 드롭다운 기능 설명 | TI-INF-03-01 #1-2 (TI-INF-03-01-R03) | | 안대로 넣음 (2026-12-08) |
| Q5 | 2026-12-08 | 1단계 · 절차 5 (질문 6) | Generated Date/Time 설명 | TI-INF-03-01 #2-1 · TI-INF-03-02 #1-1 (TI-INF-03-01-R04 · TI-INF-03-02-R08) | | 안대로 넣음 (2026-12-08) |
| Q6 | 2026-12-08 | 1단계 · 절차 5 (질문 6) | 검색 입력 칸 설명의 Run By | TI-INF-03-01 #1-1 (TI-INF-03-01-R05) | | 안대로 넣음 (2026-12-08) |
| Q7 | 2026-12-08 | 1단계 · 절차 5 (질문 6) | [View] 동작 설명 | TI-INF-03-01 #2-2 (TI-INF-03-01-R06) | | 안 1 새 탭에 상세 화면 (2026-12-08) |
| Q8 | 2026-12-08 | 1단계 · 절차 5 (질문 6) | LNB Information 아래 User Manual | TI-INF-03-01 LNB (TI-INF-03-01-R07) | | 지금 그대로 (2026-12-08) |
| Q9 | 2026-12-08 | 1단계 · 절차 5 (질문 6) | 레포트 · 리포트 표기 | TI-INF-03-01 #0 (TI-INF-03-01-R08) | | 「리포트」로 맞춤 (2026-12-08) |
| Q10 | 2026-12-08 | 1단계 · 절차 5 (질문 6) | [Download] 저장 방식 | TI-INF-03-01 #2-3 (TI-INF-03-01-R09) | | 안대로 넣음 (2026-12-08) |
| Q11 | 2026-12-08 | 1단계 · 절차 5 (질문 6) | 2-3 제목 | TI-INF-03-02 #2-3 (TI-INF-03-02-R03) | | 안대로 넣음 (2026-12-08) |
| Q12 | 2026-12-08 | 1단계 · 절차 5 (질문 6) | 2-3 도넛 차트 문장 | TI-INF-03-02 #2-3 (TI-INF-03-02-R04) | | 지움 (2026-12-08) |
| Q13 | 2026-12-08 | 1단계 · 절차 5 (질문 6) | 2-3 오타 「딴,」 | TI-INF-03-02 #2-3 (TI-INF-03-02-R05) | | 안대로 넣음 (2026-12-08) |
| Q14 | 2026-12-08 | 1단계 · 절차 5 (질문 6) | Not tested 표기 | TI-INF-03-02 #2-1 (TI-INF-03-02-R06) | | 안대로 넣음 (2026-12-08) |
| Q15 | 2026-12-08 | 1단계 · 절차 5 (질문 6) | Events by Type 설명의 상태 · 등급 | TI-INF-03-02 #3-1 (TI-INF-03-02-R09) | | 안대로 넣음 (2026-12-08) |
| Q16 | 2026-12-08 | 1단계 · 절차 5 (질문 6) | SW 버전 4종 설명 | TI-INF-03-02 #1-2 (TI-INF-03-02-R10) | | 안대로 넣음 (2026-12-08) |
| Q17 | 2026-12-08 | 1단계 · 절차 5 (질문 6) | Samples Total · STAT 세는 법 | TI-INF-03-02 #2-1 (TI-INF-03-02-R11, PD-0003) | | 직접 적음 — 안이 잘못됨. Trolley로 넣으면 그 Trolley의 Sample만 Batch에 들어가고 STAT은 그중 STAT 값인 Sample 수. STAT Storage로 넣으면 따로 Batch가 생김. STAT Sample은 LIS에서 STAT 값으로 받은 Sample이고, STAT Storage(응급 검사용 Storage 이름)에는 일반 Sample · STAT Sample 모두 넣을 수 있음 (정책서 참고) (2026-12-08) |
| Q18 | 2026-12-08 | 1단계 · 절차 5 (질문 6) | Module / Unit Run-time 표기 | TI-INF-03-02 #4-3 (TI-INF-03-02-R12) | | 바꾸지 않음 (2026-12-08) |
| Q19 | 2026-12-08 | 1단계 · 절차 5 (질문 7) | 요건 목록과 흐름대로 진행하고 2단계로 넘어갈지 | 요건 1 | | 이대로 진행 (2026-12-08) |
| Q20 | 2026-12-08 | 2단계 · 절차 6 (질문 1) | STAT Sample 정의 바꿈 (DS-0047) | TI-INF-03-02 #2-1, POL-SMP-008 · POL-LOD-003 | | 이대로 결정 (2026-12-08) |
| Q21 | 2026-12-08 | 2단계 · 절차 6 (질문 1) | Current Run Run-time h · m 예외 (DS-0048) | TI-INF-03-02 #4-3, POL-EQP-005 규칙 4 | | 직접 적음 — 예외 두지 않음. 정책대로 Run-time은 h만, 분은 버림 (2026-12-08) |
| Q22 | 2026-12-08 | 2단계 · 절차 6 (질문 1) | 정책서 메뉴 이름 · cids 맞춤 (DS-0049) | POL-COM-006 규칙 2 · POL-SMP-004 규칙 4 · 권한 표 · POL-EVT-001 | | 이대로 결정 (2026-12-08) |
| Q23 | 2026-12-08 | 2단계 · 절차 6 (마지막) | 3단계로 넘어갈지 | 요건 1 | | 넘어감 (2026-12-08) |
| Q24 | 2026-12-08 | 3단계 · 예외 | Run Report (TI-INF-03-01) #1-1 검색 칸 Placeholder 「Report ID, Batch ID, Run By」 대소문자: 공통 글자 규칙(Placeholder는 문장 첫 글자만 대문자)대로 고칠지, 컬럼 이름을 나열한 글이라 그대로 둘지 | TI-INF-03-01 #1-1 | 기존 그대로 「Report ID, Batch ID, Run By」 | 지금 그대로 (2026-12-09) |
| Q25 | 2026-12-09 | 4단계 · 절차 3 (언제) | 사용자 확인 목록과 질의가 모두 풀림, 최종으로 UX 확정을 할지 | 요건 1 | | 확정 (2026-12-09) |
| Q26 | 2026-12-09 | 4단계 · 절차 3 순서 3 | UI 작업 줄 (추천 대상: 화면 표기 글자 바뀜 C3 · C4 · C5 · C7 · C8 · C23 · C30 · C31). 케이스 3이라 Ver은 묻지 않음 | 요건 1 | | 대상 아님 (2026-12-09) |
| Q27 | 2026-12-09 | 4단계 · 절차 4 (비슷한 글자) | 표 머리 「No」와 언어셋 「No.」(LID-STN-146)를 같은 글자로 볼지 | TI-INF-03-02 #2-3 | | DB 글자로 — 화면 표 머리를 「No.」로 고침 → C32 (2026-12-09) |
| Q28 | 2026-12-09 | 4단계 · 절차 4 (비슷한 글자) | 표 머리 「Instrument Events ( Error / Warning )」와 언어셋 「Instrument Events」(LID-INF-046)를 같은 글자로 볼지 | TI-INF-03-02 #4-3 | | 화면 글자로 (2026-12-09) |
| Q29 | 2026-12-09 | 4단계 · 예외 | Figma 표 머리 「No」 → 「No.」를 요청자가 직접 고칠지, 플러그인을 다시 켜 고칠지 (Pretendard 글꼴 · 플러그인 연결 오류로 Claude가 못 고침) | TI-INF-03-02 #2-3 (I5375:2066;114:7346) | Figma 표 머리 「No」 그대로 (화면 MD · 업데이트 메모는 No.) | 플러그인 다시 켬 (2026-12-09) — 플러그인 글 수정 J344로 「No.」 고침 (Pretendard Regular) |
| Q30 | 2026-12-09 | 5단계 · 절차 1 순서 2 (예외) | DS-0047(STAT Sample 정의) 영향 화면 가운데 다른 작업에서 UX 확정까지 마친 화면 6개(TI-TMG-01 · LI-TMG-01 · TI-TMG-02 · LI-TMG-02 · LI-RUN-01 · LI-QUK)를 어떻게 둘지 | TI-TMG-01 · LI-TMG-01 (20261201-서보경-test-order), TI-TMG-02 · LI-TMG-02 (20261201-서보경-test-status), LI-RUN-01 (20261130-정다예-run), LI-QUK (20261130-정다예-quick-start), DS-0047 | 반영 대기 항목 만들지 않음, DS-0047 `결정`으로 둠 | 반영 대기 항목으로 남김 (2026-12-09, 정다예 채팅 답) |

## 이 작업의 논의 대상

| 논의 대상 | 상태 (논의 중 / 결정) | 내용 한 줄 | 5단계 반영 |
| --- | --- | --- | --- |
| DS-0047 | 종료 | STAT Sample = LIS에서 STAT 값으로 받은 Sample, STAT Storage에는 일반 Sample도 넣음 (POL-SMP-008 · POL-LOD-003) | 정책 POL-SMP-008 · POL-LOD-003 · POL-SMP-004 (2026-12-09), 반영 대기 LI-TSS-DXI-01-R12 · R05 · TI-TMG-01-R10 · LI-TMG-01-R08 · TI-TMG-02-R09 · LI-TMG-02-R06 · LI-RUN-01-R08 · LI-QUK-R16 (Q30) |
| DS-0048 | 종료 | Run Report Detail Current Run Run-time h · m (POL-EQP-005 규칙 4 예외) — 하지 않음, 정책대로 h만 | 반영할 것 없음 (정책서 그대로) |
| DS-0049 | 종료 | 정책서 Run Report 메뉴 이름 · 권한 표 · POL-EVT-001 cids 맞춤 | POL-COM-006 규칙 2 · POL-SMP-004 규칙 4 · 권한 표 Information 줄 · POL-EVT-001 cids (2026-12-09) |

## 이 작업이 남긴 것

- 다른 화면의 반영 대기 항목: LI-TSS-DXI-01-R12 (새로 만듦) · LI-TSS-DXI-01-R05 (근거에 DS-0047 더함) · TI-TMG-01-R10 · LI-TMG-01-R08 · TI-TMG-02-R09 · LI-TMG-02-R06 · LI-RUN-01-R08 · LI-QUK-R16 (모두 DS-0047, 대기)
- 고친 카탈로그 줄: 없음
