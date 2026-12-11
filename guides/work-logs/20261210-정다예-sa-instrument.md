---
status: 진행 중            # 진행 중 | 끝남 | 멈춤
requester: 정다예
menu: Statistical Analysis · Instrument (STA-05 · STA-06)
cids: [TI-STA-05-01, TI-STA-05-02, TI-STA-06-01, TI-STA-06-02]
policies: [POL-STA-006]
cid_system:
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5853-36094 (작업방 UX-AI-TEST · SA_Instrument_tobe 페이지)
test: false
basis_start: 2026-12-10 16:20 · history 21eb1a3d8
basis: 2026-12-11 13:02 · history dabcc6807
basis_versions:
  rules: CURECA 작업규칙 @2026-12-11 10:43
  policy: CURECA 정책서 @2026-12-11 10:12
  glossary: 기준데이터 @2026-12-11 11:37
  screens: 화면 정의서 @2026-12-11 11:40
  common_ux: Common UX (common-ux/comm-index.md) @2026-12-09 14:23
started: 2026-12-10
---
# 작업 기록: Statistical Analysis > Instrument 메뉴를 tobe 페이지로 옮겨 다시 그리기

## 단계

| 단계 | 끝낸 날 | 마침 점검 | 남긴 것 |
| --- | --- | --- | --- |
| 1. 시작 · 요건 정의 | 2026-12-10 | 요청자 확인 (2026-12-10) | 겹치는 다른 작업: 없음 |
| 2. 근거 · 분석 | 2026-12-10 | 요청자 확인 (2026-12-10) | |
| 3. 화면 설계 | 2026-12-10 | 기계 검사 통과 (2026-12-10) | 섹션 4 · 기획 프레임 4 · 케이스 프레임 3, 질문 대기 2 · 변경 확인 10 |
| 4. 수정 · 확인 | 2026-12-11 | 통과 (2026-12-11): 미해결 항목 없음, 검토 질의 없음, 기계 검사 3단계 통과 그대로, 케이스 1 복제본 없음 | UX 확정 (2026-12-11) · 내부 검토 반영 (고객 UX 검토 없이 요청자 정다예가 확정, R023 답 요청자 확인 Q21). 기계 검사는 절차 1 뒤 고친 화면이 없어 3단계 결과(통과) 그대로. 재설계 후 변경 내역 메모 4개 (TI-STA-05-01 5992:3239 · 05-02 5992:3241 · 06-01 5992:3243 · 06-02 5992:3245, 회색 #E5E5E5). 기획 진행 표시는 케이스 3이라 바꾸지 않음. 언어셋 정리함 (신규 3줄 · CID 추가 4화면 · 제거 1줄, 새로 넣을 줄 없음). UI 확정 해당 없음 (요건 1 UI 작업 줄 `대상 아님`, 요청자 확인 Q22) |
| 5. 완료 | 2026-12-11 | 통과 (2026-12-11) | 반영 |

이어서 작업할 곳: 5단계 · 끝남 (2026-12-11)

## 요청

- 요청 글: 「SA_Instrument_tobe 작업 진행해줘」 (Statistical Analysis ㄴ Instrument 메뉴 옮기기)
- 출처: Workbench 요청 R023 (HVT8-R023, 정다예, 2026-12-10)
- 공유 파일: 이전 페이지 [SA_Instrument_asis](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-438640) (작업방 UX-AI-TEST)

## 요건 목록

### 요건 1. Instrument 메뉴(TI-STA-05-01 · TI-STA-05-02 · TI-STA-06-01 · TI-STA-06-02)를 SA_Instrument_asis에서 SA_Instrument_tobe로 옮겨 다시 그림
- 요청 상태: 최초
- 경로 분기 기준 (근거) · 읽는 강도: 8 옮겨 다시 그림 (케이스 3, 바꾸는 요건 없이 asis 화면을 tobe에 다시 그림) · 케이스 3 (다시 그리기)
- 지나가는 단계: 1 → 2 → 3 → 4 → 5
- UI 작업: 대상 아님 (케이스 3 기본값, 다시 그리며 바뀐 곳이 생기면 4단계 UX 확정 때 다시 정함) — 확정 `대상 아님` (2026-12-11, 정다예, Claude가 C24 · C26 글자로 `대상 (글자만)`을 제안했으나 요청자가 대상 아님으로 정함, 요청자 확인 Q22)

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
| 1 | 1. 기능 정의가 안 된 요소: 차트 Tooltip(Case 1)에 보이는 값(날짜 · Total · Module별 값)이 디스크립션 3-3에는 「해당 시점의 상세 데이터」로만 적혀 있어 Tooltip 내용 정의가 없음 | TI-STA-05-01 #3-3 · Case 1, TI-STA-06-01 #3-3 · Case 1 | 3단계 | C21 |
| 2 | 1. 기능 정의가 안 된 요소: Error Rate Chart Tooltip(Case 1)에 `Total : 13%`가 있는데 차트 · 누적 Error Rate 영역(#3-4)에는 Total이 없고 Total 계산 정의도 없음 (Table Total 행은 반영 대기 TI-STA-06-02-R03) | TI-STA-06-01 #3-4 · Case 1 | 3단계 | Q1 |
| 3 | 1. 기능 정의가 안 된 요소: 조회 기간에 데이터가 하나도 없을 때 차트 · 합계 영역에 무엇을 보여 주는지 없음 (Table은 #2-2 「데이터가 0인 경우에도 0」 · #2-3 「데이터가 없을 경우 '-'」) | TI-STA-05-01 #3 · #3-4, TI-STA-06-01 #3 · #3-4, TI-STA-05-02 #1, TI-STA-06-02 #1 | 3단계 | Q2 (Table은 근거로 풀림: POL-STA-003 규칙 6) |
| 4 | 1. 기능 정의가 안 된 요소: 네 화면 #0 「참고 : TI-STA-05_Skeleton」이 가리키는 Skeleton 정의가 없음 (TI-STA-05는 Test Forecasting) | TI-STA-05-01 · 05-02 · 06-01 · 06-02 #0 | 3단계 | C1 |
| 5 | 5. 대상 화면에서 찾은 고칠 점: Run-time Chart #1 Tab에 Error Rate Trend 노출 조건(User Type이 Service일 때만)이 없음. Error Rate Chart #1에만 있음 | TI-STA-05-01 #1 · TI-STA-06-01 #1 | 3단계 | C2 |
| 6 | 5. 대상 화면에서 찾은 고칠 점: `PCR Setupe(3)` → `PCR Setup (3)` (오타) | TI-STA-05-01 Case 3 (Module 단위) | 3단계 | C24 |
| 7 | 5. 대상 화면에서 찾은 고칠 점: TI-STA-05-01/Case에 `Case 3.`이 두 번 있음. 디스크립션 5는 셋째 · 넷째 블록을 「Case 3 · Case 4」로 가리킴 (반영 대기 TI-STA-05-01-R06 「번호 정리」는 케이스 3 규칙 「Case 번호 그대로」와 부딪혀 제외. 겹친 Case 번호를 어떻게 둘지는 3단계에서 정함) | TI-STA-05-01 Case 3 · #5 | 3단계 | C25 |
| 8 | 5. 대상 화면에서 찾은 고칠 점: Error Rate Chart #2 Segmented Control Default 「첫번째 탭」 (반영 대기 TI-STA-05-01-R07은 Run-time Chart만) | TI-STA-06-01 #2 | 3단계 | C13 |
| 9 | 5. 대상 화면에서 찾은 고칠 점: Error Rate Table에 Tab · Chart/Table 선택 · Date Range · Legend · [Export] 설명이 없음 (반영 대기 TI-STA-05-02-R02는 Run-time Table만) | TI-STA-06-02 (번호 없음) | 3단계 | C15 |
| 10 | 5. 대상 화면에서 찾은 고칠 점: Run-time Table 「하위 Unit(Device)이 1대 설치가 가능한 Module인 경우」 프레임의 합계 표 머리가 `Consumable Storage (1) ~ (4)` 그대로인데 표 행은 `High-throughput Extraction(1) ~ (4) / M9600` | TI-STA-05-02 (같은 CID 프레임 3543:441519) · #1 | 3단계 | C26 |
| 11 | 5. 대상 화면에서 찾은 고칠 점: Run-time Table 「하위 Unit(Device)이 2대 이상 설치가 가능한 Module인 경우」 프레임의 합계 표 머리(`Sample Pre-treatment (1)` · `Sample Aliquoting (Upper)` · `Sample Processing (Lower)` · `Sample Pre-treatment (2)` …)가 표 행(Module / Unit 4줄)과 맞지 않고, Total 280이 열 값의 합과 다름 | TI-STA-05-02 (같은 CID 프레임 3543:441720) · #1 · #2-3 | 3단계 | C27 |
| 12 | 5. 대상 화면에서 찾은 고칠 점: 기본 화면 예시의 조회 기간이 `2026-01-01 ~ 2026-01-07`(7일)인데 #4 Default는 「Daily, 전일 기준 최근 14일」 | TI-STA-05-01 #4 · TI-STA-05-02 | 3단계 | C3 |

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

**읽은 자료 목록**

| 요건 | 종류 | 자료 (ID · 파일) | 연결 근거 (왜 이 요건과 관련 있나) | 설계에 씀 (O / -) | 쓰는 화면 · 요소 | 설계에 쓸 규칙 (번호 · 문장, `-`면 쓰지 않는 이유) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 정책 | POL-STA-001 | 정책 `cids`에 네 화면이 있음 | O | 네 화면 #0 User Type · Skeleton, Chart #1 Tab · #2 Chart / Table (Table은 Q11 답대로 같은 설명) | 정의 「Instrument: 지표 Run-time Trend, Error Rate Trend / View Chart, Table」 / 규칙 2 「Statistical Analysis는 T-IOS에서만 보이며, Service, Admin, User 모두 볼 수 있음.」 / 규칙 3 「Error Rate Trend Tab은 User Type이 Service일 때만 보여 줌 (POL-EQP-010 규칙 5).」 / 규칙 4 「지표는 하나만 고름. … Instrument·Inventory·Event에 들어오면 첫 번째 Tab이 선택됨.」 / 규칙 5 「View는 Chart와 Table 중 하나를 고름. 처음에는 Chart가 선택됨.」 / 규칙 6 「Instrument, Inventory, Event 화면은 처음 들어와 데이터를 불러오는 동안 Skeleton 화면을 보여 줌.」 |
| 1 | 정책 | POL-STA-002 | 정책 `cids`에 네 화면이 있음 | O | Chart #4 Date Range (Table은 Q11 답 · 뒤 단계용 확인 항목 9대로 같은 설명), 기본 화면 예시 기간 | 정의 「Daily 1일 ~ 90일(3개월), 어제까지, 오늘과 미래 날짜 비활성 / Monthly 1개월 ~ 12개월(1년), 당월까지, 미래 월 비활성, 오늘을 포함한 이후 날짜는 집계하지 않음」 / 규칙 1 「조회 기간 기본값은 Daily, 전일 기준 최근 14일임.」 / 규칙 2 「Daily에서 Monthly로 바꾸면 고른 일자의 연·월을 기준으로 월 단위로 넓혀 이어받음.」 / 규칙 3 「Monthly에서 Daily로 바꾸면 시작월 1일부터 종료월 말일까지로 바꿔 이어받음. 단, 종료월 말일이 어제보다 늦으면(종료월이 당월이면) 종료일은 어제로 함. 곧 종료일은 "종료월 말일"과 "어제" 중 이른 날짜임.」 / 규칙 4 「바꾼 범위가 Daily 최대 조회 한도(90일, 종료일 포함)를 넘으면 종료일을 기준으로 거꾸로 세어 최대 90일만 보여 줌.」 / 규칙 5 「조회 기간을 바꾸면 화면에 바로 반영함.」 |
| 1 | 정책 | POL-STA-003 | 정책 `cids`에 네 화면이 있음 | O | 네 화면 Legend · [Export], Chart #1 · #3 · #3-2 Y축 · #3-3 Tooltip · #3-4 순서, Table #2 · #2-2 · #2-3 | 정의 「Instrument: Legend 구분 Module / Unit, 기본값 Module, Dropdown 첫 항목과 그 아래 모든 항목 선택」 / 규칙 1 「지표(Key Metrics 또는 Tab)를 바꾸면 조회 기간과 Legend 등 Filter Options를 기본값으로 다시 불러옴.」 / 규칙 2 「Legend의 [Select All]을 누르면 모든 항목을 선택하고, 다시 누르면 모두 해제함. 모든 항목이 선택되면 [Select All]도 켜지고, 하나라도 해제하면 꺼짐.」 / 규칙 3 「Legend를 모두 해제하면 "Please select one or more legends." 안내 문구를 보여 주고 차트 범례 영역을 숨김.」 / 규칙 5 「Filter Options를 바꾸면 차트와 표에 바로 반영함.」 / 규칙 6 「Table에서 조회 기간 열이 8개 이상이거나 표 너비가 화면을 넘으면 가로 스크롤을 만듦. Total 행은 맨 아래에 고정함. 실제 값이 0이면 생략하지 않고 0으로, 데이터가 없으면 '-'로 보여 줌.」 / 규칙 7 「[Export]를 누르면 화면에 보이는 데이터를 .csv 파일로 내보냄. 파일에는 Legend 설정값, 필터 조건, 집계 결과 등 화면에 보이는 데이터를 모두 담음. 파일 형식과 저장 방식은 POL-COM-006을 따름(T-IOS는 웹 브라우저 다운로드로 바로 내려받음).」 / 규칙 8 「Chart에서 마우스를 올리면 그 시점의 상세 데이터를 Tooltip으로 보여 줌. Y축 최솟값은 0으로 고정함.」 / 규칙 10 「검사 항목·Module 열과 Legend 항목은 Common UX의 정렬 규칙을 따르고, 정렬 규칙이 없는 항목은 오름차순으로 보여 줌.」 |
| 1 | 정책 | POL-STA-006 | 정책 `cids`에 네 화면이 있음 | O | 네 화면 #0 산출식 · 단위, Chart #3-4 Total, Error Rate Table #2-3 Total | 정의 「Run-time Trend: Module 또는 Unit의 상태가 Running인 시간의 합 (POL-EQP-005), 단위 hour / Error Rate Trend (Cumulative): 선택한 조회 기간 동안 Legend 항목별 누적 Error Rate. Error Rate 산출에 쓰는 횟수는 POL-EQP-010 정의의 Module별 기준으로 셈, 단위 %」 / 규칙 1 「Run-time Trend는 시간(h) 단위로 보여 주고 분은 버림 (POL-EQP-005 규칙 4).」 / 규칙 2 「Run-time Trend와 Error Rate Trend는 Module 또는 Unit별로 보여 주며, Run-time Trend는 선택한 항목의 합계(Total)를 맨 앞에 보여 줌.」 / 규칙 3 「Error Rate Trend는 User Type이 Service일 때만 보여 줌」 (참조 번호는 DS-0062) / 규칙 6 「Error Rate 산출에 쓰는 횟수는 화면의 "DWP 입고마다 +1"이 아니라 Module마다 다른 기준(POL-EQP-010 정의)으로 셈.」 / 규칙 9 「Error Rate Table의 Total 행은 행의 비율을 더하지 않고, 선택한 조회 기간에 선택한 Module 전체의 실패 횟수 합을 전체 횟수 합으로 나눠 계산함」 |
| 1 | 정책 | POL-EQP-005 | 정책 `cids`에 TI-STA-05-01 · 05-02가 있음 | O | Run-time 두 화면 #0 산출식 · 단위, Legend Unit 목록 | 정의 「Run-time: Module 또는 Device Unit의 상태가 Running인 시간의 누적 값 / 집계 대상: Module 전체, Device Unit 중 Sample Processing, Sample Aliquoting, M9600, STARlet, Sealer, CFX96」 / 규칙 1 「Run-time은 장비 모듈 상태 또는 검사 장치 상태가 Running인 시간을 누적해 집계함.」 / 규칙 4 「Run-time은 시간(h) 단위로 표시하고 분은 버림. 예: 11시간 55분 → 11h」 (규칙 2 · 3 · 5는 저장 · 배정 규칙이라 화면에 쓰지 않음) |
| 1 | 정책 | POL-EQP-010 | 정책 `cids`에 TI-STA-06-01 · 06-02가 있음 | O | Error Rate 두 화면 #0 산출식 · User Type, Legend Unit 목록 | 정의 「Error Rate: (가동 실패 횟수 ÷ 총 가동 횟수) × 100 / 집계 대상: Module 전체, Device Unit 중 Sample Processing, Sample Aliquoting, M9600, STARlet, Sealer, CFX96 / 총 가동 횟수: Prep 쪽 Sample Storage, Consumable Storage는 Module에 Trolley가 들어와 가동이 시작된 시점, Sample Pre-treatment는 Sample을 꽂은 Rack이 로딩되어 가동이 시작된 시점, Dx 쪽 모든 Module과 Device Unit은 Plate가 들어와 가동이 시작된 시점 / 가동 실패 횟수: 가동이 시작된 뒤 오류로 가동이 중단된 시점」 / 규칙 1 「Consumable 부족이나 Waste Bin Full로 가동이 중단된 경우는 가동 실패 횟수에 넣지 않음.」 / 규칙 5 「Error Rate는 User Type이 Service일 때만 보여 줌. Admin, User에게는 표시하지 않음.」 (예외 표시 위치 CA-0001은 Instrument Management Popup 이야기라 쓰지 않음) |
| 1 | 정책 | POL-COM-006 | 정책 `cids`에 네 화면이 있음 | O | 네 화면 [Export] | 규칙 1 「내보내는 파일은 모두 .csv 형식임.」 / 규칙 3 「T-IOS는 [Export]를 누르면 웹 브라우저 다운로드로 바로 내려받음(저장 경로를 고르지 않음). 저장 위치는 브라우저 설정을 따름 (DS-0019).」 / 표 「Statistical Analysis TI-STA-01-01 ~ 08-02: 화면의 Legend 설정값, 필터 조건, 집계 결과 (POL-STA-003)」 |
| 1 | 정책 | POL-STA-005 | POL-STA-002가 가리킴 | - | | (Test Forecasting 정책이라 쓰이지 않음) |
| 1 | 정책 | POL-TST-003 · POL-INV-006 · POL-EVT-001 | POL-STA-006이 가리킴 | - | | (Usage & Cost · Event Trend 산출이라 Instrument 통계에 쓰이지 않음) |
| 1 | 정책 | POL-SYS-004 | POL-COM-006이 가리킴 | - | | (Log 내보내기 · L-IOS 파일 위치라 쓰이지 않음) |
| 1 | 장비 | `policy/modules/` 8개 | 화면 Legend Module 값 | - | | (화면은 Module · Unit 이름만 보여 주고 Module 동작 규칙을 쓰지 않음. Run-time · Error Rate 관련 줄은 배정 규칙(POL-EQP-005 규칙 5 · POL-EQP-010 규칙 4)뿐) |
| 1 | 기준 자료 | `policy/permission-matrix.csv` | POL-STA-001 `data`, 0번 User Type 확인 | O | 네 화면 #0 User Type, Chart #1 Tab | Statistical Analysis · All: Service O, Admin O, User O, T-IOS만 (확정) — asis TI-STA-05-01 · 05-02 `user_type` [Service, Admin, User]와 같음 / Statistical Analysis · Error Rate Trend: Service O, Admin X, User X, T-IOS만 (확정) — asis TI-STA-06-01 · 06-02 `user_type` [Service]와 같음 |
| 1 | 기준 자료 | `glossary/modules.csv` · `module-units.csv` | POL-STA-006 · POL-EQP-005 · POL-EQP-010 `data`, 화면 Legend · 합계 · 표 | O | 네 화면 Legend Dropdown · Module / Unit 이름, TI-STA-05-01 Case 3 · Case 4 | Module 8개 UI 표기: Sample Storage · Consumable Storage · Sample Pre-treatment · High-throughput Extraction · Flexible Extraction · PCR Setup · Plate Sealing · Universal PCR / Device Unit UI 표기: Sample Pre-treatment — Sample Processing (Upper) · (Lower) · Sample Aliquoting (Upper) · (Lower) (각 0..1), High-throughput Extraction — M9600, Flexible Extraction — STARlet, PCR Setup — STARlet, Plate Sealing — Sealer (1) · Sealer (2), Universal PCR — CFX96 (#) (0..N) |
| 1 | 기준 자료 | `glossary/status-values.csv` | POL-STA-003 · 006 `data` | - | | (화면에 상태값이 나오지 않음. 산출식의 Running은 POL-EQP-005 규칙 1 문장으로 씀) |
| 1 | 논의 대상 | DS-0019 (종료) · DS-0059 (종료) | 반영 대기 [Export] 저장 방식 (1단계 Q10) | O | 네 화면 [Export] | POL-COM-006 규칙 3 · POL-STA-003 규칙 7로 반영됨 (위 두 줄) |
| 1 | 논의 대상 | DS-0055 (종료) | 반영 대기 TI-STA-05-01-R01 (1단계 Q1) | O | 네 화면 ID | 결정 「화면 ID는 이번 작업에서 바꾸지 않음. POL-STA-001 예외 그대로 (IA 수정 뒤 TI-STA-09)」 — Run-time · Error Rate 화면 ID 그대로 |
| 1 | 논의 대상 | DS-0004 (종료) · DS-0058 (종료) | `cids` · POL-EQP-005 | - | | (Module · Unit 이름 바꿈은 기준데이터에 이미 반영, Run-time(h) 열 없앤 것은 Instrument All Tab 이야기) |
| 1 | 논의 대상 | DS-0062 (논의 중, 이 작업이 만듦) | 2단계 대조 | - | | (정책 참조 번호만 고침, 화면 그대로) |
| 1 | Common UX | COMM-5-k Type 2 Skeleton | 뒤 단계용 확인 항목 4 · POL-STA-001 규칙 6 | O | 네 화면 #0 | 조건 「화면 가운데에 아이콘과 안내 문구 노출」 「안내 문구는 Skeleton이 적용되는 화면 공통 Title: Loading data... Sub: Please wait a moment while we load your content.」 |
| 1 | Common UX | COMM-5-v Type 4 Table Tooltip | 관련 자료 없는 요소 (Tooltip 보이는 항목) | O | Chart #3-3 Tooltip · Case 1 | 조건 「마우스 아웃(Roll-out) 시 즉시 제거」 「항목 앞 아이콘은 필요할 때만 표시」 |

- Alert · Toast: 네 화면 디스크립션에 Alert · Toast 코드가 없음 (카탈로그 대조 해당 없음). 1단계 Alert · Confirm 보완 필요 지점 없음 (조회 · 내보내기만 있는 화면)
- `basis`: 네 화면 모두 To-Be 화면 MD가 없어 basis 뒤 바뀐 정책 대조는 해당 없음
- 정책 `cids`: 화면에 걸리는 정책 7개의 `cids`에 네 화면이 빠짐없이 있음 (POL-EQP-005는 Run-time 두 화면, POL-EQP-010은 Error Rate 두 화면)
- old-pending · old-provisional · old-customer-agenda: 네 화면 · Run-time Trend · Error Rate Trend가 걸린 열린 항목 없음

**관련 자료 없는 영역 · 요소**

| 화면 · 영역 · 요소 | 없는 것 (정책 / 기준데이터) | Common UX Type (COMM 번호 / 없음) | 2단계 처리 (C 번호 · Q 번호 / 3단계 요소 결정으로) |
| --- | --- | --- | --- |
| 두 Chart (TI-STA-05-01 · 06-01) #3-1 X축 날짜 라벨이 겹칠 때 | 정책 · 기준데이터 | 없음 (Common UX에 차트 Type 없음) | 3단계 요소 결정으로 |
| 두 Chart #3-2 Y축 최댓값 (최솟값 0만 POL-STA-003 규칙 8) | 정책 · 기준데이터 | 없음 | 3단계 요소 결정으로 |
| 두 Chart #3-3 Tooltip에 보이는 항목 (POL-STA-003 규칙 8은 「그 시점의 상세 데이터」만) | 정책 | COMM-5-v Type 4 | 3단계 요소 결정으로 (Error Rate Tooltip의 Total은 Q1) |
| 두 Chart #3 · #3-4 데이터가 없을 때 차트 · 합계 영역 | 정책 · 기준데이터 | 없음 | Q2 |
| 두 Table (TI-STA-05-02 · 06-02) #1 합계 표 너비 · 열 나눔 | 정책 · 기준데이터 | 없음 | 3단계 요소 결정으로 |
| 두 Table #2-1 첫 열 머리 (Legend 구분 Module / Unit) | 정책 · 기준데이터 | 없음 | 3단계 요소 결정으로 |

**대조**

| 요건 · 화면 · 요소 | 결과 | 근거 | 다음 |
| --- | --- | --- | --- |
| 요건 1 · 네 화면 #0 User Type | 정책에 있음 | permission-matrix.csv Statistical Analysis All · Error Rate Trend, POL-STA-001 규칙 2 · 3 | 3단계에서 정책 ID로 이음 |
| 요건 1 · 네 화면 #0 Skeleton | 기존 화면이 정책과 다름 (기존: 「참고 : TI-STA-05_Skeleton」, 가리키는 정의 없음) | POL-STA-001 규칙 6, COMM-5-k Type 2 | C1 |
| 요건 1 · 네 화면 #0 산출식 · 단위 | 정책에 있음 (기존 화면과 다른 곳은 반영 대기, 1단계 답 Q2 · Q4) | POL-STA-006 정의 · 규칙 1 · 6, POL-EQP-005 정의 · 규칙 1 · 4, POL-EQP-010 정의 · 규칙 1 | 3단계에서 반영 대기 값대로 |
| 요건 1 · Chart #1 Tab 기본값 · 지표를 바꾸면 기본값으로 | 정책에 있음 | POL-STA-001 규칙 4, POL-STA-003 규칙 1 | 3단계에서 정책 ID로 이음 |
| 요건 1 · Error Rate Chart #1 Error Rate Trend 노출 조건 | 정책에 있음 (문장은 반영 대기, 1단계 답 Q3) | POL-STA-001 규칙 3, POL-EQP-010 규칙 5 | 3단계에서 반영 대기 값대로 |
| 요건 1 · Run-time Chart #1 Error Rate Trend 노출 조건 | 기존 화면이 정책과 다름 (기존: 노출 조건 없음, Run-time 화면은 Service · Admin · User가 봄) | POL-STA-001 규칙 3 | C2 |
| 요건 1 · 네 화면 User Type에 따라 Tab 줄이 달라짐 (Admin · User는 Run-time Trend Tab만) | 정책에 있음 · 화면이 갈리는 곳 | POL-STA-001 규칙 3 | 요청자 확인 Q19 (2단계 질문 4) |
| 요건 1 · Chart #2 Chart / Table 기본값 | 정책에 있음 (문장은 반영 대기, 1단계 답 Q8) | POL-STA-001 규칙 5 | 3단계에서 정책 ID로 이음 |
| 요건 1 · Chart #3 · Table #2 Filter를 바꾸면 바로 반영 | 정책에 있음 | POL-STA-003 규칙 5 | 3단계에서 정책 ID로 이음 |
| 요건 1 · Chart #3-2 Y축 최솟값 0, #3-3 Tooltip | 정책에 있음 | POL-STA-003 규칙 8 | 3단계에서 정책 ID로 이음 |
| 요건 1 · Run-time Chart #3-4 Total 맨 앞 | 정책에 있음 | POL-STA-006 규칙 2 | 3단계에서 정책 ID로 이음 |
| 요건 1 · Error Rate Chart Tooltip Total (Case 1 「Total : 13%」) | 정책에 없음 (POL-STA-006 규칙 2는 Run-time만 Total, 규칙 9는 Table Total 행 계산) | POL-STA-006 규칙 2 · 9 | Q1 |
| 요건 1 · 합계 · 표 · Legend 항목 순서 | 기존 화면이 정책과 다름 (기존: 마스터 코드 순서) | POL-STA-003 규칙 10 | C5 |
| 요건 1 · Chart #4 Date Range 기간 · Daily → Monthly · 바로 반영 | 정책에 있음 | POL-STA-002 정의 · 규칙 2 · 5 | 3단계에서 정책 ID로 이음 |
| 요건 1 · Chart #4 Date Range Monthly → Daily 바꿀 때 종료일 · 90일 | 기존 화면이 정책과 다름 (기존: 종료월 말일까지, 넘으면 종료월 말일 기준 역산) | POL-STA-002 규칙 3 · 4 | C4 |
| 요건 1 · 네 화면 기본 화면 예시 조회 기간 | 기존 화면이 정책과 다름 (기존: Run-time 2026-01-01 ~ 01-07 (7일), Error Rate Monthly 2026-01 ~ 2026-07) | POL-STA-002 규칙 1 (기본값 Daily, 전일 기준 최근 14일) | C3 |
| 요건 1 · Chart #5 Legend 기본값 · [Select All] | 정책에 있음 | POL-STA-003 정의 · 규칙 2 | 3단계에서 정책 ID로 이음 |
| 요건 1 · Chart #5 Legend 모두 해제할 때 | 기존 화면이 정책과 다름 (기존: 안내 문구만, 차트 범례 영역 숨김 없음) | POL-STA-003 규칙 3 | C6 |
| 요건 1 · Legend Dropdown Module · Unit 목록, Case 3 · Case 4 이름 | 기준데이터에 있음 (이름 · 번호 띄어쓰기는 반영 대기, 1단계 답 Q7. 오타 `PCR Setupe(3)`은 뒤 단계용 확인 항목 6) | `glossary/modules.csv` · `module-units.csv` | 3단계에서 반영 대기 값대로 |
| 요건 1 · 네 화면 [Export] | 정책에 있음 (기존 화면과 다른 곳은 반영 대기, 1단계 답 Q9 · Q10) | POL-STA-003 규칙 7, POL-COM-006 규칙 1 · 3 | 3단계에서 반영 대기 값대로 |
| 요건 1 · Table #2 가로 스크롤 · #2-2 0 표시 · #2-3 Total 맨 아래 | 정책에 있음 | POL-STA-003 규칙 6 | 3단계에서 정책 ID로 이음 |
| 요건 1 · Table #2-2 셀 데이터가 없을 때 | 정책에 있음 (기존 디스크립션에 없던 설명을 더함: '-') | POL-STA-003 규칙 6 | 3단계 (`reference-rules/description.md` 5절) |
| 요건 1 · Error Rate Table #2-3 Total 행 계산 | 정책에 있음 (문장은 반영 대기, 1단계 답 Q5) | POL-STA-006 규칙 9 | 3단계에서 반영 대기 값대로 |
| 요건 1 · Chart #3-3 Tooltip 사라짐 | Common UX 동작과 같음 (기존 디스크립션에 없음) | COMM-5-v Type 4 | 3단계 (설계에 쓸 규칙) |
| 요건 1 · POL-STA-006 규칙 3 참조 번호 | 정책을 바꿔야 함 (정책끼리 다름: 참조한 POL-STA-001 규칙 2는 Statistical Analysis 접근, Error Rate Trend는 규칙 3) | POL-STA-006 규칙 3, POL-STA-001 규칙 2 · 3 | 정책 수정 범위 1, DS-0062, 요청자 확인 Q18 |

**정책 수정 범위**

| # | 바꿈 / 더함 | 정책 ID · 규칙 (또는 기준 자료) | 변경 전 | 변경 후 (안) | 논의 대상 |
| --- | --- | --- | --- | --- | --- |
| 1 | 바꿈 | POL-STA-006 규칙 3 참조 번호 | 「Error Rate Trend는 User Type이 Service일 때만 보여 줌 (POL-STA-001 규칙 2).」 | 「Error Rate Trend는 User Type이 Service일 때만 보여 줌 (POL-STA-001 규칙 3).」 | DS-0062 |

**용어 목록**

| 원래 표현 | 표준어 | 어디서 | 새 용어면 처리 | 찾은 때 (2단계 / 3단계) |
| --- | --- | --- | --- | --- |
| 가동 시간 | Run-time (화면 라벨 · POL-EQP-005 이름) | TI-STA-05-01 #0 · #3 · #3-2 · #3-3 · #3-4, TI-STA-05-02 #0 · #1 · #2 · #2-2 · #2-3, TI-STA-06-01 #3 (반영 대기 R04, Q12) · TI-STA-06-02 #1 (반영 대기 R01, Q13) | | 2단계 |
| 구동 횟수 · 에러 횟수 | 총 가동 횟수 · 가동 실패 횟수 (POL-EQP-010 정의의 말, 1단계 답 Q4. 용어집 「가동」은 Run(검사 실행) 뜻일 때만 쓰지 않는 표현) | TI-STA-06-01 #0, TI-STA-06-02 #0 | | 2단계 |
| 에러율 · 가동율 | Error Rate | TI-STA-06-01 #0 · #3 · #3-2 · #3-3 · #3-4, TI-STA-06-02 #0 · #1 · #2 · #2-2 · #2-3 (반영 대기 R09 · 06-02-R02, Q6 · Q12) | | 2단계 |
| 장비 별 · 장비별 · 장비 항목 | Module · Unit별 · Module · Unit 항목 | TI-STA-05-01 #0 · #3 · #3-4 · #5 제목, TI-STA-05-02 #0 · #1 · #2-2, TI-STA-06-01 #0 · #3 · #3-4 · #5 제목, TI-STA-06-02 #0 · #1 · #2-2 (반영 대기 R04 · R09, Q6) | | 2단계 |
| 모듈명 | Module 이름 | TI-STA-05-01 Case 3 (Module 단위) · Case 4 설명 | | 2단계 |
| 드롭박스 · 드롭 박스 | Dropdown | TI-STA-05-01 #5 Default · Case 3 (Module 단위) 설명, TI-STA-06-01 #5 Default | | 2단계 |
| 범례 (Legend 선택을 뜻할 때) | Legend | TI-STA-05-01 · 06-01 #6 「범례 설정값」 (3단계 용어 점검), TI-STA-05-01 #5 「범례 선택 안내 문구」 · Case 3 (Module 단위) 「Module 단위 범례」, TI-STA-06-01 #5 (차트 안 범례 영역은 POL-STA-003 규칙 3 「차트 범례 영역」 그대로) | | 2단계 |
| 개별 칩 | 개별 항목 (Legend 항목은 CheckBox) | TI-STA-05-01 #5 · TI-STA-06-01 #5 | | 2단계 |
| 스켈레톤 | Skeleton | 네 화면 #0 (C1) | | 2단계 |
| 툴팁 | Tooltip | TI-STA-05-01 #3-3 · Case 1, TI-STA-06-01 #3-3 · Case 1 | | 2단계 |
| 팝업 | Popup | TI-STA-05-01 #3-3 · TI-STA-06-01 #3-3 「툴팁 팝업」 | | 2단계 |
| 탭 | Tab | TI-STA-05-01 · 06-01 #1 Default 「첫번째 탭」 · #4 Default 「Daily 탭」 · #5 Default 「Module 탭」 (#2 「첫번째 탭」은 Segmented Control이라 Tab이 아님, 1단계 답 Q8 · 뒤 단계용 확인 항목 8) | | 2단계 |
| 디폴트 | Default | TI-STA-05-01 · 06-01 #1 「디폴트 세팅 값」 | | 2단계 |
| 표출 | 노출 | 네 화면 디스크립션 전체 (TI-STA-05-01 #1 · #2 · #3 · #3-1 · #3-2 · #3-3 · #3-4 · #5 · #6, TI-STA-05-02 #1 · #2 · #2-1 · #2-2 · #2-3, TI-STA-06-01 #1 · #2 · #3 · #3-1 · #3-2 · #3-3 · #3-4 · #5 · #6, TI-STA-06-02 #1 · #2 · #2-1 · #2-2 · #2-3) | | 2단계 |
| Account Type · Sevice | User Type · Service | TI-STA-06-01 #1 (반영 대기 R01 · R02, Q3) | | 2단계 |
| Consumable Storage(1) 등 이름과 번호 붙임 · Consumable / Storage (1) | Consumable Storage (1) (이름과 번호 사이 띄움) | 네 화면 합계 · 표 · 범례 · Legend, TI-STA-05-01 Case 1 · 3 · 4 (반영 대기 R05 · 05-02-R04 · 06-01-R08 · 06-02-R05, Q7) | | 2단계 |

## 설계

### 화면별 작업
| T · L 한 쌍 | 따른 케이스 | 요건 번호 | 섹션 | 기획 프레임 | 상태 · 케이스 프레임 |
| --- | --- | --- | --- | --- | --- |
| Run-time Trend - Chart (TI-STA-05-01) · L 없음 | 3 | 1 | [5890:2](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5890-2) | [5890:3](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5890-3) | 그림 (2026-12-10) · Case [5898:1646](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5898-1646) |
| Run-time Trend - Table (TI-STA-05-02) · L 없음 | 3 | 1 | [5902:1838](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5902-1838) | [5902:1839](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5902-1839) | 그림 (2026-12-10) · Case [5906:2084](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5906-2084) |
| Error Rate Trend - Chart (TI-STA-06-01) · L 없음 | 3 | 1 | [5910:2493](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5910-2493) | [5910:2494](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5910-2494) | 그림 (2026-12-10) · Case [5912:3256](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5912-3256) |
| Error Rate Trend - Table (TI-STA-06-02) · L 없음 | 3 | 1 | [5913:3167](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5913-3167) | [5913:3168](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5913-3168) | 그림 (2026-12-10) · 케이스 없음 |

### 컴포넌트 없이 그린 요소
| 요소 이름 (종류) | 하는 일 | 쓴 곳 (CID · 디스크립션 번호) | 어디서 (후보 ID 또는 작업 기록 · CID / 신규로 만듦 / 기존 화면에서 따옴) | 원본 요약 (기존 화면에서 따옴만: 크기 · 모서리 · 줄 × 칸 · 도형 · 글자 · 인스턴스) | Figma 링크 |
| --- | --- | --- | --- | --- | --- |
| 콘텐츠 영역 바탕 (바탕 도형, 데이터 없는 틀) | 화면 콘텐츠 영역 회색 바탕 | TI-STA-05-01 화면 전체 | 기존 화면에서 따옴 | 1701×983 · 모서리 0 · 칠 #E9EDF4 · 도형 1 | [5890:4](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5890-4) |
| 데이터 영역 바탕 (영역 틀, 데이터 없는 틀) | 차트 · 합계 영역 흰 바탕 | TI-STA-05-01 #3 · Case 5 ~ 7 | 기존 화면에서 따옴 | 1285×785 · 모서리 0 · 칠 #FFFFFF · 도형 1 | [5890:5](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5890-5) |
| 제목 아래 구분선 (선, 데이터 없는 틀) | Tab 아래 구분 | TI-STA-05-01 #1 | 기존 화면에서 따옴 | 1655×1 · 칠 #D2DBE4 (원본 Group 1984081083 안 선, Tab은 Tab/Underline으로 다시 그림) | [5890:477](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5890-477) |
| 화면 제목 · 영역 제목 · 단위 글 (글자) | Instrument · Run-time Trend · (Unit : hour) | TI-STA-05-01 · #3 | 기존 화면에서 따옴 · Common UX에 없음 (화면 · 영역 제목, 단위 표기 Type 없음) | 글자 1줄씩 3 (10 · 14 · 13자, Inter로) | [5890:476](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5890-476) · [5890:539](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5890-539) · [5890:538](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5890-538) |
| Run-time 차트 (꺾은선 차트) | 일자별 Run-time 꺾은선과 Y축 눈금 | TI-STA-05-01 #3-2 · #3-3, Case 5 ~ 7 | 기존 화면에서 따옴 · Common UX에 없음 (차트 Type 없음) | 눈금 1084×677 · 눈금 줄 6(틀 6 · 선 6 · 글자 6) / 꺾은선 1 + 점 7 → 14일이라 점 14 (C3) | [5890:541](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5890-541) · [5890:568](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5890-568) |
| 날짜 축 (글자 줄) | 차트 아래 일자 | TI-STA-05-01 #3-1 | 기존 화면에서 따옴 · Common UX에 없음 (차트 Type 없음) | 970×17 · 글자 7(35자) → 14일이라 글자 14 (C3) | [5890:560](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5890-560) |
| 합계 영역 (글자 묶음) | Total과 Module · Unit별 합계 | TI-STA-05-01 #3-4, Case 5 ~ 7 | 기존 화면에서 따옴 · Common UX에 없음 (합계 Type 없음) | 160×753 · 글자 4 (Total · 값 · 이름 · 값) · 색 막대 1 | [5890:577](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5890-577) |
| 조회 영역 바탕 (영역 틀, 데이터 없는 틀) | Date Range · Legend 영역 흰 바탕 | TI-STA-05-01 #4 · #5, Case 5 ~ 7 | 기존 화면에서 따옴 (안의 Square · Dropdown · Square Checkbox는 Common UX로 다시 그림, 틀은 SA Inventory TI-STA-07-01과 같은 모양) | 360×785 · 모서리 0 · 칠 #FFFFFF | [5890:589](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5890-589) |
| Legend 항목 이름 (글자, Checkbox 옆 글) | Legend 항목 이름 | TI-STA-05-01 #5, Case 2 ~ 8 | 기존 화면에서 따옴 (선택 표시는 Square Checkbox로 다시 그림) · Square Checkbox는 버튼만 있어 옆 글을 담지 못함 | 글자 1줄 · 항목마다 1 (원본 Table 안 글 90×17) | [5890:599](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5890-599) |
| Legend 그룹 행 (Unit 묶음 머리 줄) | Module 아래 Unit 묶음 머리, 접고 폄 | TI-STA-05-01 Case 4 (3-2) · Case 7 | 기존 화면에서 따옴 · Line Accordion(COMM-5-a Type 2)은 표 안 그룹 행이라 Legend 목록에는 맞지 않음 | 300×35 · 칠 #F2F5F8 · 글자 1 · 아이콘 1 (Arrow/Chevron_Down 180° 돌림) | [5898:1646](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5898-1646) |
| 영역 점선 표시 (기획 표시, 데이터 없는 틀) | 번호가 가리키는 영역 표시 | TI-STA-05-01 #1 · #3-1 · #3-2 · #3-3 · #3-4 | 기존 화면에서 따옴 | 테두리 #3242FF 점선 · 5개 (원본 그대로, 돌림 포함) | [5890:632](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5890-632) |
| Case 1 · 2 화면 조각 (케이스 조각의 이미지, 데이터 없는 틀) | Tooltip이 뜨는 화면 · Legend 전체 해제 화면을 줄여 보임 | TI-STA-05-01/Case Case 1 · 2 | 기존 화면에서 따옴 · Tooltip/Table로 바꿀 여지: 조각 안 작은 Tooltip · Square · Dropdown · Square Checkbox로 바꿀 여지: 조각 안 조회 영역 | 970×561씩 · 원본 그룹 그대로 (글자 Inter로, Module 이름 띄어쓰기 C12) | [5898:1651](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5898-1651) · [5898:2009](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5898-2009) |
| Case 1 기준 세로선 (점선, 데이터 없는 틀) | Tooltip을 가리키는 세로선과 조각 안 작은 Tooltip | TI-STA-05-01/Case Case 1 | 기존 화면에서 따옴 | 125×306 · 벡터 1 · 틀 1 | [5898:1877](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5898-1877) |
| Case 5 ~ 7 화면 조각 (차트 · 합계 영역) | N대 · Unit 1대 · 2대 이상 Module 화면의 차트 · 합계 | TI-STA-05-01/Case Case 5 ~ 7 | 기존 화면에서 따옴 (같은 CID 다른 모양 프레임 3543:439821 · 440692 · 440914, 조회 영역은 Common UX로 다시 그림) | 차트 · 날짜 축 · 꺾은선 4 · 합계 (Case 7 합계 값 C27, 합계 칸 160 → 175: Inter로 바꿔 글자가 잘려 넓힘, 결정표 3-5 ②) | [5900:1937](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5900-1937) · [5900:2163](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5900-2163) · [5900:2406](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5900-2406) |
| 콘텐츠 영역 바탕 · 데이터 영역 바탕 · 화면 제목 · 영역 제목 · 단위 글 | TI-STA-05-01과 같은 요소 | TI-STA-05-02 화면 전체 · Case 1 ~ 3 | 기존 화면에서 따옴 (TI-STA-05-01 줄과 같음) | TI-STA-05-01 줄과 같음 (합계 표 · 표는 Table/Header Cell · Table/Cell로 다시 그림) | [5902:1839](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5902-1839) · [5906:2084](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5906-2084) |
| Error Rate 차트 (꺾은선 차트) | 일자별 누적 Error Rate 꺾은선과 Y축 눈금 | TI-STA-06-01 #3-2 · #3-3 | 기존 화면에서 따옴 · Common UX에 없음 (차트 Type 없음) | 눈금 1070×677 · 눈금 줄 6 (30% ~ 0%) / 꺾은선 4 + 점 7씩 → 14일이라 점 14씩 (C3), 날짜 축은 TI-STA-05-01 것 | [5910:2904](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5910-2904) · [5910:2972](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5910-2972) |
| 누적 Error Rate 영역 (글자 묶음) | Module · Unit별 누적 Error Rate | TI-STA-06-01 #3-4 | 기존 화면에서 따옴 · Common UX에 없음 (합계 Type 없음) | 160×753 · 이름 · 값 4쌍 · 색 막대 4 (이름 줄바꿈을 한 줄로, C12) | [5910:2923](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5910-2923) |
| 영역 점선 표시 · 바탕 · 화면 제목 · 영역 제목 · 단위 글 | TI-STA-05-01과 같은 요소 | TI-STA-06-01 | 기존 화면에서 따옴 (TI-STA-05-01 줄과 같음) | 점선 5개는 TI-STA-06-01 원본 자리 그대로 | [5910:2494](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5910-2494) |
| Case 1 · 2 화면 조각 · 기준 세로선 | Tooltip이 뜨는 화면 · Legend 전체 해제 화면 | TI-STA-06-01/Case Case 1 · 2 | 기존 화면에서 따옴 · Tooltip/Table로 바꿀 여지: 조각 안 작은 Tooltip | 969×560 · 970×561 · 원본 그룹 그대로 (글자 Inter로, 이름 띄어 씀 C12) | [5912:3256](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5912-3256) |

### 근거로 풀린 것
| 질문 | 푼 근거 |
| --- | --- |

### 찾은 것
- 화면 MD (2026-12-10): 네 화면 To-Be MD를 asis에서 새로 씀. 번호는 asis 그대로(Chart 0 ~ 6, Table 0 ~ 2-3), Table 두 화면에 반영 대기 TI-STA-05-02-R02(Q11) · 뒤 단계용 확인 항목 9로 3 Tab · 4 Segmented Control · 5 Date Range · 6 Legend · 7 [Export]를 끝 번호 다음으로 더함(C15)
- 규칙에 없어 판단한 곳: asis 같은 CID의 다른 모양 프레임(Run-time Chart · Table 각 3개: Module Type별 N대 · 하위 Unit 1대 · 2대 이상)은 asis 화면 MD 케이스 절에 있어(`templates/screen-asis.md` 케이스 절) 케이스로 옮김(`flow/3-design-case3.md` 4-3의 4). 원본 번호가 없어 TI-STA-05-01은 Case 5 ~ 7, TI-STA-05-02는 Case 1 ~ 3. 겹친 Case 3(Module 단위)은 그 뒤 Case 8(C25). 노란 띠는 asis 화면 MD 케이스 표 「조건」 칸이 있는 Case만(5 ~ 7 · Table Case 1 ~ 3은 없음)
- 규칙에 없어 판단한 곳: Error Rate Table Total 행 예시는 가동 횟수가 없어 Module마다 같다고 보고 4행 평균을 반올림(C10)
- 규칙에 없어 판단한 곳: 용어 목록대로 바꾼 디스크립션 말(표출 → 노출 등)은 Inventory 작업 C20처럼 변경 확인 한 줄(C23, 맞음 (오타))로 묶고 빨간 글로 둠
- 규칙에 없어 판단한 곳: 사용자 확인 목록에서 한 질문 · 변경이 여러 번호에 걸리면 가장 앞 번호 Block에 한 번 두고 문구 끝에 `#n 같음` (라벨은 번호마다)
- 규칙에 없어 판단한 곳: TI-STA-05-01 Case 5 ~ 7 · Case 1 · 2에는 노란 띠가 없어(화면 MD 조건 칸 없음) Case 7의 C27 라벨을 Case 제목 글 오른쪽(5px)에 둠
- 규칙에 없어 판단한 곳: Case 3 펼친 Dropdown 목록은 Dropdown/List(L, 5칸)로 그려 처음 5개만 보임(COMM-5-h 「목록은 5개 높이까지, 넘치면 스크롤」), 원본은 8개 · 6개를 모두 그렸음
- 규칙에 없어 판단한 곳: Legend 선택 표시는 Square Checkbox(원본 네모 체크), Module / Unit은 Daily / Monthly와 같은 Square Filled · Outlined (SA Inventory TI-STA-07-01 3단계 모양)
- 규칙에 없어 판단한 곳: TI-STA-05-02 Case 1 ~ 3 표 첫 열(Module · Unit)은 이름이 잘리지 않게 넓히고(170 → 210 · 300 · 215) 날짜 열은 남은 너비를 나눔, Case 2 합계 표 머리는 두 줄로 줄바꿈 (POL-STA-003 「열 개수에 따라 균등 분할」은 합계 표만)
- 규칙에 없어 판단한 곳: TI-STA-06-01 #3-3 Q1 라벨은 오른쪽 · 왼쪽 · 위가 글 · 번호에 겹쳐 번호 아래(5px)에, #4 · #5 라벨은 왼쪽이 누적 Error Rate 글을 가려 번호 위(5px)에 둠
- 규칙에 없어 판단한 곳: TI-STA-06-02 #1 C5 라벨은 오른쪽이 합계 표 머리 글을 가려 왼쪽에 둠
- 규칙에 없어 판단한 곳: 메뉴 보드 타이틀 「Statistical Analysis」(500px)가 보드 안쪽을 넘어 줄바꿈 — 글자 상자 폭을 3680으로 고정하는 것이 인스턴스에서 먹지 않아 보드 안쪽 채움(3740, 보드 여백 160 · 100)으로 둠

## 질문 대기

| 번호 (Q) | 질문 | 관련된 곳 (CID · 디스크립션 번호) | 논의 대상 | T · L 같음 | 풀린 날 · 어떻게 |
| --- | --- | --- | --- | --- | --- |
| Q1 | Error Rate Chart Tooltip에 Total을 보일지와 그 값 (기존 원본 Case 1에 `Total : 13%`, 정책은 Run-time만 Total을 맨 앞에 보임(POL-STA-006 규칙 2), Error Rate Table Total 행 계산은 규칙 9). 먼저 그림: 기존 (Tooltip 첫 줄에 Total, 값은 규칙 9 방식) | Instrument Error Rate - Chart (TI-STA-06-01) #3-3 · Case 1 | | T 단독 | 보임, 지금 그린 대로 Tooltip 첫 줄 `Total : 13%` (요청자 답, 2026-12-11) |
| Q2 | 조회 기간에 데이터가 하나도 없을 때 차트 · 합계 영역에 무엇을 보여 줄지 (정책 · 기준데이터 · Common UX에 없음, Table은 POL-STA-003 규칙 6 「데이터가 없으면 '-'」). 먼저 그림: 기존 (디스크립션에 적지 않음) | Instrument Run-time - Chart (TI-STA-05-01) #3 · #3-4, Instrument Error Rate - Chart (TI-STA-06-01) #3 · #3-4 | | T 단독 | 디스크립션에 적지 않음, 지금 그린 대로 (요청자 답, 2026-12-11) |

## 변경 확인

| 번호 (C) | 기존 화면 | 바꿔 그린 것 | 화면 표기 글자 (기존 → 새) | 관련된 곳 (CID · 디스크립션 번호) | 근거 | T · L 같음 | 업데이트 메모 (O / -) | 확인한 날 · 답 (맞음 / 되돌림) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| C1 | #0 「최초 진입 후, 데이터 로딩 시 스켈레톤 화면 노출 / 참고 : TI-STA-05_Skeleton」 (가리키는 정의 없음) | #0 「최초 진입 후 데이터를 불러오는 동안 Skeleton 노출 (공통 UX 참고 : COMM-5-k Type 2 Skeleton)」 | | 네 화면 #0 | POL-STA-001 규칙 6, COMM-5-k Type 2 | T 단독 | - | 맞음 (2026-12-11) |
| C2 | Run-time Chart #1 Tab에 Error Rate Trend 노출 조건 없음 | #1 노출 조건 「Error Rate Trend는 User Type이 Service일 때만 노출」 (Error Rate Chart #1과 같은 문장, 1단계 답 Q3) | | Instrument Run-time - Chart (TI-STA-05-01) #1 (Table은 1단계 답 Q11대로 같은 설명) | POL-STA-001 규칙 3 | T 단독 | O | 맞음 (2026-12-11) |
| C3 | 기본 화면 예시 조회 기간: Run-time 2026-01-01 ~ 2026-01-07 (7일), Error Rate Monthly 2026-01 ~ 2026-07 | 기본 화면 예시를 Daily · 전일 기준 최근 14일로 (X축 · 표 열도 14일) | | 네 화면 #4 · #3-1 · #2-1 화면 예시 | POL-STA-002 규칙 1 | T 단독 | - | 맞음 (2026-12-11) |
| C4 | Monthly → Daily로 바꾸면 시작월 1일 ~ 종료월 말일로 바꾸고, 90일을 넘으면 종료월 말일 기준으로 역산 | 종료일은 종료월 말일과 어제 중 이른 날짜, 90일(종료일 포함)을 넘으면 종료일 기준으로 거꾸로 세어 90일만 | | Instrument Run-time - Chart (TI-STA-05-01) #4 · Instrument Error Rate - Chart (TI-STA-06-01) #4 (Table은 1단계 답 Q11 · 뒤 단계용 확인 항목 9대로 같은 설명) | POL-STA-002 규칙 3 · 4 | T 단독 | O | 맞음 (2026-12-11) |
| C5 | 합계 · 표 · Legend 항목 「마스터 코드 순서」 | Common UX 정렬 규칙대로(Module은 Common UX Module 노출 순서), 정렬 규칙이 없는 항목은 오름차순 | | TI-STA-05-01 #3-4 · #5, TI-STA-05-02 #1 · #2-2, TI-STA-06-01 #3-4 · #5, TI-STA-06-02 #1 · #2-2 | POL-STA-003 규칙 10 | T 단독 | O | 맞음 (2026-12-11) |
| C6 | Legend를 모두 해제하면 안내 문구 「Please select one or more legends.」만 노출 | 안내 문구를 노출하고 차트 범례 영역을 숨김 | | Instrument Run-time - Chart (TI-STA-05-01) #5 · Case 2, Instrument Error Rate - Chart (TI-STA-06-01) #5 · Case 2 | POL-STA-003 규칙 3 | T 단독 | O | 맞음 (2026-12-11) |
| C7 | #0 산출식 「가동 시간 = 상태가 Running 중인 시간의 총합」 | #0 「Run-time = Module 또는 Device 상태가 Running인 시간의 누적 합계」 · 「시간(h) 단위로 표시하고 분은 버림 (예: 11시간 55분 → 11h)」 |  | TI-STA-05-01 #0, TI-STA-05-02 #0 | POL-EQP-005 규칙 1 · 4, TI-STA-05-01-R03 · 05-02-R03 (요청자 답 Q2) | T 단독 | O | 맞음 (기계 검사, 2026-12-10) |
| C8 | #0 산출식 「(에러 횟수 / 전체 구동 횟수) * 100」 · 구동 횟수 「DWP 입고 +1」 · 에러 횟수 「씨젠 정의 예정」 | #0 「Error Rate = (가동 실패 횟수 ÷ 총 가동 횟수) × 100」 · 총 가동 횟수 · 가동 실패 횟수 기준, 「DWP 입고 +1」 · 「씨젠 정의 예정」 줄은 빨간 취소선 |  | TI-STA-06-01 #0, TI-STA-06-02 #0 | POL-EQP-010 정의 · 규칙 1, TI-STA-06-01-R03 · 06-02-R04 (요청자 답 Q4) | T 단독 | O | 맞음 (기계 검사, 2026-12-10) |
| C9 | #1 노출 조건 「Error Rate Trend는 Account Type이 Sevice일 경우만 노출」 | #1 「Error Rate Trend는 User Type이 Service일 때만 노출 (Admin · User에게는 보이지 않음)」 |  | TI-STA-06-01 #1 (TI-STA-06-02 #3은 같음) | POL-EQP-010 규칙 5, TI-STA-06-01-R01 · R02 (요청자 답 Q3) | T 단독 | - | 맞음 (기계 검사, 2026-12-10) |
| C10 | Error Rate Table #2-3 Total 행 「선택된 모든 항목별 누적 에러율 고정 표출」, 예시 Total 11 · 11 · 12 · 13 · 13 · 12 · 14 | #2-3 「선택한 Module 전체의 가동 실패 횟수 합 ÷ 총 가동 횟수 합 × 100으로 계산」, 예시 Total 11 · 12 · 13 · 13 · 13 · 12 · 14 (총 가동 횟수가 같다고 보고 평균) | 11 · 11 · 12 → 11 · 12 · 13 (Total 행 2 · 3열) | TI-STA-06-02 #2-3 | POL-STA-006 규칙 9, TI-STA-06-02-R03 (요청자 답 Q5) | T 단독 | O | 맞음 (기계 검사, 2026-12-10) |
| C11 | 디스크립션 「장비 별 · 장비별 · 장비 항목 · 에러율 · 가동율 · 가동 시간」 | Module · Unit별 · Module · Unit 항목 · Error Rate · Run-time |  | 네 화면 디스크립션 | `glossary/terms.csv`, TI-STA-05-01-R04 · 06-01-R09 (요청자 답 Q6) | T 단독 | - | 맞음 (기계 검사, 2026-12-10) |
| C12 | Module · Unit 이름과 번호를 붙여 씀(Sample Storage(1) · High-throughput Extraction(1) 등), Error Rate 범례 「Consumable / Storage (1)」 줄바꿈 | 이름과 번호 사이 띄움 `Consumable Storage (1)`, 범례 한 줄 | Sample Storage(1) → Sample Storage (1) · High-throughput Extraction(1) → High-throughput Extraction (1) · Flexible Extraction(1) → Flexible Extraction (1) · PCR Setup(1) → PCR Setup (1) · Plate Sealing(1) → Plate Sealing (1) · Universal PCR(1) → Universal PCR (1) (번호 (1) ~ (4) 모두) | 네 화면 합계 · 표 · Legend, TI-STA-05-01 Case 1 · 3 · 4 · 6 · 8, TI-STA-05-02 Case 2, TI-STA-06-01 #3-4 | `glossary/terms.csv` Module, TI-STA-05-01-R05 · 05-02-R04 · 06-01-R08 · 06-02-R05 (요청자 답 Q7) | T 단독 | O | 맞음 (기계 검사, 2026-12-10) |
| C13 | #2 Default 「최초 화면 진입 시 첫번째 탭을 기본 선택」 | #2 「첫 번째 항목(Chart)을 기본 선택」 |  | TI-STA-05-01 #2 · TI-STA-06-01 #2 | POL-STA-001 규칙 5, TI-STA-05-01-R07 (요청자 답 Q8), 뒤 단계용 확인 항목 8 | T 단독 | - | 맞음 (기계 검사, 2026-12-10) |
| C14 | [Export] 「클릭 시 OS 파일 탐색기가 호출되어 사용자가 저장 경로 및 파일명을 지정하여 다운로드」, Table 화면은 설명 없음 | [Export] 「클릭 시 웹 브라우저 다운로드로 바로 내려받음 (저장 경로를 고르지 않음, 저장 위치는 브라우저 설정을 따름)」 · 「포맷 (Format) : .csv」 (Table 화면 포함) |  | TI-STA-05-01 #6 · 06-01 #6, TI-STA-05-02 #7 · 06-02 #7 | POL-COM-006 규칙 1 · 3, DS-0019, R09 · R10 묶음 (요청자 답 Q9 · Q10) | T 단독 | O | 맞음 (기계 검사, 2026-12-10) |
| C15 | Table 화면에 Tab · Chart/Table · Date Range · Legend · [Export] 설명 없음 | Table 화면에 (3) ~ (7) 번호와 「TI-STA-05-01 · 06-01 (1) · (2) · (4) · (5) · (6)과 같음」 |  | TI-STA-05-02 #3 ~ #7, TI-STA-06-02 #3 ~ #7 | TI-STA-05-02-R02 (요청자 답 Q11), 뒤 단계용 확인 항목 9 | T 단독 | - | 맞음 (기계 검사, 2026-12-10) |
| C16 | Error Rate 단위 「가동 시간 단위 정보」 · 「가동율 단위 정보」 | 「Error Rate 단위 정보」 |  | TI-STA-06-01 #3, TI-STA-06-02 #2 | TI-STA-06-01-R04 · 06-02-R02 (요청자 답 Q12) | T 단독 | - | 맞음 (기계 검사, 2026-12-10) |
| C17 | Error Rate Table #1 「개별 장비 항목별 조회 기간 내 누적 가동 시간 각각 표출」 | #1 「Module · Unit 항목별 조회 기간 내 누적 Error Rate 각각 노출」 |  | TI-STA-06-02 #1 | TI-STA-06-02-R01 (요청자 답 Q13) | T 단독 | - | 맞음 (기계 검사, 2026-12-10) |
| C18 | #3-3 참고 「TI-STA-06-02/Case 1」 (없는 프레임) | #3-3 「케이스 참고 : TI-STA-06-01/Case > Case 1」 |  | TI-STA-06-01 #3-3 | TI-STA-06-01-R05 (요청자 답 Q14) | T 단독 | - | 맞음 (기계 검사, 2026-12-10) |
| C19 | Error Rate 케이스 패널 CID 「TI-STA-05-01/Case」 | 케이스 프레임 이름 「TI-STA-06-01/Case」 (케이스 패널은 옮기지 않음, `flow/3-design-case3.md` 4-5) |  | TI-STA-06-01/Case | TI-STA-06-01-R06 (요청자 답 Q15) | T 단독 | - | 맞음 (기계 검사, 2026-12-10) |
| C20 | 패널 화면 「Instrument _ Run-time Trend」 · 「Instrument _ Error Rate Trend」 | 패널 화면 「Run-time Trend - Chart」 · 「Run-time Trend - Table」 · 「Error Rate Trend - Chart」 · 「Error Rate Trend - Table」 |  | 네 화면 패널 화면 정보 | TI-STA-05-01-R08 (요청자 답 Q16 안 1) | T 단독 | - | 맞음 (기계 검사, 2026-12-10) |
| C21 | #3-3 Tooltip 노출 항목 없음 (Case 1 그림에만 있음) | #3-3 「Tooltip 노출 항목 : 날짜, Total, Module · Unit별 Run-time / Error Rate」, 공통 UX 참고 COMM-5-v |  | TI-STA-05-01 #3-3, TI-STA-06-01 #3-3 | 뒤 단계용 확인 항목 1, 기존 Case 1 그림, COMM-5-v Type 4 | T 단독 | - | 맞음 (기존 화면, 2026-12-10) |
| C22 | Table #2-2 데이터가 없을 때 설명 없음 | #2-2 「데이터가 없으면 '-'로 노출」 |  | TI-STA-05-02 #2-2, TI-STA-06-02 #2-2 | POL-STA-003 규칙 6 (2단계 대조) | T 단독 | O | 맞음 (2026-12-11) |
| C23 | 디스크립션 「표출 · 툴팁 팝업 · 탭 · 디폴트 · 드롭박스 · 드롭 박스 · 범례 · 개별 칩 · 모듈명 · 스켈레톤」, 「첫번째」 | 노출 · Tooltip · Tab · Default · Dropdown · Legend · 개별 항목 · Module 이름 · Skeleton, 「첫 번째」 (용어 목록 · 띄어쓰기) |  | 네 화면 디스크립션 · TI-STA-05-01 Case 4 · 8 | `glossary/terms.csv` (용어 목록) | T 단독 | - | 맞음 (오타, 2026-12-10) |
| C24 | Case 3 (Module 단위) 「PCR Setupe(3)」 | 「PCR Setup (3)」 | PCR Setupe(3) → PCR Setup (3) | TI-STA-05-01 Case 8 | `glossary/modules.csv`, 뒤 단계용 확인 항목 6 | T 단독 | - | 맞음 (오타, 2026-12-10) |
| C25 | TI-STA-05-01/Case에 「Case 3.」이 두 번 (Legend 유형별 Dropdown · Module 단위) | 뒤의 Case 3 (Module 단위 선택 시 노출 데이터)을 끝 번호 다음 Case 8로, #5 케이스 참고도 Case 8 (번호 없던 같은 CID 프레임 3개는 Case 5 ~ 7) | Case 3 → Case 8 | TI-STA-05-01 #5 · Case 8 | `flow/3-design-case3.md` 4-3 (같은 번호가 두 번이면 뒤의 것에 끝 번호 다음, `-`인 케이스는 가장 큰 번호 다음부터), 뒤 단계용 확인 항목 7 | T 단독 | - | 맞음 (2026-12-11) |
| C26 | Run-time Table 「하위 Unit(Device)이 1대 설치가 가능한 Module인 경우」 합계 표 머리 `Consumable Storage (1) ~ (4)` (표 행은 High-throughput Extraction(1) ~ (4) / M9600) | 합계 표 머리를 표 행과 같게 `High-throughput Extraction (1) / M9600` ~ `(4) / M9600` | Consumable Storage (1) ~ (4) → High-throughput Extraction (1) ~ (4) / M9600 (합계 표 머리) | TI-STA-05-02 Case 2 | 화면 안 같은 데이터, 뒤 단계용 확인 항목 10 | T 단독 | O | 맞음 (2026-12-11) |
| C27 | 「하위 Unit(Device)이 2대 이상 설치가 가능한 Module인 경우」 합계 Total 280 · 53 · 49 · 96 · 70, Table Total 행 55 · 54 · 60 · 60 · 67 · 61 · 65 (표 행 값의 합과 다름) | 합계를 표 행 합 Total 266 · 59 · 50 · 84 · 73으로, Table Total 행을 열 합 32 · 34 · 34 · 36 · 43 · 40 · 47로 | 280 · 53 · 49 · 96 · 70 → 266 · 59 · 50 · 84 · 73 · 55 · 54 · 60 · 60 · 67 · 61 · 65 → 32 · 34 · 34 · 36 · 43 · 40 · 47 | TI-STA-05-01 Case 7, TI-STA-05-02 Case 3 | 화면 안 같은 데이터 (합계 = 행 합, Total 행 = 열 합), 뒤 단계용 확인 항목 11 | T 단독 | O | 맞음 (2026-12-11) |

## 검토 질의

## 언어셋

4단계 절차 4 (2026-12-11). 공통 글자 규칙으로 네 화면 표를 훑음: 규칙과 다른 글자 없음 (타이틀 · 버튼 · 항목명은 단어마다 대문자, 안내 문구 `Please select one or more legends.`는 마침표 있음, Module · Unit · 장비 이름 · 단위는 규칙을 적용하지 않는 글자). 비슷한 글자 · 번역이 다른 글자 없음 (`Instrument`는 메뉴 파일 LID-EVT-005와 공통 LID-COM-MEN-016 · 021 · 045의 번역이 같음) → 요청자 확인에 더한 줄 없음.

| 변경 상태 | CID · 출처 | Language ID | English (변경은 변경 전 → 변경 후) | 번역 대상 (O / - 이유) | 언어셋 DB 대조 |
| --- | --- | --- | --- | --- | --- |
| 신규 | TI-STA-05-01 케이스 Case 8-1 (C24, 바뀌기 전 `PCR Setupe`는 언어셋 DB에 없음) | LID-SPT-026 | PCR Setup | - (Module 이름, 미번역) | 있음 (기준 밖, 같은 메뉴 CID TI-STA-08-01) |
| 신규 | TI-STA-05-02 케이스 Case 2 합계 표 머리 (C26, 바뀌기 전 `Consumable Storage`가 케이스 Case 1에 남아 있음) | LID-EVT-051 | High-throughput Extraction | - (Module 이름, 미번역) | 있음 (기준 밖, 같은 메뉴 CID TI-STA-08-01) |
| 신규 | TI-STA-05-02 케이스 Case 2 합계 표 머리 (C26, 위와 같음) | LID-EVT-058 | M9600 | - (Unit 이름, 미번역) | 있음 (기준 밖, 다른 메뉴 event-history 등) |
| DB 맞춤 (CID 추가) | TI-STA-05-01 | LID-EVT-005 · LID-EVT-048 · LID-EVT-049 · LID-EVT-050 · LID-EVT-051 · LID-EVT-052 · LID-SPT-032 · LID-EVT-053 · LID-EVT-058 · LID-EVT-059 · LID-INS-058 · LID-EVT-060 | 12개 | DB 그대로 | 있음 |
| DB 맞춤 (CID 추가) | TI-STA-05-02 | LID-EVT-005 · LID-EVT-048 · LID-EVT-049 · LID-EVT-050 | 4개 | DB 그대로 | 있음 |
| DB 맞춤 (CID 추가) | TI-STA-06-01 | LID-EVT-005 · LID-SPT-023 · LID-EVT-049 | 3개 | DB 그대로 | 있음 |
| DB 맞춤 (CID 추가) | TI-STA-06-02 | LID-EVT-005 · LID-EVT-049 | 2개 | DB 그대로 | 있음 |
| DB 맞춤 (제거) | TI-STA-06-01 (DB 비고: 달력 요일 / X축 요일) | LID-STA-010 | Tue | - (제거) | 있음 |

**새로 넣을 줄**

없음 (대조가 `없음`인 줄 없음)

- 바뀌지 않은 글자(Run-time Trend · Error Rate Trend · Chart · Table · Export · Unit : hour · {n} hour (= hour) · Total · Date Range · Daily · Monthly · Legend · Module · Unit · Select All · Please select one or more legends. · Sample Aliquoting (Upper) · Sample Aliquoting (Lower) · Sample Processing (Lower) · Error Rate Trend (Cumulative) · Unit : %)는 기준(메뉴 파일 CID 칸에 이 화면이 있는 줄)과 같아 옮기지 않고 화면 MD에 ID만 채움.
- C12 `Sample Storage(1) → Sample Storage (1)` 등은 이름 뒤 번호를 빼고 문구로 대면 같은 글자라 바뀐 글자로 보지 않음. C10 · C27은 화면 예시 숫자라 언어셋 대상 아님.
- 언어셋 DB에서 CID 칸에 TI-STA-05-01이 있는데 표에 없는 달력 글자 9줄(Mon ~ Sun LID-STA-009 ~ 015 · `* Current Month : Total up to yesterday` LID-STA-022 · Done LID-EVT-025): [4] Date Range가 여는 달력 Popup(Common UX) 글자라 기획 프레임에 그리지 않았을 뿐 화면에서 씀 → 언어셋 DB 그대로 둠 (같은 달력 줄을 정한 20261209-서보경-sa-event 요청자 확인 Q16 답과 같음). TI-STA-06-01의 Tue만 X축 요일로 쓰던 것이라(이 화면 X축은 날짜 MM-DD) `DB 맞춤 (제거)`.
- 화면 MD 표의 Language ID: 네 화면 모든 줄 채움 (메뉴 파일 ID).
- UI팀에 넘길 것: 만들지 않음 (요건 1 UI 작업 줄 `대상 아님`, 요청자 확인 Q22).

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
| Q18 | 2026-12-10 | 2단계 · 절차 6 (질문 1) | POL-STA-006 규칙 3이 가리키는 POL-STA-001 규칙 번호 (2 → 3) | TI-STA-06-01 · 06-02 (DS-0062) | | 이대로 결정 (정다예, 2026-12-10) |
| Q19 | 2026-12-10 | 2단계 · 절차 6 (질문 4) | User Type이 Admin · User일 때 Tab 줄(Run-time Trend만)을 케이스 화면으로 그릴지 | TI-STA-05-01 #1 · TI-STA-05-02 Tab | | 모두 그리지 않음 (정다예, 2026-12-10) |
| Q20 | 2026-12-10 | 2단계 · 절차 6 (단계 전환) | 3단계로 넘어갈지 | 요건 1 | | 넘어감 (정다예, 2026-12-10) |
| Q21 | 2026-12-11 | 4단계 · 절차 3 (언제) | 최종으로 UX 확정을 할지 (사용자 확인 목록 · 검토 질의 미해결 없음) | 요건 1 | | UX 확정함 (정다예, 2026-12-11) |
| Q22 | 2026-12-11 | 4단계 · 절차 3 순서 3 | 요건 1 UI 작업 줄: 대상 (글자만, 케이스 3) — 화면 표기 글자가 새로 생김 C24 `PCR Setup` (TI-STA-05-01 Case 8) · C26 `High-throughput Extraction` · `M9600` (TI-STA-05-02 Case 2 합계 표 머리). 디자인 화면은 읽지 않아 디자인 화면의 같은 글자는 보지 못함. Ver은 케이스 3이라 묻지 않음, 기계 검사 한 번 더는 절차 1 뒤 고친 화면이 없어 묻지 않음 | 요건 1 | | 대상 아님 (정다예, 2026-12-11) |

## 이 작업의 논의 대상

| 논의 대상 | 상태 (논의 중 / 결정) | 내용 한 줄 | 5단계 반영 |
| --- | --- | --- | --- |
| DS-0062 | 종료 (결정 2026-12-10 정다예, 요청자 확인 Q18) | POL-STA-006 규칙 3 참조 번호를 POL-STA-001 규칙 3으로 | 반영 (2026-12-11): POL-STA-006 규칙 3 참조 고침 · 변경 이력 한 줄, DS-0062 `종료` · 6절 채움, 반영 대기 없음 (영향 화면 TI-STA-06-01 · 06-02는 이 작업 화면, 화면 그대로) |

## 이 작업이 남긴 것

- 다른 화면의 반영 대기 항목: 없음 (영향 화면 없음, DS-0062 영향 화면은 이 작업의 두 화면뿐)
- 고친 카탈로그 줄: 없음
- 5단계 (2026-12-11): IA Lv.3 화면 이름 두 줄 고침 (`Instrument Run-time` → `Run-time Trend`, `Instrument Error Rate` → `Error Rate Trend`, `ia/change-requests.md` 23, 요청자 확인 Q16) · 반영 대기 34개 `반영 완료` (TI-STA-05-01-R01 ~ R05 · R07 ~ R10, TI-STA-05-02-R01 ~ R06, TI-STA-06-01-R01 ~ R11, TI-STA-06-02-R01 ~ R08 → `pending/closed.md`) · User Type · L-IOS Client Mode 해당 없음 (권한 표 Statistical Analysis All · Error Rate Trend 줄과 같음, T-IOS 화면) · 정책 POL-STA-006 규칙 3 참조 고침 (DS-0062 종료) · 언어셋 원본 반영 (statistical-analysis.md CID 더한 줄 10개 · ref 줄 4개 새로 (M9600 · STARlet · Sealer · CFX96) · LID-STA-010 CID에서 TI-STA-06-01 뺌, history.md 14줄) · 화면 변경 이력 4줄 · Alert / Confirm 해당 없음 (고친 카탈로그 줄 없음) · 모아 둔 질문 없음
