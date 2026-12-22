---
cid: LI-TSS-PSI-LCR-01-03-01
pair_cid:
tl_relation: 단독
title: STEP 1. Guide
path: Load materials > STEP 1. Guide
type: Popup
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
figma: https://www.figma.com/design/eCzV8BJIXt1MGdKr3S4fgI/?node-id=365-295877
---
# LI-TSS-PSI-LCR-01-03-01 STEP 1. Guide

> 기존 화면(작업방 `MS_Prepare Carrier(Load consumables and reagents into trolley)` 페이지, Ver 2.0)을 2026-12-03에 옮긴 것입니다. 디스크립션은 원문 그대로이며 정책 정리 전 내용입니다.

- L-IOS 전용. L-IOS Client Mode: Console Mode. LI-TSS-PSI-LCR-01-03의 [Step 1. Guide] 또는 데이터 없는 Socket/Frame 스캔 시 자동으로 여는 안내 Popup (Standard Tube Guide, Tub Guide 2장). 팝업이 열린 채 스캔을 받음
- 관련 정책: POL-MAT-007
- 호출하는 화면: MS_Toast_003, MS_Toast_010, MS_Toast_011, MS_Confirm_027, MS_Alert_003, MS_Alert_004
- 다른 프레임: 세부 정의 [365:296734](https://www.figma.com/design/eCzV8BJIXt1MGdKr3S4fgI/?node-id=365-296734) (Tub Guide)
- 디스크립션이 가리키지 않는 섹션: `LCR-01 플로우 (Load Consumables and Reagents into Tray)` ([365:296419](https://www.figma.com/design/eCzV8BJIXt1MGdKr3S4fgI/?node-id=365-296419))

## 기존 화면

### 화면 글자

- (GNB · LNB는 LI-TSS-PSI-LCR-01-03과 같음, Dim 뒤)
- STEP 1. Guide
- Standard Tube
- (1) Load the socket onto the rack, then scan the socket QR code. (2) Scan the code of any loaded Standard Tube. (3) Close this pop-up and proceed to Step 2.
- [<] | [>]
- Remove (팝업 아래 버튼 글자 원문 그대로)

### 사용 컴포넌트

layout/spacing (7), Icon/Sample (6), Arrow/Chevron_Down (4), Popup/Data Popup (2), Description Number (2), Popup/Item_Medium_Header/Title+close (1), Interface/Close (1), Arrow/Chevron_Left (1), Arrow/Chevron_Right (1), Popup Button/One Button (1), Box Button (1), Arrow/Chevron_Up (1), profile (1), Layout/Align_Right_05_Solid (1)

### 디스크립션 (원문)

#### #. STEP 1. Guide 팝업

- 디폴트 : Standard Tube 노출
- 스캔 항목
  - G10 socket, Standard Tube, Tub, Tub Frame
  - 빈 socket: 적재할 Standard Tube 중 대표 1개
  - 빈 frame: 적재할 Tub
- 정상) 스캔 시 → 팝업 유지 & MS_Toast_003 노출
  - 팝업이 열린 채 Tray slot 스캔 시 팝업 닫힘
  - Socket 스캔 & 다른 항목 스캔 시, MS_Toast_010 노출
  - Frame 스캔 & 다른 항목 스캔 시, MS_Toast_011 노출
  - Trolley 선택 & 대표 Standard Tube·Tub가 필요 항목 외인 경우
    - ㄴ MS_Confirm_027 팝업 노출
- 오류)
  - Case 1) 유효기간이 만료된 시약 스캔
    - ㄴ MS_Alert_003 팝업 노출
  - Case 2) 폐기된 소모품/시약 스캔
    - ㄴ MS_Alert_004 팝업 노출

#### 1. [<] 버튼

- 디폴트 : 비활성화
- 활성화 조건 : ② 버튼 선택 시, 활성화
- ※ 단, Tub guide에서 버튼 선택 시 → Standard Tube Guide 노출

#### 2. [>] 버튼

- 디폴트 : 활성화
- 비활성화 조건 : ② 버튼 선택 시, 비활성화
  - 선택 시 → Tub Guide 노출 (STEP 1. Guide 노출 케이스 참고)

### 세부 정의 (원문)

365:296734 "LI-TSS-PSI-LCR-01-03-01 / 세부정의"

- STEP 1. Guide 노출 케이스
- Tub Guide 노출 케이스
  - STEP 1. Guide / Tub
  - 1 Load the Tub frame onto the rack, then scan the Tub frame QR code.
  - 2 Scan the Tub QR code.
  - 3 Insert the Cap and Tub into the Tub frame as shown on the screen.
  - 4 Close this pop-up and proceed to Step 2.
  - Remove (버튼 글자 원문 그대로)

### 케이스

- Tub Guide: 세부 정의 365:296734

### 버전 메모

- 없음
