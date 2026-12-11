---
cid: LI-TSS-RGE-01
pair_cid:
tl_relation: 단독
title: View Trolley Info
path: View Trolley Info > Scan the trolley
type: Page
version: 2.1
date: 2026-09-11
author: BREX
client_mode: [Console Mode]
user_type: [Service, Admin, User]
policies: []
rules_version:
provisional: []
flags: [IA 미등록]
source: asis
figma: https://www.figma.com/design/eCzV8BJIXt1MGdKr3S4fgI/?node-id=365-266352
---
# LI-TSS-RGE-01 View Trolley Info (Scan the trolley)

> 기존 화면(작업방 `MS_View Trolley Info` 페이지, Ver 2.1)을 2026-12-03에 옮긴 것입니다. 디스크립션은 원문 그대로이며 정책 정리 전 내용입니다.

- **IA 미등록**: IA v1.15 이후 새로 추가된 화면 (`background/todo.md`). 다음 IA 버전에서 CID·이름·Type 확인
- L-IOS 전용. L-IOS Client Mode: Console Mode (`policy/client-mode-matrix.csv` View Trolley Info). 프레임 LNB는 Material Setup 아래 Empty Waste Bin 다음에 View Trolley Info
- Consumable Trolley를 스캔하거나 목록에서 골라 남은 Consumable·Reagent와 재사용 안내를 보는 화면 (기획 프레임 2359px)
- 관련 정책: (정책 작성 전)
- 호출하는 화면: LI-TSS-RGE-02, MS_Alert_001
- 다른 프레임: 없음

## 기존 화면

### 화면 글자

- (GNB) Network Status | Instrument | T-IOS | D.A PC | Running | Event | Error | 3 | Warning | 2 | 2026-04-10 11:30 | View Trolley Info (Prep Consumable Trolley Only)
- (LNB) LIOS | Dashboard | Equipment | RUN | Sample | Material Setup | Group Lots | Prepare Carrier | Load Materials | Empty Waste Bin | View Trolley Info | Setting | Contact us | Terms & Conditions | Keira Knightley
- Prep consumable trolley | Consumable and reagent reuse guide
- Scan a consumable trolley or select one from the list.
- Select Trolley
- Select a consumable trolley below to view remaining quantities on the details page.
- Trolley name | Remaining slots
- Trolley001 | 10 case (Trolley002~006 같은 형식, 14·15·6·21·17 case)

### 사용 컴포넌트

Icon/Sample (6), Arrow/Chevron_Right (6), Arrow/Chevron_Down (4), layout/spacing (4), Table (3), Description Number (2), Frame (1), Arrow/Chevron_Up (1), profile (1), Layout/Align_Right_05_Solid (1), System/Scroll Bar_Small (1)

### 디스크립션 (원문)

#### 1. 스캔 가능 항목

- 소모품 Trolley
  - 소모품 Trolley 스캔 시 → [LI-TSS-RGE-02] 화면 이동
  - 해당 Case 외, 스캔 시 → MS_Alert_001 팝업 노출
    - ㄴ 검체 Trolley, 빈 Trolley 포함

#### 2. Select Trolley 영역

- 노출 조건 : 검체 or 빈 트롤리가 아닌 경우, 모두 노출
  - 빈 트롤리 : 매핑된 Tray data가 없는 항목
- 선택 시 → [LI-TSS-RGE-02] 화면 이동

### 케이스

- 없음

### 버전 메모

- v2.1.14 update / View Trolley Info 화면 추가
