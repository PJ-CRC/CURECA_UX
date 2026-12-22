---
cid: LI-TSS-PSI-SAM-01-02
pair_cid:
tl_relation: 단독
title: Scan the socket
path: Load Samples into Trolley > Load Samples into Socket > Scan the socket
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
figma: https://www.figma.com/design/eCzV8BJIXt1MGdKr3S4fgI/?node-id=365-279698
---
# LI-TSS-PSI-SAM-01-02 Scan the socket

> 기존 화면(작업방 `MS_Prepare Carrier(Load Samples into Trolley)` 페이지, Ver 2.0)을 2026-12-03에 옮긴 것입니다. 디스크립션은 원문 그대로이며 정책 정리 전 내용입니다.

- L-IOS 전용. L-IOS Client Mode: MS Mode. Load Samples into Socket Step 2
- 관련 정책: POL-MAT-003, POL-MAT-005, POL-MAT-006
- 호출하는 화면: LI-TSS-PSI-SAM-01-03, MS_Confirm_002, MS_Alert_001, MS_Alert_010, MS_Alert_012
- 다른 프레임: 없음
- 디스크립션이 가리키지 않는 섹션: `SAM-01 플로우 (Load Samples into Socket)` ([365:278547](https://www.figma.com/design/eCzV8BJIXt1MGdKr3S4fgI/?node-id=365-278547))

## 기존 화면

### 화면 글자

- (GNB) Network Status | Instrument | T-IOS | D.A PC | Running | Event | Error | 3 | Warning | 2 | 2026-04-10 11:30 | Prepare Carrier
- (LNB) LIOS | Dashboard | Equipment | RUN | Sample | Material Setup | Group Lots | Prepare Carrier | Load Materials | Setting | Contact us | Terms & Conditions | Keira Knightley
- Load Samples into Socket
- STEP 1 | Scan the sample tube | STEP 2 | Scan the socket | STEP 3 | Insert the sample tube | STEP 4 | Confirm the socket
- Check the socket type shown on screen and prepare. / Load the socket onto the rack. / Scan the QR code on the socket.
- Next

### 사용 컴포넌트

Icon/Sample (6), Arrow/Chevron_Down (4), Description Number (3), Frame (1), Arrow/Chevron_Up (1), profile (1), Layout/Align_Right_05_Solid (1), Button/Primary_1Button_52 (1), Button/Secondary_1Button_44 (1)

### 디스크립션 (원문)

#### #. 스캔 가능 항목

- Socket
  - 해당 항목 외, 스캔 시 → MS_Alert_001 팝업 노출

#### 1. 전용 Socket 노출

- 정의 : 이전 화면(LI-TSS-PSI-SAM-01-01)에서 스캔한 sample의 전용 socket이 노출됨
- Socket 스캔
  - 정상) [LI-TSS-PSI-SAM-01-03] 화면으로 이동
    - Case 1) PK/IC socket, Standard Tube socket 스캔한 경우
      - ㄴ MS_Confirm_002 팝업 노출
  - 오류)
    - Case 1) 전용 socket 불일치한 경우
      - ㄴ MS_Alert_010 팝업 노출
    - Case 2) socket에 적재된 Sample과 검사군이 다른 경우
      - ㄴ MS_Alert_012 팝업 노출

#### 2. [Next] 버튼

- 디폴트 : 비활성화
- 스캔 시 → (2-1)과 동일하게 변경 & 다음 화면으로 이동

#### 2-1. Scan

- (패널 아래 버튼 모양 예시, 글 없음) Button/Primary_1Button_52 "Scan"

### 케이스

- 없음

### 버전 메모

- v2.1.05 update / 디스크립션 수정 항목 / - 빨간 텍스트 & 취소선 참고
