---
cid: LI-TSS-DXI-01
pair_cid:
tl_relation: 단독
title: STAT Storage
path: Load Materials > STAT Storage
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
figma: https://www.figma.com/design/eCzV8BJIXt1MGdKr3S4fgI/?node-id=365-350964
---
# LI-TSS-DXI-01 STAT Storage

> 기존 화면(작업방 `MS_Prepare Carrier(Load PCR Reagents)` 페이지, Ver 2.0)을 2026-12-03에 옮긴 것입니다. 디스크립션은 원문 그대로이며 정책 정리 전 내용입니다.

- 작업방에는 Load Materials 전용 페이지가 없고, Load Materials(DXI) 프레임 · 플로우가 `MS_Prepare Carrier(Load PCR Reagents)` 페이지에 함께 있음
- L-IOS 전용. L-IOS Client Mode: Console Mode. Sample Pre-treatment의 STAT Storage에 Sample Socket 적재 (v2.1.05 "STAT Storage 검체 Only 적재")
- 관련 정책: POL-SMP-008 (`cids`에 있음), POL-MAT-002, POL-MAT-004, POL-LOD-002, POL-LOD-003
- 호출하는 화면: LI-TSS-CMP-01 (Remove), LI-TSS-DXI (Done), MS_Confirm_024, MS_Toast_003, MS_Toast_013, MS_Toast_015, MS_Toast_018, MS_Alert_001, MS_Alert_015, MS_Alert_027, MS_Alert_028, MS_Alert_029, MS_Alert_030, MS_Alert_032
- 다른 프레임: 공통 정의 [365:351692](https://www.figma.com/design/eCzV8BJIXt1MGdKr3S4fgI/?node-id=365-351692) (LI-TSS-DXI-01~07 공통, 여기에 옮김)
- 디스크립션이 가리키지 않는 섹션: `DXI 플로우 (Load Materials)` ([365:350026](https://www.figma.com/design/eCzV8BJIXt1MGdKr3S4fgI/?node-id=365-350026))

## 기존 화면

### 화면 글자

- (GNB) Network Status | Instrument | T-IOS | D.A PC | Running | Event | Error | 3 | Warning | 2 | 2026-04-10 11:30 | Load Materials
- (LNB) LIOS | Dashboard | Equipment | RUN | Sample | Material Setup | Group Lots | Prepare Carrier | Load Materials | Setting | Contact us | Terms & Conditions | Keira Knightley
- Sample Pre-treatment (N) > STAT Storage
- Scan the barcode on the socket. / Scan the QR code on the storage slot to load. / Place the socket on the scanned location with the QR code facing right. / Repeat the action until you have loaded the required quantity. / Close the door and check the lock. / Click [Done] to go to the Load Materials manual.
- 투입할 렉단의 소모품 및 시약 바코드 스캔 & 투입 위치 바코드 스캔 이미지 & 투입 위치 안착 (4개) & 투입구 닫힘
- Number of filled slots in the storage | Remove
- 02/12 | N/M
- Done

### 사용 컴포넌트

Icon/Sample (6), Description Number (5), Arrow/Chevron_Down (4), Frame (1), Arrow/Chevron_Up (1), profile (1), Layout/Align_Right_05_Solid (1), Button/Secondary_1Button_44 (1), Button/Tertiary_1Button_28 (1)

### 디스크립션 (원문)

#### #. 데이터 저장 X & 메뉴 이탈

- MS_Confirm_024 팝업 노출
- 스캔 가능 항목
  - Socket
    - Socket 스캔 Case: 검체 적재 Socket
  - 해당 항목 외, 스캔 시 → MS_Alert_001 팝업 노출

#### 1. Socket or Storage 내부 스캔

- 정상) MS_Toast_003 노출
  - 연달아 socket 스캔한 경우 → 마지막에 스캔한 socket으로 데이터 교체
    - ㄴ MS_Toast_018 노출
  - 항목 스캔 전에 위치 먼저 스캔 시
    - ㄴ MS_Toast_013 노출
- 오류)
  - Case 1) 검체 없는 빈 socket 스캔 시
    - ㄴ MS_Alert_015 팝업 노출
  - Case 2) Storage가 열린 상태에서 다른 Storage 코드 스캔 시
    - ㄴ MS_Alert_027 팝업 노출
  - Case 3) 사용 중인 위치값 스캔 시
    - ㄴ MS_Alert_028 팝업 노출
  - Case 4) 이미 적재된 socket 스캔 시
    - ㄴ MS_Alert_029 팝업 노출
    - ㄴ 다른 모듈 storage에 적재된 항목 포함
  - Case 5) storage가 가득 찬 상태에서 새 socket 스캔 시
    - ㄴ MS_Alert_030 팝업 노출

#### 2. Number of filled slots in the storage

- 해당 Storage 적재 개수
- 디폴트 : N/M
  - 출력 : 적재된 STAT 수 / 적재 가능한 STAT 수
    - ㄴ 적재 가능한 STAT 수: 장비 DB에 따른 자동 출력
- 카운팅 조건 :
  - 투입 항목 스캔 & storage 내부 스캔 시, 카운팅 추가
    - ㄴ [LI-TSS-CMP-01] > 항목 Remove 시, 해당 항목 카운팅 차감
- (2-1) [Remove] 버튼
  - 디폴트 : 비활성화
  - 활성화 조건 : STAT 개수가 1개 이상인 경우, 활성화
  - 선택 시 → [LI-TSS-CMP-01] 팝업 노출

#### 3. [Done] 버튼

- 디폴트 : 비활성화
- 활성화 조건 : (2-1) 활성화 정의와 동일
- 선택 시 → 아래 항목 반영
  - STAT 데이터 저장
  - [LI-TSS-DXI] 화면으로 이동 & MS_Toast_015 노출
- 저장 실패 시
  - MS_Alert_032 팝업 노출
- ※ 추가 정책
  - 사용자가 물리적으로 storage unit을 닫을 경우, [Done] 선택과 동일한 액션을 가짐
    - 변경 사항 없음 or Done 비활성화에서 storage unit 닫을 경우
      - ㄴ 저장 없이 [LI-TSS-DXI] 화면 이동 & MS_Toast_015 미노출

#### 4. 모듈명

- 경로 : [LI-TSS-DXI] 화면에서 스캔한 모듈명 스캔 시, 노출
- 노출 : Common UX > Module명 표기 방식에 따름

### 세부 정의 (원문)

365:351692 "LI-TSS-DXI-01~07/ 공통정의"

- LI-TSS-DXI-01~07_ 공통정의 > 모듈 N대인 경우, Storage 스캔 시 → 모듈명 (인덱스) 타이틀 노출 예시
  - (GNB) L-IOS | Running | Instrument | T-IOS | D.A PC | Event 888 888 | 2026-04-10 10:35
  - (LNB) Dashboard | Material Setup (Group Lots, Prepare Carrier, Load Materials, Empty Waste Bin, View Trolley Info) | Test Management | Sample Tracking | Instrument | Inventory | Setting | Information | Quick Start | Run | Admin UserA01 | Shut Down
  - (타이틀) Load Materials / Sample Pre-treatment (N) > STAT Storage
  - 1 Scan the barcode on the socket. 2 Scan the QR code on the storage slot to load. 3 Place the socket on the scanned location with the QR code facing right. 4 Repeat the action until you have loaded the required quantity. 5 Close the door and check the lock. 6 Click [Done] to go to the Load Materials manual.
  - STEP 1. | STEP 2. | STEP 3. | STEP 1~3 Repeat | QR code: Right Side
  - Number of filled slots in the storage | Remove | 02/12 | 01/04 | Done

### 케이스

- 없음

### 버전 메모

- v2.1.06 update / DX storage 닫음 시, Done 버튼 기능과 동일 정의
- v2.1.05 update / 이미지 변경 건 - STAT / 정책 변경으로 인한 수정 항목 / - STAT Storage 검체 Only 적재 / 디스크립션 수정 항목 / - 빨간 텍스트 & 취소선 참고 / Alert / Confirm 업데이트 / - Alert_032 팝업 추가
- v2.1.12 update / Module index 표기
