---
cid: TI-TMG-01
pair_cid: LI-TMG-01
tl_relation: 동일
title: Test Order
path: Test Management > Test Order
type: Page
version: 2.1.17
date: 2026.11.13
author: 정다예
client_mode: [] # L-IOS 화면만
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
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4531-31587
---
# TI-TMG-01 Test Order

- T/L 차이: T-IOS에만 1-6 LIS Transmission 필터, 리스트 `Send Results (LIS)` 열, 2-2 노출 개수 Dropdown, 4 [Resend] 버튼이 있음. 4 [Export]는 웹 브라우저 다운로드(L은 Import / Export Popup)
- 호출하는 화면: [TI-TMG-01-P] Resend Results to LIS (4 [Resend] → Popup), Alert_031 (4 [Import] 파일 형식 오류)
- 호출되는 곳: LNB > Test Management > Test Order
- 반영 대기 항목: `pending/open.md`에서 이 CID로 찾음
- 화면 변경 이력: `screen-history.md`의 이 CID 줄

## 디스크립션

**0  Test Order 화면**
- 정의
  - <span style="color:red">LIS에서</span> 접수 받은 Sample 정보
  - Sample별 검사 단위로 리스트 노출
- User Type : Service, Admin, User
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

**1-6  LIS Transmission(Dropdown)**
- 기능
  - LIS 검사 결과 전송 성공 여부를 단일 선택하여 데이터 조회
- Default : All
- 드롭다운 리스트 항목
  - All, Success, Failed
- 공통 UX 참고 : COMM-5-h(1/2)

**1-7  Canceled Only(Checkbox)**
- 기능 : 취소 상태의 Sample 데이터 조회
- Default : UnSelected(미선택)
- 리스트 노출
  - Selected(선택) 시, 취소 상태의 Sample만 노출
  - UnSelected(미선택) 시, 전체 Sample 노출
- 공통 UX 참고 : COMM-5-q

**1-8  STAT Only(Checkbox)**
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
  - <span style="color:red">LIS에서</span> 수신되는 Sample ID 정보
- Product
  - <span style="color:red">LIS에서</span> 수신되는 검사 항목 정보
  - 하나의 검사 항목 단위 정보 노출
- Sample Type
  - <span style="color:red">LIS에서</span> 수신되는 Sample 타입 정보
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
  - <span style="color:red">LIS에서</span> 수신되는 Sample 응급 여/부 상태 정보
  - <span style="color:red">응급 Sample인 경우 STAT 점, 아닌 경우 빈 칸 노출</span>
- <span style="color:red">Send</span> Results (LIS)
  - LIS 검사 결과 전송 성공 여부 정보
  - 노출 값 : Success, Failed (칩 형태 노출)
  - 결과 전송 대상이 아닌 경우(Completed 외 상태) '-' 노출
- 정책 참고 : POL-SMP-002, POL-SMP-006, POL-SMP-008
- 케이스 참고 : TI-TMG-01/Case > Case 1

**2-2  <span style="color:red">노출 개수(Dropdown)</span>**
- <span style="color:red">Default : 10</span>
- <span style="color:red">표기 : 노출 개수 뒤에 of {전체 개수} Items 한 줄로 노출 (예 : 10 of 638 Items)</span>
- <span style="color:red">드롭다운 리스트 항목</span>
  - <span style="color:red">10, 30, 50, 100</span>
- <span style="color:red">공통 UX 참고 : COMM-5-g</span>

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
  - 버튼 선택 시, OS에서 제공하는 파일함이 Popup으로 제공되어 경로를 선택한 후 가져오기 할 수 있음
  - 형식 : <span style="color:red">.csv, 엑셀 파일</span>
  - 단, 파일 형식이 올바르지 않는 경우 Alert 노출 : Alert_031
- [Export] 버튼
  - <span style="color:red">클릭 시 웹 브라우저 다운로드로 바로 내려받음(저장 경로를 고르지 않음)</span>
  - <span style="color:red">저장 위치 : 브라우저 설정을 따름</span>
  - 대상 범위 : 목록에 노출된 전체 리스트
  - 저장 항목 : Detail이 있을 경우 Detail에서 제공되는 모든 내용
  - 형식 : <span style="color:red">.csv</span>
- <span style="color:red">[Resend]</span> 버튼
  - 클릭 시, 재전송 대상 선택 Popup 노출 : TI-TMG-01-P
  - Popup 리스트 대상 : 현재 조회 조건 AND Status Completed AND LIS Transmission Failed
  - Default : 활성화
- 정책 참고 : POL-COM-006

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

## Alert · Confirm · Toast

| 디스크립션 번호 | 종류 (Alert / Confirm / Toast) | 코드 | 언제 | 버튼 동작 |
| --- | --- | --- | --- | --- |
| 4 | Alert | Alert_031 | [Import] 시 파일 형식이 올바르지 않을 경우 | OK 선택 시 → 해당 Alert 닫힘 |

## 화면 예시 글자

| 디스크립션 번호 | 요소 | 예시 값 | 기준 |
| --- | --- | --- | --- |
| 1-4 | Date 기간 | 2026-03-05 ~ 2026-03-11 | 기존 원본 (TI-TMG-01 `3543:101618`) |
| 2 | 리스트 행 | 기존 원본 10행 그대로 (Sample ID · Product · Sample Type · Order Date · Status · Start Date/Time · End Date/Time · Canceled Date · Canceled · Send Results (LIS) · STAT) | 기존 원본 (TI-TMG-01 `3543:101618`). Product · Sample Type 값은 `glossary/test-items.csv` · `sample-types.csv`에 있음, Status는 `glossary/status-values.csv` Sample 상태 |
| 2 | Items | of 638 Items | 기존 원본 (개수), 모양은 UI 화면 (Tobe · UI 문구 대조) |
| 2-2 | 노출 개수 | 10 | Common UX COMM-5-g Default |
| 3 | Samples · STAT · Products | 200 · 3 · 638 | 기존 원본 |
| 5 | 페이지 번호 | 1 ~ 10 | 기존 원본 |

## 화면 표기 글자

| 화면 표기 글자 (영어) | 출처 | Language ID |
| --- | --- | --- |
| Sample ID | 화면 1-1 · 화면 2 | LID-RUN-019 |
| Product | 화면 1-2 · 화면 2 | LID-RUN-023 |
| Sample Type | 화면 1-3 · 화면 2 | LID-STN-023 |
| All | 화면 1-2 · 1-3 · 1-5 · 1-6 | LID-EVT-003 |
| Date | 화면 1-4 | LID-TMG-002 |
| Order Date | 화면 1-4 · 화면 2 · 디스크립션 1-4 | LID-RUN-020 |
| Canceled Date | 화면 2 · 디스크립션 1-4 | LID-TMG-003 |
| Start Date | 디스크립션 1-4 | LID-SPT-037 |
| End Date | 디스크립션 1-4 | LID-SPT-038 |
| Status | 화면 1-5 · 화면 2 | LID-TMG-007 |
| Ordered | 화면 2 · 디스크립션 1-5 · 케이스 Case 1-2 | LID-TMG-036 |
| Ready | 화면 2 · 디스크립션 1-5 · 케이스 Case 1-2 | LID-TMG-037 |
| Running | 화면 2 · 디스크립션 1-5 · 케이스 Case 1-2 | LID-TMG-038 |
| Completed | 화면 2 · 디스크립션 1-5 · 케이스 Case 1-3 | LID-TMG-039 |
| Failed | 화면 2 · 디스크립션 1-5 · 1-6 | LID-DAS-018 |
| Not Tested | 화면 2 · 디스크립션 1-5 · 케이스 Case 1-1 | LID-DAS-019 |
| LIS Transmission | 화면 1-6 | LID-TMG-043 |
| Success | 화면 2 · 디스크립션 1-6 | LID-TMG-042 |
| Canceled Only | 화면 1-7 | LID-TMG-011 |
| STAT Only | 화면 1-8 | LID-RUN-022 |
| Reset | 화면 1 | LID-EVT-022 |
| Search | 화면 1 | LID-STN-016 |
| {N} of {M} Items | 화면 2 · 2-2 (N = 노출 개수 10 · 30 · 50 · 100, M = 638) | LID-STN-006 |
| Samples | 화면 3 | LID-SPT-001 |
| STAT | 화면 3 · 화면 2 | LID-RUN-024 |
| Products | 화면 3 | LID-STN-273 |
| Refresh | 화면 4 | LID-RUN-033 |
| Import | 화면 4 | LID-TMG-035 |
| Export | 화면 4 | LID-EVT-023 |
| Resend | 화면 4 | LID-TMG-040 |
| Start Date/Time | 화면 2 | LID-TMG-004 |
| End Date/Time | 화면 2 | LID-TMG-005 |
| Canceled | 화면 2 | LID-TMG-006 |
| Send Results (LIS) | 화면 2 | LID-TMG-041 |
| No results found. | 디스크립션 2 | LID-STN-015 |
