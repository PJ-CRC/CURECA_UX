---
cid: LI-TSS-PSI-LCR-01-03
pair_cid:
tl_relation: 단독
title: Load materials
path: Load consumables and reagents > Load materials
type: Page
version: 2.0
date: 2026-06-15
author: BREX
client_mode: [Console Mode]
user_type: [Service, Admin, User]
policies: []
rules_version:
provisional: []
flags: []
source: asis
figma: https://www.figma.com/design/eCzV8BJIXt1MGdKr3S4fgI/?node-id=365-295647
---
# LI-TSS-PSI-LCR-01-03 Load materials

> 기존 화면(작업방 `MS_Prepare Carrier(Load consumables and reagents into trolley)` 페이지, Ver 2.0)을 2026-12-03에 옮긴 것입니다. 디스크립션은 원문 그대로이며 정책 정리 전 내용입니다.

- L-IOS 전용. L-IOS Client Mode: Console Mode. Load Consumables and Reagents into Tray Step 3 (Consumable/Reagent 스캔 → Tray slot 스캔)
- 관련 정책: POL-MAT-002, POL-MAT-003, POL-MAT-004, POL-MAT-005, POL-MAT-007
- 호출하는 화면: LI-TSS-CMP-01 (Remove), LI-TSS-PSI-LCR-01-03-01 (Step 1. Guide), LI-TSS-PSI-LCR-01-04, MS_Toast_003, MS_Toast_009, MS_Toast_018, MS_Confirm_010, MS_Confirm_011, MS_Confirm_027, MS_Alert_001, MS_Alert_003, MS_Alert_004, MS_Alert_016, MS_Alert_021, MS_Alert_032
- 다른 프레임: 세부 정의 [365:296880](https://www.figma.com/design/eCzV8BJIXt1MGdKr3S4fgI/?node-id=365-296880) (LI-TSS-PSI-01 [Skip] Case, MS_Toast_003, 화면 정보 패널 Ver 2.0)
- 디스크립션이 가리키지 않는 섹션: `LCR-01 플로우 (Load Consumables and Reagents into Tray)` ([365:296419](https://www.figma.com/design/eCzV8BJIXt1MGdKr3S4fgI/?node-id=365-296419))

## 기존 화면

### 화면 글자

- (GNB) Network Status | Instrument | T-IOS | D.A PC | Running | Event | Error | 3 | Warning | 2 | 2026-04-10 11:30 | Prepare Carrier
- (LNB) LIOS | Dashboard | Equipment | RUN | Sample | Material Setup | Group Lots | Prepare Carrier | Load Materials | Setting | Contact us | Terms & Conditions | Keira Knightley
- Load Consumables and Reagents into Tray
- STEP 1 | Check required quantities | STEP 2 | Scan the tray | STEP 3 | Load materials | STEP 4 | Confirm the tray
- Load consumables or reagents onto the rack (except DWP) and scan its QR code. / Scan the QR code on the tray slot to load. / Place the rack on the tray with the barcode facing right. / Repeat steps 1–3 until your required quantity is loaded, then click [Done].
- Required Quantity | Remove
- Reagent | Consumable
- PBS Standard Tube 03/05 | Wide Bore Tip 01/03
- Saline Standard Tube 03/03 | 1000 μL Tip 03/05
- ASL Standard Tube 05/05 | 300 μL Tip 03/05
- PBS Tub 03/03 | Empty Standard Tube 05/05
- PK/IC(GI-BP) Tube 03/03 | 96-DWP 03/05
- PK/IC(GI-V) Tube 03/03 | Stool Swab 05/05
- Step 1. Guide | Done

### 사용 컴포넌트

Icon/Sample (6), Description Number (5), Arrow/Chevron_Down (4), Button/Secondary_1Button_44 (2), Frame (1), Arrow/Chevron_Up (1), profile (1), Layout/Align_Right_05_Solid (1), Button/Tertiary_1Button_28 (1), layout/spacing (1), Divider (1)

### 디스크립션 (원문)

#### #. 스캔 가능 항목

- 1) Consumable Storage 투입 항목
  - 세부정의 > Trolley 입고 시, 스캔 항목 참고
- 2) Socket, Standard Tube / Tub Frame, Tub
  - STEP 1. Guide 팝업 참고
- 3) Tray slot
- 스캔 가능 항목 외, 스캔 시 → MS_Alert_001 팝업 노출

#### 1. 적재 항목 or slot 스캔

- MS_Toast_003 노출
  - 연달아 소모품/시약 스캔한 경우 → 마지막에 스캔한 소모품/시약으로 데이터 교체
    - ㄴ MS_Toast_018 노출
- 소모품/시약보다 Tray slot를 먼저 스캔한 경우
  - MS_Toast_009 노출
- 정상)
  - Case 1) 이미 Tray에 적재된 소모품/시약을 스캔한 경우
    - ㄴ MS_Confirm_010 팝업 노출
  - Case 2) 이미 소모품/시약이 있는 Tray slot를 스캔한 경우
    - ㄴ MS_Confirm_011 팝업 노출
  - Case 3) Trolley 선택 & 필요 항목 외 소모품/시약 스캔
    - ㄴ MS_Confirm_027 팝업 노출
    - ㄴ Case 1에 해당 시, MS_Confirm_010→027 순서로 연속 노출
  - Case 4) 데이터가 있는 Tub frame을 스캔한 경우
    - ㄴ MS_Alert_021 팝업 노출
- 오류)
  - Case 1) 검체 socket 또는 PCR socket 스캔한 경우
    - ㄴ MS_Alert_001 팝업 노출
  - Case 2) 유효기간이 만료된 시약을 스캔한 경우
    - ㄴ MS_Alert_003 팝업 노출
  - Case 3) 폐기된 소모품/시약 스캔
    - ㄴ MS_Alert_004 팝업 노출
  - Case 4) 작업 중인 tray 외, 다른 tray의 slot 스캔한 경우
    - ㄴ MS_Alert_016 팝업 노출

#### 2. Required Quantity

- 노출 정의 : [LI-TSS-PSI-01] > trolley 선택 시, 노출
- 소모품 및 시약 개수
  - 디폴트 : N/M
    - ㄴ 출력 : 적재 항목 스캔 & tray slot 스캔 수 / 필요 적재 항목 수
    - ㄴ 필요 적재 항목 수 → [LI-TSS-PSI-01] > trolley 선택에 따라 수치 변경
  - 필요 수량을 넘어도 그대로 표기 ex) 06/05
  - 필요 항목 외 적재 항목은 NN/- 표기 ex) 03/-
- 카운팅 조건 :
  - 적재 항목 스캔 & tray slot 스캔 시, 카운팅 추가
  - Socket, Frame은 1개를 1개로 카운팅
  - 여러 Tray에 적재한 수량은 합산
  - [Done] 시 선택한 Trolley 몫으로 저장
    - ㄴ [LI-TSS-CMP-01] > 항목 Remove 시, 해당 항목 카운팅 차감
- (2-1) [Remove] 버튼
  - 디폴트 : 비활성화
  - 활성화 조건 : 스캔한 소모품 & 시약 수 1개 이상 시, 활성화
  - 선택 시 → [LI-TSS-CMP-01] 팝업 노출

#### 3. [Done] 버튼

- 디폴트 : 비활성화
- 활성화 조건 : (2-1) 활성화 조건과 동일
- 선택 시 → 아래 항목 반영
  - Tray & 하위 소모품/시약 데이터 저장
  - [LI-TSS-PSI-LCR-01-04] 화면으로 이동
- 저장 실패 시
  - MS_Alert_032 팝업 노출

#### 4. [Step 1. Guide] 버튼

- 선택 시 → [LI-TSS-PSI-LCR-01-03-01] 팝업 노출
  - 데이터 없는 Socket/Frame 스캔 시
    - ㄴ 팝업 자동 노출

### 세부 정의 (원문)

365:296880 "LI-TSS-PSI-LCR-01-03/ 세부정의"

- [LI-TSS-PSI-01] > [Skip] 버튼 선택 시, 노출 CASE 정의
  - (화면) Required Quantity 대신 "Number of filled slots in the tray" (00/10) | Remove | Step 1. Guide | Done
  - 1 적재 항목 스캔: 정의 및 스캔 정상 or 오류 Case 위와 동일
    - (1-1) 적재한 소모품/시약 개수
      - 디폴트 : 0/10
        - 스캔한 tray slot 수 / 적재 가능한 tray slot 개수
      - 카운팅 조건 : 소모품/시약 스캔 & Tray slot 스캔 시, 카운팅 추가
  - 2 MS_Toast_003 팝업
    - Main text : The scan has been completed.
    - Sub text : Scanned [Type] - [UI 표기명] (N/M)
      - N/M : 스캔한 [UI 표기명]의 수량 / 필요한 [UI 표기명]의 수량
        - ㄴ 시약은 테스트 수로 표기
        - ㄴ 예: 24 rxns / 192 rxns
        - ㄴ 필요 목록 외는 N/-, Skip이면 M 미노출
      - Consumable / Reagent 스캔 시, ‘수량+단위’ 필수 노출
        - ㄴ 소모품 표기 단위 : ea
        - ㄴ 시약 표기 단위 : rxns
    - 노출 정의:
      - Case 1) Standard Tube/Tub 항목 스캔 시
        - ㄴ Standard Tube → Socket or Tube 스캔 시, 노출
        - ㄴ Tub → Frame or Tub 스캔 시, 노출
    - (예시) The scan has been completed. / Scanned reagent - PBS Standard Tube (24 rxns / 192 rxns)
- Consumable Storage 투입 항목에 따른 스캔 CASE 정의

| Type | UI 표기명 | Trolley 입고 시, 스캔 항목 |
| --- | --- | --- |
| Consumable | Wide Bore Tip | Tip Barcode |
| Consumable | 1000 μL Tip | Tip Barcode |
| Consumable | 300 μL Tip | Tip Barcode |
| Consumable | Empty Standard Tube | Socket |
| Consumable | 96-DWP | DWP Barcode |
| Consumable | Stool Swab | Stool Swab Barcode |
| Reagent | PBS Standard Tube | Socket |
| Reagent | Saline Standard Tube | Socket |
| Reagent | ASL Standard Tube | Socket |
| Reagent | Prelyser Standard Tube | Socket |
| Reagent | PBS Tub | Frame Barcode |
| Reagent | Saline Tub | Frame Barcode |
| Reagent | LB Tub (Prep) | Frame Barcode |
| Reagent | LB DWP | DWP Barcode |
| Reagent | LB Tub | Frame Barcode |
| Reagent | PK Tube | Socket |
| Reagent | IC(GI-BP) Tube | Socket |
| Reagent | IC(GI-V) Tube | Socket |
| Reagent | IC(RP-V) Tube | Socket |
| Reagent | IC(PB) Tube | Socket |
| Reagent | IC(STI-12) Tube | Socket |

### 케이스

- [Skip] Case: 세부 정의 365:296880

### 버전 메모

- v2.1.05 update / 정책 변경으로 인한 수정 항목 / - Prep Consumable 투입 항목 추가 (PK/IC 정책 변경) / - 시약 부분 스크롤 기능 추가
- (세부 정의) v2.1.05 update / 정책 변경으로 인한 수정 항목 / - Prep Consumable 투입 항목 추가 (PK/IC 정책 변경) / 소모품 및 시약 스캔 시, 토스트 팝업 서브 텍스트 추가
