---
cid: LI-SPT-02-01
pair_cid: TI-SPT-02-01
tl_relation: 동일
title: 96-DWP Details
path: Sample Tracking > 96-DWP > 96-DWP Details
type: Popup
version: 2.0
date: 2026.06.15
author: 정다예
client_mode: [Main Mode, Console Mode, MS Mode]
user_type: [Service, Admin, User]
policies: [POL-SMP-002, POL-SMP-005]
basis: 2026-12-08 10:22 · history d31826b08
basis_versions: rules CURECA 작업규칙 @2026-12-07 13:28 (3단계는 작업규칙_CURECA-3단계-다시쓰기 step3 · step3-case3, 요청자 지정) · policy 정책서 @2026-12-07 17:51 · glossary 기준데이터 @2026-12-07 18:29 · screens 화면 정의서 @2026-12-08 10:18 · common_ux Common UX (common-ux/comm-index.md) @2026-12-07 16:09
source: tobe
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5142-5
---
# LI-SPT-02-01 96-DWP Details

- T/L 차이: 없음 (디스크립션 · 케이스 모두 같음, 화면 글자는 GNB · LNB만 다름)
- 호출하는 화면: [LI-SPT-01] Samples · [LI-SPT-01-01] Sample Details (3 리스트 클릭)
- 호출되는 곳: [LI-SPT-02] 96-DWP 리스트 행 클릭 (2), [LI-SPT-01-01] Sample Details (5-1) [More]
- 반영 대기 항목: `pending/open.md`에서 이 CID로 찾음
- 화면 변경 이력: `screen-history.md`의 이 CID 줄

## 디스크립션

**0  96-DWP 상세 화면**
- 정의
  - Plate의 기본 정보 및 검사 단계 정보
  - 96-DWP에 분주된 <span style="color:red">Sample</span>별 검사 정보
- User Type : Service, Admin, User
- L-IOS Client Mode : Main Mode, Console Mode, MS Mode

**1  Plate 기본 정보 영역(Tab)**
- 정의
  - 검사 정보 항목에 따른 탭(Tab) 메뉴 구성
- 동작
  - 활성 탭 변경 시, 해당 단계의 하위 데이터 세트를 동기화하여 노출
- Default
  - 최초 화면 진입 시 첫번째 탭을 기본 선택 상태로 노출
- Tab 표출 항목
  - Plate Info
  - Progress
- 공통 UX 참고 : COMM-5-s
- 케이스 참고 : LI-SPT-02-01/Case > Case 1

**1-1  Plate Info : Plate 기본 정보 영역**
- 정의
  - ID, 분주된 <span style="color:red">Sample</span> 수, 사용 <span style="color:red">Reagent</span> 정보
- 표출 항목
  - ID : Plate 고유 ID (<span style="color:red">Barcode</span> 정보)
  - Total Samples : 96-DWP에 분주된 Sample 개수
  - STAT Samples : 96-DWP에 분주된 Sample 중 STAT 개수
  - Reagent : Plate에 사용된 <span style="color:red">Reagent</span> 명 정보
  - Barcode : <span style="color:red">Barcode</span> 체계 참고 (COMM-4-b)
    - <span style="color:red">Reagent 유형에 따라 Barcode가 2개로 표출될 수 있음</span>
- 케이스 참고 : LI-SPT-02-01/Case > Case 1

**1-2  Progress : 검사 단계 영역**
- 정의
  - 96-DWP의 검사 단계별<span style="color:red">로 검사한 Module 이름 (번호)</span>
  - 96-DWP의 검사 단계별 검사 시작 시간, 완료 시간
- 표출 항목
  - Module : 검사 단계별<span style="color:red">로 검사한 Module 이름 (번호)</span>
  - Start Date/Time : <span style="color:red">그 단계의 Module이 96-DWP를 넘겨받아 Barcode를 읽은 시점</span>
  - End Date/Time : <span style="color:red">그 단계 작업이 끝나 96-DWP가 Module에서 나온 시점</span>
- 정책 참고 : POL-SMP-002

**2  Plate 선택 영역**
- 정의
  - 장비 내 로딩된 96-DWP의 Well 위치별 <span style="color:red">Sample</span> 배치 현황 정보
- 동작
  - 특정 <span style="color:red">Sample</span> 선택 시, 하단 리스트 내 <span style="color:red">Sample</span> 정보 노출
  - 개별 Well 선택 시 Selected 상태로 변경
  - Selected 상태에서 한번 더 선택시 Unselected 상태로 변경
  - 최대 멀티 선택 가능한 <span style="color:red">Sample</span> 수 : 96개
  - 행/열 단위 헤더는 단순 정보 영역으로 클릭 불가
  - <span style="color:red">Disabled Well(검사에 쓰이지 않은 Well)은 선택할 수 없음</span>
- Default : 모든 <span style="color:red">Sample</span>이 Unselected 상태
  - <span style="color:red">LI-SPT-01-01 (5-1) [More]로 진입 시 해당 Sample의 Well만 Selected 상태로 노출</span>
- 케이스 참고 : LI-SPT-02-01/Case > Case 2, <span style="color:red">Case 3</span>

**2-1  [Select All] 버튼**
- 동작
  - 클릭 시 모든 <span style="color:red">Sample</span>을 일괄 Selected 상태로 변경
  - 한번 더, 클릭 시 모든 <span style="color:red">Sample</span>을 일괄 Unselected 상태로 변경

**2-2  [Reset] 버튼**
- 동작
  - 현재 선택된 모든 <span style="color:red">Sample</span>을 <span style="color:red">Unselected</span> 상태로 일괄 변경

**3  Plate 내 Samples 리스트**
- <span style="color:red">제목 : Selected Plate Info</span>
- 정의
  - Plate에서 Selected 상태인 Sample 정보 리스트
  - Selected 상태인 <span style="color:red">Sample이</span> 없을 경우 하위 문구 노출
    - Please select a sample from the Plate.
- 동작
  - 하나의 리스트 클릭 시 <span style="color:red">[LI-SPT-01] Samples의</span> 해당 <span style="color:red">Sample</span> 정보로 이동
  - 단, [Samples] 메뉴는 검사 단위로 표출되고 있어,
    - 해당 <span style="color:red">Sample</span>의 모든 검사 항목이 소팅된 상태로 노출
    - 검사 항목 중 첫번째 항목의 상세<span style="color:red">([LI-SPT-01-01] Sample Details)</span>가 펼쳐진 상태로 노출
- 정렬
  - Well No. 기준으로 오름차순
- 정책 참고 : POL-SMP-005
- 케이스 참고 : LI-SPT-02-01/Case > Case 2

**3-1  리스트 표출 항목**
- Well No.
  - Plate에서 Selected 상태인 Sample 위치(좌표) 정보
- Sample ID
  - 상위 Plate에서 Selected 상태인 Sample ID 정보
- Product
  - 상위 Sample의 전체 검사 항목 정보
- Sample Type
  - 상위 Sample <span style="color:red">Sample Type</span> 정보
- STAT
  - 선택된 <span style="color:red">Sample</span>의 응급 여/부 상태 정보
- <span style="color:red">Details</span>
  - <span style="color:red">클릭 시 [LI-SPT-01] Samples의 해당 Sample 정보로 이동</span>

**4  [X] 버튼**
- 클릭 시, 상세 정보 닫힘 (리스트 노출)

## 케이스

### Case 1. Plate 기본 정보 영역(Tab) 노출 데이터 항목

- 디스크립션 번호 : 1, 1-1, 1-2
- 근거 (기존 원본 / 디스크립션 조건 / 요청자) : 기존 원본
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -
- 조각 (번호 표시는 기존 원본 그대로 1 · 2 · 1-1): 노란 띠 1-1 Plate Info 탭 카드 (1) · Progress 탭 카드 (2), 노란 띠 1-2 Reagent Lot N개 카드 (1-1)

#### 1-1. Plate Info / Progress 상세 정보

- 설명 (기존 케이스 패널에서 옮김. 노란 띠는 요청자가 Figma에서 더함, 2026-12-08)
  - 1. Plate Info : Plate 기본 정보 영역
    - 정의
      - ID, 분주된 <span style="color:red">Sample</span> 수, 사용 <span style="color:red">Reagent</span> 정보
    - 표출 항목
      - ID : Plate 고유 ID (<span style="color:red">Barcode</span> 정보)
      - <span style="color:red">Total Samples</span> : 96-DWP에 분주된 Sample 개수
      - <span style="color:red">STAT Samples</span> : 96-DWP에 분주된 Sample 중 STAT 상태 개수
      - <span style="color:red">Reagent</span> : Plate에 사용된 <span style="color:red">Reagent</span> 명 정보
      - Barcode : <span style="color:red">Barcode</span> 체계 참고 (COMM-4-b)
  - 2. Progress : 검사 단계 영역
    - 정의
      - 96-DWP의 검사 단계별<span style="color:red">로 검사한 Module 이름 (번호)</span>
      - 96-DWP의 검사 단계별 검사 시작 시간, 완료 시간
    - 표출 항목
      - Module : 검사 단계별<span style="color:red">로 검사한 Module 이름 (번호)</span>
      - Start Date/Time : <span style="color:red">그 단계의 Module이 96-DWP를 넘겨받아 Barcode를 읽은 시점</span>
      - End Date/Time : <span style="color:red">그 단계 작업이 끝나 96-DWP가 Module에서 나온 시점</span>

#### 1-2. Plate에 사용된 <span style="color:red">Reagent</span>가 N개일 경우

- 1-1. Plate에 사용된 <span style="color:red">Reagent</span>가 N개일 경우
  - 정의
    - Plate에 사용된 <span style="color:red">Reagent의 Lot이</span> N개일 경우 <span style="color:red">Barcode</span>만 추가 노출
    - <span style="color:red">단, 해당 케이스는 STARMag Universal Cartridge Kit 에만 해당 (STARMag M96 Kit은 Lot가 무조건 1개로 적용)</span>

### Case 2. Plate / List 표출 상태 및 유형

- 디스크립션 번호 : 2, 3
- 근거 (기존 원본 / 디스크립션 조건 / 요청자) : 기존 원본
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -
- 노란 띠는 기존 원본 글 그대로(번호 없음), 조각에 번호 표시 없음

#### Well 표출 상태

- 표: Status | 선택 상태 | <span style="color:red">Sample</span> 분주 여부 | 비고 — Unselected O / <span style="color:red">Selected</span> O / Disabled X 검사에 사용되지 않는 <span style="color:red">Well</span>

#### Default 상태 (모든 <span style="color:red">Sample</span> Unselected)

- (설명 글 없음) Plate 조각, [Reset]

#### Default 상태 (Sample 선택 안내 문구 노출)

- (설명 글 없음) 리스트 조각, 안내 문구 `Please select a sample from the Plate.`

#### Multi-Selection 상태

- (설명 글 없음) Plate 조각 · 리스트 조각 (C08 ~ H02 8행)

#### 전체 선택 상태

- (설명 글 없음) Plate 조각 (모든 Well Selected)

#### 전체 선택 상태 (전체 Sample 정보 노출 / 스크롤)

- (설명 글 없음) 리스트 조각 (A01 ~ A08, 스크롤 막대)

### Case 3. Samples Details에서 [More]로 진입한 상태

- 디스크립션 번호 : 2
- 근거 (기존 원본 / 디스크립션 조건 / 요청자) : 디스크립션 조건 (2 Default 아래 줄, 호출 화면 LI-SPT-01-01 (5-1))
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : 1

#### 3-1. LI-SPT-01-01 (5-1) [More]로 진입한 경우

- 해당 Sample의 Well만 Selected 상태로 노출
- 하단 리스트에 해당 Sample 정보 한 줄 노출

## Alert · Confirm · Toast

| 디스크립션 번호 | 종류 (Alert / Confirm / Toast) | 코드 | 언제 | 버튼 동작 |
| --- | --- | --- | --- | --- |
| (없음) | | | | |

## 화면 예시 글자

| 디스크립션 번호 | 요소 | 예시 값 | 기준 |
| --- | --- | --- | --- |
| - | 왼쪽 Plate 리스트 · 검색 영역 | 기존 원본 그대로 (LI-SPT-02와 같은 값) | asis LI-SPT-02-01 `3543:193596` `table/row-base` · `Text Data` |
| 1-1 | Plate Info | ID PL0005001 / Total Samples 96 / STAT Samples 13 / Reagent STARMag M96 Kit / Barcode EX2923G01LB | 기존 원본 (asis `Frame 2095588399`). Reagent는 `glossary/consumables.csv` UI 표기와 같음 |
| 2 | Plate (Well 96개) | 기존 원본 그대로 (C08 · C09 · D05 · D08 · E09 · F05 · F09 · H02 Selected) | asis `Group 1984080527` |
| 3 | Plate 내 Samples 리스트 | 기존 원본 8행 그대로 (C08 ~ H02) | asis `Frame 2095588386`. 검사 항목 · 검체 타입은 `glossary/test-items.csv` · `sample-types.csv`와 같음 |
| Case 1-2 | Progress Module | Sample Pre-treatment (1) / High-throughput Extraction (3) / PCR Setup (2) | 기존 원본에서 Module 이름과 번호 사이를 띄움 (반영 대기 LI-SPT-02-01-R04, `glossary.md` 표기 규칙) |
| Case 1-1 | Reagent · Barcode | STARMag Universal Cartridge Kit / EX2923G01LB · EX3023G01LB | 짝 화면 TI-SPT-02-01 Case 1-1 원문 값 (C3, `glossary/consumables.csv`) |
| Case 3-1 | Plate · 리스트 | Well C08만 Selected, 리스트 C08 AA0005008 RP1 · PB Saliva 1행 | 지어 씀 (기존 원본 Multi-Selection 상태의 첫 행 값) |

## 화면 표기 글자

| 화면 표기 글자 (영어) | 출처 | Language ID |
| --- | --- | --- |
| 96-DWP | 화면 제목 | LID-SPT-020 |
| Plate ID | 화면 (왼쪽 리스트) | LID-SPT-021 |
| Status | 화면 (왼쪽 리스트) | LID-SPT-002 |
| All | 화면 (검색 영역) | LID-EVT-003 |
| Date | 화면 (검색 영역) | LID-TMG-002 |
| Start Date | 화면 (검색 영역) | LID-SPT-037 |
| Reset | 화면 (검색 영역) · 화면 2-2 · 케이스 Case 2 | LID-EVT-022 |
| Search | 화면 (검색 영역) | LID-STN-016 |
| Items | 화면 (왼쪽 리스트) | LID-STN-006 |
| Export | 화면 (왼쪽 리스트) | LID-EVT-023 |
| Sample | 화면 (왼쪽 리스트) | LID-SPT-022 |
| Total | 화면 (왼쪽 리스트) | LID-SPT-023 |
| STAT | 화면 (왼쪽 리스트) · 화면 3-1 | LID-RUN-024 |
| Progress | 화면 (왼쪽 리스트) · 화면 1 | LID-SPT-003 |
| Running | 화면 (왼쪽 리스트) | LID-TMG-038 |
| Completed | 화면 (왼쪽 리스트) | LID-TMG-039 |
| Failed | 화면 (왼쪽 리스트) | LID-DAS-018 |
| Plate Details | 화면 상세 제목 | LID-SPT-027 |
| Plate Info | 화면 1 | LID-SPT-028 |
| ID | 화면 1-1 | LID-LOG-003 |
| Total Samples | 화면 1-1 | LID-RUN-017 |
| STAT Samples | 화면 1-1 | LID-RUN-018 |
| Reagent | 화면 1-1 | LID-RUN-062 |
| STARMag M96 Kit | 화면 1-1 · 케이스 Case 1 | LID-IVT-101 |
| STARMag Universal Cartridge Kit | 케이스 Case 1 | LID-IVT-102 |
| Barcode | 화면 1-1 | LID-SPT-018 |
| Module | 케이스 Case 1 | LID-EVT-012 |
| Sample Pre-treatment | 케이스 Case 1 | LID-EVT-050 |
| High-throughput Extraction | 케이스 Case 1 | LID-EVT-051 |
| PCR Setup | 케이스 Case 1 | LID-SPT-026 |
| Start Date/Time | 화면 (왼쪽 리스트) · 케이스 Case 1 | LID-TMG-004 |
| End Date/Time | 화면 (왼쪽 리스트) · 케이스 Case 1 | LID-TMG-005 |
| Well No. | 화면 3-1 | LID-SPT-016 |
| Sample ID | 화면 3-1 | LID-RUN-019 |
| Product | 화면 3-1 | LID-RUN-023 |
| Sample Type | 화면 3-1 | LID-STN-023 |
| Details | 화면 3-1 · 케이스 Case 2 · 케이스 Case 3 | LID-STN-012 |
| Selected Plate Info | 화면 3 | LID-SPT-029 |
| RP1 | 화면 3 · 케이스 Case 2 · 케이스 Case 3 | LID-SPT-047 |
| RP2 | 화면 3 · 케이스 Case 2 | LID-SPT-048 |
| RP3 | 화면 3 · 케이스 Case 2 | LID-SPT-049 |
| PB | 화면 3 · 케이스 Case 2 · 케이스 Case 3 | LID-SPT-050 |
| Saliva | 화면 3 · 케이스 Case 2 · 케이스 Case 3 | LID-STN-475 |
| Aspirate | 화면 3 · 케이스 Case 2 | LID-STN-453 |
| Sputum | 화면 3 · 케이스 Case 2 | LID-STN-477 |
| Please select a sample from the Plate. | 디스크립션 3 · 케이스 Case 2 | LID-SPT-030 |
| Unselected | 케이스 Case 2 | LID-MAS-182 |
| Selected | 케이스 Case 2 | LID-MAS-183 |
| Disabled | 케이스 Case 2 | LID-INS-004 |
