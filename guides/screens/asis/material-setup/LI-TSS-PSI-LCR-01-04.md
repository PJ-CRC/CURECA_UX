---
cid: LI-TSS-PSI-LCR-01-04
pair_cid:
tl_relation: 단독
title: Confirm the tray
path: Load consumables and reagents > Confirm the tray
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
figma: https://www.figma.com/design/eCzV8BJIXt1MGdKr3S4fgI/?node-id=365-296201
---
# LI-TSS-PSI-LCR-01-04 Confirm the tray

> 기존 화면(작업방 `MS_Prepare Carrier(Load consumables and reagents into trolley)` 페이지, Ver 2.0)을 2026-12-03에 옮긴 것입니다. 디스크립션은 원문 그대로이며 정책 정리 전 내용입니다.

- L-IOS 전용. L-IOS Client Mode: Console Mode. Load Consumables and Reagents into Tray Step 4
- 관련 정책: POL-MAT-003, POL-MAT-007
- 호출하는 화면: LI-TSS-PSI-LCR-01-03 (새 Tray 스캔), LI-TSS-PSI-LCR-01-02 (Add New), LI-TSS-PSI-LCR (Finish), MS_Toast_006, MS_Confirm_009, MS_Confirm_026, MS_Alert_001
- 다른 프레임: 없음
- 디스크립션이 가리키지 않는 섹션: `LCR-01 플로우 (Load Consumables and Reagents into Tray)` ([365:296419](https://www.figma.com/design/eCzV8BJIXt1MGdKr3S4fgI/?node-id=365-296419))

## 기존 화면

### 화면 글자

- (GNB) Network Status | Instrument | T-IOS | D.A PC | Running | Event | Error | 3 | Warning | 2 | 2026-04-10 11:30 | Prepare Carrier
- (LNB) LIOS | Dashboard | Equipment | RUN | Sample | Material Setup | Group Lots | Prepare Carrier | Load Materials | Setting | Contact us | Terms & Conditions | Keira Knightley
- Load Consumables and Reagents into Tray
- STEP 1 | Check required quantities | STEP 2 | Scan the tray | STEP 3 | Load materials | STEP 4 | Confirm the tray
- The tray setup is complete. / If you need to set up another tray, click the [Add New] button or scan the QR code on the new tray. / Click [Finish] to go to the consumables and reagents manual screen.
- New
- Required Quantity: Reagent | Consumable (LCR-01-03과 같은 예시 값, PK/IC 줄 없음)
- Add new | Finish

### 사용 컴포넌트

Icon/Sample (6), Arrow/Chevron_Down (4), Description Number (3), Button/Secondary_1Button_44 (2), Frame (1), Arrow/Chevron_Up (1), profile (1), Layout/Align_Right_05_Solid (1), layout/spacing (1), Divider (1)

### 디스크립션 (원문)

#### #. Confirm the tray

- 현재 화면 진입 시, MS_Toast_006 노출
- 스캔 가능 항목
  - Tray
    - 해당 Case 외, 스캔 시 → MS_Alert_001 팝업 노출

#### 1. New tray 스캔

- 빈 tray or 소모품/시약 적재 tray 스캔한 경우
  - [LI-TSS-PSI-LCR-01-03] 화면으로 이동
  - Case 1) 검체 적재 tray를 스캔한 경우
    - ㄴ MS_Confirm_009 팝업 노출
  - Case 2) 다른 검체 Trolley를 선택하여 적재한 소모품 Tray를 스캔한 경우
    - ㄴ MS_Confirm_026 팝업 노출

#### 2. [Add New] 버튼

- 선택 시 → [LI-TSS-PSI-LCR-01-02] 화면으로 이동 & 적재 개수 유지

#### 3. [Finish] 버튼

- 선택 시 → [LI-TSS-PSI-LCR] 화면으로 이동

### 케이스

- 없음

### 버전 메모

- v2.1.05 update / 정책 변경으로 인한 수정 항목 / - Prep Consumable 투입 항목 추가 (PK/IC 정책 변경) / - 시약 부분 스크롤 기능 추가
