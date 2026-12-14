---
cid: TI-STA-05-02
pair_cid:
tl_relation: 단독   # 동일 | 권한 차이 | 기능 추가 | 단독
title: Run-time Trend - Table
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
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5902-1838
---
# TI-STA-05-02 Run-time Trend - Table

- T/L 차이: T-IOS 단독 (IA에 L 짝 없음)
- 호출하는 화면: [TI-STA-05-01] Run-time Trend - Chart ((4) Chart 선택), [TI-STA-06-02] Error Rate Trend - Table ((3) Error Rate Trend Tab)
- 호출되는 곳: [TI-STA-05-01] (2) Table 선택, [TI-STA-06-02] Run-time Trend Tab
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

**1  <span style="color:red">Module · Unit별 Run-time</span> 합계 정보(Table 형태)**
- 정의
  - 필터에서 선택한 <span style="color:red">Module · Unit별 Run-time</span> 누적 합계 <span style="color:red">노출</span> 영역
- 동작
  - 전체 테이블 너비 100% 고정
  - 노출 열 개수에 따라 너비 자동 균등 분할
  - 선택 항목 변경 시 데이터 실시간 가변 연동
- <span style="color:red">노출</span> 항목
  - Total (첫 순서 고정)
    - 선택된 <span style="color:red">Module · Unit 항목</span> 기준, 조회 기간 내 누적 <span style="color:red">Run-time</span> 총합 <span style="color:red">노출</span>
  - 선택된 <span style="color:red">Module · Unit 항목</span>
    - 개별 <span style="color:red">Module · Unit 항목</span>별 조회 기간 내 누적 <span style="color:red">Run-time</span> 각각 <span style="color:red">노출</span>
    - <span style="color:red">Common UX 정렬 규칙대로</span> 좌→우 고정 배치 <span style="color:red">(정렬 규칙이 없으면 오름차순)</span>
- 공통 UX 참고 : COMM-5-g
- 정책 참고 : POL-STA-003, POL-STA-006

**2  <span style="color:red">Run-time</span> 추이 통계 영역**
- 정의
  - 사용자가 선택한 필터 조건에 따른 <span style="color:red">Run-time</span> 추이 정보 영역
- 동작
  - 우측 조회 영역 설정 시 즉시 화면에 실시간으로 반영
  - 조회 기간 열의 개수가 8개 이상일 경우(또는 화면 해상도 대비 테이블 총 너비가 부모 컨테이너를 초과할 경우), 가로 스크롤 생성
- <span style="color:red">노출</span> 항목
  - <span style="color:red">Run-time</span> 단위 정보 <span style="color:red">Unit : hour</span>
- 공통 UX 참고 : COMM-5-g
- 정책 참고 : POL-STA-003, POL-STA-006

**2-1  Legend 종류 및 날짜 영역**
- <span style="color:red">노출</span> 항목
  - 첫 번째 열 헤더 고정
    - 필터에서 선택된 Legend 종류(Module, Unit)
  - 데이터 열 (타임라인 축)
    - 사용자가 설정한 조회 기간 일자별/월별 날짜 <span style="color:red">노출</span>

**2-2  조회 기간 단위 <span style="color:red">Module · Unit별 Run-time</span> 영역**
- 동작
  - 필터에서 선택한 <span style="color:red">Module · Unit 항목</span> 노출
  - <span style="color:red">Common UX 정렬 규칙대로</span> 위에서 아래로 정렬되어 노출 <span style="color:red">(정렬 규칙이 없으면 오름차순)</span>
- <span style="color:red">노출</span> 항목
  - 각 셀 데이터는 <span style="color:red">Module · Unit별 Run-time</span>(수치) 노출
  - 데이터가 0인 경우에도 생략하지 않고 0 포맷으로 노출
  - <span style="color:red">데이터가 없으면 '-'로 노출</span>
  - 단, 필터에서 선택된 <span style="color:red">Module · Unit 항목</span>이 1개 미만일 경우, 안내 문구 노출
- 케이스 참고 : TI-STA-05-01/Case > Case 2
- 정책 참고 : POL-STA-003

**2-3  Total 행(맨 아래 행 고정)**
- 해당 일자(또는 월)별로 선택된 모든 항목의 <span style="color:red">Run-time</span> 총 합산 값 고정 <span style="color:red">노출</span>
- 단, 데이터가 없을 경우 '-'로 표기
- 정책 참고 : POL-STA-003

**3  <span style="color:red">통계 지표 정보 영역(Tab)</span>**
- <span style="color:red">TI-STA-05-01 (1)과 같음</span>
- 화면 참고 : TI-STA-05-01
- 공통 UX 참고 : COMM-5-s

**4  <span style="color:red">차트 형태 영역(Segmented Control)</span>**
- <span style="color:red">TI-STA-05-01 (2)와 같음</span>
- 화면 참고 : TI-STA-05-01
- 공통 UX 참고 : COMM-5-s

**5  <span style="color:red">통계 일자 설정 영역 : Date Range</span>**
- <span style="color:red">TI-STA-05-01 (4)와 같음</span>
- 화면 참고 : TI-STA-05-01
- 공통 UX 참고 : COMM-5-d, COMM-5-h

**6  <span style="color:red">통계 대상(Module · Unit 항목) 선택 영역 : Legend</span>**
- <span style="color:red">TI-STA-05-01 (5)와 같음</span>
- 케이스 참고 : TI-STA-05-02/Case > Case 1, TI-STA-05-02/Case > Case 2, TI-STA-05-02/Case > Case 3
- 화면 참고 : TI-STA-05-01
- 공통 UX 참고 : COMM-5-h, COMM-5-q, COMM-5-s

**7  <span style="color:red">[Export] 버튼</span>**
- <span style="color:red">TI-STA-05-01 (6)과 같음</span>
- <span style="color:red">클릭 시 웹 브라우저 다운로드로 바로 내려받음 (저장 경로를 고르지 않음, 저장 위치는 브라우저 설정을 따름)</span>
- <span style="color:red">포맷 (Format) : .csv</span>
- 화면 참고 : TI-STA-05-01
- 공통 UX 참고 : COMM-5-c

## 케이스

### Case 1. Module Type별 N대인 경우

- 디스크립션 번호 : 6
- 근거 (기존 원본 / 디스크립션 조건 / 요청자 / 기준 화면) : 기존 원본 (같은 CID의 다른 모양 프레임, 원본 번호 없음)
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -

### Case 2. 하위 Unit(Device)이 1대 설치가 가능한 Module인 경우

- 디스크립션 번호 : 6
- 근거 (기존 원본 / 디스크립션 조건 / 요청자 / 기준 화면) : 기존 원본 (같은 CID의 다른 모양 프레임, 원본 번호 없음)
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -

### Case 3. 하위 Unit(Device)이 2대 이상 설치가 가능한 Module인 경우

- 디스크립션 번호 : 6
- 근거 (기존 원본 / 디스크립션 조건 / 요청자 / 기준 화면) : 기존 원본 (같은 CID의 다른 모양 프레임, 원본 번호 없음)
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -

## Alert · Confirm · Toast

없음

| 디스크립션 번호 | 종류 (Alert / Confirm / Toast) | 코드 | 언제 | 버튼 동작 |
| --- | --- | --- | --- | --- |

## 화면 예시 글자

| 디스크립션 번호 | 요소 | 예시 값 | 기준 |
| --- | --- | --- | --- |
| - | 화면 제목 | Instrument | 기존 원본 그대로 |
| 3 | Tab | Run-time Trend (선택) / Error Rate Trend | 기존 원본 그대로 |
| 4 | Segmented Control | Chart / Table (Table 선택) | 기존 원본 그대로 |
| 7 | 버튼 | Export | 기존 원본 그대로 |
| - | 영역 타이틀 | Run-time Trend | 기존 원본 그대로 |
| 1 | 합계 표 | Total 214 / Sample Storage 214 | 지어 씀: 2-2 일별 값 14개의 합 (기존 원본 107은 7일 합) |
| 2 | 단위 | Unit : hour | 기존 원본, 괄호 뺌 (UI 기준 (2026-12-14 Tobe · UI 문구 대조)) |
| 2-1 | 머리 행 (날짜 열 14개) | Module / 01/01 ~ 01/14 (01/01 ~ 01/07 7개가 보이고 01/08 ~ 01/14는 가로 스크롤) | 날짜 모양 UI 기준 (2026-12-14 Tobe · UI 문구 대조), 지어 씀: 기본 화면 예시 기간 14일 (C3), 열 8개 이상이라 가로 스크롤 (POL-STA-003 규칙 6), 보이는 열 너비는 기존 원본 (asis 3543:441350) |
| 2-2 | 표 1행 | Sample Storage 14 · 15 · 16 · 17 · 14 · 14 · 17 · 15 · 16 · 14 · 17 · 16 · 15 · 14 (앞 7개 보임) | 앞 7개 기존 원본 1행 그대로, 뒤 7개 지어 씀 (TI-STA-05-01 3-3과 같은 값) |
| 2-3 | Total 행 | 2-2와 같은 값 14개 (앞 7개 보임) | Sample Storage 1행의 합 |
| 5 | Date Range | Daily (선택) / Monthly, 2026-01-01 ~ 2026-01-14 (기간 한 칸) | 지어 씀 (C3), 기간 한 칸 UI 기준 (2026-12-14 Tobe · UI 문구 대조) |
| 6 | Legend | Module (선택) / Unit, Sample Storage Dropdown, Sample Storage (선택) | 기존 원본 그대로 |
| Case 1 | 합계 표 · 표 · Legend (조각: 표 · 합계 · 조회 영역) | 합계 Total 301 / Consumable Storage (1) 53 · (2) 96 · (3) 70 · (4) 82, 표 Module / 01/01 ~ 01/07, (1) 6 · 7 · 8 · 9 · 7 · 7 · 9 / (2) 13 · 14 · 14 · 13 · 14 · 14 · 14 / (3) 8 · 9 · 9 · 11 · 13 · 9 · 11 / (4) 12 · 10 · 12 · 8 · 16 · 12 · 12 / Total 39 · 40 · 43 · 41 · 50 · 42 · 46, Legend Consumable Storage · Select All · (1) ~ (4) | 기존 원본 그대로 (asis 같은 CID 프레임 3543:441149) |
| Case 2 | 합계 표 · 표 · Legend (조각) | 합계 머리 High-throughput Extraction (1) ~ (4) / M9600 (값은 Case 1과 같음), 표 행 High-throughput Extraction (1) ~ (4) / M9600 (값은 Case 1과 같음), Legend High-throughput Extraction · Select All · (1) ~ (4) / M9600 | 기존 원본 (asis 3543:441519), 합계 머리 Consumable Storage (1) ~ (4)를 표 행에 맞춤 (C26), 이름 띄어 씀 (C12) |
| Case 3 | 합계 표 · 표 · Legend (조각) | 합계 머리 Total / Sample Pre-treatment (1) — Sample Aliquoting (Upper) · Sample Processing (Lower) / Sample Pre-treatment (2) — Sample Aliquoting (Upper) · Sample Aliquoting (Lower), 값 266 · 59 · 50 · 84 · 73, 표 Module · Unit / 01/01 ~ 01/07, 4행 6 · 7 · 7 · 9 · 7 · 9 · 14 / 6 · 6 · 6 · 8 · 7 · 8 · 9 / 12 · 12 · 12 · 8 · 16 · 12 · 12 / 8 · 9 · 9 · 11 · 13 · 11 · 12, Total 32 · 34 · 34 · 36 · 43 · 40 · 47 | 기존 원본 (asis 3543:441720) 표 행 그대로, 합계 (280 · 53 · 49 · 96 · 70)와 Total 행 (55 · 54 · 60 · 60 · 67 · 61 · 65)을 표 행 · 열의 합으로 맞춤 (C27) |

## 화면 표기 글자

| 화면 표기 글자 (영어) | 출처 | Language ID |
| --- | --- | --- |
| Instrument | 화면 제목 | LID-EVT-005 |
| Run-time Trend | 화면 3 · 화면 영역 타이틀 | LID-STA-055 |
| Error Rate Trend | 화면 3 | LID-STA-056 |
| Chart | 화면 4 | LID-STA-006 |
| Table | 화면 4 | LID-STA-007 |
| Export | 화면 7 | LID-EVT-023 |
| Total | 화면 1 · 화면 2-3 · 케이스 Case 1 · Case 2 · Case 3 | LID-SPT-023 |
| Sample Storage | 화면 1 · 화면 2-2 · 화면 6 | LID-EVT-048 |
| Unit : hour | 화면 2 · 케이스 Case 1 · Case 2 · Case 3 | LID-STA-026 |
| Module | 화면 2-1 · 화면 6 | LID-EVT-012 |
| Date Range | 화면 5 | LID-STA-016 |
| Daily | 화면 5 | LID-STA-017 |
| Monthly | 화면 5 | LID-STA-018 |
| Legend | 화면 6 | LID-STA-019 |
| Unit | 화면 6 · 케이스 Case 3 | LID-EVT-013 |
| Select All | 케이스 Case 1 · Case 2 · Case 3 | LID-STA-020 |
| Consumable Storage | 케이스 Case 1 | LID-EVT-049 |
| High-throughput Extraction | 케이스 Case 2 | LID-EVT-051 |
| M9600 | 케이스 Case 2 | LID-EVT-058 |
| Sample Pre-treatment | 케이스 Case 3 | LID-EVT-050 |
| Sample Aliquoting (Upper) | 케이스 Case 3 | LID-STA-057 |
| Sample Aliquoting (Lower) | 케이스 Case 3 | LID-STA-058 |
| Sample Processing (Lower) | 케이스 Case 3 | LID-STA-059 |
