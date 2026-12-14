---
cid: TI-STA-05
pair_cid:
tl_relation: 단독   # 동일 | 권한 차이 | 기능 추가 | 단독
title: Test Forecasting
path: Statistical Analysis > Test Forecasting
type: Page          # Page | Popup | Tab
version: 2.0
date: 2026.06.15
author: 정다예
client_mode: []
user_type: [Service, Admin, User]
policies: [POL-STA-001, POL-STA-003, POL-STA-005]
basis: 2026-12-09 15:01 · history 0a6950901
basis_versions:
  rules: CURECA 작업규칙 @2026-12-07 13:28
  policy: CURECA 정책서 @2026-12-09 14:29
  glossary: 기준데이터 @2026-12-09 14:28
  screens: 화면 정의서 @2026-12-09 14:54
  common_ux: Common UX (common-ux/comm-index.md) @2026-12-09 14:23
source: tobe
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5594-2
---
# TI-STA-05 Test Forecasting

- T/L 차이: T-IOS 단독 (IA에 L 짝 없음)
- 호출하는 화면: 없음 (Tooltip · 케이스만)
- 호출되는 곳: LNB > Statistical Analysis > Test Forecasting
- 반영 대기 항목: `pending/open.md`에서 이 CID로 찾음
- 화면 변경 이력: `screen-history.md`의 이 CID 줄

## 디스크립션

**0  Test Forecasting 화면**
- 정의
  - 사용자가 선택한 예측 기간 기준으로 과거 데이터 및 예측 데이터 비교 정보 제공
- User Type : Service, Admin, User
- 정책 참고 : POL-STA-001

**1  예측 기간 및 검사 항목 대상 선택 영역**
- Forecast Range
  - Default : <span style="color:red">~~미선택 상태~~</span> <span style="color:red">1 Week 선택 (조회는 [Apply]를 눌러야 함)</span>
  - 선택 옵션 (택 1) : 1 Week / 2 Weeks / 1 Month
  - 선택 시 내부 데이터 계산 방식
    - 1 Week 선택 : 어제 기준 최근 30일 과거 데이터를 통해 오늘 <span style="color:red">포함</span> 7일 미래 데이터 예측
    - 2 Weeks 선택 : 어제 기준 최근 60일 과거 데이터를 통해 오늘 <span style="color:red">포함</span> 15일 미래 데이터 예측
      - <span style="color:red">2 Weeks의 예측 기간은 14일이 아닌 15일</span>
    - 1 Month 선택 : 어제 기준 최근 90일 과거 데이터를 통해 오늘 <span style="color:red">포함</span> 30일 미래 데이터 예측
  - <span style="color:red">예측 계산 방식(모델)은 개발에서 관리하므로 디스크립션에 계산식을 적지 않음</span>
- Product
  - Default : All 상태
  - 선택 옵션 (택 1) : All, <span style="color:red">Assay Pack으로 등록된 검사 항목</span>
    - <span style="color:red">그 사이트가 검사하는 검사 항목이 모두 노출 (등록된 30개가 모두 노출될 수도 있음)</span>
    - <span style="color:red">예시 :</span> RP1, RP2, RP3, PB, GI-V, GI-B1, GI-B2, GI-P, Allplex HPV28, STI-12
- 케이스 참고 : TI-STA-05/Case > Case 3
- 공통 UX 참고 : COMM-5-c, COMM-5-h
- 정책 참고 : POL-STA-003, POL-STA-005

**1-1  예측 기간 선택에 따른 데이터 노출 안내 Tooltip**
- 노출 항목
  - 1 Week : 7d Forecast based on 30d past data
  - 2 Weeks : 15d Forecast based on 60d past data
  - 1 Month : 30d Forecast based on 90d past data
- 케이스 참고 : TI-STA-05/Case > Case 4
- 공통 UX 참고 : COMM-5-v
- 정책 참고 : POL-STA-005

**1-2  [Apply] 버튼**
- 동작
  - 선택된 모든 조회 조건을 AND 적용하여 검색 결과 노출
  - <span style="color:red">Forecast Range · Product가 늘 골라져 있으므로 늘 활성</span>
- 공통 UX 참고 : COMM-5-c
- 정책 참고 : POL-STA-005

**2  과거 및 예측 정보 영역 타이틀**
- 동작
  - 사용자가 선택한 Product에서 선택된 검사 항목에 따라 데이터를 가변하여 노출
- 노출 항목
  - {조회조건 내 Product에서 선택된 값} Tests Count Prediction
  - 예시 : 조회조건 내 Product에서 RP1 선택 시, 'RP1 Tests Count Prediction' 노출

**2-1  과거 데이터 요약 정보**
- Average 값
  - 데이터 계산 방식에 적용된 과거 데이터의 일 평균 검사 건수
- Max 값
  - 데이터 계산 방식에 적용된 과거 데이터 중 가장 검사 건수가 많은 일자의 검사 건수
- Min 값
  - 데이터 계산 방식에 적용된 과거 데이터 중 가장 검사 건수가 적은 일자의 검사 건수
- <span style="color:red">조회 결과 데이터가 없으면 '-' 노출</span>
- 정책 참고 : POL-STA-005

**2-2  예측 데이터 요약 정보**
- Average 값
  - 예측된 데이터의 일 평균 검사 건수
- Max 값
  - 예측된 데이터 중 가장 검사 건수가 많은 일자의 검사 건수
- Min 값
  - 예측된 데이터 중 가장 검사 건수가 적은 일자의 검사 건수
- <span style="color:red">조회 결과 데이터가 없으면 '-' 노출</span>
- 정책 참고 : POL-STA-005

**2-3  <span style="color:red">예측 변화율 정보 (Predicted Change)</span>**
- 과거 데이터 (평균) 대비 예측 데이터 (MAX) 값 비교 값 %
- <span style="color:red">산출 방식</span>
  - <span style="color:red">예시 : 과거 데이터 Average 6,504, 예측 데이터 Max 9,500 → Predicted Change 46%</span>
- <span style="color:red">조회 결과 데이터가 없으면 '-' 노출</span>
- 정책 참고 : POL-STA-005

**2-4  예측 데이터 요약 정보 안내 Tooltip**
- 노출 항목
  - Predicted Max vs Past Avg.
- 케이스 참고 : TI-STA-05/Case > Case 5
- 공통 UX 참고 : COMM-5-v

**3  검사 예측 건수 추이 통계 영역**
- 정의
  - 사용자가 선택한 필터 조건에 따른 과거 실제 검사 건수 추이와 미래 예측 건수 변동 추이를 비교하여 제공하는 통계 영역

**3-1  검사 건수(Y축) 정보**
- 동작
  - Y축의 최소값은 0으로 고정, 최대값은 조회 또는 예측된 검사 건수의 최고치에 따라 라이브러리가 자동 스케일링 하도록 설정
- 노출 항목
  - 검사 건수 라벨 노출
  - 검사 건수 단위 정보 (Unit : count)
- 정책 참고 : POL-STA-003

**3-2  조회 기간(X축) 정보**
- 동작
  - 텍스트 겹침 방지를 위해 라이브러리의 Auto-skip 기능 활성화 및 가로 폭에 따른 라벨 개수 자동 최적화
- 노출 항목
  - 사용자가 조회한 예측 일자에 따른 과거 및 예측 일자 노출
  - 오늘 날짜 자리에 Today 고정 문구 노출 (날짜 대신, UI 기준)
- 정책 참고 : POL-STA-005

**3-3  데이터 뷰 영역**
- 동작
  - Default <span style="color:red">([Apply] 전)</span> : 예측 대상 및 기간을 선택해 달라는 안내 문구 노출
  - 최종 예측 일자 기준 최대 60일 데이터를 화면에 우선 노출
  - 전체 데이터가 60일을 초과하는 경우, 나머지 과거 일자의 데이터는 스크롤 생성 : 좌측에서 우측 방향(좌 ➔ 우)
  - 마우스 오버 시 해당 시점의 상세 데이터 Tooltip 노출
  - <span style="color:red">데이터 로딩 중 화면 가운데 Spinner 노출, 요약 정보 값 '-' 노출, (1-2) [Apply] 버튼 비활성화</span>
  - <span style="color:red">조회 결과 데이터가 없으면 차트 축은 유지하고 차트 영역 가운데 안내 문구 노출 : No results found.</span>
- 노출 항목
  - Actual Data
    - 과거 실제 발생한 검사 건수를 꺾은선(실선) 및 세로 막대 결합 형태로 노출
  - Forecast Data
    - 미래 예측 검사 건수를 꺾은선(점선) 및 세로 막대 결합 형태로 노출
- 케이스 참고 : TI-STA-05/Case > Case 1, Case 2, Case 3
- 공통 UX 참고 : <span style="color:red">COMM-5-g,</span> COMM-5-k, COMM-5-v
- 정책 참고 : POL-STA-003, POL-STA-005

**4  차트 범례 영역**
- 노출 조건
  - 상시 고정 노출
- 노출 항목
  - Actual
    - 실제 검사 건수 막대와 매핑되는 컬러칩, 명칭 노출
  - Forecast
    - 예측 검사 건수 라인/막대와 매핑되는 컬러칩, 명칭 노출

## 케이스

### Case 1. Chart 상세 데이터 Tooltip

- 디스크립션 번호 : 3-3
- 근거 (기존 원본 / 디스크립션 조건 / 요청자 / 기준 화면) : 기존 원본
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -

#### 1-1. 차트 내 특정 시점에 마우스 호버

- 1. Chart 상세 데이터 Tooltip
  - 노출 조건 : 차트 내 특정 시점(일별 막대 또는 월별 막대)에 마우스 호버 시 해당 마우스 포인터 위치를 기준으로 Tooltip 노출
  - Tooltip 제목 : 날짜, 오늘이면 날짜 뒤에 요일과 (Today) 표기 (예: 04-10 Tue (Today), UI 기준)
- 1-1. 시점 정보
  - 노출 항목 : 호버된 해당 일자 정보 노출
- 1-2. 지표별 상세 정보
  - 노출 항목 : Test Count 행
    - 해당 시점의 총 검사 건수 수치 노출

### Case 2. 데이터 로딩 중 Case

- 디스크립션 번호 : 3-3
- 근거 (기존 원본 / 디스크립션 조건 / 요청자 / 기준 화면) : 기존 원본
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -

#### 2-1. 데이터 로딩 중

- <span style="color:red">화면 가운데 Spinner 노출</span>
- 요약 정보 값 '-' 노출, <span style="color:red">[Apply] 버튼 비활성화</span>

### Case 3. 최초 진입 시 (예측 조건 조회 전)

- 디스크립션 번호 : 1, 3-3
- 근거 (기존 원본 / 디스크립션 조건 / 요청자 / 기준 화면) : 기존 원본
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -

#### 3-1. 최초 진입 (<span style="color:red">[Apply] 전</span>)

### Case 4. Forecast Range Tooltip

- 디스크립션 번호 : 1-1
- 근거 (기존 원본 / 디스크립션 조건 / 요청자 / 기준 화면) : 기존 원본
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -

#### 4-1. Forecast Range 안내 아이콘

- 예측 <span style="color:red">기간</span> 선택에 따른 과거 데이터 및 예측 데이터 기간 안내 문구 노출

### Case 5. Predicted Change Tooltip

- 디스크립션 번호 : 2-4
- 근거 (기존 원본 / 디스크립션 조건 / 요청자 / 기준 화면) : 기존 원본
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -

#### 5-1. Predicted Change 안내 아이콘

## Alert · Confirm · Toast

없음

| 디스크립션 번호 | 종류 (Alert / Confirm / Toast) | 코드 | 언제 | 버튼 동작 |
| --- | --- | --- | --- | --- |

## 화면 예시 글자

| 디스크립션 번호 | 요소 | 예시 값 | 기준 |
| --- | --- | --- | --- |
| 1 | Forecast Range | 1 Week / 2 Weeks / 1 Month | POL-STA-005 정의 |
| 1 | Product | All | POL-STA-005 규칙 1 (Default All) |
| 2 | 영역 타이틀 | All Tests Count Prediction | 기존 원본 그대로 (언어셋 LID-STA-038) |
| 2-1 | Historical Test | Average 6,504 / Max 8,000 / Min 2,000 | 기존 원본 그대로 |
| 2-2 | Forecasted Test | Average 7,604 / Max 9,500 / Min 3,800 | 기존 원본 그대로 (라벨 오타 고침, 반영 대기 TI-STA-05-R01) |
| 2-3 | Predicted Change | 46% | (9,500 − 6,504) ÷ 6,504 ≈ 46% (반영 대기 TI-STA-05-R06) |
| 3-1 | Y축 | 10000 · 8000 · 6000 · 4000 · 2000 · 0, Unit : count | 기존 원본 그대로 |
| 3-2 | X축 | 03-11 ~ 04-16 (2일 간격), Today (오늘 날짜 자리) | 기존 원본 그대로 |
| 4 | 범례 | Actual / Forecast | 기존 원본 그대로 |
| Case 1-1 | Tooltip | 04-10 Tue (Today) / Test Count 4,000 | 기존 원본 그대로 |
| Case 3-1 | 안내 문구 | Please select a target and forecast range. | 기존 원본 그대로 |

## 화면 표기 글자

| 화면 표기 글자 (영어) | 출처 | Language ID |
| --- | --- | --- |
| Test Forecasting | 화면 제목 | LID-STA-031 |
| Forecast Range | 화면 1 | LID-STA-032 |
| 1 Week | 화면 1 | LID-STA-053 |
| 2 Weeks | 화면 1 | LID-STA-036 |
| 1 Month | 화면 1 | LID-STA-037 |
| Product | 화면 1 | LID-RUN-023 |
| All | 화면 1 | LID-EVT-003 |
| Apply | 화면 1-2 | LID-STN-020 |
| 1 Week : 7d Forecast based on 30d past data | 디스크립션 1-1 · 케이스 Case 4 | LID-STA-033 |
| 2 Weeks : 15d Forecast based on 60d past data | 디스크립션 1-1 · 케이스 Case 4 | LID-STA-034 |
| 1 Month : 30d Forecast based on 90d past data | 디스크립션 1-1 · 케이스 Case 4 | LID-STA-035 |
| All Tests Count Prediction | 화면 2 | LID-STA-038 |
| {Product} Tests Count Prediction | 디스크립션 2 | LID-STA-054 |
| Historical Test | 화면 2-1 | LID-STA-039 |
| Forecasted Test | 화면 2-2 | LID-STA-043 |
| Average | 화면 2-1 · 2-2 | LID-STA-040 |
| Max | 화면 2-1 · 2-2 | LID-STA-041 |
| Min | 화면 2-1 · 2-2 | LID-STA-042 |
| Predicted Change | 화면 2-3 | LID-STA-044 |
| Predicted Max vs Past Avg. | 디스크립션 2-4 · 케이스 Case 5 | LID-STA-045 |
| Unit : count | 화면 3-1 | LID-STA-008 |
| Today | 화면 3-2 | LID-STA-049 |
| Actual | 화면 4 | LID-STA-046 |
| Forecast | 화면 4 | LID-STA-047 |
| Test Count | 케이스 Case 1 | LID-STA-002 |
| Please select a target and forecast range. | 케이스 Case 3 | LID-STA-048 |
| No results found. | 디스크립션 3-3 | LID-STN-015 |
