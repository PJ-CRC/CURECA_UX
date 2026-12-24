---
id: POL-LOD-001
title: Trolley 도킹과 교체
summary: Trolley는 도킹하면 Barcode 스캔 없이 자동으로 인식되며, Consumable Trolley는 DWP 배치 계획의 투입 순서대로 넣고 배정된 DWP가 끝나면 교체 알림에 따라 바꾸며, Sample Trolley는 Run 하나에 한 대이며 Inbound Trolley의 Sample이 모두 처리 단계로 넘어가면 Outbound Trolley와 함께 바꿀 수 있음
domain: LOD
menus: [Run, Instrument, Inventory, Material Setup]
cids: [LI-RUN-P, LI-RUN-01, LI-INS-01-P, TI-IVT-02-T, LI-IVT-02-T, LI-TSS-PSI-SAM-03-02, LI-TSS-PSI-LCR-02-02]
status: 확정
version:
date: 2026-11-03
sources: [정책서_2026.08.28 > 트롤리 도킹 & Drawer Loading > 검체 및 소모품 트롤리 도킹/제어 정책, 저장 장치 도킹 상태값 정의, 팀원 POL-DCK-01·05·06 (팀원 쪽 사용자 확인 2026-10-16), 2026-11-03 사용자 답변 (MS1)]
provisional: []
alerts: []
data: [glossary/status-values.csv]
replaced_by:
---
# POL-LOD-001 Trolley 도킹과 교체

## 정의

- 저장 장치 도킹 상태 값과 정의는 `glossary/status-values.csv`의 저장 장치 도킹 상태가 기준임: Docked(Drawer 또는 Door가 닫힘), Undocked(열림)
- Sample Storage에는 Trolley 2대가 들어감: Inbound Trolley(Left Door, 투입), Outbound Trolley(Right Door, 회수)

## 규칙

1. Trolley를 Instrument에 도킹하면 Barcode를 따로 스캔하지 않아도 Instrument가 Trolley를 자동으로 인식함.
2. Trolley를 넣을 때는 Instrument의 Door Control로 Door 잠금을 풀고 Door를 열어 넣음 (POL-EQP-008).
3. Sample Trolley 한 대에 Consumable Trolley 여러 대를 구성할 수 있음. 대수 · 투입 순서는 장비 제어 시스템의 DWP 배치 계획으로 정해짐 (POL-MAT-007 규칙 2, DS-0068).
4. Consumable Trolley가 투입되면 L-IOS가 그 Trolley에 배정된 DWP 수량과 장착된 Consumable·Reagent 종류 · 수량을 장비 제어 시스템으로 보냄. Run 중 그 Trolley에 배정된 DWP 배치가 모두 끝나면 PK/IC를 뺀 품목을 그 Trolley 1F 빈 Tray로 반환하고(POL-MAT-007 규칙 10), 장비가 반환 완료 알림을 L-IOS로 보냄. 다음 Consumable Trolley가 필요하면 L-IOS가 교체 알림을 보여 줌. PK/IC는 Run이 끝나야 그 Sample Trolley의 마지막 Consumable Trolley로 반환됨 (DS-0068). 새 Sample Trolley를 이어서 [Run Start]하면(규칙 5 · 6) 그 Consumable Trolley는 앞 Sample Trolley의 마지막 Consumable Trolley(PK/IC 반환)와 그 사이 STAT(POL-SMP-008 규칙 1)까지 마친 뒤 투입함. 그때까지 새 Sample Trolley는 Run Start 상태로 기다림.
5. Run 하나에는 Sample Trolley 한 대만 씀. 새 Sample Trolley를 넣을 때마다 Run 준비에서 [Run Start]를 눌러야 그 Trolley의 검사가 시작됨.
6. [Run Start] 뒤에는 Inbound Trolley에 Sample이 남아 있는 동안 도킹을 해제할 수 없음. 마지막 Sample이 Sample Pre-treatment로 넘어가 Inbound Trolley가 비면, Run 중이라도 도킹을 해제하고 Inbound Trolley와 Outbound Trolley를 함께 바꿀 수 있음. 이때 아직 처리 중이던 Rack은 새 Outbound Trolley의 1F 빈 Tray로 돌아옴 (MT-20261026-01, 2026-11-06 사용자 확인).
7. Sample이 남은 Inbound Trolley를 빼야 하면 Run을 멈춘 뒤 뺌. 이때 Prep 시스템으로 들어가지 못한 Sample은 Ordered로 돌아감 (POL-SMP-001 규칙 6).
8. 그래서 Inbound Trolley는 1F에 Tray를 두지 않고(POL-MAT-006 규칙 8), Outbound Trolley는 1F에 빈 Tray를 넣어 둠. Outbound Trolley는 따로 구성하지 않고 그대로 넣음.
9. 사용자는 Inventory > Overview의 Sample Storage 현황(Samples (Inbound Trolley), Samples (Test In Progress), Samples (Outbound Trolley))을 보고 바꿀 때를 정함 (POL-INV-001 규칙 7).
10. 도킹 방식은 Sample Pre-treatment 제조사마다 다름. 단디메카는 센서로 정상 도킹을 확인하고, 사용자가 유리문을 닫으면 Trolley가 자동으로 도킹됨. Door는 자동으로 잠기지 않고 Door Control의 [Lock]으로 잠금 (POL-EQP-008 규칙 3). 진행하던 Run은 [Lock]으로 잠긴 뒤 이어서 진행함 (POL-EQP-004 규칙 7). 로체시스템즈는 Trolley를 넣고 QR을 스캔해 확인한 뒤, 유리문을 닫고 Door의 걸쇠를 걸면 도킹됨 (MT-20260828-01).
11. 도킹을 풀기 위한 장치는 따로 없음. Instrument가 Door 상태가 바뀌는 것을 보고 도킹 · 도킹 해제를 처리함. Trolley를 빼려면 Door Control에서 [Unlock]하면 Instrument가 도킹을 풀고 Door 잠금을 해제함 (MT-20260828-01).
12. 도킹된 Trolley를 Material Setup에서 스캔하면 쓸 수 없다는 Alert을 보여 줌 (MT-20261105-01, 추가 예정. Alert ID는 질문 1).

## 참고: 관련 Event

Event Message는 Instrument와 개발사가 만들고, CURECA 화면은 받은 대로 보여 줌 (POL-EVT-001 규칙 7). 아래는 어떤 상황에 생기는지 알고 검토에 쓰려고 적음.

- 회수 Trolley: [Run Start] 뒤 Door를 연 기록이 없으면 Warning Event가 생김 (MT-20261021-01).
- Consumable Trolley: 배정된 DWP가 끝나 품목 반환을 마치면 반환 완료 알림, 다음 Consumable Trolley가 필요하면 교체 알림 (규칙 4, DS-0068). 장비 Event라 문구는 정하지 않음.

## 질문

1. (규칙 12) 도킹된 Trolley 스캔 Alert ID와 문구, Trolley 흐름(Sample · Consumable) 중 어디서 띄우는지

## 이유

- 규칙 6: 8월 정책서는 "완료되지 않은 검체 트롤리는 구동 중단 후 제거"였고, 10-26 회의에서 "Run Start 이후 도킹 해제 불가"로 정했다가, Inbound Trolley가 비면(마지막 Sample이 Sample Preparation으로 넘어가면) Run 중에도 해제할 수 있도록 바뀜 (2026-11-06 사용자 확인). Sample이 남은 Trolley를 빼면 그 Sample을 처리할 수 없기 때문임.

## 예외

없음

## 근거

- 정책서_2026.08.28 "검체 및 소모품 트롤리 도킹/제어 정책", "저장 장치 도킹 상태값 정의"
- 팀원 POL-DCK-01·05, POL-DCK-06 Sample Storage Trolley 1층 운영 (팀원 쪽 사용자 확인 2026-10-16)
- 2026-11-03 사용자 답변 (MS1): Consumable Trolley 1F 빈 Tray는 반환 자리
- MT-20261026-01 "검체 트롤리(투입)는 Run Start 이후 도킹 해제할 수 없음", 2026-11-06 사용자 확인 (규칙 6 · 7)
- MT-20260828-01 업체별 도킹 방식 · 회수 시나리오 (규칙 10 · 11), MT-20261021-01 회수 트롤리 Event, MT-20261105-01 도킹된 트롤리 스캔 Alert (규칙 12)
- DS-0068 (2026-12-24 결정, 서보경): Consumable Trolley 대수 · 투입 순서는 DWP 배치 계획으로, 배정 DWP가 끝나면 반환 → 반환 완료 알림 → 교체 알림, PK/IC는 Run이 끝나야 반환 (규칙 3 · 4)

## 변경 이력

| 버전 | 날짜 | 내용 | 근거 (PD, PV, CR, ADR) |
| --- | --- | --- | --- |
| | 2026-11-03 | 최초 작성 (이전 ID: 팀원 POL-DCK-01·05·06) | |
| | 2026-11-06 | Inbound Trolley는 Sample이 남아 있으면 도킹 해제 불가, 비면 Run 중에도 해제 가능 (규칙 6 · 7). 규칙 번호 다시 매김 | MT-20261026-01, 사용자 확인 |
| | 2026-11-06 | 제조사별 도킹(규칙 10), 도킹 해제는 Door 상태로(규칙 11), 도킹된 Trolley 스캔 알럿(규칙 12, 추가 예정), 관련 Event 참고 | MT-20260828-01, MT-20261021-01, MT-20261105-01 |
| | 2026-11-18 | Module · Unit 이름 바꿈: Prep Consumable Storage → Consumable Storage, Sample Preparation Module → Sample Pre-treatment, Sample Pretreatment → Sample Processing, Sample Aliquot → Sample Aliquoting. 검사 단계 · Prep 시스템의 Sample Preparation은 그대로 | 사용자 결정 (서보경), `glossary/modules.csv` · `module-units.csv` |
| | 2026-12-02 | 규칙 10: 단디메카 "유리문을 닫으면 Door가 자동으로 잠기고 Trolley가 도킹됨" → "유리문을 닫으면 Trolley가 자동으로 도킹됨. Door는 [Lock]으로 잠금, Run은 잠긴 뒤 이어서 진행" (DS-0017과 맞춤, 작업 기록 20261130-최고관리자-instrument 요청자 확인 16) | DS-0017, 요청자 확인 (최고관리자, 2026-12-02) |
| | 2026-12-24 | 규칙 3: Consumable Trolley 대수 · 투입 순서는 DWP 배치 계획으로 정해짐. 규칙 4: 「Run 중에도 언제든 빼고 바꿈」 → 투입 때 배정 DWP · 장착 품목을 장비로 보내고, 배정 DWP가 끝나면 PK/IC 뺀 품목을 그 Trolley 1F로 반환 → 반환 완료 알림 → 교체 알림, PK/IC는 Run이 끝나야 마지막 Consumable Trolley로 반환. 요약 · 관련 Event 맞춤 | DS-0068 |
| | 2026-12-24 | 규칙 4: 새 Sample Trolley를 이어서 Run Start하면 그 Consumable Trolley는 앞 Sample Trolley의 마지막 Consumable Trolley(PK/IC 반환)와 그 사이 STAT까지 마친 뒤 투입함(그때까지 Run Start 상태로 기다림)을 더함 | DS-0068 (후속 확인 바뀜) |
