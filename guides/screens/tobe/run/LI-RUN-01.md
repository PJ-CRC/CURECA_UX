---
cid: LI-RUN-01
pair_cid:
tl_relation: 단독   # 동일 | 권한 차이 | 기능 추가 | 단독
title: Check Run Samples
path: LNB > Run
type: Page          # Page | Popup | Tab
version: 2.0
date: 2026.06.15
author: 정다예
client_mode: [Main Mode, Console Mode]
user_type: [Service, Admin, User]
policies: [POL-SMP-007 · DS-0031, POL-EQP-003, POL-SMP-005, POL-SMP-008, POL-LOD-003]
basis: 2026-12-02 09:55 · history 6b5d1b196
basis_versions:
  rules: CURECA 작업규칙 @2026-12-02 09:44
  policy: CURECA 정책서 @2026-12-01 16:54
  glossary: 기준데이터 @2026-11-30 19:08
  screens: 화면 정의서 @2026-12-02 09:44
  common_ux: Common UX (common-ux/comm-index.md) @2026-12-02 09:09
source: tobe
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4321-29622
---
# LI-RUN-01 Check Run Samples

- T/L 차이: L-IOS 단독 화면 (IA에 T 짝 없음). Run Preparation Step 1
- 호출하는 화면: [LI-RUN-02] 또는 [LI-RUN-02-01] (7 [Next]), Confirm_001 (0 · 6 [Cancel]), Alert_001 (0)
- 호출되는 곳: LNB > [Run] (0 진입 방법, DS-0030)
- 반영 대기 항목: `pending/open.md`에서 이 CID로 찾음
- 화면 변경 이력: `screen-history.md`의 이 CID 줄

## 디스크립션

**0  Run Preparation 화면**
- 정의
  - [Step 1/4] Run 실행을 위한 Sample 정보 확인 화면
- 동작
  - 페이지 이탈 시(LNB 메뉴 선택 등) Confirm 노출 : Confirm_001
  - <span style="color:red">Run Preparation 진행 중 Sample 정보를 읽지 못한 경우 (예: Trolley 도킹 해제, STAT Storage 장착 해제)</span> Alert 노출 : Alert_001
- 진입 방법
  - LNB > [<span style="color:red">Run</span>] 버튼 선택 시 진입
  - <span style="color:red">~~Dashboard > [Run] 버튼 선택 시 진입~~</span>
  - <span style="color:red">~~Run Status > [Run] 버튼 선택 시 진입~~</span>
  - <span style="color:red">[Run] 버튼 선택 시 Run 실행 조건을 만족하지 않으면 Popup 노출 : LI-RUN-P</span>
  - <span style="color:red">Trolley · STAT Storage에 도킹된 Sample이 없으면 진입 불가, Popup 노출 : LI-RUN-P</span>
- User Type : Service, Admin, User
- L-IOS Client Mode : Main Mode, Console Mode
- 정책 참고 : POL-SMP-007, POL-EQP-003

**1  Run Preparation 진행 상태(Progress Bar)**
- 진행 상태 노출
  - <span style="color:red">Check Test Protocol 단계 노출 여부에 따라 Step 순서가 달라짐 (미노출 시 4단계, 노출 시 5단계)</span>
  - <span style="color:red">Check Test Protocol 단계 노출 여부는 Setting에서 결정 (Policy Setting의 Allow Protocol Changes Before Test)</span>
  - 단순 인디케이터 방식으로 인터랙션 불가
- 공통 UX 참고 : COMM-5-n
- 정책 참고 : POL-SMP-007

**2  Sample 정보 요약**
- 정의 : Trolley 또는 STAT Storage 내 장착된 Sample 대상
- 노출 항목
  - Sample 건수
  - STAT 상태의 Sample 건수
- 정책 참고 : POL-SMP-008, POL-LOD-003

**2-1  전체 Sample 건수**
- 하위 리스트 내 Sample 단위 기준 건수 노출 (STAT 상태 포함)
- 정책 참고 : POL-SMP-005

**2-2  STAT 건수**
- 하위 리스트 내 STAT 상태의 Sample 건수 노출
- 정책 참고 : POL-SMP-008

**3  검색 영역**
- 검색 조건에 따라 리스트 내 데이터를 필터링하여 조회하는 영역
- 공통 UX 참고 : COMM-5-p

**3-1  Sample ID(Text Input)**
- 기능 : Sample ID를 입력하여 데이터 조회
- 동작
  - 하위 리스트 내 Sample ID 컬럼 대상으로 입력
  - 입력한 텍스트가 DB와 완전 일치하는 항목만 리스트에 노출
  - 영문 입력 시 대소문자를 구분하지 않음
- 공통 UX 참고 : COMM-5-t

**3-2  Order Date(Date Dropdown)**
- 기능 : 오더 수신 일자/기간을 설정하여 데이터 조회
- Default : 초기 진입 시 빈 값
- 공통 UX 참고 : COMM-5-h(2/2)

**3-3  STAT Only(Check box)**
- 기능 : STAT 상태의 Sample 데이터 조회
- Default : UnSelected(미선택)
- 리스트 노출
  - Selected(선택) 시, STAT 상태의 Sample만 노출
  - UnSelected(미선택) 시, 전체 Sample 노출
- 공통 UX 참고 : COMM-5-q

**3-4  [Reset] 버튼**
- 정의 : 검색 영역의 조회 조건을 초기화하는 버튼
- 공통 UX 참고 : COMM-5-p

**3-5  [Search] 버튼**
- 정의 : 입력한 조회 조건으로 리스트를 조회하는 버튼
- 공통 UX 참고 : COMM-5-p

**4  Run Samples 리스트**
- 정의 : 검사 접수된 Sample 중 Run 실행을 위해 Trolley 또는 STAT Storage를 통해 도킹된 상태의 Sample 리스트
- 정렬
  - Default : Order Date 기준 최신순(내림차순)
  - Default 조건 동일 시, Sample ID 기준 오름차순
  - 정렬 가능한 컬럼 항목 : Order Date
- 공통 UX 참고 : COMM-5-g
- 정책 참고 : POL-SMP-007, POL-SMP-005

**4-1  컬럼 항목**
- Sample ID
  - T-IOS에서 수신되는 Sample ID 정보
- Product
  - T-IOS에서 수신되는 검사 항목 정보
  - 검사 항목이 N개일 경우 정렬 조건 참고 : COMM-4-a
- Sample Type
  - T-IOS에서 수신되는 Sample 타입 정보
- Order Date
  - LIS 접수 일자 정보
  - 표기 : YYYY-MM-DD
- STAT
  - T-IOS에서 수신되는 Sample STAT 상태(여/부) 정보

**5  페이지네이션**
- Pagination 유형 : Type 1 Number
- 공통 UX 참고 : COMM-5-l

**6  [Cancel] 버튼**
- 동작 : 클릭 시 Confirm 노출 : Confirm_001
- 공통 UX 참고 : COMM-5-c

**7  [Next] 버튼**
- 동작
  - 클릭 시 LI-RUN-02(다음 단계)로 이동
  - <span style="color:red">Check Test Protocol 단계가 노출될 경우 LI-RUN-02-01로 이동</span>
- 공통 UX 참고 : COMM-5-c
- 정책 참고 : POL-SMP-007

## 케이스

없음 (`Run_asis` 페이지에 LI-RUN-01 케이스 프레임 없음)

## Alert · Confirm · Toast

| 디스크립션 번호 | 종류 (Alert / Confirm / Toast) | 코드 | 언제 | 버튼 동작 |
| --- | --- | --- | --- | --- |
| 0 | Confirm | Confirm_001 | 페이지 이탈 시(LNB 메뉴 선택 등) | OK 선택 시 → Confirm이 닫힌 후, Dashboard로 이동 / Cancel 선택 시 → 해당 Confirm 닫힘, 기존 작업 화면 유지 |
| 0 | Alert | Alert_001 | Run Preparation 진행 중 Sample 정보를 읽지 못한 경우 (예: Trolley 도킹 해제, STAT Storage 장착 해제) | OK 선택 시 → Alert이 닫힌 후, Dashboard로 이동 |
| 6 | Confirm | Confirm_001 | [Cancel] 클릭 시 | OK 선택 시 → Confirm이 닫힌 후, Dashboard로 이동 / Cancel 선택 시 → 해당 Confirm 닫힘, 기존 작업 화면 유지 |

## 화면 예시 글자

| 디스크립션 번호 | 요소 | 예시 값 | 기준 |
| --- | --- | --- | --- |
| - | 화면 제목 | Run Preparation | 기존 원본 (`Run_asis` LI-RUN-01 `3543:76459`) |
| 1 | 진행 상태 | STEP 1 Check Samples (현재) / STEP 2 Check Consumables / STEP 3 Check Reagents / STEP 4 Check Waste Bin/Bottle | 기존 원본 `3543:76499` ~ `3543:76654`, 공통 글자 규칙 |
| 2-1 · 2-2 | Sample 정보 요약 | Total Samples 500 / STAT Samples 200 | 기존 원본 `3543:76469` · `3543:76478` |
| 3 | 검색 영역 | Sample ID / Order Date / Select a date / STAT Only / Reset / Search | 기존 원본 `3543:76515`, 공통 글자 규칙 (Placeholder) |
| 4 | Items | Items 500 | 기존 원본 `3543:76465` |
| 4-1 | 리스트 | 기존 원본 9행 그대로 (AA0005001 ~ AA0005009) / 10행: AA0005010 / STI-12 / Urine / 2026-03-07 / STAT 없음 (L-IOS 노출 개수 10개 고정, Common UX Table/Cell 높이 48로 10행이 화면 안에 들어감) | 기존 원본 `3543:76539`, 10행 Product `test-items.csv` · Sample Type `sample-types.csv` · Sample ID · Order Date 지어 씀 |
| 5 | 페이지네이션 | 1 ~ 10 | 기존 원본 `3543:76631` |

## 화면 표기 글자

| 화면 표기 글자 (영어) | 출처 | Language ID |
| --- | --- | --- |
| Run Preparation | 화면 제목 | LID-RUN-012 |
| STEP {n} | 화면 1 (n = 1 · 2 · 3 · 4) | LID-STN-063 |
| Check Samples | 화면 1 | LID-RUN-013 |
| Check Consumables | 화면 1 | LID-RUN-015 |
| Check Reagents | 화면 1 | LID-RUN-016 |
| Check Waste Bin/Bottle | 화면 1 | LID-RUN-042 |
| Total Samples | 화면 2-1 | LID-RUN-017 |
| STAT Samples | 화면 2-2 | LID-RUN-018 |
| Sample ID | 화면 3-1 · 4-1 | LID-RUN-019 |
| Order Date | 화면 3-2 · 4-1 | LID-RUN-020 |
| Select a date | 화면 3-2 | LID-RUN-021 |
| STAT Only | 화면 3-3 | LID-RUN-022 |
| Reset | 화면 3-4 | LID-EVT-022 |
| Search | 화면 3-5 | LID-STN-016 |
| Items | 화면 4 | LID-STN-006 |
| Product | 화면 4-1 | LID-RUN-023 |
| Sample Type | 화면 4-1 | LID-STN-023 |
| STAT | 화면 4-1 | LID-RUN-024 |
| Cancel | 화면 6 | LID-STN-021 |
| Next | 화면 7 | LID-RUN-025 |
