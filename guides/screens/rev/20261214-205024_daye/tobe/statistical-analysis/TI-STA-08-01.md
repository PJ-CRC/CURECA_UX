---
cid: TI-STA-08-01
pair_cid:
tl_relation: 단독   # 동일 | 권한 차이 | 기능 추가 | 단독
title: Event Trend - Chart
path: Statistical Analysis > Event
type: Tab          # Page | Popup | Tab
version: 2.1.14
date: 2026.10.26
author: 정다예
client_mode: []
user_type: [Service, Admin, User]
policies: [POL-STA-001, POL-STA-002, POL-STA-003, POL-STA-006, POL-EVT-001, POL-COM-006]
basis: 2026-12-10 10:49 · history 90b7537d9
basis_versions:
  rules: CURECA 작업규칙 @2026-12-10 10:17
  policy: CURECA 정책서 @2026-12-10 10:29
  glossary: 기준데이터 @2026-12-10 10:31
  screens: 화면 정의서 @2026-12-10 10:31
  common_ux: Common UX (common-ux/comm-index.md) @2026-12-09 14:23
source: tobe
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5696-17028
---
# TI-STA-08-01 Event Trend - Chart

- T/L 차이: T-IOS 단독 (IA에 L 짝 없음)
- 호출하는 화면: [TI-STA-08-02] Event Trend - Table ((2) Table 선택)
- 호출되는 곳: LNB > Statistical Analysis > Event (Tab Event Trend, View Chart), [TI-STA-08-02] (2) Chart 선택
- 반영 대기 항목: `pending/open.md`에서 이 CID로 찾음
- 화면 변경 이력: `screen-history.md`의 이 CID 줄

## 디스크립션

**0  Event _ Event Trend 화면**
- 정의
  - 사용자가 조회한 기간 내 <span style="color:red">Event Type</span>별/<span style="color:red">Module</span>별 <span style="color:red">Event</span> 발생 건수 정보 제공
- 동작
  - 최초 진입 후, 데이터 로딩 시 <span style="color:red">Skeleton 노출</span>
  - 공통 UX 참고 : COMM-5-k
- 데이터 산출식
  - <span style="color:red">Event</span> 발생 건수 = 조회 기간 내 발생한 <span style="color:red">Event Level이 Error, Warning인 Event의 수</span>
  - <span style="color:red">Event Status(Open, Closed)와 관계없이 셈</span>
  - <span style="color:red">Error와 Warning은 나누지 않고 합계로 노출</span>
- User Type : Service, Admin, User
- 정책 참고 : POL-STA-001, POL-STA-006, POL-EVT-001

**1  통계 지표 정보 영역(Tab)**
- Default
  - 최초 화면 진입 시 첫번째 탭을 기본 선택 상태로 노출
- Tab <span style="color:red">노출</span> 항목
  - Event Trend
- 공통 UX 참고 : COMM-5-s
- 정책 참고 : POL-STA-001

**2  차트 형태 영역(Segmented Control)**
- Default
  - 최초 화면 진입 시 <span style="color:red">Chart</span>를 기본 선택 상태로 노출
- 동작
  - Chart 선택 시 꺾은선 그래프로 <span style="color:red">노출</span>
  - 화면 참고 : TI-STA-08-01
  - Table 선택 시 표로 <span style="color:red">노출</span>
  - 화면 참고 : TI-STA-08-02
- 공통 UX 참고 : COMM-5-s
- 정책 참고 : POL-STA-001

**3  Event 추이 통계 영역**
- 정의
  - 사용자가 선택한 필터 조건에 따른 <span style="color:red">Event</span> 발생 건수 변동 추이 비교 영역
- 동작
  - 우측 조회 영역 설정 시 즉시 화면에 실시간으로 반영
- <span style="color:red">노출</span> 항목
  - 타이틀 : Event Trend
  - 발생 건수 단위 정보 : <span style="color:red">Unit : count</span>
  - 기간별/항목별 <span style="color:red">Event</span> 발생 건수 추이 차트 및 수치 정보
- 정책 참고 : POL-STA-003

**3-1  조회 기간(X축) 정보**
- 동작
  - 텍스트 겹침 방지를 위해 라이브러리의 Auto-skip 기능 활성화 및 가로 폭에 따른 라벨 개수 자동 최적화
- <span style="color:red">노출</span> 항목
  - 사용자가 설정한 조회 기간 일자별/월별 날짜 <span style="color:red">노출</span>

**3-2  발생 건수(Y축) 정보**
- 동작
  - Y축의 최소값은 0으로 고정하며, 최대값은 조회된 데이터의 최고치에 따라 라이브러리가 자동 스케일링 하도록 설정
  - 발생 건수는 정수 단위로 라벨 <span style="color:red">노출</span>
- <span style="color:red">노출</span> 항목
  - 발생 건수 라벨 <span style="color:red">노출</span>
- 정책 참고 : POL-STA-003

**3-3  데이터 뷰 영역<span style="color:red">(차트)</span>**
- 동작
  - 우측 조회 영역 설정 시 즉시 화면에 실시간으로 반영
  - 마우스 오버 시 해당 시점의 상세 데이터 <span style="color:red">Tooltip</span> 노출
    - <span style="color:red">Tooltip 노출 항목 : 날짜 · 요일, Total, 선택 항목별 Event 발생 건수</span>
- <span style="color:red">노출</span> 항목
  - 선택 항목별 <span style="color:red">Event</span> 발생 건수 기반의 단일 또는 다중 꺾은선 형태로 <span style="color:red">노출</span>
- 케이스 참고 : TI-STA-08-01/Case > Case 1
- 공통 UX 참고 : COMM-5-v
- 정책 참고 : POL-STA-003

**3-4  항목별 <span style="color:red">Event</span> 발생 건수 합계 정보**
- 정의
  - 필터에서 선택한 항목(Event Type 또는 Module)별 <span style="color:red">Event</span> 발생 건수 누적 합계 <span style="color:red">노출</span> 영역
- 동작
  - 선택 항목 변경 시 데이터 실시간 가변 연동
  - 선택 항목이 영역을 넘어갈 경우 스크롤 노출
- <span style="color:red">노출</span> 항목
  - Total (첫 순서 고정)
    - 선택된 항목 기준, 조회 기간 내 누적 <span style="color:red">Event</span> 발생 건수 총합 <span style="color:red">노출</span>
  - 선택된 항목
    - 개별 항목별 조회 기간 내 누적 <span style="color:red">Event</span> 발생 건수 각각 <span style="color:red">노출</span>
    - <span style="color:red">Module은 Module 노출 순서, Event Type은 오름차순으로 노출</span>
- 정책 참고 : POL-STA-003, POL-STA-006

**4  통계 일자 설정 영역 : Date Range**
- Default : Daily 탭 활성화, 전일 기준 최근 14일간 데이터 노출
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
    - 단, 변환된 일자 범위가 Daily 최대 조회 한도(3개월/90일)를 초과할 경우, <span style="color:red">종료일</span>을 기준으로 역산하여 최대 3개월(90일) 범위로 기간 노출
- 공통 UX 참고 : COMM-5-d, COMM-5-h
- 정책 참고 : POL-STA-002

**5  통계 대상(<span style="color:red">Event Type</span>) 선택 영역 : Legend**
- Default
  - Event Type 탭 활성화
  - 하위 전체 항목 Select
- 동작
  - Event Type / Module 탭 중 단일 선택
  - Module 탭 선택 시 Module Type <span style="color:red">Dropdown</span> 노출
    - <span style="color:red">Dropdown</span> 내 첫번째 항목 Select, 하위 전체 항목 Select
  - Select All 선택 시 전체 항목 Select, 재 선택 시 전체 해제
  - 전체 해제 시 범례 선택 안내 문구 노출<span style="color:red">, 차트 범례 영역 미노출</span>
    - Please select one or more legends.
    - 케이스 참고 : TI-STA-08-01/Case > Case 2
  - 모든 하위 항목이 Select될 경우, [Select All] 버튼도 자동으로 활성화 상태로 변경
  - 활성화된 개별 칩 중 단 하나라도 클릭하여 해제할 경우, [Select All] 버튼은 즉시 비활성화(Off) 상태로 동적 변경
  - <span style="color:red">Module 기준으로 볼 때 Module이 없는 Event(System 등)는 빼고 노출</span>
- <span style="color:red">노출</span> 항목
  - Event Type 선택 시 노출 데이터
    - Instrument, Inventory, Sample, System
  - Module Type <span style="color:red">Dropdown</span> 노출 데이터
    - 케이스 참고 : TI-STA-08-01/Case > Case 3
  - Module 단위 선택 시 노출 데이터
    - 케이스 참고 : TI-STA-08-01/Case > Case 4
  - <span style="color:red">Module은 Module 노출 순서, Event Type은 오름차순으로 노출</span>
- 공통 UX 참고 : COMM-5-c, COMM-5-h, COMM-5-q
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

- 디스크립션 번호 : 3-3
- 근거 (기존 원본 / 디스크립션 조건 / 요청자 / 기준 화면) : 기존 원본
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -

#### 1-1. 차트 내 특정 시점에 마우스 오버

### Case 2. Legend 전체 해제 시

- 디스크립션 번호 : 5
- 근거 (기존 원본 / 디스크립션 조건 / 요청자 / 기준 화면) : 기존 원본
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -

#### 2-1. Legend 전체 해제

### Case 3. Module / Dropdown 노출 데이터

- 디스크립션 번호 : 5
- 근거 (기존 원본 / 디스크립션 조건 / 요청자 / 기준 화면) : 기존 원본
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -

#### 3-1. Legend Module 탭에서 Module Type Dropdown 열기

- Module 선택 시, 시스템에서 관리하고 있는 전체 Module Type 항목 노출

### Case 4. Module 단위 선택 시 노출 데이터

- 디스크립션 번호 : 5
- 근거 (기존 원본 / 디스크립션 조건 / 요청자 / 기준 화면) : 기존 원본
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -

#### 4-1. Legend Module에서 Module Type 선택

- Legend에서 Module 선택 시 Module 단위 범례 선택 가능
- <span style="color:red">Dropdown</span>을 통한 Module Type 선택 필요
- Module Type 선택 시 N대의 <span style="color:red">Module</span>명 노출 및 다중 선택

## Alert · Confirm · Toast

없음

| 디스크립션 번호 | 종류 (Alert / Confirm / Toast) | 코드 | 언제 | 버튼 동작 |
| --- | --- | --- | --- | --- |

## 화면 예시 글자

| 디스크립션 번호 | 요소 | 예시 값 | 기준 |
| --- | --- | --- | --- |
| 1 | Tab | Event Trend | 기존 원본 그대로 |
| 2 | Segmented Control | Chart / Table (Chart 선택) | 기존 원본 그대로, POL-STA-001 규칙 5 |
| 3 | 영역 타이틀 · 단위 | Event Trend / Unit : count | 단위 괄호 뺌 (UI 기준 (2026-12-14 Tobe · UI 문구 대조)) |
| 3-1 | X축 | 01/01 ~ 01/07 (7개) | 날짜 모양 UI 기준 (2026-12-14 Tobe · UI 문구 대조), 기존 원본 (asis 3543:471380) |
| 3-2 | Y축 | 25 · 20 · 15 · 10 · 5 · 0 | 기존 원본 그대로 (asis 3543:471421) |
| 3-3 | 꺾은선 | 4줄 (Event Type 4개) | 기존 원본 그대로 (asis 3543:471440 · 471449 · 471458 · 471467) |
| 3-4 | 합계 | Total 215 / Instrument 27 / Inventory 84 / Sample 61 / System 43 | 기존 원본 그대로 (asis 3543:471388), Event Type 값 status-values.csv |
| 4 | Date Range | Daily (선택) / Monthly, 2026-01-01 ~ 2026-01-07 (기간 한 칸) | 기존 원본 값, 기간 한 칸 UI 기준 (2026-12-14 Tobe · UI 문구 대조) |
| 5 | Legend | Event Type (선택) / Module, Select All · Instrument · Inventory · Sample · System 모두 선택 | 기존 원본 그대로, POL-STA-003 정의 (Event Type 값 status-values.csv) |
| 6 | 버튼 | Export | 기존 원본 그대로 |
| Case 1-1 | Tooltip · Legend · 합계 | Tooltip 01/04 Sun / Total 41 / Consumable Storage (1) 9 · (2) 13 · (3) 11 · (4) 8 — 날짜 · 요일, Total과 값을 나눠 씀 (UI 기준 (2026-12-14 Tobe · UI 문구 대조)), 그 밖은 기존 원본 그대로 (Module 이름 띄어 씀: Consumable Storage (1) ~ (4), 합계 Consumable / Storage (1) → Consumable Storage (1)) | 기존 원본 (asis 3543:472514 · 3543:472773), glossary.md 표기 규칙 |
| Case 2-1 | 안내 문구 | Please select one or more legends. | 기존 원본 그대로 |
| Case 3-1 | Dropdown 목록 8개 | Sample Storage / Consumable Storage / Sample Pre-treatment / High-throughput Extraction / Flexible Extraction / PCR Setup / Plate Sealing / Universal PCR | 기존 원본 그대로, modules.csv |
| Case 4-1 | Legend 8개 (Module Type마다 Select All + 4대) | Sample Storage (1) ~ (4) / Consumable Storage (1) ~ (4) / Sample Pre-treatment (1) ~ (4) / High-throughput Extraction (1) ~ (4) / Flexible Extraction (1) ~ (4) / PCR Setup (1) ~ (4) / Plate Sealing (1) ~ (4) / Universal PCR (1) ~ (4) | 기존 원본 8개 (이름과 번호 사이 띄어 씀, PCR Setupe → PCR Setup), glossary.md 표기 규칙 · modules.csv |

## 화면 표기 글자

| 화면 표기 글자 (영어) | 출처 | Language ID |
| --- | --- | --- |
| Event | 화면 제목 | LID-INS-018 |
| Event Trend | 화면 1 · 화면 3 | LID-STA-066 |
| Chart | 화면 2 | LID-STA-006 |
| Table | 화면 2 | LID-STA-007 |
| Export | 화면 6 | LID-EVT-023 |
| Unit : count | 화면 3 | LID-STA-008 |
| Total | 화면 3-4 · 케이스 Case 1-1 | LID-SPT-023 |
| Instrument | 화면 3-4 · 화면 5 | LID-EVT-005 |
| Inventory | 화면 3-4 · 화면 5 | LID-IVT-001 |
| Sample | 화면 3-4 · 화면 5 | LID-SPT-022 |
| System | 화면 3-4 · 화면 5 | LID-EVT-009 |
| Date Range | 화면 4 | LID-STA-016 |
| Daily | 화면 4 | LID-STA-017 |
| Monthly | 화면 4 | LID-STA-018 |
| Legend | 화면 5 | LID-STA-019 |
| Event Type | 화면 5 | LID-STA-067 |
| Module | 화면 5 | LID-EVT-012 |
| Select All | 화면 5 | LID-STA-020 |
| Please select one or more legends. | 디스크립션 5 · 케이스 Case 2-1 | LID-STA-021 |
| Sample Storage | 케이스 Case 3-1 · Case 4-1 | LID-EVT-048 |
| Consumable Storage | 케이스 Case 1-1 · Case 3-1 · Case 4-1 | LID-EVT-049 |
| Sample Pre-treatment | 케이스 Case 3-1 · Case 4-1 | LID-EVT-050 |
| High-throughput Extraction | 케이스 Case 3-1 · Case 4-1 | LID-EVT-051 |
| Flexible Extraction | 케이스 Case 3-1 · Case 4-1 | LID-EVT-052 |
| PCR Setup | 케이스 Case 3-1 · Case 4-1 | LID-SPT-026 |
| Plate Sealing | 케이스 Case 3-1 · Case 4-1 | LID-SPT-032 |
| Universal PCR | 케이스 Case 3-1 · Case 4-1 | LID-EVT-053 |
| Mon | 케이스 Case 1-1 (Tooltip 날짜 뒤 요일) | LID-STA-009 |
| Tue | 케이스 Case 1-1 (Tooltip 날짜 뒤 요일) | LID-STA-010 |
| Wed | 케이스 Case 1-1 (Tooltip 날짜 뒤 요일) | LID-STA-011 |
| Thu | 케이스 Case 1-1 (Tooltip 날짜 뒤 요일) | LID-STA-012 |
| Fri | 케이스 Case 1-1 (Tooltip 날짜 뒤 요일) | LID-STA-013 |
| Sat | 케이스 Case 1-1 (Tooltip 날짜 뒤 요일) | LID-STA-014 |
| Sun | 케이스 Case 1-1 (Tooltip 날짜 뒤 요일) | LID-STA-015 |
