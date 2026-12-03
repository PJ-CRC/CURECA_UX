---
cid: LI-TSS-PSI-SAM-01-03
pair_cid:
tl_relation: 단독
title: Insert the sample tube
path: Load Samples into Trolley > Load Samples into Socket > Insert the sample tube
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
figma: https://www.figma.com/design/eCzV8BJIXt1MGdKr3S4fgI/?node-id=365-279841
---
# LI-TSS-PSI-SAM-01-03 Insert the sample tube

> 기존 화면(작업방 `MS_Prepare Carrier(Load Samples into Trolley)` 페이지, Ver 2.0)을 2026-12-03에 옮긴 것입니다. 디스크립션은 원문 그대로이며 정책 정리 전 내용입니다.

- L-IOS 전용. L-IOS Client Mode: MS Mode. Load Samples into Socket Step 3 (하이라이트된 Hole에 Sample 적재)
- 관련 정책: POL-MAT-002, POL-MAT-003, POL-MAT-004, POL-MAT-005, POL-MAT-006
- 호출하는 화면: LI-TSS-CMP-01 (Remove), LI-TSS-PSI-SAM-01-04, MS_Confirm_001, MS_Alert_001, MS_Alert_007, MS_Alert_008, MS_Alert_009, MS_Alert_011, MS_Alert_012, MS_Alert_013, MS_Alert_014, MS_Alert_032
- 다른 프레임: 없음
- 디스크립션이 가리키지 않는 섹션: `SAM-01 플로우 (Load Samples into Socket)` ([365:278547](https://www.figma.com/design/eCzV8BJIXt1MGdKr3S4fgI/?node-id=365-278547))

## 기존 화면

### 화면 글자

- (GNB) Network Status | Instrument | T-IOS | D.A PC | Running | Event | Error | 3 | Warning | 2 | 2026-04-10 11:30 | Prepare Carrier
- (LNB) LIOS | Dashboard | Equipment | RUN | Sample | Material Setup | Group Lots | Prepare Carrier | Load Materials | Setting | Contact us | Terms & Conditions | Keira Knightley
- Load Samples into Socket
- STEP 1 | Scan the sample tube | STEP 2 | Scan the socket | STEP 3 | Insert the sample tube | STEP 4 | Confirm the socket
- Scan the barcode on the sample tube. / Insert the sample into the highlighted hole shown on the screen. / Scan the barcode of another sample compatible with this socket, then insert it into the highlighted hole. / Repeat the action until you have loaded the required quantity. / When sample loading is complete, click the [Done] button below.
- Sample Tube ID | [ ST0000001 ]
- Number of filled holes / in the socket | Remove
- 00/12
- Done

### 사용 컴포넌트

Icon/Sample (6), Description Number (5), Arrow/Chevron_Down (4), Frame (1), Button/Tertiary_1Button_28 (1), Arrow/Chevron_Up (1), profile (1), Layout/Align_Right_05_Solid (1), Button/Secondary_1Button_44 (1)

### 디스크립션 (원문)

#### #. 스캔 가능 항목

- Sample tube
  - 해당 항목 외, 스캔 시 → MS_Alert_001 팝업 노출 (socket 포함)

#### 1. Samples 스캔

- 정상) Samples 삽입할 Hole 변경 & ② 카운팅 추가
  - Case 1) 다른 socket에 적재된 Sample 스캔
    - ㄴ MS_Confirm_001 팝업 노출
    - ㄴ SAM-01-01, 01-04에서 OK한 tube는 미노출
- 오류 1) Sample 스캔 시
  - Case 1) 검사 오더 미등록 Sample 스캔
    - ㄴ MS_Alert_007 팝업 노출
  - Case 2) 취소된 검사의 Sample 스캔
    - ㄴ MS_Alert_008 팝업 노출
  - Case 3) Tube setting에 등록되지 않은 Sample 스캔 시
    - ㄴ MS_Alert_009 팝업 노출
  - Case 4) socket의 모든 slot이 가득 찬 상태에서 새 Sample tube를 스캔한 경우
    - ㄴ MS_Alert_011 팝업 노출
  - Case 5) 스캔한 samples이 동일 검사군이 아닌 경우
    - ㄴ MS_Alert_012 팝업 노출
  - Case 6) 스캔한 samples이 해당 socket과 맞지 않는 경우
    - ㄴ MS_Alert_013 팝업 노출
  - Case 7) 현재 socket에 이미 적재된 sample을 다시 스캔한 경우
    - ㄴ MS_Alert_014 팝업 노출

#### 2. Number of filled holes in the socket

- 적재한 Sample 개수
  - 디폴트 : 0/N
  - 출력 : 스캔한 sample 수 / 적재 가능한 socket hole 개수
    - ㄴ 적재 가능한 socket hole 개수 : socket type에 따라 수치 변경
  - 카운팅 조건 :
    - Sample 스캔 시, 카운팅 추가
    - ㄴ [LI-TSS-CMP-01] > 항목 Remove 시, 해당 항목 카운팅 차감
  - N 최대 개수 :
    - G10 Socket : 48
    - G20 Socket : 24
    - G30 Socket : 12
    - G40 / G41 Socket : 6
    - G50 Socket : 4
- (2-1) [Remove] 버튼
  - 디폴트 : 비활성화
  - 활성화 조건 : 스캔한 sample 수 1개 이상 시, 활성화
  - 선택 시 → [LI-TSS-CMP-01] 팝업 노출

#### 3. [Done] 버튼

- 디폴트 : 비활성화
- 활성화 조건 : (2-1) 활성화 정의와 동일
- 선택 시 :
  - 정상) 아래 항목 반영
    - ㄴ Socket & 하위 Samples 데이터 저장
    - ㄴ [LI-TSS-PSI-SAM-01-04] 화면으로 이동
- 저장 실패 시
  - MS_Alert_032 팝업 노출

### 케이스

- 없음

### 버전 메모

- v2.1.06 update / G40 socket 명칭 변경 / - G41 → G40, G42 → G41
- v2.1.05 update / Alert / Confirm 업데이트 / - Alert_033 팝업 추가
