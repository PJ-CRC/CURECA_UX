---
id: POL-SMP-012
title: PCR Plate 분주 규칙
summary: PCR Plate는 96칸이며, 한 제품으로 한 판이 충분하면 한 판에 한 제품만 넣고, 같은 종합 검사 단위의 두 제품이 한 판에 들어가면 함께 넣으며, 대조는 제품마다 NC 1칸과 그 제품의 PC 수만큼 넣고 HPV28은 A set · B set 두 판에 넣음
domain: SMP
menus: [Sample Tracking, Material Setup]
cids: [LI-SPT-03, LI-SPT-03-01, TI-SPT-03, TI-SPT-03-01, LI-TSS-PSI-LPR-01]
status: 확정
version:
date: 2026-12-03
sources: [2026-12-03 사용자 제공 PCR Plate 분주 예시, 2026-12-03 사용자 설명 "한 판에 하나만으로도 충분하면 1개만, 2개 검사군도 소화 가능하면 한 판에 담음, 단 종합검사 단위로 묶임"]
provisional: []
alerts: []
data: [glossary/pcr-reagents.csv]
replaced_by:
---
# POL-SMP-012 PCR Plate 분주 규칙

## 정의

- PCR Plate: 96칸 (A ~ H × 1 ~ 12)
- 대조: NC(Negative Control), PC(Positive Control)

| 제품 | 대조 | 판 |
| --- | --- | --- |
| 일반 제품 | NC 1 + PC 1 | 한 판 |
| Allplex™ HPV28 Detection | NC 1 + PC 3 (PC1 · PC2 · PC3) | A set(A MOM) · B set(B MOM) 두 판 |

## 규칙

1. 한 제품의 Sample과 대조가 PCR Plate 한 판에 모두 들어가면 그 판에는 그 제품만 넣음.
2. 두 제품의 Sample과 대조가 한 판(96칸)에 함께 들어가고, 두 제품이 같은 종합 검사 단위에 속하면 한 판에 함께 넣음.
3. 대조는 제품마다 넣음: NC 1칸, PC는 그 제품의 PC 수만큼. 두 제품을 한 판에 넣으면 대조도 제품마다 따로 넣음.
4. 한 제품의 Sample이 대조를 포함해 한 판을 넘으면 여러 판에 나누고, 판마다 그 제품의 대조를 넣음 (대조 2칸, 2026-12-03 사용자 확인).
5. Allplex™ HPV28 Detection은 Sample마다 A MOM과 B MOM으로 두 번 반응하므로, A set 판과 B set 판에 같은 배치로 넣고 판마다 NC 1 + PC 3을 넣음.
6. Sample은 1열 A ~ H, 2열 A ~ H 순서로 채우고, 대조는 그 제품의 마지막 Sample 다음 칸에 NC, PC 순서로 놓음. 두 제품을 한 판에 넣으면 앞 제품의 Sample과 대조 다음 칸부터 뒤 제품을 이어서 놓음.
7. Material Setup에서 Sample Trolley를 기준으로 계산하는 PCR Reagent 필요 수량(POL-MAT-008 규칙 11)은 이 분주의 반응 수(Sample + 대조)를 따름. Sample이 DWP에 놓이는 순서는 POL-SMP-011을 따름.

## 예시 (2026-12-03 사용자 제공 PCR Plate 분주 예시)

POL-SMP-011 예시와 같은 종합검사 예시의 Sample 300개를 분주한 것임. RP1 · RP2 판은 예시 이미지에 없음.

| PCR Plate | 넣은 것 | 칸 |
| --- | --- | --- |
| RP3 | Swab 11 ~ 30, Saliva 11 ~ 30, Sputum 16 ~ 30 (55) + RP3 NC · PC | 57 |
| PB | Swab 21 ~ 30, Saliva 21 ~ 30, Sputum 1 ~ 30 (50) + PB NC · PC | 52 |
| GI-V, GI-B(I) | GI-V 40 (Raw stool 1 ~ 10 · 21 ~ 30, F. swab 1 ~ 10 · 21 ~ 30) + NC · PC, 이어서 GI-B(I) 50 (Raw stool 11 ~ 30, F. swab 1 ~ 30) + NC · PC | 94 |
| GI-B(II), GI-P | GI-B(II) 50 + NC · PC, 이어서 GI-P 20 + NC · PC | 74 |
| STI-EA | Urine 1 ~ 30, Thinprep 1 ~ 60 (90) + STI-EA NC · PC | 92 |
| HPV28-A set | Thinprep 31 ~ 90, SurePath 1 ~ 30 (90) + HPV28-A NC · PC1 ~ PC3 | 94 |
| HPV28-B set | HPV28-A set과 같은 배치 + HPV28-B NC · PC1 ~ PC3 | 94 |

- RP3(57칸)와 PB(52칸)는 합치면 96칸을 넘어 따로 들어감.

## 질문

1. 「종합 검사 단위」가 검사군(POL-TST-010)과 같은 뜻인지
2. PC가 여러 개인 다른 제품(예: Anyplex™II STI-12 Detection의 PC1 ~ PC3)도 PC 수만큼 넣는지
3. 한 판에 함께 넣을 두 제품을 고르는 순서 (예시: GI-V + GI-B(I), GI-B(II) + GI-P)

## 예외

없음

## 근거

- 2026-12-03 사용자 제공 PCR Plate 분주 예시 (규칙 1 ~ 3 · 5 · 6, 예시)
- 2026-12-03 사용자 설명 "한 판에 하나만으로도 충분하면 1개만, 2개 검사군도 소화 가능하면 한 판에 담음, 단 종합검사 단위로 묶임" (규칙 1 · 2)
- 규칙 4: 2026-12-03 사용자 확인 (PCR Plate 대조 2칸)
- 규칙 7: POL-MAT-008 규칙 11, POL-SMP-011과 연계

## 변경 이력

| 버전 | 날짜 | 내용 | 근거 (PD, PV, CR, ADR) |
| --- | --- | --- | --- |
| | 2026-12-03 | 최초 작성 | 사용자 제공 PCR Plate 분주 예시 · 설명 |
