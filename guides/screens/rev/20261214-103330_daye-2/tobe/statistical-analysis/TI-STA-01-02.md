---
cid: TI-STA-01-02
pair_cid:
tl_relation: 단독   # 동일 | 권한 차이 | 기능 추가 | 단독
title: Test Count - Table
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
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6059-22585
---
# TI-STA-01-02 Test Count - Table

- T/L 차이: T-IOS 단독 (IA에 L 짝 없음)
- 호출하는 화면: [TI-STA-01-01] Test Count - Chart ((5-3) Chart 선택), [TI-STA-02-01] Test Ratio - Chart · [TI-STA-03-01] Test TAT - Chart · [TI-STA-04-01] Test Cost - Chart ((5) Key Metrics)
- 호출되는 곳: [TI-STA-01-01] (6-3) Table 선택
- 반영 대기 항목: `pending/open.md`에서 이 CID로 찾음
- 화면 변경 이력: `screen-history.md`의 이 CID 줄

## 디스크립션

**0  Test Analytics _ Test Count 화면**
- 정의
  - 사용자가 조회한 기간 내 검사 항목 별 검사 건 수 정보 제공
  - <span style="color:red">검사 건수는 오더 기준으로 세며 Completed, Failed와 관계없이 모두 셈</span>
- User Type : Service, Admin, User
- 정책 참고 : POL-STA-001, POL-STA-004

**1  검사 항목별 검사 건 수 합계 정보 영역**
- 아래 참고 화면과 내용 동일
- 공통 UX 참고 : COMM-5-g
- 화면 참고 : TI-STA-01-01

**2  검사 건수 추이 통계 영역**
- 정의
  - 사용자가 선택한 필터 조건에 따른 검사 건수 변동 추이 비교 영역
- 동작
  - 우측 조회 영역 설정 시 즉시 화면에 실시간으로 반영
  - 조회 기간 열의 개수가 8개 이상일 경우(또는 화면 해상도 대비 테이블 총 너비가 부모 컨테이너를 초과할 경우), 가로 스크롤 생성
- <span style="color:red">노출</span> 항목
  - 검사 건 수 단위 정보 (Unit : count)
- 공통 UX 참고 : COMM-5-g
- 정책 참고 : POL-STA-003

**2-1  Legend 종류 및 날짜 영역**
- <span style="color:red">노출</span> 항목
  - 첫 번째 열 헤더 고정
    - 필터에서 선택된 Legend 종류(Product, Sample Type)
  - 데이터 열 (타임라인 축)
    - 사용자가 설정한 조회 기간 일자별/월별 날짜 <span style="color:red">노출</span>

**2-2  조회 기간 단위 검사 항목별 검사 건 수 영역**
- 동작
  - 필터에서 선택한 검사 항목 노출
  - <span style="color:red">~~마스터 코드 순서에 따라 위에서 아래로 정렬되어 노출~~</span>
  - <span style="color:red">Common UX 정렬 규칙을 따르고, 규칙이 없는 항목은 오름차순으로 위에서 아래로 정렬되어 노출</span>
- <span style="color:red">노출</span> 항목
  - 각 셀 데이터는 검사 항목별 검사 건수(수치) 노출
  - 데이터가 0인 경우에도 생략하지 않고 0 포맷으로 노출
  - <span style="color:red">데이터가 없을 경우 '-'로 표기</span>
  - 단, 필터에서 선택된 검사 항목이 1개 미만일 경우, 안내 문구 노출
- 정책 참고 : POL-STA-003
- 케이스 참고 : TI-STA-01/Case > Case 3

**2-3  Total 행(맨 아래 행 고정)**
- 해당 일자(또는 월)별로 선택된 모든 항목의 검사 건수 총 합산 값
- 고정 <span style="color:red">노출</span>
- 단, 데이터가 없을 경우 '-'로 표기
- 정책 참고 : POL-STA-003
- 케이스 참고 : TI-STA-01/Case > Case 3

**3  <span style="color:red">차트 타이틀</span>**
- <span style="color:red">TI-STA-01-01 (1)과 같음</span>
- 화면 참고 : TI-STA-01-01

**4  <span style="color:red">[Export] 버튼</span>**
- <span style="color:red">TI-STA-01-01 (5)와 같음</span>
- <span style="color:red">클릭 시 웹 브라우저 다운로드로 바로 내려받음 (저장 경로를 고르지 않음, 저장 위치는 브라우저 설정을 따름)</span>
- <span style="color:red">포맷 (Format) : .csv</span>
- 공통 UX 참고 : COMM-5-c
- 정책 참고 : POL-STA-003, POL-COM-006
- 화면 참고 : TI-STA-01-01

**5  <span style="color:red">통계 지표 정보</span>**
- <span style="color:red">TI-STA-01-01 (6)과 같음</span>
- 공통 UX 참고 : COMM-5-s
- 화면 참고 : TI-STA-01-01

**5-1  <span style="color:red">통계 일자 설정 영역 : Date Range</span>**
- <span style="color:red">TI-STA-01-01 (6-1)과 같음</span>
- 공통 UX 참고 : COMM-5-d, COMM-5-h
- 화면 참고 : TI-STA-01-01

**5-2  <span style="color:red">통계 대상(검사 항목) 선택 영역 : Legend</span>**
- <span style="color:red">TI-STA-01-01 (6-2)와 같음</span>
- 공통 UX 참고 : COMM-4-a, COMM-5-f, COMM-5-q, COMM-5-s
- 화면 참고 : TI-STA-01-01

**5-3  <span style="color:red">차트 형태 선택 영역</span>**
- <span style="color:red">TI-STA-01-01 (6-3)과 같음</span>
- 공통 UX 참고 : COMM-5-s
- 화면 참고 : TI-STA-01-01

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
| 3 · 4 | 차트 타이틀 · 버튼 | Test Count / Export | 기존 원본 그대로 |
| 1 | 합계 표 (검사 항목 열 10개) | Total 678,000 / RP1 75,000 · RP2 64,150 · RP3 64,550 · PB 81,900 · GI-V 69,900 · GI-B1 69,200 · GI-B2 56,850 · GI-P 69,900 · Allplex HPV28 65,650 · STI-12 60,900 | 지어 씀: (2-2) 행 합 (TI-STA-01-01 합계 표와 같음). 검사 항목 이름 `glossary/test-items.csv` |
| 2 | 단위 | (Unit : count) | 기존 원본 그대로 |
| 2-1 | 첫 열 머리 · 날짜 열 14개 | Product / 01-01 ~ 01-14 | 지어 씀: 기본 조회 기간 Daily 전일 기준 최근 14일 (POL-STA-002 규칙 1, C2), 모양은 기존 원본 (asis 3543:412863) |
| 2-2 | 검사 항목 행 10개 | 01-01 ~ 01-07 기존 원본 7일 값 그대로 / 01-08 ~ 01-13 01-01 ~ 01-06 값 되풀이 (STI-12 01-10만 0) / 01-14 모두 '-' | 기존 원본 (asis 3543:412863 추이 표) + 지어 씀 (C2, 0과 데이터 없음 구분 1단계 답 Q3) |
| 2-3 | Total 행 | 54,400 · 55,150 · 43,700 · 52,750 · 60,550 · 49,350 · 49,800 · 54,400 · 55,150 · 40,100 · 52,750 · 60,550 · 49,350 · - | 지어 씀: 열 합 (기존 원본 01-05 ~ 01-07 60,950 · 48,400 · 53,600은 열 합과 달라 열 합으로 고침) |
| 5 | Key Metrics | Test Count (선택) / Test Ratio / Test TAT / Test Cost | 기존 원본 그대로, POL-STA-001 규칙 4 |
| 5-1 | Date Range | Daily (선택) / Monthly, 2026-01-01 · 2026-01-14 | 지어 씀 (C2) |
| 5-2 | Legend | Product (선택) / Sample Type, Select All (선택), RP1 ~ STI-12 10개 (선택) | 기존 원본 그대로 (등록된 검사 항목 예시, `glossary/test-items.csv`) |
| 5-3 | View | Chart / Table (선택) | 기존 원본 그대로 |

## 화면 표기 글자

| 화면 표기 글자 (영어) | 출처 | Language ID |
| --- | --- | --- |
| Test Analytics | 화면 제목 | LID-STA-001 |
| Test Count | 화면 3 · 화면 5 | LID-STA-002 |
| Export | 화면 4 | LID-EVT-023 |
| Total | 화면 1 · 화면 2-3 | LID-SPT-023 |
| Unit : count | 화면 2 | LID-STA-008 |
| Product | 화면 2-1 · 화면 5-2 | LID-RUN-023 |
| Key Metrics | 화면 5 | LID-STA-070 |
| Test Ratio | 화면 5 | LID-STA-003 |
| Test TAT | 화면 5 | LID-STA-004 |
| Test Cost | 화면 5 | LID-STA-005 |
| Filter Options | 화면 5 | LID-STA-071 |
| Date Range | 화면 5-1 | LID-STA-016 |
| Daily | 화면 5-1 | LID-STA-017 |
| Monthly | 화면 5-1 | LID-STA-018 |
| Legend | 화면 5-2 | LID-STA-019 |
| Sample Type | 화면 5-2 | LID-STN-023 |
| Select All | 화면 5-2 | LID-STA-020 |
| Please select one or more legends. | 디스크립션 5-2 · TI-STA-01/Case Case 3-2 | LID-STA-021 |
| View | 화면 5-3 | LID-STN-218 |
| Chart | 화면 5-3 | LID-STA-006 |
| Table | 화면 5-3 | LID-STA-007 |
