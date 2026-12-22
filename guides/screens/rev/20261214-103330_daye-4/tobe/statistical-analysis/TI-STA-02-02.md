---
cid: TI-STA-02-02
pair_cid:
tl_relation: 단독   # 동일 | 권한 차이 | 기능 추가 | 단독
title: Test Ratio - Table
path: Statistical Analysis > Test Analytics
type: Tab          # Page | Popup | Tab
version: 2.0
date: 2026.06.15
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
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6059-22587
---
# TI-STA-02-02 Test Ratio - Table

- T/L 차이: T-IOS 단독 (IA에 L 짝 없음)
- 호출하는 화면: [TI-STA-02-01] Test Ratio - Chart ((5-3) Chart 선택), [TI-STA-01-01] Test Count - Chart · [TI-STA-03-01] Test TAT - Chart · [TI-STA-04-01] Test Cost - Chart ((5) Key Metrics)
- 호출되는 곳: [TI-STA-02-01] (6-3) Table 선택
- 반영 대기 항목: `pending/open.md`에서 이 CID로 찾음
- 화면 변경 이력: `screen-history.md`의 이 CID 줄

## 디스크립션

**0  Test Analytics _ Test Ratio 화면**
- 정의
  - 지정한 조회 기간 내 검사 항목별 차지하는 비율(비중) 정보 제공
  - <span style="color:red">검사 건수는 오더 기준으로 세며 Completed, Failed와 관계없이 모두 셈</span>
- User Type : Service, Admin, User
- 정책 참고 : POL-STA-001, POL-STA-004

**1  검사 항목별 검사 건 수 및 비율(비중) 정보 영역**
- 아래 참고 화면과 내용 동일
- 공통 UX 참고 : COMM-5-g
- 화면 참고 : TI-STA-02-01

**2  검사 비율 추이 통계 영역**
- 정의
  - 사용자가 선택한 필터 조건에 따른 검사 비율 추이 통계 영역
- 동작
  - 우측 조회 영역 설정 시 즉시 화면에 실시간으로 반영
  - 조회 기간 열의 개수가 8개 이상일 경우(또는 화면 해상도 대비 테이블 총 너비가 부모 컨테이너를 초과할 경우), 가로 스크롤 생성
- <span style="color:red">노출</span> 항목
  - <span style="color:red">검사 비율 · 건 수 단위 정보 (Unit : %, count)</span>
- 공통 UX 참고 : COMM-5-g
- 정책 참고 : POL-STA-003

**2-1  Legend 종류 및 날짜 영역**
- <span style="color:red">노출</span> 항목
  - 첫 번째 열 헤더 고정
    - 필터에서 선택된 Legend 종류(Product, Sample Type)
  - 데이터 열 (타임라인 축)
    - 사용자가 설정한 조회 기간 일자별/월별 날짜 <span style="color:red">노출</span>

**2-2  검사 항목별 검사 건 수 및 비율(비중) 정보 영역**
- 동작
  - 필터에서 선택한 검사 항목 노출
  - <span style="color:red">~~마스터 코드 순서에 따라 위에서 아래로 정렬되어 노출~~</span>
  - <span style="color:red">Common UX 정렬 규칙을 따르고, 규칙이 없는 항목은 오름차순으로 위에서 아래로 정렬되어 노출</span>
- <span style="color:red">노출</span> 항목
  - 각 셀 데이터는 비율%(개별 건수) 형태로 노출
  - <span style="color:red">비율은 소수점 아래를 반올림한 정수(%)로 노출</span>
  - <span style="color:red">0%보다 크고 0.5%보다 작으면 "<1%", 실제 0건일 때만 0% 노출</span>
  - 데이터가 0인 경우에도 생략하지 않고 <span style="color:red">~~0.0%(0)~~</span> <span style="color:red">0%(0)</span> 포맷으로 노출
  - <span style="color:red">데이터가 없을 경우 '-'로 표기</span>
  - 단, 필터에서 선택된 검사 항목이 1개 미만일 경우, 안내 문구 노출
- 정책 참고 : POL-STA-003, POL-STA-004
- 케이스 참고 : TI-STA-01/Case > Case 3

**2-3  Total 행(맨 아래 행 고정)**
- 해당 일자(또는 월)별로 선택된 모든 항목의 검사 건수 총 합산 값 및 기준 비율을 100%(총 건수) 포맷으로 고정 <span style="color:red">노출</span>
- 단, 데이터가 없을 경우 '-'로 표기
- 정책 참고 : POL-STA-003
- 케이스 참고 : TI-STA-01/Case > Case 3

**3  <span style="color:red">차트 타이틀</span>**
- <span style="color:red">TI-STA-02-01 (1)과 같음</span>
- 화면 참고 : TI-STA-02-01

**4  <span style="color:red">[Export] 버튼</span>**
- <span style="color:red">TI-STA-02-01 (5)와 같음</span>
- <span style="color:red">클릭 시 웹 브라우저 다운로드로 바로 내려받음 (저장 경로를 고르지 않음, 저장 위치는 브라우저 설정을 따름)</span>
- <span style="color:red">포맷 (Format) : .csv</span>
- 공통 UX 참고 : COMM-5-c
- 정책 참고 : POL-STA-003, POL-COM-006
- 화면 참고 : TI-STA-02-01

**5  <span style="color:red">통계 지표 정보</span>**
- <span style="color:red">TI-STA-02-01 (6)과 같음</span>
- 공통 UX 참고 : COMM-5-s
- 화면 참고 : TI-STA-02-01

**5-1  <span style="color:red">통계 일자 설정 영역 : Date Range</span>**
- <span style="color:red">TI-STA-02-01 (6-1)과 같음</span>
- 공통 UX 참고 : COMM-5-d, COMM-5-h
- 화면 참고 : TI-STA-02-01

**5-2  <span style="color:red">통계 대상(검사 항목) 선택 영역 : Legend</span>**
- <span style="color:red">TI-STA-02-01 (6-2)와 같음</span>
- 공통 UX 참고 : COMM-4-a, COMM-5-f, COMM-5-q, COMM-5-s
- 화면 참고 : TI-STA-02-01

**5-3  <span style="color:red">차트 형태 선택 영역</span>**
- <span style="color:red">TI-STA-02-01 (6-3)과 같음</span>
- 공통 UX 참고 : COMM-5-s
- 화면 참고 : TI-STA-02-01

## 케이스

없음 (이 화면만의 케이스 없음. (2-2) · (2-3)은 TI-STA-01-01의 `TI-STA-01/Case` Case 3을 가리킴)

## Alert · Confirm · Toast

| 디스크립션 번호 | 종류 (Alert / Confirm / Toast) | 코드 | 언제 | 버튼 동작 |
| --- | --- | --- | --- | --- |
| 없음 | | | | |

## 화면 예시 글자

| 디스크립션 번호 | 요소 | 예시 값 | 기준 |
| --- | --- | --- | --- |
| - | 화면 제목 | Test Analytics | 기존 원본 그대로 |
| 3 · 4 | 차트 타이틀 · 버튼 | Test Ratio / Export | 기존 원본 그대로 |
| 1 | 합계 표 (검사 항목 열 10개) | Total 100%(93,400) / RP1 10%(9,660) · RP2 9%(8,020) · RP3 14%(13,000) · PB 18%(17,100) · GI-V 1%(900) · GI-B1 10%(9,560) · GI-B2 7%(6,600) · GI-P 16%(14,900) · Allplex HPV28 10%(9,500) · STI-12 4%(4,160) | 지어 씀: TI-STA-02-01 합계 표와 같음 ((2-2) 14일 행 합) |
| 2 | 단위 | (Unit : %, count) | 요청자 답 Q2 (C40) |
| 2-1 | 첫 열 머리 · 날짜 열 14개 | Product / 01-01 ~ 01-14 | 지어 씀: 기본 조회 기간 Daily 전일 기준 최근 14일 (POL-STA-002 규칙 1, C2), 모양은 기존 원본 (asis 3543:414235) |
| 2-2 | 검사 항목 행 10개 | RP1 3%(150) · 14%(1,100) · 7%(450) · 5%(300) · 14%(1,150) · 12%(900) · 13%(780) / RP2 9%(450) · 15%(1,150) · 7%(450) · 3%(150) · 2%(150) · 12%(900) · 12%(760) / RP3 17%(800) · 9%(650) · 19%(1,250) · 22%(1,300) · 11%(950) · 10%(750) · 13%(800) / PB 16%(750) · 6%(450) · 24%(1,550) · 26%(1,550) · 28%(2,350) · 15%(1,100) · 13%(800) / GI-V 1%(50) · 1%(100) · 1%(50) · 1%(50) · 1%(100) · 1%(50) · 1%(50) / GI-B1 8%(400) · 13%(950) · 7%(450) · 5%(300) · 13%(1,100) · 12%(860) · 12%(720) / GI-B2 5%(250) · 13%(1,000) · 6%(420) · 5%(280) · 6%(500) · 6%(450) · 6%(400) / GI-P 26%(1,250) · 14%(1,100) · 22%(1,430) · 27%(1,570) · 5%(450) · 12%(900) · 12%(750) / Allplex HPV28 9%(450) · 8%(600) · 8%(500) · 6%(350) · 14%(1,150) · 12%(900) · 13%(800) / STI-12 4%(200) · 7%(500) · 0%(0) · 0%(0) · 7%(600) · 6%(440) · 5%(340) — 01-01 ~ 01-07, 01-08 ~ 01-14는 같은 값 되풀이 | 기존 원본 (asis 3543:414235 추이 표 7개 열의 건수를 01-01 ~ 01-07로) + 지어 씀 (C2). 비율은 그 열 Total 대비 반올림 정수 (1단계 답 Q5) |
| 2-3 | Total 행 | 100%(4,750) · 100%(7,600) · 100%(6,550) · 100%(5,850) · 100%(8,500) · 100%(7,250) · 100%(6,200) — 01-08 ~ 01-14 되풀이 | 지어 씀: 열 합 (기존 원본 2026-03 열 6,600은 열 합과 달라 6,550으로 고침) |
| 5 | Key Metrics | Test Count / Test Ratio (선택) / Test TAT / Test Cost | 기존 원본 그대로, POL-STA-001 규칙 4 |
| 5-1 | Date Range | Daily (선택) / Monthly, 2026-01-01 · 2026-01-14 | 지어 씀 (C2) |
| 5-2 | Legend | Product (선택) / Sample Type, Select All (선택), RP1 ~ STI-12 10개 (선택) | 기존 원본 그대로 (등록된 검사 항목 예시, `glossary/test-items.csv`) |
| 5-3 | View | Chart / Table (선택) | 기존 원본 그대로 |

## 화면 표기 글자

| 화면 표기 글자 (영어) | 출처 | Language ID |
| --- | --- | --- |
| Test Analytics | 화면 제목 | LID-STA-001 |
| Test Ratio | 화면 3 · 화면 5 | LID-STA-003 |
| Export | 화면 4 | LID-EVT-023 |
| Total | 화면 1 · 화면 2-3 | LID-SPT-023 |
| Unit : %, count | 화면 2 | LID-STA-069 |
| Product | 화면 2-1 · 화면 5-2 | LID-RUN-023 |
| Key Metrics | 화면 5 | LID-STA-070 |
| Test Count | 화면 5 | LID-STA-002 |
| Test TAT | 화면 5 | LID-STA-004 |
| Test Cost | 화면 5 | LID-STA-005 |
| Filter Options | 화면 5 | LID-STA-071 |
| Date Range | 화면 5-1 | LID-STA-016 |
| Daily | 화면 5-1 | LID-STA-017 |
| Monthly | 화면 5-1 | LID-STA-018 |
| Legend | 화면 5-2 | LID-STA-019 |
| Sample Type | 화면 5-2 | LID-STN-023 |
| Select All | 화면 5-2 | LID-STA-020 |
| Please select one or more legends. | 디스크립션 5-2 | LID-STA-021 |
| View | 화면 5-3 | LID-STN-218 |
| Chart | 화면 5-3 | LID-STA-006 |
| Table | 화면 5-3 | LID-STA-007 |
