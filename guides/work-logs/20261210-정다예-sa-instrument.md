---
status: 진행 중            # 진행 중 | 끝남 | 멈춤
requester: 정다예
menu: Statistical Analysis · Instrument (STA-05 · STA-06)
cids: [TI-STA-05-01, TI-STA-05-02, TI-STA-06-01, TI-STA-06-02]
policies: []
cid_system:
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5853-36094 (작업방 UX-AI-TEST · SA_Instrument_tobe 페이지)
test: false
basis_start: 2026-12-10 16:20 · history 21eb1a3d8
basis:
basis_versions:
  rules:
  policy:
  glossary:
  screens:
  common_ux:
started: 2026-12-10
---
# 작업 기록: Statistical Analysis > Instrument 메뉴를 tobe 페이지로 옮겨 다시 그리기

## 단계

| 단계 | 끝낸 날 | 마침 점검 | 남긴 것 |
| --- | --- | --- | --- |
| 1. 시작 · 요건 정의 | 2026-12-10 | 요청자 확인 (2026-12-10) | 겹치는 다른 작업: 없음 |
| 2. 근거 · 분석 | | | |
| 3. 화면 설계 | | | |
| 4. 수정 · 확인 | | | |
| 5. 완료 | | | |

이어서 작업할 곳: 1단계 · 절차 5 요건 목록 확인 질문(Q1 ~ Q17)을 보냄(Workbench R023 보류), 답 받으면 절차 5 "답을 받은 뒤"부터 — 반영 대기 항목마다 답 채우고 `pending/open.md` 상태 고침, 1단계 마침 점검 (다시 읽을 곳: `flow/1-requirements.md` 절차 5 "답을 받은 뒤" · "대상 화면의 반영 대기 항목 틀"의 "답을 받은 뒤" · 마침 점검 / 작업 기록 "대상 화면의 반영 대기 항목" · "요청자 확인")

## 요청

- 요청 글: 「SA_Instrument_tobe 작업 진행해줘」 (Statistical Analysis ㄴ Instrument 메뉴 옮기기)
- 출처: Workbench 요청 R023 (HVT8-R023, 정다예, 2026-12-10)
- 공유 파일: 이전 페이지 [SA_Instrument_asis](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-438640) (작업방 UX-AI-TEST)

## 요건 목록

### 요건 1. Instrument 메뉴(TI-STA-05-01 · TI-STA-05-02 · TI-STA-06-01 · TI-STA-06-02)를 SA_Instrument_asis에서 SA_Instrument_tobe로 옮겨 다시 그림
- 요청 상태: 최초
- 경로 분기 기준 (근거) · 읽는 강도: 8 옮겨 다시 그림 (케이스 3, 바꾸는 요건 없이 asis 화면을 tobe에 다시 그림) · 케이스 3 (다시 그리기)
- 지나가는 단계: 1 → 2 → 3 → 4 → 5
- UI 작업: 대상 아님 (케이스 3 기본값, 다시 그리며 바뀐 곳이 생기면 4단계 UX 확정 때 다시 정함)

| 대상 화면 | 케이스 | 작업 대상 | 근거 |
| --- | --- | --- | --- |
| Instrument Run-time - Chart (TI-STA-05-01) | 3 | O | IA Statistical Analysis > Instrument 아래 화면 (`ia/ia-screens.csv`) |
| Instrument Run-time - Table (TI-STA-05-02) | 3 | O | IA Statistical Analysis > Instrument 아래 화면 (`ia/ia-screens.csv`) |
| Instrument Error Rate - Chart (TI-STA-06-01) | 3 | O | IA Statistical Analysis > Instrument 아래 화면 (`ia/ia-screens.csv`) |
| Instrument Error Rate - Table (TI-STA-06-02) | 3 | O | IA Statistical Analysis > Instrument 아래 화면 (`ia/ia-screens.csv`) |

- 짝 화면: 네 화면 모두 IA에 짝 CID 없음 (T-IOS 단독)
- 케이스 3 근거: 네 화면 모두 `screens/tobe/`에 화면 MD가 없었음 (2026-12-10 빈 틀로 만듦)

작업이 지나가는 단계: 1 → 2 → 3 → 4 → 5

### 찾았지만 대상 아님

다른 화면 없음 (옮겨 다시 그리는 요건이라 바뀌는 글자 · Common UX 요소가 없음. 호출 관계는 네 화면이 서로 부르는 것뿐이고 모두 대상 화면. 다른 화면 MD에 네 CID가 나오는 곳은 asis Test Forecasting (TI-STA-05) 화면 MD뿐인데, CID 앞부분이 같은 것을 적은 것이라 호출 관계가 아님 — 작업 기록 20261209-정다예-test-forecasting "찾았지만 대상 아님"과 같음)

### 영향 화면

1단계: 같은 글자 · Common UX 번호 · 호출 관계로 찾았으나 다른 메뉴에서 맞춰 고칠 화면이 없음

| 화면 (CID) | 작성자 | 영향 (화면 변경 / 디스크립션 변경 / 확인 필요) | 무엇 때문 (요건 번호 · 정책) | 찾은 곳 (1단계 글자 · Common UX 번호 · 호출 관계 / 2단계 정책) | 처리 (반영 대기 항목 ID) |
| --- | --- | --- | --- | --- | --- |

## 읽은 화면

| 화면 (CID) | 읽은 것 (화면 MD / 기획 프레임 / 케이스 프레임 / 호출 화면) | Figma 링크 |
| --- | --- | --- |
| Instrument Run-time - Chart (TI-STA-05-01) | 화면 MD (asis, 케이스 Case 1 · 2 · 3 · 3 · 4와 Module Type별 같은 CID 프레임 3개 포함, 참조 섹션 없음 — 「통계 지표 관련 정책」 섹션은 이름 · 링크만) | [3543:440042](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-440042) · Case [3543:438672](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-438672) · 같은 CID [3543:439821](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-439821) · [3543:440692](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-440692) · [3543:440914](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-440914) |
| Instrument Run-time - Table (TI-STA-05-02) | 화면 MD (asis, 이 화면만의 케이스 없음 — TI-STA-05-01/Case Case 2를 가리킴, Module Type별 같은 CID 프레임 3개 포함) | [3543:441350](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-441350) · 같은 CID [3543:441149](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-441149) · [3543:441519](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-441519) · [3543:441720](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-441720) |
| Instrument Error Rate - Chart (TI-STA-06-01) | 화면 MD (asis, 케이스 Case 1 · 2 포함, #5는 TI-STA-05-01/Case Case 2 · 3 · 4를 가리킴) | [3543:440233](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-440233) · Case [3543:439482](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-439482) |
| Instrument Error Rate - Table (TI-STA-06-02) | 화면 MD (asis, 이 화면만의 케이스 없음 — TI-STA-06-01/Case Case 2를 가리킴) | [3543:440479](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-440479) |
| Test Forecasting (TI-STA-05) | 디스크립션이 가리키는 화면 (네 화면 #0 「참고 : TI-STA-05_Skeleton」): Skeleton 정의 없음 (작업 기록 20261210-정다예-sa-inventory 읽은 화면과 같음) | |

- Module · Unit 이름: 화면에 나오는 Module(Sample Storage · Consumable Storage · Sample Pre-treatment · High-throughput Extraction · Flexible Extraction · PCR Setup · Plate Sealing · Universal PCR)과 Unit(Sample Aliquoting (Upper) · (Lower) · Sample Processing (Upper) · (Lower) · M9600 · STARlet · Sealer (1) · (2) · CFX96)은 모두 `glossary/modules.csv` · `module-units.csv`에 있음. Unit 구성(Device를 가진 Module Type 6개, Sample Pre-treatment의 Upper · Lower 0..1, CFX96 0..N)도 같음. 다른 곳은 이름과 번호 붙여 씀(반영 대기 R05 등)과 오타 `PCR Setupe(3)`(아래 뒤 단계용 확인 항목 6)뿐
- To-Be 화면 MD 4개(`screens/tobe/statistical-analysis/TI-STA-05-01.md` · `TI-STA-05-02.md` · `TI-STA-06-01.md` · `TI-STA-06-02.md`)를 `templates/screen.md` 빈 틀로 만듦 (2026-12-10)

## 뒤 단계용 확인 항목(claude)

| # | 무엇 (절차 4번 순서 3 "뒤 단계로 넘김"의 1 ~ 5) | 관련된 곳 (CID · 디스크립션 번호) | 넘기는 곳 (2단계 / 3단계) | 이어진 번호 (Q · C · 논의 대상 ID / 근거로 풀림) |
| --- | --- | --- | --- | --- |
| 1 | 1. 기능 정의가 안 된 요소: 차트 Tooltip(Case 1)에 보이는 값(날짜 · Total · Module별 값)이 디스크립션 3-3에는 「해당 시점의 상세 데이터」로만 적혀 있어 Tooltip 내용 정의가 없음 | TI-STA-05-01 #3-3 · Case 1, TI-STA-06-01 #3-3 · Case 1 | 3단계 | |
| 2 | 1. 기능 정의가 안 된 요소: Error Rate Chart Tooltip(Case 1)에 `Total : 13%`가 있는데 차트 · 누적 Error Rate 영역(#3-4)에는 Total이 없고 Total 계산 정의도 없음 (Table Total 행은 반영 대기 TI-STA-06-02-R03) | TI-STA-06-01 #3-4 · Case 1 | 3단계 | |
| 3 | 1. 기능 정의가 안 된 요소: 조회 기간에 데이터가 하나도 없을 때 차트 · 합계 영역에 무엇을 보여 주는지 없음 (Table은 #2-2 「데이터가 0인 경우에도 0」 · #2-3 「데이터가 없을 경우 '-'」) | TI-STA-05-01 #3 · #3-4, TI-STA-06-01 #3 · #3-4, TI-STA-05-02 #1, TI-STA-06-02 #1 | 3단계 | |
| 4 | 1. 기능 정의가 안 된 요소: 네 화면 #0 「참고 : TI-STA-05_Skeleton」이 가리키는 Skeleton 정의가 없음 (TI-STA-05는 Test Forecasting) | TI-STA-05-01 · 05-02 · 06-01 · 06-02 #0 | 3단계 | |
| 5 | 5. 대상 화면에서 찾은 고칠 점: Run-time Chart #1 Tab에 Error Rate Trend 노출 조건(User Type이 Service일 때만)이 없음. Error Rate Chart #1에만 있음 | TI-STA-05-01 #1 · TI-STA-06-01 #1 | 3단계 | |
| 6 | 5. 대상 화면에서 찾은 고칠 점: `PCR Setupe(3)` → `PCR Setup (3)` (오타) | TI-STA-05-01 Case 3 (Module 단위) | 3단계 | |
| 7 | 5. 대상 화면에서 찾은 고칠 점: TI-STA-05-01/Case에 `Case 3.`이 두 번 있음. 디스크립션 5는 셋째 · 넷째 블록을 「Case 3 · Case 4」로 가리킴 (반영 대기 TI-STA-05-01-R06 「번호 정리」는 케이스 3 규칙 「Case 번호 그대로」와 부딪혀 제외. 겹친 Case 번호를 어떻게 둘지는 3단계에서 정함) | TI-STA-05-01 Case 3 · #5 | 3단계 | |
| 8 | 5. 대상 화면에서 찾은 고칠 점: Error Rate Chart #2 Segmented Control Default 「첫번째 탭」 (반영 대기 TI-STA-05-01-R07은 Run-time Chart만) | TI-STA-06-01 #2 | 3단계 | |
| 9 | 5. 대상 화면에서 찾은 고칠 점: Error Rate Table에 Tab · Chart/Table 선택 · Date Range · Legend · [Export] 설명이 없음 (반영 대기 TI-STA-05-02-R02는 Run-time Table만) | TI-STA-06-02 (번호 없음) | 3단계 | |
| 10 | 5. 대상 화면에서 찾은 고칠 점: Run-time Table 「하위 Unit(Device)이 1대 설치가 가능한 Module인 경우」 프레임의 합계 표 머리가 `Consumable Storage (1) ~ (4)` 그대로인데 표 행은 `High-throughput Extraction(1) ~ (4) / M9600` | TI-STA-05-02 (같은 CID 프레임 3543:441519) · #1 | 3단계 | |
| 11 | 5. 대상 화면에서 찾은 고칠 점: Run-time Table 「하위 Unit(Device)이 2대 이상 설치가 가능한 Module인 경우」 프레임의 합계 표 머리(`Sample Pre-treatment (1)` · `Sample Aliquoting (Upper)` · `Sample Processing (Lower)` · `Sample Pre-treatment (2)` …)가 표 행(Module / Unit 4줄)과 맞지 않고, Total 280이 열 값의 합과 다름 | TI-STA-05-02 (같은 CID 프레임 3543:441720) · #1 · #2-3 | 3단계 | |
| 12 | 5. 대상 화면에서 찾은 고칠 점: 기본 화면 예시의 조회 기간이 `2026-01-01 ~ 2026-01-07`(7일)인데 #4 Default는 「Daily, 전일 기준 최근 14일」 | TI-STA-05-01 #4 · TI-STA-05-02 | 3단계 | |

## 대상 화면의 반영 대기 항목

| 묶음 (근거) | 화면 (CID) | 항목 ID | 변경 전 | 변경 후 | 반영 / 이번엔 안 함 / 제외 (바꾸지 않음) |
| --- | --- | --- | --- | --- | --- |
| 1 IA 기준 자료 (`ia/change-requests.md` 1 · 2, `ia/ia-screens.csv`) | Instrument Run-time - Chart (TI-STA-05-01) | TI-STA-05-01-R01 | IA에서 TI-STA-05는 Test Forecasting인데 Run-time이 TI-STA-05-01·05-02로 그 아래 번호를 씀. 디스크립션 "TI-STA-05_Skeleton"도 같은 번호 | Test Forecasting이 TI-STA-09로 바뀌므로 Run-time CID(TI-STA-05-01·05-02)는 그대로 둠 — Test Forecasting CID는 2026-12-09 「이번엔 안 함」(TI-STA-05-R04 대기)이라 네 화면 ID 그대로 → Q1 | 반영 (2026-12-10 요청자 답 Q1) |
| 1 IA 기준 자료 | Instrument Run-time - Chart (TI-STA-05-01) | TI-STA-05-01-R02 | Figma 경로 "Statistical Analysis > Instrument", IA 경로 "Statistical Analysis > Test Analytics > Instrument Run-time - Chart" | 메뉴 구조는 Statistical Analysis > Test Analytics / Instrument / Inventory / Event (Figma 기준) — 지금 `ia/ia-screens.csv`는 Instrument 아래로 고쳐져 있음 → Q1 | 반영 (2026-12-10 요청자 답 Q1) |
| 1 IA 기준 자료 | Instrument Run-time - Table (TI-STA-05-02) · Instrument Error Rate - Chart (TI-STA-06-01) · Instrument Error Rate - Table (TI-STA-06-02) | TI-STA-05-02-R01 · TI-STA-06-01-R07 · TI-STA-06-02-R06 | TI-STA-05(Test Forecasting)와 CID 계층이 겹침, Figma 경로와 IA 경로가 다름 | TI-STA-05-01 R01 · R02와 같음 → Q1 | 반영 (2026-12-10 요청자 답 Q1) |
| 2 정책 (POL-EQP-005 규칙 1 · 4, POL-STA-006 규칙 1) | Instrument Run-time - Chart (TI-STA-05-01) · Instrument Run-time - Table (TI-STA-05-02) | TI-STA-05-01-R03 · TI-STA-05-02-R03 | Chart 산출식 "상태가 Running 중인 시간의 총합"만 있음(표시 단위 · 집계 대상 없음), Table 셀 값의 표시 단위 없음 | #0 산출식에 「Module 또는 Device 상태가 Running인 시간의 누적 합계. 시간(h) 단위로 표시하고 분은 버림 (예: 11시간 55분 → 11h)」 → Q2 | 반영 (2026-12-10 요청자 답 Q2) |
| 2 정책 (POL-EQP-010 규칙 5, POL-STA-006 규칙 3, `policy/permission-matrix.csv`) | Instrument Error Rate - Chart (TI-STA-06-01) | TI-STA-06-01-R01 · TI-STA-06-01-R02 | #1 "Error Rate Trend는 Account Type이 Sevice일 경우만 노출" | #1 노출 조건 「Error Rate Trend는 User Type이 Service일 때만 노출 (Admin · User에게는 보이지 않음)」 (권한표에는 Error Rate Trend 행이 이미 있음) → Q3 | 반영 (2026-12-10 요청자 답 Q3) |
| 2 정책 (POL-EQP-010 정의 · 규칙 1, POL-STA-006 규칙 6) | Instrument Error Rate - Chart (TI-STA-06-01) · Instrument Error Rate - Table (TI-STA-06-02) | TI-STA-06-01-R03 · TI-STA-06-02-R04 | #0 산출식 "(에러 횟수 / 전체 구동 횟수) * 100", 구동 횟수 "DWP가 장비에 입고되는 기준 +1씩", 에러 횟수 "씨젠 측에서 에러코드 정의 후 공유될 예정" (TI-STA-06-02-R04는 R01 권한과 R03 산출 기준이 같음) | #0 산출식 「Error Rate = (가동 실패 횟수 ÷ 총 가동 횟수) × 100. 총 가동 횟수는 Module마다 가동이 시작된 시점에 셈 (Sample Storage · Consumable Storage: Trolley가 들어옴, Sample Pre-treatment: Sample Rack이 로딩됨, Dx 쪽 Module · Device: Plate가 들어옴). 가동 실패 횟수는 가동이 시작된 뒤 오류로 중단된 횟수 (Consumable 부족 · Waste Bin Full로 중단된 것은 빼고)」, 「DWP 입고 +1」 · 「씨젠 정의 예정」 줄은 지움 → Q4 | 반영 (2026-12-10 요청자 답 Q4) |
| 2 정책 (POL-STA-006 규칙 9) | Instrument Error Rate - Table (TI-STA-06-02) | TI-STA-06-02-R03 | #2-3 Total 행 "선택된 모든 항목별 누적 에러율 고정 표출" (비율을 합할 수 없음, 계산 정의 없음) | #2-3 「Total 행은 행의 비율을 더하지 않고, 선택한 조회 기간에 선택한 Module 전체의 가동 실패 횟수 합 ÷ 총 가동 횟수 합 × 100으로 계산」, 화면 예시 Total 값도 이 방식으로 → Q5 | 반영 (2026-12-10 요청자 답 Q5) |
| 3 기준데이터 · 용어 (`glossary/terms.csv`, `glossary/glossary.md` "문서 언어") | Instrument Run-time - Chart (TI-STA-05-01) · Instrument Error Rate - Chart (TI-STA-06-01) | TI-STA-05-01-R04 · TI-STA-06-01-R09 | "장비 별", "장비 항목", "에러율" | Run-time #0 「조회한 기간 동안 Module · Unit별 가동 시간 정보를 보여 줌」, Error Rate #0 「조회한 기간 동안 Module · Unit별 누적 Error Rate 정보를 보여 줌」, 「장비 항목」 → 「Module · Unit 항목」, 「에러율」 → 「Error Rate」 → Q6 | 반영 (2026-12-10 요청자 답 Q6) |
| 3 기준데이터 · 용어 (`glossary/terms.csv` Module) | 네 화면 | TI-STA-05-01-R05 · TI-STA-05-02-R04 · TI-STA-06-01-R08 · TI-STA-06-02-R05 | "Consumable Storage(1)", "Sample Pre-treatment(1)" 등 이름과 번호 붙여 씀, Error Rate 차트 범례 "Consumable / Storage(1)" (줄바꿈) | `Consumable Storage (1)` (이름과 번호 사이 띄움, 범례도 한 줄) → Q7 | 반영 (2026-12-10 요청자 답 Q7) |
| 3 기준데이터 · 용어 (`glossary/terms.csv` Tab) | Instrument Run-time - Chart (TI-STA-05-01) | TI-STA-05-01-R07 | #2 Segmented Control Default "첫번째 탭" | #2 「최초 화면 진입 시 첫 번째 항목(Chart)을 기본 선택」 → Q8 | 반영 (2026-12-10 요청자 답 Q8) |
| 4 정책 · 논의 결정 (POL-COM-006) | 네 화면 | TI-STA-05-01-R09 · TI-STA-05-02-R05 · TI-STA-06-01-R10 · TI-STA-06-02-R07 | [Export] 파일 형식 (Chart #6에는 「포맷 : .csv」 있음, Table에는 [Export] 설명 없음) | [Export] 설명에 「내보내는 파일 형식은 .csv」 → Q9 | 반영 (2026-12-10 요청자 답 Q9) |
| 4 정책 · 논의 결정 (POL-COM-006, DS-0019) | 네 화면 | TI-STA-05-01-R10 · TI-STA-05-02-R06 · TI-STA-06-01-R11 · TI-STA-06-02-R08 | [Export] 「클릭 시 OS 파일 탐색기가 호출되어 사용자가 저장 경로 및 파일명을 지정하여 다운로드」 | 「[Export]를 누르면 웹 브라우저 다운로드로 바로 내려받음 (저장 경로를 고르지 않음, 저장 위치는 브라우저 설정을 따름)」 → Q10 | 반영 (2026-12-10 요청자 답 Q10) |
| 5 점검 발견 (디스크립션 · 케이스) | Instrument Run-time - Table (TI-STA-05-02) | TI-STA-05-02-R02 | Table 화면에 Tab, Date Range, Legend, Export 설명 없음 | Table 화면에 Tab · Chart/Table 선택 · Date Range · Legend · [Export] 설명을 넣고 「TI-STA-05-01 #1 · #2 · #4 · #5 · #6과 같음」 → Q11 | 반영 (2026-12-10 요청자 답 Q11) |
| 5 점검 발견 | Instrument Error Rate - Chart (TI-STA-06-01) · Instrument Error Rate - Table (TI-STA-06-02) | TI-STA-06-01-R04 · TI-STA-06-02-R02 | Chart #3 "가동 시간 단위 정보 : (Unit : %)", Table #2 "가동율 단위 정보 (Unit : %)" | 「Error Rate 단위 정보 : (Unit : %)」 → Q12 | 반영 (2026-12-10 요청자 답 Q12) |
| 5 점검 발견 | Instrument Error Rate - Table (TI-STA-06-02) | TI-STA-06-02-R01 | #1 "개별 장비 항목별 조회 기간 내 누적 가동 시간 각각 표출" (TI-STA-05-02에서 복사된 것으로 보임) | #1 「Module · Unit 항목별 조회 기간 내 누적 Error Rate 각각 표출」 → Q13 | 반영 (2026-12-10 요청자 답 Q13) |
| 5 점검 발견 | Instrument Error Rate - Chart (TI-STA-06-01) | TI-STA-06-01-R05 | #3-3 참고 "TI-STA-06-02/Case 1" (없는 프레임) | #3-3 「참고 : TI-STA-06-01/Case 1」 → Q14 | 반영 (2026-12-10 요청자 답 Q14) |
| 5 점검 발견 | Instrument Error Rate - Chart (TI-STA-06-01) | TI-STA-06-01-R06 | 케이스 프레임 이름은 TI-STA-06-01/Case, 패널 CID는 "TI-STA-05-01/Case" | 케이스 패널 CID 「TI-STA-06-01/Case」 → Q15 | 반영 (2026-12-10 요청자 답 Q15) |
| 6 Claude가 안을 만든 항목 (`대기 (확인 필요)`) | Instrument Run-time - Chart (TI-STA-05-01) (네 화면 함께) | TI-STA-05-01-R08 | Figma 화면 이름 "Statistical Analysis", IA 이름 "Instrument Run-time - Chart" (IA는 Lv.3 Instrument Run-time · Instrument Error Rate, 화면 탭 이름은 Run-time Trend · Error Rate Trend) | 안 1: 화면 이름을 탭 이름에 맞춰 Run-time Trend - Chart / Table · Error Rate Trend - Chart / Table, IA Lv.3도 Run-time Trend · Error Rate Trend로 (Inventory · Event와 같은 모양) / 안 2: IA 이름 Instrument Run-time - Chart / Table · Instrument Error Rate - Chart / Table 그대로 → Q16 | 반영 (2026-12-10 요청자 답 Q16 안 1 탭 이름으로) |

- 케이스 규칙과 부딪혀 후보에서 뺀 항목: TI-STA-05-01-R06 (TI-STA-05-01/Case에 Case 3이 두 번 → 「번호 정리」) — `제외 (2026-12-10, 케이스 3 규칙과 부딪힘: Case 번호 그대로 옮김)`으로 `pending/closed.md`에 옮김. 겹친 Case 3은 위 뒤 단계용 확인 항목 7로 3단계에 넘김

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
| Q1 | 2026-12-10 | 1단계 · 절차 5 (질문 6) | 네 화면 ID 그대로 · 경로 Statistical Analysis > Instrument | TI-STA-05-01-R01 · R02, TI-STA-05-02-R01, TI-STA-06-01-R07, TI-STA-06-02-R06 | | 안대로 넣음 (정다예, 2026-12-10) |
| Q2 | 2026-12-10 | 1단계 · 절차 5 (질문 6) | Run-time 산출식 · 표시 단위(h, 분 버림) | TI-STA-05-01-R03 · TI-STA-05-02-R03 | | 안대로 넣음 (정다예, 2026-12-10) |
| Q3 | 2026-12-10 | 1단계 · 절차 5 (질문 6) | Error Rate Trend Tab 노출 조건 문장 (User Type이 Service일 때만) | TI-STA-06-01-R01 · R02 | | 안대로 넣음 (정다예, 2026-12-10) |
| Q4 | 2026-12-10 | 1단계 · 절차 5 (질문 6) | Error Rate 산출식 · 횟수 기준 | TI-STA-06-01-R03 · TI-STA-06-02-R04 | | 안대로 넣음 (정다예, 2026-12-10) |
| Q5 | 2026-12-10 | 1단계 · 절차 5 (질문 6) | Error Rate Table Total 행 계산 | TI-STA-06-02-R03 | | 안대로 넣음 (정다예, 2026-12-10) |
| Q6 | 2026-12-10 | 1단계 · 절차 5 (질문 6) | 「장비 별」 · 「에러율」 → Module · Unit별 · Error Rate | TI-STA-05-01-R04 · TI-STA-06-01-R09 | | 안대로 넣음 (정다예, 2026-12-10) |
| Q7 | 2026-12-10 | 1단계 · 절차 5 (질문 6) | Module 이름과 번호 띄어쓰기 `Consumable Storage (1)` | TI-STA-05-01-R05 · TI-STA-05-02-R04 · TI-STA-06-01-R08 · TI-STA-06-02-R05 | | 안대로 넣음 (정다예, 2026-12-10) |
| Q8 | 2026-12-10 | 1단계 · 절차 5 (질문 6) | Segmented Control Default 「첫 번째 항목(Chart)」 | TI-STA-05-01-R07 | | 안대로 넣음 (정다예, 2026-12-10) |
| Q9 | 2026-12-10 | 1단계 · 절차 5 (질문 6) | [Export] 파일 형식 .csv | TI-STA-05-01-R09 · TI-STA-05-02-R05 · TI-STA-06-01-R10 · TI-STA-06-02-R07 | | 안대로 넣음 (정다예, 2026-12-10) |
| Q10 | 2026-12-10 | 1단계 · 절차 5 (질문 6) | [Export] 브라우저 다운로드 | TI-STA-05-01-R10 · TI-STA-05-02-R06 · TI-STA-06-01-R11 · TI-STA-06-02-R08 | | 안대로 넣음 (정다예, 2026-12-10) |
| Q11 | 2026-12-10 | 1단계 · 절차 5 (질문 6) | Run-time Table에 Tab · Chart/Table · Date Range · Legend · [Export] 설명 | TI-STA-05-02-R02 | | 안대로 넣음 (정다예, 2026-12-10) |
| Q12 | 2026-12-10 | 1단계 · 절차 5 (질문 6) | 「Error Rate 단위 정보」 | TI-STA-06-01-R04 · TI-STA-06-02-R02 | | 안대로 넣음 (정다예, 2026-12-10) |
| Q13 | 2026-12-10 | 1단계 · 절차 5 (질문 6) | Error Rate Table #1 「누적 Error Rate」 | TI-STA-06-02-R01 | | 안대로 넣음 (정다예, 2026-12-10) |
| Q14 | 2026-12-10 | 1단계 · 절차 5 (질문 6) | Error Rate Chart #3-3 참고 케이스 | TI-STA-06-01-R05 | | 안대로 넣음 (정다예, 2026-12-10) |
| Q15 | 2026-12-10 | 1단계 · 절차 5 (질문 6) | Error Rate 케이스 패널 CID | TI-STA-06-01-R06 | | 안대로 넣음 (정다예, 2026-12-10) |
| Q16 | 2026-12-10 | 1단계 · 절차 5 (질문 6) | 화면 이름 (탭 이름 Run-time Trend · Error Rate Trend / IA 이름 Instrument Run-time · Instrument Error Rate) | TI-STA-05-01-R08 | | 안 1 탭 이름으로 (정다예, 2026-12-10) |
| Q17 | 2026-12-10 | 1단계 · 절차 5 (질문 7) | 위 요건 목록과 흐름대로 진행 · 2단계로 넘어갈지 | 요건 1 | | 이대로 진행 (2단계로) (정다예, 2026-12-10) |

## 이 작업의 논의 대상

| 논의 대상 | 상태 (논의 중 / 결정) | 내용 한 줄 | 5단계 반영 |
| --- | --- | --- | --- |

## 이 작업이 남긴 것

- 다른 화면의 반영 대기 항목:
- 고친 카탈로그 줄:
