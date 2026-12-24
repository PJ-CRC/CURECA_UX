---
id: POL-MAT-007
title: Consumable·Reagent 적재 (Tray, Trolley)
summary: Consumable Tray를 구성할 때 Sample Trolley 또는 STAT Storage를 골라 장비 제어 시스템의 DWP 배치 계획 기준으로 Consumable Trolley 대수 · 투입 순서와 차례별 필요한 Consumable·Reagent 개수를 안내받을 수 있고, 빈 Socket·Frame은 Step 1 guide로 담는 과정을 안내하며, Consumable Trolley는 1F에 반드시 빈 Tray를 두고 2F ~ 6F에 적재함
domain: MAT
menus: [Material Setup]
cids: [LI-TSS-PSI-LCR, LI-TSS-PSI-01, LI-TSS-PSI-LCR-01-01, LI-TSS-PSI-LCR-01-02, LI-TSS-PSI-LCR-01-03, LI-TSS-PSI-LCR-01-03-01, LI-TSS-PSI-LCR-01-04, LI-TSS-PSI-LCR-02-01, LI-TSS-PSI-LCR-02-02, LI-TSS-PSI-LCR-02-03]
status: 확정
version:
date: 2026-11-03
sources: [MS 적재 정책서 (20261102) > consumables-tray·consumables-trolley·common-loading-policy 2.3-1, LI-TSS-PSI-01·LCR-01-01 ~ 02-03 디스크립션, alert/alert-catalog-ms.csv, 2026-11-03 사용자 답변 (MS1, MS1-a, MS2, MS10), DS-0041, DS-0068]
provisional: []
alerts: [MS_Alert_001, MS_Alert_003, MS_Alert_004, MS_Alert_016, MS_Alert_019, MS_Alert_021, MS_Alert_022, MS_Alert_023, MS_Confirm_007, MS_Confirm_008, MS_Confirm_009, MS_Confirm_010, MS_Confirm_011, MS_Confirm_012, MS_Confirm_026, MS_Confirm_027]
data: [glossary/consumables.csv]
replaced_by:
---
# POL-MAT-007 Consumable·Reagent 적재 (Tray, Trolley)

## 정의

| Consumable·Reagent | 스캔 대상 | Tray에 올리는 방식 |
| --- | --- | --- |
| DWP | DWP Barcode | 단독으로 slot에 |
| Tip, Stool Swab | 자체 Barcode | Rack과 결합 |
| Standard Tube | Socket (빈 Socket은 Step 1에서 대표 Tube 1개) | Socket에 담아 Rack과 결합 |
| PK/IC Tube | PK/IC Socket (Load PK/IC Tubes에서 미리 구성, POL-MAT-008) | Socket을 Rack과 결합 |
| Tub | Frame (빈 Frame은 Step 1에서 Tub) | Frame에 담아 Rack과 결합 |

- 필요 수량: Select Trolley에서 고른 Sample Trolley · STAT Storage에 대해 장비 제어 시스템이 세운 DWP 배치 계획의 차례(Consumable Trolley)별 Consumable·Reagent 개수 (DS-0068)

## 규칙

1. Load Consumables and Reagents에 들어가면 Select Trolley Popup(LI-TSS-PSI-01)이 먼저 뜸. 목록은 Sample 구성을 마쳤고, 그 Sample Trolley의 마지막 Socket을 회수 Trolley로 반환하기 전인 Sample Trolley이며(Run Start 뒤 검사 중인 Trolley도 나옴), Setup Date/Time 내림차순임. STAT 탭에서는 STAT Storage(한 행)를 고를 수 있음 (DS-0068).
2. Sample Trolley 또는 STAT Storage를 고르는 순간 L-IOS가 그 Sample 정보를 장비 제어 시스템으로 보내고, 장비 제어 시스템이 DWP 배치 계획(DWP 배치 개수 · DWP별 배치 진행 순서 · DWP별 필요한 Consumable·Reagent 종류와 수량)을 세워 L-IOS로 보냄. L-IOS는 그 계획을 저장하고, 필요한 Rack 개수로 Consumable Trolley 대수 · 투입 순서와 Trolley(차례)별 필요 수량을 안내하며, 사용자는 그 수량을 보고 Tray를 구성함. 구성한 Consumable Trolley는 그 차례에 배정된 DWP와 연결됨 (투입 뒤는 POL-LOD-001 규칙 4). STAT Storage Sample은 STAT용 Consumable Trolley(STAT용 PK/IC 포함)로 따로 구성함 (POL-LOD-003 규칙 2). [Skip]하면 필요 수량 없이 모든 Consumable·Reagent를 스캔할 수 있음.
3. Trolley를 고른 경우에만: 필요 목록에 없는 Consumable·Reagent를 스캔하면 스캔할 때마다 MS_Confirm_027을 보여 주고, OK면 적재하며 수량을 `NN/-`로 표기함([Done] 때 반영). 필요 수량을 이미 다 채운 항목도 더 적재할 수 있음. 다른 Sample Trolley를 골라 적재한 Consumable Tray를 스캔하면 MS_Confirm_026을 보여 주고, OK면 [Done] 때 앞 Trolley 몫에서 빼고 고른 Trolley 몫으로 바꿈(Skip Tray, 검사가 끝난 Trolley 몫 Tray는 묻지 않음).
4. 필요 수량은 [Done] 기준으로 고른 Sample Trolley · STAT Storage의 그 차례(Consumable Trolley) 몫에 저장하고, 같은 차례를 다시 고르면 이어서 셈. 같은 작업에서 여러 Tray에 적재한 수량은 합침. [Remove]하거나 다른 위치로 옮기면(MS_Confirm_010) [Done] 때 원래 몫에서 뺌. Socket·Frame에 담는 Reagent는 Socket·Frame 1개를 1개로 셈. [Skip]으로 적재한 수량은 어느 Trolley 몫으로도 세지 않음.
5. 필요 수량은 개수로 세고, 스캔 완료 Toast(MS_Toast_003)는 Reagent의 반응 수를 스캔한 수 / 필요한 수(예: `24 rxns / 192 rxns`)로 보여 줌 (남은 수량이 있는 Reagent도 스캔할 수 있기 때문). Consumable 단위는 ea임. 필요 목록에 없는 항목은 `N/-`로, [Skip]이면 필요한 수 없이 스캔한 수만 보여 줌.
6. 데이터가 없는 Socket이나 Frame을 스캔하면 Step 1 guide Popup(LCR-01-03-01)으로 Reagent를 담고 Cap을 보충하고 Rack에 결합하는 과정을 안내함. 빈 Socket은 Standard Tube를 담으려는 것으로 봄 (PK/IC는 Load PK/IC Tubes에서 먼저 구성).
7. Step 1 guide Popup이 떠 있는 동안에도 스캔을 받음. 만료(MS_Alert_003), 폐기(MS_Alert_004) Alert과 필요 목록 외 항목(MS_Confirm_027) Confirm이 그대로 적용됨. Confirm_027에서 Cancel하면 Confirm만 닫히고 Popup은 남음. 정상 스캔 뒤에도 Popup은 닫히지 않으며, Popup이 열린 채 Tray slot을 스캔하면 닫히고 적재로 진행함. Step 1을 마치기 전에 닫으면 그 항목은 데이터가 없는 채로 남음.
8. 데이터가 있는 Tub Frame을 적재하면 MS_Alert_021 "Refill Tub spare caps and scan the tray slot."을 보여 주고 Tray slot 스캔으로 진행함.
9. Sample Socket·PCR Socket은 Consumable Tray에 적재할 수 없음 (MS_Alert_001). Sample Socket이 적재된 Tray를 스캔하면 MS_Confirm_009(Consumable 용으로 전환)를 보여 줌.
10. Consumable Trolley 1F에는 반드시 빈 Tray를 넣음. Prep 시스템에서 쓰던 Consumable·Reagent를 반환할 자리가 필요하기 때문임 (2F ~ 6F가 차 있으면 돌려놓을 곳이 없음). 품목이 모자라 Run 중에 Trolley를 바꿀 때를 늘 대비함.
11. 적재된 Tray를 1F에 두면 MS_Alert_023, 빈 Tray를 2F ~ 6F에 두면 MS_Alert_022를 보여 줌. 카운터 분모는 1F 빈 Tray를 포함해 6임.
12. Sample Tray가 적재된 Trolley를 스캔하면 MS_Confirm_012(Consumable 용으로 전환)를 보여 줌.
13. Tub는 어느 floor에 있든(1F 반환용 Tray에 돌아온 Tub 포함) 모두 Tub Cap Refill 목록에 나옴 (POL-LOD-004).

## 예외

- [Next] 버튼을 스캔 화면에서 뺄지는 팀 논의 중 (`old-pending/PD-0004.md`)
- 필요 수량을 넘겨 적재하는 것, 다른 Sample Trolley에 묶인 Tray를 다시 찍으면 앞 Trolley 몫에서 빼는 것, 지금 Trolley에 필요 없는 품목은 필요 수량 '-'로 표기하는 것(MT-20261103-01)은 2026-12-03 Figma MS Alert / Confirm 섹션(MS_Alert_020 사용 안 함, MS_Confirm_026 · 027)에 따라 규칙 3에 넣음. [Skip]으로 구성한 Tray 셈은 규칙 4

## 근거

- MS 적재 정책서 (20261102) common-loading-policy 2.3-1, consumables-tray 1·5장, consumables-trolley 2장
- 2026-11-03 사용자 답변: MS1(1F 빈 Tray, 분모 6), MS1-a(Tub는 모두 Cap 보충 목록), MS2(Select Trolley 목적), MS10(Guide Popup 중 스캔)
- `alert/alert-catalog-ms.csv`
- DS-0041 (2026-12-04 결정): Select Trolley 목록 조건을 「마지막 Socket을 회수 Trolley로 반환하기 전」으로 (LI-TSS-PSI-01 디스크립션 1, 365:315639 · 365:295031 화면대로)
- DS-0068 (2026-12-24 결정, 서보경): 필요 수량 계산을 장비 제어 시스템의 DWP 배치 계획 기준으로, Consumable Trolley 대수 · 투입 순서 안내, 고른 대상 · 차례와 배정 DWP 연결, STAT Storage용 Consumable Trolley (`devhandoff/MS-소모품트롤리-테스트-초안.md` 1 · 3장)

## 변경 이력

| 버전 | 날짜 | 내용 | 근거 (PD, PV, CR, ADR) |
| --- | --- | --- | --- |
| | 2026-11-03 | 최초 작성 | |
| | 2026-12-03 | MS 카탈로그 다시 정리에 맞춤: MS_Alert_020 뺌, MS_Confirm_026 · 027 넣음(규칙 3 · 7, 예외), MS_Alert_021 문구 | `alert/alert-catalog-ms.csv` |
| | 2026-12-04 | 규칙 1: Select Trolley 목록 조건을 「Run Start 전」에서 「마지막 Socket을 회수 Trolley로 반환하기 전」으로 바꿈 (Run Start 뒤 검사 중인 Trolley도 나옴) | DS-0041 |
| | 2026-12-23 | 규칙 5: 스캔 완료 Toast 수량 표기를 스캔한 수 / 필요한 수로 고치고, Consumable 단위 · 필요 목록 외 · [Skip]일 때 표기를 더함 | MS_Toast_003, 작업방 `Page 70`(2026-12-23 AS IS 화면 정의서) LI-TSS-PSI-LCR-01-03 세부 정의 |
| | 2026-12-24 | 정의 필요 수량 · 규칙 1 · 2 · 4 · 요약: 필요 수량을 L-IOS가 Sample 기준으로 계산 → 장비 제어 시스템 DWP 배치 계획의 차례(Consumable Trolley)별 수량으로. 고르는 순간 계획을 계산 · 저장, Consumable Trolley 대수 · 투입 순서 안내, 「고르기는 안내용, 데이터 연결 없음」을 지우고 배정 DWP와 연결, STAT 탭에서 STAT Storage도 고름(STAT용 Consumable Trolley 따로) | DS-0068 |
