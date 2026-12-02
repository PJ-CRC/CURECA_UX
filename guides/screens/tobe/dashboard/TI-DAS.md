---
cid: TI-DAS
pair_cid: LI-DAS
tl_relation: 기능 추가   # 동일 | 권한 차이 | 기능 추가 | 단독
title: Dashboard
path: Dashboard
type: Page          # Page | Popup | Tab
version: 2.1.14
date: 2026.10.30
author: 서보경
client_mode: []
user_type: [Service, Admin, User]
policies: [POL-COM-005, POL-SMP-009 · DS-0033, POL-TST-002, POL-SMP-001, POL-EQP-001, POL-EQP-002, POL-EVT-001 · DS-0032, POL-INV-003, POL-INV-005]
basis: 2026-12-01 16:32 · history d512a6016
basis_versions:
  rules: CURECA 작업규칙 @2026-12-01 15:35
  policy: 정책서 @2026-11-30 19:08
  glossary: 기준데이터 @2026-11-30 19:08
  screens: 화면 정의서 @2026-11-26 03:39
  common_ux: Common UX (common-ux/comm-index.md) @2026-12-01 16:32
source: tobe
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4385-156
---
# TI-DAS Dashboard

- T/L 차이: L-IOS(LI-DAS)에는 4-1 구동 컨트롤러([Initialize] · [Stop])와 5-2 [Door Control] 버튼이 더 있어 Event 표기 영역이 L에서는 5-3. Inventory Status · Waste Bin/Bottle Status · Today's Orders · Test Status는 같음. LNB · GNB 시스템 표시가 다름
- 호출하는 화면: [TI-TMG-02] Test Status (3-1 [More] → 이동), [TI-INS-01-T] Instrument Overview Tab (5-1 [More] → 이동), [TI-IVT-01-T] Inventory Summary Tab (6-1 · 7-1 [More] → 이동)
- 호출되는 곳: LNB > Dashboard, Dashboard(All)의 [Enter] (POL-COM-005)
- 반영 대기 항목: `pending/open.md`에서 이 CID로 찾음
- 화면 변경 이력: `screen-history.md`의 이 CID 줄

## 디스크립션

**0  Dashboard 화면**
- 정의
  - <span style="color:red">CURECA</span> 시스템에 관련된 Test Order, Instrument, Storage, <span style="color:red">Waste Bin/Bottle</span> 현황 등 전반적인 정보 제공
- 동작
  - LNB의 Dashboard 메뉴를 통해 진입
  - <span style="color:red">GNB에서 고른 CURECA 기준으로 데이터 노출</span>
- User Type : Service, Admin, User
- 정책 참고 : POL-COM-005

**1  Today’s Orders**
- 노출 항목
  - Orders : <span style="color:red">LIS를 통해 접수된 검체 수의 총합</span>
  - Pending : 잔여 검체 수량 (Ordered + Not Tested)
  - In Progress : 검사가 진행 중인 검체 수량 (Ready + Running)
  - Completed : <span style="color:red">검사가 끝난 검체 수량 (Completed + Failed)</span>
  - <span style="color:red">집계된 검체가 없으면 0 노출</span>
- 카운팅 기준 : <span style="color:red">마지막 Test Cut-off Time부터 지금까지 접수된 검사</span>
- 리셋 기준 : <span style="color:red">Test Cut-off Time이 되면 Today’s Orders를 새로 셈 (기본값 06:00, Policy Setting > General Setting에서 설정)</span>
- 정책 참고 : <span style="color:red">POL-SMP-009, POL-TST-002, POL-SMP-001</span>

**3  Test Status**
- Test Status 메뉴의 전체 검사 요약 정보 부분과 동일함
- 해당 메뉴 디스크립션 전체 검사 현황 요약 정보 영역 내역 참고 : TI-TMG-02 (2)
- 화면 참고 : TI-TMG-02

**3-1  [More] 버튼**
- 동작
  - 클릭 시 <span style="color:red">[TI-TMG-02] </span>Test Status 페이지 이동
- 공통 UX 참고 : COMM-5-c

**4  <span style="color:red">장비 통합 상태</span>**
- 정의
  - <span style="color:red">CURECA 전체의 장비 통합 상태 노출</span>
  - <span style="color:red">장비 통합 상태는 장비 모듈 상태들을 모아 정해짐</span>
- 노출 항목
  - <span style="color:red">Not Initialized, Initializing, Ready, Running, Partial Running, Stopping, Paused, Error</span>
- 공통 UX 참고 : COMM-5-j
- 정책 참고 : <span style="color:red">POL-EQP-001, POL-EQP-002</span>

**5  Instrument Status**
- 장비 상태 현황을 파악할 수 있는 영역이며 Instrument 메뉴의 Overview Tab과 유사한 형태로 <span style="color:red">장비의 상태값을 확인할 수 있음</span>
- 노출 항목
  - <span style="color:red">Module : Module Type별 열로 구분하여 노출</span>
  - <span style="color:red">Status : 장비 모듈 상태(Running · Paused · Error · Ready)별 Module 수</span>
  - <span style="color:red">Door Status : 도어 열림 상태가 Open인 Module 수 (Instrument Overview와 달리 Closed인 Door의 개수는 표시하지 않음)</span>
  - <span style="color:red">Event : Status가 Open인 Event의 Level별(Error · Warning) 개수</span>
- 정책 참고 : <span style="color:red">POL-EQP-001, POL-EVT-001</span>

**5-1  [More] 버튼**
- 동작
  - 클릭 시 <span style="color:red">[TI-INS-01-T] </span>Instrument의 Overview Tab으로 페이지 이동
- 공통 UX 참고 : COMM-5-c

**5-2  Event 표기 영역**
- Module에서 발생한 장비 Event가 존재할 경우 표시됨
- 아이콘 표시
  - Event Level에 따라 차등 표현 (Error / Warning)
  - <span style="color:red">Error · Warning이 함께 있으면 Error로 표현</span>
- Event Icon
  - 노출 방식 : 아이콘 클릭 시 Tooltip 형식으로 내용이 노출되며, [X] 클릭 시 닫히는 방식
  - 노출 조건 : Event 상태가 Open인 항목이 존재할 경우
  - 표시 기준 : <span style="color:red">Open 상태 Event 중 Error Level의 최신 1건을 우선 표시, Error가 없으면 Warning의 최신 1건 표시</span>
  - 표기 형식
    - [{Module Name}]
    - {Event Code}, {Event Description}
- 공통 UX 참고 : COMM-5-v
- 정책 참고 : POL-EVT-001

**6  Inventory <span style="color:red">Status</span> 영역**
- 구동 시 필요한 소모품 및 시약 정보를 요약해서 보여주는 영역으로 Insufficient 및 Low 상태값의 리스트만 노출됨
- 노출 정책
  - <span style="color:red">Sample Storage의 Inbound Trolley가 Docked 상태이거나, [Run Start] 뒤 진행 중인 Batch가 끝나지 않았으면 부족량 노출</span>
  - <span style="color:red">장비 통합 상태가 Partial Running · Error가 되어도 Batch가 끝나기 전이면 부족량 계속 노출</span>
  - <span style="color:red">Inbound Trolley가 Docked 상태가 아니고 진행 중인 Batch도 없을 경우</span>
    - ‘Shown only if system running or Inbound Trolley docked’
  - <span style="color:red">위 조건에 해당하나 부족한 소모품이나 시약이 없을 경우</span>
    - ‘No actions required’ 표기
- 정렬 기준
  - <span style="color:red">Insufficient → Low 순, 같은 상태에서는 부족 수량이 많은 순, 같으면 Name 오름차순 (Inventory Summary Tab과 같음)</span>
- 케이스 참고 : TI-DAS/Case > Case 1
- 정책 참고 : <span style="color:red">POL-INV-003</span>

**6-1  [More] 버튼**
- 동작
  - 클릭 시 <span style="color:red">[TI-IVT-01-T] </span>Inventory 메뉴의 Summary Tab으로 이동
- 공통 UX 참고 : COMM-5-c

**7  Waste Bin/Bottle Status**
- <span style="color:red">Waste Bin/Bottle</span>의 정보를 요약해서 보여주는 영역으로 Full 및 Almost Full 상태값의 리스트만 노출됨
- 노출 기준 : 항시 노출
  - 노출되는 아이템이 없을 경우, ‘No actions required’ 표기
- 정렬 기준
  - <span style="color:red">Full → Almost Full 순, 같은 상태에서는 Fill Level이 높은 순, 같으면 Name 오름차순 (Inventory Summary Tab과 같음)</span>
- 케이스 참고 : TI-DAS/Case > Case 1
- 정책 참고 : <span style="color:red">POL-INV-005</span>

**7-1  [More] 버튼**
- 동작
  - 클릭 시 <span style="color:red">[TI-IVT-01-T] </span>Inventory 메뉴의 Summary Tab으로 이동 및 Waste Bin/Bottle 섹션으로 포커싱되어 이동됨
- 공통 UX 참고 : COMM-5-c

## 케이스

### Case 1. Inventory Status 영역 및 Waste Bin/Bottle Status 영역 노출 케이스

- 디스크립션 번호 : 6, 7
- 근거 (기존 원본 / 디스크립션 조건 / 요청자) : 기존 원본
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -

#### 1-1. 표시할 항목이 있을 때

#### 1-2. 표시할 항목이 없을 때

## Alert · Confirm · Toast

| 디스크립션 번호 | 종류 (Alert / Confirm / Toast) | 코드 | 언제 | 버튼 동작 |
| --- | --- | --- | --- | --- |

- 없음

## 화면 예시 글자

| 디스크립션 번호 | 요소 | 예시 값 | 기준 |
| --- | --- | --- | --- |
| 1 | Today’s Orders | Orders 16,560 / Pending 16,560 / In Progress 16,560 / Completed 16,560 | 기존 원본 (Dashboard_asis TI-DAS 3543:7552 · 7560 · 7576 · 7568) |
| 3 | Test Status 요약 | Total Batches : 3 / Remaining Time 07 : 04 (57%) / Elapsed Time 7 hr 51 min / Estimated Total Time 14 hr 55 min / Progress (Processed / Total) 2,011 / 3,721 (STAT 96) / Completed 1,532 / Failed 42 / Not Tested 437 / Sample Preparation 100% · Nucleic Acid Extraction 95% · PCR Setup 70% · Plate Sealing 58% · PCR 41% (단계마다 Running · Completed · Failed 수) | Test Status To-Be TI-TMG-02 요약 (TotalBatchCard 4478:26078), C38 |
| 4 | 장비 통합 상태 | Running | `status-values.csv` 장비 통합 상태, 기존 원본 (3543:7594) |
| 5 | Module 열 | Sample Storage / Consumable Storage / Sample Pre-treatment / High-throughput Extraction / Flexible Extraction / PCR Setup / Plate Sealing / Universal PCR | `glossary/modules.csv`, 기존 원본 |
| 5 | Status · Door Status · Event 값 | 기존 원본 8열 그대로 | 기존 원본 (3543:7330 ~ 7491, 3543:7514) |
| 5-2 | Event Tooltip | [Flexible Extraction (3)] / E0001, Plate Gripper Failure. | TI-DAS-R08 (C4), Module 이름 (C5), 아이콘 열과 맞춤 (C37) |
| 6 | 요약 정보 | Insufficient 3 / Low 3 | `status-values.csv` 재고 상태 (C2) |
| 6 | 부족 리스트 5행 | MB DWP · High-throughput Extraction (1) / MB Storage · 380 rxns (4 DWPs) / 5X GI-B(I) MOM, EM2, RNase-free Water, GI-B(I) PC · Plate Sealing (1) / Cold Storage · 270 rxns (3 sets) / Empty Standard Tube · Consumable Storage (1) / Trolley · 80 ea (2 racks) / 300 μL Tip · Consumable Storage (1) / Trolley · 75 ea (1 rack) / BB Tub, WB1 Tub, WB2 Tub, WB3 Tub, EB Tub · Flexible Extraction (1) / Buffer Cartridge Storage · 60 rxns (1 set) | 기존 원본 5행 (3543:7114 ~ 7178), `consumables.csv` · `pcr-reagents.csv` (C3 · C5 · C13 · C19) |
| 7 | 요약 정보 | Full 3 / Almost Full 3 | 기존 원본, `status-values.csv` 폐기함/폐액통 상태 |
| 7 | Waste Bin/Bottle 리스트 5행 | DWP Waste Bin · Full · High-throughput Extraction (1) / Liquid Waste Bottle · Full · Flexible Extraction (1) / Waste Bin · Full · PCR Setup (1) / Waste Bin · 88% · PCR Setup (2) / Waste Bin · 75% · Flexible Extraction (2) | 기존 원본 5행 (3543:7214), `module-units.csv` (C5 · C12) |
| Case 1-1 | Inventory Status · Waste Bin/Bottle Status | Insufficient 1 / Low - / MB DWP · High-throughput Extraction (1) / MB Storage · 380 rxns (4 DWPs), Full 2 / Almost Full - / High-throughput Extraction (1) · DWP Waste Bin · Full / PCR Setup (1) · Waste Bin · Full | 기존 원본 케이스 (SB_Dashboard Info 3543:8244), C5 · C12 |
| Case 1-2 | Inventory Status · Waste Bin/Bottle Status | Insufficient - / Low - / Shown only if system running or Inbound Trolley docked, Full - / Almost Full - / No actions required | 기존 원본 케이스 (3543:8244) |

## 화면 표기 글자

| 화면 표기 글자 (영어) | 출처 | Language ID |
| --- | --- | --- |
| Today’s Orders | 화면 1 | LID-DAS-001 |
| Orders | 화면 1 | LID-DAS-002 |
| Pending | 화면 1 | LID-DAS-014 |
| In Progress | 화면 1 | LID-DAS-015 |
| Completed | 화면 1 · 화면 3 (Test Status 요약) | LID-DAS-016 |
| Test Status | 화면 3 | LID-TMG-022 |
| Total Batches | 화면 3 (Test Status 요약, TI-TMG-02와 같음) | LID-TMG-023 |
| Remaining Time | 화면 3 (Test Status 요약, TI-TMG-02와 같음) | LID-TMG-024 |
| Elapsed Time | 화면 3 (Test Status 요약, TI-TMG-02와 같음) | |
| Estimated Total Time | 화면 3 (Test Status 요약, TI-TMG-02와 같음) | |
| Progress (Processed / Total) | 화면 3 (Test Status 요약, TI-TMG-02와 같음) | |
| STAT | 화면 3 (Test Status 요약, TI-TMG-02와 같음) | LID-RUN-024 |
| Failed | 화면 3 (Test Status 요약, TI-TMG-02와 같음) | LID-DAS-018 |
| Not Tested | 화면 3 (Test Status 요약, TI-TMG-02와 같음) | LID-DAS-019 |
| Sample Preparation | 화면 3 (Test Status 요약, TI-TMG-02와 같음) | LID-SPT-024 |
| Nucleic Acid Extraction | 화면 3 (Test Status 요약, TI-TMG-02와 같음) | LID-SPT-025 |
| PCR Setup | 화면 3 (Test Status 요약, TI-TMG-02와 같음) | LID-SPT-026 |
| Plate Sealing | 화면 3 (Test Status 요약, TI-TMG-02와 같음) | LID-SPT-032 |
| PCR | 화면 3 (Test Status 요약, TI-TMG-02와 같음) | LID-SPT-033 |
| hr · min | 화면 3 (Test Status 요약, TI-TMG-02와 같음) | |
| More | 화면 3-1 · 5-1 · 6-1 · 7-1 · 케이스 Case 1-1 · 1-2 | LID-SPT-015 |
| Running | 화면 4 · 화면 3 (Test Status 요약) | LID-DAS-023 |
| Instrument Status | 화면 5 | LID-DAS-008 |
| Sample Storage · Consumable Storage · Sample Pre-treatment · High-throughput Extraction · Flexible Extraction · PCR Setup · Plate Sealing · Universal PCR | 화면 5 · 5-2 · 6 · 7 · 케이스 (Module 이름) | LID-EVT-048 · LID-EVT-049 · LID-EVT-050 · LID-EVT-051 · LID-EVT-052 · LID-SPT-026 · LID-SPT-032 · LID-EVT-053 |
| Status | 화면 5 | LID-INS-016 |
| Door Status | 화면 5 | LID-RUN-009 |
| Event | 화면 5 | LID-INS-018 |
| Open | 화면 5 | LID-EVT-042 |
| Inventory Status | 화면 6 · 케이스 Case 1-1 · 1-2 | LID-DAS-027 |
| Insufficient | 화면 6 · 케이스 Case 1-1 · 1-2 | |
| Low | 화면 6 · 케이스 Case 1-1 · 1-2 | LID-DAS-029 |
| Required Qty | 화면 6 · 케이스 Case 1-1 | LID-RUN-031 |
| MB DWP · 5X GI-B(I) MOM · EM2 · RNase-free Water · GI-B(I) PC · Empty Standard Tube · 300 μL Tip · BB Tub · WB1 Tub · WB2 Tub · WB3 Tub · EB Tub | 화면 6 · 케이스 Case 1-1 (품목 이름) | LID-IVT-054 · LID-IVT-119 · LID-IVT-112 · LID-IVT-108 · (GI-B(I) PC는 5단계) · LID-IVT-071 · LID-IVT-056 · LID-IVT-059 · LID-IVT-060 · LID-IVT-061 · LID-IVT-062 · LID-IVT-063 |
| MB Storage · Cold Storage · Trolley · Buffer Cartridge Storage · DWP Waste Bin · Liquid Waste Bottle · Waste Bin | 화면 6 · 7 · 케이스 Case 1-1 (Unit 이름) | LID-IVT-064 · LID-IVT-120 · LID-EVT-056 · LID-EVT-063 · LID-IVT-122 · LID-IVT-067 · LID-IVT-066 |
| {n} rxns ({m} DWPs) · {n} rxns ({m} sets) · {n} ea ({m} racks) · {n} ea ({m} rack) · {n} rxns ({m} set) | 화면 6 · 케이스 Case 1-1 (n · m = 수량) | |
| Waste Bin/Bottle Status | 화면 7 · 케이스 Case 1-1 · 1-2 | LID-IVT-010 |
| Full | 화면 7 · 케이스 Case 1-1 · 1-2 | LID-DAS-030 |
| Almost Full | 화면 7 · 케이스 Case 1-1 · 1-2 | LID-DAS-031 |
| Shown only if system running or Inbound Trolley docked | 디스크립션 6 · 케이스 Case 1-2 | LID-DAS-009 |
| No actions required | 디스크립션 6 · 7 · 케이스 Case 1-2 | LID-IVT-009 |
