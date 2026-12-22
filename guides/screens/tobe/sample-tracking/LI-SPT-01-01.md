---
cid: LI-SPT-01-01
pair_cid: TI-SPT-01-01
tl_relation: 동일
title: Sample Details
path: Sample Tracking > Samples > Sample Details
type: Popup
version: 2.1.11
date: 2026.10.08
author: 정다예
client_mode: [Main Mode, Console Mode, MS Mode]
user_type: [Service, Admin, User]
policies: [POL-SMP-001, POL-SMP-002, POL-SMP-008, POL-LOD-003]
basis: 2026-12-08 18:28 · history 04c15ba52
basis_versions:
  rules: CURECA 작업규칙 @2026-12-07 13:28
  policy: CURECA 정책서 @2026-12-08 16:45
  glossary: 기준데이터 @2026-12-08 13:07
  screens: 화면 정의서 @2026-12-08 18:25
  common_ux: Common UX (common-ux/comm-index.md) @2026-12-07 16:09
source: tobe
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5505-5721
---
# LI-SPT-01-01 Sample Details

- T/L 차이: 디스크립션은 같음. 화면 글자는 GNB · LNB와 General의 End Date/Time 예시 값(L `2024-07-01 10:30:00`, T `-`)만 다름
- 호출하는 화면: [LI-SPT-01-02] · [LI-SPT-01-03] Protocol Info (8-1 [More]), [LI-SPT-02-01] 96-DWP Details (5-1 [More]), [LI-SPT-03-01] PCR Plate Details (6-1 [More])
- 호출되는 곳: [LI-SPT-01] Samples 리스트 행 클릭 (2)
- 반영 대기 항목: `pending/open.md`에서 이 CID로 찾음
- 화면 변경 이력: `screen-history.md`의 이 CID 줄

## 디스크립션

**0  <span style="color:red">Sample Details</span> 화면**
- 정의
  - 검사 중 또는 검사 완료된 <span style="color:red">Sample</span>의 상세 정보를 볼 수 있는 화면
  - 기본 정보 및 단계별 정보 노출
- 동작
  - 리스트 영역 선택 시, 기존 리스트 영역이 좌측으로 축소되며 우측에서 상세 페이지가 밀고 나오며 노출
- User Type : Service, Admin, User
- L-IOS Client Mode : Main Mode, Console Mode, MS Mode

**1  <span style="color:red">Details</span> 타이틀 영역**
- 정의
  - <span style="color:red">Sample</span>의 기본 속성 정보 영역
- <span style="color:red">노출</span> 항목
  - Sample ID
  - Product : RP1, RP2, RP3, PB, GI-V, GI-B1, GI-B2, GI-P, <span style="color:red">Allplex HPV28</span>, STI-12
  - Status : 공통 UX 참고(COMM-4-a)
- 정책 참고 : POL-SMP-001

**2  검사 단계 정보 영역**
- 정의
  - 검사 프로세스 단계별 <span style="color:red">Module · Unit</span> 및 검사 시간 정보 영역
  - 모든 단계의 Module 및 Unit 정보는 Run Start 시점부터 노출
  - Start 및 End Date/Time의 경우 해당 단계 진/출입 시 노출
- <span style="color:red">노출</span> 항목
  - Process : Sample Preparation, Nucleic Acid Extraction, PCR Setup, Plate Sealing, PCR
  - Module : <span style="color:red">검사 단계별로 검사한 Module 이름 (번호)</span>(단, Sample Preparation 단계의 경우 Module/Unit 정보 미노출)
  - Unit : <span style="color:red">상위 Module 안의 Unit 이름 (번호)</span>
  - Start Date/Time : <span style="color:red">그 단계의 Module이 Plate를 넘겨받아 그 Plate의 Barcode를 읽은 시점</span>
  - End Date/Time : <span style="color:red">그 단계 작업이 끝나 Plate가 Module에서 나온 시점</span>
- 정책 참고 : POL-SMP-002

**3  General 영역**
- 정의
  - <span style="color:red">Sample</span>의 기본 속성 정보 영역
  - 사용자가 선택한 리스트 내 <span style="color:red">노출</span>되는 정보와 동일한 정보
- <span style="color:red">노출</span> 항목
  - Sample Type
  - Order Date
  - Start Date/Time : <span style="color:red">Prep 시스템(Sample Pre-treatment)이 Sample Barcode를 읽은 시점</span>
  - End Date/Time : L-IOS가 <span style="color:red">D.A PC</span>(결과처리 시스템)로부터 검사 결과를 받은 시점
  - Canceled Date : 데이터 존재 시 노출/부재시 '-' 노출
  - Canceled : 데이터 존재 시 노출/부재시 '-' 노출
  - <span style="color:red">~~Status : 정의된 검체 상태 중 해당 되는 상태 노출~~</span>
  - STAT : 데이터 존재 시 노출/부재시 '-' 노출
- 정책 참고 : POL-SMP-002, POL-SMP-008
- 케이스 참고 : LI-SPT-01-01/Case > Case 1

**4  Sample Location 영역**
- 정의
  - <span style="color:red">Sample Storage Module</span>에서의 <span style="color:red">Sample</span> 위치 노출 영역
  - <span style="color:red">Sample</span> 회수 전 : <span style="color:red">Inbound Trolley</span> 내 <span style="color:red">Sample</span> 위치 값
  - <span style="color:red">Sample</span> 회수 후 : Outbound Trolley 내 <span style="color:red">Sample</span> 위치 값
- <span style="color:red">노출</span> 항목
  - Location Type(<span style="color:red">Sample</span> 투입구 유형) : Trolley, STAT
  - <span style="color:red">Return Status</span>
    - N [<span style="color:red">Sample</span> 회수 전 : <span style="color:red">Inbound Trolley</span> 정보]
    - Y [<span style="color:red">Sample</span> 회수 후 : Outbound Trolley 정보]
  - <span style="color:red">Trolley Name</span> : 시스템에 등록된 Trolley ID 정보 (8자리)
  - Tray Position : <span style="color:red">Tray</span> 층수(F 단위 표기) / 위치
  - STAT Slot No. : STAT 슬롯 내 Socket 순번
  - Socket ID <span style="color:red">: 육안으로 확인 가능한 Socket ID 정보</span>
  - Socket Position <span style="color:red">: Socket 내 Sample 위치 정보</span>
- 정책 참고 : POL-LOD-003
- 케이스 참고 : LI-SPT-01-01/Case > Case 2

**5  96-DWP Plate 정보 영역**
- 정의
  - 검사 단계별 사용 Plate 상세 정보 영역
  - 선택된 검사 단계에서의 Plate 상세 정보 노출
- <span style="color:red">노출</span> 항목
  - ID : Plate 고유 ID (<span style="color:red">Barcode</span> 정보)
  - <span style="color:red">Well No.</span> : Plate 내 <span style="color:red">Sample</span> 위치 (행/열 좌표 정보)

**5-1  [More] 버튼**
- 정의
  - 96-DWP Plate 상세 정보 이동 버튼
- 동작
  - 클릭 시 <span style="color:red">[96-DWP]</span> 메뉴 내 해당 <span style="color:red">Sample이</span> 포함된 Plate 상세 정보 페이지로 즉시 이동
  - 이동 시 해당 Sample이 Plate 내에서 해당 <span style="color:red">Sample</span>만 활성화 된 상태로 노출

**6  PCR Plate 정보 영역**
- 정의
  - 검사 단계별 사용 Plate 상세 정보 영역
  - 선택된 검사 단계에서의 Plate 상세 정보 노출
- <span style="color:red">노출</span> 항목
  - ID : Plate 고유 ID (<span style="color:red">Barcode</span> 정보)
  - <span style="color:red">Well No.</span> : Plate 내 <span style="color:red">Sample</span> 위치 (행/열 좌표 정보)

**6-1  [More] 버튼**
- 정의
  - PCR Plate 상세 정보 이동 버튼
- 동작
  - 클릭 시 [PCR Plate] 메뉴 내 해당 <span style="color:red">Sample이</span> 포함된 Plate 상세 정보 페이지로 즉시 이동
  - 이동 시 해당 Sample이 Plate 내에서 해당 <span style="color:red">Sample</span>만 활성화 된 상태로 노출

**7  Reagents 정보 영역**
- 정의
  - 검사 단계별 사용(투입)된 <span style="color:red">Reagent</span> 정보 오름차순 노출
- 노출
  - 검사 단계의 <span style="color:red">Reagent</span> 데이터가 존재할 경우에만 영역 노출, 데이터 부재 시 영역 전체를 미노출 처리
- 정렬
  - 공통 UX 참고 : COMM-4-a
- <span style="color:red">노출</span> 항목
  - Kit : <span style="color:red">Reagent</span> 제품명 (구성품 단위 노출 X)
  - Barcode : <span style="color:red">Barcode</span> 체계 참고
  - 단, 하위 <span style="color:red">Reagent</span>는 대표 <span style="color:red">Barcode</span> 표기
    - M96 Kit : LB DWP <span style="color:red">Barcode</span>
    - UC Kit : TUB 대표 <span style="color:red">Barcode</span> (EB TUB 오른편에 부착된 <span style="color:red">Barcode</span>)
- 공통 UX 참고 : COMM-4-b

**8  Protocol 정보 영역**
- 정의
  - <span style="color:red">Sample Preparation 및 Nucleic Acid Extraction</span> 단계에서 적용된 <span style="color:red">Protocol</span> 정보
  - Protocol Setting 메뉴에서 생성 관리
- <span style="color:red">노출</span> 항목
  - Pre-Treatment Protocol : <span style="color:red">Sample Preparation</span> 단계에서 적용된 <span style="color:red">Protocol</span> 명 노출
  - Extraction Protocol : <span style="color:red">Nucleic Acid Extraction</span> 단계에서 적용된 <span style="color:red">Protocol</span> 명 노출

**8-1  [More] 버튼**
- 정의
  - Protocol 상세 정보 노출 버튼
- 동작
  - 클릭 시, <span style="color:red">Protocol Info Popup 노출</span>
    - <span style="color:red">첫 탭 Pre-Treatment Protocol이 선택된 상태로 노출 : LI-SPT-01-02</span>
    - <span style="color:red">Extraction Protocol 탭 선택 시 : LI-SPT-01-03</span>

**9  [X] 버튼**
- 클릭 시, 상세 정보가 닫히고, 리스트 영역이 우측으로 확장되어 노출

## 케이스

### Case 1. <span style="color:red">Sample</span> 상태별 데이터 노출 항목

- 디스크립션 번호 : 2 · 3 · 5 · 6 · 7
- 근거 (기존 원본 / 디스크립션 조건 / 요청자 / 기준 화면) : 기존 원본
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -

#### 1-1. 검사 진행 중 오더 취소된 <span style="color:red">Sample</span>

- 검사 진행 중 취소가 된 건으로 검사 진행 결과는 동일하게 노출
- 취소 일자 및 취소 상태 노출

#### 1-2. 검사 대기 중 <span style="color:red">Sample</span> (Trolley에서 검사 대기 중인 <span style="color:red">Sample</span>) 및 Not Tested 상태 <span style="color:red">Sample</span>

- 검사가 진행되지 않았으나 검사 예정 <span style="color:red">Module · Unit</span> 스케줄은 노출 가능함으로 Module, Unit 정보만 노출
- Plate 정보와 Reagent 정보는 검사 과정에서 생성되는 정보로 - 노출, More 버튼 Disabled 상태로 노출

### Case 2. <span style="color:red">Sample</span> 투입 유형별 <span style="color:red">노출</span> 데이터 노출 예시

- 디스크립션 번호 : 4
- 근거 (기존 원본 / 디스크립션 조건 / 요청자 / 기준 화면) : 기존 원본
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -

#### 2-1. Trolley로 <span style="color:red">Sample</span>을 투입한 경우

- STAT Slot No. 정보가 없음으로 하이픈(-)으로 노출
- Tray Floor / Position : <span style="color:red">Tray</span>의 층 수와 위치 값 노출

#### 2-2. STAT으로 <span style="color:red">Sample</span>을 투입한 경우

- Trolley 및 Tray 정보가 없음으로 하이픈(-)으로 노출
- STAT Slot No. : STAT내 순번 노출

## Alert · Confirm · Toast

| 디스크립션 번호 | 종류 (Alert / Confirm / Toast) | 코드 | 언제 | 버튼 동작 |
| --- | --- | --- | --- | --- |
| (없음) | | | | |

## 화면 예시 글자

| 디스크립션 번호 | 요소 | 예시 값 | 기준 |
| --- | --- | --- | --- |
| 0 | 왼쪽 Samples 리스트 (축소) · 검색 영역 | 기존 원본 그대로 (검색 영역 All · Order Date 2026-03-05 ~ 2026-03-11, Items 638, 리스트 10행 AA0005001 ~ AA0005007, AA0005005 행 선택) | asis LI-SPT-01-01 `3543:168191` |
| 1 | 타이틀 | AA0005005 · PB · Running | 기존 원본 (같은 곳). Running은 `status-values.csv` Sample 상태 |
| 2 | 검사 단계 5행 | 1 Sample Preparation - - 2026-03-05 10:40:30 2026-03-05 11:00:00 / 2 Nucleic Acid Extraction High-throughput Extraction M9600 2026-03-05 11:10:30 - / 3 PCR Setup PCR Setup STARlet - - / 4 Plate Sealing Plate Sealing Sealer (1) - - / 5 PCR Universal PCR CFX96 (2) - - | 기존 원본 5행 그대로. 검사 단계 · Module · Unit 이름은 `test-stages.csv` · `modules.csv` · `module-units.csv` UI 표기와 같음 |
| 3 | General | Sputum / 2024-07-01 / 2024-07-01 09:00:00 / 2024-07-01 10:30:00 / - / - / - | 기존 원본, Start · End Date/Time 형식은 POL-SMP-002 (`YYYY-MM-DD hh:mm:ss`) |
| 4 | Sample Location | Trolley / N / 8462-1981 / 3F / C02 / - / SK462135 / B05 | 기존 원본 |
| 5 · 6 | 96-DWP Plate · PCR Plate | SDP0096B14253616467 · C01 / SDP0096B14253616467 · A02 | 기존 원본, Well No.는 영문 O → 숫자 0 |
| 7 | Reagent Info 3행 | PBS Standard Tube PR0925I01LB12354 / STARMag Universal Cartridge Kit 260520280609EX294628G01EB144S / Allplex™ GI-Bacteria(I) Assay 260520280809GI04XMOM | 기존 원본 3행 그대로 |

## 화면 표기 글자

| 화면 표기 글자 (영어) | 출처 | Language ID |
| --- | --- | --- |
| Samples | 화면 제목 | LID-SPT-001 |
| Sample ID | 화면 0 | LID-RUN-019 |
| Product | 화면 0 | LID-RUN-023 |
| Sample Type | 화면 0 · 화면 3 | LID-STN-023 |
| All | 화면 0 | LID-EVT-003 |
| Date | 화면 0 | LID-TMG-002 |
| Order Date | 화면 0 · 화면 3 | LID-RUN-020 |
| Status | 화면 0 | LID-SPT-002 |
| STAT Only | 화면 0 | LID-RUN-022 |
| Reset | 화면 0 | LID-EVT-022 |
| Search | 화면 0 | LID-STN-016 |
| Items | 화면 0 | LID-STN-006 |
| Export | 화면 0 | LID-EVT-023 |
| Progress | 화면 0 | LID-SPT-003 |
| Start Date/Time | 화면 0 · 화면 2 · 화면 3 | LID-TMG-004 |
| End Date/Time | 화면 0 · 화면 2 · 화면 3 | LID-TMG-005 |
| STAT | 화면 0 · 화면 3 · 디스크립션 4 | LID-RUN-024 |
| Details | 화면 0 | LID-STN-012 |
| Ready | 화면 0 | LID-TMG-037 |
| Not Tested | 화면 0 | LID-DAS-019 |
| Running | 화면 0 · 화면 1 | LID-TMG-038 |
| Completed | 화면 0 | LID-TMG-039 |
| Failed | 화면 0 | LID-DAS-018 |
| Process | 화면 2 | LID-STN-026 |
| Module | 화면 2 | LID-EVT-012 |
| Unit | 화면 2 | LID-EVT-013 |
| Sample Preparation | 화면 2 | LID-SPT-024 |
| Nucleic Acid Extraction | 화면 2 | LID-SPT-025 |
| PCR Setup | 화면 2 | LID-SPT-026 |
| Plate Sealing | 화면 2 | LID-SPT-032 |
| PCR | 화면 2 | LID-SPT-033 |
| High-throughput Extraction | 화면 2 | LID-EVT-051 |
| M9600 | 화면 2 | LID-EVT-058 |
| STARlet | 화면 2 | LID-EVT-059 |
| Sealer | 화면 2 | LID-INS-058 |
| Universal PCR | 화면 2 | LID-EVT-053 |
| CFX96 | 화면 2 | LID-EVT-060 |
| General | 화면 3 | LID-STN-197 |
| Canceled Date | 화면 3 | LID-TMG-003 |
| Canceled | 화면 3 | LID-TMG-006 |
| Sample Location | 화면 4 | LID-SPT-007 |
| Location Type | 화면 4 | LID-SPT-039 |
| Trolley | 화면 4 · 디스크립션 4 | LID-EVT-056 |
| Return Status | 화면 4 | LID-SPT-008 |
| Trolley Name | 화면 4 | LID-SPT-009 |
| Tray Position | 화면 4 | LID-SPT-010 |
| STAT Slot No. | 화면 4 | LID-SPT-040 |
| Socket ID | 화면 4 | LID-SPT-041 |
| Socket Position | 화면 4 | LID-SPT-011 |
| 96-DWP Plate | 화면 5 | LID-SPT-013 |
| PCR Plate | 화면 6 | LID-SPT-031 |
| ID | 화면 5 · 화면 6 | LID-LOG-003 |
| Well No. | 화면 5 · 화면 6 | LID-SPT-016 |
| More | 화면 5-1 · 화면 6-1 · 화면 8-1 | LID-SPT-015 |
| Reagent Info | 화면 7 | LID-SPT-017 |
| Kit | 화면 7 | LID-SPT-046 |
| Barcode | 화면 7 | LID-SPT-018 |
| PBS Standard Tube | 화면 7 | LID-IVT-083 |
| STARMag Universal Cartridge Kit | 화면 7 | LID-IVT-102 |
| Allplex™ GI-Bacteria(I) Assay | 화면 7 | LID-IVT-091 |
| Protocol Info | 화면 8 | LID-SPT-042 |
| Pre-Treatment Protocol | 화면 8 | LID-STN-002 |
| Extraction Protocol | 화면 8 | LID-STN-003 |
| RP1 | 화면 0 · 디스크립션 1 | LID-SPT-047 |
| RP2 | 화면 0 · 디스크립션 1 | LID-SPT-048 |
| RP3 | 화면 0 · 디스크립션 1 | LID-SPT-049 |
| PB | 화면 0 · 화면 1 · 디스크립션 1 | LID-SPT-050 |
| GI-V | 디스크립션 1 | LID-SPT-051 |
| GI-B1 | 화면 0 · 디스크립션 1 | LID-SPT-052 |
| GI-B2 | 화면 0 · 디스크립션 1 | LID-SPT-053 |
| GI-P | 디스크립션 1 | LID-SPT-054 |
| Allplex HPV28 | 화면 0 · 디스크립션 1 | LID-SPT-055 |
| STI-12 | 화면 0 · 디스크립션 1 | LID-SPT-056 |
| Sputum | 화면 0 · 화면 3 | LID-STN-477 |
| Thinprep | 화면 0 | LID-STN-479 |
| Surepath | 화면 0 | LID-STN-478 |
| Swab | 화면 0 | LID-STN-456 |
| Saliva | 화면 0 | LID-STN-475 |
| eNAT stool | 화면 0 | LID-STN-459 |
