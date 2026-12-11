---
cid: LI-TSS-PSI-LCR-01-01
pair_cid:
tl_relation: 단독
title: Check required quantities
path: Load consumables and reagents > Check required quantities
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
figma: https://www.figma.com/design/eCzV8BJIXt1MGdKr3S4fgI/?node-id=365-295209
---
# LI-TSS-PSI-LCR-01-01 Check required quantities

> 기존 화면(작업방 `MS_Prepare Carrier(Load consumables and reagents into trolley)` 페이지, Ver 2.0)을 2026-12-03에 옮긴 것입니다. 디스크립션은 원문 그대로이며 정책 정리 전 내용입니다.

- L-IOS 전용. L-IOS Client Mode: Console Mode. Load Consumables and Reagents into Tray Step 1. LI-TSS-PSI-01에서 Trolley를 고르면 보이는 필요 수량 확인 화면 ([Skip]이면 이 화면 없이 LCR-01-02)
- 관련 정책: POL-MAT-007
- 호출하는 화면: LI-TSS-PSI-LCR-01-02 (Next), MS_Confirm_024
- 다른 프레임: 없음
- 디스크립션이 가리키지 않는 섹션: `LCR-01 플로우 (Load Consumables and Reagents into Tray)` ([365:296419](https://www.figma.com/design/eCzV8BJIXt1MGdKr3S4fgI/?node-id=365-296419))

## 기존 화면

### 화면 글자

- (GNB) Network Status | Instrument | T-IOS | D.A PC | Running | Event | Error | 3 | Warning | 2 | 2026-04-10 11:30 | Prepare Carrier
- (LNB) LIOS | Dashboard | Equipment | RUN | Sample | Material Setup | Group Lots | Prepare Carrier | Load Materials | Setting | Contact us | Terms & Conditions | Keira Knightley
- Load Consumables and Reagents into Tray
- STEP 1 | Check required quantities | STEP 2 | Scan the tray | STEP 3 | Load materials | STEP 4 | Confirm the tray
- Prepare according to the quantity of consumable or reagent shown on the screen. / After preparing the consumable or reagent, click the [Next] button below.
- Consumable Required Quantity | Reagent Required Quantity
- 1000 μL Tip (5/box) | PBS Standard Tube (5/box)
- Empty Standard Tube (3/box) | Saline Standard Tube (3/box)
- Stool Swab (6/box) | ASL Standard Tube (3/box)
- Prelyser Standard Tube (3/box)
- Next

### 사용 컴포넌트

Icon Button (7), Interface/Default (7), Icon/Sample (6), Table (4), Arrow/Chevron_Down (4), Description Number (3), Title (2), Frame (1), Arrow/Chevron_Up (1), profile (1), Layout/Align_Right_05_Solid (1)

### 디스크립션 (원문)

#### #. 데이터 저장 X & 메뉴 이탈

- MS_Confirm_024 팝업 노출
  - ‘Load Consumables and Reagents into Tray’ 모든 Step에 적용

#### 1. Consumable/ Reagent Required Quantity

- 노출 정의 :
  - [LI-TSS-PSI-01] > trolley 선택 & [Select] 버튼 선택 시 노출
  - 해당 trolley에 필요한 소모품 및 시약 개수 정보 노출
- (1-1) 해당 소모품 및 시약 이미지 노출

#### 2. [Next] 버튼

- 선택 시 → [LI-TSS-PSI-LCR-01-02] 화면으로 이동

### 케이스

- 없음

### 버전 메모

- 없음
