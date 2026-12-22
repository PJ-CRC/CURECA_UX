---
cid: LI-TSS-RGE-02
pair_cid:
tl_relation: 단독
title: View Trolley Info
path: View Trolley Info > Confirm the slot
type: Page
version: 2.1
date: 2026-09-11
author: BREX
client_mode: [Console Mode]
user_type: [Service, Admin, User]
policies: []
rules_version:
provisional: []
flags: [IA 미등록]
source: asis
figma: https://www.figma.com/design/eCzV8BJIXt1MGdKr3S4fgI/?node-id=365-266594
---
# LI-TSS-RGE-02 View Trolley Info (Confirm the slot)

> 기존 화면(작업방 `MS_View Trolley Info` 페이지, Ver 2.1)을 2026-12-03에 옮긴 것입니다. 디스크립션은 원문 그대로이며 정책 정리 전 내용입니다.

- **IA 미등록**: IA v1.15 이후 새로 추가된 화면 (`background/todo.md`). 다음 IA 버전에서 CID·이름·Type 확인
- L-IOS 전용. L-IOS Client Mode: Console Mode. Consumable Trolley의 floor·Tray slot별 남은 Consumable·Reagent와 재사용(Reuse) 상태, 처리 안내를 보는 화면 (기획 프레임 2359px)
- 관련 정책: (정책 작성 전)
- 호출하는 화면: LI-TSS-RGE-01 (Finish)
- 관련: LI-TSS-RGE-02-01의 Confirm_023 문구 질문은 `background/todo.md` 4절 "논의 대상으로 옮길 질문"에 있음(예전 `old-screen-fixes/LI-TSS-RGE-02-01.md` R01, 2026-11-17 옮김). LI-TSS-RGE-02-01 기획 프레임은 이 페이지에도 없어 이 파일로 옮기지 않음
- 다른 프레임: `LI-TSS-RGE-02 / 세부정의` [365:267117](https://www.figma.com/design/eCzV8BJIXt1MGdKr3S4fgI/?node-id=365-267117) - (3-1) handling guide 팝업의 노출 케이스 5개(아래 「케이스」). 디스크립션 번호 없음

## 기존 화면

### 화면 글자

- (GNB) Network Status | Instrument | T-IOS | D.A PC | Running | Event | Error | 3 | Warning | 2 | 2026-04-10 11:30 | View Trolley Info (Prep Consumable Trolley Only)
- (LNB) LIOS | Dashboard | Equipment | RUN | Sample | Material Setup | Group Lots | Prepare Carrier | Load Materials | View Trolley Info | Setting | Contact us | Terms & Conditions | Keira Knightley (이 프레임 LNB에는 Empty Waste Bin 없음)
- Check the trolley floor and tray slot
- Review available reagents, consumables, and corresponding handling guide.
- PK/IC Tube handling guide
- (범례) Status: Empty | Selectable | Selected / Slot Status: Empty | Used | Usable(PK) | Usable(IC)
- Trolley floor | Tray slot | Selected floor : 4F
- (Trolley floor 목록) 6F | 5F | 4F (5 Cases) | 3F | 2F (1 Case) | 1F (2 Cases)
- (Tray slot 그리드) A1~F8
- (PK/IC remaining 툴팁) 100 rxns
- (slot 상세 예시) 96-DWP Remaining: 1 ea | PK/IC Tube Remaining: 48 rxns/72 rxns | Tub (D1 Cap needed, D2) Remaining: 90 rxns | ASL Standard Tube Remaining: 12 rxns | Stool Swab Remaining: 14 ea
- (안내, 두 레이어가 겹쳐 있음) The available PK/IC Tubes are displayed on the screen. / Reconfigure the socket using an available PK/IC Tube. | Remaining PK/IC Tubes are available for use. / * Note: Select a usable reagent to view remaining rxns count. / Reload an available PK/IC Tube.
- Finish

### 사용 컴포넌트

layout/spacing (8), Description Number (8), Icon/Sample (6), Arrow/Chevron_Down (4), Check Box/Square (3), Arrow/Chevron_Right (3), Popup/Data Popup (2), Divider (1), Label/Status/Square (1), Frame (1), Arrow/Chevron_Up (1), profile (1), Layout/Align_Right_05_Solid (1), Button/Secondary_1Button_44 (1), Tool Tip/Default (1)

### 디스크립션 (원문)

#### 1. Reuse Status 정의

- Empty : 사용 완료 or 해당 위치 적재 데이터가 없는 경우
- Selectable: 하위 Carrier가 모두 사용되지 않아 선택 가능한 경우
- Selected: ‘Selectable’를 선택한 경우

#### 2. Trolley floor

- 활성화 정의:
  - 스캔한 Trolley 중 ③ 항목=‘Selectable’ 1개 이상인 경우, 활성화
- 디폴트: ‘Selectable’ floor 중 가장 높은 floor 자동 선택
- 선택 시:
  - 싱글 선택
  - Selected 값 변경
  - ③ 새로고침
- (2-1) ‘N’ Cases
  - N: ③ 항목=‘Selectable’ 값 개수 노출

#### 3. Tray slot

- 선택 시:
  - 싱글 선택
  - Selected 값 변경
  - (3-1) 영역 새로고침
- (3-2) Slot Status
  - Empty : 사용 완료 or 해당 위치 적재 데이터가 없는 경우
  - Usable : 잔여 수량 or 미사용 & 위치 데이터 존재 항목인 경우
- (3-3) PK/IC remaining 툴팁
  - 노출 조건: ③ Tray slot에서 PK/IC Tube 선택 시, 노출
  - 디폴트 : Usable 시약 중 Slot 위치 값 오름차순 1개 노출
  - 선택 시:
    - 선택 항목 → 현상 유지
    - 미선택 항목 → 기존 선택 항목 툴팁 미노출 & 선택 항목 툴팁 노출

#### 4. [Finish] 버튼

- 선택 시: [LI-TSS-RGE-01] 화면으로 이동

### 케이스

`LI-TSS-RGE-02 / 세부정의` (365:267117) 「팝업 노출 케이스」 - (3-1) handling guide 팝업이 Tray slot 항목마다 바뀜

| 케이스 | 팝업 제목 | Slot Status | 안내 문구 |
|---|---|---|---|
| PK/IC Tube Case | PK/IC Tube handling guide | Used · Usable(PK) · Usable(IC) | Remaining PK/IC Tubes are available for use. / * Note: Select a usable reagent to view remaining rxns count. / Reload an available PK/IC Tube. / To use available PK/IC Tube, click [Delete] on the tray loading guide screen. (숨김) |
| Standard Tube Case | Standard Tube handling guide | Used · Not used | Remaining Standard Tubes are available for use. / Reload an available Standard Tube. / To use available Standard Tubes, click [Delete] on the tray loading guide screen. (숨김) |
| DWP Case | DWP handling guide | (그리드 없음) | Remaining DWP is available for use. / Reload an available DWP. / To use available DWP, click [Delete] on the tray loading guide screen. (숨김) |
| Tip/Swab Case | Tip/Swab handling guide | (그리드 없음) | Remaining Tip/Swab is available for use. / Reload an available Tip/Swab. / To use available Tip/Swab, click [Delete] on the tray loading guide screen. (숨김) |
| Tub frame Case | Tub handling guide | (그리드 없음) | Remaining Tub is available for use. / Reload an available Tub and refill the cap. / To use available Tub, click [Delete] on the tray loading guide screen. (숨김) |

- Standard Tube Case 그리드 오른쪽 위 칸 이름이 「F8」로 적혀 있음(다른 칸 순서로는 A8, 원문 그대로)

### 버전 메모

- v2.1.14 update / Refill Tub Cap 버튼 추가 / - Tub Cap Refill 팝업 추가 / 대소문자 변경 (spare caps → Spare Caps) / View Trolley Info 화면 추가 (이 프레임 오른쪽의 ver 상자. 앞 세 줄은 LI-TSS-DXI-08·09 내용)
