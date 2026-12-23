---
cid: LI-TSS-PSI-LMM-02
pair_cid:
tl_relation: 단독
title: Insert the MM Tube
path: Load MM Tubes > Insert the MM Tube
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
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/?node-id=7152-337390
---
# LI-TSS-PSI-LMM-02 Insert the MM Tube

> 기존 화면(작업방 `Page 70` 페이지, Ver 2.0)을 2026-12-23에 옮긴 것입니다. 디스크립션은 원문 그대로이며 정책 정리 전 내용입니다.

- L-IOS 전용. L-IOS Client Mode: Console Mode. Load MM Tubes Step 2 (MM Tube는 스캔 없이 수동 적재)
- 관련 정책: POL-MAT-002, POL-MAT-004, POL-MAT-005, POL-MAT-008
- 호출하는 화면: LI-TSS-PSI-LMM-03, MS_Confirm_024, MS_Alert_001, MS_Alert_032
- 다른 프레임: 없음
- 디스크립션이 가리키지 않는 섹션: `LMM 플로우 (Load MM Tubes)` ([7152:326829](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/?node-id=7152-326829))

## 기존 화면

### 화면 글자

- (GNB) Network Status | Instrument | T-IOS | D.A PC | Running | Event | Error | 3 | Warning | 2 | 2026-04-10 11:30 | Prepare Carrier
- (LNB) LIOS | Dashboard | Equipment | RUN | Sample | Material Setup | Group Lots | Prepare Carrier | Load Materials | Setting | Contact us | Terms & Conditions | Keira Knightley
- Load MM Tubes
- STEP 1 | Scan the socket | STEP 2 | Insert the MM Tube | STEP 3 | Confirm the socket
- Load 14 MM Tubes as shown on the screen. / When MM Tube loading is complete, click the [Done] button below. / * Note: 14 MM Tubes must be loaded.
- Done

### 사용 컴포넌트

Icon/Sample (6), Arrow/Chevron_Down (4), Description Number (2), Button/Secondary_1Button_44 (1), Frame (1), Arrow/Chevron_Up (1), profile (1), Layout/Align_Right_05_Solid (1)

### 디스크립션 (원문)

#### #. 데이터 저장 X & 메뉴 이탈

- MS_Confirm_024 팝업 노출

#### 1. MM Tube 적재

- 유저 수동 적재
- Socket 스캔
- 스캔 가능 항목 : 없음
  - 스캔 시 → MS_Alert_001 팝업 노출

#### 2. [Done] 버튼

- 디폴트 : 활성화
- 선택 시 → 아래 항목 반영
  - Socket을 MM Tube 용으로 저장
  - [LI-TSS-PSI-LMM-03] 화면으로 이동
- 저장 실패 시
  - MS_Alert_032 팝업 노출

### 케이스

- 없음

### 버전 메모

- 없음
