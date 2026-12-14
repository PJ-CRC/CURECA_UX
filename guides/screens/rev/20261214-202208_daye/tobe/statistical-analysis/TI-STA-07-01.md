---
cid: TI-STA-07-01
pair_cid:
tl_relation: 단독   # 동일 | 권한 차이 | 기능 추가 | 단독
title: Usage & Cost Trend - Chart
path: Statistical Analysis > Inventory
type: Tab          # Page | Popup | Tab
version: 2.1.14
date: 2026.10.30
author: 정다예
client_mode: []
user_type: [Service, Admin, User]
policies: [POL-STA-001, POL-STA-002, POL-STA-003, POL-STA-006, POL-TST-003, POL-INV-006, POL-COM-006]
basis: 2026-12-10 16:02 · history d314cb79c
basis_versions:
  rules: CURECA 작업규칙 @2026-12-10 10:19
  policy: CURECA 정책서 @2026-12-10 10:55
  glossary: 기준데이터 @2026-12-10 15:43
  screens: 화면 정의서 @2026-12-10 15:57
  common_ux: Common UX (common-ux/comm-index.md) @2026-12-09 14:23
source: tobe
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5798-75
---
# TI-STA-07-01 Usage & Cost Trend - Chart

- T/L 차이: T-IOS 단독 (IA에 L 짝 없음)
- 호출하는 화면: [TI-STA-07-02] Usage & Cost Trend - Table ((2) Table 선택)
- 호출되는 곳: LNB > Statistical Analysis > Inventory (Tab Usage & Cost Trend, View Chart), [TI-STA-07-02] Chart 선택
- 반영 대기 항목: `pending/open.md`에서 이 CID로 찾음
- 화면 변경 이력: `screen-history.md`의 이 CID 줄

## 디스크립션

**0  Inventory _ Usage & Cost Trend 화면**
- 정의
  - 사용자가 조회한 기간 내 <span style="color:red">Consumable/Reagent</span>별 사용량 및 비용 정보 제공
- 동작
  - 최초 진입 후, <span style="color:red">데이터를 불러오는 동안 Skeleton 노출</span>
- 데이터 산출식 (Inventory > Usage <span style="color:red">History</span>와 동일)
  - 장비가 사용 후 폐기하는 시점기준으로 이력 관리
  - <span style="color:red">Unit + </span>Barcode + Usage<span style="color:red"> + </span>Date/Time 기준 Row 생성
- User Type : Service, Admin, User
- 화면 참고 : <span style="color:red">TI-IVT-06-T</span>
- 공통 UX 참고 : COMM-5-k
- 정책 참고 : POL-STA-001, POL-STA-006, POL-INV-006

**1  통계 지표 정보 영역(Tab)**
- Default
  - 최초 화면 진입 시 첫 번째 <span style="color:red">Tab</span>을 기본 선택 상태로 노출
- Tab <span style="color:red">노출</span> 항목
  - Usage & Cost Trend
- 공통 UX 참고 : COMM-5-s
- 정책 참고 : POL-STA-001

**2  차트 형태 영역(Segmented Control)**
- Default
  - 최초 화면 진입 시 <span style="color:red">Chart</span>를 기본 선택 상태로 노출
- 동작
  - Chart 선택 시 <span style="color:red">Total Usage는 세로 막대, Total Cost는 꺾은선 차트로 노출</span>
    - 화면 참고 : TI-STA-07-01
  - Table 선택 시 표로 <span style="color:red">노출</span>
    - 화면 참고 : TI-STA-07-02
- 공통 UX 참고 : COMM-5-s
- 정책 참고 : POL-STA-001

**3  사용량 및 비용 추이 통계 영역**
- 정의
  - 사용자가 선택한 필터 조건에 따른 <span style="color:red">Consumable</span> 또는 <span style="color:red">Reagent</span>의 사용량 및 비용 추이 비교 영역
- 동작
  - 우측 조회 영역 설정 시 즉시 화면에 실시간으로 반영
- <span style="color:red">노출</span> 항목
  - Usage & Cost Trend
  - 사용량 및 비용 단위 정보 : <span style="color:red">Unit : count</span>, <span style="color:red">Unit : USD</span>
    - <span style="color:red">사용량 단위는 Unit : count, 품목별 세부 단위(sets, ea)는 Tooltip이나 Table에서 노출</span>
    - <span style="color:red">비용 통화는 Policy Setting > Cost Setting에서 고른 통화를 따름 (기본값 USD)</span>
  - <span style="color:red">Consumable/Reagent</span>별 사용량 및 비용 추이 차트 및 수치 정보
- 정책 참고 : POL-STA-003, POL-STA-006, POL-TST-003

**3-1  사용량 및 비용 합계 정보(Table 형태)**
- 정의
  - 필터에서 선택한 항목의 사용량 및 비용 합계 <span style="color:red">노출</span> 영역
- 동작
  - 전체 테이블 너비 100% 고정
  - 선택 항목 변경 시 데이터 실시간 가변 연동
- <span style="color:red">노출</span> 항목
  - Total Usage
    - 선택한 필터 조건(기간, 항목)에 따른 사용량 합계
  - Total Cost
    - 선택한 필터 조건(기간, 항목)에 따른 비용 합계
  - <span style="color:red">데이터가 없으면 '-'로 노출</span>
- 공통 UX 참고 : COMM-5-g
- 정책 참고 : POL-STA-006

**3-2  조회 기간(X축) 정보**
- 동작
  - 텍스트 겹침 방지를 위해 라이브러리의 Auto-skip 기능 활성화 및 가로 폭에 따른 라벨 개수 자동 최적화
- <span style="color:red">노출</span> 항목
  - 사용자가 설정한 조회 기간 일자별/월별 날짜 <span style="color:red">노출</span>

**3-3  사용량(좌측 Y축) 정보**
- 동작
  - Y축의 최소값은 0으로 고정하며, 최대값은 조회된 전체 사용량의 최고치에 따라 라이브러리가 자동 스케일링 하도록 설정
- <span style="color:red">노출</span> 항목
  - 좌측 상단 단위 정보 <span style="color:red">Unit : count</span> 고정 텍스트
  - 사용량 단위 라벨 <span style="color:red">노출</span>
- 정책 참고 : POL-STA-003, POL-STA-006

**3-4  비용(우측 Y축) 정보**
- 동작
  - Y축의 최소값은 0으로 고정하며, 최대값은 조회된 전체 비용 최고치에 따라 라이브러리가 자동 스케일링 하도록 설정
- <span style="color:red">노출</span> 항목
  - 우측 상단 단위 정보 <span style="color:red">Unit : USD</span> <span style="color:red">노출</span>
    - <span style="color:red">비용 통화는 Policy Setting > Cost Setting에서 고른 통화를 따름 (기본값 USD)</span>
  - 비용 라벨 <span style="color:red">노출</span>
- 정책 참고 : POL-STA-003, POL-TST-003

**3-5  데이터 뷰 영역<span style="color:red">(차트)</span>**
- 동작
  - 우측 조회 영역 설정 시 즉시 화면에 실시간으로 반영
  - 마우스 오버 시 해당 시점의 상세 데이터 <span style="color:red">Tooltip</span> 노출
    - <span style="color:red">Tooltip 노출 항목 : 날짜 · 요일, Usage(품목별 세부 단위), Cost</span>
- <span style="color:red">노출</span> 항목
  - Total Usage
    - 좌측 Y축 기준의 단일 세로 막대 차트 형태로 <span style="color:red">노출</span>
  - Total Cost
    - 우측 Y축 기준의 단일 꺾은선 차트 형태로 <span style="color:red">노출</span>
  - <span style="color:red">데이터가 없으면 눈금만 노출</span>
- 케이스 참고 : TI-STA-07-01/Case > Case 1
- 공통 UX 참고 : COMM-5-v
- 정책 참고 : POL-STA-003, POL-STA-006

**4  통계 일자 설정 영역 : Date Range**
- Default : Daily <span style="color:red">Tab</span> 활성화, 전일 기준 최근 14일간 데이터 노출
- Daily (일간 조회 정책)
  - Min Range : 최소 1일
  - Max Range : 최대 3개월(90일)
  - 과거(어제)부터 선택 가능, 오늘 및 미래 날짜는 비활성화
- Monthly (월간 조회 정책)
  - Min Range : 최소 1개월
  - Max Range : 최대 1년(12개월)
  - 당월 선택 가능 (오늘 날짜 포함 이후 날짜 집계 제외), 미래 월은 비활성화
- 동작
  - Daily ➔ Monthly 전환 시 데이터 상속
    - Daily 상태에서 특정 일자 범위를 선택한 후 Monthly 클릭 시, 기존에 선택되어 있던 일자의 연/월 정보를 기준으로 월단위 범위를 자동 확장 매핑하여 노출
  - Monthly ➔ Daily 전환 시 데이터 상속 및 최대 범위 제한
    - 기존 선택된 월의 시작월 1일부터 <span style="color:red">종료월 말일과 어제 중 이른 날짜까지로</span> 일자 범위를 자동 변환
    - 단, 변환된 일자 범위가 Daily 최대 조회 한도(3개월/90일<span style="color:red">, 종료일 포함</span>)를 초과할 경우, <span style="color:red">종료일</span>을 기준으로 역산하여 최대 3개월(90일) 범위로 기간 노출
- 공통 UX 참고 : COMM-5-d, COMM-5-h
- 정책 참고 : POL-STA-002

**5  통계 대상(<span style="color:red">Consumable</span> 또는 <span style="color:red">Reagent</span>) 선택 영역 : Legend**
- Default
  - Consumable <span style="color:red">Tab</span> 활성화, 첫 번째 <span style="color:red">Consumable</span> 선택 (단일 선택)
  - <span style="color:red">Reagent Tab 선택 시 첫 번째 분류(Sample Preparation)의 첫 번째 Reagent 선택</span>
  - <span style="color:red">Cost Setting에 단가가 없는 Consumable · Reagent는 Legend에서 고를 수 없도록 비활성</span>
- 동작
  - 최소 1개가 선택되어야 함 (전체 해제 X)
  - <span style="color:red">Reagent Tab 선택 시 분류 Dropdown 노출</span>
    - <span style="color:red">드롭다운 리스트 항목 : Sample Preparation, Nucleic Acid Extraction, PCR</span>
- <span style="color:red">노출</span> 항목
  - <span style="color:red">Legend 항목은 Common UX 정렬 규칙대로 노출 (정렬 규칙이 없으면 오름차순)</span>
- 케이스 참고 : TI-STA-07-01/Case > Case 2
- 공통 UX 참고 : COMM-4-b, COMM-5-h, COMM-5-q, <span style="color:red">COMM-5-s</span>
- 정책 참고 : POL-STA-003, POL-STA-006

**6  [Export] 버튼**
- 정의
  - 화면에 <span style="color:red">노출</span>된 통계 데이터 및 설정값을 CSV 파일로 내보내는 기능 버튼
- 동작
  - <span style="color:red">클릭 시 웹 브라우저 다운로드로 바로 내려받음 (저장 경로를 고르지 않음, 저장 위치는 브라우저 설정을 따름)</span>
- 포맷 (Format) : .csv
- 포함 데이터
  - 범례 설정값, 필터 조건, 테이블 집계 결과값 등 화면 내 <span style="color:red">노출</span>된 전체 데이터셋 포함
- 공통 UX 참고 : COMM-5-c
- 정책 참고 : POL-STA-003, POL-COM-006

## 케이스

### Case 1. Chart 상세 데이터 Tooltip

- 디스크립션 번호 : 3-5
- 근거 (기존 원본 / 디스크립션 조건 / 요청자 / 기준 화면) : 기존 원본
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -

#### 1-1. 차트 내 특정 시점에 마우스 호버

- 1. Chart 상세 데이터 Tooltip
  - 노출 조건 : 차트 내 특정 시점(일별 막대 또는 월별 막대)에 마우스 호버 시 해당 마우스 포인터 위치를 기준으로 <span style="color:red">Tooltip</span> 노출
- 1-1. 시점 및 총합 정보
  - <span style="color:red">노출</span> 항목 : 호버된 해당 일자<span style="color:red"> · 요일</span> 또는 월 정보 <span style="color:red">노출</span>
- 1-2. 개별 항목 리스트 정보
  - <span style="color:red">노출</span> 항목 : 해당 시점<span style="color:red">의 Usage(품목별 세부 단위), Cost</span> 수치 <span style="color:red">노출</span>

### Case 2. Legend 유형별 노출 데이터

- 디스크립션 번호 : 5
- 근거 (기존 원본 / 디스크립션 조건 / 요청자 / 기준 화면) : 기존 원본
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -

- Consumable / Reagent 모두 단일 선택 가능

#### 4-1. Consumable 선택 시

#### 4-2. Reagent 선택 시

## Alert · Confirm · Toast

없음

| 디스크립션 번호 | 종류 (Alert / Confirm / Toast) | 코드 | 언제 | 버튼 동작 |
| --- | --- | --- | --- | --- |

## 화면 예시 글자

| 디스크립션 번호 | 요소 | 예시 값 | 기준 |
| --- | --- | --- | --- |
| - | 화면 제목 | Inventory | 기존 원본 그대로 |
| 1 | Tab | Usage & Cost Trend | 기존 원본 그대로 |
| 2 | Segmented Control | Chart / Table (Chart 선택) | 기존 원본 그대로, POL-STA-001 규칙 5 |
| 3 | 영역 타이틀 · 차트 범례 | Usage & Cost Trend / Usage · Cost | 기존 원본 그대로 |
| 3-1 | 합계 표 | Total Usage 231 ea / Total Cost $2,272 | 지어 씀: 96-DWP(낱개 입고)는 `{수량} ea` (COMM-4-b(5/5)), 일별 값(3-5)의 합계 |
| 3-2 | X축 | 01/01 ~ 01/07 (7개) | 날짜 모양 UI 기준 (2026-12-14 Tobe · UI 문구 대조), 기존 원본 (asis 3543:464264) |
| 3-3 | 좌측 Y축 · 단위 | Unit : count / 50 · 40 · 30 · 20 · 10 · 0 | 단위 괄호 뺌 (UI 기준 (2026-12-14 Tobe · UI 문구 대조)), 눈금은 지어 씀 (일별 사용량 17 ~ 50 ea에 맞춤, 기존 원본 5000 ~ 0을 같은 비율로) |
| 3-4 | 우측 Y축 · 단위 | Unit : USD / $500 · $400 · $300 · $200 · $100 · 0 | 단위 괄호 뺌 (UI 기준 (2026-12-14 Tobe · UI 문구 대조)), 값은 기존 원본 그대로 (통화 기본값 USD, POL-TST-003 규칙 1) |
| 3-5 | 막대 · 꺾은선 | 막대 7개 17 · 24 · 30 · 40 · 30 · 50 · 40 ea / 꺾은선 7점 $166 · $235 · $312 · $388 · $291 · $478 · $402 | 막대 · 점 7개와 자리는 기존 원본 그대로 (asis 3543:464355), 값은 지어 씀 (기존 원본 비율 그대로, 단위 ea. 비용은 asis TI-STA-07-02 2-2 Cost 행) |
| 4 | Date Range | Daily (선택) / Monthly, 2026-01-01 ~ 2026-01-07 (기간 한 칸) | 기존 원본 값, 기간 한 칸 UI 기준 (2026-12-14 Tobe · UI 문구 대조) |
| 5 | Legend 목록 9개 | Consumable (선택) / Reagent, 96-DWP (선택) · PCR Plate · 1000 μL Tip · 300 μL Tip · Wide Bore Tip · Empty Standard Tube · MM Tube · Sealing Film (비활성) · Stool Swab | `glossary/consumables.csv` Consumable 9개 UI 표기, 순서 COMM-4-b(3/5) 목록형 (C2), 첫 번째 선택 POL-STA-003 정의 (C6). Sealing Film 비활성은 지어 씀 (단가 없는 품목 예시, C5) |
| 6 | 버튼 | Export | 기존 원본 그대로 |
| Case 1-1 | 화면 조각 합계 | Total Usage 231 sets (23,100 ea) / Total Cost $2,279 | 괄호 앞 띄움 (UI 기준 (2026-12-14 Tobe · UI 문구 대조), COMM-4-b(5/5)), 기존 원본 본 화면 합계와 맞춤 (기존 조각 231 sets(23,100) · $2,279(231 box), 뒤 단계용 확인 항목 4) |
| Case 1-1 | 화면 조각 Legend 10개 | Allplex™ GI-Bacteria(I) Assay (선택) · Allplex™ GI-Bacteria(II) Assay · Allplex™ GI-Parasite Assay · Allplex™ GI-Virus Assay · Allplex™ HPV28 Detection · Allplex™ PneumoBacter Assay · Allplex™ Respiratory Panel 1 · Allplex™ Respiratory Panel 2 · Allplex™ Respiratory Panel 3 · Anyplex™ II STI-12 Detection | 기존 원본 10개 (첫 줄 선택 그대로), 순서 COMM-4-b(3/5) Product Name 오름차순 (C2), STI-12 이름 `glossary/test-items.csv` (C8) |
| Case 1-1 | Tooltip | 01/05 Mon / Usage 30 sets (3,000 ea) / Cost $291 | 기존 원본 값, 날짜 · 요일 · 괄호 앞 띄움 UI 기준 (2026-12-14 Tobe · UI 문구 대조) (요일은 2026-01-05 실제 요일) |
| Case 2 4-1 | Legend 목록 9개 | 96-DWP · PCR Plate · 1000 μL Tip · 300 μL Tip · Wide Bore Tip · Empty Standard Tube · MM Tube · Sealing Film · Stool Swab | 기존 원본 9개, 순서 COMM-4-b(3/5) 목록형 (C2) |
| Case 2 4-2 | Legend Sample Preparation 6개 | LB Tub (Prep) · PBS Standard Tube · PBS Tub · Prelyser Standard Tube · Saline Standard Tube · Saline Tub | 기존 원본 7개에서 ASL Standard Tube를 뺌 (Q1의 답, C26), 순서 COMM-4-b(3/5) Product Name 오름차순 (C2) |
| Case 2 4-2 | Legend Nucleic Acid Extraction 2개 | STARMag M96 Kit · STARMag Universal Cartridge Kit | 기존 원본 2개 그대로 |
| Case 2 4-2 | Legend PCR 10개 | Case 1-1 Legend 10개와 같음 (선택 없음) | 기존 원본 10개, 순서 C2, STI-12 이름 C8 |

## 화면 표기 글자

| 화면 표기 글자 (영어) | 출처 | Language ID |
| --- | --- | --- |
| Inventory | 화면 제목 | LID-IVT-001 |
| Usage & Cost Trend | 화면 1 · 화면 3 | LID-STA-062 |
| Chart | 화면 2 | LID-STA-006 |
| Table | 화면 2 | LID-STA-007 |
| Export | 화면 6 | LID-EVT-023 |
| Usage | 화면 3 · 케이스 Case 1-1 | LID-IVT-039 |
| Cost | 화면 3 · 케이스 Case 1-1 | LID-STA-064 |
| Total Usage | 화면 3-1 · 케이스 Case 1-1 | LID-STA-063 |
| Total Cost | 화면 3-1 · 케이스 Case 1-1 | LID-STN-158 |
| {n} ea | 화면 3-1 (n = 231) | LID-IVT-130 |
| {n} sets ({m} ea) | 케이스 Case 1-1 (n = 231 · 30, m = 23,100 · 3,000) | LID-STA-068 |
| Unit : count | 화면 3-3 | LID-STA-008 |
| Unit : USD | 화면 3-4 | LID-STA-030 |
| Date Range | 화면 4 | LID-STA-016 |
| Daily | 화면 4 | LID-STA-017 |
| Monthly | 화면 4 | LID-STA-018 |
| Legend | 화면 5 · 케이스 Case 2 | LID-STA-019 |
| Consumable | 화면 5 · 케이스 Case 2 | LID-IVT-052 |
| Reagent | 화면 5 · 케이스 Case 2 | LID-RUN-062 |
| Sample Preparation | 디스크립션 5 · 케이스 Case 2 4-2 | LID-SPT-024 |
| Nucleic Acid Extraction | 디스크립션 5 · 케이스 Case 2 4-2 | LID-SPT-025 |
| PCR | 디스크립션 5 · 케이스 Case 1-1 · Case 2 4-2 | LID-SPT-033 |
| 96-DWP | 화면 5 · 케이스 Case 2 4-1 | LID-SPT-020 |
| PCR Plate | 화면 5 · 케이스 Case 2 4-1 | LID-SPT-031 |
| 1000 μL Tip | 화면 5 · 케이스 Case 2 4-1 | LID-IVT-058 |
| 300 μL Tip | 화면 5 · 케이스 Case 2 4-1 | LID-IVT-056 |
| Wide Bore Tip | 화면 5 · 케이스 Case 2 4-1 | LID-IVT-070 |
| Empty Standard Tube | 화면 5 · 케이스 Case 2 4-1 | LID-IVT-071 |
| MM Tube | 화면 5 · 케이스 Case 2 4-1 | LID-IVT-089 |
| Sealing Film | 화면 5 · 케이스 Case 2 4-1 | LID-IVT-090 |
| Stool Swab | 화면 5 · 케이스 Case 2 4-1 | LID-IVT-072 |
| LB Tub (Prep) | 케이스 Case 2 4-2 | LID-IVT-080 |
| PBS Standard Tube | 케이스 Case 2 4-2 | LID-IVT-083 |
| PBS Tub | 케이스 Case 2 4-2 | LID-IVT-057 |
| Prelyser Standard Tube | 케이스 Case 2 4-2 | LID-IVT-084 |
| Saline Standard Tube | 케이스 Case 2 4-2 | LID-IVT-085 |
| Saline Tub | 케이스 Case 2 4-2 | LID-IVT-081 |
| STARMag M96 Kit | 케이스 Case 2 4-2 | LID-IVT-101 |
| STARMag Universal Cartridge Kit | 케이스 Case 2 4-2 | LID-IVT-102 |
| Allplex™ GI-Bacteria(I) Assay | 케이스 Case 1-1 · Case 2 4-2 | LID-IVT-091 |
| Allplex™ GI-Bacteria(II) Assay | 케이스 Case 1-1 · Case 2 4-2 | LID-IVT-092 |
| Allplex™ GI-Parasite Assay | 케이스 Case 1-1 · Case 2 4-2 | LID-IVT-103 |
| Allplex™ GI-Virus Assay | 케이스 Case 1-1 · Case 2 4-2 | LID-IVT-093 |
| Allplex™ HPV28 Detection | 케이스 Case 1-1 · Case 2 4-2 | LID-IVT-094 |
| Allplex™ PneumoBacter Assay | 케이스 Case 1-1 · Case 2 4-2 | LID-IVT-095 |
| Allplex™ Respiratory Panel 1 | 케이스 Case 1-1 · Case 2 4-2 | LID-IVT-096 |
| Allplex™ Respiratory Panel 2 | 케이스 Case 1-1 · Case 2 4-2 | LID-IVT-097 |
| Allplex™ Respiratory Panel 3 | 케이스 Case 1-1 · Case 2 4-2 | LID-IVT-098 |
| Anyplex™ II STI-12 Detection | 케이스 Case 1-1 · Case 2 4-2 | LID-IVT-099 |
| Mon | 케이스 Case 1-1 (Tooltip 날짜 뒤 요일) | LID-STA-009 |
| Tue | 케이스 Case 1-1 (Tooltip 날짜 뒤 요일) | LID-STA-010 |
| Wed | 케이스 Case 1-1 (Tooltip 날짜 뒤 요일) | LID-STA-011 |
| Thu | 케이스 Case 1-1 (Tooltip 날짜 뒤 요일) | LID-STA-012 |
| Fri | 케이스 Case 1-1 (Tooltip 날짜 뒤 요일) | LID-STA-013 |
| Sat | 케이스 Case 1-1 (Tooltip 날짜 뒤 요일) | LID-STA-014 |
| Sun | 케이스 Case 1-1 (Tooltip 날짜 뒤 요일) | LID-STA-015 |
