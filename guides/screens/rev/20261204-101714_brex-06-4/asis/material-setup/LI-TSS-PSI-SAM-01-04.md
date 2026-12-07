---
cid: LI-TSS-PSI-SAM-01-04
pair_cid:
tl_relation: 단독
title: Confirm the socket
path: Load Samples into Trolley > Load Samples into Socket > Confirm the socket
type: Page
version: 2.0
date: 2026-06-15
author: BREX
client_mode: [MS Mode]
user_type: [Service, Admin, User]
policies: []
rules_version:
provisional: []
flags: []
source: asis
figma: https://www.figma.com/design/eCzV8BJIXt1MGdKr3S4fgI/?node-id=365-280154
---
# LI-TSS-PSI-SAM-01-04 Confirm the socket

> 기존 화면(작업방 `MS_Prepare Carrier(Load Samples into Trolley)` 페이지, Ver 2.0)을 2026-12-03에 옮긴 것입니다. 디스크립션은 원문 그대로이며 정책 정리 전 내용입니다.

- L-IOS 전용. L-IOS Client Mode: MS Mode. Load Samples into Socket Step 4
- 관련 정책: POL-MAT-003, POL-MAT-005, POL-MAT-006
- 호출하는 화면: LI-TSS-PSI-SAM-01-02 (새 Sample 스캔), LI-TSS-PSI-SAM-01-01 (Add New), LI-TSS-PSI-SAM (Finish), MS_Toast_004, MS_Confirm_001, MS_Alert_001, MS_Alert_007, MS_Alert_008, MS_Alert_009
- 다른 프레임: 없음
- 디스크립션이 가리키지 않는 섹션: `SAM-01 플로우 (Load Samples into Socket)` ([365:278547](https://www.figma.com/design/eCzV8BJIXt1MGdKr3S4fgI/?node-id=365-278547))

## 기존 화면

### 화면 글자

- (GNB) Network Status | Instrument | T-IOS | D.A PC | Running | Event | Error | 3 | Warning | 2 | 2026-04-10 11:30 | Prepare Carrier
- (LNB) LIOS | Dashboard | Equipment | RUN | Sample | Material Setup | Group Lots | Prepare Carrier | Load Materials | Setting | Contact us | Terms & Conditions | Keira Knightley
- Load Samples into Socket
- STEP 1 | Scan the sample tube | STEP 2 | Scan the socket | STEP 3 | Insert the sample tube | STEP 4 | Confirm the socket
- The socket setup is complete. / If you need to set up another socket, click the [Add New] button or scan the barcode on the new sample tube. / Click [Finish] to go to the Carrier manual screen.
- New
- Add new | Finish

### 사용 컴포넌트

Icon/Sample (6), Arrow/Chevron_Down (4), Description Number (3), Button/Secondary_1Button_44 (2), Frame (1), Arrow/Chevron_Up (1), profile (1), Layout/Align_Right_05_Solid (1)

### 디스크립션 (원문)

#### #. Confirm the socket

- 현재 화면 진입 시, MS_Toast_004 노출
- 스캔 가능 항목
  - Sample tube
    - 해당 항목 외, 스캔 시 → MS_Alert_001 팝업 노출

#### 1. New Sample tube 스캔

- 정상) [LI-TSS-PSI-SAM-01-02] 화면으로 이동
  - Case 1) 다른 socket에 적재된 Sample을 스캔한 경우
    - ㄴ MS_Confirm_001 팝업 노출
- 오류)
  - Case 1) 검사 오더가 등록되지 않은 Sample을 스캔한 경우
    - ㄴ MS_Alert_007 팝업 노출
  - Case 2) 취소된 검사의 Sample을 스캔한 경우
    - ㄴ MS_Alert_008 팝업 노출
  - Case 3) Tube setting에 등록되지 않은 Sample 스캔 시
    - ㄴ MS_Alert_009 팝업 노출

#### 2. [Add New] 버튼

- 선택 시 → [LI-TSS-PSI-SAM-01-01] 화면으로 이동

#### 3. [Finish] 버튼

- 선택 시 → [LI-TSS-PSI-SAM] 화면으로 이동

### 케이스

- 없음

### 버전 메모

- v2.1.05 update / Alert / Confirm 업데이트 / - Alert_033 팝업 추가
