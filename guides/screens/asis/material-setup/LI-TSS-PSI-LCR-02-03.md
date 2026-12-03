---
cid: LI-TSS-PSI-LCR-02-03
pair_cid:
tl_relation: 단독
title: Confirm the trolley
path: Load consumables and reagents > Prepare Carrier(3/3)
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
figma: https://www.figma.com/design/eCzV8BJIXt1MGdKr3S4fgI/?node-id=365-297583
---
# LI-TSS-PSI-LCR-02-03 Confirm the trolley

> 기존 화면(작업방 `MS_Prepare Carrier(Load consumables and reagents into trolley)` 페이지, Ver 2.0)을 2026-12-03에 옮긴 것입니다. 디스크립션은 원문 그대로이며 정책 정리 전 내용입니다.

- L-IOS 전용. L-IOS Client Mode: Console Mode. Load Tray into Trolley (Consumable) Step 3. 패널의 화면 칸은 「Prepare Carrier(3/3)」(제목은 스텝 이름)
- 관련 정책: POL-MAT-003, POL-MAT-007
- 호출하는 화면: LI-TSS-PSI-LCR-02-02 (새 Trolley 스캔), LI-TSS-PSI-LCR-02-01 (Add New), LI-TSS-PSI-LCR (Finish), MS_Toast_008, MS_Confirm_012, MS_Alert_001
- 다른 프레임: 없음
- 디스크립션이 가리키지 않는 섹션: `LCR-02 플로우 (Load Tray into Trolley)` ([365:297076](https://www.figma.com/design/eCzV8BJIXt1MGdKr3S4fgI/?node-id=365-297076))

## 기존 화면

### 화면 글자

- (GNB) Network Status | Instrument | T-IOS | D.A PC | Running | Event | Error | 3 | Warning | 2 | 2026-04-10 11:30 | Prepare Carrier
- (LNB) LIOS | Dashboard | Equipment | RUN | Sample | Material Setup | Group Lots | Prepare Carrier | Load Materials | Setting | Contact us | Terms & Conditions | Keira Knightley
- Load Tray into Trolley
- STEP 1 | Scan the trolley | STEP 2 | Scan loaded tray | STEP 3 | Confirm the trolley
- The trolley setup is complete. / If you need to set up another trolley, click the [Add New] button or scan the QR code on the new trolley. / Click [Finish] to go to the Carrier manual screen.
- New
- Add new | Finish

### 사용 컴포넌트

Icon/Sample (6), Arrow/Chevron_Down (4), Description Number (3), Button/Secondary_1Button_44 (2), Frame (1), Arrow/Chevron_Up (1), profile (1), Layout/Align_Right_05_Solid (1)

### 디스크립션 (원문)

#### #. Confirm the trolley

- 현재 화면 진입 시, MS_Toast_008 노출
- 스캔 가능 항목
  - Trolley
    - 해당 Case 외, 스캔 시 → MS_Alert_001 팝업 노출

#### 1. New trolley 스캔

- 빈 trolley or 소모품/시약 적재 trolley 스캔한 경우
  - [LI-TSS-PSI-LCR-02-02] 화면으로 이동
  - Case 1) 검체 적재 trolley를 스캔한 경우
    - ㄴ MS_Confirm_012 팝업 노출

#### 2. [Add New] 버튼

- 선택 시 → [LI-TSS-PSI-LCR-02-01] 화면으로 이동

#### 3. [Finish] 버튼

- 선택 시 → [LI-TSS-PSI-LCR] 화면으로 이동

### 케이스

- 없음

### 버전 메모

- v2.1.05 update / 디스크립션 수정 항목 / - 빨간 텍스트 & 취소선 참고
