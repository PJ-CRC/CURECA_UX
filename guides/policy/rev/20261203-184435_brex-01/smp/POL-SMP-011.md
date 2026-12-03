---
id: POL-SMP-011
title: DWP 배치 규칙
summary: 의뢰 검사에 쓸 수 있는 추출 장치를 확인한 뒤 추출 장치 할당 정책으로 M9600과 STARlet 중 하나를 정하고, M9600은 DWP 하나에 96 Sample, STARlet은 94 Sample씩 배치하며(나머지가 1~9이면 마지막 DWP에 10개), 같은 제품군 Sample끼리 순서대로 놓이게 스케줄링함
domain: SMP
menus: [Material Setup, Setting]
cids: [LI-TSS-PSI-SAM, LI-TSS-PSI-SAM-03-02, LI-TSS-PSI-SAM-03-03, LI-TSS-PSI-01, TI-STN-01, LI-STN-01]
status: 확정
version:
date: 2026-12-03
sources: [2026-12-03 사용자 제공 「DWP 배치 룰 (기본)」 표, 2026-12-03 사용자 제공 DWP 배치 예시]
provisional: []
alerts: []
data: [glossary/module-units.csv]
replaced_by:
---
# POL-SMP-011 DWP 배치 규칙

## 정의

- M9600: High-throughput Extraction의 추출 Device. STARlet: Flexible Extraction의 추출 Device (`glossary/module-units.csv`)
- 배치 예시 기준으로 M9600은 LB DWP(STARMag M96 Kit)에, STARlet은 Empty DWP(96-DWP)에 Sample을 넣음
- 제품군: 원문 표기를 그대로 씀. 검사군(POL-TST-010)과 같은 뜻인지는 질문 1

| 추출 장치 | DWP 하나에 넣는 Sample 수 |
| --- | --- |
| M9600 | 96 |
| STARlet | 94 (나머지가 1~9일 때는 규칙 4) |

## 규칙

1. 의뢰 검사에 쓸 수 있는 핵산 추출 장치를 먼저 확인함. 씨젠 PCR kit 매뉴얼에는 M9600을 쓰지 않는 제품이 있으나, CURECA에서는 모든 제품에 대해 사용자가 원하면 M9600과 STARlet을 모두 쓸 수 있게 함. 그래서 고객처마다 설정이 다를 수 있음 (Extraction Module Usage Setting, POL-TST-005).
2. M9600과 STARlet을 모두 쓸 수 있으면 사용자가 정한 추출 장치 할당 정책(POL-TST-004)에 따라 정함.
   - TAT 우선 (Prioritize TAT Reduction): M9600을 먼저 고름
   - Cost 우선 (Prioritize Cost Reduction): Sample 수가 기준 이상이면 M9600, 미만이면 STARlet을 고름. 기준 Sample 수는 바꿀 수 있음 (원문 예: 64, POL-TST-004 Setting count)
3. M9600을 고르면 DWP 하나에 96 Sample씩 채워 분주함.
4. STARlet을 고르면 DWP 하나에 94 Sample씩 배치함. 단, Sample 수를 94로 나눈 나머지가 1~9이면, 94개씩 분주하다가 남은 Sample이 95~103개가 되었을 때 DWP 하나에는 (남은 Sample 수 − 10)개를 배치하고, 마지막 DWP에는 10개를 배치함. STARMag 96 Universal Cartridge Kit는 96 Test 분량의 시약을 10회 안에 모두 써야 하기 때문임.
   - 예: Sample 190개 → 94개, 86개, 10개
5. 같은 제품군에 속하는 Sample끼리 DWP에 순서대로 배치되도록 스케줄링함.
6. Material Setup의 Load Samples into Trolley로 구성한 Sample Trolley의 Sample은 이 규칙으로 추출 장치와 DWP에 배치됨. 그 Sample Trolley를 기준으로 계산하는 Consumable·Reagent 필요 수량(POL-MAT-007 규칙 2, POL-MAT-008 규칙 11)의 DWP와 추출 Reagent 수도 이 배치를 따름.
7. Sample 하나는 조합 검사여도 DWP 한 칸에 분주함. 검사군이 달라 IC가 여럿 필요하면(예: RP와 PB) 그 IC들을 같은 칸에 함께 분주함. RP1 · RP2 · RP3 조합은 RP1의 IC(RP-V IC) 하나로 대신함 (POL-MAT-009 규칙 8). 그래서 DWP 칸 수는 Sample 수와 같고, IC는 Sample마다 필요한 IC 종류 수만큼 씀.

## 예시 (2026-12-03 사용자 제공 배치 예시)

종합검사 예시(2026-12-03 사용자 제공)의 Sample 300개를 이 규칙으로 배치한 것임. Swab · Saliva · Sputum(RP · PB), Raw stool · Fecal swab(GI)은 M9600, Urine · Thinprep(STI-EA · HPV28), SurePath(HPV28)는 STARlet으로 감. DWP는 1열 A~H, 2열 A~H 순서로 채움.

| DWP | 넣은 Sample | 수 |
| --- | --- | --- |
| M9600 LB DWP 1 | Swab 1~30, Saliva 1~30, Sputum 1~30, Raw stool 1~6 | 96 |
| M9600 LB DWP 2 | Raw stool 7~30, F. Swab 1~30 | 54 |
| STARlet Empty DWP 1 | Urine 1~30, Thinprep 1~64 (G12 · H12는 비움) | 94 |
| STARlet Empty DWP 2 | Thinprep 65~90, SurePath 1~30 | 56 |

- 한 DWP에 여러 Sample type이 함께 들어감.
- 마지막 DWP는 다 차지 않을 수 있음.
- M9600 LB DWP 1의 칸마다 넣는 IC: RP만 하는 Sample은 RP1 IC, RP와 PB를 함께 하는 Sample은 RP1 IC와 PB IC, PB만 하는 Sample은 PB IC, GI-V만 하는 Raw stool은 GI-V IC (규칙 7)
- DWP에 놓이는 순서는 Sample Trolley에 적재한 순서(사용자가 질환 → Sample type → Tube type 순으로 분류해 적재)를 장치별로 나눈 순서와 같음.

## 참고

- STAT Sample은 Trolley에서 온 Sample과 같은 DWP에 넣지 않음 (POL-SMP-008 규칙 4).
- DWP 하나에 넣는 Sample 수가 추출 장치(96 · 94), 나머지 규칙, 고객처 설정에 따라 달라지고 한 DWP에 여러 Sample type이 섞이므로, Consumable Tray를 Sample 수(예: 96)로 딱 맞춰 묶을 수 없음 (2026-12-03 MS 소모품 Trolley 리뉴얼 논의, 사용자 설명).

## 질문

1. 「제품군」이 검사군(POL-TST-010)과 같은 뜻인지
2. Cost 우선의 기준 64가 기본값인지 (POL-TST-004에는 Setting count 1~94만 있고 기본값이 없음)
3. STARlet DWP에서 비우는 2칸(예시 G12 · H12)을 무엇에 쓰는지
4. ~~배치 예시에서 Sample type을 놓는 순서의 기준~~ → Sample Trolley 적재 순서를 장치별로 나눈 순서 (예시, 2026-12-03 사용자 확인)

## 예외

없음

## 근거

- 2026-12-03 사용자 제공 「DWP 배치 룰 (기본)」 표 1 ~ 5 (규칙 1 ~ 5)
- 2026-12-03 사용자 제공 DWP 배치 예시 (예시). 같은 날 제공한 종합검사 예시(Sample type별 의뢰 검사 · Tube type · Sample Tray 배치)를 따라 만든 것임 (사용자 확인)
- 규칙 6: 2026-12-03 사용자 요청 (MS 검체 적재 메뉴와 정책 연계)
- 규칙 7: 2026-12-03 사용자 제공 「M9600 LB DWP」 칸별 IC 예시, 사용자 설명 "같이 분주한다"

## 변경 이력

| 버전 | 날짜 | 내용 | 근거 (PD, PV, CR, ADR) |
| --- | --- | --- | --- |
| | 2026-12-03 | 최초 작성 | 사용자 제공 DWP 배치 룰 (기본) · 배치 예시 |
| | 2026-12-03 | 예시의 출처(종합검사 예시)와 DWP 놓는 순서를 적음, 질문 4 답 | 사용자 확인 |
| | 2026-12-03 | 조합 검사는 DWP 한 칸에 분주하고 IC를 함께 넣음 (규칙 7), 칸별 IC 예시 | 사용자 제공 예시 · 설명 |
