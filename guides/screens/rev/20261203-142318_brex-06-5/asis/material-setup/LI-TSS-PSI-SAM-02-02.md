---
cid: LI-TSS-PSI-SAM-02-02
pair_cid:
tl_relation: 단독
title: Scan loaded socket
path: Load Samples into Trolley > Load Socket into Tray > Scan loaded socket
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
figma: https://www.figma.com/design/eCzV8BJIXt1MGdKr3S4fgI/?node-id=365-280003
---
# LI-TSS-PSI-SAM-02-02 Scan loaded socket

> 기존 화면(작업방 `MS_Prepare Carrier(Load Samples into Trolley)` 페이지, Ver 2.0)을 2026-12-03에 옮긴 것입니다. 디스크립션은 원문 그대로이며 정책 정리 전 내용입니다.

- L-IOS 전용. L-IOS Client Mode: MS Mode. Load Socket into Tray Step 2 (Socket 스캔 → Tray slot 스캔)
- 관련 정책: POL-MAT-002, POL-MAT-003, POL-MAT-004, POL-MAT-005, POL-MAT-006
- 호출하는 화면: LI-TSS-CMP-01 (Remove), LI-TSS-PSI-SAM-02-03, MS_Toast_003, MS_Toast_005, MS_Toast_018, MS_Confirm_004, MS_Confirm_005, MS_Alert_001, MS_Alert_015, MS_Alert_016, MS_Alert_032
- 다른 프레임: 없음
- 디스크립션이 가리키지 않는 섹션: `SAM-02 플로우 (Load Socket into Tray)` ([365:278802](https://www.figma.com/design/eCzV8BJIXt1MGdKr3S4fgI/?node-id=365-278802))

## 기존 화면

### 화면 글자

- (GNB) Network Status | Instrument | T-IOS | D.A PC | Running | Event | Error | 3 | Warning | 2 | 2026-04-10 11:30 | Prepare Carrier
- (LNB) LIOS | Dashboard | Equipment | RUN | Sample | Material Setup | Group Lots | Prepare Carrier | Load Materials | Setting | Contact us | Terms & Conditions | Keira Knightley
- Load Socket into Tray
- STEP 1 | Scan the tray | STEP 2 | Scan loaded socket | STEP 3 | Confirm the tray
- Scan the QR code on the socket loaded with the sample. / Scan the QR code on the tray slot to load. / Place the socket on the tray with the QR code facing right. / Repeat the action until you have loaded the required quantity. / If you proceed to the next screen while a tray remains empty, / click the [Done] button below.
- Number of filled slots in the tray | Remove
- 00/10
- Done

### 사용 컴포넌트

Icon/Sample (6), Arrow/Chevron_Down (4), Description Number (4), Device&Electronic/Repeat (1), Frame (1), Arrow/Chevron_Up (1), profile (1), Layout/Align_Right_05_Solid (1), Button/Secondary_1Button_44 (1), Button/Tertiary_1Button_28 (1)

### 디스크립션 (원문)

#### #. 스캔 가능 항목

- Socket, Tray slot
  - 해당 항목 외, 스캔 시 → MS_Alert_001 팝업 노출

#### 1. Socket or Tray slot 스캔

- MS_Toast_003 노출
  - 연달아 socket 스캔한 경우 → 마지막에 스캔한 socket으로 데이터 교체
    - ㄴ MS_Toast_018 노출
- socket보다 Tray slot를 먼저 스캔한 경우
  - MS_Toast_005 노출
- 정상)
  - Case 1) 이미 Tray에 적재된 socket을 스캔한 경우
    - ㄴ MS_Confirm_004 팝업 노출
  - Case 2) 이미 socket이 있는 Tray slot를 스캔한 경우
    - ㄴ MS_Confirm_005 팝업 노출
- 오류)
  - Case 1) PK/IC Tube 또는 Standard Tube가 적재된 socket 스캔한 경우
    - ㄴ MS_Alert_001 팝업 노출
  - Case 2) 검체가 없는 socket을 스캔한 경우
    - ㄴ MS_Alert_015 팝업 노출
  - Case 3) 작업 중인 tray 외, 다른 tray의 slot 스캔한 경우
    - ㄴ MS_Alert_016 팝업 노출

#### 2. Number of filled slots in the tray

- 적재한 Socket 개수
  - 디폴트 : 0/10
  - 출력 : 스캔한 tray slot 수 / 적재 가능한 tray slot 개수
  - 카운팅 조건 :
    - Socket 스캔 & Tray 내부 스캔 시, 카운팅 추가
    - ㄴ [LI-TSS-CMP-01] > 항목 Remove 시, 해당 항목 카운팅 차감
- (2-1) [Remove] 버튼
  - 디폴트 : 비활성화
  - 활성화 조건 : 스캔한 tray slot 수 1개 이상 시, 활성화
  - 선택 시 → [LI-TSS-CMP-01] 팝업 노출

#### 3. [Done] 버튼

- 디폴트 : 비활성화
- 활성화 조건 : (2-1) 활성화 정의와 동일
- 선택 시 → 아래 항목 반영
  - Tray & 하위 Socket 데이터 저장
  - [LI-TSS-PSI-SAM-02-03] 화면으로 이동
- 저장 실패 시
  - MS_Alert_032 팝업 노출

### 케이스

- 없음

### 버전 메모

- v2.1.05 update / 디스크립션 수정 항목 / - 빨간 텍스트 & 취소선 참고
