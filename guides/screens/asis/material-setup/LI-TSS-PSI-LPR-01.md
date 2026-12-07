---
cid: LI-TSS-PSI-LPR-01
pair_cid:
tl_relation: 단독
title: Check the PCR reagent
path: Load PCR Reagents > Check the PCR reagent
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
figma: https://www.figma.com/design/eCzV8BJIXt1MGdKr3S4fgI/?node-id=365-325925
---
# LI-TSS-PSI-LPR-01 Check the PCR reagent

> 기존 화면(작업방 `MS_Prepare Carrier(Load PCR Reagents)` 페이지, Ver 2.0)을 2026-12-03에 옮긴 것입니다. 디스크립션은 원문 그대로이며 정책 정리 전 내용입니다.

- L-IOS 전용. L-IOS Client Mode: Console Mode. Load PCR Reagents Step 1. LI-TSS-PSI-01에서 Trolley를 고르면 보이는 필요 수량 확인 화면 ([Skip]이면 이 화면 없이 LPR-02)
- 관련 정책: POL-INV-007 (`cids`에 있음), POL-MAT-008
- 호출하는 화면: LI-TSS-PSI-LPR-02 (Next), MS_Confirm_024
- 다른 프레임: 없음
- 디스크립션이 가리키지 않는 섹션: `LPR 플로우 (Load PCR Reagents)` ([365:325381](https://www.figma.com/design/eCzV8BJIXt1MGdKr3S4fgI/?node-id=365-325381))

## 기존 화면

### 화면 글자

- (GNB) Network Status | Instrument | T-IOS | D.A PC | Running | Event | Error | 3 | Warning | 2 | 2026-04-10 11:30 | Prepare Carrier
- (LNB) LIOS | Dashboard | Equipment | RUN | Sample | Material Setup | Group Lots | Prepare Carrier | Load Materials | Setting | Contact us | Terms & Conditions | Keira Knightley
- Load PCR Reagents
- STEP 1 | Check the PCR reagent | STEP 2 | Scan the socket | STEP 3 | Scan the PCR reagent | STEP 4 | Confirm the socket
- Prepare according to the quantity of reagent shown on the screen. / After preparing the reagent, click the [Next] button below.
- PCR reagent Required Quantity
- RP1 (17 sets) | RP2 (17 sets) | GI-V (14 sets)
- Next

### 사용 컴포넌트

Icon/Sample (6), Arrow/Chevron_Down (4), Table (2), Description Number (2), Frame (1), Arrow/Chevron_Up (1), profile (1), Layout/Align_Right_05_Solid (1), Button/Secondary_1Button_44 (1)

### 디스크립션 (원문)

#### #. 데이터 저장 X & 메뉴 이탈

- MS_Confirm_024 팝업 노출
  - ‘Load PCR Reagents’ 모든 Step에 적용

#### 1. PCR reagent Required Quantity

- 노출 정의 :
  - [LI-TSS-PSI-01] > trolley 선택 & [Select] 버튼 선택 시 노출
  - 해당 trolley에 필요한 PCR 시약 개수 정보 노출

#### 2. [Next] 버튼

- 선택 시 → [LI-TSS-PSI-LPR-02] 화면으로 이동

### 케이스

- 없음

### 버전 메모

- 없음
