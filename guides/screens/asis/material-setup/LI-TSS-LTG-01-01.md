---
cid: LI-TSS-LTG-01-01
pair_cid:
tl_relation: 단독
title: Scan for Lot grouping
path: Group Universal Cartridge Kit > Scan for Lot grouping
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
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/?node-id=7152-328445
---
# LI-TSS-LTG-01-01 Scan for Lot grouping

> 기존 화면(작업방 `Page 70` 페이지, Ver 2.0)을 2026-12-23에 옮긴 것입니다. 디스크립션은 원문 그대로이며 정책 정리 전 내용입니다.

- L-IOS 전용. L-IOS Client Mode: Console Mode. Group Universal Cartridge Kit Step 1
- 관련 정책: POL-MAT-002, POL-MAT-004, POL-MAT-009
- 호출하는 화면: LI-TSS-LTG-01-02, MS_Confirm_024, MS_Confirm_029 (Reset), MS_Alert_001, MS_Alert_002, MS_Alert_003, MS_Alert_004, MS_Alert_005, MS_Alert_032
- 다른 프레임: 없음
- 취소선(제거됨): 2 [Reset] 버튼 "선택 시 → [LI-TSS-CMP-01] 팝업 노출"
- 디스크립션이 가리키지 않는 섹션: `LTG 플로우 (Group Lots)` ([7152:326086](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/?node-id=7152-326086))

## 기존 화면

### 화면 글자

- (GNB) Network Status | Instrument | T-IOS | D.A PC | Running | Event | Error | 3 | Warning | 2 | 2026-04-10 11:30 | Group Lots
- (LNB) LIOS | Dashboard | Equipment | RUN | Sample | Material Setup | Group Lots | Prepare Carrier | Load Materials | Setting | Contact us | Terms & Conditions | Keira Knightley
- Group Universal Cartridge Kit
- STEP 1 | Scan for Lot grouping | STEP 2 | Confirm the Lot grouping
- Scan the barcode on the side of the EB Tub. / Scan the MB Tube barcode that is in the same box as the EB Tub. / Scan the PK Tube barcode that is in the same box as the EB Tub. / When Lot grouping is complete, click the [Done] button below.
- Tub 스캔 이미지 / & / MB Tube 스캔 이미지 / & / PK Tube 스캔 이미지
- Group Universal Cartridge Kit details | Reset
- Tub | MB Tube | PK Tube
- Done

### 사용 컴포넌트

Icon/Sample (6), Arrow/Chevron_Down (4), Description Number (4), Divider (2), layout/spacing (2), Frame (1), Arrow/Chevron_Up (1), profile (1), Layout/Align_Right_05_Solid (1), Button/Tertiary_1Button_28 (1), Button/Secondary_1Button_44 (1)

### 디스크립션 (원문)

#### #. 데이터 저장 X & 메뉴 이탈

- MS_Confirm_024 팝업 노출
  - ‘Group Universal Cartridge Kit’ 모든 Step에 적용
- 스캔 가능 항목
  - EB Tub, MB Tube, PK Tube
    - 해당 항목 외, 스캔 시 → MS_Alert_001 팝업 노출

#### 1. EB Tub, MB Tube, PK Tube 스캔

- 정상)
  - (1-1) 스캔 항목 활성화
    - ㄴ [LI-TSS-CMP-01] > 항목 Remove 시, 해당 항목 비활성화
- 오류)
  - Case 1) 스캔한 reagent을 중복 스캔한 경우
    - ㄴ MS_Alert_002 팝업 노출
    - ㄴ 이미 스캔한 종류의 다른 시약 스캔 포함
  - Case 2) 유효기간이 만료된 reagent을 스캔한 경우
    - ㄴ MS_Alert_003 팝업 노출
  - Case 3) 폐기된 reagent을 스캔한 경우
    - ㄴ MS_Alert_004 팝업 노출
  - Case 4) Lot 구성을 완료한 reagent을 다시 스캔한 경우
    - ㄴ MS_Alert_005 팝업 노출

#### 2. [Reset] 버튼

- 디폴트 : 비활성화
- 활성화 조건 : (1-1) 항목 중 1개 이상 스캔 시, 활성화
- 선택 시 → Confirm_029 팝업 노출
- ~~선택 시 → [LI-TSS-CMP-01] 팝업 노출~~

#### 3. [Done] 버튼

- 디폴트 : 비활성화
- 활성화 조건 : (1-1) 모든 항목 스캔 시, 활성화
- 선택 시 → 아래 항목 반영
  - Lot & 하위 EB Tub, MB Tube, PK Tube 데이터 저장
  - [LI-TSS-LTG-01-02] 화면으로 이동
- 저장 실패 시
  - MS_Alert_032 팝업 노출

### 케이스

- 없음

### 버전 메모

- v2.1.2 update / PCR Box 플로우 수정 및 화면 추가 / 버튼명 수정 [Remove → Reset]
- v2.1.05 update / 디스크립션 수정 항목 / - 빨간 텍스트 & 취소선 참고
