---
cid: LI-TSS-WBM
pair_cid:
tl_relation: 단독
title: Empty Waste Bin
path: Material Setup > Empty Waste Bin
type: Page
version: 2.1
date: 2026-06-15
author: BREX
client_mode: [Console Mode]
user_type: [Service, Admin, User]
policies: []
rules_version:
provisional: []
flags: []
source: asis
figma: https://www.figma.com/design/eCzV8BJIXt1MGdKr3S4fgI/?node-id=365-270298
---
# LI-TSS-WBM Empty Waste Bin

> 기존 화면(작업방 `MS_Empty Waste Bin` 페이지, Ver 2.1)을 2026-12-03에 옮긴 것입니다. 디스크립션은 원문 그대로이며 정책 정리 전 내용입니다.

- 패널의 경로 칸은 「TSS > Empty Waste Bin」 (TSS는 Material Setup의 CID 약어라 path는 그대로 둠)
- L-IOS 전용. L-IOS Client Mode: Console Mode. 장비 배치도에서 Door·Storage를 열고 [Confirm Empty]로 LI-TSS-WBM-P를 엶
- 관련 정책: POL-MAT-001, POL-LOD-005
- 호출하는 화면: LI-INS-01-P (Door control), LI-TSS-WBM-P, MS_Toast_017, MS_Alert_001, MS_Alert_026, MS_Alert_027
- 주 프레임: "표준형_로체시스템즈" 줄 365:270298
- 다른 프레임: [365:270515](https://www.figma.com/design/eCzV8BJIXt1MGdKr3S4fgI/?node-id=365-270515) "맞춤형_단디메카(재단용)" 줄 (디스크립션 같음, 배치도의 Unlock·QR 개수만 다름 - Unlock 2개 | QR 5개)
- 진행상태: "SB-Update : 2026.09.28(컨펌 완료)"

## 기존 화면

### 화면 글자

- (GNB) Network Status | Instrument | T-IOS | D.A PC | Running | Event | Error | 3 | Warning | 2 | 2026-04-10 11:30 | Empty Waste Bin
- (LNB) LIOS | Dashboard | Equipment | RUN | Sample | Material Setup | Group Lots | Prepare Carrier | Load Materials | Empty Waste Bin | Setting | Contact us | Terms & Conditions | Keira Knightley
- Select the unit to empty the Waste Bin. | Please scan the QR code in area.
- View guide
- (범례) Unlock | QR code - Touch the green area to open the module door. / Scan the blue area to open the storage unit.
- (장비 배치도) Sample Storage | Consumable Storage | Sample Pre-treatment | High-throughput Extraction | Flexible Extraction | PCR Setup | Plate Sealing | Universal PCR
- (배치도 위) Unlock 3개 | QR 4개
- (Toast) The scanned storage unit has been opened.
- Empty the Waste Bin, then press [Waste Bin] to confirm. | Confirm Empty

### 사용 컴포넌트

Tool Tip/Default (8), Icon/Sample (6), Arrow/Chevron_Down (4), Description Number (4), Interface/Setting_fill (3), Interface/Info_Circle_Solid (1), Button/Primary_1Button_52 (1), Frame (1), Arrow/Chevron_Up (1), profile (1), Layout/Align_Right_05_Solid (1), Toast (1)

### 디스크립션 (원문)

#### 1. Door 영역 선택 시

- [LI-INS-01-P] 노출
  - 정의: 관련 기능 Instrument > [LI-INS-01-P] 정의에 따름
- QR code 영역 스캔 시
  - 정상: 해당 Storage unit 열림 & (1-1) MS_Toast_017 노출
  - 오류)
    - Case 1) storage QR 외 코드 스캔 시
      - ㄴ MS_Alert_001 팝업 노출
    - Case 2) DX storage 스캔 시, Storage 내부에서 소모품 및 시약이 이동 중인 경우
      - ㄴ MS_Alert_026 팝업 노출
      - ㄴ 세부 판단 기준은 장비 내부 로직에 따름
    - Case 3) storage가 열린 상태에서 다른 storage QR 스캔 시
      - ㄴ MS_Alert_027 팝업 노출

#### 2. QR code 툴팁

- 선택 시 → 툴팁 메세지 & 이미지 노출

#### 3. Waste Bin 버튼

- 선택 시 → [LI-TSS-WBM-P] 팝업 노출

### 케이스

- 맞춤형_단디메카(재단용): 365:270515

### 버전 메모

- v2.1.06 update / Empty Waste Bin 메뉴 추가
