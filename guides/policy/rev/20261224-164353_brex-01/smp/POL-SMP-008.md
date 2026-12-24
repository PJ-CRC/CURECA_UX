---
id: POL-SMP-008
title: STAT 검사
summary: STAT Sample은 LIS에서 STAT 값이 체크되어 온 Sample이며, 검사 중인 Trolley가 있을 때 STAT Storage에 Sample을 넣고 Run하면 진행 중인 Sample Trolley의 Sample 검사를 모두 마친 뒤 STAT Storage의 Sample을 처리함(이어서 Run Start한 새 Sample Trolley보다는 먼저)
domain: SMP
menus: [Material Setup, Test Management, Run, Information]
cids: [LI-TSS-DXI-01, TI-TMG-01, LI-TMG-01, TI-TMG-02, LI-TMG-02, LI-RUN-01, TI-INF-03-02]
status: 확정
version:
date: 2026-11-02
sources: [정책서_2026.08.28 > 검체/검사 정의 > STAT을 통한 검사, 팀원 Q8 (팀원 쪽 사용자 확인 2026-10-15)]
provisional: []
alerts: []
data: []
replaced_by:
---
# POL-SMP-008 STAT 검사

## 정의

- STAT Sample: LIS에서 오더를 받을 때 STAT(응급) 값이 체크되어 온 Sample. 8월 정책서의 "STAT 상태의 검체"는 응급 Sample을 뜻함
- STAT Storage: 응급으로 검사할 Sample을 넣는 Storage. STAT Sample뿐 아니라 일반 Sample도 넣을 수 있음 (POL-LOD-003)

## 규칙

1. 검사가 진행 중인 Trolley가 있을 때 STAT Storage에 Sample을 넣으면:
   - STAT Storage에 넣은 Sample이 없으면: 진행 중인 Trolley의 Sample을 모두 처리한 뒤 이어서 진행함
   - STAT Storage에 넣은 Sample이 1개라도 있으면: 진행 중인 Sample Trolley의 Sample 검사를 모두 마친 뒤 STAT Storage에 넣은 Sample(STAT용 Consumable Trolley, POL-LOD-003 규칙 2)을 처리함. STAT 우선순위가 높아 이어서 Run Start한 새 Sample Trolley보다는 먼저 처리함 (DS-0068). 처리 순서:
     - Sample Trolley와 STAT Storage Sample을 함께 넣고 [Run Start]: STAT → 1 → 2 …
     - Run 중간에 STAT Storage에 넣고 [Run]: Sample Trolley의 Consumable Trolley 순번을 모두 마친 뒤 STAT. 예) Sample Trolley A의 Consumable Trolley 4대 → 1 → 2 → 3 → 4 → STAT
     - A 검사 중 STAT Storage에 넣고 이어서 새 Sample Trolley B도 [Run Start]: A의 남은 순번 → STAT → B
2. 이때 STAT Storage에 넣은 Sample은 별도 Batch로 잡힘 (POL-SMP-004 규칙 3).
3. Test Order와 Run 준비 화면은 Total Sample과 함께 STAT Sample 수를 따로 보여 줌.
4. Inbound Trolley에서 온 Sample과 STAT Storage에서 온 Sample은 같은 96-DWP에 분주하지 않음. Inbound Trolley Sample의 96-DWP가 다 차지 않았어도 STAT Storage에 넣은 Sample은 다른 96-DWP에 분주해 나눠 검사함 (MT-20260828-01, 2026-11-06 사용자 설명).
5. STAT Storage에 넣은 Sample을 먼저 처리하는 동안에도 앞 Batch의 TAT는 멈추지 않고 늘어남 (MT-20260828-01).

## 이유

- 규칙 4: 두 Batch의 Sample을 한 96-DWP에 섞으면 Batch별로 결과와 시간을 나눠 볼 수 없으므로, 96-DWP를 따로 씀.

## 예외

없음

## 근거

- 정책서_2026.08.28 "STAT을 통한 검사"
- STAT = 응급 Sample: 팀원 쪽 사용자 확인 2026-10-15 (`policy/policy-backlog.md` 추가할 것 15)
- STAT Sample = LIS에서 STAT 값으로 받은 Sample, STAT Storage에는 일반 Sample도 넣음: DS-0047 결정 (2026-12-08, 서보경)
- STAT은 진행 중인 Sample Trolley의 Sample 검사를 모두 마친 뒤(새 Sample Trolley보다는 먼저), 처리 순서 3가지: DS-0068 결정 (2026-12-24 팀즈, 서보경. 같은 날 앞 결정 「지금 투입된 Consumable Trolley까지 마친 다음 순번」을 바꿈)
- STAT Storage의 투입·도킹 규칙은 LOD 정책에서 다룸 (Material Setup 2차 포함 때)

## 변경 이력

| 버전 | 날짜 | 내용 | 근거 (PD, PV, CR, ADR) |
| --- | --- | --- | --- |
| | 2026-11-02 | 최초 작성 (이전 ID: 팀원 POL-SMP-10) | |
| | 2026-11-06 | STAT은 처리 중이던 Socket까지 마친 뒤 처리(규칙 1), 96-DWP를 나눔(규칙 4), 앞 Batch TAT는 계속 늘어남(규칙 5) | MT-20260828-01, 사용자 설명 |
| | 2026-11-18 | Module · Unit 이름 바꿈: Prep Consumable Storage → Consumable Storage, Sample Preparation Module → Sample Pre-treatment, Sample Pretreatment → Sample Processing, Sample Aliquot → Sample Aliquoting. 검사 단계 · Prep 시스템의 Sample Preparation은 그대로 | 사용자 결정 (서보경), `glossary/modules.csv` · `module-units.csv` |
| | 2026-12-09 | STAT Sample 정의를 「LIS에서 STAT 값이 체크되어 온 Sample」로 바꾸고 STAT Storage 정의를 더함(일반 Sample도 넣음). 먼저 처리 · 별도 Batch · 96-DWP 나눔(규칙 1 · 2 · 4 · 5)은 STAT Storage에 넣은 Sample 기준으로 고침. cids에 TI-INF-03-02 | DS-0047 (작업 기록 20261208-서보경-run-report) |
| | 2026-12-24 | 요약 · 규칙 1: 「Inbound Trolley에서 가져와 처리하던 Socket까지만 처리하고 STAT」 → 「지금 투입된 Consumable Trolley에 배정된 DWP까지 마치고 STAT, 그다음 남은 Consumable Trolley」, 처리 순서 3가지를 더함. 규칙 2 · 4 · 5는 그대로 | DS-0068 |
| | 2026-12-24 | 요약 · 규칙 1: 「지금 투입된 Consumable Trolley에 배정된 DWP까지 마치고 STAT → 남은 Consumable Trolley」 → 「진행 중인 Sample Trolley의 Sample 검사를 모두 마친 뒤 STAT(이어서 Run Start한 새 Sample Trolley보다는 먼저)」, 처리 순서 예시를 1 → 2 → 3 → 4 → STAT, A의 남은 순번 → STAT → B로 | DS-0068 (후속 확인 바뀜) |
