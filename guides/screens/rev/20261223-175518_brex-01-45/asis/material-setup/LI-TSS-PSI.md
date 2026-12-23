---
cid: LI-TSS-PSI
pair_cid:
tl_relation: 단독
title: Prepare Carrier
path: Material Setup > Prepare Carrier
type: Page
version: 2.0
date: 2026-06-15
author: BREX
client_mode: [Console Mode, MS Mode]
user_type: [Service, Admin, User]
policies: []
rules_version:
provisional: []
flags: []
source: asis
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/?node-id=7152-319993
---
# LI-TSS-PSI Prepare Carrier

> 기존 화면(작업방 `Page 70` 페이지, Ver 2.0)을 2026-12-23에 옮긴 것입니다. 디스크립션은 원문 그대로이며 정책 정리 전 내용입니다.

- 패널의 경로 칸은 「TSS > Prepare Carrier」 (TSS는 Material Setup의 CID 약어라 path는 그대로 둠)
- L-IOS 전용. L-IOS Client Mode: Console Mode, MS Mode (Prepare Carrier 안에서 Console Mode는 Load Consumables and Reagents into Trolley · Load PK/IC Tubes · Load PCR Reagents · Load MM Tubes를, MS Mode는 Load Samples into Trolley만 씀)
- 관련 정책: POL-MAT-001, POL-MAT-008, POL-MAT-010
- 호출하는 화면: LI-TSS-PSI-SAM, LI-TSS-PSI-01 (Load Consumables and Reagents into Trolley, Load PK/IC Tubes, Load PCR Reagents), "LI-TSS-PSI-LMM" (IA에 없는 CID, IA 첫 화면은 LI-TSS-PSI-LMM-01. 다른 프레임 셋은 LI-TSS-PSI-LMM-01로 적음)
- 다른 프레임: [7152:334262](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/?node-id=7152-334262) (Load PK/IC Tubes 흐름), [7152:335800](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/?node-id=7152-335800) (Load PCR Reagents 흐름), [7152:337524](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/?node-id=7152-337524) (Load MM Tubes 흐름). 셋은 서로 같고 화면 정보(Ver 2.0 · 경로 TSS > Prepare Carrier)도 이 프레임과 같으나 디스크립션 두 곳이 다름: 1-2가 「Load consumables and reagents / 선택 시 → [LI-TSS-PSI-LCR] 화면으로 이동」, 1-5가 「선택 시 → [LI-TSS-PSI-LMM-01] 화면으로 이동」

## 기존 화면

### 화면 글자

- (GNB) Network Status | Instrument | T-IOS | D.A PC | Running | Event | Error | 3 | Warning | 2 | 2026-04-10 11:30
- (LNB) LIOS | Dashboard | Equipment | RUN | Sample | Material Setup | Group Lots | Prepare Carrier | Load Materials | Setting | Contact us | Terms & Conditions | Keira Knightley
- Prepare Carrier
- Select a guide for setting up materials into the carrier
- (이미지 버튼) Samples | Consumable and Reagent | Load PK/IC Tubes | PCR reagents | MM Tube
- (버튼 이름) Load Samples into Trolley | Load Consumables and Reagents into Trolley | Load PK/IC Tubes | Load PCR Reagents | Load MM Tubes

### 사용 컴포넌트

Arrow/Chevron_Down (4), Icon/Sample (6), Description Number (6), Frame (1), Arrow/Chevron_Up (1), profile (1), Layout/Align_Right_05_Solid (1)

### 디스크립션 (원문)

#### 1. Prepare Carrier

- 하위 메뉴 선택 시 → 해당 화면으로 이동
- 1-1 Load Samples into Trolley
  - 선택 시 → [LI-TSS-PSI-SAM] 화면으로 이동
- 1-2 Load Consumables and Reagents into Trolley
  - 선택 시 → [LI-TSS-PSI-01] 팝업 노출
- 1-3 Load PK/IC Tubes
  - 선택 시 → [LI-TSS-PSI-01] 팝업 노출
- 1-4 Load PCR Reagents
  - 선택 시 → [LI-TSS-PSI-01] 팝업 노출
- 1-5 Load MM Tubes
  - 선택 시 → [LI-TSS-PSI-LMM] 화면으로 이동

### 케이스

- 없음

### 버전 메모

- v2.1.17 update / TSS/Console 모드에 따른 메뉴 접근 여부 반영 (이 화면의 UI 모음 옆에 있는 ver 상자)
