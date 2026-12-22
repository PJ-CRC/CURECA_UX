---
cid: LI-TSS-LTG-02-01
pair_cid:
tl_relation: 단독
title: Scan the IC Tube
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
figma: https://www.figma.com/design/eCzV8BJIXt1MGdKr3S4fgI/?node-id=365-260285
---
# LI-TSS-LTG-02-01 Scan the IC Tube

> 기존 화면(작업방 `MS_Group Lots` 페이지, Ver 2.0)을 2026-12-03에 옮긴 것입니다. 디스크립션은 원문 그대로이며 정책 정리 전 내용입니다.

- L-IOS 전용. L-IOS Client Mode: Console Mode. Group PCR Reagent Kit Step 1 (화면 글자는 PCR Box 스캔 단계, 패널의 화면 이름은 Scan the IC Tube 그대로)
- 관련 정책: POL-INV-007 (`cids`에 있음), POL-MAT-002, POL-MAT-004, POL-MAT-009
- 호출하는 화면: LI-TSS-LTG-02-02 (스캔 정상 · Next), MS_Confirm_024, MS_Confirm_030, MS_Alert_001, MS_Alert_003
- 다른 프레임: 같은 페이지의 `LI-TSS-LTG-02-02` 프레임([365:260035](https://www.figma.com/design/eCzV8BJIXt1MGdKr3S4fgI/?node-id=365-260035))의 패널 CID도 `LI-TSS-LTG-02-01`(화면 이름 Scan the IC Tube)이나 내용은 PCR Box 구성품(Reagent tubes) 스캔 화면이고 [Done] → [LI-TSS-LTG-02-03]으로 이어짐. 어느 화면 MD로 둘지 정해지지 않아 이 파일에 옮기지 않음
- 취소선(제거됨): 「#」 스캔 가능 항목의 ", IC Tube", 1 정상 (1-1) · ㄴ CMP-01 Remove 줄, 오류 Case 1 중복 스캔(MS_Alert_002) · Case 3 폐기(MS_Alert_004) · Case 5 IC Tube 없는 PCR Box(MS_Alert_006)
- 디스크립션이 가리키지 않는 섹션: `LTG 플로우 (Group Lots)` ([365:259217](https://www.figma.com/design/eCzV8BJIXt1MGdKr3S4fgI/?node-id=365-259217))

## 기존 화면

### 화면 글자

- (GNB) Network Status | Instrument | T-IOS | D.A PC | Running | Event | Error | 3 | Warning | 2 | 2026-04-10 11:30 | Group Lots
- (LNB) LIOS | Dashboard | Equipment | RUN | Sample | Material Setup | Group Lots | Prepare Carrier | Load Materials | Setting | Contact us | Terms & Conditions | Keira Knightley
- Group PCR Reagent Kit
- STEP 1 | STEP 1 | Scan the PCR Box | Scan the Tub barcode | STEP 2 | Scan the MB barcode | STEP 2 | Scan the reagents | STEP 3 | Scan the PK barcode | STEP 3 | Confirm the Lot grouping | STEP 4 | Confirm the mapping
- Scan the barcode on the PCR Box. / Once the scan is complete, you will be taken to the next screen.
- PCR Box
- Next

### 사용 컴포넌트

Icon/Sample (6), Arrow/Chevron_Down (4), Button/Secondary_1Button_44 (2), Description Number (2), Frame (1), Arrow/Chevron_Up (1), profile (1), Layout/Align_Right_05_Solid (1)

### 디스크립션 (원문)

#### #. 데이터 저장 X & 메뉴 이탈

- MS_Confirm_024 팝업 노출
  - ‘Group PCR Reagent Kit’ 모든 Step에 적용
- 스캔 가능 항목
  - PCR Box~~, IC Tube~~
    - 해당 항목 외, 스캔 시 → MS_Alert_001 팝업 노출

#### 1. PCR Box~~, IC Tube~~ 스캔

- 정상) [LI-TSS-LTG-02-02] 화면으로 이동
  - ~~(1-1) 해당 항목 활성화~~
    - ~~ㄴ [LI-TSS-CMP-01] > 항목 Remove 시, 해당 항목 비활성화~~
- 오류)
  - ~~Case 1) 스캔한 reagent을 중복 스캔한 경우~~
    - ~~ㄴ MS_Alert_002 팝업 노출~~
    - ~~ㄴ 이미 스캔한 종류의 다른 시약 스캔 포함~~
  - Case 1) 유효기간이 만료된 PCR Box를 스캔한 경우
    - ㄴ MS_Alert_003 팝업 노출
  - ~~Case 3) 폐기된 reagent을 스캔한 경우~~
    - ~~ㄴ MS_Alert_004 팝업 노출~~
  - Case 2) Lot grouping 완료한 PCR Box를 다시 스캔한 경우
    - ㄴ MS_Confirm_030 팝업 노출
  - ~~Case 5) IC Tube가 없는 PCR Box를 스캔한 경우~~
    - ~~ㄴ MS_Alert_006 팝업 노출~~

#### 2. [Next] 버튼

- 디폴트 : 비활성화
- 스캔 시 → (2-1)과 동일하게 변경 & [LI-TSS-LTG-02-02] 화면으로 이동

#### 2-1. Scan

- (패널 아래 버튼 모양 예시, 글 없음) Button/Primary_1Button_52 · 로딩 아이콘(Interface/Loading) + "Scan"

### 케이스

- 없음

### 버전 메모

- v2.1.12 update / Alert / Confirm 업데이트
- v2.1.05 update / 디스크립션 수정 항목 / - 빨간 텍스트 & 취소선 참고
- v2.1.06 update / Alert_036 팝업 추가 / - Lot(라뜨) 구성을 완료한 PCR box or IC tube를 다시 스캔 Case 추가
