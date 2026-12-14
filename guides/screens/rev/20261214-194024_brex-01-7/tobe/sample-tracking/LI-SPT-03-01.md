---
cid: LI-SPT-03-01
pair_cid: TI-SPT-03-01
tl_relation: 동일
title: PCR Plate Details
path: Sample Tracking > PCR Plate > PCR Plate Details
type: Popup
version: 2.0
date: 2026.06.15
author: 정다예
client_mode: [Main Mode, Console Mode, MS Mode]
user_type: [Service, Admin, User]
policies: [POL-SMP-002, POL-SMP-005, POL-SMP-012, POL-TST-010]
basis: 2026-12-09 09:51 · history 94f96f347
basis_versions:
  rules: CURECA 작업규칙 @2026-12-07 13:28
  policy: 정책서 @2026-12-08 18:43
  glossary: 기준데이터 @2026-12-08 18:46
  screens: 화면 정의서 @2026-12-09 09:43
  common_ux: Common UX (common-ux/comm-index.md) @2026-12-07 16:09
source: tobe
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5491-8717
---
# LI-SPT-03-01 PCR Plate Details

- T/L 차이: 없음 (디스크립션 · 케이스 모두 같음, 화면 글자는 GNB · LNB만 다름)
- 호출하는 화면: [LI-SPT-01] Samples · [LI-SPT-01-01] Sample Details (3 리스트 클릭)
- 호출되는 곳: [LI-SPT-03] PCR Plate 리스트 행 클릭 (2), [LI-SPT-01-01] Sample Details (6-1) [More]
- 반영 대기 항목: `pending/open.md`에서 이 CID로 찾음
- 화면 변경 이력: `screen-history.md`의 이 CID 줄

## 디스크립션

**0  PCR Plate 상세 화면**
- 정의
  - Plate의 기본 정보 및 검사 단계 정보
  - PCR Plate에 분주된 <span style="color:red">Sample</span>별 검사 단위 정보
- User Type : Service, Admin, User
- L-IOS Client Mode : Main Mode, Console Mode, MS Mode

**1  Plate 기본 정보 영역(Tab)**
- 정의
  - 검사 정보 항목에 따른 탭(Tab) 메뉴 구성
- 동작
  - 활성 탭 변경 시, 해당 단계의 하위 데이터 세트를 동기화하여 노출
- Default
  - 최초 화면 진입 시 첫번째 탭을 기본 선택 상태로 노출
- Tab <span style="color:red">노출</span> 항목
  - Plate Info
  - Progress
- 공통 UX 참고 : COMM-5-s
- 케이스 참고 : <span style="color:red">LI-SPT-03-01/Case</span> > Case 1

**1-1  Plate Info : Plate 기본 정보 영역**
- 정의
  - ID, 분주된 검사 항목 수 정보
- <span style="color:red">노출</span> 항목
  - ID : Plate 고유 ID (<span style="color:red">Barcode</span> 정보)
  - <span style="color:red">Total Products</span> : PCR Plate에 분주된 Product 개수<span style="color:red"> (대조군 Well 제외)</span>
  - <span style="color:red">STAT Products</span> : PCR Plate에 분주된 Product 중 STAT 개수
- 정책 참고 : POL-SMP-005

**1-2  Progress : 검사 단계 영역**
- 정의
  - PCR Plate의 검사 단계별<span style="color:red">로 검사한 Module 이름 (번호)</span>
  - PCR Plate의 검사 단계별 검사 시작 시간, 완료 시간
- <span style="color:red">노출</span> 항목
  - Module : 검사 단계별<span style="color:red">로 검사한 Module 이름 (번호)</span>
  - Start Date/Time : <span style="color:red">그 단계의 Module이 PCR Plate를 넘겨받아 Barcode를 읽은 시점</span>
  - End Date/Time : <span style="color:red">그 단계 작업이 끝나 PCR Plate가 Module에서 나온 시점</span>
- 정책 참고 : POL-SMP-002

**2  Plate 선택 영역**
- 정의
  - <span style="color:red">Instrument</span> 내 로딩된 PCR Plate의 Well 위치별 <span style="color:red">Sample</span> 배치 현황 정보
- 동작
  - 특정 <span style="color:red">Sample</span> 선택 시, 하단 리스트 내 <span style="color:red">Sample</span> 정보 노출
  - 개별 Well 선택 시 Selected 상태로 변경
  - Selected 상태에서 한번 더 선택시 Unselected 상태로 변경
  - 최대 멀티 선택 가능한 <span style="color:red">Sample</span> 수 : 96개
  - 행/열 단위 헤더는 단순 정보 영역으로 클릭 불가
- Default : 모든 <span style="color:red">Sample</span>이 Unselected 상태
  - <span style="color:red">단, [LI-SPT-01-01] Sample Details (6-1) [More]로 진입 시 해당 Sample의 Well만 Selected 상태</span>
- 정책 참고 : POL-SMP-012
- 케이스 참고 : LI-SPT-03-01/Case > Case 2

**2-1  대조군 범례 정보 영역**
- <span style="color:red">노출</span> 항목
  - Positive(Positive Control) : 양성 대조군
  - Negative(Negative Control) : 음성 대조군

**2-2  검사 항목 범례 정보 영역**
- 정의
  - 상위 PCR Plate에 검사한 항목에 대한 범례 정보
- 검사 항목
  - <span style="color:red">그 PCR Plate에서 검사한 검사 항목만 노출 (검사 항목 UI 표기)</span>
- 정책 참고 : POL-SMP-012, POL-TST-010

**2-3  [Select All] 버튼**
- 동작
  - 클릭 시 모든 <span style="color:red">Sample</span>을 일괄 Selected 상태로 변경
  - 한번 더, 클릭 시 모든 <span style="color:red">Sample</span>을 일괄 Unselected 상태로 변경

**2-4  [Reset] 버튼**
- 동작
  - 현재 선택된 모든 <span style="color:red">Sample</span>을 <span style="color:red">Unselected</span> 상태로 일괄 변경

**3  Plate 내 Samples 리스트**
- <span style="color:red">제목 : Selected Plate Info</span>
- 정의
  - Plate에서 Selected 상태인 Sample 정보 리스트
  - Selected 상태인 <span style="color:red">Sample이</span> 없을 경우 하위 문구 노출
    - Please select a sample from the Plate.
- 동작
  - 말줄임 처리된 항목 : COMM-5-v
  - 하나의 리스트 클릭 시 [Samples] 메뉴 내 해당 <span style="color:red">Sample</span> 정보로 이동
  - 단, [Samples] 메뉴는 검사 단위로 <span style="color:red">노출</span>되고 있어,
    - 해당 <span style="color:red">Sample</span>의 모든 검사 항목이 소팅된 상태로 노출
    - 검사 항목 중 첫번째 항목의 상세가 펼쳐진 상태로 노출
- 정렬
  - Well No. 기준으로 오름차순
- 정책 참고 : POL-SMP-005
- 케이스 참고 : LI-SPT-03-01/Case > Case 2

**3-1  리스트 <span style="color:red">노출</span> 항목**
- Well No.
  - Plate에서 Selected 상태인 Sample 위치(좌표) 정보
- Sample ID
  - 상위 Plate에서 Selected 상태인 Sample ID 정보
  - 단, 대조군 선택 시 <span style="color:red">노출</span> 정보 : <span style="color:red">LI-SPT-03-01/Case</span> > Case 3
- Product
  - 상위 Sample의 단일 단위 검사 항목 정보
- Sample Type
  - 상위 Sample의 유형 정보
- Kit
  - Well에 사용된 <span style="color:red">Reagent의 Product Name</span>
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
- 조각 (번호 표시는 기존 원본 그대로): Plate Info 탭 카드 (1) · Progress 탭 카드 (2)
- 설명 (기존 케이스 패널에서 옮김, 번호 표시가 달린 조각의 설명)
  - 1. Plate Info : Plate 기본 정보 영역
    - 정의
      - ID, 분주된 <span style="color:red">검사 항목</span> 수 정보
    - <span style="color:red">노출</span> 항목
      - ID : Plate 고유 ID (<span style="color:red">Barcode</span> 정보)
      - <span style="color:red">Total Products</span> : PCR Plate에 분주된 Product 개수<span style="color:red"> (대조군 Well 제외)</span>
      - <span style="color:red">STAT Products</span> : PCR Plate에 분주된 Product 중 STAT 개수
  - 2. Progress : 검사 단계 영역
    - 정의
      - PCR Plate의 검사 단계별<span style="color:red">로 검사한 Module 이름 (번호)</span>
      - PCR Plate의 검사 단계별 검사 시작 시간, 완료 시간
    - <span style="color:red">노출</span> 항목
      - Module : 검사 단계별<span style="color:red">로 검사한 Module 이름 (번호)</span>
      - Start Date/Time : <span style="color:red">그 단계의 Module이 PCR Plate를 넘겨받아 Barcode를 읽은 시점</span>
      - End Date/Time : <span style="color:red">그 단계 작업이 끝나 PCR Plate가 Module에서 나온 시점</span>

### Case 2. Plate / List <span style="color:red">노출</span> 상태 및 유형

- 디스크립션 번호 : 2, 3
- 근거 (기존 원본 / 디스크립션 조건 / 요청자) : 기존 원본
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -
- 노란 띠는 기존 원본 글 그대로(번호 없음), 조각에 번호 표시 없음

#### Well <span style="color:red">노출</span> 상태

- 표: Status | 선택 상태 | <span style="color:red">Sample</span> 분주 여부 | 비고 — Unselected O / <span style="color:red">Selected</span> O / Disabled X 검사에 사용되지 않는 <span style="color:red">Well</span>

#### Default 상태 (모든 <span style="color:red">Sample</span> Unselected)

- (설명 글 없음) Plate 조각, Negative · Positive 범례 · [Reset], 검사 항목 범례 <span style="color:red">RP1 · RP2 · RP3 · PB</span>

#### Default 상태 (Sample 선택 안내 문구 노출)

- (설명 글 없음) 리스트 조각, 목록 머리 <span style="color:red">Well No. · Sample ID · Product · Sample Type · Kit · STAT</span>, 안내 문구 `Please select a sample from the Plate.`

#### Multi-Selection 상태

- (설명 글 없음) Plate 조각 · 리스트 조각 (8행)

#### 전체 선택 상태

- (설명 글 없음) Plate 조각 (검사에 쓰인 Well 모두 Selected)

#### 전체 선택 상태 (전체 Sample 정보 <span style="color:red">노출</span> / 스크롤)

- (설명 글 없음) 리스트 조각 (A01 ~ A08, 스크롤 막대)

### Case 3. C(대조군) Well 선택 시 <span style="color:red">노출</span> 데이터

- 디스크립션 번호 : 3-1
- 근거 (기존 원본 / 디스크립션 조건 / 요청자) : 기존 원본
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -
- 설명 (기존 케이스 패널에서 옮김)
  - 1. Sample ID 컬럼
    - 각 C(대조군)의 풀명칭 노출
  - 2. 응급 여부 정보 미노출
    - 각 C(대조군)은 응급 여부가 없음으로 미노출
  - 3. 상세 페이지 이동 버튼 미노출
    - 각 C(대조군)은 상세페이지가 없음으로 해당 버튼 미노출

## Alert · Confirm · Toast

| 디스크립션 번호 | 종류 (Alert / Confirm / Toast) | 코드 | 언제 | 버튼 동작 |
| --- | --- | --- | --- | --- |
| (없음) | | | | |

## 화면 예시 글자

| 디스크립션 번호 | 요소 | 예시 값 | 기준 |
| --- | --- | --- | --- |
| - | 왼쪽 Plate 리스트 · 검색 영역 | LI-SPT-03과 같은 값 (Plate ID PL0006001 ~ PL0006010, 1행 Sample Total 88 · STAT 13) | LI-SPT-03 화면 예시 글자 (같은 데이터는 같은 값) |
| 1-1 | Plate Info | ID PL0006001 / Total Products 88 / STAT Products 13 | ID는 왼쪽 리스트 첫 행과 같게. Total Products는 Sample만 셈 88 (대조 8칸 제외, Q1의 답 · 변경 확인 C30). STAT Products 13은 기존 원본 (왼쪽 리스트 첫 행 STAT도 13으로 맞춤, Q4의 답 · C32). 라벨은 Total Products · STAT Products (반영 대기 LI-SPT-03-01-R01) |
| 2 | Plate (Well 96개) | 1열 A ~ H부터 차례로 RP1 Sample 21칸 A01 ~ E03 · NC F03 · PC G03, RP2 Sample 14칸 H03 ~ E05 · NC F05 · PC G05, RP3 Sample 29칸 H05 ~ D09 · NC E09 · PC F09, PB Sample 24칸 G09 ~ F12 · NC G12 · PC H12 (96칸 모두 사용, Disabled 없음). 색 RP1 bg1_blue · RP2 bg2_purple · RP3 bg3_yellow · PB bg4_green. Selected: A01 · F05 · G05 | 검토 질의 1 (RP 검사군 4개, 변경 확인 C26). 배치는 POL-SMP-012 규칙 3 · 6, 제품별 Sample 수 · 색 · Selected 제품은 기존 원본 판 |
| 2-1 | 대조군 범례 | Negative · Positive | 기존 원본 |
| 2-2 | 검사 항목 범례 | RP1 · RP2 · RP3 · PB | 그 판에서 검사한 검사 항목만 (반영 대기 TI-SPT-03-01-R03), `glossary/test-items.csv` UI 표기 |
| 3 | Plate 내 Samples 리스트 3행 | A01 AA0006001 RP1 Swab Allplex™ Respiratory Panel 1 / F05 Negative control RP2 - Allplex™ Respiratory Panel 2 / G05 Positive control RP2 - Allplex™ Respiratory Panel 2 | 기존 원본 3행(Sample 1 · 대조 2)을 4제품 판으로(C26). Well No. 오름차순. Sample Type은 `glossary/sample-types.csv`(POL-SMP-012 예시 RP3 · PB: Swab · Saliva · Sputum), Kit는 `glossary/pcr-reagents.csv` 제품명 UI 표기. Sample ID는 지어 씀 |
| Case 1 | Plate Info 카드 | ID PL0006001 / Total Products 88 / STAT Products 13 | 본 화면 1-1과 같은 값 |
| Case 1 | Progress 카드 | PCR Setup (1) 2026-03-05 11:10:20 ~ 12:10:30 / Plate Sealing (3) 12:10:30 ~ 13:10:30 / Universal PCR (2) Unit CFX96 (3) 13:10:30 ~ 15:10:20 | 기존 원본 시각 그대로, Module 이름과 번호 사이를 띄움 · Unit CFX96 (3) (반영 대기 TI-SPT-03-01-R06, `glossary/module-units.csv` CFX96 (#)) |
| Case 2 | Default 상태 Plate | 본 화면 Plate와 같은 배치, Selected 없음 | 본 화면 2와 같은 데이터 |
| Case 2 | Multi-Selection 상태 Plate · 리스트 8행 | A01 AA0006001 RP1 Swab / B06 AA0006042 RP3 Sputum / C02 AA0006011 RP1 Saliva / D03 AA0006020 RP1 Swab / E04 AA0006029 RP2 Sputum / F05 Negative control RP2 - / G06 AA0006047 RP3 Swab / H07 AA0006056 RP3 Saliva (Kit는 제품마다 Allplex™ Respiratory Panel 1 · 2 · 3) | 기존 원본 8행(Sample 7 · 대조 1)의 Well을 4제품 판으로(C26). Sample ID는 지어 씀(Well 차례 번호) |
| Case 2 | 전체 선택 상태 Plate | 96칸 모두 Selected | 본 화면 2와 같은 배치 |
| Case 2 | 전체 선택 상태 리스트 8행 | A01 AA0006001 RP1 Swab / A02 AA0006009 RP1 Saliva / A03 AA0006017 RP1 Sputum / A04 AA0006025 RP2 Swab / A05 AA0006033 RP2 Saliva / A06 AA0006041 RP3 Sputum / A07 AA0006049 RP3 Swab / A08 AA0006057 RP3 Saliva (Kit는 제품마다 Allplex™ Respiratory Panel 1 · 2 · 3) | 기존 원본 8행(A01 ~ A08)을 4제품 판으로(C26). Sample ID는 지어 씀(Well 차례 번호) |
| Case 3 | 리스트 3행 | 본 화면 3과 같은 값 | 기존 원본 3행을 4제품 판으로(C26) |

## 화면 표기 글자

| 화면 표기 글자 (영어) | 출처 | Language ID |
| --- | --- | --- |
| PCR Plate | 화면 제목 | LID-SPT-031 |
| Plate ID | 화면 (왼쪽 리스트) | LID-SPT-021 |
| Status | 화면 (왼쪽 리스트) · 케이스 Case 2 | LID-SPT-002 |
| All | 화면 (검색 영역) | LID-EVT-003 |
| Date | 화면 (검색 영역) | LID-TMG-002 |
| Start Date | 화면 (검색 영역) | LID-SPT-037 |
| Reset | 화면 (검색 영역) · 화면 2-4 · 케이스 Case 2 | LID-EVT-022 |
| Search | 화면 (검색 영역) | LID-STN-016 |
| Items | 화면 (왼쪽 리스트) | LID-STN-006 |
| Export | 화면 (왼쪽 리스트) | LID-EVT-023 |
| Sample | 화면 (왼쪽 리스트) | LID-SPT-022 |
| Product | 화면 3-1 | LID-RUN-023 |
| Total | 화면 (왼쪽 리스트) | LID-SPT-023 |
| STAT | 화면 (왼쪽 리스트) · 화면 3-1 | LID-RUN-024 |
| Progress | 화면 (왼쪽 리스트) · 화면 1 | LID-SPT-003 |
| Running | 화면 (왼쪽 리스트) | LID-TMG-038 |
| Completed | 화면 (왼쪽 리스트) | LID-TMG-039 |
| Failed | 화면 (왼쪽 리스트) | LID-DAS-018 |
| Start Date/Time | 화면 (왼쪽 리스트) · 케이스 Case 1 | LID-TMG-004 |
| End Date/Time | 화면 (왼쪽 리스트) · 케이스 Case 1 | LID-TMG-005 |
| Plate Details | 화면 상세 제목 | LID-SPT-027 |
| Plate Info | 화면 1 | LID-SPT-028 |
| ID | 화면 1-1 | LID-LOG-003 |
| Total Products | 화면 1-1 · 케이스 Case 1 | LID-TMG-010 |
| STAT Products | 화면 1-1 · 케이스 Case 1 | LID-SPT-034 |
| Negative | 화면 2-1 · 케이스 Case 2 | LID-SPT-035 |
| Positive | 화면 2-1 · 케이스 Case 2 | LID-SPT-036 |
| RP1 | 화면 2-2 · 화면 3 · 케이스 Case 2 · 케이스 Case 3 | LID-SPT-047 |
| RP2 | 화면 2-2 · 화면 3 · 케이스 Case 2 · 케이스 Case 3 | LID-SPT-048 |
| RP3 | 화면 2-2 · 케이스 Case 2 | LID-SPT-049 |
| PB | 화면 2-2 · 케이스 Case 2 | LID-SPT-050 |
| Well No. | 화면 3-1 | LID-SPT-016 |
| Sample ID | 화면 3-1 | LID-RUN-019 |
| Sample Type | 화면 3-1 | LID-STN-023 |
| Kit | 화면 3-1 | LID-SPT-046 |
| Swab | 화면 3 · 케이스 Case 2 · 케이스 Case 3 | LID-STN-456 |
| Saliva | 케이스 Case 2 | LID-STN-475 |
| Sputum | 케이스 Case 2 | LID-STN-477 |
| Allplex™ Respiratory Panel 1 | 화면 3 · 케이스 Case 2 · 케이스 Case 3 | LID-IVT-096 |
| Allplex™ Respiratory Panel 2 | 화면 3 · 케이스 Case 2 · 케이스 Case 3 | LID-IVT-097 |
| Allplex™ Respiratory Panel 3 | 케이스 Case 2 | LID-IVT-098 |
| Negative control | 화면 3 · 케이스 Case 2 · 케이스 Case 3 | LID-SPT-044 |
| Positive control | 화면 3 · 케이스 Case 2 · 케이스 Case 3 | LID-SPT-045 |
| Please select a sample from the Plate. | 디스크립션 3 · 케이스 Case 2 | LID-SPT-030 |
| Details | 화면 (왼쪽 리스트) · 화면 3-1 · 케이스 Case 2 · 케이스 Case 3 | LID-STN-012 |
| Selected Plate Info | 화면 3 | LID-SPT-029 |
| Module | 케이스 Case 1 | LID-EVT-012 |
| PCR Setup | 케이스 Case 1 | LID-SPT-026 |
| Plate Sealing | 케이스 Case 1 | LID-SPT-032 |
| Universal PCR | 케이스 Case 1 | LID-EVT-053 |
| Unit | 케이스 Case 1 | LID-EVT-013 |
| CFX96 | 케이스 Case 1 | LID-EVT-060 |
| Unselected | 케이스 Case 2 | LID-MAS-182 |
| Selected | 케이스 Case 2 | LID-MAS-183 |
| Disabled | 케이스 Case 2 | LID-INS-004 |
