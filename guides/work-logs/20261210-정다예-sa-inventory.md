---
status: 끝남            # 진행 중 | 끝남 | 멈춤
requester: 정다예
menu: Statistical Analysis · Inventory (STA-07)
cids: [TI-STA-07-01, TI-STA-07-02]
policies: [POL-STA-006]
cid_system:
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5777-62548 (작업방 UX-AI-TEST · SA_Inventory_tobe 페이지)
test: false
basis_start: 2026-12-10 11:05 · history fe5117871
basis: 2026-12-10 16:02 · history d314cb79c
basis_versions:
  rules: CURECA 작업규칙 @2026-12-10 10:19
  policy: CURECA 정책서 @2026-12-10 10:55
  glossary: 기준데이터 @2026-12-10 15:43
  screens: 화면 정의서 @2026-12-10 15:57
  common_ux: Common UX (common-ux/comm-index.md) @2026-12-09 14:23
started: 2026-12-10
---
# 작업 기록: Statistical Analysis > Inventory 메뉴를 tobe 페이지로 옮겨 다시 그리기

## 단계

| 단계 | 끝낸 날 | 마침 점검 | 남긴 것 |
| --- | --- | --- | --- |
| 1. 시작 · 요건 정의 | 2026-12-10 | 요청자 확인 (2026-12-10) | 겹치는 다른 작업: 없음 |
| 2. 근거 · 분석 | 2026-12-10 | 요청자 확인 (2026-12-10) | 정책 수정 범위 1 (DS-0061 결정) |
| 3. 화면 설계 | 2026-12-10 | 기계 검사 통과 (2026-12-10) | 화면 2 · Case 프레임 1 |
| 4. 수정 · 확인 | 2026-12-10 | 통과 (2026-12-10) | UX 확정 (2026-12-10) · 내부 검토 반영 (요청자 확인 Q20, 고객 UX 검토 질의 없음) · UI 확정 해당 없음 (요건 1 UI 작업 줄 `대상 아님`, 요청자 확인 Q21) |
| 5. 완료 | 2026-12-10 | 통과 (2026-12-10) | 반영 |

이어서 작업할 곳: 5단계 · 끝남 (2026-12-10)

## 요청

- 요청 글: 「SA_Inventory_tobe 작업 시작하자」 (채팅, Statistical Analysis ㄴ Inventory 메뉴 옮기기, 케이스 3)
- 출처: Workbench 요청 R021 (HVT8-R021, 정다예, 2026-12-10, 채팅 요청을 등록)
- 공유 파일: 이전 페이지 [SA_Inventory_asis](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-458530) (작업방 UX-AI-TEST)

## 요건 목록

### 요건 1. Inventory 메뉴(TI-STA-07-01 · TI-STA-07-02)를 SA_Inventory_asis에서 SA_Inventory_tobe로 옮겨 다시 그림
- 요청 상태: 최초
- 경로 분기 기준 (근거) · 읽는 강도: 8 옮겨 다시 그림 (케이스 3, 바꾸는 요건 없이 asis 화면을 tobe에 다시 그림) · 케이스 3 (다시 그리기)
- 지나가는 단계: 1 → 2 → 3 → 4 → 5
- UI 작업: 대상 아님 (2026-12-10 정다예 확인, 요청자 확인 Q21 — Claude 제안 `대상`이었으나 요청자가 `대상 아님`으로 정함)

| 대상 화면 | 케이스 | 작업 대상 | 근거 |
| --- | --- | --- | --- |
| Usage & Cost Trend - Chart (TI-STA-07-01) | 3 | O | IA Statistical Analysis > Inventory 아래 화면 (`ia/ia-screens.csv`) |
| Usage & Cost Trend - Table (TI-STA-07-02) | 3 | O | IA Statistical Analysis > Inventory 아래 화면 (`ia/ia-screens.csv`) |

- 짝 화면: 두 화면 모두 IA에 짝 CID 없음 (T-IOS 단독)
- 케이스 3 근거: 두 화면 모두 `screens/tobe/`에 화면 MD가 없었음 (2026-12-10 빈 틀로 만듦)

작업이 지나가는 단계: 1 → 2 → 3 → 4 → 5

### 찾았지만 대상 아님

다른 화면 없음 (옮겨 다시 그리는 요건이라 바뀌는 글자 · Common UX 요소 · 호출 관계가 없음. 두 화면이 서로 부르는 것뿐이고 둘 다 대상 화면)

### 영향 화면

1단계: 같은 글자 · Common UX 번호 · 호출 관계로 찾았으나 다른 메뉴에서 맞춰 고칠 화면이 없음

| 화면 (CID) | 작성자 | 영향 (화면 변경 / 디스크립션 변경 / 확인 필요) | 무엇 때문 (요건 번호 · 정책) | 찾은 곳 (1단계 글자 · Common UX 번호 · 호출 관계 / 2단계 정책) | 처리 (반영 대기 항목 ID) |
| --- | --- | --- | --- | --- | --- |

## 읽은 화면

| 화면 (CID) | 읽은 것 (화면 MD / 기획 프레임 / 케이스 프레임 / 호출 화면) | Figma 링크 |
| --- | --- | --- |
| Usage & Cost Trend - Chart (TI-STA-07-01) | 화면 MD (asis, 케이스 Case 1 · 2 포함, 참조 섹션 없음 — 「통계 지표 관련 정책」 섹션은 이름 · 링크만) | [3543:464163](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-464163) · Case [3543:463669](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-463669) |
| Usage & Cost Trend - Table (TI-STA-07-02) | 화면 MD (asis, 이 화면만의 케이스 없음) | [3543:464433](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-464433) |
| Inventory Usage History (TI-IVT-06-T) | 호출 화면 (#0 데이터 산출식 참고): tobe 화면 MD #0 산출식만 | [3903:7494](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3903-7494) |
| Test Forecasting (TI-STA-05) | 디스크립션이 가리키는 화면 (#0 「TI-STA-05_Skeleton」): tobe 화면 MD에 Skeleton 정의 없음 | |

- Module · Unit 이름: 두 화면에 Module · Unit 이름이 나오지 않음 (`glossary/modules.csv` · `module-units.csv` 대조 해당 없음)
- To-Be 화면 MD 2개(`screens/tobe/statistical-analysis/TI-STA-07-01.md` · `TI-STA-07-02.md`)를 `templates/screen.md` 빈 틀로 만듦 (2026-12-10)

## 뒤 단계용 확인 항목(claude)

| # | 무엇 (절차 4번 순서 3 "뒤 단계로 넘김"의 1 ~ 5) | 관련된 곳 (CID · 디스크립션 번호) | 넘기는 곳 (2단계 / 3단계) | 이어진 번호 (Q · C · 논의 대상 ID / 근거로 풀림) |
| --- | --- | --- | --- | --- |
| 1 | 1. 기능 정의가 안 된 요소: 차트 툴팁(Case 1)에 보이는 값(날짜 · Usage · Cost)이 패널 1-1 · 1-2에는 「총 검사 건수」 · 「항목별 누적 검사 건수」로 적혀 있어 툴팁 내용 정의가 없음 | TI-STA-07-01 #3-5 · Case 1 | 3단계 | C17 · C22 (Tooltip 노출 항목: 기존 Case 1 그림, COMM-5-v Type 4, POL-STA-003 규칙 8) |
| 2 | 1. 기능 정의가 안 된 요소: 조회 기간에 데이터가 하나도 없을 때 차트 · 합계 표에 무엇을 보여 주는지 없음 (Table은 #2-2 「데이터가 0인 경우에도 0」) | TI-STA-07-01 #3 · #3-1 · TI-STA-07-02 #1 · #2-2 | 3단계 | Q2 (Table은 근거로 풀림: POL-STA-003 규칙 6, 실제 값 0이면 0, 데이터가 없으면 '-') |
| 3 | 1. 기능 정의가 안 된 요소: Table 화면에 탭(Usage & Cost Trend) · Chart/Table 선택(Segmented Control) 설명이 없음 (반영 대기 TI-STA-07-02-R04는 Legend · Date Range · [Export]만) | TI-STA-07-02 (번호 없음) | 3단계 | 근거로 풀림 (POL-STA-001 규칙 4 · 5: 첫 번째 Tab 선택, 처음에는 Chart 선택) |
| 4 | 5. 대상 화면에서 찾은 고칠 점: Case 1 케이스 화면 합계 `231 sets(23,100)` · `$2,279(231 box)`가 본 화면 합계 `231 sets(23,100 ea)` · `$2,279`와 다름 | TI-STA-07-01 Case 1 · #3-1 | 3단계 | C18 (오타 · 표기 정리) |
| 5 | 5. 대상 화면에서 찾은 고칠 점: Chart 화면 #3-5 제목 「데이터 뷰 영역(차트 or 테이블)」인데 Chart 화면에는 차트만 있음, #2 Segmented Control Default 「첫번째 탭」 | TI-STA-07-01 #2 · #3-5 | 3단계 | C19 (오타 · 표기 정리) |
| 6 | 4. 요청과 기존 화면이 맞지 않는 곳(기준데이터로 풀릴 수 있음): Legend 품목 · 분류(Case 2 Consumable: Wide Bore Tip · Sample Preparation / Reagent: Nucleic Acid Extraction · PCR)가 기준데이터의 Consumable · Reagent 품목과 같은지 | TI-STA-07-01 #5 · Case 2 · TI-STA-07-02 Legend | 2단계 | C2 · C3 · Q1 · 요청자 확인 Q17 |

## 대상 화면의 반영 대기 항목

| 묶음 (근거) | 화면 (CID) | 항목 ID | 변경 전 | 변경 후 | 반영 / 이번엔 안 함 / 제외 (바꾸지 않음) |
| --- | --- | --- | --- | --- | --- |
| 1 IA 기준 자료 (`ia/change-requests.md` 1 · 3 확정, `ia/ia-screens.csv`) | Usage & Cost Trend - Chart (TI-STA-07-01) · Usage & Cost Trend - Table (TI-STA-07-02) | TI-STA-07-01-R01 · TI-STA-07-02-R01 | IA 화면 이름 "소모품 및 시약 사용량 - Chart / Table" (한국어), 화면 타이틀 "Usage & Cost Trend", Figma 화면 이름 "Statistical Analysis" | IA 중메뉴 이름을 Inventory로, 화면 이름은 Usage & Cost Trend - Chart / Table로 (Figma 기준) — 지금 `ia/ia-screens.csv`는 Inventory > Usage & Cost Trend > Chart / Table로 고쳐져 있음 → Q1 | 반영 (2026-12-10 요청자 답 Q1) |
| 1 IA 기준 자료 | Usage & Cost Trend - Chart (TI-STA-07-01) | TI-STA-07-01-R02 | Figma 경로 "Statistical Analysis > Inventory", IA는 Test Analytics 아래 | 메뉴 구조는 Statistical Analysis > Test Analytics / Instrument / Inventory / Event (Figma 기준) — 지금 `ia/ia-screens.csv`는 고쳐져 있음 → Q2 | 반영 (2026-12-10 요청자 답 Q2) |
| 1 IA 기준 자료 | Usage & Cost Trend - Chart (TI-STA-07-01) | TI-STA-07-01-R08 | #0 "Inventory > Usage history", 참고 "LI-IVT-06-T" (T-IOS 화면) | #0 「Inventory > Usage History」, 「참고 : TI-IVT-06-T」 → Q3 | 반영 (2026-12-10 요청자 답 Q3) |
| 2 정책 (POL-STA-006 규칙 4 · POL-TST-003 규칙 1) | Usage & Cost Trend - Chart (TI-STA-07-01) · Usage & Cost Trend - Table (TI-STA-07-02) | TI-STA-07-01-R03 · TI-STA-07-02-R03 | Chart "(Unit : USD)" 고정, Table "(Unit : count, USD)" · "$" 고정 | 비용 단위에 「통화는 Policy Setting > Cost Setting에서 고른 통화를 따름 (기본값 USD)」, 화면 예시는 기본값 USD 그대로 → Q4 | 반영 (2026-12-10 요청자 답 Q4) |
| 2 정책 (POL-STA-006 규칙 7) | Usage & Cost Trend - Chart (TI-STA-07-01) · Usage & Cost Trend - Table (TI-STA-07-02) | TI-STA-07-01-R04 · TI-STA-07-02-R02 | Chart #5 "검사 항목에 매핑된 … 해당 검사 항목은 비활성화" (TI-STA-04-01에서 복사된 것으로 보임), Table에는 이 조건 없음 | 두 화면 Legend에 「Cost Setting에 단가가 없는 Consumable · Reagent는 Legend에서 고를 수 없도록 비활성」, 화면 예시도 해당 품목 하나를 비활성으로 → Q5 | 반영 (2026-12-10 요청자 답 Q5) |
| 2 정책 (POL-STA-006 규칙 8) | Usage & Cost Trend - Chart (TI-STA-07-01) · Usage & Cost Trend - Table (TI-STA-07-02) | TI-STA-07-01-R06 · TI-STA-07-02-R05 | 사용량 단위 "(Unit : count)", 값은 "231 sets(23,100 ea)" | 디스크립션에 「사용량 단위는 count. 품목별 세부 단위(sets, ea)는 Tooltip · Table에서 보여 줌」, 화면 예시 글자도 그렇게 → Q6 | 반영 (2026-12-10 요청자 답 Q6) |
| 3 기준데이터 · 용어 (`glossary/test-items.csv` · `glossary/terms.csv`) | Usage & Cost Trend - Chart (TI-STA-07-01) | TI-STA-07-01-R07 | "Anyplex™II STI-12 Detection" | Anyplex™ II STI-12 Detection → Q7 | 반영 (2026-12-10 요청자 답 Q7) |
| 3 기준데이터 · 용어 | Usage & Cost Trend - Chart (TI-STA-07-01) | TI-STA-07-01-R11 | "소모품/시약", "첫번째 소모품" | Consumable / Reagent, 첫 번째 Consumable → Q8 | 반영 (2026-12-10 요청자 답 Q8) |
| 4 정책 · 논의 결정 (POL-COM-006, DS-0019) | Usage & Cost Trend - Chart (TI-STA-07-01) · Usage & Cost Trend - Table (TI-STA-07-02) | TI-STA-07-01-R12 · TI-STA-07-02-R06 | [Export] 파일 형식 | [Export] 설명에 「내보내는 파일 형식은 .csv」 (Chart #6에는 이미 「포맷 : .csv」 있음) → Q9 | 반영 (2026-12-10 요청자 답 Q9) |
| 4 정책 · 논의 결정 (POL-COM-006, DS-0019) | Usage & Cost Trend - Chart (TI-STA-07-01) · Usage & Cost Trend - Table (TI-STA-07-02) | TI-STA-07-01-R13 · TI-STA-07-02-R07 | [Export] 「클릭 시 OS 파일 탐색기가 호출되어 사용자가 저장 경로 및 파일명을 지정하여 다운로드」 | 「[Export]를 누르면 웹 브라우저 다운로드로 바로 내려받음 (저장 경로를 고르지 않음, 저장 위치는 브라우저 설정을 따름)」 → Q10 | 반영 (2026-12-10 요청자 답 Q10) |
| 5 점검 발견 (화면 글자 · 디스크립션) | Usage & Cost Trend - Chart (TI-STA-07-01) | TI-STA-07-01-R05 | #5 Default "Consumable 탭 활성화, 첫번째 소모품 선택"인데 화면 예시는 Reagent 드롭다운 "PCR"과 Reagent 제품명 목록 | 기본 화면 예시를 Consumable 탭 · 첫 품목(1000 μL Tip) 선택으로 → Q11 | 반영 (2026-12-10 요청자 답 Q11) |
| 5 점검 발견 | Usage & Cost Trend - Chart (TI-STA-07-01) | TI-STA-07-01-R09 | #2 "Chart 선택 시 꺾은선 그래프로 표출", #3-5는 세로 막대 + 꺾은선 | #2 「Chart 선택 시 Total Usage는 세로 막대, Total Cost는 꺾은선 차트로 표출」 → Q12 | 반영 (2026-12-10 요청자 답 Q12) |
| 5 점검 발견 | Usage & Cost Trend - Table (TI-STA-07-02) | TI-STA-07-02-R04 | Table 화면에 Legend, Date Range, Export 설명 없음 | Table 화면에 Date Range · Legend · [Export] 설명을 넣고 「TI-STA-07-01 #4 · #5 · #6과 같음」 → Q13 | 반영 (2026-12-10 요청자 답 Q13) |
| 6 Claude가 안을 만든 항목 (`대기 (확인 필요)`) | Usage & Cost Trend - Chart (TI-STA-07-01) · Usage & Cost Trend - Table (TI-STA-07-02) | TI-STA-07-01-R10 | #0 "참고 : TI-STA-05_Skeleton" (TI-STA-05는 Test Forecasting, Skeleton 정의 없음) | #0 「최초 진입 후 데이터를 불러오는 동안 Skeleton 노출 (공통 UX 참고 : COMM-5-k Type 2 Skeleton)」 → Q14 | 반영 (2026-12-10 요청자 답 Q14) |

## 근거

**읽은 자료 목록**

| 요건 | 종류 | 자료 (ID · 파일) | 연결 근거 (왜 이 요건과 관련 있나) | 설계에 씀 (O / -) | 쓰는 화면 · 요소 | 설계에 쓸 규칙 (번호 · 문장, `-`면 쓰지 않는 이유) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 정책 | POL-STA-001 | 정책 `cids`에 TI-STA-07-01 · 07-02가 있음 | O | 두 화면 #0 User Type · Skeleton, Chart #1 Tab · #2 Chart / Table | 규칙 2 「Statistical Analysis는 T-IOS에서만 보이며, Service, Admin, User 모두 볼 수 있음.」 / 규칙 4 「… Instrument·Inventory·Event에 들어오면 첫 번째 Tab이 선택됨.」 / 규칙 5 「View는 Chart와 Table 중 하나를 고름. 처음에는 Chart가 선택됨.」 / 규칙 6 「Instrument, Inventory, Event 화면은 처음 들어와 데이터를 불러오는 동안 Skeleton 화면을 보여 줌.」 |
| 1 | 정책 | POL-STA-002 | 정책 `cids`에 TI-STA-07-01 · 07-02가 있음 | O | Chart #4 Date Range (Table은 Q13 답대로 같은 설명) | 정의 「Daily 1일 ~ 90일(3개월), 어제까지, 오늘과 미래 날짜 비활성 / Monthly 1개월 ~ 12개월(1년), 당월까지, 미래 월 비활성, 오늘을 포함한 이후 날짜는 집계하지 않음」 / 규칙 1 「기본값은 Daily, 전일 기준 최근 14일」 / 규칙 2 「Daily에서 Monthly로 바꾸면 고른 일자의 연·월을 기준으로 월 단위로 넓혀 이어받음」 / 규칙 3 「Monthly에서 Daily로 바꾸면 시작월 1일부터 종료월 말일까지로 바꿔 이어받음. 단, … 종료일은 "종료월 말일"과 "어제" 중 이른 날짜임.」 / 규칙 4 「Daily 최대 조회 한도(90일, 종료일 포함)를 넘으면 종료일을 기준으로 거꾸로 세어 최대 90일만 보여 줌」 / 규칙 5 「조회 기간을 바꾸면 화면에 바로 반영함」 |
| 1 | 정책 | POL-STA-003 | 정책 `cids`에 TI-STA-07-01 · 07-02가 있음 | O | 두 화면 Legend · [Export], Chart #3-3 · #3-4 Y축 · #3-5 Tooltip, Table #2 · #2-2 | 정의 「Inventory: Legend 구분 Consumable / Reagent, 기본값 Consumable, 첫 번째 항목 하나 선택」 / 규칙 4 「Usage & Cost Trend의 Legend는 하나만 고르며, 최소 1개가 선택되어 있어야 함 (모두 해제 불가).」 / 규칙 5 「Filter Options를 바꾸면 차트와 표에 바로 반영함.」 / 규칙 6 「Table에서 조회 기간 열이 8개 이상이거나 표 너비가 화면을 넘으면 가로 스크롤을 만듦. … 실제 값이 0이면 생략하지 않고 0으로, 데이터가 없으면 '-'로 보여 줌.」 / 규칙 7 「[Export]를 누르면 화면에 보이는 데이터를 .csv 파일로 내보냄. 파일에는 Legend 설정값, 필터 조건, 집계 결과 등 화면에 보이는 데이터를 모두 담음. 파일 형식과 저장 방식은 POL-COM-006을 따름(T-IOS는 웹 브라우저 다운로드로 바로 내려받음).」 / 규칙 8 「Chart에서 마우스를 올리면 그 시점의 상세 데이터를 Tooltip으로 보여 줌. Y축 최솟값은 0으로 고정함.」 / 규칙 10 「… Legend 항목은 Common UX의 정렬 규칙을 따르고, 정렬 규칙이 없는 항목은 오름차순으로 보여 줌.」 |
| 1 | 정책 | POL-STA-006 | 정책 `cids`에 TI-STA-07-01 · 07-02가 있음 | O | 두 화면 #0 산출식 · 합계 표 · 차트 · 단위 · Legend | 정의 「Usage & Cost Trend: Inventory Usage History와 같은 이력. Instrument가 Consumable·Reagent를 쓰고 폐기한 시점에 Barcode, Usage, Date/Time 단위로 남긴 행 / 단위 사용량, 비용」 (한 줄 단위는 DS-0061 논의 중) / 규칙 4 「Usage & Cost Trend는 사용량 합(Total Usage)을 세로 막대로, 비용 합(Total Cost)을 꺾은선으로 함께 보여 줌. 비용은 Cost Setting에 입력한 단가로 계산하고 통화는 Cost Setting에서 고른 통화를 따름」 / 규칙 7 「Cost Setting에 단가가 없는 Consumable·Reagent는 Legend에서 고를 수 없도록 비활성으로 보여 줌.」 / 규칙 8 「사용량 단위는 count임. 품목별 세부 단위(예: sets, ea)는 Tooltip이나 Table에서 보여 줌.」 |
| 1 | 정책 | POL-TST-003 | 정책 `cids`에 TI-STA-07-01 · 07-02가 있음 | O | 두 화면 비용 단위 | 규칙 1 「통화는 KRW, USD, EUR, GBP 중 하나이며 기본값은 USD임. 통화를 바꾸면 모든 단가 표시에 반영함.」 |
| 1 | 정책 | POL-INV-006 | 정책 `cids`에 TI-STA-07-01 · 07-02가 있음 | O | 두 화면 #0 산출식 | 정의 「Usage History 기록: Instrument가 그 품목을 폐기(Dispose)한 때. 사용 완료, 최대 사용 횟수 초과, Expiration Date 경과로 인한 폐기 모두」 / 규칙 1 「Usage History는 폐기할 때만 기록함. 사용 후 Storage나 Trolley로 반환할 때는 기록하지 않음.」 / 규칙 2 「Unit + Barcode + Usage + Date/Time 단위로 한 줄을 만듦」 (DS-0061) / 규칙 8 「Statistical Analysis의 Usage & Cost Trend는 이 이력을 씀」 |
| 1 | 정책 | POL-COM-006 | 정책 `cids`에 TI-STA-07-01 · 07-02가 있음 | O | 두 화면 [Export] | 규칙 1 「내보내는 파일은 모두 .csv 형식임.」 / 규칙 3 「T-IOS는 [Export]를 누르면 웹 브라우저 다운로드로 바로 내려받음(저장 경로를 고르지 않음). 저장 위치는 브라우저 설정을 따름」 |
| 1 | 정책 | POL-EQP-005 · POL-EQP-010 | POL-STA-001 · 006이 가리킴 | - | | (Run-time · Error Rate 산출이라 Inventory 통계에 쓰이지 않음) |
| 1 | 정책 | POL-STA-005 | POL-STA-002가 가리킴 | - | | (Test Forecasting 정책이라 쓰이지 않음) |
| 1 | 정책 | POL-TST-004 | POL-TST-003이 가리킴 | - | | (추출 장치 할당이라 쓰이지 않음) |
| 1 | 정책 | POL-SYS-004 | POL-COM-006이 가리킴 | - | | (Log 내보내기 · L-IOS 파일 위치라 쓰이지 않음) |
| 1 | 기준 자료 | `policy/permission-matrix.csv` | POL-STA-001 `data`, 0번 User Type 확인 | O | 두 화면 #0 User Type | Statistical Analysis · All: Service O, Admin O, User O, 제품 제한 T-IOS만 (확정). asis `user_type` [Service, Admin, User]와 같음 |
| 1 | 기준 자료 | `glossary/status-values.csv` | POL-STA-003 · 006 `data` | - | | (Inventory 통계 화면에 상태값이 나오지 않음) |
| 1 | 기준 자료 | `glossary/modules.csv` · `module-units.csv` | POL-STA-006 `data` | - | | (화면에 Module · Unit이 나오지 않음) |
| 1 | 기준 자료 | `glossary/consumables.csv` | Legend 품목 (화면 본문 · Case 2) | O | 두 화면 Legend 품목 · 사용량 세부 단위 | 구분 Consumable (UI 표기): Wide Bore Tip · 1000 μL Tip · 300 μL Tip · Empty Standard Tube · MM Tube · PCR Plate · Sealing Film · 96-DWP · Stool Swab / Reagent 전처리 시약: PBS Standard Tube · Saline Standard Tube · Prelyser Standard Tube · PBS Tub · Saline Tub · LB Tub (Prep) / Reagent 추출 시약 제품명: STARMag M96 Kit · STARMag Universal Cartridge Kit. 수량 단위 칸(예 `96 ea/rack`) |
| 1 | 기준 자료 | `glossary/pcr-reagents.csv` | Legend Reagent PCR 제품 (화면 본문 · Case 2) | O | 두 화면 Legend Reagent PCR 제품 | 제품명 (UI 표기) 30종(화면 예시 10종 모두 있음). STI-12는 `Anyplex™II STI-12 Detection`으로 적혀 있음(요청자 확인 Q17). 수량 단위 `100 rxns/set` 등 |
| 1 | 기준 자료 | `glossary/test-items.csv` | 반영 대기 TI-STA-07-01-R07 | O | Legend Reagent PCR 제품 이름 | STI-12 제품명 (UI 표기) 「Anyplex™ II STI-12 Detection」 (요청자 확인 Q17) |
| 1 | 논의 대상 | DS-0019 (종료) | 반영 대기 TI-STA-07-01-R13 · 07-02-R07 | O | 두 화면 [Export] | POL-COM-006 규칙 3으로 반영됨 (위 POL-COM-006 줄) |
| 1 | 논의 대상 | DS-0059 (종료) | `cids`에 TI-STA-07-01 · 07-02 | O | 두 화면 [Export] | POL-STA-003 규칙 7이 이미 고쳐짐 (위 POL-STA-003 줄) |
| 1 | 논의 대상 | DS-0061 (결정 2026-12-10, 이 작업이 만듦) | 2단계 대조 | O | 두 화면 #0 산출식 | 요청자 확인 Q16 답: 「Unit + Barcode + Usage + Date/Time 기준」으로 한 줄을 만듦 (POL-STA-006 정의 바꿀 문장, 5단계에 정책서 반영) |
| 1 | Common UX | COMM-5-k Type 2 Skeleton | 반영 대기 TI-STA-07-01-R10 (요청자 답 Q14) · POL-STA-001 규칙 6 | O | 두 화면 #0 | 조건 「화면 가운데에 아이콘과 안내 문구 노출」 「안내 문구는 Skeleton이 적용되는 화면 공통 Title: Loading data... Sub: Please wait a moment while we load your content.」 |
| 1 | Common UX | COMM-5-v Type 4 Table Tooltip | 관련 자료 없는 요소(Tooltip 보이는 항목) | O | Chart #3-5 Tooltip | 조건 「마우스 아웃(Roll-out) 시 즉시 제거」 「항목 앞 아이콘은 필요할 때만 표시」 |

- Alert · Toast: 두 화면 디스크립션에 Alert · Toast 코드가 없음 (카탈로그 대조 해당 없음)

**관련 자료 없는 영역 · 요소**

| 화면 · 영역 · 요소 | 없는 것 (정책 / 기준데이터) | Common UX Type (COMM 번호 / 없음) | 2단계 처리 (C 번호 · Q 번호 / 3단계 요소 결정으로) |
| --- | --- | --- | --- |
| Usage & Cost Trend - Chart (TI-STA-07-01) #3-2 X축 날짜 라벨이 겹칠 때 | 정책 · 기준데이터 | 없음 (Common UX에 차트 Type 없음) | 3단계 요소 결정으로 |
| Usage & Cost Trend - Chart (TI-STA-07-01) #3-3 · #3-4 Y축 최댓값 (최솟값 0만 POL-STA-003 규칙 8) | 정책 · 기준데이터 | 없음 | 3단계 요소 결정으로 |
| Usage & Cost Trend - Chart (TI-STA-07-01) #3-5 Tooltip에 보이는 항목 (POL-STA-003 규칙 8은 「그 시점의 상세 데이터」만) | 정책 | COMM-5-v Type 4 | 3단계 요소 결정으로 |
| Usage & Cost Trend - Chart (TI-STA-07-01) #3 · #3-1 데이터가 없을 때 차트 · 합계 표 | 정책 · 기준데이터 | 없음 | Q2 |
| 두 화면 Legend Dropdown 분류 이름 (Consumable · Reagent 아래 묶음) | 기준데이터 (consumables.csv 구분은 한국어 원본 시트 이름만) | 없음 | 3단계 요소 결정으로 |

**대조**

| 요건 · 화면 · 요소 | 결과 | 근거 | 다음 |
| --- | --- | --- | --- |
| 요건 1 · 두 화면 #0 User Type | 정책에 있음 | permission-matrix.csv Statistical Analysis All, POL-STA-001 규칙 2 | 3단계에서 정책 ID로 이음 |
| 요건 1 · 두 화면 #0 산출식 한 줄 단위 | 정책을 바꿔야 함 (정책끼리 다름: POL-STA-006 정의 Barcode · Usage · Date/Time ↔ POL-INV-006 규칙 2 Unit + Barcode + Usage + Date/Time) | POL-STA-006 정의, POL-INV-006 규칙 2 · 8 | 정책 수정 범위 1, DS-0061, 요청자 확인 Q16 |
| 요건 1 · 두 화면 #0 Skeleton | 정책에 있음 | POL-STA-001 규칙 6, COMM-5-k Type 2 (반영 대기 R10, Q14) | 3단계에서 반영 대기 값대로 |
| 요건 1 · Chart #1 Tab · #2 Chart / Table 기본값 | 정책에 있음 | POL-STA-001 규칙 4 · 5 | 3단계에서 정책 ID로 이음 |
| 요건 1 · Chart #3 · #3-1 · #3-5 차트 모양 · 합계 | 정책에 있음 | POL-STA-006 규칙 4 (#2 글은 반영 대기 R09) | 3단계에서 정책 ID로 이음 |
| 요건 1 · Chart #3-3 · #3-4 Y축 최솟값 0, #3-5 Tooltip | 정책에 있음 | POL-STA-003 규칙 8 | 3단계에서 정책 ID로 이음 |
| 요건 1 · 두 화면 비용 통화 · 사용량 단위 · 단가 없는 품목 비활성 | 정책에 있음 (기존 화면과 다른 곳은 반영 대기 R03 · R04 · R06, 1단계 답 Q4 · Q5 · Q6) | POL-STA-006 규칙 4 · 7 · 8, POL-TST-003 규칙 1 | 3단계에서 반영 대기 값대로 |
| 요건 1 · Chart #4 Date Range 기간 · 기본값 · Daily → Monthly | 정책에 있음 | POL-STA-002 정의 · 규칙 1 · 2 · 5 | 3단계에서 정책 ID로 이음 |
| 요건 1 · Chart #4 Date Range Monthly → Daily 바꿀 때 종료일 · 90일 | 기존 화면이 정책과 다름 (기존: 종료월 말일까지, 넘으면 종료월 말일 기준 역산) | POL-STA-002 규칙 3 · 4 | C1 |
| 요건 1 · 두 화면 Legend 기본값 · 하나만 · 최소 1개 | 정책에 있음 | POL-STA-003 정의 · 규칙 4 | 3단계에서 정책 ID로 이음 |
| 요건 1 · 두 화면 Legend 항목 순서 | 기존 화면이 정책과 다름 (기존: 오름차순이 아닌 원본 순서) | POL-STA-003 규칙 10 | C2 |
| 요건 1 · 두 화면 Legend Consumable 탭 Sample Preparation 묶음 | 기존 화면이 정책과 다름 (기준데이터에서 PBS · Saline · Prelyser Standard Tube, PBS · Saline Tub, LB Tub (Prep)는 Reagent 전처리 시약) | `glossary/consumables.csv` 구분 | C3 |
| 요건 1 · 두 화면 Legend ASL Standard Tube | 기준데이터에 없음 | `glossary/consumables.csv`에 없음 | Q1 |
| 요건 1 · 두 화면 Legend Reagent PCR 제품 STI-12 이름 | 기준데이터끼리 다름 (test-items.csv 「Anyplex™ II STI-12 Detection」 ↔ pcr-reagents.csv 「Anyplex™II STI-12 Detection」) | `glossary/test-items.csv`, `glossary/pcr-reagents.csv` | 요청자 확인 Q17 (예외) |
| 요건 1 · 두 화면 [Export] | 정책에 있음 (기존 화면과 다른 곳은 반영 대기 R12 · R13 · 07-02-R06 · R07, 1단계 답 Q9 · Q10) | POL-STA-003 규칙 7, POL-COM-006 규칙 1 · 3 | 3단계에서 반영 대기 값대로 |
| 요건 1 · Table #2 가로 스크롤 · #2-2 0 표시 | 정책에 있음 | POL-STA-003 규칙 6 | 3단계에서 정책 ID로 이음 |
| 요건 1 · Table #2-2 데이터가 없을 때 | 정책에 있음 (기존 디스크립션에 없던 설명을 더함: '-') | POL-STA-003 규칙 6 | 3단계 (`reference-rules/description.md` 5절) |
| 요건 1 · Chart #3-5 Tooltip 사라짐 | Common UX 동작과 같음 (기존 디스크립션에 없음) | COMM-5-v Type 4 | 3단계 (설계에 쓸 규칙) |

**정책 수정 범위**

| # | 바꿈 / 더함 | 정책 ID · 규칙 (또는 기준 자료) | 변경 전 | 변경 후 (안) | 논의 대상 |
| --- | --- | --- | --- | --- | --- |
| 1 | 바꿈 | POL-STA-006 정의 Usage & Cost Trend 산출 기준 | 「Inventory Usage History와 같은 이력. Instrument가 Consumable·Reagent를 쓰고 폐기한 시점에 Barcode, Usage, Date/Time 단위로 남긴 행」 | 「Inventory Usage History와 같은 이력(POL-INV-006 규칙 2). Instrument가 Consumable·Reagent를 쓰고 폐기한 시점에 Unit, Barcode, Usage, Date/Time 단위로 남긴 행」 | DS-0061 |

**용어 목록**

| 원래 표현 | 표준어 | 어디서 | 새 용어면 처리 | 찾은 때 (2단계 / 3단계) |
| --- | --- | --- | --- | --- |
| 소모품 | Consumable | TI-STA-07-01 #0 · #3 · #5 제목 · #5 Default, TI-STA-07-02 #0 · #2 (반영 대기 TI-STA-07-01-R11) | | 2단계 |
| 시약 | Reagent | TI-STA-07-01 #0 · #3 · #5 제목, TI-STA-07-02 #0 · #2 (반영 대기 TI-STA-07-01-R11) | | 2단계 |
| 툴팁 | Tooltip | TI-STA-07-01 #3-5 | | 2단계 |
| 팝업 | Popup | TI-STA-07-01 #3-5 · Case 1 패널 1 | | 2단계 |
| 탭 | Tab | TI-STA-07-01 #1 Default · #4 Default 「Daily 탭」 · #5 Default 「Consumable 탭」 (#2 「첫번째 탭」은 Segmented Control이라 Tab이 아님, 뒤 단계용 확인 항목 5) | | 2단계 |
| 표출 | 노출 | TI-STA-07-01 #0 · #2 · #3 · #3-1 · #3-2 · #3-3 · #3-4 · #3-5 · Case 1 패널, TI-STA-07-02 #1 · #2 · #2-1 · #2-2 | | 2단계 |
| 디폴트 | Default | TI-STA-07-01 #1 (취소선 줄) | | 2단계 |

## 설계

### 화면별 작업
| T · L 한 쌍 | 따른 케이스 | 요건 번호 | 섹션 | 기획 프레임 | 상태 · 케이스 프레임 |
| --- | --- | --- | --- | --- | --- |
| Usage & Cost Trend - Chart (TI-STA-07-01) · L 없음 | 3 | 1 | [5798:75](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5798-75) | [5798:76](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5798-76) | 그림 (2026-12-10) · Case [5808:444](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5808-444) |
| Usage & Cost Trend - Table (TI-STA-07-02) · L 없음 | 3 | 1 | [5810:1052](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5810-1052) | [5810:1053](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5810-1053) | 그림 (2026-12-10) · 케이스 없음 (TI-STA-07-01/Case > Case 2 참고) |

### 컴포넌트 없이 그린 요소
| 요소 이름 (종류) | 하는 일 | 쓴 곳 (CID · 디스크립션 번호) | 어디서 (후보 ID 또는 작업 기록 · CID / 신규로 만듦 / 기존 화면에서 따옴) | 원본 요약 (기존 화면에서 따옴만: 크기 · 모서리 · 줄 × 칸 · 도형 · 글자 · 인스턴스) | Figma 링크 |
| --- | --- | --- | --- | --- | --- |
| 콘텐츠 영역 바탕 (바탕 도형, 데이터 없는 틀) | 화면 콘텐츠 영역 회색 바탕 | TI-STA-07-01 · TI-STA-07-02 화면 전체 | 기존 화면에서 따옴 | 1701×983 · 모서리 0 · 칠 #E9EDF4 · 도형 1 | [5798:77](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5798-77) · [5810:1054](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5810-1054) |
| 데이터 영역 바탕 (영역 틀, 데이터 없는 틀) | 차트 · 표 영역 흰 바탕 | TI-STA-07-01 #1 ~ #3, TI-STA-07-02 #1 ~ #2 | 기존 화면에서 따옴 | 1285×785 · 모서리 0 · 칠 #FFFFFF · 테두리 #E5E7EB · 도형 1 | [5798:78](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5798-78) · [5810:1055](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5810-1055) |
| 조회 영역 바탕 (영역 틀, 데이터 없는 틀) | Date Range · Legend 영역 흰 바탕 | TI-STA-07-01 #4 · #5, TI-STA-07-02 #3 · #4 | 기존 화면에서 따옴 (안의 Square · Dropdown Date · Dropdown · Circle Radio Button은 Common UX로 다시 그림) | 360×785 · 모서리 0 · 칠 #FFFFFF · 안쪽 틀 2(Date Range 300×117 · Legend 300×477) | [5799:376](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5799-376) · [5810:1469](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5810-1469) |
| 제목 아래 구분선 (선, 데이터 없는 틀) | 화면 Tab 아래 구분 | TI-STA-07-01 · TI-STA-07-02 화면 Tab | 기존 화면에서 따옴 | 1655×1 · 칠 #D2DBE4 (원본 Group 1984081083 안 선, Tab은 Tab/Underline으로 다시 그림) | [5798:80](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5798-80) · [5810:1059](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5810-1059) |
| 화면 제목 · 영역 제목 (글자) | Inventory · Usage & Cost Trend · Date Range · Legend 제목 | TI-STA-07-01 · TI-STA-07-02 | 기존 화면에서 따옴 | 글자 4 (1줄씩, Inter로) · Common UX에 없음 (화면 · 영역 제목, COMM-5-o Title 영역 고정은 컴포넌트 없음) | [5798:79](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5798-79) · [5810:1056](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5810-1056) |
| 차트 범례 (범례) | Usage(막대) · Cost(꺾은선) 표시 | TI-STA-07-01 #3-5 | 기존 화면에서 따옴 · Common UX에 없음 (차트 · 범례 Type 없음) | 180×41 · 모서리 10 · 틀 2 · 사각 2 · 원 1 · 그룹 1 · 글자 2(9자) | [5798:82](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5798-82) |
| 사용량 · 비용 차트 (막대 + 꺾은선 차트) | 일자별 Usage(막대) · Cost(꺾은선)와 좌우 눈금 | TI-STA-07-01 #3-3 · #3-4 · #3-5 | 기존 화면에서 따옴 · Common UX에 없음 (차트 Type 없음) | 1230×527 · 눈금 줄 6(틀 6 · 선 6) · 막대 7 · 꺾은선 1 + 점 7 · 글자 12(원본 42자 → 32자, 왼쪽 눈금 5000 ~ 1000 → 50 ~ 10은 변경 확인 C6) | [5798:93](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5798-93) |
| 날짜 축 (글자 줄) | 차트 아래 일자 | TI-STA-07-01 #3-2 | 기존 화면에서 따옴 · Common UX에 없음 (차트 Type 없음) | 1066×17 · 글자 7(35자) | [5798:135](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5798-135) |
| 단위 글 (글자) | 사용량 · 비용 단위 | TI-STA-07-01 #3, TI-STA-07-02 #2 | 기존 화면에서 따옴 · Common UX에 없음 (단위 표기 Type 없음) | 글자 1줄씩 3(12 · 14 · 19자), 글꼴을 Inter로 바꿔 폭 54 → 57 · 60 → 63 (결정표 3-3) | [5798:91](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5798-91) · [5798:92](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5798-92) · [5810:1058](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5810-1058) |
| 영역 점선 표시 (기획 표시, 데이터 없는 틀) | 번호가 가리키는 영역 표시 | TI-STA-07-01 #1 · #3-2 · #3-3 · #3-4 · #3-5, TI-STA-07-02 #2-1 · #2-2 | 기존 화면에서 따옴 | 테두리 #3242FF 점선 · 모서리 0. TI-STA-07-01 5개(48×197 · 59×545 · 1100×47 · 59×545 · 1108×527), TI-STA-07-02 2개(1238×49 · 1238×96 → 머리 행을 Table/Header Cell 높이에 맞춰 1238×36 · 1238×96, 결정표 3-1 ①) | [5798:143](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5798-143) · [5810:1060](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5810-1060) |
| Legend 품목 이름 (글자, Radio 옆 글) | Legend 품목 이름 | TI-STA-07-01 #5 · Case 2, TI-STA-07-02 #4 | 기존 화면에서 따옴 (선택 표시는 Circle Radio Button으로 다시 그림) · Circle Radio Button은 버튼만 있어 옆 글을 담지 못함 | 글자 1줄 · 품목마다 1 (원본 Check Box 안 글 151×17) | [5799:469](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5799-469) · [5810:1557](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5810-1557) |
| Case 1 화면 조각 (케이스 조각의 이미지, 데이터 없는 틀) | Tooltip이 뜨는 화면을 줄여 보임 | TI-STA-07-01/Case Case 1 | 기존 화면에서 따옴 · Tab/Filled Container로 바꿀 여지: Option Switch(Chart · Table) · Table/Header Cell · Table/Cell로 바꿀 여지: Reagent Information 합계 표 | 1257×675 · 글자 84(848자 → 843자, 변경 확인 C8 · C18) · 사각 37 · 원 6 · 벡터 44 · 틀 153 · 그룹 13 · 인스턴스 51 (합계 칸 2개는 원본과 같은 Table/Filled Table Cell) | [5808:451](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5808-451) |
| Case 1 기준 세로선 (점선, 데이터 없는 틀) | Tooltip을 가리키는 세로 점선 | TI-STA-07-01/Case Case 1 | 기존 화면에서 따옴 | 0×300 · 벡터 1 · 점선 #5F666E | [5808:710](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5808-710) |

### 근거로 풀린 것
| 질문 | 푼 근거 |
| --- | --- |
| 두 화면 Legend Reagent 분류 Dropdown 이름 (관련 자료 없는 요소) | COMM-4-b(2/5) 시약 태그: Pretreatment = Sample Preparation, Extraction = Nucleic Acid Extraction, PCR = PCR (기존 원본 Case 2 Dropdown 글과 같음) |
| Legend 항목 순서 (C2 「Common UX 정렬 규칙」) | COMM-4-b(3/5): Consumable은 목록형(96-DWP → PCR Plate → 1000 μL Tip → 300 μL Tip → Wide Bore Tip → Empty Standard Tube → MM Tube → Sealing Film → Stool Swab), Reagent는 Product Name만 보이는 목록이라 Product Name 오름차순 |
| Table 화면에 Tab · Segmented Control 설명이 없음 (뒤 단계용 확인 항목 3) | POL-STA-001 규칙 4 · 5. 기존 원본처럼 번호 없이 둠 (TI-STA-07-01 (1) · (2)에 설명) |

### 찾은 것
- 화면 MD (2026-12-10): 두 화면 To-Be MD를 asis에서 새로 씀. 번호는 asis 그대로(Chart 0 ~ 6, Table 0 ~ 2-2), Table에 반영 대기 TI-STA-07-02-R04(Q13)로 3 Date Range · 4 Legend · 5 [Export]를 끝 번호 다음으로 더함(C14)
- 원본 케이스와 화면 MD 요약이 다른 곳: asis 화면 MD 케이스 절은 Case 2 「4-1 Consumable 선택 시」 아래에 Wide Bore Tip · Sample Preparation 두 묶음이 있다고 적었으나, asis Figma(3543:463701 · 3543:463754)는 Consumable 목록 9개(묶음 · Dropdown 없음)이고 Sample Preparation은 「4-2 Reagent 선택 시」의 Dropdown 첫 묶음임. 2단계 C3 「기존 화면」 칸이 이 요약에서 나옴 → 요청자 확인 Q19
- 규칙에 없어 판단한 곳: 기본 화면 예시(C6) 첫 품목은 1단계 Q11의 괄호 「1000 μL Tip」이 아니라 C2 순서(COMM-4-b(3/5) 목록형)의 첫 품목 96-DWP로 그림. 96-DWP는 낱개 입고(`1 ea`)라 사용량 세부 단위를 `{수량} ea`로(COMM-4-b(5/5)), 일별 값은 asis 비율 그대로(17 ~ 50 ea), 좌측 Y축 눈금 50 ~ 0
- 규칙에 없어 판단한 곳: 반영 대기 R09 변경 후 글의 「표출」은 용어 목록대로 「노출」로 씀
- 규칙에 없어 판단한 곳: Case 2 노란 띠 번호 「4-1 · 4-2」는 asis 원본 글 그대로 둠(K3-1, 기존 Legend 번호 4의 흔적으로 보임). Case 1 asis 케이스 패널(1 · 1-1 · 1-2)은 조각에 번호 표시가 없어 노란 띠 설명에 `번호. 내용`으로 옮김. 패널 글의 「검사 건수」는 이 화면 Tooltip 그림(Usage · Cost)대로 고침(C22)
- 규칙에 없어 판단한 곳: Case 1 화면 조각 · TI-STA-07-02 Legend의 PCR 목록은 C2 순서로 바꾸며 선택 표시는 asis처럼 첫 줄에 둠
- 마무리 확인 (2026-12-10, 이어 받은 세션): Case 1 조각의 합계 칸 2개가 연결이 끊긴 틀이었음 → 원본과 같은 Table/Filled Table Cell 인스턴스로 다시 넣음(원본 배율 · Inter Medium · 가운데 정렬). 그 밖의 따온 요소는 원본 요약과 같음(차트 글자 수는 C6, Case 1 글자 수는 C8 · C18 차이)
- 규칙에 없어 판단한 곳: TI-STA-07-02 C24 라벨은 번호 표시 2-2의 오른쪽 · 왼쪽 · 위 · 아래 모두 5px 안에서 글을 가려 오른쪽에 둠(「Usage」 글을 조금 가림, `reference-rules/description.md` 5절)
- 용어 점검 (2026-12-10): TI-STA-07-01 #1 「첫번째 Tab」 → 「첫 번째 Tab」(띄어쓰기, C20에 더함). 「공통 UX 참고」 줄 · Case 2 제목 「유형별」(원본 케이스 제목, 케이스라는 뜻 아님)은 바꾸지 않음. 용어 목록에 없던 말 없음
- 기계 검사 (2026-12-10): C1 ~ C19 · C3-1 ~ C3-6 통과. 패널 글은 화면 MD와 번호마다 같음. 질문 대기 Q4가 Figma에만 있어 이 표에 더함(C6). 반영 대기 값이 그대로 들어간 C4 · C5 · C7 ~ C15는 `맞음 (기계 검사)`(C14). Case 1 조각의 remote 인스턴스 29종은 원본(asis)과 같은 컴포넌트이고 이 파일에 같은 키의 원본이 없음
- 4단계 절차 1번 (2026-12-10): 답 반영 Q1 ~ Q4 · C26 ~ C29 더함, C3은 Q19 답으로 지움. 사용자 확인 라벨 13개와 두 화면의 사용자 확인 목록을 모두 지움(풀림). Q4 Consumable / Reagent는 Tab/Underline M(`1972:15912` 원본 Active · Inactive, Legend 폭 300에 두 칸 FILL)으로, Daily / Monthly는 Square 그대로. Case 1 화면 조각(기존 화면 축소 이미지)은 그대로 둠. TI-STA-07-02 합계 · 표 값(231 sets(23,100 ea) 등)은 그대로(LB Tub (Prep) 100 rxns/set과 수가 맞음). Chart 패널이 48 늘어 기획 프레임 2096 → 2144, Case 프레임을 48 내리고 섹션 높이를 맞춤
- 기계 검사 (2026-12-10, 4단계 절차 1번): 고친 TI-STA-07-01 · TI-STA-07-02 · TI-STA-07-01/Case에 C1 ~ C19 · C3-1 ~ C3-6 통과 (글자 넘침 없음, 패널 = 프레임 높이, 라벨 · 목록 0, Tab 인스턴스 연결 유지, 번호 표시 세로 고정 위)
- 언어셋 미리 대조 (2026-12-10, 절차 4번에서 물을 것 찾기): 두 화면 화면 표기 글자 모두 언어셋 DB에 같은 글자가 있음(`{n} sets({m} ea)`만 없음). 비슷한 글자 · 번역이 다른 글자 없음 → 절차 4번에서 물을 것 없음

## 질문 대기

| 번호 (Q) | 질문 | 관련된 곳 (CID · 디스크립션 번호) | 논의 대상 | T · L 같음 | 풀린 날 · 어떻게 |
| --- | --- | --- | --- | --- | --- |
| Q1 | Legend Reagent 전처리 품목에 ASL Standard Tube를 둘지 (기준데이터 `glossary/consumables.csv`에 없음, 기존 원본 Case 2 Sample Preparation 묶음에 있음). 먼저 그림: 기존 (C3으로 옮긴 전처리 품목과 함께 둠) | Usage & Cost Trend - Chart (TI-STA-07-01) #5 · Case 2, Usage & Cost Trend - Table (TI-STA-07-02) Legend | | T 단독 | 뺌 (2026-12-10, 정다예) — Legend Reagent Sample Preparation 목록에서 ASL Standard Tube를 뺌 → C26 |
| Q2 | 조회 기간에 데이터가 하나도 없을 때 차트 · 합계 표에 무엇을 보여 줄지 (정책 · 기준데이터 · Common UX에 없음, Table은 POL-STA-003 규칙 6 「데이터가 없으면 '-'」). 먼저 그림: 기존 (디스크립션에 적지 않음) | Usage & Cost Trend - Chart (TI-STA-07-01) #3 · #3-1 | | T 단독 | 합계 '-' · 차트 빈 축 (2026-12-10, 정다예) — #3-1 「데이터가 없으면 '-'로 노출」, #3-5 「데이터가 없으면 눈금만 노출」 → C27 |
| Q3 | Legend에서 Reagent Tab을 고를 때 분류 Dropdown의 기본값과 선택되는 품목 (기존 원본 · 정책 · Common UX에 없음, POL-STA-003 정의는 Legend 기본값 Consumable · 첫 번째 항목만). 먼저 그림: 기존 (TI-STA-07-02는 PCR, Case 2는 분류마다) | Usage & Cost Trend - Chart (TI-STA-07-01) #5, Usage & Cost Trend - Table (TI-STA-07-02) #4 | | T 단독 | 첫 분류 · 첫 품목 (2026-12-10, 정다예) — #5 Default에 Reagent Tab 선택 시 첫 번째 분류(Sample Preparation)의 첫 번째 Reagent 선택, TI-STA-07-02 Legend 예시를 Sample Preparation · LB Tub (Prep) 선택으로 → C28 |
| Q4 | Daily / Monthly · Consumable / Reagent를 Square Button M(고른 것 Filled, 나머지 Outlined)으로 그려도 되는지 (Square 크기 규칙에 맞는 자리 없음, 기존 화면과 같은 Square). 먼저 그림: Square Size M | Usage & Cost Trend - Chart (TI-STA-07-01) #4 · #5, Usage & Cost Trend - Table (TI-STA-07-02) #3 · #4 | | T 단독 | Daily / Monthly는 Square 그대로, Consumable / Reagent는 선택에 따라 아래 데이터가 달라지므로 다른 형태로 (2026-12-10, 정다예) — COMM-5-s 가르는 법(서로 다른 콘텐츠 영역을 바꾸면 Underline Tab)대로 Tab/Underline M으로 → C29 |

## 변경 확인

| 번호 (C) | 기존 화면 | 바꿔 그린 것 | 화면 표기 글자 (기존 → 새) | 관련된 곳 (CID · 디스크립션 번호) | 근거 | T · L 같음 | 업데이트 메모 (O / -) | 확인한 날 · 답 (맞음 / 되돌림) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| C1 | Monthly → Daily로 바꾸면 시작월 1일 ~ 종료월 말일로 바꾸고, 90일을 넘으면 종료월 말일 기준으로 역산 | 종료일은 종료월 말일과 어제 중 이른 날짜, 90일(종료일 포함)을 넘으면 종료일 기준으로 거꾸로 세어 90일만 | | Usage & Cost Trend - Chart (TI-STA-07-01) #4 (Table은 요청자 답 Q13대로 같은 설명) | POL-STA-002 규칙 3 · 4 | T 단독 | O | 맞음 (2026-12-10) |
| C2 | Legend 품목을 기존 원본 순서로(1000 μL Tip · 300 μL Tip · Empty Standard Tube · 96-DWP …) | Legend 항목을 Common UX 정렬 규칙대로, 정렬 규칙이 없으면 오름차순으로 | | Usage & Cost Trend - Chart (TI-STA-07-01) #5 · Case 2, Usage & Cost Trend - Table (TI-STA-07-02) Legend | POL-STA-003 규칙 10 | T 단독 | O | 맞음 (2026-12-10) |
| C3 | Consumable 탭 Sample Preparation 묶음에 PBS Standard Tube · Saline Standard Tube · ASL Standard Tube · Prelyser Standard Tube · PBS Tub · Saline Tub · LB Tub (Prep) | 기준데이터에서 Reagent(전처리 시약)인 PBS Standard Tube · Saline Standard Tube · Prelyser Standard Tube · PBS Tub · Saline Tub · LB Tub (Prep)를 Reagent 탭으로 옮김 (ASL Standard Tube는 Q1) | | Usage & Cost Trend - Chart (TI-STA-07-01) #5 · Case 2, Usage & Cost Trend - Table (TI-STA-07-02) Legend | `glossary/consumables.csv` 구분 | T 단독 | - | 지움 (2026-12-10, 요청자 확인 Q19 — 기존 Figma Case 2에서도 이미 Reagent Tab Sample Preparation 묶음에 있어 바뀐 것 없음. 라벨 · 목록 · 업데이트 메모에서 뺌) |
| C4 | 비용 단위 「(Unit : USD)」 · 「$」 고정 | 「비용 통화는 Policy Setting > Cost Setting에서 고른 통화를 따름 (기본값 USD)」, 화면 예시는 USD 그대로 | | TI-STA-07-01 #3 · #3-4, TI-STA-07-02 #2 | POL-TST-003 규칙 1, TI-STA-07-01-R03 · 07-02-R03 (요청자 답 Q4) | T 단독 | O | 맞음 (기계 검사, 2026-12-10) |
| C5 | Legend 「검사 항목에 매핑된 … 해당 검사 항목은 비활성화」, Table 화면은 조건 없음 | 두 화면 Legend 「Cost Setting에 단가가 없는 Consumable · Reagent는 Legend에서 고를 수 없도록 비활성」, Chart 화면 예시 Sealing Film 비활성 | | TI-STA-07-01 #5, TI-STA-07-02 #4 | POL-STA-006 규칙 7, TI-STA-07-01-R04 · 07-02-R02 (요청자 답 Q5) | T 단독 | O | 맞음 (기계 검사, 2026-12-10) |
| C6 | 기본 화면 예시 Reagent · PCR 목록 (Allplex™ Respiratory Panel 1 선택), 합계 231 sets(23,100 ea) · $2,279, 좌측 Y축 5000 ~ 0 | Consumable Tab · 첫 품목 96-DWP 선택 (C2 순서), 합계 231 ea · $2,272, 좌측 Y축 50 ~ 0 (96-DWP는 낱개 입고 `{수량} ea`) | 231 sets(23,100 ea) → 231 ea · $2,279 → $2,272 · 5000 · 4000 · 3000 · 2000 · 1000 → 50 · 40 · 30 · 20 · 10 | TI-STA-07-01 #3-1 · #3-3 · #5 | POL-STA-003 정의 (기본값 Consumable, 첫 번째 항목), COMM-4-b(3/5) · (5/5), TI-STA-07-01-R05 (요청자 답 Q11) | T 단독 | O | 맞음 (2026-12-10) |
| C7 | 사용량 단위 「(Unit : count)」만 | 「사용량 단위는 (Unit : count), 품목별 세부 단위(sets, ea)는 Tooltip이나 Table에서 노출」 | | TI-STA-07-01 #3, TI-STA-07-02 #2 | POL-STA-006 규칙 8, TI-STA-07-01-R06 · 07-02-R05 (요청자 답 Q6) | T 단독 | O | 맞음 (기계 검사, 2026-12-10) |
| C8 | Legend 「Anyplex™II STI-12 Detection」 | 「Anyplex™ II STI-12 Detection」 | Anyplex™II STI-12 Detection → Anyplex™ II STI-12 Detection | TI-STA-07-01 Case 1-1 · Case 2 4-2, TI-STA-07-02 #4 | `glossary/test-items.csv`, TI-STA-07-01-R07 (요청자 답 Q7 · Q17) | T 단독 | O | 맞음 (기계 검사, 2026-12-10) |
| C9 | #0 「Inventory > Usage history」, 「참고 : LI-IVT-06-T」 | #0 「Inventory > Usage History」, 「화면 참고 : TI-IVT-06-T」 | | TI-STA-07-01 #0, TI-STA-07-02 #0 | `ia/ia-screens.csv`, TI-STA-07-01-R08 (요청자 답 Q3) | T 단독 | - | 맞음 (기계 검사, 2026-12-10) |
| C10 | #2 「Chart 선택 시 꺾은선 그래프로 표출」 | #2 「Chart 선택 시 Total Usage는 세로 막대, Total Cost는 꺾은선 차트로 노출」 | | TI-STA-07-01 #2 | TI-STA-07-01-R09 (요청자 답 Q12) | T 단독 | - | 맞음 (기계 검사, 2026-12-10) |
| C11 | #0 「참고 : TI-STA-05_Skeleton」 | #0 「최초 진입 후, 데이터를 불러오는 동안 Skeleton 노출」, 공통 UX 참고 COMM-5-k | | TI-STA-07-01 #0, TI-STA-07-02 #0 | POL-STA-001 규칙 6, COMM-5-k Type 2, TI-STA-07-01-R10 (요청자 답 Q14) | T 단독 | - | 맞음 (기계 검사, 2026-12-10) |
| C12 | 디스크립션 「소모품/시약」 · 「첫번째 소모품」 | Consumable/Reagent · 첫 번째 Consumable | | TI-STA-07-01 #0 · #3 · #5, TI-STA-07-02 #0 · #2 · #4 | `glossary/terms.csv`, TI-STA-07-01-R11 (요청자 답 Q8) | T 단독 | - | 맞음 (기계 검사, 2026-12-10) |
| C13 | [Export] 「OS 파일 탐색기가 호출되어 사용자가 저장 경로 및 파일명을 지정하여 다운로드」, Table 화면은 설명 없음 | 두 화면 [Export] 「클릭 시 웹 브라우저 다운로드로 바로 내려받음 (저장 경로를 고르지 않음, 저장 위치는 브라우저 설정을 따름)」 · 「포맷 (Format) : .csv」 | | TI-STA-07-01 #6, TI-STA-07-02 #5 | POL-COM-006 규칙 1 · 3, DS-0019, TI-STA-07-01-R12 · R13 · 07-02-R06 · R07 (요청자 답 Q9 · Q10) | T 단독 | O | 맞음 (기계 검사, 2026-12-10) |
| C14 | Table 화면에 Date Range · Legend · [Export] 설명 없음 | Table 화면에 (3) · (4) · (5) 번호와 「TI-STA-07-01 (4) · (5) · (6)과 같음」 | | TI-STA-07-02 #3 · #4 · #5 | TI-STA-07-02-R04 (요청자 답 Q13) | T 단독 | - | 맞음 (기계 검사, 2026-12-10) |
| C15 | 패널 화면 「Statistical Analysis」 | 패널 화면 「Usage & Cost Trend - Chart」 · 「Usage & Cost Trend - Table」 | | TI-STA-07-01 · TI-STA-07-02 패널 화면 정보 | `ia/ia-screens.csv`, TI-STA-07-01-R01 · 07-02-R01 (요청자 답 Q1) | T 단독 | - | 맞음 (기계 검사, 2026-12-10) |
| C16 | #0 「Barcode + Usage+Date/Time 기준 Row 생성」 | #0 「Unit + Barcode + Usage + Date/Time 기준 Row 생성」 | | TI-STA-07-01 #0, TI-STA-07-02 #0 | DS-0061 (결정, 요청자 확인 Q16), POL-INV-006 규칙 2 | T 단독 | O | 맞음 (2026-12-10) |
| C17 | #3-5 Tooltip 노출 항목 없음 (Case 1 그림에만 있음) | #3-5 「Tooltip 노출 항목 : 날짜, Usage(품목별 세부 단위), Cost」, 공통 UX 참고 COMM-5-v | | TI-STA-07-01 #3-5 | 뒤 단계용 확인 항목 1, 기존 Case 1 그림, COMM-5-v Type 4 | T 단독 | - | 맞음 (기존 화면, 2026-12-10) |
| C18 | Case 1 조각 합계 「231 sets(23,100)」 · 「$2,279(231 box)」 | 본 화면(기존 원본) 합계와 같게 「231 sets(23,100 ea)」 · 「$2,279」 | 231 sets(23,100) → 231 sets(23,100 ea) · $2,279(231 box) → $2,279 | TI-STA-07-01 Case 1-1 | 뒤 단계용 확인 항목 4 | T 단독 | - | 맞음 (오타, 2026-12-10) |
| C19 | #3-5 제목 「데이터 뷰 영역(차트 or 테이블)」, #2 Default 「첫번째 탭을 기본 선택」 | #3-5 「데이터 뷰 영역(차트)」, #2 Default 「Chart를 기본 선택」 | | TI-STA-07-01 #2 · #3-5 | 뒤 단계용 확인 항목 5 (Chart 화면에는 차트만 있음, POL-STA-001 규칙 5) | T 단독 | - | 맞음 (오타, 2026-12-10) |
| C20 | 디스크립션 「표출 · 툴팁 팝업 · 탭」, 「Usage+Date/Time」 · 「선택되어야함」 · #1 「첫번째 탭」 | 노출 · Tooltip · Tab, 「Usage + Date/Time」 · 「선택되어야 함」 · 「첫 번째 Tab」 (용어 목록 · 띄어쓰기) | | 두 화면 디스크립션 · TI-STA-07-01 Case 1 | `glossary/terms.csv` (용어 목록) | T 단독 | - | 맞음 (오타, 2026-12-10) |
| C21 | #1 취소선 「동작」 · 「활성 탭 변경 시, 각 Tab의 디폴트 세팅 값으로 재로딩」 · 「단일 선택, 다른 항목 선택 시 기존 활성화된 항목은 비활성화」 | 제거된 문구 3개 지움 (기존 디스크립션에서 이미 지운 기능) | | TI-STA-07-01 #1 (사용자 확인 목록 0번) | `flow/3-design-case3.md` 결정표 3-2 | T 단독 | - | 맞음 (2026-12-10) |
| C22 | Case 1 패널 1-1 · 1-2 「선택된 검사 항목들의 … 총 검사 건수」 · 「항목별 누적 검사 건수」 | Case 1 설명 1-1 「호버된 해당 일자 또는 월 정보 노출」, 1-2 「해당 시점의 Usage(품목별 세부 단위), Cost 수치 노출」 | | TI-STA-07-01 Case 1-1 | 기존 Case 1 Tooltip 그림 (01-05 · Usage · Cost), 뒤 단계용 확인 항목 1 | T 단독 | - | 맞음 (기존 화면, 2026-12-10) |
| C23 | #5 Reagent 분류 Dropdown 설명 없음 (Case 2 그림에만 있음) | #5 「Reagent Tab 선택 시 분류 Dropdown 노출」, 드롭다운 리스트 항목 Sample Preparation, Nucleic Acid Extraction, PCR | | TI-STA-07-01 #5 | 기존 Case 2 그림, COMM-4-b(2/5) 시약 태그 | T 단독 | - | 맞음 (기존 화면, 2026-12-10) |
| C24 | Table #2-2 데이터가 없을 때 설명 없음 | #2-2 「데이터가 없으면 '-'로 노출」 | | TI-STA-07-02 #2-2 | POL-STA-003 규칙 6 (2단계 대조) | T 단독 | O | 맞음 (2026-12-10) |
| C25 | Table 합계 Total Cost 「$2,279」 (Cost 행 합계 $2,272와 다름) | Total Cost 「$2,272」 | $2,279 → $2,272 | TI-STA-07-02 #1 | 화면 안 같은 데이터 (Cost 행 7칸 합계) | T 단독 | O | 맞음 (2026-12-10) |
| C26 | Legend Reagent Sample Preparation 목록 7개 (ASL Standard Tube 포함) | ASL Standard Tube를 빼고 6개 (LB Tub (Prep) · PBS Standard Tube · PBS Tub · Prelyser Standard Tube · Saline Standard Tube · Saline Tub) | ASL Standard Tube → (없음) | TI-STA-07-01 Case 2 4-2, TI-STA-07-02 #4 | Q1의 답 | T 단독 | O | 맞음 (2026-12-10) |
| C27 | #3-1 · #3-5 데이터가 없을 때 설명 없음 | #3-1 「데이터가 없으면 '-'로 노출」, #3-5 「데이터가 없으면 눈금만 노출」 | | TI-STA-07-01 #3-1 · #3-5 | Q2의 답 | T 단독 | O | 맞음 (2026-12-10) |
| C28 | #5 Reagent Tab을 고를 때 처음 선택 설명 없음, TI-STA-07-02 Legend 예시 Reagent · PCR · Allplex™ GI-Bacteria(I) Assay 선택 | #5 Default 「Reagent Tab 선택 시 첫 번째 분류(Sample Preparation)의 첫 번째 Reagent 선택」, TI-STA-07-02 Legend 예시 Reagent · Sample Preparation · LB Tub (Prep) 선택 (6개) | PCR · Allplex™ 10개 → Sample Preparation · LB Tub (Prep) · PBS Standard Tube · PBS Tub · Prelyser Standard Tube · Saline Standard Tube · Saline Tub (TI-STA-07-02 #4) | TI-STA-07-01 #5, TI-STA-07-02 #4 | Q3의 답 | T 단독 | O | 맞음 (2026-12-10) |
| C29 | Legend Consumable / Reagent 전환을 Square Button M (고른 것 Filled, 나머지 Outlined) | Consumable / Reagent 전환을 Tab/Underline M (Underline Tab, COMM-5-s). Date Range Daily / Monthly는 Square Button M 그대로 | | TI-STA-07-01 #5 · Case 2, TI-STA-07-02 #4 | Q4의 답, COMM-5-s 가르는 법 (서로 다른 콘텐츠 영역을 바꾸면 Underline Tab) | T 단독 | O | 맞음 (2026-12-10) |

## 검토 질의

## 언어셋

4단계 절차 4 (2026-12-10). 공통 글자 규칙으로 두 화면 표를 훑음: 규칙과 다른 글자 없음 (타이틀 · 항목명은 단어마다 대문자, 품목 이름 · 단위는 규칙을 적용하지 않는 글자). 비슷한 글자 · 번역이 다른 글자 없음 → 요청자 확인에 더한 줄 없음.

| 변경 상태 | CID · 출처 | Language ID | English (변경은 변경 전 → 변경 후) | 번역 대상 (O / - 이유) | 언어셋 DB 대조 |
| --- | --- | --- | --- | --- | --- |
| 신규 | TI-STA-07-01 화면 3-1 (C6, 바뀌기 전 `{n} sets({m} ea)`가 케이스 Case 1-1에 남아 있음) | LID-IVT-130 | {n} ea | - (단위, 미번역) | 있음 |
| 신규 | TI-STA-07-01 케이스 Case 1-1 · Case 2 4-2 (C8, 바뀌기 전 `Anyplex™II STI-12 Detection`은 언어셋 DB에 없음) | LID-IVT-099 | Anyplex™ II STI-12 Detection | - (시약 이름, 미번역) | 있음 |
| 제거 | TI-STA-07-01 케이스 Case 2 4-2 (C26) | LID-IVT-082 | ASL Standard Tube | - (제거) | 있음 (기준 밖, CID에 이 화면 없음) |
| 신규 | TI-STA-07-02 화면 4 (C28) | LID-SPT-024 | Sample Preparation | - (분류 이름, 미번역) | 있음 |
| 신규 | TI-STA-07-02 화면 4 (C28) | LID-IVT-080 · LID-IVT-083 · LID-IVT-057 · LID-IVT-084 · LID-IVT-085 · LID-IVT-081 | LB Tub (Prep) · PBS Standard Tube · PBS Tub · Prelyser Standard Tube · Saline Standard Tube · Saline Tub (6개) | - (시약 이름, 미번역) | 있음 |
| 제거 | TI-STA-07-02 화면 4 (C28, asis 예시 목록 `screens/asis/statistical-analysis/TI-STA-07-02.md` Legend) | LID-SPT-033 · LID-IVT-096 · LID-IVT-097 · LID-IVT-098 · LID-IVT-095 · LID-IVT-091 · LID-IVT-092 · LID-IVT-093 · LID-IVT-103 · LID-IVT-094 | PCR · Allplex™ Respiratory Panel 1 · 2 · 3 · Allplex™ PneumoBacter Assay · Allplex™ GI-Bacteria(I) · (II) Assay · Allplex™ GI-Virus Assay · Allplex™ GI-Parasite Assay · Allplex™ HPV28 Detection (10개) | - (제거) | 있음 (기준 밖, CID에 이 화면 없음) |
| 제거 | TI-STA-07-02 화면 4 (C28, asis 예시 목록) | | Anyplex™II STI-12 Detection | - (제거) | 없음 |
| DB 맞춤 (CID 추가) | TI-STA-07-01 | LID-IVT-001 · LID-SPT-024 · LID-SPT-025 · LID-SPT-033 · LID-SPT-020 · LID-SPT-031 · LID-IVT-058 · LID-IVT-056 · LID-IVT-070 · LID-IVT-071 · LID-IVT-089 · LID-IVT-090 · LID-IVT-072 · LID-IVT-080 · LID-IVT-083 · LID-IVT-057 · LID-IVT-084 · LID-IVT-085 · LID-IVT-081 · LID-IVT-101 · LID-IVT-102 · LID-IVT-091 · LID-IVT-092 · LID-IVT-103 · LID-IVT-093 · LID-IVT-094 · LID-IVT-095 · LID-IVT-096 · LID-IVT-097 · LID-IVT-098 | 30개 | DB 그대로 | 있음 |
| DB 맞춤 (CID 추가) | TI-STA-07-02 | LID-IVT-001 | 1개 | DB 그대로 | 있음 |
| DB 맞춤 (추가) | TI-STA-07-01 케이스 Case 1-1 · TI-STA-07-02 화면 1 · 화면 2-2 | | {n} sets({m} ea) | - (단위, 미번역) | 없음 |
| DB 맞춤 (제거) | TI-STA-07-01 (DB 비고: 달력 요일 / X축 요일) | LID-STA-010 | Tue | - (제거) | 있음 |

**새로 넣을 줄**

| English | Type | German | Portuguese | Spanish | Italian | French | 검증 상태 | 가장 긴 언어 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| {n} sets({m} ea) | txt | - | - | - | - | - | AI 번역 | - |

- 바뀌지 않은 글자(Usage & Cost Trend · Chart · Table · Export · Usage · Cost · Total Usage · Total Cost · Unit : count · Unit : USD · Unit : count, USD · Date Range · Daily · Monthly · Legend · Consumable · Reagent)는 기준(메뉴 파일 CID 칸에 이 화면이 있는 줄)과 같아 옮기지 않고 화면 MD에 ID만 채움.
- UI팀에 넘길 것: 만들지 않음 (요건 1 UI 작업 줄 `대상 아님`, 요청자 확인 Q21).

## 요청자 확인

| # | 생긴 날 | 단계 · 절차 (질문 번호 또는 `예외`) | 물은 것 | 관련된 곳 (CID · 디스크립션 번호 · Language ID) | 답을 받을 때까지 둔 모습 (예외 질문만) | 답 (날짜) |
| --- | --- | --- | --- | --- | --- | --- |
| Q1 | 2026-12-10 | 1단계 · 절차 5 (6) | 화면 이름 IA 맞춤 (IA는 이미 고쳐짐) | TI-STA-07-01-R01 · TI-STA-07-02-R01 | | 안대로 넣음 (2026-12-10) |
| Q2 | 2026-12-10 | 1단계 · 절차 5 (6) | 메뉴 구조 IA 맞춤 (IA는 이미 고쳐짐) | TI-STA-07-01-R02 | | 안대로 넣음 (2026-12-10) |
| Q3 | 2026-12-10 | 1단계 · 절차 5 (6) | #0 Usage History 경로 · 참고 화면 CID | TI-STA-07-01-R08 | | 안대로 넣음 (2026-12-10) |
| Q4 | 2026-12-10 | 1단계 · 절차 5 (6) | 비용 통화는 Cost Setting 통화를 따름 | TI-STA-07-01-R03 · TI-STA-07-02-R03 | | 안대로 넣음 (2026-12-10) |
| Q5 | 2026-12-10 | 1단계 · 절차 5 (6) | 단가 없는 Consumable · Reagent는 Legend에서 비활성 | TI-STA-07-01-R04 · TI-STA-07-02-R02 | | 안대로 넣음 (2026-12-10) |
| Q6 | 2026-12-10 | 1단계 · 절차 5 (6) | 사용량 단위 count · 세부 단위는 Tooltip · Table에서 | TI-STA-07-01-R06 · TI-STA-07-02-R05 | | 안대로 넣음 (2026-12-10) |
| Q7 | 2026-12-10 | 1단계 · 절차 5 (6) | Anyplex™II → Anyplex™ II | TI-STA-07-01-R07 | | 안대로 넣음 (2026-12-10) |
| Q8 | 2026-12-10 | 1단계 · 절차 5 (6) | 디스크립션 「소모품/시약」 → Consumable / Reagent | TI-STA-07-01-R11 | | 안대로 넣음 (2026-12-10) |
| Q9 | 2026-12-10 | 1단계 · 절차 5 (6) | [Export] 파일 형식 .csv 적음 | TI-STA-07-01-R12 · TI-STA-07-02-R06 | | 안대로 넣음 (2026-12-10) |
| Q10 | 2026-12-10 | 1단계 · 절차 5 (6) | [Export] 저장 방식 → 브라우저 다운로드 | TI-STA-07-01-R13 · TI-STA-07-02-R07 | | 안대로 넣음 (2026-12-10) |
| Q11 | 2026-12-10 | 1단계 · 절차 5 (6) | 기본 화면 예시를 Consumable · 첫 품목 선택으로 | TI-STA-07-01-R05 | | 안대로 넣음 (2026-12-10) |
| Q12 | 2026-12-10 | 1단계 · 절차 5 (6) | #2 Chart 모양 설명을 막대 + 꺾은선으로 | TI-STA-07-01-R09 | | 안대로 넣음 (2026-12-10) |
| Q13 | 2026-12-10 | 1단계 · 절차 5 (6) | Table 화면에 Date Range · Legend · [Export] 설명 넣음 | TI-STA-07-02-R04 | | 안대로 넣음 (2026-12-10) |
| Q14 | 2026-12-10 | 1단계 · 절차 5 (6) | #0 Skeleton 참고를 Common UX Skeleton으로 | TI-STA-07-01-R10 | | 안대로 넣음 (2026-12-10) |
| Q15 | 2026-12-10 | 1단계 · 절차 5 (7) | 요건 목록과 흐름대로 진행 (2단계로 넘어감) | 요건 1 | | 이대로 진행 (2026-12-10) |
| Q16 | 2026-12-10 | 2단계 · 절차 6 (1) | 정책 수정 범위 1: POL-STA-006 정의 Usage & Cost Trend 한 줄 단위에 Unit을 넣을지 (DS-0061) | TI-STA-07-01 #0 · TI-STA-07-02 #0 | | 이대로 결정 — 「… Unit, Barcode, Usage, Date/Time 단위로 남긴 행」, 두 화면 #0 산출식도 이 문장으로. DS-0061 `결정` (2026-12-10) |
| Q17 | 2026-12-10 | 2단계 · `예외` | Legend PCR 제품 STI-12 이름이 기준데이터끼리 다름: test-items.csv 「Anyplex™ II STI-12 Detection」 ↔ pcr-reagents.csv 「Anyplex™II STI-12 Detection」 (1단계 Q7은 test-items.csv 쪽으로 답함) | TI-STA-07-01 Legend · Case 2 (TI-STA-07-01-R07) | 1단계 Q7 답대로 Anyplex™ II로 그림 | Anyplex™ II STI-12 Detection (띄어 씀) — 화면은 1단계 답대로, `glossary/pcr-reagents.csv` 표기를 5단계에서 맞춤 (2026-12-10) |
| Q18 | 2026-12-10 | 2단계 · 절차 6 (넘어감) | 3단계(화면 설계)로 넘어갈지 | 요건 1 | | 넘어감 (2026-12-10) |
| Q19 | 2026-12-10 | 3단계 · `예외` | 변경 확인 C3(전처리 시약을 Consumable 탭에서 Reagent 탭으로 옮김)의 「기존 화면」은 asis 화면 MD 요약 오류에서 나옴. asis Figma Case 2는 이미 Reagent 탭 Sample Preparation 묶음에 있음 → C3 줄을 지울지(바뀐 것 없음으로 둘지) | TI-STA-07-01 Case 2 4-2 (C3) | C3 라벨 · 목록을 두고 그림(그린 결과는 asis와 같은 Reagent 탭) | C3 지움 (2026-12-10) |
| Q20 | 2026-12-10 | 4단계 · 절차 3 (언제) | 사용자 확인 목록과 질의가 모두 풀림. 최종으로 UX 확정을 할지 | 요건 1 (TI-STA-07-01 · TI-STA-07-02) | | UX 확정 (2026-12-10, R021 답) — 절차 1번 기계 검사 뒤 고친 화면 없음 → 기계 검사 한 번 더는 묻지 않음 |
| Q21 | 2026-12-10 | 4단계 · 절차 3 순서 3 (Q20이 확정일 때) | UI 작업 줄: 요건 1을 `대상`으로 (Legend 전환 Tab/Underline C29 · Legend 목록 C26 · C28 · 합계 · 눈금 글자 C6 · C25). 케이스 3이라 Ver은 묻지 않음 | 요건 1 | | 대상 아님 (2026-12-10, R021 답) |

## 이 작업의 논의 대상

| 논의 대상 | 상태 (논의 중 / 결정) | 내용 한 줄 | 5단계 반영 |
| --- | --- | --- | --- |
| DS-0061 | 종료 (결정 2026-12-10 정다예, 요청자 확인 Q16) | POL-STA-006 정의 Usage & Cost Trend 한 줄 단위에 Unit을 넣어 POL-INV-006 규칙 2와 맞춤 | 반영 (2026-12-10): POL-STA-006 정의 고침, DS-0061 `종료`, 다른 화면 반영 대기 항목 없음 |

## 이 작업이 남긴 것

- 다른 화면의 반영 대기 항목: 없음 (영향 화면 없음, DS-0061 영향 화면은 이 작업의 두 화면뿐)
- 고친 카탈로그 줄: 없음
- 5단계 (2026-12-10): IA 해당 없음 (이미 고쳐짐, `ia/change-requests.md` 1 · 3) · 반영 대기 20개 `반영 완료` (TI-STA-07-01-R01 ~ R13, TI-STA-07-02-R01 ~ R07 → `pending/closed.md`) · User Type · L-IOS Client Mode 해당 없음 (권한 표 Statistical Analysis All 줄과 같음, T-IOS 화면) · 정책 POL-STA-006 정의 고침 (DS-0061 종료) · 언어셋 원본 반영 (statistical-analysis.md 재사용 줄 31개 · 새 줄 LID-STA-068 · LID-IVT-001 CID 더함 · LID-STA-010 CID에서 TI-STA-07-01 뺌, history.md 33줄) · 화면 변경 이력 2줄 · Alert / Confirm 해당 없음
