---
cid: TI-TMG-01-P
pair_cid:
tl_relation: 단독
title: Resend Results to LIS
path: Test Management > Test Order > Resend
type: Popup
version: 2.1.17
date: 2026.11.13
author: 정다예
client_mode: [] # L-IOS 화면만
user_type: [Service, Admin, User]
policies: [POL-SMP-002]
basis: 2026-12-07 18:11 · history ad1f23fff
basis_versions:
  rules: CURECA 작업규칙 @2026-12-07 13:28
  policy: 정책서 @2026-12-04 14:42
  glossary: 기준데이터 @2026-12-04 17:24
  screens: 화면 정의서 @2026-12-07 17:55
  common_ux: Common UX (common-ux/comm-index.md) @2026-12-07 16:09
source: tobe
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4531-31588
---
# TI-TMG-01-P Resend Results to LIS

- T/L 차이: T-IOS 단독 Popup (IA에 L 짝 없음)
- 호출하는 화면: Confirm_031 (5 [Resend All]), Alert_047 (5 · 6), [TI-TMG-01] Test Order (6 Alert_047 [OK] 뒤 리스트 갱신)
- 호출되는 곳: [TI-TMG-01] Test Order 4 [Resend]
- 반영 대기 항목: `pending/open.md`에서 이 CID로 찾음
- 화면 변경 이력: `screen-history.md`의 이 CID 줄

## 디스크립션

**0  재전송 대상 선택 Popup**
- 정의
  - LIS 결과 전송에 실패한 항목을 선택하여 재전송하는 Popup
- 노출 조건
  - TI-TMG-01 <span style="color:red">[Resend]</span> 버튼 클릭 시
- 리스트 대상
  - TI-TMG-01 리스트의 현재 조회 조건 AND Status가 Completed AND LIS Transmission이 Failed인 항목 전체
  - 조회 조건이 없을 경우(Default), Status가 Completed이고 LIS Transmission이 Failed인 항목 전체
  - Popup 내 별도 조회 기능 없음
- <span style="color:red">User Type : Service, Admin, User</span>

**1  Popup 문구**
- 고정 타이틀 및 상세 문구 노출
  - 타이틀 : Resend Results to LIS
  - 내용 : The test results below failed to send to the LIS. Select the results to resend.
- 재전송 대상이 없을 경우 리스트 영역 문구 노출
  - No failed results to resend.

**2  재전송 대상 리스트**
- Items : 재전송 대상 전체 건수
- Sample ID
  - T-IOS에서 수신되는 Sample ID 정보
- Product
  - T-IOS에서 수신되는 검사 항목 정보
  - 하나의 검사 항목 단위 정보 노출
- Sample Type
  - T-IOS에서 수신되는 Sample 타입 정보
- Order Date
  - LIS 접수 일자 정보
  - 표기 : YYYY-MM-DD
- Start Date/Time
  - <span style="color:red">Prep 시스템에서 Sample Barcode를 읽은 시점</span>
- End Date/Time
  - L-IOS가 <span style="color:red">D.A PC</span>(결과처리 시스템)로부터 검사 결과를 받은 시점
- 정렬 : End Date/Time 기준 최신순
- 정렬 가능한 컬럼 항목 : 없음
- 공통 UX 참고 : COMM-5-g
- 정책 참고 : POL-SMP-002

**2-1  노출 개수(Dropdown)**
- <span style="color:red">드롭다운 리스트 항목</span>
  - <span style="color:red">10, 30, 50, 100</span>
- <span style="color:red">Default : 10</span>
- <span style="color:red">표기 : 노출 개수 뒤에 of {전체 개수} Items 한 줄로 노출 (예 : 10 of 98 Items)</span>
- 선택 시 해당 개수로 즉시 갱신, 1페이지로 이동
- 공통 UX 참고 : COMM-5-g

**2-2  Checkbox**
- 개별 선택 : 행 Checkbox 선택/해제
- 헤더 Checkbox : 현재 페이지 전체 선택, 재선택 시 해제
- 일부 선택 시 헤더 Checkbox Indeterminate 상태
- Default : 전체 미선택
- 공통 UX 참고 : COMM-5-q

**3  페이지네이션**
- 유형 : Type 1 Number
- 공통 UX 참고 : COMM-5-l

**4  [Cancel] 버튼**
- 클릭 시, 재전송 없이 Popup 닫힘

**5  [Resend All] 버튼**
- 리스트 대상 전체 항목(모든 페이지) 재전송
- Checkbox 선택 여부와 무관
- Default : 활성화 (재전송 대상이 없을 경우 비활성화)
- 클릭 시, Confirm 노출 : Confirm_031
  - [Resend] 선택 시 → 전체 항목 LIS로 재전송 요청 & Alert 노출 : Alert_047
  - [Cancel] 선택 시 → Confirm 닫힘, 재전송하지 않음

**6  [Resend Selected] 버튼**
- 선택한 항목만 재전송
- Default : 비활성화
- 활성화 조건 : 1건 이상 선택된 경우
- 클릭 시, 선택 항목 LIS로 재전송 요청 & Alert 노출 : Alert_047
  - Alert_047 [OK] 선택 시 → Alert 및 TI-TMG-01-P 닫힘, TI-TMG-01 리스트 갱신

## 케이스

없음

## Alert · Confirm · Toast

| 디스크립션 번호 | 종류 (Alert / Confirm / Toast) | 코드 | 언제 | 버튼 동작 |
| --- | --- | --- | --- | --- |
| 5 | Confirm | Confirm_031 | [Resend All] 선택 시 | Resend 선택 시 → 전체 항목 LIS로 재전송 요청 & Alert_047 노출 / Cancel 선택 시 → 변경 없음 |
| 5 | Alert | Alert_047 | Confirm_031에서 [Resend] 선택 시 | OK 선택 시 → Alert 닫힘 & TI-TMG-01 리스트 갱신 |
| 6 | Alert | Alert_047 | [Resend Selected] 선택 시 | OK 선택 시 → Alert 닫힘 & TI-TMG-01 리스트 갱신 |

## 화면 예시 글자

| 디스크립션 번호 | 요소 | 예시 값 | 기준 |
| --- | --- | --- | --- |
| 2 | Items | of 98 Items | 기존 원본 (TI-TMG-01-P `3543:102056`, 개수), 모양은 UI 화면 (Tobe · UI 문구 대조) |
| 2 | 리스트 행 | 기존 원본 10행 그대로 (Sample ID · Product · Sample Type · Order Date · Start Date/Time · End Date/Time) | 기존 원본 (TI-TMG-01-P `3543:102056`). Product · Sample Type 값은 `glossary/test-items.csv` · `sample-types.csv`에 있음 |
| 2-1 | 노출 개수 | 10 | 기존 원본 |
| 3 | 페이지 번호 | 1 ~ 10 | 기존 원본 |

## 화면 표기 글자

| 화면 표기 글자 (영어) | 출처 | Language ID |
| --- | --- | --- |
| Resend Results to LIS | 화면 1 | LID-TMG-045 |
| The test results below failed to send to the LIS. Select the results to resend. | 화면 1 | LID-TMG-046 |
| No failed results to resend. | 디스크립션 1 | LID-TMG-047 |
| {N} of {M} Items | 화면 2 · 2-1 (N = 노출 개수 10 · 30 · 50 · 100, M = 98) | LID-STN-006 |
| Sample ID | 화면 2 | LID-RUN-019 |
| Product | 화면 2 | LID-RUN-023 |
| Sample Type | 화면 2 | LID-STN-023 |
| Order Date | 화면 2 | LID-RUN-020 |
| Start Date/Time | 화면 2 | LID-TMG-004 |
| End Date/Time | 화면 2 | LID-TMG-005 |
| Cancel | 화면 4 | LID-STN-021 |
| Resend All | 화면 5 | LID-TMG-048 |
| Resend Selected | 화면 6 | LID-TMG-049 |
