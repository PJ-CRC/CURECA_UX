---
cid: TI-STA-01-01
pair_cid:
tl_relation: 단독   # 동일 | 권한 차이 | 기능 추가 | 단독
title: Test Count - Chart
path: Statistical Analysis > Test Analytics
type: Tab          # Page | Popup | Tab
version: 2.1.01
date: 2026.08.07
author: 정다예
client_mode: []
user_type: [Service, Admin, User]
policies: [POL-STA-001, POL-STA-002, POL-STA-003, POL-STA-004, POL-COM-006]
basis: 2026-12-14 10:25 · history 32c1f1bc69
basis_versions:
  rules: CURECA 작업규칙 @2026-12-11 10:43
  policy: CURECA 정책서 @2026-12-13 17:08
  glossary: 기준데이터 @2026-12-14 10:13
  screens: 화면 정의서 @2026-12-14 10:19
  common_ux: Common UX (common-ux/comm-index.md) @2026-12-14 10:08
source: tobe
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6059-22584
---
# TI-STA-01-01 Test Count - Chart

- T/L 차이: T-IOS 단독 (IA에 L 짝 없음)
- 호출하는 화면: [TI-STA-01-02] Test Count - Table ((6-3) Table 선택), [TI-STA-02-01] Test Ratio - Chart · [TI-STA-03-01] Test TAT - Chart · [TI-STA-04-01] Test Cost - Chart ((6) Key Metrics)
- 호출되는 곳: LNB > Statistical Analysis > Test Analytics (Key Metrics Test Count, View Chart), [TI-STA-01-02] Chart 선택, [TI-STA-02-01] · [TI-STA-03-01] · [TI-STA-04-01] Test Count 선택
- 반영 대기 항목: `pending/open.md`에서 이 CID로 찾음
- 화면 변경 이력: `screen-history.md`의 이 CID 줄

## 디스크립션

**0  Test Analytics _ Test Count 화면**
- 정의
  - 사용자가 조회한 기간 내 검사 항목 별 검사 건 수 정보 제공
  - <span style="color:red">검사 건수는 오더 기준으로 세며 Completed, Failed와 관계없이 모두 셈</span>
- User Type : Service, Admin, User
- 정책 참고 : POL-STA-001, POL-STA-004

**1  차트 타이틀**
- 정의
  - 사용자가 선택한 Key Metrics 항목 노출

**2  검사 항목별 검사 건 수 합계 정보 영역**
- 정의
  - 필터에서 선택한 검사 항목별 검사 건수 누적 합계 <span style="color:red">노출</span> 영역
- 동작
  - 전체 테이블 너비 100% 고정
  - 노출 열 개수에 따라 너비 자동 균등 분할
  - 선택 항목 변경 시 데이터 실시간 가변 연동
- 테이블 노출 항목
  - Total (첫 번째 열 고정)
    - 선택된 검사 항목 기준, 조회 기간 내 누적 검사 건수 총합 <span style="color:red">노출</span>
  - 검사 항목별 열 (RP1 ~ STI-12 등)
    - 선택된 개별 검사 항목별, 조회 기간 내 누적 검사 건수 각각 <span style="color:red">노출</span>
    - <span style="color:red">~~마스터 코드 순서에 따라 좌→우 고정 배치~~</span>
    - <span style="color:red">Common UX 정렬 규칙을 따르고, 규칙이 없는 항목은 오름차순으로 좌→우 배치</span>
- 공통 UX 참고 : COMM-5-g
- 정책 참고 : POL-STA-003, POL-STA-004

**3  검사 건수 추이 통계 영역**
- 정의
  - 사용자가 선택한 필터 조건에 따른 검사 건수 변동 추이 비교 영역
- 동작
  - 우측 조회 영역 설정 시 즉시 화면에 실시간으로 반영
- 정책 참고 : POL-STA-003

**3-1  조회 기간(X축) 정보**
- 동작
  - 텍스트 겹침 방지를 위해 라이브러리의 Auto-skip 기능 활성화 및 가로 폭에 따른 라벨 개수 자동 최적화
- 노출 항목
  - 사용자가 설정한 조회 기간 일자별/월별 날짜 <span style="color:red">노출</span>

**3-2  검사 건 수(Y축) 정보**
- 동작
  - Y축의 최소값은 0으로 고정하며, 최대값은 조회된 데이터의 최고치에 따라 라이브러리가 자동 스케일링 하도록 설정
- 노출 항목
  - 검사 건수 라벨 <span style="color:red">노출</span>
  - 검사 건 수 단위 정보 (Unit : count)
- 정책 참고 : POL-STA-003

**3-3  데이터 뷰 영역(<span style="color:red">차트</span>)**
- 동작
  - 우측 조회 영역 설정 시 즉시 화면에 실시간으로 반영
  - 마우스 오버 시 해당 시점의 상세 데이터 <span style="color:red">Tooltip</span> 노출
- 노출 항목
  - 선택 항목별 검사 건수 기반의 다중 꺾은선 형태로 <span style="color:red">노출</span>
- 공통 UX 참고 : COMM-5-v
- 정책 참고 : POL-STA-003
- 케이스 참고 : TI-STA-01/Case > Case 1

**4  차트 범례 영역**
- 노출 조건
  - 사용자가 선택한 검사 항목이 1개 이상일 경우 영역 노출
  - 사용자가 선택한 검사 항목이 0개일 경우 해당 영역 미노출
- 정책 참고 : POL-STA-003
- 케이스 참고 : TI-STA-01/Case > Case 3

**5  [Export] 버튼**
- 정의
  - 화면에 <span style="color:red">노출</span>된 통계 데이터 및 설정값을 CSV 파일로 내보내는 기능 버튼
- 동작
  - <span style="color:red">클릭 시 웹 브라우저 다운로드로 바로 내려받음 (저장 경로를 고르지 않음, 저장 위치는 브라우저 설정을 따름)</span>
- 포맷 (Format) : .csv
- 포함 데이터
  - <span style="color:red">Legend</span> 설정값, 필터 조건, 테이블 집계 결과값 등 화면 내 <span style="color:red">노출</span>된 전체 데이터셋 포함
- 공통 UX 참고 : COMM-5-c
- 정책 참고 : POL-STA-003, POL-COM-006

**6  통계 지표 정보**
- Default : <span style="color:red">Test Analytics 메뉴에 들어오면 Test Count가 선택됨</span>
- 동작
  - 단일 선택, 다른 항목 선택 시 기존 활성화된 항목은 비활성화
  - 필터 옵션 변경 이후 다른 지표를 선택할 경우, 각 Filter Options의 <span style="color:red">Default</span> 세팅 값으로 재로딩
  - 데이터 로딩 시 화면 노출
- 노출 항목
  - Test Count, Test Ratio, Test TAT, Test Cost
- 공통 UX 참고 : COMM-5-s
- 정책 참고 : POL-STA-001, POL-STA-003
- 케이스 참고 : TI-STA-01/Case > Case 2

**6-1  통계 일자 설정 영역 : Date Range**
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

**6-2  통계 대상(검사 항목) 선택 영역 : Legend**
- Default : Product <span style="color:red">Tab</span> 활성화, 전체 항목 Select
- Select All 선택 시 전체 항목 Select, 재 선택 시 전체 해제
- 전체 해제 시 <span style="color:red">Legend</span> 선택 안내 문구 노출
  - Please select one or more legends.
- 모든 검사 항목이 Select될 경우, [Select All] 버튼도 자동으로 활성화 상태로 변경
- 활성화된 개별 <span style="color:red">항목</span> 중 단 하나라도 클릭하여 해제할 경우, [Select All] 버튼은 즉시 비활성화(Off) 상태로 동적 변경
- 노출 항목
  - Product <span style="color:red">Tab</span> 선택 시
    - <span style="color:red">Assay Pack으로 등록된 검사 항목이 모두 노출 (그 사이트가 검사하는 항목 모두, 30개 모두일 수도 있음)</span>
    - <span style="color:red">~~RP1, RP2, RP3, PB, GI-V, GI-B1, GI-B2, GI-P, Allplex HPV28, STI-12~~</span>
  - Sample Type <span style="color:red">Tab</span> 선택 시
    - Swab, Aspirate, BAL, Saliva, Sputum, Raw stool, Cary-blair, eNAT stool, Fecal swab, Thinprep, Surepath, Cellpreserv, Urine, Semen
- 정렬 (노출 항목)
  - <span style="color:red">Common UX 정렬 규칙을 따르고, 규칙이 없는 항목은 오름차순</span>
- 공통 UX 참고 : COMM-4-a, COMM-5-f, COMM-5-q, COMM-5-s
- 정책 참고 : POL-STA-003
- 케이스 참고 : TI-STA-01/Case > Case 3, TI-STA-01/Case > Case 4

**6-3  차트 형태 선택 영역**
- <span style="color:red">Default : Chart 선택</span>
- Chart 선택 시 꺾은선 그래프로 <span style="color:red">노출</span>
- Table 선택 시 표로 <span style="color:red">노출</span>
- 공통 UX 참고 : COMM-5-s
- 정책 참고 : POL-STA-001
- 화면 참고 : TI-STA-01-01, TI-STA-01-02

## 케이스

### Case 1. Chart 상세 데이터 Tooltip

- 디스크립션 번호 : 3-3
- 근거 (기존 원본 / 디스크립션 조건 / 요청자 / 기준 화면) : 기존 원본
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -

#### 1-1. 차트 내 특정 시점에 마우스 호버

- 1. Chart 상세 데이터 Tooltip
  - 노출 조건 : 차트 내 특정 시점(<span style="color:red">일별 또는 월별 시점</span>)에 마우스 호버 시 해당 마우스 포인터 위치를 기준으로 <span style="color:red">Tooltip</span> 노출
- 1-1. 시점 및 총합 정보
  - 노출 항목 : 호버된 해당 일자 또는 월 정보 노출 / 선택된 검사 항목들의 해당 시점 기준 총 검사 건수 합산 값을 Total : 총 건수 형태로 노출
- 1-2. 개별 항목 리스트 정보
  - 노출 항목 : 해당 시점에 발생한 항목별 누적 검사 건수 수치 노출

### Case 2. 데이터 로딩 중 Case

- 디스크립션 번호 : 6
- 근거 (기존 원본 / 디스크립션 조건 / 요청자 / 기준 화면) : 기존 원본
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -

#### 2-1. 데이터 로딩 중

### Case 3. Legend 전체 해제 시

- 디스크립션 번호 : 4, 6-2
- 근거 (기존 원본 / 디스크립션 조건 / 요청자 / 기준 화면) : 기존 원본
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -

#### 3-1. Chart 모드일 경우

#### 3-2. Table 모드일 경우

### Case 4. Legend 유형별 노출 데이터

- 디스크립션 번호 : 6-2
- 근거 (기존 원본 / 디스크립션 조건 / 요청자 / 기준 화면) : 기존 원본
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -

#### 4-1. Product 선택 시

#### 4-2. Sample Type 선택 시

## Alert · Confirm · Toast

| 디스크립션 번호 | 종류 (Alert / Confirm / Toast) | 코드 | 언제 | 버튼 동작 |
| --- | --- | --- | --- | --- |
| 없음 | | | | |

## 화면 예시 글자

| 디스크립션 번호 | 요소 | 예시 값 | 기준 |
| --- | --- | --- | --- |
| - | 화면 제목 | Test Analytics | 기존 원본 그대로 |
| 1 | 차트 타이틀 · 버튼 | Test Count / Export | 기존 원본 그대로 |
| 2 | 합계 표 (검사 항목 열 10개) | Total 678,000 / RP1 75,000 · RP2 64,150 · RP3 64,550 · PB 81,900 · GI-V 69,900 · GI-B1 69,200 · GI-B2 56,850 · GI-P 69,900 · Allplex HPV28 65,650 · STI-12 60,900 | 지어 씀: 3-3 일별 값 14개의 합 (앞 7일은 기존 원본 TI-STA-01-02 추이 표, 뒤 7일은 앞 7일 되풀이, C2. TI-STA-01-02 추이 표와 같은 데이터 — 01-14는 데이터 없음, STI-12 01-10은 0, 1단계 답 Q3). 검사 항목 이름 `glossary/test-items.csv` |
| 3-1 | X축 날짜 14개 | 01-01 ~ 01-14 | 지어 씀: 기본 조회 기간 Daily 전일 기준 최근 14일 (POL-STA-002 규칙 1, C2), 모양은 기존 원본 (asis 3543:412518) |
| 3-2 | Y축 | (Unit : count) / 10,000 · 8,000 · 6,000 · 4,000 · 2,000 · 0 | 기존 원본 그대로 |
| 3-3 | 꺾은선 10개 (점 13개) | 검사 항목마다 기존 원본 TI-STA-01-02 추이 표 7일 값 → 뒤 6일 같은 값 되풀이 (01-14는 데이터 없음이라 점 없음, STI-12 01-10은 0) | 기존 원본 (asis TI-STA-01-02 추이 표) + 지어 씀 (C2, TI-STA-01-02 추이 표와 같은 데이터) |
| 4 | 차트 범례 | RP1 · RP2 · RP3 · PB · GI-V · GI-B1 · GI-B2 · GI-P · Allplex HPV28 · STI-12 | 기존 원본 그대로, `glossary/test-items.csv` |
| 6 | Key Metrics | Test Count (선택) / Test Ratio / Test TAT / Test Cost | 기존 원본 그대로, POL-STA-001 규칙 4 |
| 6-1 | Date Range | Daily (선택) / Monthly, 2026-01-01 · 2026-01-14 | 지어 씀 (C2) |
| 6-2 | Legend | Product (선택) / Sample Type, Select All (선택), RP1 ~ STI-12 10개 (선택) | 기존 원본 그대로 (등록된 검사 항목 예시, `glossary/test-items.csv`) |
| 6-3 | View | Chart (선택) / Table | 기존 원본 그대로, POL-STA-001 규칙 5 |
| Case 1-1 | Tooltip | 01-04 / Total : 52,750 / RP1 6,200 · RP2 4,750 · RP3 4,750 · PB 3,850 · GI-V 3,850 · GI-B1 3,900 · GI-B2 4,750 · GI-P 6,100 · Allplex HPV28 7,300 · STI-12 7,300 | 기존 원본 그대로 (01-04 열 합과 같음) |

## 화면 표기 글자

| 화면 표기 글자 (영어) | 출처 | Language ID |
| --- | --- | --- |
| Test Analytics | 화면 제목 | LID-STA-001 |
| Test Count | 화면 1 · 화면 6 | LID-STA-002 |
| Export | 화면 5 | LID-EVT-023 |
| Total | 화면 2 · 케이스 Case 1-1 | LID-SPT-023 |
| Unit : count | 화면 3-2 | LID-STA-008 |
| Key Metrics | 화면 6 | LID-STA-070 |
| Test Ratio | 화면 6 | LID-STA-003 |
| Test TAT | 화면 6 | LID-STA-004 |
| Test Cost | 화면 6 | LID-STA-005 |
| Filter Options | 화면 6 | LID-STA-071 |
| Date Range | 화면 6-1 | LID-STA-016 |
| Daily | 화면 6-1 | LID-STA-017 |
| Monthly | 화면 6-1 | LID-STA-018 |
| Mon | 화면 6-1 (달력) | LID-STA-009 |
| Tue | 화면 6-1 (달력) | LID-STA-010 |
| Wed | 화면 6-1 (달력) | LID-STA-011 |
| Thu | 화면 6-1 (달력) | LID-STA-012 |
| Fri | 화면 6-1 (달력) | LID-STA-013 |
| Sat | 화면 6-1 (달력) | LID-STA-014 |
| Sun | 화면 6-1 (달력) | LID-STA-015 |
| * Current Month : Total up to yesterday | 화면 6-1 (월 달력) | LID-STA-022 |
| Done | 화면 6-1 (달력) | LID-EVT-025 |
| Legend | 화면 6-2 | LID-STA-019 |
| Product | 화면 6-2 · 케이스 Case 4-1 | LID-RUN-023 |
| Sample Type | 화면 6-2 · 케이스 Case 4-2 | LID-STN-023 |
| Select All | 화면 6-2 | LID-STA-020 |
| View | 화면 6-3 | LID-STN-218 |
| Chart | 화면 6-3 | LID-STA-006 |
| Table | 화면 6-3 | LID-STA-007 |
| Please select one or more legends. | 디스크립션 6-2 · 케이스 Case 3-1 · 3-2 | LID-STA-021 |
