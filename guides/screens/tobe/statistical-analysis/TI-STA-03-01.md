---
cid: TI-STA-03-01
pair_cid:
tl_relation: 단독   # 동일 | 권한 차이 | 기능 추가 | 단독
title: Test TAT - Chart
path: Statistical Analysis > Test Analytics
type: Tab          # Page | Popup | Tab
version: 2.1.01
date: 2026.08.07
author: 정다예
client_mode: []
user_type: [Service, Admin, User]
policies: [POL-STA-001, POL-STA-002, POL-STA-003, POL-STA-004, POL-SMP-002, POL-COM-006]
basis: 2026-12-14 10:25 · history 32c1f1bc69
basis_versions:
  rules: CURECA 작업규칙 @2026-12-11 10:43
  policy: CURECA 정책서 @2026-12-13 17:08
  glossary: 기준데이터 @2026-12-14 10:13
  screens: 화면 정의서 @2026-12-14 10:19
  common_ux: Common UX (common-ux/comm-index.md) @2026-12-14 10:08
source: tobe
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6059-22588
---
# TI-STA-03-01 Test TAT - Chart

- T/L 차이: T-IOS 단독 (IA에 L 짝 없음)
- 호출하는 화면: [TI-STA-03-02] Test TAT - Table ((6-2) Table 선택), [TI-STA-01-01] Test Count - Chart · [TI-STA-02-01] Test Ratio - Chart · [TI-STA-04-01] Test Cost - Chart ((6) Key Metrics)
- 호출되는 곳: [TI-STA-01-01] · [TI-STA-02-01] · [TI-STA-04-01] (6) Test TAT 선택, [TI-STA-03-02] (5-2) Chart 선택
- 반영 대기 항목: `pending/open.md`에서 이 CID로 찾음
- 화면 변경 이력: `screen-history.md`의 이 CID 줄

## 디스크립션

**0  Test Analytics _ Test TAT 화면**
- 정의
  - 지정된 조회 기간 내 검사별 <span style="color:red">~~평균 소요 시간(TAT)~~</span> <span style="color:red">소요 시간(TAT) 합계</span> 추이와 총 검사 건수의 상관관계를 비교하여 제공
  - <span style="color:red">TAT는 실제 검사에 걸린 시간으로, Sample의 Start Date/Time부터 End Date/Time까지의 합계</span>
  - <span style="color:red">검사 건수는 오더 기준으로 세며 Completed, Failed와 관계없이 모두 셈</span>
- User Type : Service, Admin, User
- 정책 참고 : POL-STA-001, POL-STA-004, POL-SMP-002

**1  차트 타이틀**
- 정의
  - 사용자가 선택한 Key Metrics 항목 노출
    - (단, Test TAT는 풀네임 정보도 추가 노출)
  - Test TAT(Turnaround Time)

**2  총 검사 시간 및 검사 건 수 정보 영역**
- 정의
  - 전체 데이터의 주요 지표 요약 수치를 제공하는 영역
- 동작
  - 전체 테이블 너비 100% 고정
  - 노출 열 개수 2개 고정
  - 필터 변경 및 데이터 갱신 시 실시간 반영
- 테이블 <span style="color:red">노출</span> 항목
  - Total Test TAT
    - 조회 기간 내 누적 총 검사 소요 시간 합계
  - Total Test Count
    - 조회 기간 내 누적 총 검사 건수
- 공통 UX 참고 : COMM-5-g
- 정책 참고 : POL-STA-004

**3  검사 TAT 및 건수 추이 비교 영역**
- 정의
  - 사용자가 선택한 필터 조건에 따른 검사 소요 시간 및 건수 변동 추이 비교 영역
- 동작
  - 우측 조회 영역 설정 시 즉시 화면에 실시간으로 반영
- 정책 참고 : POL-STA-003, POL-STA-004

**3-1  조회 기간(X축) 정보**
- 동작
  - 텍스트 겹침 방지를 위해 라이브러리의 Auto-skip 기능 활성화 및 가로 폭에 따른 라벨 개수 자동 최적화
- <span style="color:red">노출</span> 항목
  - 사용자가 설정한 조회 기간 일자별/월별 날짜 <span style="color:red">노출</span>

**3-2  소요 시간(좌측 Y축) 정보**
- 동작
  - Y축의 최소값은 0으로 고정하며, 최대값은 조회된 총 소요 시간 합계의 최고치에 따라 라이브러리가 자동 스케일링 하도록 설정
- <span style="color:red">노출</span> 항목
  - 좌측 상단 단위 정보 (Unit : hour) 고정 텍스트
  - 시간 단위 라벨 <span style="color:red">노출</span>
- 정책 참고 : POL-STA-003

**3-3  검사 건수(우측 Y축) 정보**
- 동작
  - Y축의 최소값은 0으로 고정하며, 최대값은 조회된 전체 검사 건수 최고치에 따라 라이브러리가 자동 스케일링 하도록 설정
- <span style="color:red">노출</span> 항목
  - 우측 상단 단위 정보 (Unit : count) 고정 텍스트
  - 검사 건수 라벨 <span style="color:red">노출</span>
- 정책 참고 : POL-STA-003

**3-4  데이터 뷰 영역(차트 or 테이블)**
- 동작
  - 우측 조회 영역 설정 시 즉시 화면에 실시간으로 반영
  - 마우스 오버 시 해당 시점의 상세 데이터 <span style="color:red">Tooltip</span> 노출
- <span style="color:red">노출</span> 항목
  - Test TAT
    - 좌측 Y축 기준의 단일 꺾은선 차트 형태로 <span style="color:red">노출</span>
  - Test Count
    - 우측 Y축 기준의 단일 세로 막대 차트 형태로 <span style="color:red">노출</span>
- 공통 UX 참고 : COMM-5-v
- 정책 참고 : POL-STA-003, POL-STA-004
- 케이스 참고 : TI-STA-03/Case > Case 1

**4  차트 범례 영역**
- 노출 조건
  - 차트에 매핑된 두 지표 상시 노출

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
- Default : <span style="color:red">Test Analytics 메뉴에 들어오면 Test Count가 선택됨. 이 화면은 Test TAT를 고른 상태</span>
- 동작
  - 단일 선택, 다른 항목 선택 시 기존 활성화된 항목은 비활성화
  - 필터 옵션 변경 이후 다른 지표를 선택할 경우, 각 Filter Options의 <span style="color:red">Default</span> 세팅 값으로 재로딩
  - 데이터 로딩 시 화면 노출
- <span style="color:red">노출</span> 항목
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

**6-2  차트 형태 선택 영역**
- <span style="color:red">Default : Chart 선택</span>
- <span style="color:red">~~Chart 선택 시 누적 막대 그래프로 표출~~</span>
- <span style="color:red">Chart 선택 시 Test TAT는 꺾은선, Test Count는 세로 막대 그래프로 노출</span>
- Table 선택 시 표로 <span style="color:red">노출</span>
- 공통 UX 참고 : COMM-5-s
- 정책 참고 : POL-STA-001
- 화면 참고 : TI-STA-03-01, TI-STA-03-02

## 케이스

### Case 1. Chart 상세 데이터 Tooltip

- 디스크립션 번호 : 3-4
- 근거 (기존 원본 / 디스크립션 조건 / 요청자 / 기준 화면) : 기존 원본
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -

#### 1-1. 차트 내 특정 시점에 마우스 호버

- 1. Chart 상세 데이터 Tooltip
  - 노출 조건 : 차트 내 특정 시점(일별 막대 또는 월별 막대)에 마우스 호버 시 해당 마우스 포인터 위치를 기준으로 <span style="color:red">Tooltip</span> 노출
- 1-1. 시점 정보
  - 노출 항목 : 호버된 해당 일자 또는 월 정보 <span style="color:red">노출</span>
- 1-2. 지표별 상세 정보
  - 노출 항목
    - Test TAT 행
      - 해당 시점의 총 검사 소요 시간 합계 수치 뒤에 hour 단위를 결합하여 <span style="color:red">노출</span>
    - Test Count 행
      - 해당 시점의 총 검사 건수 수치 <span style="color:red">노출</span>

## Alert · Confirm · Toast

| 디스크립션 번호 | 종류 (Alert / Confirm / Toast) | 코드 | 언제 | 버튼 동작 |
| --- | --- | --- | --- | --- |
| 없음 | | | | |

## 화면 예시 글자

| 디스크립션 번호 | 요소 | 예시 값 | 기준 |
| --- | --- | --- | --- |
| - | 화면 제목 | Test Analytics | 기존 원본 그대로 |
| 1 · 5 | 차트 타이틀 · 버튼 | Test TAT(Turnaround Time) / Export | 기존 원본 그대로 |
| 2 | 합계 표 (열 2개) | Total Test TAT(Turnaround Time) · Total Test Count / 89.4 hour · 71,960 | 머리: 기존 원본 (Total Test Counts → Total Test Count, 반영 대기 TI-STA-03-01-R03). 값: 지어 씀 — (3-4) 14일 Test TAT 합 · Test Count 합 (기존 원본 5.8 hour · 345,200은 평균 · 추이 값과 맞지 않아 합계로, 1단계 답 Q6) |
| 3-1 | X축 날짜 14개 | 01-01 ~ 01-14 | 지어 씀: 기본 조회 기간 Daily 전일 기준 최근 14일 (POL-STA-002 규칙 1, C2), 모양은 기존 원본 (asis 3543:413894) |
| 3-2 | 좌측 Y축 | (Unit : hour) / 10 hour · 8 hour · 6 hour · 4 hour · 2 hour · 0 | 기존 원본 그대로 |
| 3-3 | 우측 Y축 | (Unit : count) / 10,000 · 8,000 · 6,000 · 4,000 · 2,000 · 0 | 기존 원본 그대로 |
| 3-4 | 꺾은선 1개 (점 14개) · 세로 막대 14개 | Test TAT 8.0 · 7.0 · 8.5 · 4.0 · 7.0 · 5.2 · 5.0 / Test Count 3,080 · 5,500 · 6,100 · 3,000 · 4,200 · 8,200 · 5,900 — 01-01 ~ 01-07, 01-08 ~ 01-14는 되풀이 | 기존 원본 (asis TI-STA-03-02 추이 표) + 지어 씀 (C2) |
| 4 | 차트 범례 | Test TAT · Test Count | 기존 원본 그대로 |
| 6 | Key Metrics | Test Count / Test Ratio / Test TAT (선택) / Test Cost | 기존 원본 그대로, POL-STA-001 규칙 4 |
| 6-1 | Date Range | Daily (선택) / Monthly, 2026-01-01 · 2026-01-14 | 지어 씀 (C2) |
| 6-2 | View | Chart (선택) / Table | 기존 원본 그대로, POL-STA-001 규칙 5 |
| Case 1-1 | Tooltip | 01-05 / Test TAT 7.0 hour / Test Count 4,200 | 지어 씀: (3-4) 01-05 값 (기존 원본 6.5 hour · 4,100은 추이 값과 달라 고침) |
| Case 1-1 | 케이스 조각 합계 표 · 조회 영역 | Total Test Count / 89.4 hour · 71,960 / 2026-01-01 · 2026-01-14 / Legend 없음 | 본 화면과 같게 (기존 원본 조각의 Legend는 DS-0063 결정으로 지움, 1단계 답 Q28) |

## 화면 표기 글자

| 화면 표기 글자 (영어) | 출처 | Language ID |
| --- | --- | --- |
| Test Analytics | 화면 제목 | LID-STA-001 |
| Test TAT(Turnaround Time) | 화면 1 · 케이스 Case 1-1 | LID-STA-023 |
| Export | 화면 5 · 케이스 Case 1-1 | LID-EVT-023 |
| Total Test TAT(Turnaround Time) | 화면 2 · 케이스 Case 1-1 | LID-STA-024 |
| Total Test Count | 화면 2 · 케이스 Case 1-1 | LID-STA-027 |
| {n} hour | 화면 2 · 화면 3-2 · 케이스 Case 1-1 (n = 89.4 · 10 · 8 · 6 · 4 · 2 · 7.0) | LID-STA-025 |
| Unit : hour | 화면 3-2 | LID-STA-026 |
| Unit : count | 화면 3-3 | LID-STA-008 |
| Test TAT | 화면 4 · 화면 6 · 케이스 Case 1-1 | LID-STA-004 |
| Test Count | 화면 4 · 화면 6 · 케이스 Case 1-1 | LID-STA-002 |
| Key Metrics | 화면 6 | LID-STA-070 |
| Test Ratio | 화면 6 | LID-STA-003 |
| Test Cost | 화면 6 | LID-STA-005 |
| Filter Options | 화면 6 | LID-STA-071 |
| Date Range | 화면 6-1 | LID-STA-016 |
| Daily | 화면 6-1 | LID-STA-017 |
| Monthly | 화면 6-1 | LID-STA-018 |
| View | 화면 6-2 | LID-STN-218 |
| Chart | 화면 6-2 | LID-STA-006 |
| Table | 화면 6-2 | LID-STA-007 |
