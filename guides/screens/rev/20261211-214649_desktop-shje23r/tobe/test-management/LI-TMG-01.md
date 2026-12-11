---
cid: LI-TMG-01
pair_cid: TI-TMG-01
tl_relation: 동일
title: Test Order
path: Test Management > Test Order
type: Page
version: 2.1.11
date: 2026.10.08
author: 정다예
client_mode: [Main Mode, Console Mode, MS Mode]
user_type: [Service, Admin, User]
policies: [POL-SMP-001, POL-SMP-002, POL-SMP-005, POL-SMP-006, POL-SMP-008, POL-COM-006, POL-TST-010]
basis: 2026-12-07 18:11 · history ad1f23fff
basis_versions:
  rules: CURECA 작업규칙 @2026-12-07 13:28
  policy: 정책서 @2026-12-04 14:42
  glossary: 기준데이터 @2026-12-04 17:24
  screens: 화면 정의서 @2026-12-07 17:55
  common_ux: Common UX (common-ux/comm-index.md) @2026-12-07 16:09
source: tobe
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4531-31593
---
# LI-TMG-01 Test Order

- T/L 차이: T-IOS(TI-TMG-01)에만 LIS Transmission 필터 · `Send Results (LIS)` 열 · 노출 개수 Dropdown · [Resend] 버튼이 있어 L의 1-6 · 1-7이 T에서는 1-7 · 1-8. 4 [Import] · [Export]는 L이 Import / Export Popup, T는 OS 파일함 · 웹 브라우저 다운로드
- 호출하는 화면: COMM-5-m(2/4) Import / Export Popup (4 [Import] · [Export]), Alert_031 (4 [Import] 파일 형식 오류)
- 호출되는 곳: LNB > Test Management > Test Order
- 반영 대기 항목: `pending/open.md`에서 이 CID로 찾음
- 화면 변경 이력: `screen-history.md`의 이 CID 줄

## 디스크립션

**0  Test Order 화면**
- 정의
  - T-IOS를 통해 접수 받은 Sample 정보
  - Sample별 검사 단위로 리스트 노출
- User Type : Service, Admin, User
- L-IOS Client Mode : Main Mode, Console Mode, MS Mode
- 정책 참고 : POL-SMP-005

**1  검색 영역**
- 검색 조건에 따라 리스트 내 데이터를 필터링하여 조회하는 영역
- 공통 UX 참고 : COMM-5-p

**1-1  Sample ID(Text Input)**
- 기능 : Sample ID를 입력하여 데이터 조회
- 동작
  - 하위 리스트 내 Sample ID 컬럼 대상으로 입력
  - 입력한 텍스트가 DB와 완전 일치하는 항목만 리스트에 노출
  - 영문 입력 시 대소문자를 구분하지 않음
- 공통 UX 참고 : COMM-5-t

**1-2  Product(Multi-Select Dropdown)**
- 기능
  - 검사 항목을 다중 선택하여 데이터 조회
- Default : All
- 드롭다운 리스트 항목
  - <span style="color:red">All, Assay Pack Setting에서 등록된 검사 항목 목록</span>
  - <span style="color:red">검사 항목 약어 기준 알파벳 오름차순</span>
- 공통 UX 참고 : COMM-5-h(1/2), COMM-4-a(1/4)
- 정책 참고 : POL-TST-010

**1-3  Sample Type(Multi-Select Dropdown)**
- 기능
  - Sample 타입을 다중 선택하여 데이터 조회
- Default : All
- 드롭다운 리스트 항목
  - All, <span style="color:red">Aspirate, BAL, Cary-blair, Cellpreserv, eNAT stool, Fecal swab, Raw stool, Saliva, Semen, Sputum, Surepath, Swab, Thinprep, Urine</span>
- 공통 UX 참고 : COMM-5-h(1/2)
- 정책 참고 : POL-TST-010

**1-4  Date(Cascading Dropdown)**
- 기능
  - 조회 기준(일자 유형)을 먼저 선택하고, 특정 일자 및 기간 설정하여 데이터 조회
  - 일자 유형[좌] : 조회하고 싶은 일자 유형 선택
  - 특정 일자 및 기간[우] : 선택 유형에 대한 일자 및 기간 설정
  - 단, 오늘 기준 미래일자는 선택 불가
- Default
  - 일자 유형[좌] : Order Date
  - 특정 일자 및 기간[우] : 시작일-7일 전 ~ 종료일-Today
- 드롭다운 리스트 항목
  - Order Date, Canceled Date, Start Date, End Date
- 공통 UX 참고 : COMM-5-h(2/2), COMM-5-d

**1-5  Status(Dropdown)**
- 기능
  - 검사 상태를 단일 선택하여 데이터 조회
- Default : All
- 드롭다운 리스트 항목
  - All, Ordered, Ready, <span style="color:red">Running, Completed, Failed, Not Tested</span>
- 공통 UX 참고 : COMM-5-h(1/2)
- 정책 참고 : POL-SMP-001

**1-6  Canceled Only(Checkbox)**
- 기능 : 취소 상태의 Sample 데이터 조회
- Default : UnSelected(미선택)
- 리스트 노출
  - Selected(선택) 시, 취소 상태의 Sample만 노출
  - UnSelected(미선택) 시, 전체 Sample 노출
- 공통 UX 참고 : COMM-5-q

**1-7  STAT Only(Checkbox)**
- 기능 : 응급 상태의 Sample 데이터 조회
- Default : UnSelected(미선택)
- 리스트 노출
  - Selected(선택) 시, 응급 상태의 Sample만 노출
  - UnSelected(미선택) 시, 전체 Sample 노출
- 공통 UX 참고 : COMM-5-q
- 정책 참고 : POL-SMP-008

**2  <span style="color:red">Test Order</span> 리스트**
- 정의 : <span style="color:red">검사 접수된 Sample 전체 리스트(검사 항목 단위)</span>
- 정렬
  - Default : Order Date 기준 최신순(내림차순)
  - Default 조건 동일 시, Sample ID 기준 오름차순
  - 정렬 가능한 컬럼 항목 : 없음
- <span style="color:red">검색 조건과 일치하는 Sample이 없을 경우, 'No results found.' 노출</span>
- 공통 UX 참고 : COMM-5-g, COMM-5-r
- 정책 참고 : POL-SMP-001, POL-SMP-005

**2-1  리스트 노출 항목**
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
- Status
  - Sample의 검사 진행 상태 정보
  - 상태 값 : COMM-4-a(4/4)
- Start Date/Time
  - <span style="color:red">Prep 시스템에서 Sample Barcode를 읽은 시점</span>
- End Date/Time
  - L-IOS가 <span style="color:red">D.A PC</span>(결과처리 시스템)로부터 검사 결과를 받은 시점
- Canceled Date
  - LIS 취소 접수 일자 정보
  - 검사 접수 취소 건에 한하여 노출
  - 표기 : YYYY-MM-DD
- Canceled
  - LIS에서 수신되는 Sample 오더 취소 여/부 정보
  - <span style="color:red">취소된 경우 Canceled 아이콘, 아닌 경우 '-' 노출</span>
- STAT
  - T-IOS에서 수신되는 Sample 응급 여/부 상태 정보
  - <span style="color:red">응급 Sample인 경우 STAT 점, 아닌 경우 빈 칸 노출</span>
- 정책 참고 : POL-SMP-002, POL-SMP-006, POL-SMP-008
- 케이스 참고 : LI-TMG-01/Case > Case 1
- 케이스 참고 : LI-TMG-01/Case > Case 2

**3  검사 오더 정보 요약**
- 동작
  - 사용자 필터링 결과에 따른 요약 지표 즉시 업데이트
- 노출 항목
  - <span style="color:red">Samples</span> : LIS에서 접수된 전체 Sample 건수
  - STAT : 전체 Sample 중 STAT(응급)상태 건수
  - <span style="color:red">Products</span> : 전체 Sample별 Product(검사 항목) 단위 건수
- 정책 참고 : POL-SMP-005, POL-SMP-008

**4  리스트 제어 버튼**
- [Refresh] 버튼
  - 설정된 조회 조건 유지, 리스트 데이터를 최신 상태로 업데이트
- [Import] 버튼
  - 외부 파일(<span style="color:red">.csv, 엑셀 파일</span>)을 업로드하여 검사 오더 데이터를 일괄 등록
  - 버튼 선택 시, Popup 노출 : COMM-5-m(2/4)
  - 단, 파일 형식이 올바르지 않는 경우 Alert 노출 : Alert_031
- [Export] 버튼
  - 리스트에 노출된 데이터를 파일(<span style="color:red">.csv</span>) 형태로 저장
  - 버튼 선택 시, Popup 노출 : COMM-5-m(2/4)
- 정책 참고 : POL-COM-006
- 케이스 참고 : LI-TMG-01/Case > Case 3

**5  페이지네이션**
- 유형 : Type 1 Number
- 공통 UX 참고 : COMM-5-l

## 케이스

### Case 1. Sample 상태별 데이터 노출 예시

- 디스크립션 번호 : 2-1
- 근거 (기존 원본 / 디스크립션 조건 / 요청자) : 기존 원본
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -

#### 1-1. 검사 시작 후 Prep 시스템에서 검사가 진행되지 못한 채 회수된 Sample

- Run Start를 해서 상태 값은 변했지만 Prep 시스템에서 Barcode 인식을 실패하여 Start Date/Time 및 End Date/Time 값은 미노출

#### 1-2. 검사 시작 후 오더 추가된 Sample

- 같은 일자에 같은 Sample에 오더가 추가될 경우 Sample ID, Sample Type, Order Date가 동일하게 노출
- (1) 최초 오더 검사 시작 이후 추가된 오더
  - Run 시작 전 Start Date/Time, End Date/Time 미노출
  - Run 시작 전으로 Status는 Ordered로 노출
- (2) Run이 실행되고 있는 최초 오더
  - Prep 시스템에서 Barcode가 찍힌 Sample
    - Status는 Running로 노출, Start Date/Time 노출
  - Trolley에 대기중인 Sample
    - Status는 Running로 노출, Start Date/Time 미노출

#### 1-3. 검사 시작 후 오더 취소된 Sample

- Run Start 한 이력이 있어 Start Date/Time 노출
- 검사 중 취소된 오더는 취소 여부와 상관 없이 검사 진행
- 취소 여부 및 취소 일자 노출

### Case 2. Sample 상태값

- 디스크립션 번호 : 2-1
- 근거 (기존 원본 / 디스크립션 조건 / 요청자) : 기존 원본 (원본 LI-TMG-01/Case y 1228, 원본에 Case 번호 없음 - 끝 번호 다음 번호를 붙임)
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -

#### 2-1. Sample 상태값 표

- Ordered : 검사 오더만 접수된 상태 / Run Flow : TSS를 통한 Socket 구성 > Run Start
- Ready : 검사 시작 후 Sample 로딩 전 상태 (Prep 시스템에서 Barcode 인식 전 상태)
- Not Tested : 검사 시작 후 특정 상황으로 Prep 시스템에서 검사가 진행되지 못한 채 회수된 Sample / case : Barcode 오류, Barcode 훼손 / Run Flow : TSS를 통한 Socket 재구성 > Run Start
- Running : 검사(Run) 진행 중인 Sample
- Completed : 검사 완료된 Sample
- Failed : 검사 실패한 Sample / case : 장비에 Error가 발생하거나 사용자가 Stop버튼을 통해 검사를 중단해서 진행중인 Plate가 폐기된 경우 (Plate하위 Sample 단위까지 Fail로 처리) / Run Flow : 신규 오더가 접수될 경우 TSS를 통한 Socket 재구성 > Run Start

### Case 3. Import / Export 기능 선택 시 노출 Popup

- 디스크립션 번호 : 4
- 근거 (기존 원본 / 디스크립션 조건 / 요청자) : 기존 원본 (원본 LI-TMG-01/Case y 1756, 원본에 Case 번호 없음 - 끝 번호 다음 번호를 붙임)
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -

#### 3-1. [Import] 선택 시

- Select Import Source / Choose where you want to load your file from<span style="color:red">.</span>
- USB Drive : Imports from the connected USB drive<span style="color:red">.</span>
- Configured Drive : Imports from the path set in System Settings<span style="color:red">.</span>

#### 3-2. [Export] 선택 시

- Select Export Destination / Choose where you want to save your file<span style="color:red">.</span>
- USB Drive : Saves to the connected USB drive<span style="color:red">.</span>
- Configured Drive : Saves to the path set in System Settings<span style="color:red">.</span>

## Alert · Confirm · Toast

| 디스크립션 번호 | 종류 (Alert / Confirm / Toast) | 코드 | 언제 | 버튼 동작 |
| --- | --- | --- | --- | --- |
| 4 | Alert | Alert_031 | [Import] 시 파일 형식이 올바르지 않을 경우 | OK 선택 시 → 해당 Alert 닫힘 |

## 화면 예시 글자

| 디스크립션 번호 | 요소 | 예시 값 | 기준 |
| --- | --- | --- | --- |
| 1-4 | Date 기간 | 2026-03-05 ~ 2026-03-11 | 기존 원본 (LI-TMG-01 `3543:97274`) |
| 2 | 리스트 행 | 기존 원본 10행 그대로 (Sample ID · Product · Sample Type · Order Date · Status · Start Date/Time · End Date/Time · Canceled Date · Canceled · STAT) | 기존 원본 (LI-TMG-01 `3543:97274`). Product · Sample Type 값은 `glossary/test-items.csv` · `sample-types.csv`에 있음, Status는 `glossary/status-values.csv` Sample 상태 |
| 2 | Items | 638 | 기존 원본 |
| 3 | Samples · STAT · Products | 200 · 3 · 638 | 기존 원본 |
| 5 | 페이지 번호 | 1 ~ 10 | 기존 원본 |

## 화면 표기 글자

| 화면 표기 글자 (영어) | 출처 | Language ID |
| --- | --- | --- |
| Sample ID | 화면 1-1 · 화면 2 | LID-RUN-019 |
| Product | 화면 1-2 · 화면 2 | LID-RUN-023 |
| Sample Type | 화면 1-3 · 화면 2 | LID-STN-023 |
| All | 화면 1-2 · 1-3 · 1-5 | LID-EVT-003 |
| Date | 화면 1-4 | LID-TMG-002 |
| Order Date | 화면 1-4 · 화면 2 · 디스크립션 1-4 | LID-RUN-020 |
| Canceled Date | 화면 2 · 디스크립션 1-4 | LID-TMG-003 |
| Start Date | 디스크립션 1-4 | LID-SPT-037 |
| End Date | 디스크립션 1-4 | LID-SPT-038 |
| Status | 화면 1-5 · 화면 2 · 케이스 Case 2-1 | LID-TMG-007 |
| Ordered | 화면 2 · 디스크립션 1-5 · 케이스 Case 1-2 · 2-1 | LID-TMG-036 |
| Ready | 화면 2 · 디스크립션 1-5 · 케이스 Case 1-2 · 2-1 | LID-TMG-037 |
| Running | 화면 2 · 디스크립션 1-5 · 케이스 Case 1-2 · 2-1 | LID-TMG-038 |
| Completed | 화면 2 · 디스크립션 1-5 · 케이스 Case 1-3 · 2-1 | LID-TMG-039 |
| Failed | 화면 2 · 디스크립션 1-5 · 케이스 Case 2-1 | LID-DAS-018 |
| Not Tested | 화면 2 · 디스크립션 1-5 · 케이스 Case 1-1 · 2-1 | LID-DAS-019 |
| Canceled Only | 화면 1-6 | LID-TMG-011 |
| STAT Only | 화면 1-7 | LID-RUN-022 |
| Reset | 화면 1 | LID-EVT-022 |
| Search | 화면 1 | LID-STN-016 |
| Items | 화면 2 | LID-STN-006 |
| Samples | 화면 3 | LID-SPT-001 |
| STAT | 화면 3 · 화면 2 | LID-RUN-024 |
| Products | 화면 3 | LID-STN-273 |
| Refresh | 화면 4 | LID-RUN-033 |
| Import | 화면 4 | LID-TMG-035 |
| Export | 화면 4 | LID-EVT-023 |
| Start Date/Time | 화면 2 | LID-TMG-004 |
| End Date/Time | 화면 2 | LID-TMG-005 |
| Canceled | 화면 2 | LID-TMG-006 |
| No results found. | 디스크립션 2 | LID-STN-015 |
| Run Flow | 케이스 Case 2-1 | LID-TMG-044 |
| Select Import Source | 케이스 Case 3-1 | LID-TMG-012 |
| Choose where you want to load your file from. | 케이스 Case 3-1 | LID-TMG-013 |
| USB Drive | 케이스 Case 3-1 · 3-2 | LID-TMG-014 |
| Imports from the connected USB drive. | 케이스 Case 3-1 | LID-TMG-015 |
| Configured Drive | 케이스 Case 3-1 · 3-2 | LID-TMG-016 |
| Imports from the path set in System Settings. | 케이스 Case 3-1 | LID-TMG-017 |
| Select Export Destination | 케이스 Case 3-2 | LID-TMG-018 |
| Choose where you want to save your file. | 케이스 Case 3-2 | LID-TMG-019 |
| Saves to the connected USB drive. | 케이스 Case 3-2 | LID-TMG-020 |
| Saves to the path set in System Settings. | 케이스 Case 3-2 | LID-TMG-021 |
