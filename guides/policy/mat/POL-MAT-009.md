---
id: POL-MAT-009
title: Group Lots (Lot 구성)
summary: Group Lots는 같은 박스에서 나온 구성품을 하나의 Lot으로 묶는 단계로, Universal Cartridge Kit는 EB Tub·MB Tube·PK Tube를, PCR Reagent는 PCR box와 박스 안의 모든 Tube를 묶으며, Lot을 구성한 PK/IC Tube와 PCR box만 Socket에 적재할 수 있음
domain: MAT
menus: [Material Setup]
cids: [LI-TSS-LTG, LI-TSS-LTG-01-01, LI-TSS-LTG-01-02, LI-TSS-LTG-02-01, LI-TSS-LTG-02-02, LI-TSS-LTG-02-03]
status: 확정
version:
date: 2026-11-03
sources: [정책서_2026.08.28 > 시약/소모품 사용 및 폐기 > 동일 Lot 사용, PCR 시약 IC 사용 정책, LI-TSS-LTG·LTG-01-01·LTG-02-01 ~ 02-03 디스크립션, alert/alert-catalog-ms.csv, 2026-11-03 사용자 답변 (MS3), 팀원 POL-RGT-04·07, DS-0015 (2026-11-27 회의록 m20261127-ddd068)]
provisional: []
alerts: [MS_Alert_002, MS_Alert_003, MS_Alert_004, MS_Alert_005, MS_Alert_032, MS_Alert_035, MS_Confirm_029, MS_Confirm_030]
data: [glossary/consumables.csv, glossary/pcr-reagents.csv]
replaced_by:
---
# POL-MAT-009 Group Lots (Lot 구성)

## 정의

| Lot | 묶는 구성품 | 화면 |
| --- | --- | --- |
| STARMag Universal Cartridge Kit (Group Universal Cartridge Kit) | EB Tub, MB Tube, PK Tube | LI-TSS-LTG-01-01 → 01-02 |
| PCR Reagent Kit (Group PCR Reagent Kit) | PCR box와 박스 안의 모든 Tube (MOM, Enzyme · Buffer, RNase-free Water, PC, SD, IC 등. 제품마다 `glossary/pcr-reagents.csv` 구성품) | LI-TSS-LTG-02-01 → 02-02 → 02-03 |

## 규칙

1. 같은 박스에서 나온 구성품끼리 쓰는 것이 원칙임. PCR Reagent는 반드시 같은 박스(Lot)끼리 쓰고 다른 박스와 섞어 쓰지 않음. 추출 Reagent(STARMag M96 Kit, STARMag Universal Cartridge Kit)는 권고라, Lot이 맞는 것이 없으면 맞지 않는 것도 씀 (POL-INV-007).
2. PK Tube와 IC는 다른 구성품과 Barcode 체계가 달라, 같은 박스에서 나온 것임을 데이터로 묶기 위해 Lot을 구성함. PCR Reagent는 IC만이 아니라 박스 안의 모든 Tube를 같은 박스의 것으로 묶기 위해 Lot을 구성함.
3. Universal Cartridge Kit는 EB Tub, MB Tube, PK Tube를 모두 스캔해야 [Done]이 활성화됨. PCR Reagent Kit는 PCR box를 스캔한 뒤(LI-TSS-LTG-02-01) 박스 안의 모든 Tube를 스캔해야(LI-TSS-LTG-02-02) [Done]이 활성화됨.
4. 스캔할 때 확인하는 것은 스캔 대상마다 다름.
   - Universal Cartridge Kit 구성품 (LI-TSS-LTG-01-01): 이번 작업에서 이미 스캔한 Reagent(이미 스캔한 종류의 다른 Reagent 포함)는 MS_Alert_002, 만료는 MS_Alert_003, 폐기는 MS_Alert_004, 이미 Lot을 구성한 Reagent는 MS_Alert_005를 보여 줌.
   - PCR box (LI-TSS-LTG-02-01, 완료 화면 02-03): 만료는 MS_Alert_003을 보여 줌. 이미 Lot을 구성한 PCR box면 MS_Confirm_030으로 Lot을 다시 구성할지 묻고, [OK]면 기존 Lot 구성을 풀고 스캔 가이드로 이동함([Done]에서 반영).
   - PCR box 안의 Tube (LI-TSS-LTG-02-02): 이번 작업에서 이미 스캔한 Tube는 MS_Alert_002, 폐기는 MS_Alert_004, 이미 Lot을 구성한 Tube는 MS_Alert_005를 보여 줌. 만료는 PCR box를 스캔할 때 확인하므로 다시 보지 않음.
5. IC Tube가 없는 PCR box도 다른 PCR box와 같이 박스 안의 모든 Tube로 Lot을 구성해야 Load PCR Reagents에서 적재할 수 있음 (IC Tube 유무와 상관없음).
6. Lot을 구성한 PK/IC Tube와 PCR box만 Load PK/IC Tubes, Load PCR Reagents에서 적재할 수 있음 (POL-MAT-008 규칙 4).
7. [Done]에서 Lot과 그 구성품 데이터를 함께 저장하며, 저장에 실패하면 MS_Alert_032를 보여 줌 (POL-MAT-002).
8. 조합 검사에서 같은 IC를 쓰더라도 처음 구성할 때는 Reagent 박스마다 IC를 모두 구성함. 단, 실제 Run에서 Sample 하나에 RP 조합 검사를 할 때는 RP1 박스의 RP-V IC를 RP2·RP3 검사의 IC 대신 쓸 수 있음.
9. [Reset]은 스캔한 Reagent가 1개 이상이면 활성화됨(LI-TSS-LTG-01-01 · 02-02). 선택하면 MS_Confirm_029로 묻고, [Reset]이면 스캔한 Reagent를 모두 제거 예정으로 기록하고 MS_Alert_035를 보여 줌. 반영은 [Done]에서 함.

## 예외

없음

## 근거

- 정책서_2026.08.28 "동일 Lot 사용" (추출 Reagent는 권고, PCR Reagent는 Lot 일치 시에만), "PCR 시약 IC 사용 정책"
- LI-TSS-LTG 1, LI-TSS-LTG-01-01 1 ~ 3, LI-TSS-LTG-02-01 1 ~ 2, LI-TSS-LTG-02-02 1 ~ 3, LI-TSS-LTG-02-03 1 디스크립션
- DS-0015 (2026-11-27 고객(씨젠) 회의록 m20261127-ddd068): PCR 시약은 IC만이 아니라 박스 안의 모든 Tube를 Lot grouping함. IC Tube가 없는 PCR box도 Lot 구성(asis LI-TSS-LTG-02-01 · 02-02에서 MS_Alert_006 Case 취소선, 02-02는 PCR Box 구성품을 모두 스캔)
- 2026-11-03 사용자 답변 (MS3): PCR Reagent는 반드시, 추출 Reagent는 권고. PK·IC는 Barcode를 읽어 짝을 데이터로 묶음
- `alert/alert-catalog-ms.csv` MS_Alert_002 ~ 005 · 035, MS_Confirm_029 · 030 (2026-12-11 Figma MS 섹션 대조)

## 변경 이력

| 버전 | 날짜 | 내용 | 근거 (PD, PV, CR, ADR) |
| --- | --- | --- | --- |
| | 2026-11-03 | 최초 작성 (이전 ID: 팀원 POL-RGT-04 중 추출 Reagent 부분, POL-RGT-07) | |
| | 2026-12-11 | 규칙 4 · 5를 고치고 규칙 9를 더함: Figma MS 섹션 변경(MS_Alert_006 삭제, MS_Confirm_029 · 030 · MS_Alert_035 추가)에 맞춤 (정다예 요청) | |
| | 2026-12-15 | PCR Reagent Lot 구성을 IC만에서 박스 안의 모든 Tube로 넓힘: 정의 표 · summary · 규칙 2 · 3 고침, 규칙 5를 IC Tube가 없는 PCR box도 Lot 구성으로 고침, cids에 LI-TSS-LTG-02-03 더함 | DS-0015 |
| | 2026-12-23 | 규칙 4를 스캔 대상별(Universal Cartridge Kit 구성품 / PCR box / PCR box 안의 Tube)로 나눔: 만료는 PCR box에서, 폐기는 안의 Tube에서 확인하고, MS_Confirm_030은 완료 화면 02-03에도 적용. 규칙 9에 [Reset] 활성 조건을 더하고 정의 표 이름을 Group Universal Cartridge Kit · Group PCR Reagent Kit로 맞춤 | 작업방 `Page 70`(2026-12-23 AS IS 화면 정의서) LI-TSS-LTG-01-01 · 02-01 ~ 02-03 (v2.1.2) |
