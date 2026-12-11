---
cid: LI-TSS-DXI-05
pair_cid:
tl_relation: 단독
title: Tip/PCR Plate storage
path: Load Materials > Tip/PCR Plate storage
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
figma: https://www.figma.com/design/eCzV8BJIXt1MGdKr3S4fgI/?node-id=365-351227
---
# LI-TSS-DXI-05 Tip/PCR Plate storage

> 기존 화면(작업방 `MS_Prepare Carrier(Load PCR Reagents)` 페이지, Ver 2.0)을 2026-12-03에 옮긴 것입니다. 디스크립션은 원문 그대로이며 정책 정리 전 내용입니다.

- 작업방에는 Load Materials 전용 페이지가 없고, Load Materials(DXI) 프레임 · 플로우가 `MS_Prepare Carrier(Load PCR Reagents)` 페이지에 함께 있음
- L-IOS 전용. L-IOS Client Mode: Console Mode. PCR Setup의 1000 μL Tip Storage, 300 μL Tip Storage (1)·(2), PCR Plate Storage에 적재 (위치 스캔 없음)
- 관련 정책: POL-MAT-002, POL-MAT-004, POL-LOD-002
- 호출하는 화면: LI-TSS-DXI (Done), MS_Confirm_024, MS_Confirm_028 (Remove), MS_Toast_003, MS_Toast_015, MS_Alert_001, MS_Alert_004, MS_Alert_027, MS_Alert_029, MS_Alert_030, MS_Alert_032
- 다른 프레임: 세부 정의 [365:351992](https://www.figma.com/design/eCzV8BJIXt1MGdKr3S4fgI/?node-id=365-351992). Required Quantity 버튼 세부 정의는 LI-TSS-DXI-02, 공통 정의는 LI-TSS-DXI-01
- 취소선(제거됨): 4 "해당 ~~PCR Tip~~Tip or PCR Plate 데이터 저장"의 "PCR Tip"
- 디스크립션이 가리키지 않는 섹션: `DXI 플로우 (Load Materials)` ([365:350026](https://www.figma.com/design/eCzV8BJIXt1MGdKr3S4fgI/?node-id=365-350026))

## 기존 화면

### 화면 글자

- (GNB) Network Status | Instrument | T-IOS | D.A PC | Running | Event | Error | 3 | Warning | 2 | 2026-04-10 11:30 | Load Materials
- (LNB) LIOS | Dashboard | Equipment | RUN | Sample | Material Setup | Group Lots | Prepare Carrier | Load Materials | Setting | Contact us | Terms & Conditions | Keira Knightley
- Check required quantities for each module. | Required Quantity (Accordion)
- PCR Setup (N) > 1000 μL Tip Storage
- Scan the barcode of the 1000 μL Tip. / Insert the 1000 μL Tip into the storage with the barcode facing right. / Repeat the action until you have loaded the required quantity. / Close the door and check the lock. / Click [Done] to go to the Load Materials manual.
- Number of filled slots in the storage | Remove
- 02/12 | N/M
- Done

### 사용 컴포넌트

Description Number (8), Icon/Sample (6), Arrow/Chevron_Down (4), Frame (1), Accordion (1), Tool Tip/Default (1), Arrow/Chevron_Up (1), Interface/Lock_Off_Outlined (1), profile (1), Layout/Align_Right_05_Solid (1), Button/Secondary_1Button_44 (1), Button/Tertiary_1Button_28 (1)

### 디스크립션 (원문)

#### #. 데이터 저장 X & 메뉴 이탈

- MS_Confirm_024 팝업 노출
- 스캔 가능 항목
  - PCR Setup 입고 시, 스캔 항목 (세부정의 참고)
  - 해당 항목 외, 스캔 시 → MS_Alert_001 팝업 노출

#### 1. Storage Title

- 정의 : [LI-TSS-DXI] 화면에서 스캔한 storage unit 명칭 출력
  - 아래 출력 정의 참고
- 노출 : Common UX > Module명 표기 방식에 따름
- (1-1), (1-2) 메뉴얼 출력 정의
  - 정의 : Storage unit의 UI 명칭 출력
    - 아래 출력 정의 참고

#### 2. Tip or PCR Plate 스캔

- 정상) ③ 카운팅 추가 & MS_Toast_003 노출
- 오류)
  - Case 1) 폐기된 소모품/시약 스캔 시
    - ㄴ MS_Alert_004 팝업 노출
  - Case 2) Storage가 열린 상태에서 다른 Storage 코드 스캔 시
    - ㄴ MS_Alert_027 팝업 노출
  - Case 3) 이미 적재된 항목 스캔 시
    - ㄴ MS_Alert_029 팝업 노출
    - ㄴ 다른 모듈 storage에 적재된 항목 포함
  - Case 4) storage가 가득 찬 상태에서 새 항목 스캔 시
    - ㄴ MS_Alert_030 팝업 노출

#### 3. Number of filled slots in the storage

- 해당 Storage 적재 개수
- 디폴트 :
  - Tip storage : N/M
  - PCR Plate Storage : N/M
    - ㄴ 출력 : 적재된 시약 수 / 적재 가능한 시약 수
    - ㄴ 적재 가능한 시약 수: 장비 DB에 따른 자동 출력
- 카운팅 조건 :
  - Tip or PCR Plate 스캔 시, 카운팅 추가
    - ㄴ Remove 시, 모든 항목 카운팅 차감
- (3-1) [Remove] 버튼
  - 디폴트 : 비활성화
  - 활성화 조건 : PCR Tip or PCR Plate의 적재된 시약 수가 1 이상인 경우, 활성화
  - 선택 시 → MS_Confirm_028 팝업 노출

#### 4. [Done] 버튼

- 디폴트 : 비활성화
- 활성화 조건 : (3-1) 활성화 정의와 동일
- 선택 시 → 아래 항목 반영
  - 해당 ~~PCR Tip~~Tip or PCR Plate 데이터 저장
  - [LI-TSS-DXI] 화면으로 이동 & MS_Toast_015 노출
- 저장 실패 시
  - MS_Alert_032 팝업 노출
- ※ 추가 정책
  - 사용자가 물리적으로 storage unit을 닫을 경우, [Done] 선택과 동일한 액션을 가짐
    - 변경 사항 없음 or Done 비활성화에서 storage unit 닫을 경우
      - ㄴ 저장 없이 [LI-TSS-DXI] 화면 이동 & MS_Toast_015 미노출

#### 5. [Required Quantity] 버튼

- 디폴트: Accordion 닫힘
- 선택 시 → Accordion 펼침
- 관련 정의 및 노출 항목 → Required Quantity 버튼 기능 정의 참고

### 세부 정의 (원문)

365:351992 "LI-TSS-DXI-05 / 세부정의"

- PCR Setup 노출 이미지 CASE 정의
  - Tip storage 스캔 시, 노출 이미지
  - PCR Plate Storage 스캔 시, 노출 이미지
- PCR Setup 출력명 정의

| Stoage Unit 명 | PCR Setup 입고 시, 스캔 항목 |
| --- | --- |
| 1000 μL Tip Storage | 1000 μL Tip |
| 300 μL Tip Storage(1) | 300 μL Tip |
| 300 μL Tip Storage(2) | 300 μL Tip |
| PCR Plate Storage | PCR Plate |

### 케이스

- 없음

### 버전 메모

- v2.1.05 update / 디스크립션 수정 항목 / - 빨간 텍스트 & 취소선 참고
- v2.1.06 update / DX storage 닫음 시, Done 버튼 기능과 동일 정의
- v2.1.12 update / DX 필요수량 추가 / Module index 표기
