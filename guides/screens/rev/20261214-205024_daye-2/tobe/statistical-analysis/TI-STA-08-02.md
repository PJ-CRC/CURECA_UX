---
cid: TI-STA-08-02
pair_cid:
tl_relation: 단독   # 동일 | 권한 차이 | 기능 추가 | 단독
title: Event Trend - Table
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
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5697-428
---
# TI-STA-08-02 Event Trend - Table

- T/L 차이: T-IOS 단독 (IA에 L 짝 없음)
- 호출하는 화면: [TI-STA-08-01] Event Trend - Chart (View Chart 선택)
- 호출되는 곳: [TI-STA-08-01] (2) Table 선택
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

**1  항목별 <span style="color:red">Event</span> 발생 건수 합계 정보(Table 형태)**
- 정의
  - 필터에서 선택한 항목(Event Type 또는 Module)별 <span style="color:red">Event</span> 발생 건수 누적 합계 <span style="color:red">노출</span> 영역
- 동작
  - 전체 테이블 너비 100% 고정
  - 노출 열 개수에 따라 너비 자동 균등 분할
  - 선택 항목 변경 시 데이터 실시간 가변 연동
- <span style="color:red">노출</span> 항목
  - Total (첫 순서 고정)
    - 선택된 항목 기준, 조회 기간 내 누적 <span style="color:red">Event</span> 발생 건수 총합 <span style="color:red">노출</span>
  - 선택된 항목
    - 개별 항목별 조회 기간 내 누적 <span style="color:red">Event</span> 발생 건수 각각 <span style="color:red">노출</span>
    - <span style="color:red">Module은 Module 노출 순서, Event Type은 오름차순으로</span> 좌→우 고정 배치
- 공통 UX 참고 : COMM-5-g
- 정책 참고 : POL-STA-003, POL-STA-006

**2  <span style="color:red">Event</span> 발생 건수 추이 통계 영역**
- 정의
  - 사용자가 선택한 필터 조건에 따른 <span style="color:red">Event</span> 발생 건수 추이 정보 영역
- 동작
  - 우측 조회 영역 설정 시 즉시 화면에 실시간으로 반영
  - 조회 기간 열의 개수가 8개 이상일 경우(또는 화면 해상도 대비 테이블 총 너비가 부모 컨테이너를 초과할 경우), 가로 스크롤 생성
- <span style="color:red">노출</span> 항목
  - 발생 건수 단위 정보 <span style="color:red">Unit : count</span>
- 공통 UX 참고 : COMM-5-g
- 정책 참고 : POL-STA-003

**2-1  Legend 종류 및 날짜 영역**
- <span style="color:red">노출</span> 항목
  - 첫 번째 열 헤더 고정
    - 필터에서 선택된 Legend 종류(Event Type, Module)
  - 데이터 열 (타임라인 축)
    - 사용자가 설정한 조회 기간 일자별/월별 날짜 <span style="color:red">노출</span>
- <span style="color:red">Module 기준으로 볼 때 Module이 없는 Event(System 등)는 빼고 노출</span>
- 정책 참고 : POL-STA-006

**2-2  조회 기간 단위 항목별 <span style="color:red">Event</span> 발생 건수 영역**
- 동작
  - 필터에서 선택한 항목 노출
  - <span style="color:red">Module은 Module 노출 순서, Event Type은 오름차순으로</span> 위에서 아래로 정렬되어 노출
- <span style="color:red">노출</span> 항목
  - 각 셀 데이터는 항목별 <span style="color:red">Event</span> 발생 건수(수치) 노출
  - 데이터가 0인 경우에도 생략하지 않고 0 포맷으로 노출
  - 단, 필터에서 선택된 항목이 1개 미만일 경우, 안내 문구 노출<span style="color:red">, 차트 범례 영역 미노출</span>
  - 케이스 참고 : TI-STA-08-01/Case > Case 2
- 정책 참고 : POL-STA-003

**2-3  Total 행(맨 아래 행 고정)**
- 해당 일자(또는 월)별로 선택된 모든 항목의 <span style="color:red">Event</span> 발생 건수 총 합산 값 고정 <span style="color:red">노출</span>
- 단, 데이터가 없을 경우 ‘-’로 표기
- 정책 참고 : POL-STA-003

**3  <span style="color:red">통계 일자 설정 영역 : Date Range</span>**
- <span style="color:red">TI-STA-08-01 (4)와 같음</span>
- 화면 참고 : TI-STA-08-01

**4  <span style="color:red">통계 대상(Event Type) 선택 영역 : Legend</span>**
- <span style="color:red">TI-STA-08-01 (5)와 같음</span>
- 화면 참고 : TI-STA-08-01

**5  <span style="color:red">[Export] 버튼</span>**
- <span style="color:red">TI-STA-08-01 (6)과 같음</span>
- <span style="color:red">클릭 시 웹 브라우저 다운로드로 바로 내려받음 (저장 경로를 고르지 않음, 저장 위치는 브라우저 설정을 따름)</span>
- <span style="color:red">포맷 (Format) : .csv</span>
- 화면 참고 : TI-STA-08-01

## 케이스

없음 (디스크립션 (2-2)의 안내 문구는 TI-STA-08-01/Case > Case 2)

## Alert · Confirm · Toast

없음

| 디스크립션 번호 | 종류 (Alert / Confirm / Toast) | 코드 | 언제 | 버튼 동작 |
| --- | --- | --- | --- | --- |

## 화면 예시 글자

| 디스크립션 번호 | 요소 | 예시 값 | 기준 |
| --- | --- | --- | --- |
| - | Tab · Segmented Control | Event Trend / Chart / Table (Table 선택) | 기존 원본 그대로 |
| 1 | 합계 표 5열 | Total 215 / Instrument 27 / Inventory 84 / Sample 61 / System 43 | 기존 원본 그대로 (asis 3543:471774), Event Type 값 status-values.csv |
| 2 | 단위 | Unit : count | 단위 괄호 뺌 (UI 기준 (2026-12-14 Tobe · UI 문구 대조)) |
| 2-1 | 머리 행 (날짜 열 7개) | Event Type / 01/01 ~ 01/07 | 날짜 모양 UI 기준 (2026-12-14 Tobe · UI 문구 대조) |
| 2-2 | 표 4행 | Instrument 2 · 3 · 4 · 6 · 3 · 3 · 6 / Inventory 11 · 13 · 12 · 11 · 13 · 12 · 12 / Sample 10 · 7 · 10 · 5 · 9 · 10 · 10 / System 5 · 6 · 6 · 6 · 5 · 6 · 9 | 기존 원본 4행 그대로 |
| 2-3 | Total 행 | 28 · 29 · 32 · 28 · 30 · 31 · 37 | 기존 원본 그대로 (열 합계와 같음) |
| 3 | Date Range | Daily (선택) / Monthly, 2026-01-01 ~ 2026-01-07 (기간 한 칸) | 기존 원본 값, 기간 한 칸 UI 기준 (2026-12-14 Tobe · UI 문구 대조) |
| 4 | Legend | Event Type (선택) / Module, Select All · Instrument · Inventory · Sample · System 모두 선택 | 기존 원본 그대로 |
| 5 | 버튼 | Export | 기존 원본 그대로 |

## 화면 표기 글자

| 화면 표기 글자 (영어) | 출처 | Language ID |
| --- | --- | --- |
| Event | 화면 제목 | LID-INS-018 |
| Event Trend | 화면 Tab · 화면 2 | LID-STA-066 |
| Chart | 화면 Segmented Control | LID-STA-006 |
| Table | 화면 Segmented Control | LID-STA-007 |
| Total | 화면 1 · 화면 2-3 | LID-SPT-023 |
| Instrument | 화면 1 · 화면 2-2 · 화면 4 | LID-EVT-005 |
| Inventory | 화면 1 · 화면 2-2 · 화면 4 | LID-IVT-001 |
| Sample | 화면 1 · 화면 2-2 · 화면 4 | LID-SPT-022 |
| System | 화면 1 · 화면 2-2 · 화면 4 | LID-EVT-009 |
| Unit : count | 화면 2 | LID-STA-008 |
| Event Type | 화면 2-1 · 화면 4 | LID-STA-067 |
| Date Range | 화면 3 | LID-STA-016 |
| Daily | 화면 3 | LID-STA-017 |
| Monthly | 화면 3 | LID-STA-018 |
| Legend | 화면 4 | LID-STA-019 |
| Module | 화면 4 | LID-EVT-012 |
| Select All | 화면 4 | LID-STA-020 |
| Export | 화면 5 | LID-EVT-023 |
| Please select one or more legends. | 디스크립션 2-2 | LID-STA-021 |
