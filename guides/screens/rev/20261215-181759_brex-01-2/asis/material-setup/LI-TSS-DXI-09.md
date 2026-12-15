---
cid: LI-TSS-DXI-09
pair_cid:
tl_relation: 단독
title: Tub Cap Refill
path: Load Materials > Tub Cap Refill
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
figma: https://www.figma.com/design/eCzV8BJIXt1MGdKr3S4fgI/?node-id=365-353260
---
# LI-TSS-DXI-09 Tub Cap Refill

> 기존 화면(작업방 `MS_Prepare Carrier(Load PCR Reagents)` 페이지, Ver 2.0)을 2026-12-03에 옮긴 것입니다. 디스크립션은 원문 그대로이며 정책 정리 전 내용입니다.

- 작업방에는 Load Materials 전용 페이지가 없고, Load Materials(DXI) 프레임 · 플로우가 `MS_Prepare Carrier(Load PCR Reagents)` 페이지에 함께 있음
- L-IOS 전용. L-IOS Client Mode: Console Mode. LI-TSS-DXI의 [Refill Tub Cap]으로 여는 Popup. Consumable Storage Trolley에 있는 재사용 Tub의 Spare Cap 보충을 확인
- 관련 정책: POL-LOD-004
- 관련 논의: DS-0016 (2026-11-27 고객 결정) - 버튼 Confirm refill → Confirm, Confirm all refills → Confirm all, 안내 문구 [Confirm]. 언어셋 v0.06 LID-MAS-436 · 438 · 441
- 호출하는 화면: MS_Confirm_022, MS_Alert_032
- 다른 프레임: 세부 정의 [365:353424](https://www.figma.com/design/eCzV8BJIXt1MGdKr3S4fgI/?node-id=365-353424) (항목 N개 Case, Module 4대 이상 Case)
- 프레임 뒤 화면 LNB에 「Empty Waste Bin」 메뉴가 더 있음
- 디스크립션이 가리키지 않는 섹션: `DXI 플로우 (Load Materials)` ([365:350026](https://www.figma.com/design/eCzV8BJIXt1MGdKr3S4fgI/?node-id=365-350026))

## 기존 화면

### 화면 글자

- (LNB, 뒤 화면) LIOS | Dashboard | Equipment | RUN | Sample | Material Setup | Group Lots | Prepare Carrier | Load Materials | Empty Waste Bin | Setting | Contact us | Terms & Conditions | Keira Knightley
- Tub Cap Refill
- (Module Chip) Consumable Storage (1) | Consumable Storage (2) | Consumable Storage (3)
- Refill locations | Confirm all
- PBS Tub | 6F l E1 | Confirm
- Saline Tub | 5F l B2 | Confirm
- LB Tub (Prep) | 3F l D2 | Confirm
- LB Tub | 1F l A1 | Confirm
- PBS Tub | 1F l C1 | Confirm
- Open the module door and refill the Tub Spare Caps in the trolley. / After refilling, click [Confirm].
- Spare caps (이미지)

### 사용 컴포넌트

layout/spacing (7), Icon/Sample (6), Square (6), Arrow/Chevron_Down (4), Description Number (4), Popup/Data Popup (3), Chip/Fill (3), Arrow/Chevron_Up (1), Interface/Lock_Off_Outlined (1), profile (1), Layout/Align_Right_05_Solid (1), Divider (1), Tool Tip/Default (1)

### 디스크립션 (원문)

#### 1. 모듈 영역

- 노출 조건 : 모듈 N대인 경우 노출
  - 모듈 1대인 경우, 해당 영역 미노출
- (1-1) 모듈 Chip
  - 노출 : 설치된 모든 Consumable Storage 모두 노출
  - 출력: 모듈 인덱스 출력
  - 정렬 : 모듈명 오름차순 (좌→우)
  - 디폴트 : 모듈명 (1) 노출

#### 2. [Confirm all] 버튼

- 활성화 조건 :
  - ③ 목록에서 [Confirm] 활성화된 항목 1개 이상인 경우, 활성화
- 선택 시 → MS_Confirm_022 팝업 노출
  - OK 선택 시 → 모든 항목 Cap refill 완료 & 해당 버튼 비활성화
- 저장 실패 시
  - MS_Alert_032 팝업 노출

#### 3. 목록

- 노출 : 아래 조건을 모두 만족한 항목 노출
  - 해당 모듈에 적재된 Tub 항목이 있는 경우
  - ‘재사용 가능 조건 = Y’인 항목인 경우
- 출력 : Tub명 / Trolley floor / Tray slot 출력
- 정렬 : Trolley floor 내림차순
  - 단, Trolley floor가 동일할 경우, Tray slot 오름차순 정렬
- (3-1) [Confirm] 버튼
  - 디폴트 : 활성화
  - 선택 시 → MS_Confirm_022 팝업 노출
    - OK 선택 시 → 해당 Tub Cap refill 완료 & 해당 버튼 비활성화
  - 저장 실패 시
    - MS_Alert_032 팝업 노출

### 세부 정의 (원문)

365:353424 "LI-TSS-DXI-09 / 세부정의"

- Tub Cap 보충 필요 항목 N개인 경우 노출 Case: Consumable Storage (1)·(2)·(3) / Refill locations | Confirm all / PBS Tub 6F l E1, Saline Tub 5F l B2, LB Tub (Prep) 3F l D2, LB Tub 1F l A1, Tub Frame 1F l C1 각 Confirm / Open the module door and refill the Tub Spare Caps in the trolley. After refilling, click [Confirm]. / Spare caps
- 모듈 대수 4대 이상인 경우 노출 Case: Consumable Storage (1) | (2) | (3) | (3) / Refill locations | Confirm all / PBS Tub 6F l E1 Confirm / 같은 안내 문구 / Spare caps

### 케이스

- 항목 N개, Module 4대 이상: 세부 정의 365:353424

### 버전 메모

- v2.1.14 update / Tub Cap Refill 팝업 추가
