---
cid: LI-TSS-PSI-LCR-01-02
pair_cid:
tl_relation: 단독
title: Scan the tray
path: Load consumables and reagents > Scan the tray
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
figma: https://www.figma.com/design/eCzV8BJIXt1MGdKr3S4fgI/?node-id=365-295432
---
# LI-TSS-PSI-LCR-01-02 Scan the tray

> 기존 화면(작업방 `MS_Prepare Carrier(Load consumables and reagents into trolley)` 페이지, Ver 2.0)을 2026-12-03에 옮긴 것입니다. 디스크립션은 원문 그대로이며 정책 정리 전 내용입니다.

- L-IOS 전용. L-IOS Client Mode: Console Mode. Load Consumables and Reagents into Tray Step 2
- 관련 정책: POL-MAT-003, POL-MAT-007
- 호출하는 화면: LI-TSS-PSI-LCR-01-03, MS_Confirm_009, MS_Confirm_026, MS_Alert_001
- 다른 프레임: 없음
- 디스크립션이 가리키지 않는 섹션: `LCR-01 플로우 (Load Consumables and Reagents into Tray)` ([365:296419](https://www.figma.com/design/eCzV8BJIXt1MGdKr3S4fgI/?node-id=365-296419))

## 기존 화면

### 화면 글자

- (GNB) Network Status | Instrument | T-IOS | D.A PC | Running | Event | Error | 3 | Warning | 2 | 2026-04-10 11:30 | Prepare Carrier
- (LNB) LIOS | Dashboard | Equipment | RUN | Sample | Material Setup | Group Lots | Prepare Carrier | Load Materials | Setting | Contact us | Terms & Conditions | Keira Knightley
- Load Consumables and Reagents into Tray
- STEP 1 | Check required quantities | STEP 2 | Scan the tray | STEP 3 | Load materials | STEP 4 | Confirm the tray
- Scan the QR code on the empty tray. / Once the scan is complete, you will be taken to the next screen.
- Required Quantity: Reagent | Consumable
- PBS Standard Tube 00/05 | Wide Bore Tip 00/03
- Saline Standard Tube 00/03 | 1000 μL Tip 00/05
- ASL Standard Tube 00/05 | 300 μL Tip 00/05
- PBS Tub 00/03 | Empty Standard Tube 00/05
- 96-DWP 00/05 | Stool Swab 00/05
- Scan (2-1) | Next

### 사용 컴포넌트

Icon/Sample (6), Description Number (4), Arrow/Chevron_Down (4), Frame (1), Arrow/Chevron_Up (1), profile (1), Layout/Align_Right_05_Solid (1), Button/Primary_1Button_52 (1), Interface/Loading (1), Button/Secondary_1Button_44 (1), layout/spacing (1), Divider (1)

### 디스크립션 (원문)

#### #. 스캔 가능 항목

- Tray
  - 해당 Case 외, 스캔 시 → MS_Alert_001 팝업 노출

#### 1. Tray 스캔

- 빈 tray or 소모품/시약 적재 tray 스캔한 경우
  - [LI-TSS-PSI-LCR-01-03] 화면으로 이동
  - Case 1) 검체 적재 tray를 스캔한 경우
    - ㄴ MS_Confirm_009 팝업 노출
  - Case 2) 다른 검체 Trolley를 선택하여 적재한 소모품 Tray를 스캔한 경우
    - ㄴ MS_Confirm_026 팝업 노출
- (1-1) Required Quantity
  - 노출 정의 :
    - [LI-TSS-PSI-01] > trolley 선택 시 → 노출

#### 2. [Next] 버튼

- 디폴트 : 비활성화
- 스캔 시 → (2-1)과 동일하게 변경 & 다음 화면으로 이동

#### 2-1. Scan

- (내용 없음)

### 케이스

- 없음

### 버전 메모

- v2.1.05 update / 디스크립션 수정 항목 / - 빨간 텍스트 & 취소선 참고
