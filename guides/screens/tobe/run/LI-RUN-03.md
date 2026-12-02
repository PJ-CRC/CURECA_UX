---
cid: LI-RUN-03
pair_cid:
tl_relation: 단독   # 동일 | 권한 차이 | 기능 추가 | 단독
title: Check Reagents
path: LNB > Run
type: Page          # Page | Popup | Tab
version: 2.1.13
date: 2026.10.23
author: 정다예
client_mode: [Main Mode, Console Mode]
user_type: [Service, Admin, User]
policies: [POL-SMP-007, POL-INV-002, POL-INV-003, POL-INV-004, POL-INV-007]
basis: 2026-12-02 09:55 · history 6b5d1b196
basis_versions:
  rules: CURECA 작업규칙 @2026-12-02 09:44
  policy: CURECA 정책서 @2026-12-01 16:54
  glossary: 기준데이터 @2026-11-30 19:08
  screens: 화면 정의서 @2026-12-02 09:44
  common_ux: Common UX (common-ux/comm-index.md) @2026-12-02 09:09
source: tobe
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4321-29625
---
# LI-RUN-03 Check Reagents

- T/L 차이: L-IOS 단독 화면 (IA에 T 짝 없음). Run Preparation Step 3 (Check Test Protocol 단계가 있으면 Step 4)
- 호출하는 화면: [LI-RUN-02] (7 [Previous]), [LI-RUN-04] (8 [Next]), LI-IVT-04-T-P Item details (3-6), Confirm_001 (0 · 6 [Cancel]), Alert_001 (0)
- 호출되는 곳: [LI-RUN-02] 8 [Next], [LI-RUN-04] 6 [Previous]
- 반영 대기 항목: `pending/open.md`에서 이 CID로 찾음
- 화면 변경 이력: `screen-history.md`의 이 CID 줄

## 디스크립션

**0  Run Preparation 화면**
- 정의
  - [Step 3/4] Run 실행을 위한 Reagent 정보 확인 화면
  - 단, Check Test Protocol 단계가 노출될 경우 Step 4로 노출
- 동작
  - 페이지 이탈 시(LNB 메뉴 선택 등) Confirm 노출 : Confirm_001
  - <span style="color:red">Run Preparation 진행 중 Sample 정보를 읽지 못한 경우 (예: Trolley 도킹 해제, STAT Storage 장착 해제)</span> Alert 노출 : Alert_001
- User Type : Service, Admin, User
- L-IOS Client Mode : Main Mode, Console Mode
- 정책 참고 : POL-SMP-007

**1  Chip 영역(Status 필터)**
- Status
  - Insufficient, Low, <span style="color:red">Sufficient</span>
  - 상태값 옆 숫자는 좌측 영역의 Status별 건수 노출
  - Default : 모든 Chip이 미선택된 상태, 전체 데이터 항목 노출
  - 동작
    - Chip 선택 시 : Status 값에 해당하는 데이터만 필터링하여 노출
    - 선택 상태의 Chip 재선택 : 선택 해제, 필터링 해제되어 전체 데이터 노출
    - 다중 선택 : Chip은 여러 개 동시에 선택 가능하며 선택된 상태값에 해당되는 모든 데이터가 필터링되어 노출
  - 적용 범위 : 좌측 / 우측 영역 모두 선택된 Status 값에 해당하는 항목만 필터링하여 노출
- Reagents type
  - 공정별 Reagent를 모아볼 수 있는 기능 제공
  - #Sample Preparation, <span style="color:red">#Nucleic Acid Extraction</span>, #PCR
  - 동작
    - 좌측 카드의 카드명 하단에 노출되는 문구(Reagents type)를 기준으로 필터링
    - 사용자가 특정 Reagents type을 선택하면 해당 유형에 속하는 Reagent만 노출
    - <span style="color:red">Reagents type과 Status를 함께 선택 시 두 조건을 모두 만족하는 항목만 노출</span>
- 공통 UX 참고 : COMM-5-f
- 정책 참고 : POL-INV-003

**2  카드 리스트(좌측 영역)**
- 데이터 노출
  - Reagent 이름을 기준으로 Reagent 특성 및 Kit 기준으로 그룹화하여 카드 형태로 노출
- 동작
  - Default : 첫 번째 카드가 선택된 상태로 노출
  - 클릭 영역 : 카드 전체 단위로 클릭 가능
  - 클릭 시 우측 영역(3)에 해당 카드의 상세 정보 노출
- 정렬(항목 또는 카드 전체 해당)
  - 공통 UX 참고 : COMM-4-b
- 노출 조건(항목 또는 카드 전체 해당)
  - Remaining Qty가 1개 이상 존재하거나 Required Qty가 1개 이상 필요한 경우 노출
  - Remaining Qty 및 Required Qty가 모두 0일 경우 해당 항목(Reagent)은 숨김 처리
  - 카드 영역 내 모든 항목이 미노출 조건일 시 카드가 전체 미노출
- 공통 UX 참고 : COMM-5-e
- 정책 참고 : POL-SMP-007, POL-INV-003

**2-1  카드 제목 및 Reagents type**
- 카드 제목 표기 방식
  - Kit 이름 또는 Reagent를 사용하는 단계를 표현하는 이름을 노출
- Reagents type 표기 방식
  - 상단의 Reagents type 선택에 따라 필터링하여 보여지는 값을 노출하는 영역
  - 현재 기준, 아래 내역대로 적용(공정별 사용되는 Reagent 구분)
    - Sample Preparation : Pretreatment Reagents
    - <span style="color:red">Nucleic Acid Extraction</span> : STARMag M96 Kit, STARMag Universal Cartridge Kit
    - PCR : Allplex™ Respiratory Panel 1, Allplex™ Respiratory Panel 2, Allplex™ Respiratory Panel 3, Allplex™ GI-Virus Assay, Allplex™ GI-Bacteria(I) Assay, Allplex™ GI-Bacteria(II) Assay, Allplex™ GI-Parasite Assay, Allplex™ PneumoBacter Assay, Allplex™ HPV28 Detection, Anyplex™ II STI-12 Detection
- 정책 참고 : POL-INV-007

**2-2  카드 내 항목**
- 데이터 노출
  - Pretreatment Reagents은 Sample Preparation에 사용되는 Tube, Tub 노출
  - 각 항목은 실제 입고되는 Storage 단위별로 구분하여 리스트화
    - Kit 및 PCR에 구성된 개별 Reagent들은 입고되는 Storage 기준에 따라 분리하여 항목 노출

**2-3  Remaining Qty(좌측 영역)**
- 정의
  - 해당 Reagent가 적재된 모든 Storage의 개수를 합산하여 노출
- 산출 방식
  - 도킹된 Trolley + Storage 영역 + Instrument 내 Buffer 공간에 적재된 수량을 모두 포함
  - 단, Instrument 내 거치 공간에 있는 Reagent는 실시간으로 차감되지 않으며, 적재된 순간의 수량을 그대로 유지함
  - Reagent가 모두 소진되거나 다시 Storage로 반환되는 기준으로 재고가 업데이트 됨
- 표기 방식
  - <span style="color:red">"{반응 수} rxns (입고 단위 수량)"</span> 형식으로 제공
  - <span style="color:red">100 rxns</span>당 1 Rack일 경우, 입고 단위 수량을 올림 처리
    - 예 : <span style="color:red">101 rxns</span> → 2 Rack
- 정책 참고 : POL-INV-002

**2-4  Required Qty(좌측 영역)**
- 정의
  - 현재 준비 중인 Run + 진행 중인 Run 기준으로 해당 Reagent의 재고를 제외한 부족 수량을 노출
- 산출 방식
  - 총 필요 수량(진행 예정 Run + 진행 중 Run)에서
  - 현재 재고(도킹된 Trolley + Storage 영역 + Instrument 내 Buffer 공간)를 제외한 부족 수량을 계산
  - 예 : 남은 재고 <span style="color:red">10 rxns</span>, 필요 수량 <span style="color:red">14 rxns</span> → Required Qty = <span style="color:red">4 rxns</span>
- 표기 방식
  - <span style="color:red">"{반응 수} rxns (입고 단위 수량)"</span> 형식으로 제공
  - <span style="color:red">100 rxns</span>당 1 Rack일 경우, 입고 단위 수량을 올림 처리
    - 예 : <span style="color:red">101 rxns</span> → 2 Rack
- 정책 참고 : POL-INV-003

**2-5  Status**
- 정의
  - 현재 준비 중인 Run + 진행 중인 Run 기준으로 필요 수량 대비 재고 상태를 노출
  - 각 상태별 정의된 아이콘 형식으로 노출
  - <span style="color:red">Reagent도 Consumable과 같은 재고 상태(Sufficient, Low, Insufficient)를 씀</span>
- 상태 정의
  - 공통 UX 참고 : COMM-4-a
- 표기 방식
  - 동일 Reagent를 기준으로 우측 Module별 Reagent 상태 값이 다를 경우
  - 왼쪽 상태 값은 우선 순위 (Insufficient > Low > Sufficient)로 노출
  - 예 : 설계서의 'Saline Standard Tube' → 우측 상세에는 Insufficient 1개, Low 1개 노출되어 있지만, 좌측 카드에는 Insufficient 값으로 노출
- <span style="color:red">Run 진행</span>
  - <span style="color:red">재고 상태와 Expiration Date와 관계없이 다음 단계로 넘어가 [Run Start] 가능</span>
  - <span style="color:red">없는 Reagent는 그것을 쓰는 단계에 이르렀을 때 Error 발생</span>
- 정책 참고 : POL-INV-003, POL-SMP-007

**3  카드 리스트(우측 영역)**
- 정의
  - 좌측에서 선택된 Reagent 카드의 정보를 Module 기준으로 노출
  - Reagent별 Module[index] + Storage 기준으로 Location Row 생성
- 정렬
  - 공통 UX 참고 : COMM-4-b
  - 하위 항목 : Module[index] 기준 오름차순
- 노출 조건(항목 또는 카드 전체 해당)
  - Remaining Qty가 1개 이상 존재하거나 Required Qty가 1개 이상 필요한 경우 노출
  - Remaining Qty 및 Required Qty가 모두 0일 경우 해당 항목(Reagent)은 숨김 처리
  - 카드 영역 내 모든 항목이 미노출 조건일 시 카드가 전체 미노출
- 공통 UX 참고 : COMM-5-e
- 정책 참고 : POL-INV-002, POL-INV-003

**3-1  Reagent 개별 카드**
- 정의
  - 좌측 카드 목록에 해당되는 'Reagent 이름'을 기준으로 구성
- 타이틀
  - 좌측 항목의 Reagent 이름으로 노출

**3-2  Location**
- 해당 Reagent가 적재되는 'Module[index] > Storage Unit' 기준으로 노출

**3-3  <span style="color:red">Expiration Date</span> 만료 Reagent 안내**
- 정의
  - <span style="color:red">Expiration Date</span>가 지난 Reagent가 존재할 경우 사용자에게 경고 문구를 제공
- 노출 조건
  - Location 중 <span style="color:red">Expiration Date</span>가 지난 Reagent가 1곳이라도 있을 경우 카드와 목록 사이에 노출
- 노출 문구
  - Expired reagents are discarded or returned unused, depending on the instrument.
- 공통 UX 참고 : COMM-5-i
- 정책 참고 : POL-INV-004

**3-4  Remaining Qty(우측 영역_Module+Storage 기준)**
- 정의
  - 해당 Reagent가 적재된 Location(Trolley+Module+Storage) 기준으로 Instrument에 남은 개수 노출
- 산출 방식
  - 도킹된 Trolley + Storage 영역 + Instrument 내 Buffer 공간에 적재된 수량을 모두 포함
  - 단, Instrument 내 거치 공간에 있는 Reagent는 실시간으로 차감되지 않으며, 적재된 순간의 수량을 그대로 유지함
  - Reagent가 모두 소진되거나 다시 Storage로 반환되는 기준으로 재고가 업데이트 됨
- 표기 방식
  - <span style="color:red">"{반응 수} rxns (입고 단위 수량)"</span> 형식으로 제공
  - <span style="color:red">100 rxns</span>당 1 Rack일 경우, 입고 단위 수량을 올림 처리
    - 예 : <span style="color:red">101 rxns</span> → 2 Rack
- 정책 참고 : POL-INV-002

**3-5  Required Qty(우측 영역_도킹된 Trolley+Module+Storage 기준)**
- 정의
  - 현재 준비 중인 Run + 진행 중인 Run 기준으로 해당 Reagent의 재고를 제외한 부족 수량을 노출
- 산출 방식
  - 총 필요 수량(진행 예정 Run + 진행 중 Run)에서
  - 현재 재고(도킹된 Trolley + Storage 영역 + Instrument 내 Buffer 공간)를 제외한 부족 수량을 계산
  - 예 : 남은 재고 <span style="color:red">10 rxns</span>, 필요 수량 <span style="color:red">14 rxns</span> → Required Qty = <span style="color:red">4 rxns</span>
- 표기 방식
  - <span style="color:red">"{반응 수} rxns (입고 단위 수량)"</span> 형식으로 제공
  - <span style="color:red">100 rxns</span>당 1 Rack일 경우, 입고 단위 수량을 올림 처리
    - 예 : <span style="color:red">101 rxns</span> → 2 Rack
- 정책 참고 : POL-INV-003

**3-6  [Item Details] 버튼**
- 정의 : 해당 Reagent의 개별 상세 정보를 확인할 수 있는 Popup 노출
- 동작 : 클릭 시 Popup 노출 : <span style="color:red">LI-IVT-04-T-P</span>
- 공통 UX 참고 : COMM-5-c

**3-7  Capacity(우측 영역_Module+Storage 기준)**
- 정의
  - 최대 적재량을 관리할 수 있는 Storage에 한해 Capacity 값 노출
- 최대 노출값
  - Instrument에서 설정된 값을 노출
  - 기존에는 값이 fix되어 있었으나 26.08.20 기준, 제작 시 Instrument 설계 방식에 따라 적재 용량이 다르게 적용되는 케이스가 발생하여 Instrument 셋팅 시, 설정된 값을 노출하는 방식으로 적용
- 예외 처리
  - 여러 품목을 혼합 적재하여 최대 적재량 관리가 불가능한 경우 해당 영역은 미제공 (예시: Cold Storage의 PCR 영역)
- 케이스 참고 : LI-RUN-03/Case > Case 1
- 정책 참고 : POL-INV-002

**4  [Refresh] 버튼**
- 동작
  - 버튼 클릭 시 전체 데이터가 최신 상태로 갱신되어 노출
  - 현재 검색 필터 유지
- 공통 UX 참고 : COMM-5-c

**5  Capacity Tooltip**
- Tooltip 내용
  - <span style="color:red">Capacity</span> : Shown only for fixed-capacity storage.
  - Required Qty : Displays the additional quantity required based on current inventory.
  - Status : Status is determined by run availability.
    - Sufficient (enough stock).
    - Low (partial shortage).
    - Insufficient (no stock).
- <span style="color:red">Status 정의</span>
  - <span style="color:red">Sufficient : 잔여 수량이 Run에 필요한 수량 이상</span>
  - <span style="color:red">Low : 잔여 수량이 필요한 수량보다 1개 이상 적으나 지금 Run 계속 가능</span>
  - <span style="color:red">Insufficient : 잔여 수량 0, 그 Reagent를 쓰는 단계에서 Error 발생</span>
- 공통 UX 참고 : COMM-5-v
- 정책 참고 : POL-INV-003

**6  [Cancel] 버튼**
- 동작 : 클릭 시 Confirm 노출 : Confirm_001
- 공통 UX 참고 : COMM-5-c

**7  [Previous] 버튼**
- 동작 : 클릭 시 LI-RUN-02(이전 단계)로 이동
- 공통 UX 참고 : COMM-5-c

**8  [Next] 버튼**
- 동작 : 클릭 시 LI-RUN-04(다음 단계)로 이동
- 공통 UX 참고 : COMM-5-c

## 케이스

### Case 1. Capacity가 표시되는 Case

- 디스크립션 번호 : 3-7
- 근거 (기존 원본 / 디스크립션 조건 / 요청자) : 기존 원본
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -

#### 1-1. Capacity가 표시되는 경우


## Alert · Confirm · Toast

| 디스크립션 번호 | 종류 (Alert / Confirm / Toast) | 코드 | 언제 | 버튼 동작 |
| --- | --- | --- | --- | --- |
| 0 | Confirm | Confirm_001 | 페이지 이탈 시(LNB 메뉴 선택 등) | OK 선택 시 → Confirm이 닫힌 후, Dashboard로 이동 / Cancel 선택 시 → 해당 Confirm 닫힘, 기존 작업 화면 유지 |
| 0 | Alert | Alert_001 | Run Preparation 진행 중 Sample 정보를 읽지 못한 경우 (예: Trolley 도킹 해제, STAT Storage 장착 해제) | OK 선택 시 → Alert이 닫힌 후, Dashboard로 이동 |
| 6 | Confirm | Confirm_001 | [Cancel] 클릭 시 | OK 선택 시 → Confirm이 닫힌 후, Dashboard로 이동 / Cancel 선택 시 → 해당 Confirm 닫힘, 기존 작업 화면 유지 |

## 화면 예시 글자

| 디스크립션 번호 | 요소 | 예시 값 | 기준 |
| --- | --- | --- | --- |
| - | 화면 제목 | Run Preparation | 기존 원본 (`Run_asis` LI-RUN-03 `3543:77202`) |
| - (진행 상태) | 진행 상태 | STEP 1 Check Samples / STEP 2 Check Consumables / STEP 3 Check Reagents (현재) / STEP 4 Check Waste Bin/Bottle | 기존 원본, 공통 글자 규칙 |
| 1 | Chip | Insufficient 10 / Low 8 / Sufficient 1 / #Sample Preparation / #Nucleic Acid Extraction / #PCR | 기존 원본, `status-values.csv` 재고 상태 |
| 2 | 좌측 카드 | 기존 원본 7장 그대로 (Pretreatment Reagents(선택) · STARMag M96 Kit · STARMag Universal Cartridge Kit · Allplex™ GI-Virus Assay · Allplex™ Respiratory Panel 1 · Allplex™ GI-Parasite Assay · Allplex™ GI-Bacteria(II) Assay). 두 번째 Allplex™ GI-Virus Assay 카드와, 다른 카드 자리에 겹쳐 남아 있던 Tub 카드는 그리지 않음 | 기존 원본, `pcr-reagents.csv` |
| 3 | 우측 카드 (Pretreatment Reagents) | 기존 원본 7장 그대로 (LB Tub (Prep) · PBS Tub · Saline Tub · ASL Standard Tube · PBS Standard Tube · Prelyser Standard Tube · Saline Standard Tube) | 기존 원본 |
| 3-3 | 만료 안내 | Expired reagents are discarded or returned unused, depending on the instrument. | 기존 원본 |
| Case 1 | 좌측 · 우측 카드 | 기존 원본 케이스 그대로 / 수량 T → rxns (96T (2 racks) → 96 rxns (2 racks) · 144T (3 racks) → 144 rxns (3 racks) · 200T (2 racks) → 200 rxns (2 racks) · 48T (1 rack) → 48 rxns (1 rack) · 100T (1 rack) → 100 rxns (1 rack) · 288T (3 DWPs) → 288 rxns (3 DWPs) · 192T (2 DWPs) → 192 rxns (2 DWPs) · 96T (1 DWP) → 96 rxns (1 DWP) · 384T (4 sets) → 384 rxns (4 sets) · 300T (3 sets) → 300 rxns (3 sets) · 96 (1 DWP) → 96 rxns (1 DWP)) / BB TUB,WB1 TUB,WB2 TUB, WB3 TUB,EB TUB → BB Tub, WB1 Tub, WB2 Tub, WB3 Tub, EB Tub | 기존 원본 케이스 `3543:79436`, `glossary/glossary.md` 표기 규칙 |

## 화면 표기 글자

| 화면 표기 글자 (영어) | 출처 | Language ID |
| --- | --- | --- |
| Run Preparation | 화면 제목 | LID-RUN-012 |
| STEP {n} | 화면 진행 상태 (n = 1 · 2 · 3 · 4) | LID-STN-063 |
| Check Samples | 화면 진행 상태 | LID-RUN-013 |
| Check Consumables | 화면 진행 상태 | LID-RUN-015 |
| Check Reagents | 화면 진행 상태 | LID-RUN-016 |
| Check Waste Bin/Bottle | 화면 진행 상태 | LID-RUN-042 |
| Status | 화면 1 | LID-EVT-017 |
| Insufficient | 화면 1 · 2-5 | LID-DAS-028 |
| Low | 화면 1 · 2-5 | LID-DAS-029 |
| Sufficient | 화면 1 · 2-5 | LID-RUN-043 |
| Reagents type | 화면 1 | LID-RUN-049 |
| #Sample Preparation | 화면 1 | LID-IVT-144 |
| #Nucleic Acid Extraction | 화면 1 | LID-IVT-145 |
| #PCR | 화면 1 | LID-IVT-146 |
| Refresh | 화면 4 | LID-RUN-033 |
| Pretreatment Reagents | 화면 2-1 | LID-RUN-048 |
| Sample Preparation | 화면 2-1 | LID-SPT-024 |
| Nucleic Acid Extraction | 화면 2-1 | LID-SPT-025 |
| PCR | 화면 2-1 | LID-SPT-033 |
| Remaining Qty | 화면 2-3 · 3-4 | LID-RUN-030 |
| Required Qty | 화면 2-4 · 3-5 | LID-RUN-031 |
| Location | 화면 3-2 | LID-RUN-050 |
| Capacity | 화면 3-7 · 케이스 Case 1-1 | LID-IVT-022 |
| Expired reagents are discarded or returned unused, depending on the instrument. | 화면 3-3 | LID-RUN-058 |
| Item Details | 화면 3-6 | LID-IVT-137 |
| Shown only for fixed-capacity storage. | 디스크립션 5 | LID-RUN-052 |
| Displays the additional quantity required based on current inventory. | 디스크립션 5 | LID-RUN-032 |
| Status is determined by run availability. | 디스크립션 5 | LID-RUN-053 |
| Sufficient (enough stock). | 디스크립션 5 | LID-RUN-054 |
| Low (partial shortage). | 디스크립션 5 | LID-RUN-055 |
| Insufficient (no stock). | 디스크립션 5 | LID-RUN-056 |
| Cancel | 화면 6 | LID-STN-021 |
| Previous | 화면 7 | LID-RUN-027 |
| Next | 화면 8 | LID-RUN-025 |
