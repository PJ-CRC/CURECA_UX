# Consumable Storage (전처리 소모품 저장소)

> Prep 시스템 · 검사 단계 Sample Preparation. 초안 v0.1 (2026-11-06)

## 역할

Prep 시스템(Sample Preparation)이 쓰는 Consumable · Reagent를 담은 Consumable Trolley를 받습니다.

## Unit

- Trolley, Door (`glossary/module-units.csv`)

## 다루는 것 (`glossary/consumables.csv`, `glossary/pcr-reagents.csv`의 저장 위치 "Consumable Storage > Trolley")

- Consumable: Wide Bore Tip, 1000 μL Tip, 300 μL Tip, Empty Standard Tube, 96-DWP, Stool Swab
- 전처리 Reagent: PBS · Saline · Prelyser Standard Tube, PBS · Saline Tub, LB Tub (Prep)
- 추출 Reagent 중 Prep에서 쓰는 것: LB DWP (STARMag M96 Kit), LB Tub · PK Tube (Universal Cartridge Kit)
- PCR Reagent 구성품 25개 (IC로 추정, `policy/policy-backlog.md` 고칠 것 12: IC는 PCR box에서 분리해 Prep 시스템 Trolley로)

## 특성 · 제약

1. Sample Trolley 한 대에 Consumable Trolley 여러 대를 구성할 수 있음. 대수 · 투입 순서는 장비 제어 시스템의 DWP 배치 계획으로 정해짐 (POL-LOD-001 규칙 3, POL-MAT-007 규칙 2, DS-0068)
2. Trolley에 배정된 DWP가 끝나면 PK/IC를 뺀 품목이 그 Trolley 1F 빈 Tray로 돌아오고, 반환 완료 알림 뒤 다음 Trolley가 필요하면 교체 알림이 뜸. PK/IC는 Run이 끝나야 마지막 Consumable Trolley로 돌아옴 (POL-LOD-001 규칙 4, POL-MAT-007 규칙 10, DS-0068)
3. Consumable Trolley가 도킹되지 않았거나 도킹했는데 읽은 Consumable 데이터가 없을 때, 또는 도킹된 Consumable Trolley 1층에 Tray가 없을 때 Run 준비로 넘어가지 않음 (POL-SMP-007 규칙 2, DS-0023)
4. Prep 시스템은 만료 Reagent를 쓰지 않고 Trolley로 반환함 (Dx는 자동 폐기) (POL-SMP-007 규칙 3)
5. 다 쓰지 않은 품목은 Trolley로 반환됨. Tip · Stool Swab은 쓴 것을 버리고 남은 것만, Tub · Tube · PK Tube · IC는 쓴 것도 남은 것과 함께 반환됨. Tub를 뺀 나머지를 다시 쓰려면 사용자가 쓴 것을 폐기하고 다시 구성함 (POL-INV-004 규칙 5)
6. Tub는 한 번 쓴 뒤 여분의 Cap을 넣어야 다시 씀. Trolley로 돌아오면 Cap 보충 Event Message를 띄우고, 사용자가 보충한 뒤 [Confirm]으로 알려 줌. Prep 시스템은 쓰기 전에 Cap을 확인하므로 쓰는 중에는 멈추지 않음 (지금 써야 하는데 Cap이 없으면 Error). Trolley 재사용 Tub 4종의 여분의 Cap은 Inventory Reagents Tab에서 그 Tub 바로 아래 「{Tub 이름} Spare Cap」 항목으로 보여 줌 (POL-LOD-004 규칙 21 ~ 26, DS-0014)
7. Trolley 구성 Carrier는 [Run Start] 때 리셋하지 않고, 품목이 모두 소진된 때만 리셋함. Run이 끝나면 Buffer 공간에서 쓰고 남은 품목이 돌아오기 때문임 (POL-MAT-010 규칙 5, 이유)
8. 도킹 방식은 제조사마다 다름 (POL-LOD-001 규칙 10 · 11, Sample Storage 문서)

## 관련 정책

POL-LOD-001, POL-LOD-004, POL-MAT-007, POL-MAT-009, POL-INV-003 · 004 · 006 · 007, POL-SMP-007

## 모르는 것

1. LB DWP · LB Tub가 Prep에 있는 이유: Prep에서 96-DWP에 LB를 미리 넣는 것인지 (추정), 아니면 Trolley로 옮겨 Extraction에 넣는 것인지
2. 같은 품목이 Trolley 여러 대에 있을 때 쓰는 순서
3. Trolley를 빼는 동안 Sample Pre-treatment는 Pausing이 되는지, 그냥 기다리는지
