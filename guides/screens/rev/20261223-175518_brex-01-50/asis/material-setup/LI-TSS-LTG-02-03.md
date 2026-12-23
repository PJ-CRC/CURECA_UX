---
cid: LI-TSS-LTG-02-03
pair_cid:
tl_relation: 단독
title: Confirm the Lot grouping
path: Group PCR Reagent Kit > Confirm the Lot grouping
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
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/?node-id=7152-343284
---
# LI-TSS-LTG-02-03 Confirm the Lot grouping

> 기존 화면(작업방 `Page 70` 페이지, Ver 2.0)을 2026-12-23에 옮긴 것입니다. 디스크립션은 원문 그대로이며 정책 정리 전 내용입니다.

- L-IOS 전용. L-IOS Client Mode: Console Mode. Group PCR Reagent Kit Step 3 (Lot 확인)
- 화면 ID: 패널의 CID는 `LI-TSS-LTG-02-03`이나 Figma 프레임 이름은 `LI-TSS-LTG-02-02`로 되어 있음(구성품 스캔 화면 7152:342864와 이름이 같음). LI-TSS-LTG-02-02의 [Done]이 이 화면으로 이어짐
- 관련 정책: POL-INV-007, POL-MAT-009
- 호출하는 화면: LI-TSS-LTG-02-02 (PCR Box 스캔 정상), LI-TSS-LTG-02-01 (Add New), LI-TSS-LTG (Finish), MS_Toast_001 (진입 시), MS_Alert_001, MS_Alert_003, MS_Confirm_030
- 다른 프레임: 없음

## 기존 화면

### 화면 글자

- (GNB) Network Status | Instrument | T-IOS | D.A PC | Running | Event | Error | 3 | Warning | 2 | 2026-04-10 11:30 | Group Lots
- (LNB) LIOS | Dashboard | Equipment | RUN | Sample | Material Setup | Group Lots | Prepare Carrier | Load Materials | Setting | Contact us | Terms & Conditions | Keira Knightley
- Group PCR Reagent Kit
- STEP 1 | Scan the PCR Box | STEP 2 | Scan the reagents | STEP 3 | Confirm the Lot grouping
- The Lot grouping is complete. / If you need to set up another lot grouping, scan the barcode on the new PCR Box. / Click [Finish] to go to the Lot main screen.
- New PCR Box
- Add New | Finish

### 사용 컴포넌트

Icon/Sample (6), Arrow/Chevron_Down (4), Description Number (3), Frame (1), Button/Secondary_1Button_44 (1), Arrow/Chevron_Up (1), profile (1), Layout/Align_Right_05_Solid (1)

### 디스크립션 (원문)

#### #. Confirm the Lot grouping

- 현재 화면 진입 시, MS_Toast_001 노출
- 스캔 가능 항목
  - PCR Box
    - 해당 항목 외, 스캔 시 → MS_Alert_001 팝업 노출

#### 1. PCR Box

- 정상) [LI-TSS-LTG-02-02] 화면으로 이동
- 오류)
  - Case 1) 유효기간이 만료된 PCR Box를 스캔한 경우
    - ㄴ MS_Alert_003 팝업 노출
  - Case 2) Lot grouping 완료한 PCR Box를 다시 스캔한 경우
    - ㄴ MS_Confirm_030 팝업 노출

#### 2. [Add New] 버튼

- 선택 시 → [LI-TSS-LTG-02-01] 화면으로 이동

#### 3. [Finish] 버튼

- 선택 시 → [LI-TSS-LTG] 화면으로 이동

### 케이스

- 없음

### 버전 메모

- v2.1.2 update / PCR Box 플로우 수정 및 화면 추가
