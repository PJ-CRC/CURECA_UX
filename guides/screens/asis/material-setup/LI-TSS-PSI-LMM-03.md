---
cid: LI-TSS-PSI-LMM-03
pair_cid:
tl_relation: 단독
title: Confirm the socket
path: Load MM Tubes > Confirm the socket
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
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/?node-id=7152-337255
---
# LI-TSS-PSI-LMM-03 Confirm the socket

> 기존 화면(작업방 `Page 70` 페이지, Ver 2.0)을 2026-12-23에 옮긴 것입니다. 디스크립션은 원문 그대로이며 정책 정리 전 내용입니다.

- L-IOS 전용. L-IOS Client Mode: Console Mode. Load MM Tubes Step 3
- 관련 정책: POL-MAT-003, POL-MAT-008
- 호출하는 화면: LI-TSS-PSI-LMM-02 (새 Socket 스캔), LI-TSS-PSI-LMM-01 (Add New), LI-TSS-PSI (Finish), MS_Toast_004 (진입 시), MS_Confirm_017, MS_Alert_001
- 다른 프레임: 없음
- 디스크립션이 가리키지 않는 섹션: `LMM 플로우 (Load MM Tubes)` ([7152:326829](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/?node-id=7152-326829))

## 기존 화면

### 화면 글자

- (GNB) Network Status | Instrument | T-IOS | D.A PC | Running | Event | Error | 3 | Warning | 2 | 2026-04-10 11:30 | Prepare Carrier
- (LNB) LIOS | Dashboard | Equipment | RUN | Sample | Material Setup | Group Lots | Prepare Carrier | Load Materials | Setting | Contact us | Terms & Conditions | Keira Knightley
- Load MM Tubes
- STEP 1 | Scan the socket | STEP 2 | Insert the MM Tube | STEP 3 | Confirm the socket
- The MM Tube loading is complete. / If you need to set up another MM Tube, click the [Add New] button or scan the QR code on the new socket. / Click [Finish] to go to the Carrier main screen.
- MM Tube / Socket 구성 이미지 필요
- Add new | Finish

### 사용 컴포넌트

Icon/Sample (6), Arrow/Chevron_Down (4), Description Number (3), Button/Secondary_1Button_44 (2), Frame (1), Arrow/Chevron_Up (1), profile (1), Layout/Align_Right_05_Solid (1)

### 디스크립션 (원문)

#### #. Confirm the socket

- 현재 화면 진입 시, MS_Toast_004 노출
- 스캔 가능 항목
  - PCR socket
    - 해당 Case 외, 스캔 시 → MS_Alert_001 팝업 노출

#### 1. New socket 스캔

- 빈 PCR socket or MM Tube 적재 PCR socket 스캔한 경우
  - [LI-TSS-PSI-LMM-02] 화면으로 이동
  - Case 1) PCR 시약 적재 socket 스캔 시
    - ㄴ MS_Confirm_017 팝업 노출

#### 2. [Add New] 버튼

- 선택 시 → [LI-TSS-PSI-LMM-01] 화면으로 이동

#### 3. [Finish] 버튼

- 선택 시 → [LI-TSS-PSI] 화면으로 이동

### 케이스

- 없음

### 버전 메모

- v2.1.05 update / 디스크립션 수정 항목 / - 빨간 텍스트 & 취소선 참고
