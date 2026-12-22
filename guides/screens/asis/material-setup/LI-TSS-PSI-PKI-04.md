---
cid: LI-TSS-PSI-PKI-04
pair_cid:
tl_relation: 단독
title: Confirm the socket
path: Load PK/IC Tubes > Confirm the socket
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
figma: https://www.figma.com/design/eCzV8BJIXt1MGdKr3S4fgI/?node-id=365-316259
---
# LI-TSS-PSI-PKI-04 Confirm the socket

> 기존 화면(작업방 `MS_Prepare Carrier(Load PK/IC Tubes)` 페이지, Ver 2.0)을 2026-12-03에 옮긴 것입니다. 디스크립션은 원문 그대로이며 정책 정리 전 내용입니다.

- L-IOS 전용. L-IOS Client Mode: Console Mode. Load PK/IC Tubes Step 4
- 관련 정책: POL-MAT-003, POL-MAT-008
- 호출하는 화면: LI-TSS-PSI-PKI-03 (새 Socket 스캔), LI-TSS-PSI-PKI-02 (Add New), LI-TSS-PSI (Finish), MS_Toast_004, MS_Confirm_013, MS_Confirm_026, MS_Alert_001
- 다른 프레임: 없음
- 디스크립션이 가리키지 않는 섹션: `PKI 플로우 (Load PK/IC Tubes)` ([365:315272](https://www.figma.com/design/eCzV8BJIXt1MGdKr3S4fgI/?node-id=365-315272))

## 기존 화면

### 화면 글자

- (GNB) Network Status | Instrument | T-IOS | D.A PC | Running | Event | Error | 3 | Warning | 2 | 2026-04-10 11:30 | Prepare Carrier
- (LNB) LIOS | Dashboard | Equipment | RUN | Sample | Material Setup | Group Lots | Prepare Carrier | Load Materials | Setting | Contact us | Terms & Conditions | Keira Knightley
- Load PK/IC Tubes
- STEP 1 | Check the PK/IC Tube | STEP 2 | Scan the socket | STEP 3 | Scan the PK/IC Tube | STEP 4 | Confirm the socket
- The PK/IC Tube loading is complete. / If you need to set up another PK/IC Tube, click the [Add New] button or scan the QR code on the new socket. / Click [Finish] to go to the Carrier manual screen.
- PK/IC Socket 구성 이미지 필요
- Required Quantity: PK Tube | IC Tube
- PK Tube 00/48 | RP-V IC 00/48 | PB IC 00/48 | GI-BP IC 00/48
- (스크롤 영역) LB Tub (Prep) 00/05 | ASL Standard Tube 03/05 | LB DWP 00/05 | PBS Tub 00/05
- Add new | Finish

### 사용 컴포넌트

Icon/Sample (6), Arrow/Chevron_Down (4), Description Number (3), Button/Secondary_1Button_44 (2), Frame (1), Arrow/Chevron_Up (1), profile (1), Layout/Align_Right_05_Solid (1), layout/spacing (1), Divider (1)

### 디스크립션 (원문)

#### #. Confirm the socket

- 현재 화면 진입 시, MS_Toast_004 노출
- 스캔 가능 항목
  - G10 Socket
    - 해당 Case 외, 스캔 시 → MS_Alert_001 팝업 노출

#### 1. New socket 스캔

- 빈 socket or PK/IC Tube 적재 socket 스캔한 경우
  - [LI-TSS-PSI-PKI-03] 화면으로 이동
  - Case 1) 검체, Standard Tube 적재 socket 스캔한 경우
    - ㄴ MS_Confirm_013 팝업 노출
  - Case 2) 다른 검체 Trolley를 선택하여 적재한 PK/IC socket을 스캔한 경우
    - ㄴ MS_Confirm_026 팝업 노출

#### 2. [Add New] 버튼

- 선택 시 → [LI-TSS-PSI-PKI-02] 화면으로 이동 & 적재 개수 유지

#### 3. [Finish] 버튼

- 선택 시 → [LI-TSS-PSI] 화면으로 이동

### 케이스

- 없음

### 버전 메모

- v2.1.05 update / 디스크립션 수정 항목 / - 빨간 텍스트 & 취소선 참고
