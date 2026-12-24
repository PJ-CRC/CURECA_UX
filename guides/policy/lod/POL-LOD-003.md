---
id: POL-LOD-003
title: STAT Storage
summary: STAT Storage는 Sample Socket만 받으며, 사용자 접근 공간 4칸과 Buffer 공간 8칸으로 나뉘고, Run 중에 STAT Storage에 넣은 Sample은 Sample Trolley의 Sample 검사를 모두 마친 뒤 검사하고(순서는 POL-SMP-008, STAT용 Consumable Trolley는 따로 구성), 쓴 Sample은 사용자 접근 공간으로만 돌아옴
domain: LOD
menus: [Material Setup, Run]
cids: [LI-TSS-DXI-01, LI-RUN-01]
status: 확정
version:
date: 2026-11-03
sources: [정책서_2026.08.28 > 트롤리 도킹 & Drawer Loading > STAT Storage 입고 및 회수 정책, LI-TSS-DXI-01 디스크립션, POL-SMP-008, 팀원 POL-DCK-04, 2026-11-03 사용자 답변 (MS14)]
provisional: []
alerts: [MS_Alert_001, MS_Alert_015]
data: []
replaced_by:
---
# POL-LOD-003 STAT Storage

## 정의

- STAT Storage: Sample Pre-treatment Module의 Storage. 사용자 접근 공간과 Buffer 공간(8칸)으로 나뉨. 사용자 접근 공간은 Sample Pre-treatment 제조사에 따라 단디메카 4칸, 로체시스템즈 3칸으로 운영할 예정임 (Teams 글 T13. 원문 "반디"는 단디메카의 오타, 2026-11-06 사용자 확인)
- STAT Sample: LIS에서 오더를 받을 때 STAT(응급) 값이 체크되어 온 Sample (POL-SMP-008). STAT Storage에는 STAT Sample뿐 아니라 일반 Sample도 넣을 수 있음

## 규칙

1. STAT Storage에는 Sample Socket만 넣음. Consumable·Reagent, PK Tube, IC는 넣지 않음 (Trolley로 넣음). Load Materials에서 Sample이 없는 Socket은 MS_Alert_015, Reagent Socket은 MS_Alert_001을 보여 줌.
2. Run 중에 STAT Storage에 Sample을 넣으면 Sample Trolley의 Sample 검사를 모두 마친 뒤 검사함(이어서 Run Start한 새 Sample Trolley보다는 먼저). 처리 순서는 POL-SMP-008을 따름. Sample을 넣은 뒤 사용자가 화면에서 [Run]을 눌러야 검사가 시작됨. STAT Storage Sample에 필요한 Consumable·Reagent는 Sample Trolley와 같은 방식의 DWP 배치 계획으로 STAT용 Consumable Trolley(STAT용 PK/IC 포함)를 따로 구성함 (POL-MAT-007 규칙 2, DS-0068).
3. 쓴 Sample은 Buffer 공간(8칸)이 아닌 사용자 접근 공간으로만 돌아옴.
4. Sample Rack(Socket 포함)을 넣은 칸은 그 Rack이 돌아올 자리이므로, 돌아올 때까지 다른 Rack을 넣을 수 없음 (Teams 글 T13).
5. 제조사가 달라도 Load Materials 화면(LI-TSS-DXI-01)은 같음. 넣을 수 있는 칸 수를 세는 영역만 3 또는 4로 보여 줌 (2026-11-06 사용자 확인, 디스크립션에 반영됨).

## 이유

- 규칙 1: 예전(8월 정책서)에는 Sample과 함께 Consumable · Reagent, PK Tube, IC도 STAT으로 넣을 수 있었으나 최종으로 Sample만 넣도록 정함 (2026-11-03 MS14, Teams 글 T13).
- 규칙 4: 쓴 Sample은 사용자 접근 공간으로만 돌아오므로(규칙 3), 넣은 칸을 비워 두지 않으면 돌아올 자리가 없음.

## 예외

없음

## 질문

1. ~~"반디"가 어느 제조사인지, 화면에 반영해야 하는지~~ → 단디메카. 화면은 같고 칸 수 영역만 3 · 4 (규칙 5, 2026-11-06 답)
2. (규칙 4) 돌아올 때까지 막힌 칸을 스캔하면 띄울 Alert ID, 화면에서 막힌 칸을 어떻게 보여 주는지
3. 사용자 접근 공간이 모두 막혀 있으면 STAT Sample을 넣을 수 없는지

## 근거

- 정책서_2026.08.28 "STAT Storage 입고 및 회수 정책"
- LI-TSS-DXI-01 디스크립션 1 (Sample Socket, 빈 Socket MS_Alert_015, Reagent Socket MS_Alert_001)
- 팀원 POL-DCK-04, POL-SMP-008
- 2026-11-03 사용자 답변 (MS14): STAT은 이제 Sample만 넣도록 정책이 바뀜. 8월 정책서의 Consumable·Reagent·PK Tube·IC 입고와 STAT 품목 우선 소모는 이전 내역
- Teams 글 2026-11-06 T13 "STAT Storage 정책 변경" (Sample만, 제조사별 칸 수, 돌아올 칸 비워 둠)
- DS-0068 (2026-12-24 결정, 서보경): Run 중 STAT은 Sample Trolley의 Sample 검사를 모두 마친 뒤(새 Sample Trolley보다는 먼저, 2026-12-24 팀즈로 「지금 돌고 있는 Consumable Trolley까지 마친 다음 순번」을 바꿈), STAT용 Consumable Trolley 따로 구성 (규칙 2)

## 변경 이력

| 버전 | 날짜 | 내용 | 근거 (PD, PV, CR, ADR) |
| --- | --- | --- | --- |
| | 2026-11-03 | 최초 작성 (이전 ID: 팀원 POL-DCK-04) | |
| | 2026-11-03 | STAT Storage는 Sample Socket만 (MS14) | 사용자 답변 |
| | 2026-11-06 | 사용자 접근 공간 칸 수를 제조사별로(단디메카 4 · 로체시스템즈 3칸), Rack이 돌아올 칸은 비워 둠 (규칙 4), 화면은 칸 수 영역만 다름 (규칙 5) | Teams 글 T13, 사용자 확인 |
| | 2026-11-18 | Module · Unit 이름 바꿈: Prep Consumable Storage → Consumable Storage, Sample Preparation Module → Sample Pre-treatment, Sample Pretreatment → Sample Processing, Sample Aliquot → Sample Aliquoting. 검사 단계 · Prep 시스템의 Sample Preparation은 그대로 | 사용자 결정 (서보경), `glossary/modules.csv` · `module-units.csv` |
| | 2026-12-09 | STAT Sample 정의를 「LIS에서 STAT 값이 체크되어 온 Sample」로 바꾸고, STAT Storage에는 일반 Sample도 넣을 수 있음을 더함. 요약의 먼저 검사하는 대상을 STAT Storage에 넣은 Sample로 고침 | DS-0047 (작업 기록 20261208-서보경-run-report) |
| | 2026-12-24 | 규칙 2 · 요약: 「Run 중 넣으면 Trolley의 Sample보다 먼저 검사」 → 「지금 돌고 있는 Consumable Trolley까지 마친 뒤, 남은 Consumable Trolley보다 먼저 검사」(순서는 POL-SMP-008), STAT용 Consumable Trolley(STAT용 PK/IC 포함) 따로 구성을 더함 | DS-0068 |
| | 2026-12-24 | 규칙 2 · 요약 · 근거: 「지금 돌고 있는 Consumable Trolley까지 마친 뒤, 남은 Consumable Trolley보다 먼저 검사」 → 「Sample Trolley의 Sample 검사를 모두 마친 뒤 검사(새 Sample Trolley보다는 먼저, 순서는 POL-SMP-008)」. STAT용 Consumable Trolley 따로 구성은 그대로 | DS-0068 (후속 확인 바뀜) |
