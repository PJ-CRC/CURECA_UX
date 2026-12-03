---
cid: LI-TSS-LTG-02-02
pair_cid:
tl_relation: 단독
title: Scan the reagents
path: IC reagent Setup > Group PCR Reagent Kit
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
figma: https://www.figma.com/design/eCzV8BJIXt1MGdKr3S4fgI/?node-id=365-260035
---
# LI-TSS-LTG-02-02 Scan the reagents

> 기존 화면(작업방 `MS_Group Lots` 페이지, Ver 2.0)을 2026-12-03에 옮긴 것입니다. 디스크립션은 원문 그대로이며 정책 정리 전 내용입니다.

- L-IOS 전용. L-IOS Client Mode: Console Mode. Group PCR Reagent Kit Step 2 (PCR Box 구성품 스캔)
- 화면 ID: Figma 프레임 이름은 `LI-TSS-LTG-02-02`, 패널의 CID는 `LI-TSS-LTG-02-01`(화면 이름 Scan the IC Tube, 경로 IC reagent Setup > Group PCR Reagent Kit)로 서로 다름. 디스크립션 흐름(PCR Box 스캔 → 구성품 스캔 → Lot 확인)대로 이 화면을 02-02로 정함(2026-12-03 결정). 제목은 Step 표시의 `Scan the reagents`
- 관련 정책: POL-INV-007 (`cids`에 있음), POL-MAT-009
- 호출하는 화면: LI-TSS-LTG-02-03 (Done), Confirm_029 (Reset), MS_Confirm_024, MS_Alert_001, MS_Alert_002, MS_Alert_004, MS_Alert_005, MS_Alert_032
- 다른 프레임: 없음
- 취소선(제거됨): 1 정상 ㄴ CMP-01 Remove 줄, 오류 Case 2 유효기간 만료(MS_Alert_003) · Case 5 IC Tube 없는 PCR Box(MS_Alert_006), 2 [Reset] 선택 시 → [LI-TSS-CMP-01] 줄

## 기존 화면

### 화면 글자

- (GNB) Network Status | Instrument | T-IOS | D.A PC | Running | Event | Error | 3 | Warning | 2 | 2026-04-10 11:30 | Group Lots
- (LNB) LIOS | Dashboard | Equipment | RUN | Sample | Material Setup | Group Lots | Prepare Carrier | Load Materials | Setting | Contact us | Terms & Conditions | Keira Knightley
- Group PCR Reagent Kit
- STEP 1 | STEP 1 | Scan the PCR Box | Scan the Tub barcode | STEP 2 | Scan the MB barcode | STEP 2 | Scan the reagents | STEP 3 | Scan the PK barcode | STEP 3 | Confirm the Lot grouping | STEP 4 | Confirm the mapping
- Scan the reagent tubes barcode in the PCR Box. / When Lot grouping is complete, click the [Done] button below.
- Reagent tubes
- Group PCR Reagent Kit details | Reset
- MOM | SD1
- EM1 | SD2
- RNase-free Water | SD3
- PC | IC Tube
- LB Tub (Prep) | ASL Standard Tube | LB DWP | PBS Tub | 00/05 | 03/05 | 00/05 | 00/05 (같은 줄이 한 번 더 겹쳐 있음)
- Done

### 사용 컴포넌트

Icon/Sample (6), Arrow/Chevron_Down (4), Description Number (4), Button/Secondary_1Button_44 (2), Frame (1), Button/Tertiary_1Button_28 (1), layout/spacing (1), Divider (1), System/Scroll Fog (1), Arrow/Chevron_Up (1), profile (1), Layout/Align_Right_05_Solid (1)

### 디스크립션 (원문)

#### #. 데이터 저장 X & 메뉴 이탈

- MS_Confirm_024 팝업 노출
  - ‘Group PCR Reagent Kit’ 모든 Step에 적용
- 스캔 가능 항목
  - (1-1) 표기된 PCR Box 구성품
    - 해당 항목 외, 스캔 시 → MS_Alert_001 팝업 노출

#### 1. PCR Box 구성품 스캔

- 정상) (1-1) 스캔 항목 활성화
  - ~~ㄴ [LI-TSS-CMP-01] > 항목 Remove 시, 해당 항목 비활성화~~
- 오류)
  - Case 1) 스캔한 reagent을 중복 스캔한 경우
    - ㄴ MS_Alert_002 팝업 노출
    - ㄴ 이미 스캔한 종류의 다른 시약 스캔 포함
  - ~~Case 2) 유효기간이 만료된 reagent을 스캔한 경우~~
    - ~~ㄴ MS_Alert_003 팝업 노출~~
  - Case 2) 폐기된 reagent을 스캔한 경우
    - ㄴ MS_Alert_004 팝업 노출
  - Case 3) Lot(라뜨) 구성을 완료한 PCR Box 구성품을 다시 스캔하는 경우
    - ㄴ MS_Alert_005 팝업 노출
  - ~~Case 5) IC Tube가 없는 PCR Box를 스캔한 경우~~
    - ~~ㄴ MS_Alert_006 팝업 노출~~

#### 2. [Reset] 버튼

- 디폴트 : 비활성화
- 활성화 조건 : (1-1) 항목 중 1개 이상 스캔 시, 활성화
- 선택 시 → Confirm_029 팝업 노출
- ~~선택 시 → [LI-TSS-CMP-01] 팝업 노출~~

#### 3. [Done] 버튼

- 디폴트 : 비활성화
- 활성화 조건 : (1-1) PCR Box 구성품 모두 스캔 시, 활성화
- 선택 시 → 아래 항목 반영
  - PCR Box & PCR Box 구성품 데이터 저장
  - [LI-TSS-LTG-02-03] 화면으로 이동
- 저장 실패 시
  - MS_Alert_032 팝업 노출

### 케이스

- 없음

### 버전 메모

- 없음
