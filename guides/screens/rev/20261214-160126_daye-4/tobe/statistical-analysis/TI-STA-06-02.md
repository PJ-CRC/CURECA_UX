---
cid: TI-STA-06-02
pair_cid:
tl_relation: 단독   # 동일 | 권한 차이 | 기능 추가 | 단독
title: Error Rate Trend - Table
path: Statistical Analysis > Instrument
type: Tab          # Page | Popup | Tab
version: 2.1.03
date: 2026.08.21
author: 정다예
client_mode: []
user_type: [Service]
policies: [POL-STA-001, POL-STA-002, POL-STA-003, POL-STA-006, POL-EQP-010, POL-COM-006]
basis: 2026-12-11 13:02 · history dabcc6807
basis_versions:
  rules: CURECA 작업규칙 @2026-12-11 10:43
  policy: CURECA 정책서 @2026-12-11 10:12
  glossary: 기준데이터 @2026-12-11 11:37
  screens: 화면 정의서 @2026-12-11 11:40
  common_ux: Common UX (common-ux/comm-index.md) @2026-12-09 14:23
source: tobe
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5913-3167
---
# TI-STA-06-02 Error Rate Trend - Table

- T/L 차이: T-IOS 단독 (IA에 L 짝 없음)
- 호출하는 화면: [TI-STA-06-01] Error Rate Trend - Chart ((4) Chart 선택), [TI-STA-05-02] Run-time Trend - Table ((3) Run-time Trend Tab)
- 호출되는 곳: [TI-STA-06-01] (2) Table 선택, [TI-STA-05-02] Error Rate Trend Tab (User Type이 Service일 때만)
- 반영 대기 항목: `pending/open.md`에서 이 CID로 찾음
- 화면 변경 이력: `screen-history.md`의 이 CID 줄

## 디스크립션

**0  Instrument _ Error Rate Trend 화면**
- 정의
  - 사용자가 조회한 기간 내 <span style="color:red">Module · Unit별 누적 Error Rate</span> 정보 제공
- 동작
  - 최초 진입 후, <span style="color:red">데이터를 불러오는 동안 Skeleton 노출</span>
- 데이터 산출식
  - <span style="color:red">Error Rate = (가동 실패 횟수 ÷ 총 가동 횟수) × 100</span>
  - <span style="color:red">총 가동 횟수는 Module마다 가동이 시작된 시점에 셈 (Sample Storage · Consumable Storage: Trolley가 들어옴, Sample Pre-treatment: Sample Rack이 로딩됨, Dx 쪽 Module · Device: Plate가 들어옴)</span>
  - <span style="color:red">가동 실패 횟수는 가동이 시작된 뒤 오류로 중단된 횟수 (Consumable 부족 · Waste Bin Full로 중단된 것은 빼고)</span>
  - <span style="color:red">~~구동 횟수 기준 : DWP가 장비에 입고되는 기준 +1씩 카운팅~~</span>
  - <span style="color:red">~~에러 횟수 기준 : 씨젠 측에서 에러코드 정의 후 공유될 예정~~</span>
- User Type : Service
- 공통 UX 참고 : COMM-5-k
- 정책 참고 : POL-STA-001, POL-STA-006, POL-EQP-010

**1  <span style="color:red">Module · Unit별</span> 누적 <span style="color:red">Error Rate</span> 정보(Table 형태)**
- 정의
  - 필터에서 선택한 <span style="color:red">Module · Unit별</span> 누적 <span style="color:red">Error Rate</span> <span style="color:red">노출</span> 영역
- 동작
  - 전체 테이블 너비 100% 고정
  - 노출 열 개수에 따라 너비 자동 균등 분할
  - 선택 항목 변경 시 데이터 실시간 가변 연동
- <span style="color:red">노출</span> 항목
  - 선택된 <span style="color:red">Module · Unit 항목</span>
    - <span style="color:red">Module · Unit 항목별 조회 기간 내 누적 Error Rate 각각 노출</span>
    - <span style="color:red">Common UX 정렬 규칙대로</span> 좌→우 고정 배치 <span style="color:red">(정렬 규칙이 없으면 오름차순)</span>
- 공통 UX 참고 : COMM-5-g
- 정책 참고 : POL-STA-003, POL-STA-006

**2  누적 <span style="color:red">Error Rate</span> 추이 통계 영역**
- 정의
  - 사용자가 선택한 필터 조건에 따른 누적 <span style="color:red">Error Rate</span> 추이 정보 영역
- 동작
  - 우측 조회 영역 설정 시 즉시 화면에 실시간으로 반영
  - 조회 기간 열의 개수가 8개 이상일 경우(또는 화면 해상도 대비 테이블 총 너비가 부모 컨테이너를 초과할 경우), 가로 스크롤 생성
- <span style="color:red">노출</span> 항목
  - <span style="color:red">Error Rate 단위 정보 Unit : %</span>
- 공통 UX 참고 : COMM-5-g
- 정책 참고 : POL-STA-003, POL-STA-006

**2-1  Legend 종류 및 날짜 영역**
- <span style="color:red">노출</span> 항목
  - 첫 번째 열 헤더 고정
    - 필터에서 선택된 Legend 종류(Module, Unit)
  - 데이터 열 (타임라인 축)
    - 사용자가 설정한 조회 기간 일자별/월별 날짜 <span style="color:red">노출</span>

**2-2  조회 기간 단위 <span style="color:red">Module · Unit별</span> 누적 <span style="color:red">Error Rate</span> 영역**
- 동작
  - 필터에서 선택한 <span style="color:red">Module · Unit 항목</span> 노출
  - <span style="color:red">Common UX 정렬 규칙대로</span> 위에서 아래로 정렬되어 노출 <span style="color:red">(정렬 규칙이 없으면 오름차순)</span>
- <span style="color:red">노출</span> 항목
  - 각 셀 데이터는 <span style="color:red">Module · Unit별</span> 누적 <span style="color:red">Error Rate</span>(수치) 노출
  - 데이터가 0인 경우에도 생략하지 않고 0 포맷으로 노출
  - <span style="color:red">데이터가 없으면 '-'로 노출</span>
  - 단, 필터에서 선택된 <span style="color:red">Module · Unit 항목</span>이 1개 미만일 경우, 안내 문구 노출
- 케이스 참고 : TI-STA-06-01/Case > Case 2
- 정책 참고 : POL-STA-003

**2-3  Total 행(맨 아래 행 고정)**
- 해당 일자(또는 월)별로 <span style="color:red">선택한 Module 전체의 누적 Error Rate 고정 노출</span>
  - <span style="color:red">행의 비율을 더하지 않고, 선택한 조회 기간에 선택한 Module 전체의 가동 실패 횟수 합 ÷ 총 가동 횟수 합 × 100으로 계산</span>
- 단, 데이터가 없을 경우 '-'로 표기
- 정책 참고 : POL-STA-003, POL-STA-006

**3  <span style="color:red">통계 지표 정보 영역(Tab)</span>**
- <span style="color:red">TI-STA-06-01 (1)과 같음</span>
- 화면 참고 : TI-STA-06-01
- 공통 UX 참고 : COMM-5-s

**4  <span style="color:red">차트 형태 영역(Segmented Control)</span>**
- <span style="color:red">TI-STA-06-01 (2)와 같음</span>
- 화면 참고 : TI-STA-06-01
- 공통 UX 참고 : COMM-5-s

**5  <span style="color:red">통계 일자 설정 영역 : Date Range</span>**
- <span style="color:red">TI-STA-06-01 (4)와 같음</span>
- 화면 참고 : TI-STA-06-01
- 공통 UX 참고 : COMM-5-d, COMM-5-h

**6  <span style="color:red">통계 대상(Module · Unit 항목) 선택 영역 : Legend</span>**
- <span style="color:red">TI-STA-06-01 (5)와 같음</span>
- 화면 참고 : TI-STA-06-01
- 공통 UX 참고 : COMM-5-h, COMM-5-q, COMM-5-s

**7  <span style="color:red">[Export] 버튼</span>**
- <span style="color:red">TI-STA-06-01 (6)과 같음</span>
- <span style="color:red">클릭 시 웹 브라우저 다운로드로 바로 내려받음 (저장 경로를 고르지 않음, 저장 위치는 브라우저 설정을 따름)</span>
- <span style="color:red">포맷 (Format) : .csv</span>
- 화면 참고 : TI-STA-06-01
- 공통 UX 참고 : COMM-5-c

## 케이스

없음 (Legend 전체 해제는 TI-STA-06-01/Case > Case 2)

## Alert · Confirm · Toast

없음

| 디스크립션 번호 | 종류 (Alert / Confirm / Toast) | 코드 | 언제 | 버튼 동작 |
| --- | --- | --- | --- | --- |

## 화면 예시 글자

| 디스크립션 번호 | 요소 | 예시 값 | 기준 |
| --- | --- | --- | --- |
| - | 화면 제목 | Instrument | 기존 원본 그대로 |
| 3 | Tab | Run-time Trend / Error Rate Trend (선택) | 기존 원본 그대로 |
| 4 | Segmented Control | Chart / Table (Table 선택) | 기존 원본 그대로 |
| 7 | 버튼 | Export | 기존 원본 그대로 |
| - | 영역 타이틀 | Error Rate Trend(Cumulative) | 기존 원본, 괄호 앞 붙여 씀 (UI 기준 (2026-12-14 Tobe · UI 문구 대조)) |
| 1 | 합계 표 4열 | Consumable Storage (1) 10% · Consumable Storage (2) 11% · Consumable Storage (3) 13% · Consumable Storage (4) 16% | 기존 원본 값 그대로 (2-2 행 값의 평균), 이름 띄어 씀 (C12) |
| 2 | 단위 | Unit : % | 기존 원본, 괄호 뺌 (UI 기준 (2026-12-14 Tobe · UI 문구 대조)) |
| 2-1 | 머리 행 (날짜 열 14개) | Module / 01/01 ~ 01/14 (01/01 ~ 01/07 7개가 보이고 01/08 ~ 01/14는 가로 스크롤) | 날짜 모양 UI 기준 (2026-12-14 Tobe · UI 문구 대조), 지어 씀: 기본 화면 예시 기간 Daily 전일 기준 최근 14일 (C3), 열 8개 이상이라 가로 스크롤 (POL-STA-003 규칙 6), 보이는 열 너비는 기존 원본 (asis 3543:440479) |
| 2-2 | 표 4행 (보이는 7열) | Consumable Storage (1) 8% · 9% · 10% · 12% · 9% · 9% · 12% / (2) 8% · 10% · 10% · 13% · 14% · 10% · 13% / (3) 14% · 11% · 14% · 11% · 12% · 13% · 14% / (4) 15% · 16% · 16% · 15% · 16% · 16% · 16% (01/08 ~ 01/14는 같은 값을 되풀이) | 기존 원본 4행 값 (월 → 일 열), 값 뒤 % UI 기준 (2026-12-14 Tobe · UI 문구 대조), 뒤 7열은 TI-STA-06-01 3-3과 같은 값 |
| 2-3 | Total 행 (보이는 7열) | 11% · 12% · 13% · 13% · 13% · 12% · 14% | 값 뒤 % UI 기준 (2026-12-14 Tobe · UI 문구 대조), 지어 씀: 총 가동 횟수가 Module마다 같다고 보고 4행 값의 평균을 반올림 (C10, 기존 원본 11 · 11 · 12 · 13 · 13 · 12 · 14) |
| 5 | Date Range | Daily (선택) / Monthly, 2026-01-01 ~ 2026-01-14 (기간 한 칸) | 지어 씀 (C3), 기간 한 칸 UI 기준 (2026-12-14 Tobe · UI 문구 대조) |
| 6 | Legend | Module (선택) / Unit, Consumable Storage Dropdown, Select All (선택) · Consumable Storage (1) ~ (4) (선택) | 기존 원본 그대로 |

## 화면 표기 글자

| 화면 표기 글자 (영어) | 출처 | Language ID |
| --- | --- | --- |
| Instrument | 화면 제목 | LID-EVT-005 |
| Run-time Trend | 화면 3 | LID-STA-055 |
| Error Rate Trend | 화면 3 | LID-STA-056 |
| Chart | 화면 4 | LID-STA-006 |
| Table | 화면 4 | LID-STA-007 |
| Export | 화면 7 | LID-EVT-023 |
| Error Rate Trend(Cumulative) | 화면 영역 타이틀 | LID-STA-060 |
| Consumable Storage | 화면 1 · 화면 2-2 · 화면 6 | LID-EVT-049 |
| Unit : % | 화면 2 | LID-STA-061 |
| Module | 화면 2-1 · 화면 6 | LID-EVT-012 |
| Total | 화면 2-3 | LID-SPT-023 |
| Date Range | 화면 5 | LID-STA-016 |
| Daily | 화면 5 | LID-STA-017 |
| Monthly | 화면 5 | LID-STA-018 |
| Legend | 화면 6 | LID-STA-019 |
| Unit | 화면 6 | LID-EVT-013 |
| Select All | 화면 6 | LID-STA-020 |
