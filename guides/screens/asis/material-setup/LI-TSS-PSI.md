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
figma: https://www.figma.com/design/eCzV8BJIXt1MGdKr3S4fgI/?node-id=365-276875
---
# LI-TSS-PSI Prepare Carrier

> 기존 화면(작업방 `MS_Prepare Carrier(Load Samples into Trolley)` 페이지, Ver 2.0)을 2026-12-03에 옮긴 것입니다. 디스크립션은 원문 그대로이며 정책 정리 전 내용입니다.

- 패널의 경로 칸은 「TSS > Prepare Carrier」 (TSS는 Material Setup의 CID 약어라 path는 그대로 둠)
- L-IOS 전용. L-IOS Client Mode: Console Mode, MS Mode (Prepare Carrier 안에서 Console Mode는 Load Consumables and Reagents into Trolley · Load PK/IC Tubes · Load PCR Reagents · Load MM Tubes를, MS Mode는 Load Samples into Trolley만 씀)
- 관련 정책: POL-MAT-001, POL-MAT-008, POL-MAT-010
- 호출하는 화면: LI-TSS-PSI-SAM, LI-TSS-PSI-LCR, LI-TSS-PSI-01 (Load PK/IC Tubes, Load PCR Reagents), "LI-TSS-PSI-LMM" (IA에 없는 CID, IA 첫 화면은 LI-TSS-PSI-LMM-01. Load PK/IC Tubes 페이지 프레임은 LI-TSS-PSI-LMM-01로 적음)
- 다른 프레임: 작업방 `MS_Prepare Carrier(Load PK/IC Tubes)` 페이지의 LI-TSS-PSI [365:315519](https://www.figma.com/design/eCzV8BJIXt1MGdKr3S4fgI/?node-id=365-315519) (2026-12-03). 화면 정보(Ver 2.0 · 경로 TSS > Prepare Carrier)와 디스크립션이 같고, 1-5만 「선택 시 → [LI-TSS-PSI-LMM-01] 화면으로 이동」(이 프레임은 [LI-TSS-PSI-LMM]). GNB 오른쪽에 「Prepare Carrier」가 더 있고, 사용 컴포넌트는 Arrow/Chevron_Down (4) · Interface/Lock_Off_Outlined 없음. (예전 작업방에는 Load PK/IC Tubes · Load PCR Reagents · Load MM Tubes 흐름마다 글자 · 디스크립션이 같은 프레임이 셋 있었음)
- 다른 프레임: 작업방 `MS_Prepare Carrier(Load PCR Reagents)` 페이지의 LI-TSS-PSI [365:325628](https://www.figma.com/design/eCzV8BJIXt1MGdKr3S4fgI/?node-id=365-325628) (2026-12-03). 위 Load PK/IC Tubes 페이지 프레임과 같음(화면 정보 Ver 2.0 · 경로 TSS > Prepare Carrier, 디스크립션 같고 1-5만 「선택 시 → [LI-TSS-PSI-LMM-01] 화면으로 이동」, 사용 컴포넌트에 Arrow/Chevron_Down (4) · Interface/Lock_Off_Outlined 없음)

## 기존 화면

### 화면 글자

- (GNB) Network Status | Instrument | T-IOS | D.A PC | Running | Event | Error | 3 | Warning | 2 | 2026-04-10 11:30
- (LNB) LIOS | Dashboard | Equipment | RUN | Sample | Material Setup | Group Lots | Prepare Carrier | Load Materials | Setting | Contact us | Terms & Conditions | Keira Knightley
- Prepare Carrier
- Select a guide for setting up materials into the carrier
- (이미지 버튼) Samples | Consumable and Reagent | Load PK/IC Tubes | PCR reagents | MM Tube
- (버튼 이름) Load Samples into Trolley | Load Consumables and Reagents into Trolley | Load PK/IC Tubes | Load PCR Reagents | Load MM Tubes

### 사용 컴포넌트

Arrow/Chevron_Down (8), Icon/Sample (6), Description Number (6), Frame (1), Arrow/Chevron_Up (1), Interface/Lock_Off_Outlined (1), profile (1), Layout/Align_Right_05_Solid (1)

### 디스크립션 (원문)

#### 1. Prepare Carrier

- 하위 메뉴 선택 시 → 해당 화면으로 이동
- 1-1 Load Samples into Trolley
  - 선택 시 → [LI-TSS-PSI-SAM] 화면으로 이동
- 1-2 Load consumables and reagents
  - 선택 시 → [LI-TSS-PSI-LCR] 화면으로 이동
- 1-3 Load PK/IC Tubes
  - 선택 시 → [LI-TSS-PSI-01] 팝업 노출
- 1-4 Load PCR Reagents
  - 선택 시 → [LI-TSS-PSI-01] 팝업 노출
- 1-5 Load MM Tubes
  - 선택 시 → [LI-TSS-PSI-LMM] 화면으로 이동

### 케이스

- 없음

### 버전 메모

- 없음
