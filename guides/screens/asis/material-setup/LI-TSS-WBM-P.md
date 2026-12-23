---
cid: LI-TSS-WBM-P
pair_cid:
tl_relation: 단독
title: Confirm Empty
path: Empty Waste Bin > Confirm Empty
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
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/?node-id=7152-340783
---
# LI-TSS-WBM-P Confirm Empty

> 기존 화면(작업방 `Page 70` 페이지, Ver 2.0)을 2026-12-23에 옮긴 것입니다. 디스크립션은 원문 그대로이며 정책 정리 전 내용입니다.

- L-IOS 전용. L-IOS Client Mode: Console Mode. LI-TSS-WBM의 [Confirm Empty]로 여는 Popup. Module별 Waste Bin·Liquid Waste Bottle을 비웠음을 확인해 적재율을 리셋
- 관련 정책: POL-LOD-005
- 호출하는 화면: MS_Confirm_025, MS_Alert_032
- 주 프레임: "표준형_로체시스템즈" 줄 7152:340783 (Confirm Empty Popup)
- 다른 프레임: `LI-TSS-WBM-P / 세부정의` [7152:341688](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/?node-id=7152-341688) - [Confirm Empty] 버튼 선택 시 MS_Confirm_025 팝업 (아래 「세부 정의」)
- 같은 자리의 Door Control 팝업 프레임 2개는 `LI-INS-01-P` 이름([7152:341077](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/?node-id=7152-341077) · [7152:341384](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/?node-id=7152-341384))이라 여기에 넣지 않음 (`instrument/LI-INS-01-P.md`의 「Empty Waste Bin 진입」)

## 기존 화면

### 화면 글자

- Confirm Empty
- Sample Pre-treatment (드롭다운) | Confirm All Empty
- Sample Pre-treatment (1): Waste Bin (Upper) | Confirm Empty / Liquid Waste Bottle (Upper) | Confirm Empty / Waste Bin (Lower) | Confirm Empty / Liquid Waste Bottle (Lower) | Confirm Empty
- Sample Pre-treatment (2), Sample Pre-treatment (3): Waste Bin (Upper) | Liquid Waste Bottle (Upper) | Waste Bin (Lower) (보이는 줄, 스크롤)
- (뒤 화면 LI-TSS-WBM 글자는 생략)

### 사용 컴포넌트

Button/Tertiary_1Button_36 (10), Tool Tip/Default (8), Icon/Sample (6), Interface/Setting_fill (4), Arrow/Chevron_Down (4), Divider (4), Description Number (4), Popup/Data Popup (2), layout/spacing (2), Interface/Info_Circle_Solid (1), Button/Primary_1Button_52 (1), Frame (1), Arrow/Chevron_Up (1), profile (1), Layout/Align_Right_05_Solid (1), Dropdown 48/Default (1), Button/Secondary_1Button_48 (1), System/Scroll Fog (1)

### 디스크립션 (원문)

#### 1. 모듈 항목 드롭다운

- 선택 시, 아래 모듈 노출
  - All
  - Sample Pre-treatment
  - High-throughput Extraction
  - Flexible Extraction
  - PCR Setup
  - Plate Sealing
  - Universal PCR
- 정렬 : 위 모듈 노출순으로 정렬
  - 단, 선택값이 있을 경우, 선택값이 최상단 위치

#### 2. Confirm All Empty 버튼

- 선택 시 → MS_Confirm_025 팝업 노출
  - OK 선택 시, 아래 정의에 따름
    - ㄴ 활성화된 모든 Confirm Empty 버튼 비활성화
    - ㄴ 폐기함 리셋 & 팝업 닫힘
- 저장 실패 시
  - MS_Alert_032 팝업 노출

#### 3. 목록

- 노출 : ① 드롭다운에서 선택된 모듈의 인덱스 모두 노출
- 정렬 : 모듈 인덱스 오름차순 정렬

#### 4. Confirm Empty 버튼

- 선택 시 → MS_Confirm_025 팝업 노출
  - OK 선택 시 → 해당 폐기함 리셋
- 저장 실패 시
  - MS_Alert_032 팝업 노출

### 세부 정의 (원문)

`LI-TSS-WBM-P / 세부정의` (7152:341688)

- Confirm Empty 팝업 > [Confirm Empty] 버튼 선택 시, MS_Confirm_025 팝업 노출
  - (팝업) Confirm Waste Bin/Bottle emptied? / Confirm emptied. Fill level will reset to 0%. / Cancel | OK

### 케이스

- 없음

### 버전 메모

- v2.1.06 update / Empty Waste Bin 메뉴 추가
