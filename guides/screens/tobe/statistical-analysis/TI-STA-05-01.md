---
cid: TI-STA-05-01
pair_cid:
tl_relation: 단독   # 동일 | 권한 차이 | 기능 추가 | 단독
title: Run-time Trend - Chart
path: Statistical Analysis > Instrument
type: Tab          # Page | Popup | Tab
version: 2.1.03
date: 2026.08.21
author: 정다예
client_mode: []
user_type: [Service, Admin, User]
policies: [POL-STA-001, POL-STA-002, POL-STA-003, POL-STA-006, POL-EQP-005, POL-COM-006]
basis: 2026-12-11 13:02 · history dabcc6807
basis_versions:
  rules: CURECA 작업규칙 @2026-12-11 10:43
  policy: CURECA 정책서 @2026-12-11 10:12
  glossary: 기준데이터 @2026-12-11 11:37
  screens: 화면 정의서 @2026-12-11 11:40
  common_ux: Common UX (common-ux/comm-index.md) @2026-12-09 14:23
source: tobe
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5890-2
---
# TI-STA-05-01 Run-time Trend - Chart

- T/L 차이: T-IOS 단독 (IA에 L 짝 없음)
- 호출하는 화면: [TI-STA-05-02] Run-time Trend - Table ((2) Table 선택), [TI-STA-06-01] Error Rate Trend - Chart ((1) Error Rate Trend Tab)
- 호출되는 곳: LNB > Statistical Analysis > Instrument (Tab Run-time Trend, View Chart), [TI-STA-05-02] Chart 선택, [TI-STA-06-01] Run-time Trend Tab
- 반영 대기 항목: `pending/open.md`에서 이 CID로 찾음
- 화면 변경 이력: `screen-history.md`의 이 CID 줄

## 디스크립션

**0  Instrument _ Run-time Trend 화면**
- 정의
  - 사용자가 조회한 기간 내 <span style="color:red">Module · Unit별 Run-time</span> 정보 제공
- 동작
  - 최초 진입 후, <span style="color:red">데이터를 불러오는 동안 Skeleton 노출</span>
- 데이터 산출식
  - <span style="color:red">Run-time = Module 또는 Device 상태가 Running인 시간의 누적 합계</span>
  - <span style="color:red">시간(h) 단위로 표시하고 분은 버림 (예: 11시간 55분 → 11h)</span>
- User Type : Service, Admin, User
- 공통 UX 참고 : COMM-5-k
- 정책 참고 : POL-STA-001, POL-STA-006, POL-EQP-005

**1  통계 지표 정보 영역(Tab)**
- Default
  - 최초 화면 진입 시 <span style="color:red">첫 번째 Tab</span>을 기본 선택 상태로 노출
- 동작
  - 활성 <span style="color:red">Tab</span> 변경 시, 각 Tab의 <span style="color:red">Default</span> 세팅 값으로 재로딩
  - 단일 선택, 다른 항목 선택 시 기존 활성화된 항목은 비활성화
- Tab <span style="color:red">노출</span> 항목
  - Run-time Trend
  - Error Rate Trend
- <span style="color:red">노출 조건</span>
  - <span style="color:red">Error Rate Trend는 User Type이 Service일 때만 노출 (Admin · User에게는 보이지 않음)</span>
- 공통 UX 참고 : COMM-5-s
- 정책 참고 : POL-STA-001, POL-STA-003

**2  차트 형태 영역(Segmented Control)**
- Default
  - 최초 화면 진입 시 <span style="color:red">첫 번째 항목(Chart)을 기본 선택</span> 상태로 노출
- 동작
  - Chart 선택 시 꺾은선 그래프로 <span style="color:red">노출</span>
    - 화면 참고 : TI-STA-05-01
  - Table 선택 시 표로 <span style="color:red">노출</span>
    - 화면 참고 : TI-STA-05-02
- 공통 UX 참고 : COMM-5-s
- 정책 참고 : POL-STA-001

**3  Run-time 추이 통계 영역**
- 정의
  - 사용자가 선택한 필터 조건에 따른 <span style="color:red">Run-time</span> 변동 추이 비교 영역
- 동작
  - 우측 조회 영역 설정 시 즉시 화면에 실시간으로 반영
- <span style="color:red">노출</span> 항목
  - 타이틀 : Run-time Trend
  - <span style="color:red">Run-time</span> 단위 정보 : <span style="color:red">Unit : hour</span>
  - 기간별/<span style="color:red">Module · Unit별 Run-time</span> 추이 차트 및 수치 정보
- 정책 참고 : POL-STA-003, POL-STA-006

**3-1  조회 기간(X축) 정보**
- 동작
  - 텍스트 겹침 방지를 위해 라이브러리의 Auto-skip 기능 활성화 및 가로 폭에 따른 라벨 개수 자동 최적화
- <span style="color:red">노출</span> 항목
  - 사용자가 설정한 조회 기간 일자별/월별 날짜 <span style="color:red">노출</span>

**3-2  <span style="color:red">Run-time</span>(Y축) 정보**
- 동작
  - Y축의 최소값은 0으로 고정하며, 최대값은 조회된 데이터의 최고치에 따라 라이브러리가 자동 스케일링 하도록 설정
- <span style="color:red">노출</span> 항목
  - <span style="color:red">Run-time</span> 라벨 <span style="color:red">노출</span>
- 정책 참고 : POL-STA-003

**3-3  데이터 뷰 영역(차트 or 테이블)**
- 동작
  - 우측 조회 영역 설정 시 즉시 화면에 실시간으로 반영
  - 마우스 오버 시 해당 시점의 상세 데이터 <span style="color:red">Tooltip</span> 노출
    - <span style="color:red">Tooltip 노출 항목 : 날짜 · 요일, Total, Module · Unit별 Run-time</span>
- <span style="color:red">노출</span> 항목
  - 선택 항목별 <span style="color:red">Run-time</span> 기반의 단일 또는 다중 꺾은선 형태로 <span style="color:red">노출</span>
- 케이스 참고 : TI-STA-05-01/Case > Case 1
- 공통 UX 참고 : COMM-5-v
- 정책 참고 : POL-STA-003

**3-4  <span style="color:red">Module · Unit별 Run-time</span> 합계 정보**
- 정의
  - 필터에서 선택한 <span style="color:red">Module · Unit별 Run-time</span> 누적 합계 <span style="color:red">노출</span> 영역
- 동작
  - 선택 항목 변경 시 데이터 실시간 가변 연동
  - 선택 항목이 영역을 넘어갈 경우 스크롤 노출
- <span style="color:red">노출</span> 항목
  - Total (첫 순서 고정)
    - 선택된 <span style="color:red">Module · Unit 항목</span> 기준, 조회 기간 내 누적 <span style="color:red">Run-time</span> 총합 <span style="color:red">노출</span>
  - 선택된 <span style="color:red">Module · Unit 항목</span>
    - 개별 <span style="color:red">Module · Unit 항목</span>별 조회 기간 내 누적 <span style="color:red">Run-time</span> 각각 <span style="color:red">노출</span>
    - <span style="color:red">Common UX 정렬 규칙대로 노출 (정렬 규칙이 없으면 오름차순)</span>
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

**5  통계 대상(<span style="color:red">Module · Unit 항목</span>) 선택 영역 : Legend**
- Default
  - Module <span style="color:red">Tab</span> 활성화
  - <span style="color:red">Dropdown</span> 내 <span style="color:red">첫 번째</span> 항목 Select, 하위 전체 항목 Select
- 동작
  - Select All 선택 시 전체 항목 Select, 재 선택 시 전체 해제
  - 전체 해제 시 <span style="color:red">Legend</span> 선택 안내 문구 노출<span style="color:red">, 차트 범례 영역 숨김</span>
    - Please select one or more legends.
  - 모든 하위 항목이 Select될 경우, [Select All] 버튼도 자동으로 활성화 상태로 변경
  - 활성화된 개별 <span style="color:red">항목</span> 중 단 하나라도 클릭하여 해제할 경우, [Select All] 버튼은 즉시 비활성화(Off) 상태로 동적 변경
- <span style="color:red">노출</span> 항목
  - Module 단위 선택 시 노출 데이터
  - Unit 단위 선택 시 노출 데이터
  - <span style="color:red">Legend 항목은 Common UX 정렬 규칙대로 노출 (정렬 규칙이 없으면 오름차순)</span>
- 케이스 참고 : TI-STA-05-01/Case > Case 2, TI-STA-05-01/Case > Case 3, TI-STA-05-01/Case > Case <span style="color:red">8</span>, TI-STA-05-01/Case > Case 4, TI-STA-05-01/Case > Case 5, TI-STA-05-01/Case > Case 6, TI-STA-05-01/Case > Case 7
- 공통 UX 참고 : COMM-5-h, COMM-5-q, COMM-5-s
- 정책 참고 : POL-STA-003

**6  [Export] 버튼**
- 정의
  - 화면에 <span style="color:red">노출</span>된 통계 데이터 및 설정값을 CSV 파일로 내보내는 기능 버튼
- 동작
  - <span style="color:red">클릭 시 웹 브라우저 다운로드로 바로 내려받음 (저장 경로를 고르지 않음, 저장 위치는 브라우저 설정을 따름)</span>
- 포맷 (Format) : .csv
- 포함 데이터
  - <span style="color:red">Legend</span> 설정값, 필터 조건, 테이블 집계 결과값 등 화면 내 <span style="color:red">노출</span>된 전체 데이터셋 포함
- 공통 UX 참고 : COMM-5-c
- 정책 참고 : POL-STA-003, POL-COM-006

## 케이스

### Case 1. Chart 상세 데이터 Tooltip

- 디스크립션 번호 : 3-3
- 근거 (기존 원본 / 디스크립션 조건 / 요청자 / 기준 화면) : 기존 원본
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -

#### 1-1. 차트 내 특정 시점에 마우스 오버

### Case 2. Legend 전체 해제 시

- 디스크립션 번호 : 5
- 근거 (기존 원본 / 디스크립션 조건 / 요청자 / 기준 화면) : 기존 원본
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -

#### 2-1. Legend 전체 해제

### Case 3. Legend 유형별 Dropdown 노출 데이터

- 디스크립션 번호 : 5
- 근거 (기존 원본 / 디스크립션 조건 / 요청자 / 기준 화면) : 기존 원본
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -

- Module 선택 시, 시스템에서 관리하고 있는 전체 Module Type 항목 노출
- Unit 선택 시, Device를 포함하고 있는 Module Type 항목 노출

#### 1-1. Module 선택 시

#### 1-2. Unit 선택 시

### Case 4. Unit 단위 선택 시 노출 데이터

- 디스크립션 번호 : 5
- 근거 (기존 원본 / 디스크립션 조건 / 요청자 / 기준 화면) : 기존 원본
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -

#### 3-1. 하위 Unit(Device)이 1대 설치가 가능한 Module인 경우

- <span style="color:red">Module 이름</span> / Unit(Device)명 항목 노출
- 다중 선택 가능

#### 3-2. 하위 Unit(Device)이 2대 이상 설치가 가능한 Module인 경우

- <span style="color:red">Module</span> 단위 카테고리 구성 및 하위 Unit(Device)명 노출
- 다중 선택 가능

### Case 5. Module Type별 N대인 경우

- 디스크립션 번호 : 5
- 근거 (기존 원본 / 디스크립션 조건 / 요청자 / 기준 화면) : 기존 원본 (같은 CID의 다른 모양 프레임, 원본 번호 없음)
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -

### Case 6. 하위 Unit(Device)이 1대 설치가 가능한 Module인 경우

- 디스크립션 번호 : 5
- 근거 (기존 원본 / 디스크립션 조건 / 요청자 / 기준 화면) : 기존 원본 (같은 CID의 다른 모양 프레임, 원본 번호 없음)
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -

### Case 7. 하위 Unit(Device)이 2대 이상 설치가 가능한 Module인 경우

- 디스크립션 번호 : 5
- 근거 (기존 원본 / 디스크립션 조건 / 요청자 / 기준 화면) : 기존 원본 (같은 CID의 다른 모양 프레임, 원본 번호 없음)
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -

### Case <span style="color:red">8</span>. Module 단위 선택 시 노출 데이터

- 디스크립션 번호 : 5
- 근거 (기존 원본 / 디스크립션 조건 / 요청자 / 기준 화면) : 기존 원본 (원본 번호 Case 3, 같은 번호가 두 번 있어 뒤의 것을 끝 번호 다음으로)
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -

#### 8-1. Legend Module에서 Module Type 선택

- Legend에서 Module 선택 시 Module 단위 <span style="color:red">Legend</span> 선택 가능
- <span style="color:red">Dropdown</span>을 통한 Module Type 선택 필요
- Module Type 선택 시 N대의 <span style="color:red">Module 이름</span> 노출 및 다중 선택

## Alert · Confirm · Toast

없음

| 디스크립션 번호 | 종류 (Alert / Confirm / Toast) | 코드 | 언제 | 버튼 동작 |
| --- | --- | --- | --- | --- |

## 화면 예시 글자

| 디스크립션 번호 | 요소 | 예시 값 | 기준 |
| --- | --- | --- | --- |
| - | 화면 제목 | Instrument | 기존 원본 그대로 |
| 1 | Tab | Run-time Trend (선택) / Error Rate Trend | 기존 원본 그대로 (Service 화면, POL-STA-001 규칙 3) |
| 2 | Segmented Control | Chart (선택) / Table | 기존 원본 그대로, POL-STA-001 규칙 5 |
| 6 | 버튼 | Export | 기존 원본 그대로 |
| 3 | 영역 타이틀 · 단위 | Run-time Trend / Unit : hour | 기존 원본, 단위 괄호 뺌 (UI 기준 (2026-12-14 Tobe · UI 문구 대조)) |
| 3-4 | 합계 | Total 214 / Sample Storage 214 | 지어 씀: 3-3 일별 값 14개의 합 (기존 원본 107은 7일 합) |
| 3-1 | X축 날짜 14개 | 01/01 ~ 01/14 | 날짜 모양 UI 기준 (2026-12-14 Tobe · UI 문구 대조), 지어 씀: 기본 화면 예시 기간 Daily 전일 기준 최근 14일 (POL-STA-002 규칙 1, C3), 모양은 기존 원본 (asis 3543:440042) |
| 3-2 | Y축 | 20 · 16 · 12 · 8 · 4 · 0 | 기존 원본 값, 눈금 뒤 단위 뺌 (UI 기준 (2026-12-14 Tobe · UI 문구 대조)) |
| 3-3 | 꺾은선 1개 (점 14개) | Sample Storage 14 · 15 · 16 · 17 · 14 · 14 · 17 · 15 · 16 · 14 · 17 · 16 · 15 · 14 | 앞 7개는 기존 원본 (asis TI-STA-05-02 Sample Storage 행), 뒤 7개는 지어 씀 (C3, 하루 24시간 안) |
| 4 | Date Range | Daily (선택) / Monthly, 2026-01-01 ~ 2026-01-14 (기간 한 칸) | 지어 씀 (C3), 기간 한 칸 UI 기준 (2026-12-14 Tobe · UI 문구 대조) |
| 5 | Legend | Module (선택) / Unit, Sample Storage Dropdown, Sample Storage (선택) | 기존 원본 그대로 (Sample Storage 1대, 같은 Type 1대는 번호 없이 COMM-4-a(1/4)) |
| Case 1-1 · 3 · 4 · 5 · 6 · 7 · 8-1 | Module · Unit 이름 | `Consumable Storage (1)` 모양 (이름과 번호 사이 띄움), 차트 범례도 한 줄 | 반영 대기 TI-STA-05-01-R05 (C12) |
| Case 1-1 | Tooltip | 01/04 Sun / Total 41 / Consumable Storage (1) 9 · (2) 13 · (3) 11 · (4) 8 | 날짜 · 요일, Total과 값을 나눠 씀 (UI 기준 (2026-12-14 Tobe · UI 문구 대조)) |
| Case 5 | 합계 · 꺾은선 · Legend (조각: 차트 · 합계 · 조회 영역) | Total 301 / Consumable Storage (1) 53 · (2) 96 · (3) 70 · (4) 82, 꺾은선 4개 7점, X축 01/01 ~ 01/07, Legend Consumable Storage · Select All · Consumable Storage (1) ~ (4) | 기존 원본 그대로 (asis 같은 CID 프레임 3543:439821) |
| Case 6 | 합계 · 꺾은선 · Legend (조각: 차트 · 합계 · 조회 영역) | Total 301 / High-throughput Extraction (1) ~ (4) / M9600 53 · 96 · 70 · 82, 꺾은선 4개 7점, Legend High-throughput Extraction · Select All · High-throughput Extraction (1) ~ (4) / M9600 | 기존 원본 그대로 (asis 3543:440692), 이름은 띄어 씀 (C12) |
| Case 7 | 합계 · 꺾은선 · Legend (조각: 차트 · 합계 · 조회 영역) | Total 266 / Sample Pre-treatment (1) — Sample Aliquoting (Upper) 59 · Sample Processing (Lower) 50 / Sample Pre-treatment (2) — Sample Aliquoting (Upper) 84 · Sample Aliquoting (Lower) 73, 꺾은선 4개 7점, Legend Sample Pre-treatment · Select All · Sample Pre-treatment (1) · (2)와 Unit 4개 | 기존 원본 (asis 3543:440914) 합계 280 · 53 · 49 · 96 · 70을 TI-STA-05-02/Case > Case 3 표 행 합계로 맞춤 (C27) |
| Case 8-1 | PCR Setup 목록 | PCR Setup (1) · PCR Setup (2) · PCR Setup (3) · PCR Setup (4) | 기존 원본 `PCR Setupe(3)` 오타 고침 (C24), 이름 `glossary/modules.csv` |

## 화면 표기 글자

| 화면 표기 글자 (영어) | 출처 | Language ID |
| --- | --- | --- |
| Instrument | 화면 제목 | LID-EVT-005 |
| Run-time Trend | 화면 1 · 화면 3 | LID-STA-055 |
| Error Rate Trend | 화면 1 | LID-STA-056 |
| Chart | 화면 2 | LID-STA-006 |
| Table | 화면 2 | LID-STA-007 |
| Export | 화면 6 | LID-EVT-023 |
| Unit : hour | 화면 3 · 케이스 Case 5 · Case 6 · Case 7 | LID-STA-026 |
| Total | 화면 3-4 · 케이스 Case 1-1 · Case 5 · Case 6 · Case 7 | LID-SPT-023 |
| Mon | 케이스 Case 1-1 (Tooltip 날짜 뒤 요일) | LID-STA-009 |
| Tue | 케이스 Case 1-1 (Tooltip 날짜 뒤 요일) | LID-STA-010 |
| Wed | 케이스 Case 1-1 (Tooltip 날짜 뒤 요일) | LID-STA-011 |
| Thu | 케이스 Case 1-1 (Tooltip 날짜 뒤 요일) | LID-STA-012 |
| Fri | 케이스 Case 1-1 (Tooltip 날짜 뒤 요일) | LID-STA-013 |
| Sat | 케이스 Case 1-1 (Tooltip 날짜 뒤 요일) | LID-STA-014 |
| Sun | 케이스 Case 1-1 (Tooltip 날짜 뒤 요일) | LID-STA-015 |
| Date Range | 화면 4 | LID-STA-016 |
| Daily | 화면 4 | LID-STA-017 |
| Monthly | 화면 4 | LID-STA-018 |
| Legend | 화면 5 | LID-STA-019 |
| Module | 화면 5 | LID-EVT-012 |
| Unit | 화면 5 | LID-EVT-013 |
| Select All | 케이스 Case 1-1 · Case 2-1 · Case 3-1 · Case 3-2 · Case 5 · Case 6 · Case 7 · Case 8-1 | LID-STA-020 |
| Please select one or more legends. | 디스크립션 5 · 케이스 Case 2-1 | LID-STA-021 |
| Sample Storage | 화면 3-4 · 화면 5 · 케이스 Case 1-1 · Case 8-1 | LID-EVT-048 |
| Consumable Storage | 케이스 Case 1-1 · Case 2-1 · Case 5 · Case 8-1 | LID-EVT-049 |
| Sample Pre-treatment | 케이스 Case 1-1 · Case 1-2 · Case 3-2 · Case 7 · Case 8-1 | LID-EVT-050 |
| High-throughput Extraction | 케이스 Case 1-1 · Case 1-2 · Case 3-1 · Case 6 · Case 8-1 | LID-EVT-051 |
| Flexible Extraction | 케이스 Case 1-1 · Case 1-2 · Case 8-1 · Case 3-1 | LID-EVT-052 |
| PCR Setup | 케이스 Case 1-1 · Case 1-2 · Case 8-1 · Case 3-1 | LID-SPT-026 |
| Plate Sealing | 케이스 Case 1-1 · Case 1-2 · Case 8-1 · Case 3-2 | LID-SPT-032 |
| Universal PCR | 케이스 Case 1-1 · Case 1-2 · Case 8-1 · Case 3-2 | LID-EVT-053 |
| Sample Aliquoting (Upper) | 케이스 Case 3-2 · Case 7 | LID-STA-057 |
| Sample Aliquoting (Lower) | 케이스 Case 3-2 · Case 7 | LID-STA-058 |
| Sample Processing (Lower) | 케이스 Case 3-2 · Case 7 | LID-STA-059 |
| M9600 | 케이스 Case 3-1 · Case 6 | LID-EVT-058 |
| STARlet | 케이스 Case 3-1 | LID-EVT-059 |
| Sealer | 케이스 Case 3-2 | LID-INS-058 |
| CFX96 | 케이스 Case 3-2 | LID-EVT-060 |
