---
cid: LI-TSS-PSI-PKI-03
pair_cid:
tl_relation: 단독
title: Scan the PK/IC Tube
path: Load PK/IC Tubes > Scan the PK/IC Tube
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
figma: https://www.figma.com/design/eCzV8BJIXt1MGdKr3S4fgI/?node-id=365-316454
---
# LI-TSS-PSI-PKI-03 Scan the PK/IC Tube

> 기존 화면(작업방 `MS_Prepare Carrier(Load PK/IC Tubes)` 페이지, Ver 2.0)을 2026-12-03에 옮긴 것입니다. 디스크립션은 원문 그대로이며 정책 정리 전 내용입니다.

- L-IOS 전용. L-IOS Client Mode: Console Mode. Load PK/IC Tubes Step 3 (하이라이트된 slot에 PK/IC tube 적재)
- 관련 정책: POL-MAT-002, POL-MAT-003, POL-MAT-004, POL-MAT-005, POL-MAT-008
- 호출하는 화면: LI-TSS-CMP-01 (Remove), LI-TSS-PSI-PKI-04, MS_Confirm_024, MS_Confirm_014, MS_Confirm_027, MS_Alert_001, MS_Alert_003, MS_Alert_004, MS_Alert_011, MS_Alert_014, MS_Alert_024, MS_Alert_032
- 다른 프레임: 세부 정의 [365:316187](https://www.figma.com/design/eCzV8BJIXt1MGdKr3S4fgI/?node-id=365-316187) (LI-TSS-PSI-01 [Skip] Case)
- 디스크립션이 가리키지 않는 섹션: `PKI 플로우 (Load PK/IC Tubes)` ([365:315272](https://www.figma.com/design/eCzV8BJIXt1MGdKr3S4fgI/?node-id=365-315272))

## 기존 화면

### 화면 글자

- (GNB) Network Status | Instrument | T-IOS | D.A PC | Running | Event | Error | 3 | Warning | 2 | 2026-04-10 11:30 | Prepare Carrier
- (LNB) LIOS | Dashboard | Equipment | RUN | Sample | Material Setup | Group Lots | Prepare Carrier | Load Materials | Setting | Contact us | Terms & Conditions | Keira Knightley
- Load PK/IC Tubes
- STEP 1 | Check the PK/IC Tube | STEP 2 | Scan the socket | STEP 3 | Scan the PK/IC Tube | STEP 4 | Confirm the socket
- Scan PK or IC Tubes registered in 'Lot grouping'. / Load the scanned tube into the highlighted slot. / Repeat the action until you have loaded the required quantity. / If you proceed to the next screen while a socket remains empty, click the [Done] button below.
- (Socket 그림) PK | IC
- Required Quantity | Remove
- PK Tube | IC Tube: PK Tube 00/48 | RP-V IC 00/48 | PB IC 00/48 | GI-BP IC 00/48
- (스크롤 영역) LB Tub (Prep) 00/05 | ASL Standard Tube 03/05 | LB DWP 00/05 | PBS Tub 00/05
- Done

### 사용 컴포넌트

Icon/Sample (6), Description Number (4), Arrow/Chevron_Down (4), Frame (1), Arrow/Chevron_Up (1), profile (1), Layout/Align_Right_05_Solid (1), Button/Secondary_1Button_44 (1), Button/Tertiary_1Button_28 (1), layout/spacing (1), Divider (1)

### 디스크립션 (원문)

#### #. 데이터 저장 X & 메뉴 이탈

- MS_Confirm_024 팝업 노출
- 스캔 가능 항목
  - PK/IC Tube
    - 해당 항목 외, 스캔 시 → MS_Alert_001 팝업 노출 (socket 포함)

#### 1. PK/IC Tube 스캔

- 정상) 해당 PK or IC ② 카운팅 추가
  - Case 1) 다른 socket에 적재된 PK/IC Tube 스캔 시
    - ㄴ MS_Confirm_014 팝업 노출
  - Case 2) Trolley 선택 & 필요 항목 외 PK/IC Tube 스캔
    - ㄴ MS_Confirm_027 팝업 노출
    - ㄴ Case 1인 경우, MS_Confirm_014 → 027 순서로 연속 노출
- 오류)
  - Case 1) 유효기간이 만료된 PK/IC Tube 스캔
    - ㄴ MS_Alert_003 팝업 노출
  - Case 2) 폐기된 PK/IC Tube 스캔
    - ㄴ MS_Alert_004 팝업 노출
  - Case 3) socket의 slot이 가득 찬 상태에서 새 PK/IC Tube를 스캔한 경우
    - ㄴ MS_Alert_011 팝업 노출
  - Case 4) 이미 적재된 PK/IC Tube 재스캔
    - ㄴ MS_Alert_014 팝업 노출
  - Case 5) Lot 구성하지 않은 항목인 경우
    - ㄴ MS_Alert_024 팝업 노출

#### 2. Required Quantity

- 노출정의 :
  - [LI-TSS-PSI-01] > trolley 선택 시, 노출
  - [LI-TSS-PSI-01] > [Skip] 버튼 선택 시 → 아래 세부정의 노출 Case 참고
- PK/ IC Tube 개수
  - 디폴트 : 0/M
    - ㄴ 출력 : 스캔한 PK or IC Tube 수 / 필요 적재 항목 수
    - ㄴ 필요 적재 항목 수 → [LI-TSS-PSI-01] > trolley 선택에 따라 수치 변경
  - 필요 수량 초과 스캔 시 그대로 표기 → ex) 06/05
  - 필요 항목 외 적재 항목은 'NN/-' 표기 → ex) 03/-
- 카운팅 조건 :
  - PK/IC Tube 스캔 시, 카운팅 추가
    - ㄴ [LI-TSS-CMP-01] > 항목 Remove 시, 해당 항목 카운팅 차감
- (2-1) [Remove] 버튼
  - 디폴트 : 비활성화
  - 활성화 조건 : 스캔한 PK/IC Tube 수 1개 이상 시, 활성화
  - 선택 시 → [LI-TSS-CMP-01] 팝업 노출

#### 3. [Done] 버튼

- 디폴트 : 비활성화
- 활성화 조건 : (2-1) 활성화 조건과 동일
- 선택 시 → 아래 항목 반영
  - Socket & 하위 PK/IC Tube 데이터 저장
  - [LI-TSS-PSI-PKI-04] 화면으로 이동
- 저장 실패 시
  - MS_Alert_032 팝업 노출

### 세부 정의 (원문)

365:316187 "LI-TSS-PSI-PKI-03/ 세부정의" (화면 정보 Ver 2.0, 2026.06.15, BREX)

- [LI-TSS-PSI-01] > [Skip] 버튼 선택 시, 노출 CASE 정의
  - (화면) Required Quantity 대신 "Number of filled holes in the socket" (02/12, 00/48) | Remove | Done
  - (안내 문구) "… If you proceed to the next screen while a socket remains empty, click the [Done] button below."
  - 1 PK/IC Tube 스캔: 정의 및 스캔 정상 or 오류 Case 위와 동일
    - (1-1) PK/ IC Tube 개수: 디폴트 : 0/48. 스캔한 PK or IC Tube 수 / 적재 가능한 Socket hole 개수. 카운팅 조건 : PK or IC Tube 스캔 시, 카운팅 추가

### 케이스

- [Skip] Case: 세부 정의 365:316187

### 버전 메모

- 없음
