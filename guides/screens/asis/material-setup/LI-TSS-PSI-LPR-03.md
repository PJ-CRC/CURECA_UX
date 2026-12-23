---
cid: LI-TSS-PSI-LPR-03
pair_cid:
tl_relation: 단독
title: Scan the PCR reagent
path: Load PCR Reagents > Scan the PCR reagent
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
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/?node-id=7152-336735
---
# LI-TSS-PSI-LPR-03 Scan the PCR reagent

> 기존 화면(작업방 `Page 70` 페이지, Ver 2.0)을 2026-12-23에 옮긴 것입니다. 디스크립션은 원문 그대로이며 정책 정리 전 내용입니다.

- L-IOS 전용. L-IOS Client Mode: Console Mode. Load PCR Reagents Step 3 (PCR Box를 스캔해 하이라이트된 자리에 적재, Socket당 PCR Box 2개 A·B)
- 관련 정책: POL-MAT-002, POL-MAT-003, POL-MAT-004, POL-MAT-005, POL-MAT-008
- 호출하는 화면: LI-TSS-CMP-01 (Remove), LI-TSS-PSI-LPR-04, MS_Confirm_016, MS_Confirm_027, MS_Alert_001, MS_Alert_003, MS_Alert_004, MS_Alert_011, MS_Alert_014, MS_Alert_024, MS_Alert_032
- 다른 프레임: 세부 정의 [7152:336443](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/?node-id=7152-336443) (노출 이미지 Case, [Skip] Case)
- 취소선(제거됨): 1 오류 1 Case 5 "IC Tube가 없는 PCR Box는 Lot 없이 적재" (→ IC Tube 유무와 상관없이 모든 PCR 박스는 Lot 구성 필요)
- 디스크립션이 가리키지 않는 섹션: `LPR 플로우 (Load PCR Reagents)` ([7152:326583](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/?node-id=7152-326583))

## 기존 화면

### 화면 글자

- (GNB) Network Status | Instrument | T-IOS | D.A PC | Running | Event | Error | 3 | Warning | 2 | 2026-04-10 11:30 | Prepare Carrier
- (LNB) LIOS | Dashboard | Equipment | RUN | Sample | Material Setup | Group Lots | Prepare Carrier | Load Materials | Setting | Contact us | Terms & Conditions | Keira Knightley
- Load PCR Reagents
- STEP 2 | Check the PCR reagent | STEP 2 | Scan the socket | STEP 3 | Scan the PCR reagent | STEP 4 | Confirm the socket
- Scan the barcode on the PCR reagent box. / Load the PCR Box into the highlighted slot. / Repeat the action until you have loaded the required quantity. / When PCR reagent loading is complete, click the [Done] button below.
- (Socket 그림) 2 | 1
- Required Quantity | Remove
- RP1 00/02 | RP3 00/02 | GI-V 00/03
- Done

### 사용 컴포넌트

Icon/Sample (6), Description Number (5), Arrow/Chevron_Down (4), Frame (1), Arrow/Chevron_Up (1), profile (1), Layout/Align_Right_05_Solid (1), Button/Secondary_1Button_44 (1), Button/Tertiary_1Button_28 (1), layout/spacing (1), Divider (1)

### 디스크립션 (원문)

#### #. 스캔 가능 항목

- PCR Box
  - 해당 항목 외, 스캔 시 → MS_Alert_001 팝업 노출 (socket 포함)

#### 1. PCR reagent box 스캔

- 정상) 아래 항목 반영
  - 스캔한 시약 (1-1) 이미지 노출 → 아래 세부정의 참고
  - 스캔한 시약 (②) 카운팅 추가
  - Case 1) 다른 socket에 적재된 PCR Box 스캔 시
    - ㄴ MS_Confirm_016 팝업 노출
  - Case 2) Trolley 선택 & 필요 항목 외 PCR Box 스캔
    - ㄴ MS_Confirm_027 팝업 노출
    - ㄴ Case 1인 경우, MS_Confirm_016 → 027 순서로 연속 노출
- 오류 1) Reagent(PCR Box) 스캔 시
  - Case 1) 유효기간이 만료된 시약을 스캔한 경우
    - ㄴ MS_Alert_003 팝업 노출
  - Case 2) 폐기된 PCR Box를 스캔한 경우
    - ㄴ MS_Alert_004 팝업 노출
  - Case 3) socket의 slot이 가득 찬 상태에서 새 PCR Box를 스캔한 경우
    - ㄴ MS_Alert_011 팝업 노출
  - Case 4) 이미 적재된 PCR Box를 재스캔한 경우
    - ㄴ MS_Alert_014 팝업 노출
  - Case 5) Lot 구성하지 않은 PCR Box를 스캔한 경우
    - ㄴ MS_Alert_024 팝업 노출
    - ~~ㄴ IC Tube가 없는 PCR Box는 Lot 없이 적재~~
    - ㄴ IC Tube 유무와 상관없이 모든 PCR 박스는 Lot 구성 필요

#### 2. Required Quantity

- 노출정의 :
  - [LI-TSS-PSI-01] > trolley 선택 시, 노출
  - [LI-TSS-PSI-01] > [Skip] 버튼 선택 시 → 아래 세부정의 노출 Case 참고
- PCR Box 개수
  - 디폴트 : N/M
    - ㄴ 출력 : 스캔한 PCR reagent 박스 수 / 필요 적재 항목 수
    - ㄴ 필요 적재 항목 수 → [LI-TSS-PSI-01] > trolley 선택에 따라 수치 변경
  - 필요 수량을 넘어도 그대로 표기 ex) 06/05
  - 필요 항목 외 적재 항목은 NN/- 표기 ex) 03/-
- 카운팅 조건 :
  - PCR Box 스캔 시, 카운팅 추가
    - ㄴ [LI-TSS-CMP-01] > 항목 Remove 시, 해당 항목 카운팅 차감
- (2-1) [Remove] 버튼
  - 디폴트 : 비활성화
  - 활성화 조건 : 스캔한 PCR 시약 박스 수 1개 이상 시, 활성화
  - 선택 시 → [LI-TSS-CMP-01] 팝업 노출

#### 3. [Done] 버튼

- 디폴트 : 비활성화
- 활성화 조건 : (2-1) 활성화 조건과 동일
- 선택 시 → 아래 항목 반영
  - Socket & 하위 PCR 시약 데이터 저장
  - [LI-TSS-PSI-LPR-04] 화면으로 이동
- 저장 실패 시
  - MS_Alert_032 팝업 노출

### 세부 정의 (원문)

7152:336443 "LI-TSS-PSI-LPR-03 / 세부정의"

- Reagent box 스캔 시, 노출 이미지 CASE 정의
  - RP 적재 이미지 | GI 적재 이미지 | HPV 적재 이미지 | STI 적재 이미지
- 스캔 시, 이미지 전환 CASE 정의
  - [Allplex HPV 28] 스캔 시 → 아래 노출 정의에 따름
    - 스캔 전 or 홀수 번 째, 노출 이미지 (2 / 1)
    - 짝수 번 째, 노출 이미지 (2 / 1)
  - [Allplex HPV 28] 스캔 시 → 순번 없이 이미지 only 노출
- [LI-TSS-PSI-01] > [Skip] 버튼 선택 시, 노출 CASE 정의 (화면 정보 Ver 2.0, 2026.06.15, BREX, 경로 Load PCR Reagents > Scan the PCR reagent)
  - (화면) Required Quantity 대신 (1-2) "Number of filled PCR Boxes in the socket" 00/02 | Remove | Done (왼쪽 아래 Remove 글자도 있음)
  - 1 PCR reagent box 스캔: 정의 및 스캔 정상 or 오류 Case 위와 동일
    - (1-1) PCR 시약 개수: 디폴트 : 00/02. 스캔한 PCR 박스 수 / Socket에 적재 가능한 PCR Box 개수

### 케이스

- 노출 이미지 Case, [Skip] Case: 세부 정의 7152:336443

### 버전 메모

- 없음
