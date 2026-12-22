---
cid: TI-SPT-01
pair_cid: LI-SPT-01
tl_relation: 동일
title: Samples
path: Sample Tracking > Samples
type: Page
version: 2.0
date: 2026.06.15
author: 정다예
client_mode: []
user_type: [Service, Admin, User]
policies: [POL-SMP-001, POL-SMP-002, POL-SMP-005, POL-SMP-008, POL-SYS-001, POL-COM-006]
basis: 2026-12-08 18:28 · history 04c15ba52
basis_versions:
  rules: CURECA 작업규칙 @2026-12-07 13:28
  policy: CURECA 정책서 @2026-12-08 16:45
  glossary: 기준데이터 @2026-12-08 13:07
  screens: 화면 정의서 @2026-12-08 18:25
  common_ux: Common UX (common-ux/comm-index.md) @2026-12-07 16:09
source: tobe
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5315-6329
---
# TI-SPT-01 Samples

- T/L 차이: 3 [Export] 저장 방법(T는 웹 브라우저 다운로드, L은 경로 저장 · USB 저장 Popup)과 2-3 노출 개수 Dropdown(T만)이 다름. 화면 글자는 GNB · LNB와 노출 개수 Dropdown만 다름
- 호출하는 화면: [TI-SPT-01-01] Sample Details (2 행 클릭)
- 호출되는 곳: LNB > Sample Tracking > Samples, [TI-SPT-02-01] · [TI-SPT-03-01] PCR Plate Details의 Sample 이동
- 반영 대기 항목: `pending/open.md`에서 이 CID로 찾음
- 화면 변경 이력: `screen-history.md`의 이 CID 줄

## 디스크립션

**0  Samples 화면**
- 정의
  - Run Start를 통해 검사를 시작한 <span style="color:red">Sample</span> 정보
  - <span style="color:red">Sample</span>별 검사 단위로 리스트 노출
- 동작
  - 리스트 영역 선택 시, 기존 리스트 영역이 좌측으로 축소되며 우측에서 상세 페이지가 밀고 나오며 노출
- User Type : Service, Admin, User

**1  검색 영역**
- 검색 조건에 따라 리스트 내 데이터를 필터링하여 조회하는 영역
- <span style="color:red">조회 조건이 3개 이상으로 [Reset] 버튼 제공</span>
  - <span style="color:red">[Reset] : 조회 조건을 Default로 초기화</span>
  - <span style="color:red">[Search] : 입력 · 선택한 조회 조건으로 리스트 조회</span>
- 공통 UX 참고 : COMM-5-p

**1-1  Sample ID(Text Input)**
- 기능 : <span style="color:red">Sample</span> ID를 입력하여 데이터 조회
- 동작
  - 하위 리스트 내 Sample ID 컬럼 대상으로 입력
  - 입력한 텍스트가 DB와 완전 일치하는 항목만 리스트에 노출
  - 영문 입력 시 대소문자를 구분하지 않음
- 공통 UX 참고 : COMM-5-t

**1-2  Product(Multi-Select Dropdown)**
- 기능
  - 검사 항목을 다중 선택하여 데이터 조회
- 공통 UX 참고 : COMM-5-h
- Default : All
- 드롭다운 리스트 항목
  - All, RP1, RP2, RP3, PB, <span style="color:red">SARS2, SC2FabR, RVM,</span> GI-V, GI-B1, GI-B2, <span style="color:red">GI-P, GI-H1, GI-B1P, GI-EB, H.ClariR,</span> Allplex HPV28, <span style="color:red">Allplex HPV HR, Anyplex II HPV HR,</span> STI-12<span style="color:red">, STI-EA, CA, GU, VS, CGMT, NGDR, M.AziR, M.MoxiR, BV plus, STI-EAQ, STI-7e</span>

**1-3  Sample Type(Multi-Select Dropdown)**
- 기능
  - <span style="color:red">Sample Type</span>을 다중 선택하여 데이터 조회
- 공통 UX 참고 : COMM-5-h
- Default : All
- 드롭다운 리스트 항목
  - All, Swab, Aspirate, BAL, Saliva, Sputum, Raw stool, Cary-blair, eNAT stool, Fecal swab, Thinprep<span style="color:red">,</span> Surepath, Cellpreserv, Urine, Semen

**1-4  Date(Cascading Dropdown)**
- 기능
  - 조회 기준(일자 유형)을 먼저 선택하고, 특정 일자 및 기간 설정하여 데이터 조회
- 공통 UX 참고 : COMM-5-h, COMM-5-d
  - 일자 유형[좌] : 조회하고 싶은 일자 유형 선택
  - 특정 일자 및 기간[우] : 선택 유형에 대한 일자 및 기간 설정
  - 단, 오늘 기준 미래일자는 선택 불가
  - <span style="color:red">기간은 시작일로부터 최대 1년까지 선택 가능</span>
- Default
  - 일자 유형[좌] : Order Date
  - 특정 일자 및 기간[우] : 시작일-7일 전 ~ 종료일-Today
- 드롭다운 리스트 항목
  - Order Date, Start Date, End Date

**1-5  Status(Dropdown)**
- 기능
  - 검사 상태를 단일 선택하여 데이터 조회
- 공통 UX 참고 : COMM-5-h
- Default : All
- 드롭다운 리스트 항목
  - All, Ready, Not Tested, Running, Completed, Failed
- 정책 참고 : POL-SMP-001

**1-6  STAT Only(Check box)**
- 기능 : 응급 상태의 <span style="color:red">Sample</span> 데이터 조회
- Default : <span style="color:red">Unselected</span>(미선택)
- 리스트 노출
  - Selected(선택) 시, 응급 상태의 <span style="color:red">Sample</span>만 노출
  - <span style="color:red">Unselected</span>(미선택) 시, 전체 <span style="color:red">Sample</span> 노출
- 공통 UX 참고 : COMM-5-q
- 정책 참고 : POL-SMP-008

**2  Samples 리스트**
- 정의 : 검사 접수된 <span style="color:red">Sample</span> 중 Run을 실행한 <span style="color:red">Sample</span> 리스트
- <span style="color:red">Items : 조회된 Sample 개수 표기</span>
- 정렬
  - Default : Start Date/Time 기준 최신순(내림차순)
  - Default 조건 동일 시, Sample ID 기준 오름차순
- 동작
  - 특정 <span style="color:red">Sample</span> 행 클릭 시 <span style="color:red">Sample</span> 상세 노출 : TI-SPT-01-01
  - <span style="color:red">검색 결과가 없을 경우, 헤더는 유지하고 리스트 영역에 'No results found.' 노출</span>
- 공통 UX 참고 : COMM-5-g, COMM-5-r

**2-1  리스트 <span style="color:red">노출</span> 항목**
- Sample ID
  - <span style="color:red">LIS에서 받은 검사 오더의 Sample</span> ID 정보
- Product
  - <span style="color:red">LIS에서 받은 검사 오더의</span> 검사 항목 정보
  - 하나의 검사 항목 단위 정보 노출
- Sample Type
  - <span style="color:red">LIS에서 받은 검사 오더의 Sample Type</span> 정보
- Order Date
  - LIS 접수 일자 정보
  - 표기 : YYYY-MM-DD
- Status
  - <span style="color:red">Sample</span>의 검사 진행 상태 정보
  - 상태 값 : COMM-4-a
- Progress
  - 전체 검사 프로세스 대비 단계별 진행 현황 정보
  - <span style="color:red">단계 : Sample Preparation, Nucleic Acid Extraction, PCR Setup, Plate Sealing, PCR</span>
- Start Date/Time
  - <span style="color:red">Prep 시스템(Sample Pre-treatment)이 Sample Barcode를 읽은 시점</span>
- End Date/Time
  - L-IOS가 <span style="color:red">D.A PC</span>(결과처리 시스템)로부터 검사 결과를 받은 시점
- STAT
  - <span style="color:red">LIS에서 받은 검사 오더의 Sample</span> 응급 <span style="color:red">여부</span> 상태 정보
- <span style="color:red">Details</span>
  - <span style="color:red">클릭 시 Sample 상세 노출 : TI-SPT-01-01</span>
- 정책 참고 : POL-SMP-001, POL-SMP-002, POL-SMP-005, POL-SMP-008, POL-SYS-001

**2-2  Progress 상태 정보(Tooltip)**
- 공통 UX 참고 : COMM-5-v
- 케이스 참고 : TI-SPT-01/Case > Case 2

**2-3  <span style="color:red">노출 개수(Dropdown)</span>**
- <span style="color:red">기능 : 한 페이지에 노출할 Sample 개수 선택</span>
- <span style="color:red">Default : 10</span>
- <span style="color:red">표기 : 노출 개수 뒤에 of {전체 개수} Items 한 줄로 노출 (예 : 10 of 638 Items)</span>
- <span style="color:red">드롭다운 리스트 항목</span>
  - <span style="color:red">10, 30, 50, 100</span>
- <span style="color:red">동작</span>
  - <span style="color:red">선택 시 해당 개수로 리스트 즉시 업데이트</span>
  - <span style="color:red">리스트 높이는 행 수에 맞춰 늘어나며 브라우저 스크롤</span>
- <span style="color:red">공통 UX 참고 : COMM-5-g</span>

**3  [Export] 버튼**
- <span style="color:red">클릭 시 웹 브라우저 다운로드로 바로 내려받음</span>
  - <span style="color:red">저장 경로를 고르지 않음, 저장 위치는 브라우저 설정을 따름</span>
- 대상 범위 : 목록에 노출된 전체 리스트
- 저장 항목 : Detail이 있을 경우 Detail에서 제공되는 모든 내용
- 형식 : <span style="color:red">.csv</span>
- 정책 참고 : POL-COM-006

**4  페이지네이션**
- <span style="color:red">유형 : Number Pagination</span>
- 공통 UX 참고 : COMM-5-l

## 케이스

### Case 1. Sample 상태별 데이터 노출 예시

- 디스크립션 번호 : 2-1
- 근거 (기존 원본 / 디스크립션 조건 / 요청자 / 기준 화면) : 기존 원본
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -

#### 1-1. 검사 시작 후 Prep <span style="color:red">시스템</span>에서 검사가 진행되지 못한 채 회수된 <span style="color:red">Sample</span>

- Run Start를 해서 상태 값은 변했지만 Prep <span style="color:red">시스템</span>에서 <span style="color:red">Barcode</span> 인식을 실패하여 Start Date/Time 및 End Date/Time 값은 미노출

#### 1-2. 검사 진행 중 특정 단계에서 검사 실패한 <span style="color:red">Sample</span>

- Progress는 검사 실패한 단계 노출
- 검사 상태는 Failed로 노출

#### 1-3. 검사 대기 중인 <span style="color:red">Sample</span>

- Trolley에서 검사 대기 중 상태인 <span style="color:red">Sample</span>로 아직 Prep <span style="color:red">시스템</span>에서 <span style="color:red">Barcode</span> 인식 전이어서 Start Date/Time 미노출

### Case 2. Progress 상태 정보 Tooltip

- 디스크립션 번호 : 2-2
- 근거 (기존 원본 / 디스크립션 조건 / 요청자 / 기준 화면) : 기존 원본
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -
- 설명 (노란 띠 없음, 초록 띠 아래 설명 글)
  - Sample 또는 Plate 단위의 항목이 각 단계에 진입하여 검사 전 해당 단계 <span style="color:red">Module</span>에서 <span style="color:red">Barcode</span> 찍히는 순간 색상 채워짐

## Alert · Confirm · Toast

| 디스크립션 번호 | 종류 (Alert / Confirm / Toast) | 코드 | 언제 | 버튼 동작 |
| --- | --- | --- | --- | --- |
| (없음) | | | | |

## 화면 예시 글자

| 디스크립션 번호 | 요소 | 예시 값 | 기준 |
| --- | --- | --- | --- |
| 1-2 · 1-3 · 1-5 | Product · Sample Type · Status 선택값 | All | 기존 원본 (asis TI-SPT-01 `3543:167258` 검색 영역) |
| 1-4 | Date 일자 유형 · 기간 | Order Date / 2026-03-05 ~ 2026-03-11 | 기존 원본 (같은 곳) |
| 2 | Items | 638 | 기존 원본 (asis `Frame 77`) |
| 2 | Samples 리스트 | 기존 원본 10행 그대로 (AA0005001 RP1 · RP2 · RP3 Not Tested, AA0005002 Ready, AA0005003 Failed, AA0005004 Completed, AA0005005 · AA0005006 GI-B1 · GI-B2 · AA0005007 Running) | asis TI-SPT-01 리스트 10행. 상태값은 `glossary/status-values.csv` Sample 상태와 같음, 검사 항목 · Sample Type은 `test-items.csv` · `sample-types.csv` UI 표기와 같음 |
| 2-3 | 노출 개수 | 10 | Common UX COMM-5-g Default, Test Order와 같게 숫자만 |
| 4 | 페이지네이션 | 1 ~ 10 | 기존 원본 (asis `Page number`) |

## 화면 표기 글자

| 화면 표기 글자 (영어) | 출처 | Language ID |
| --- | --- | --- |
| Samples | 화면 제목 | LID-SPT-001 |
| Sample ID | 화면 1-1 · 화면 2-1 | LID-RUN-019 |
| Product | 화면 1-2 · 화면 2-1 | LID-RUN-023 |
| Sample Type | 화면 1-3 · 화면 2-1 | LID-STN-023 |
| All | 화면 1-2 · 화면 1-3 · 화면 1-5 · 디스크립션 1-2 · 디스크립션 1-3 · 디스크립션 1-5 | LID-EVT-003 |
| Date | 화면 1-4 | LID-TMG-002 |
| Order Date | 화면 1-4 · 디스크립션 1-4 · 화면 2-1 | LID-RUN-020 |
| Start Date | 디스크립션 1-4 | LID-SPT-037 |
| End Date | 디스크립션 1-4 | LID-SPT-038 |
| Status | 화면 1-5 · 화면 2-1 | LID-SPT-002 |
| Ready | 디스크립션 1-5 · 화면 2-1 | LID-TMG-037 |
| Not Tested | 디스크립션 1-5 · 화면 2-1 | LID-DAS-019 |
| Running | 디스크립션 1-5 · 화면 2-1 | LID-TMG-038 |
| Completed | 디스크립션 1-5 · 화면 2-1 | LID-TMG-039 |
| Failed | 디스크립션 1-5 · 화면 2-1 | LID-DAS-018 |
| STAT Only | 화면 1-6 | LID-RUN-022 |
| Reset | 화면 1 | LID-EVT-022 |
| Search | 화면 1 | LID-STN-016 |
| {N} of {M} Items | 화면 2 · 2-3 (N = 노출 개수 10 · 30 · 50 · 100, M = 638) | LID-STN-006 |
| No results found. | 디스크립션 2 | LID-STN-015 |
| Export | 화면 3 | LID-EVT-023 |
| Progress | 화면 2-1 | LID-SPT-003 |
| Start Date/Time | 화면 2-1 | LID-TMG-004 |
| End Date/Time | 화면 2-1 | LID-TMG-005 |
| STAT | 화면 2-1 | LID-RUN-024 |
| Details | 화면 2-1 | LID-STN-012 |
| Progress Status | 케이스 Case 2 | LID-SPT-004 |
| Sample Preparation | 디스크립션 2-1 · 케이스 Case 2 | LID-SPT-024 |
| Nucleic Acid Extraction | 디스크립션 2-1 · 케이스 Case 2 | LID-SPT-025 |
| PCR Setup | 디스크립션 2-1 · 케이스 Case 2 | LID-SPT-026 |
| Plate Sealing | 디스크립션 2-1 · 케이스 Case 2 | LID-SPT-032 |
| PCR | 디스크립션 2-1 · 케이스 Case 2 | LID-SPT-033 |
| RP1 | 디스크립션 1-2 · 화면 2-1 | LID-SPT-047 |
| RP2 | 디스크립션 1-2 · 화면 2-1 | LID-SPT-048 |
| RP3 | 디스크립션 1-2 · 화면 2-1 | LID-SPT-049 |
| PB | 디스크립션 1-2 · 화면 2-1 | LID-SPT-050 |
| SARS2 | 디스크립션 1-2 | LID-SPT-057 |
| SC2FabR | 디스크립션 1-2 | LID-SPT-058 |
| RVM | 디스크립션 1-2 | LID-SPT-059 |
| GI-V | 디스크립션 1-2 | LID-SPT-051 |
| GI-B1 | 디스크립션 1-2 · 화면 2-1 | LID-SPT-052 |
| GI-B2 | 디스크립션 1-2 · 화면 2-1 | LID-SPT-053 |
| GI-P | 디스크립션 1-2 | LID-SPT-054 |
| GI-H1 | 디스크립션 1-2 | LID-SPT-060 |
| GI-B1P | 디스크립션 1-2 | LID-SPT-061 |
| GI-EB | 디스크립션 1-2 | LID-SPT-062 |
| H.ClariR | 디스크립션 1-2 | LID-SPT-063 |
| Allplex HPV28 | 디스크립션 1-2 · 화면 2-1 | LID-SPT-055 |
| Allplex HPV HR | 디스크립션 1-2 | LID-SPT-064 |
| Anyplex II HPV HR | 디스크립션 1-2 | LID-SPT-065 |
| STI-12 | 디스크립션 1-2 · 화면 2-1 | LID-SPT-056 |
| STI-EA | 디스크립션 1-2 | LID-SPT-066 |
| CA | 디스크립션 1-2 | LID-SPT-067 |
| GU | 디스크립션 1-2 | LID-SPT-068 |
| VS | 디스크립션 1-2 | LID-SPT-069 |
| CGMT | 디스크립션 1-2 | LID-SPT-070 |
| NGDR | 디스크립션 1-2 | LID-SPT-071 |
| M.AziR | 디스크립션 1-2 | LID-SPT-072 |
| M.MoxiR | 디스크립션 1-2 | LID-SPT-073 |
| BV plus | 디스크립션 1-2 | LID-SPT-074 |
| STI-EAQ | 디스크립션 1-2 | LID-SPT-075 |
| STI-7e | 디스크립션 1-2 | LID-SPT-076 |
| Swab | 디스크립션 1-3 · 화면 2-1 | LID-STN-456 |
| Aspirate | 디스크립션 1-3 | LID-STN-453 |
| BAL | 디스크립션 1-3 | LID-STN-454 |
| Saliva | 디스크립션 1-3 · 화면 2-1 | LID-STN-475 |
| Sputum | 디스크립션 1-3 · 화면 2-1 | LID-STN-477 |
| Raw stool | 디스크립션 1-3 | LID-STN-458 |
| Cary-blair | 디스크립션 1-3 | LID-STN-474 |
| eNAT stool | 디스크립션 1-3 · 화면 2-1 | LID-STN-459 |
| Fecal swab | 디스크립션 1-3 | LID-STN-457 |
| Thinprep | 디스크립션 1-3 · 화면 2-1 | LID-STN-479 |
| Surepath | 디스크립션 1-3 · 화면 2-1 | LID-STN-478 |
| Cellpreserv | 디스크립션 1-3 | LID-STN-455 |
| Urine | 디스크립션 1-3 | LID-STN-480 |
| Semen | 디스크립션 1-3 | LID-STN-476 |
