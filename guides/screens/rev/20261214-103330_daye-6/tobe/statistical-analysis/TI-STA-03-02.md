---
cid: TI-STA-03-02
pair_cid:
tl_relation: 단독   # 동일 | 권한 차이 | 기능 추가 | 단독
title: Test TAT - Table
path: Statistical Analysis > Test Analytics
type: Tab          # Page | Popup | Tab
version: 2.0
date: 2026.06.15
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
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6059-22589
---
# TI-STA-03-02 Test TAT - Table

- T/L 차이: T-IOS 단독 (IA에 L 짝 없음)
- 호출하는 화면: [TI-STA-03-01] Test TAT - Chart ((5-2) Chart 선택), [TI-STA-01-01] Test Count - Chart · [TI-STA-02-01] Test Ratio - Chart · [TI-STA-04-01] Test Cost - Chart ((5) Key Metrics)
- 호출되는 곳: [TI-STA-03-01] (6-2) Table 선택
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

**1  총 검사 시간 및 검사 건 수 정보 영역**
- 아래 참고 화면과 내용 동일
- 공통 UX 참고 : COMM-5-g
- 화면 참고 : TI-STA-03-01

**2  검사 TAT 및 건수 추이 통계 영역**
- 정의
  - 사용자가 선택한 필터 조건에 따른 검사 TAT(소요 시간 합계) 및 검사 건수 통계 영역
- 동작
  - 우측 조회 영역 설정 시 즉시 화면에 실시간으로 반영
  - 조회 기간 열의 개수가 8개 이상일 경우(또는 화면 해상도 대비 테이블 총 너비가 부모 컨테이너를 초과할 경우), 가로 스크롤 생성
- <span style="color:red">노출</span> 항목
  - 검사 시간 및 건수 단위 정보 (Unit : hour, count) <span style="color:red">노출</span>
- 공통 UX 참고 : COMM-5-g
- 정책 참고 : POL-STA-003

**2-1  날짜 영역**
- <span style="color:red">노출</span> 항목
  - 데이터 열 (타임라인 축)
    - 사용자가 설정한 조회 기간 일자별/월별 날짜 <span style="color:red">노출</span>

**2-2  조회 기간별 소요 시간 및 건수 정보 영역**
- 동작
  - 행(Row) 구성
    - Test TAT 및 Test Count 2개 지표 행 고정 노출
- <span style="color:red">노출</span> 항목
  - Test TAT 행
    - 해당 날짜의 총 소요 시간 합계 수치를 소수점 첫째 자리까지 <span style="color:red">노출</span>
  - Test Count 행
    - 해당 날짜의 총 검사 건수 수치 <span style="color:red">노출</span>
  - 데이터가 0인 경우에도 생략하지 않고 0으로 노출
  - <span style="color:red">데이터가 없을 경우 '-'로 표기</span>
- 정책 참고 : POL-STA-003, POL-STA-004

**3  <span style="color:red">차트 타이틀</span>**
- <span style="color:red">TI-STA-03-01 (1)과 같음</span>
- 화면 참고 : TI-STA-03-01

**4  <span style="color:red">[Export] 버튼</span>**
- <span style="color:red">TI-STA-03-01 (5)와 같음</span>
- <span style="color:red">클릭 시 웹 브라우저 다운로드로 바로 내려받음 (저장 경로를 고르지 않음, 저장 위치는 브라우저 설정을 따름)</span>
- <span style="color:red">포맷 (Format) : .csv</span>
- 공통 UX 참고 : COMM-5-c
- 정책 참고 : POL-STA-003, POL-COM-006
- 화면 참고 : TI-STA-03-01

**5  <span style="color:red">통계 지표 정보</span>**
- <span style="color:red">TI-STA-03-01 (6)과 같음</span>
- 공통 UX 참고 : COMM-5-s
- 화면 참고 : TI-STA-03-01

**5-1  <span style="color:red">통계 일자 설정 영역 : Date Range</span>**
- <span style="color:red">TI-STA-03-01 (6-1)과 같음</span>
- 공통 UX 참고 : COMM-5-d, COMM-5-h
- 화면 참고 : TI-STA-03-01

**5-2  <span style="color:red">차트 형태 선택 영역</span>**
- <span style="color:red">TI-STA-03-01 (6-2)와 같음</span>
- 공통 UX 참고 : COMM-5-s
- 화면 참고 : TI-STA-03-01

## 케이스

없음 (이 화면만의 케이스 없음)

## Alert · Confirm · Toast

| 디스크립션 번호 | 종류 (Alert / Confirm / Toast) | 코드 | 언제 | 버튼 동작 |
| --- | --- | --- | --- | --- |
| 없음 | | | | |

## 화면 예시 글자

| 디스크립션 번호 | 요소 | 예시 값 | 기준 |
| --- | --- | --- | --- |
| - | 화면 제목 | Test Analytics | 기존 원본 그대로 |
| 3 · 4 | 차트 타이틀 · 버튼 | Test TAT(Turnaround Time) / Export | 기존 원본 그대로 |
| 1 | 합계 표 (열 2개) | Total Test TAT(Turnaround Time) · Total Test Count / 89.4 hour · 71,960 | TI-STA-03-01 합계 표와 같음 (Total Test Counts → Total Test Count, 뒤 단계용 확인 항목 4 · 반영 대기 TI-STA-03-01-R03과 같게) |
| 2 | 단위 | (Unit : hour, count) | 기존 원본 그대로 |
| 2-1 | 날짜 열 14개 | 01-01 ~ 01-14 | 지어 씀: 기본 조회 기간 Daily 전일 기준 최근 14일 (POL-STA-002 규칙 1, C2), 모양은 기존 원본 (asis 3543:414089) |
| 2-2 | 지표 행 2개 | Test TAT 8.0 · 7.0 · 8.5 · 4.0 · 7.0 · 5.2 · 5.0 / Test Count 3,080 · 5,500 · 6,100 · 3,000 · 4,200 · 8,200 · 5,900 — 01-01 ~ 01-07, 01-08 ~ 01-14는 되풀이 | 기존 원본 (asis 3543:414089 추이 표, Test TAT 소수점 첫째 자리 1단계 답 Q21) + 지어 씀 (C2) |
| 5 | Key Metrics | Test Count / Test Ratio / Test TAT (선택) / Test Cost | 기존 원본 그대로, POL-STA-001 규칙 4 |
| 5-1 | Date Range | Daily (선택) / Monthly, 2026-01-01 · 2026-01-14 | 지어 씀 (C2) |
| 5-2 | View | Chart / Table (선택) | 기존 원본 그대로 |

## 화면 표기 글자

| 화면 표기 글자 (영어) | 출처 | Language ID |
| --- | --- | --- |
| Test Analytics | 화면 제목 | LID-STA-001 |
| Test TAT(Turnaround Time) | 화면 3 | LID-STA-023 |
| Export | 화면 4 | LID-EVT-023 |
| Total Test TAT(Turnaround Time) | 화면 1 | LID-STA-024 |
| Total Test Count | 화면 1 | LID-STA-027 |
| {n} hour | 화면 1 (n = 89.4) | LID-STA-025 |
| Unit : hour, count | 화면 2 | LID-STA-028 |
| Test TAT | 화면 2-2 · 화면 5 | LID-STA-004 |
| Test Count | 화면 2-2 · 화면 5 | LID-STA-002 |
| Key Metrics | 화면 5 | LID-STA-070 |
| Test Ratio | 화면 5 | LID-STA-003 |
| Test Cost | 화면 5 | LID-STA-005 |
| Filter Options | 화면 5 | LID-STA-071 |
| Date Range | 화면 5-1 | LID-STA-016 |
| Daily | 화면 5-1 | LID-STA-017 |
| Monthly | 화면 5-1 | LID-STA-018 |
| View | 화면 5-2 | LID-STN-218 |
| Chart | 화면 5-2 | LID-STA-006 |
| Table | 화면 5-2 | LID-STA-007 |
