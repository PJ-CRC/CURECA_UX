---
status: 끝남            # 진행 중 | 끝남 | 멈춤
requester: 최고관리자
menu: Inventory (IVT)
cids: [TI-IVT-04-T, LI-IVT-04-T]
policies: [POL-LOD-004, POL-INV-003]
cid_system:
figma: 작업방 (UX AI 작업방, etCQFF3CTf1EA6C79d4BBf) · Inventory_tobe(작업중) - 대조완료 와 Inventory_asis(작업중) 두 페이지 모두 (요청자 확인 3 답)
test: false
basis_start: 2026-12-17 14:24 · history 0592919a99
basis: 2026-12-17 15:05 · history c16c17963
basis_versions:
  rules: CURECA 작업규칙 @2026-11-25 20:02
  policy: CURECA 정책서 @2026-12-15 18:20
  glossary: 기준데이터 @2026-12-17 14:34
  screens: 화면 정의서 @2026-12-17 14:37
  common_ux: Common UX (common-ux/comm-index.md) @2026-12-14 10:08
started: 2026-12-17
---
# 작업 기록: Inventory Reagents Tab의 각 Tub 바로 아래에 Tub Spare Cap 항목을 더하고, Spare Cap Required Qty 표시 조건을 정함

## 단계

| 단계 | 끝낸 날 | 마침 점검 | 남긴 것 |
| --- | --- | --- | --- |
| 1. 시작 · 요건 정의 | 2026-12-17 | 요청자 확인 (2026-12-17) | 겹치는 다른 작업: 없음 (같은 메뉴 작업 기록 20261127 · 20261130 · 20261202 · 20261214는 `이어서 작업할 곳:`이 5단계 끝남) |
| 2. 근거 · 분석 | 2026-12-17 | 요청자 확인 (2026-12-17) | DS-0014 결정 (요청자 확인 4), 용어집 Spare Cap 더함 |
| 3. 화면 설계 | 2026-12-17 | 기계 검사 통과 (2026-12-17) | asis · tobe 두 페이지의 TI-IVT-04-T · LI-IVT-04-T, 사용자 확인 목록 질문 대기 4 · 변경 확인 2 |
| 4. 수정 · 확인 | 2026-12-17 | 통과 (2026-12-17) | UX 확정 (2026-12-17) · 내부 검토 반영 (요청자가 Workbench R036에서 확정, 고객 UX 검토 질의 없음) · UI 확정 (2026-12-17, 고객 UI 검토에서 바뀐 것 없음) · 복제본 지움 (asis · tobe) |
| 5. 완료 | 2026-12-17 | 통과 (2026-12-17) | 반영 · 정책 POL-LOD-004 규칙 23 · POL-INV-003 규칙 9 · 언어셋 LID-IVT-161 ~ 164 추가 · 화면 변경 이력 2.1.18 |

이어서 작업할 곳: 5단계 · 끝남 (2026-12-17). LB Tub Spare Cap 상세 카드는 요청자가 보류 (새 요청으로)

## 요청

- 요청 글 (Workbench R036, 최고관리자, 2026-12-17 14:21, 페이지 Inventory_asis(작업중)):
  - 인벤토리에 Tub spare cap 추가
  - LB Tub (Prep) 아래는 LB Tub (Prep) spare cap 이렇게 각 종류별 아래에 위치해야 해
  - 시스템에서 spare cap 사용 후 recap하여 트롤리나 storage에 반환되면 L-IOS에 메세지를 주기로 해서 그때 required Qty에 표시될거야
- 걸린 논의 대상: DS-0014 Inventory Reagent의 Spare Cap 위치와 부족 표기 (`보류`, 2026-12-10). 같은 주제(Tub 바로 아래 Spare Cap, 부족 표기)
- 공유 파일 없음

## 요건 목록

### 요건 1. Reagents Tab의 각 Tub 항목 바로 아래에 그 Tub의 Spare Cap 항목을 더함 (예: LB Tub (Prep) 아래 LB Tub (Prep) Spare Cap)
- 요청 상태: 최초
- 경로 분기 기준 (근거) · 읽는 강도: 3 동작 · 조건 · 값 · 순서가 바뀜 (새 항목에 보여 줄 값 · 노출 조건이 정책 POL-INV-002 · 003, POL-LOD-004와 논의 대상 DS-0014에서 옴) · 정책 전부
- 지나가는 단계: 1 → 2 → 3 → 4 → 5
- UI 작업: 대상 (카드 · 우측 상세에 항목이 더해짐) - 확정 (2026-12-17, 요청자 확인)

| 대상 화면 | 케이스 | 작업 대상 | 근거 |
| --- | --- | --- | --- |
| Inventory Reagent (TI-IVT-04-T) | 1 | O | 요청 글 「LB Tub (Prep) 아래」 항목이 있는 화면 (Pretreatment Reagents 카드) |
| Inventory Reagent (LI-IVT-04-T) | 1 | O | 짝 화면 · 함께 고침 (두 화면에 같은 기능, tl_relation 동일) |
| Inventory Overview (TI-IVT-02-T) | 1 | X | 찾은 화면 · 넣지 않음 (요청자 답, 2026-12-17) |
| Inventory Overview (LI-IVT-02-T) | 1 | X | 찾은 화면 · 넣지 않음 (요청자 답, 2026-12-17) |

### 요건 2. Spare Cap의 Required Qty는 시스템이 Spare Cap을 쓴 뒤 Recap해 Trolley · Storage로 반환하면 L-IOS로 오는 메시지를 받을 때 표시함
- 요청 상태: 최초
- 경로 분기 기준 (근거) · 읽는 강도: 4 장비 · Alert · 권한 · 상태값에 닿음 (장비가 L-IOS로 보내는 메시지가 표시 조건이 됨) · 정책 전부 + 장비 · Alert · 권한
- 지나가는 단계: 1 → 2 → 3 → 4 → 5
- UI 작업: 대상 아님 (디스크립션만) - 확정 (2026-12-17, 요청자 확인)

| 대상 화면 | 케이스 | 작업 대상 | 근거 |
| --- | --- | --- | --- |
| Inventory Reagent (TI-IVT-04-T) | 1 | O | 요청 글 「required Qty에 표시」 (2-5 · 3-6 Required Qty) |
| Inventory Reagent (LI-IVT-04-T) | 1 | O | 짝 화면 · 함께 고침 (두 화면에 같은 기능) |

작업이 지나가는 단계: 1 → 2 → 3 → 4 → 5

### 찾았지만 대상 아님

| 찾은 화면 (CID) | 찾은 법 (말 · 번호 · CID) | 대상이 아닌 이유 |
| --- | --- | --- |
| Reagent Item details (TI-IVT-04-T-P · LI-IVT-04-T-P) | 호출 관계 (04-T 3-7 [Item Details]), 같은 글자 LB Tub (Prep) | 품목 하나의 Lot · Barcode 상세 Popup. 요청은 Reagents Tab 목록에 항목을 더하는 것이라 Popup 자체는 바뀌지 않음. Spare Cap 줄에 [Item Details]를 둘지는 3단계에서 정함 (뒤 단계용 확인 항목 1) |
| Refill Tub Cap (LI-TSS-DXI-09, asis) | 같은 글자 LB Tub (Prep) · Spare cap | Spare Cap 보충을 확인하는 Popup. 하는 일이 Inventory 표기와 다르고 요청이 이 화면을 바꾸지 않음 |

### 영향 화면

없음 — 같은 글자(LB Tub (Prep) · Spare Cap) · 호출 관계로 찾았으나 다른 메뉴에서 맞춰 고칠 화면이 없음 (정책으로 찾는 화면은 2단계)

## 읽은 화면

| 화면 (CID) | 읽은 것 (화면 MD / 기획 프레임 / 케이스 프레임 / 호출 화면) | Figma 링크 |
| --- | --- | --- |
| Inventory Reagent (TI-IVT-04-T) | 화면 MD (tobe) 전부, 기획 프레임 글자 | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3903-7491 |
| Inventory Reagent (LI-IVT-04-T) | 화면 MD (tobe, T와 다른 곳 대조), 기획 프레임 글자 | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4122-4827 |
| Inventory Overview (TI-IVT-02-T) | 화면 MD (tobe) 디스크립션 · 케이스 · 화면 표기 글자 | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3903-7488 |
| Inventory Overview (LI-IVT-02-T) | 화면 MD (tobe) 화면 표기 글자 (T와 같은 품목 목록) | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4122-4207 |
| Refill Tub Cap (LI-TSS-DXI-09) | 화면 MD (asis) Spare Cap이 나오는 곳 (재사용 Tub: PBS Tub · Saline Tub · LB Tub (Prep) · LB Tub · Tub Frame) | |

- 지금 Tub 항목 (T · L 같음): Pretreatment Reagents 카드 LB Tub (Prep) · PBS Tub · Saline Tub / STARMag Universal Cartridge Kit 카드 `BB Tub, EB Tub, WB1 Tub, WB2 Tub, WB3 Tub`(한 줄) · LB Tub, 그리고 Buffer Cartridge Cap(Remaining Qty 빈칸 · Required Qty 15 ea (3 sets), 2-3 「5개 단위 표기」)

## 뒤 단계용 확인 항목(claude)

| # | 무엇 (절차 4번 순서 3 "뒤 단계로 넘김"의 1 ~ 5) | 관련된 곳 (CID · 디스크립션 번호) | 넘기는 곳 (2단계 / 3단계) | 이어진 번호 (Q · C · 논의 대상 ID / 근거로 풀림) |
| --- | --- | --- | --- | --- |
| 1 | 1. 기능 정의가 안 된 요소: 새 Spare Cap 줄의 Remaining Qty 표기(DS-0014 제안 「Remaining Qty를 보여 주지 않음」) · 수량 단위(Buffer Cartridge Cap은 `15 ea (3 sets)`) · Status · 우측 상세 Location · Capacity · [Item Details] 유무 | TI-IVT-04-T · LI-IVT-04-T #2-3 · #2-4 · #2-5 · #3 | 2단계 (POL-INV-002 · 003, POL-LOD-004 규칙 13), 못 풀면 3단계 질문 대기 | 수량 단위 {n} ea 근거로 풀림 (DS-0014 2026-12-07 「1회 사용하면 Required Qty 1 ea」) · Remaining Qty Q2 · Status Q3 · Location · Capacity · [Item Details] 3단계로 |
| 2 | 4. 요청과 기존 기록이 맞지 않는 곳: DS-0014 2026-12-07 고객 답 「Spare Cap은 다 쓴 시점에 바로 업데이트(반환 시점 아님), 1회 사용하면 Required Qty 1 ea」 ↔ 요청 글 「Recap하여 Trolley · Storage에 반환되면 L-IOS에 메시지 → 그때 Required Qty에 표시」. 요청대로 하고 2단계에서 정책 문장으로 정리 | TI-IVT-04-T · LI-IVT-04-T #2-5 · #3-6, DS-0014 | 2단계 | 근거로 풀림 (요청 글대로, DS-0014 결정 2026-12-17 요청자 확인 4) |
| 3 | 4. 요청과 기존 화면이 맞지 않는 곳: Buffer Cartridge Cap이 Universal Cartridge Kit 카드 맨 아래에 따로 있음. DS-0014 1절 「기존 Universal Cartridge Kit의 Spare Cap에도 같은 위치 · 표기 방식 적용」 (요청자 확인 5 답에 따라) | TI-IVT-04-T · LI-IVT-04-T #2-3 | 2단계 | 근거로 풀림 (요청자 확인 5: Trolley 재사용 Tub 4종만, Buffer Cartridge Cap은 그대로) |
| 4 | 1. 기능 정의가 안 된 요소: Spare Cap 줄이 Reagents Type 필터 · Status Chip 건수에 들어가는지 | TI-IVT-04-T · LI-IVT-04-T #1 · #2-7 | 3단계 질문 대기 | Q4 |

## 대상 화면의 반영 대기 항목

대상 화면에 `대기` 항목 없음 (`pending/open.md`에서 TI-IVT-04-T · LI-IVT-04-T · TI-IVT-02-T · LI-IVT-02-T로 찾음)

## 근거

**읽은 자료 목록**

| 요건 | 종류 | 자료 (ID · 파일) | 연결 근거 (왜 이 요건과 관련 있나) | 설계에 씀 (O / -) | 쓰는 화면 · 요소 | 설계에 쓸 규칙 (번호 · 문장, -면 쓰지 않는 이유) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 · 2 | 논의 대상 | DS-0014 | cids에 TI-IVT-04-T · LI-IVT-04-T, 같은 주제 | O | Inventory Reagent (TI-IVT-04-T · LI-IVT-04-T) #2-3 · #2-5 · #3-6 | 결정 (2026-12-17, 최고관리자, 요청자 확인 4): Spare Cap은 Tub 바로 아래. Recap 후 반환 메시지를 받으면 Required Qty에 표시. 2026-12-07 고객 답 「1회 사용하면 Required Qty 1 ea」 |
| 1 | 정책 | POL-LOD-004 | DS-0014 policies, 규칙 20 · 21 · 23이 Inventory Cap 표기 | O | #2-3 카드 내 항목 | 규칙 13: Buffer Cartridge Cap은 5개 단위 표기. 규칙 20: Universal Cartridge Kit에 Buffer Cartridge Cap 항목. 규칙 21: Prep Tub는 Trolley로 돌아오면 Cap 보충 Event. 규칙 23: 「Prep Tub의 Cap은 Inventory 관리 항목으로 두지 않음」 → 바꿈 (정책 수정 범위 1) |
| 1 · 2 | 정책 | POL-INV-003 | 정책 cids, 화면 머리말 | O | #2-5 · #3-6 Required Qty, #2-6 Status | 정의: Required Qty = 필요 수량 - Remaining Qty. 규칙 2: Required Qty · Status는 Inbound Trolley 도킹 또는 Batch 진행 중일 때 표시, 아니면 '-'. 규칙 5: Remaining Qty · Required Qty 모두 0이면 숨김 |
| 1 | 정책 | POL-INV-002 | 정책 cids, 화면 머리말 | O | #2-4 · #3-5 Remaining Qty | 규칙 5: Consumable {수량} ea ({n} {단위}). 규칙 7: 여분의 Cap이 없는 Reagent(재사용할 Tub 등)도 Remaining Qty에 넣음 |
| 1 | 정책 | POL-INV-004 | 정책 cids | O | #3-7 [Item Details] | 규칙 5: Tub를 다시 쓰려면 여분의 Cap을 넣어 입고함. 규칙 7: Item details는 Barcode 단위 |
| 1 | 정책 | POL-INV-001 · 006 · 007, POL-EQP-009 | 정책 cids · 화면 머리말 | - | | (화면 구성 · Usage History · PCR 구성 · Enabled 기준이라 Spare Cap 항목에 바뀌는 것 없음) |
| 2 | 정책 | POL-COM-001 ~ 007, POL-EQP-001 · 002, policy/equipment-states.md | 강도 「정책 전부 + 장비 · Alert · 권한」 | - | | (Spare Cap 표시와 이어진 공통 · 장비 상태 규칙 없음. 재고는 System Status) |
| 2 | Alert | alert/alert-catalog-ms.csv MS_Alert_021 · MS_Confirm_022 | Cap 보충 Alert | - | | (Material Setup Cap 보충 화면 것. Inventory에는 Alert 없음) |
| 1 | 권한 | policy/permission-matrix.csv · client-mode-matrix.csv Inventory 줄 | 강도 | - | | (Inventory는 모든 User Type · Mode가 같음, 바뀌는 것 없음) |
| 1 | 기준데이터 | glossary/consumables.csv LB Tub (Prep) · PBS Tub · Saline Tub · LB Tub | Spare Cap을 둘 Tub | O | #2-3 · #3-2 | 네 Tub 모두 저장 위치 Consumable Storage > Trolley. LB Tub (Prep) · PBS Tub · Saline Tub은 Pretreatment Reagents, LB Tub은 STARMag Universal Cartridge Kit |

**관련 자료 없는 영역 · 요소**

| 화면 · 영역 · 요소 | 없는 것 (정책 / 기준데이터) | Common UX Type (COMM 번호 / 없음) | 2단계 처리 (C 번호 · Q 번호 / 3단계 요소 결정으로) |
| --- | --- | --- | --- |
| Spare Cap 줄의 Remaining Qty | 정책 (Cap 재고를 세는지 없음) | COMM-4-b(5/5) | Q2 |
| Spare Cap 줄의 Status | 정책 | COMM-4-b | Q3 |
| Spare Cap 줄의 Reagents Type · Status Chip 건수 포함 | 정책 | COMM-5-f | Q4 |
| Spare Cap 우측 상세 Location · Capacity · [Item Details] | 정책 · 기준데이터 (Cap 품목 줄 없음) | COMM-5-e | 3단계 요소 결정으로 |

**대조**

| 요건 · 화면 · 요소 | 결과 | 근거 | 다음 |
| --- | --- | --- | --- |
| 요건 1 · TI-IVT-04-T · LI-IVT-04-T #2-3 Tub 아래 Spare Cap 항목 | 정책을 바꿔야 함 | POL-LOD-004 규칙 23 「Prep Tub의 Cap은 Inventory 관리 항목으로 두지 않음」 | 정책 수정 범위 1 · 3 (DS-0014 결정) |
| 요건 1 · 같은 곳 항목 이름 | 정책에 없음 (용어집에 없음) | glossary/terms.csv | 요청자 확인 6 답 「{Tub 이름} Spare Cap」, 용어집에 더함 (정책 수정 범위 4) |
| 요건 2 · #2-5 · #3-6 Spare Cap Required Qty | 정책에 없음 | POL-INV-003에 Cap 기준 없음 | 정책 수정 범위 2 (DS-0014 결정) |
| 요건 2 · #2-5 · #3-6 표시 조건 | 논의 대상에 이미 있음 (결정) · 규칙 2와의 관계는 정해지지 않음 | POL-INV-003 규칙 2 (도킹 · Batch 조건) | Q1 |

**정책 수정 범위**

| # | 바꿈 / 더함 | 정책 ID · 규칙 (또는 기준 자료) | 변경 전 | 변경 후 (안) | 논의 대상 |
| --- | --- | --- | --- | --- | --- |
| 1 | 바꿈 | POL-LOD-004 규칙 23 | 그래서 Prep Tub의 Cap은 Inventory 관리 항목으로 두지 않음. | Trolley로 입고하는 재사용 Tub(LB Tub (Prep) · PBS Tub · Saline Tub · LB Tub)의 여분의 Cap은 Inventory Reagents Tab에서 그 Tub 바로 아래 「{Tub 이름} Spare Cap」 항목으로 보여 줌. Buffer Cartridge Cap(규칙 20)은 그대로. | DS-0014 |
| 2 | 더함 | POL-INV-003 규칙 9 | 없음 | Spare Cap의 Required Qty는 Instrument가 Spare Cap을 쓴 뒤 Recap해 Tub를 Trolley · Storage로 반환하고 L-IOS에 메시지를 보낸 때 보여 줌. 한 번 쓰면 1 ea. | DS-0014 |
| 3 | 바꿈 | POL-LOD-004 cids | LI-TSS-DXI-06 ~ 09 | TI-IVT-04-T · LI-IVT-04-T 더함 (규칙 20 · 23이 Inventory 항목을 정함) | DS-0014 |
| 4 | 더함 | glossary/terms.csv Spare Cap | 없음 | Spare Cap: 재사용 Tub를 다시 닫는 여분의 Cap. 화면 라벨 {Tub 이름} Spare Cap (2026-12-17 더함) | DS-0014 |

**용어 목록**

| 원래 표현 | 표준어 | 어디서 | 새 용어면 처리 | 찾은 때 (2단계 / 3단계) |
| --- | --- | --- | --- | --- |
| spare cap · Spare cap · _Spare Cap | Spare Cap ({Tub 이름} Spare Cap) | 요청 글, DS-0014, LI-TSS-DXI-09 | 요청자 확인 6 답으로 glossary/terms.csv에 더함 (2026-12-17) | 2단계 |
| recap | Recap (여분의 Cap으로 Tub를 다시 닫음) | 요청 글 | 디스크립션 설명 글에만 씀, 화면 글자 아님 | 2단계 |
| 트롤리 | Trolley | 요청 글 | 기존 표준어 | 2단계 |


## 설계

### 화면별 작업
| T · L 한 쌍 | 따른 케이스 | 요건 번호 | 섹션 | 기획 프레임 | 상태 · 케이스 프레임 |
| --- | --- | --- | --- | --- | --- |
| Inventory Reagent (TI-IVT-04-T) / (LI-IVT-04-T) · Inventory_asis(작업중) | 1 | 1 · 2 | 섹션 없음 (asis 페이지는 기획 프레임이 페이지 바로 아래) | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-383847 · node-id=3543-362694 | 그림 (2026-12-17). 복제본 TI-IVT-04-T-복제본 `6916:8928` · LI-IVT-04-T-복제본 `6917:8207` (원본 아래 200px), 사용자 확인 목록 T `6917:8095` · L `6917:9724` (원본 오른쪽 5px). 케이스 프레임 없음 |
| Inventory Reagent (TI-IVT-04-T) / (LI-IVT-04-T) · Inventory_tobe(작업중) - 대조완료 | 1 | 1 · 2 | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3903-7491 · node-id=4122-4827 | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3926-2 · node-id=4122-4828 | 그림 (2026-12-17). 복제본 TI-IVT-04-T-복제본 `6920:8432` · LI-IVT-04-T-복제본 `6922:8007` (원본 아래 200px), 사용자 확인 목록 T `6923:9062` · L `6923:9194` (업데이트 메모 아래 30px). 케이스 프레임 없음 |

### 컴포넌트 없이 그린 요소
| 요소 이름 (종류) | 하는 일 | 쓴 곳 (CID · 디스크립션 번호) | 어디서 (후보 ID 또는 작업 기록 · CID / 신규로 만듦 / 기존 화면에서 따옴) | 원본 요약 (기존 화면에서 따옴만: 크기 · 모서리 · 줄 × 칸 · 도형 · 글자 · 인스턴스) | Figma 링크 |
| --- | --- | --- | --- | --- | --- |
| Spare Cap 줄 (좌측 카드 항목 줄) | Tub Spare Cap의 Remaining · Required Qty · Status 한 줄 | TI-IVT-04-T · LI-IVT-04-T #2-3 (줄 4) | 기존 화면에서 따옴 (같은 화면 Buffer Cartridge Cap 줄) | 700×41, 가로 배치 (이름 · Remaining 빈칸 · Required · Status 아이콘 18) | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6916-9806 |
| Spare Cap 카드 (우측 상세 카드) | Tub Spare Cap의 Location · Capacity · Remaining · Required Qty | TI-IVT-04-T · LI-IVT-04-T #3-1 (카드 3) | 기존 화면에서 따옴 (같은 화면 PBS Tub 카드, [Item details] 숨김) | 833×170, 제목 줄 + Location 2줄 × 3칸 | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6916-9842 |

### 근거로 풀린 것
| 질문 | 푼 근거 |
| --- | --- |
| Spare Cap 수량 단위 | DS-0014 2026-12-07 고객 답 「1회 사용하면 Required Qty 1 ea」 → {n} ea |

### 찾은 것
- 화면 MD: TI-IVT-04-T · LI-IVT-04-T 직전 버전 빨간 표시를 검정으로 되돌림 (case1 4-2의 1). Spare Cap은 카드 내 항목(2-3)이라 새 번호를 두지 않음 (case1 결정표 3-3: 영역 안 항목 줄, 새 요소 번호 아님)
- 규칙에 없어 판단한 곳: Spare Cap 우측 상세는 다른 품목처럼 개별 카드로 두고 Location은 그 Tub과 같게, Capacity 없음, [Item Details]는 두지 않음 (Cap은 Barcode가 없어 Item details(Barcode 단위, POL-INV-004 규칙 7)에 보여 줄 것이 없음). 4단계에서 사용자 확인 목록과 함께 보여 줌
- asis 그림 (2026-12-17, 규칙에 없어 판단한 곳): 우측 상세는 asis 화면이 Pretreatment Reagents 카드만 보여 주므로 LB Tub (Prep) · PBS Tub · Saline Tub Spare Cap 카드 3개만 더함(LB Tub Spare Cap 상세는 이 화면에 나오지 않음). Spare Cap 카드 Required Qty는 Location 첫 줄에 수량, 둘째 줄 '-' (Location별 수량 근거 없음), Capacity · Remaining Qty 빈칸. 좌측 Status 아이콘은 Buffer Cartridge Cap 줄 그대로(Q3). 옛 원본 패널의 직전 빨간 글(T · L 각 4곳)은 검정으로 되돌림. 2-3 번호 표시는 줄을 더해 밀린 만큼(153px) 내림
- tobe 그림 (2026-12-17): 좌측 카드는 Common UX Card/Table 컴포넌트라 Item 변형을 늘려(Pretreatment 7 → 10, Universal Cartridge Kit 5 → 6) 줄을 넣고 기존 줄 값 · Status는 그대로 옮김. 우측 카드 · 패널 줄 · 라벨은 asis와 같음. Spare Cap 카드 Required Qty 칸이 좁아지지 않게 너비 123 고정. 패널이 길어져 기획 프레임 높이를 패널에 맞춤(T 3046 → 3166, L 3070 → 3190), 2-7 번호 표시 90px 내림. tobe에는 2-7 Reagents Type 번호가 있어 Q4 라벨을 1 · 2-7 두 곳에 둠(asis는 2-7 없음). 직전 버전 빨간 글(T · L 각 69곳, 코드 없음)은 검정으로 되돌림. L 원본에 남아 있던 끝난 작업(20261130-최고관리자-inventory)의 풀린 Q1 라벨 2개와 빈 사용자 확인 목록 틀을 지움(이번 Q1과 번호가 겹침, 복제본에는 남음)
- LB Tub Spare Cap 상세 카드: 요청자가 「일단 보류」 (2026-12-17) - 화면에 Universal Cartridge Kit 상세가 펼쳐져 있지 않아 지금은 그리지 않음
- 그리는 곳: 공통 4-5는 「그리는 곳은 {메뉴}_tobe 하나」이나 요청자 확인 3 · 8 답(두 페이지 모두, asis 먼저)대로 함

## 질문 대기

| 번호 (Q) | 질문 | 관련된 곳 (CID · 디스크립션 번호) | 논의 대상 | T · L 같음 | 풀린 날 · 어떻게 |
| --- | --- | --- | --- | --- | --- |
| Q1 | Spare Cap Required Qty 표시 조건이 Inbound Trolley 도킹 · Batch 진행 조건(POL-INV-003 규칙 2)과 상관없이 반환 메시지만으로 정해지는지 (먼저 그림: 반환 메시지를 받으면 표시, 규칙 2 조건이 아닐 때는 다른 품목처럼 '-') | TI-IVT-04-T · LI-IVT-04-T #2-5 · #3-6 | DS-0014 | O | 2026-12-17 · 지금 그린 대로 (요청자 답) |
| Q2 | Spare Cap 줄의 Remaining Qty 표기 (정책 없음. 먼저 그림: 기존 Buffer Cartridge Cap 줄처럼 빈칸) | TI-IVT-04-T · LI-IVT-04-T #2-4 · #3-5 | | O | 2026-12-17 · 지금 그린 대로 (요청자 답) |
| Q3 | Spare Cap 줄의 Status (정책 없음. 먼저 그림: Required Qty가 있으면 다른 품목과 같은 재고 상태 규칙) | TI-IVT-04-T · LI-IVT-04-T #2-6 | | O | 2026-12-17 · 지금 그린 대로 (요청자 답) |
| Q4 | Spare Cap 줄을 Reagents Type 필터 · Status Chip 건수에 넣는지 (먼저 그림: 그 Tub과 같은 Reagents Type, 건수에 넣음) | TI-IVT-04-T · LI-IVT-04-T #1 · #2-7 | | O | 2026-12-17 · 지금 그린 대로 (요청자 답) |

## 변경 확인

| 번호 (C) | 기존 화면 | 바꿔 그린 것 | 화면 표기 글자 (기존 → 새) | 관련된 곳 (CID · 디스크립션 번호) | 근거 | T · L 같음 | 업데이트 메모 (O / -) | 확인한 날 · 답 (맞음 / 되돌림) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| C1 | Pretreatment Reagents · STARMag Universal Cartridge Kit 카드에 Tub Spare Cap 항목 없음 | LB Tub (Prep) · PBS Tub · Saline Tub · LB Tub 바로 아래에 {Tub 이름} Spare Cap 줄 추가 (좌측 카드 · 우측 상세 카드) | 없음 → LB Tub (Prep) Spare Cap · PBS Tub Spare Cap · Saline Tub Spare Cap · LB Tub Spare Cap | TI-IVT-04-T · LI-IVT-04-T #2-3 · #3-1 | DS-0014 결정 (요청자 확인 4 · 5 · 6), POL-LOD-004 규칙 23 바꿈 (요청자 확인 7) | O | O | 맞음 (2026-12-17) |
| C2 | Required Qty 산출 방식에 Spare Cap 기준 없음 | Spare Cap Required Qty: Recap 후 반환 메시지를 받으면 쓴 개수만큼 표시 (1회 = 1 ea) | 없음 → {n} ea | TI-IVT-04-T · LI-IVT-04-T #2-5 · #3-6 | DS-0014 결정, POL-INV-003 규칙 9 더함 (요청자 확인 7) | O | O | 맞음 (2026-12-17) |

## 검토 질의

## 언어셋

| 변경 상태 | CID · 출처 | Language ID | English (변경은 변경 전 → 변경 후) | 번역 대상 (O / - 이유) | 언어셋 DB 대조 |
| --- | --- | --- | --- | --- | --- |
| 신규 | TI-IVT-04-T · LI-IVT-04-T 화면 2-3 · 3-1 (품목 이름) | | LB Tub (Prep) Spare Cap | - (품목 이름, LID-IVT-129 Buffer Cartridge Cap · 공통 Tub 이름처럼 미번역) | 없음 |
| 신규 | TI-IVT-04-T · LI-IVT-04-T 화면 2-3 · 3-1 (품목 이름) | | PBS Tub Spare Cap | - (품목 이름) | 없음 |
| 신규 | TI-IVT-04-T · LI-IVT-04-T 화면 2-3 · 3-1 (품목 이름) | | Saline Tub Spare Cap | - (품목 이름) | 없음 |
| 신규 | TI-IVT-04-T · LI-IVT-04-T 화면 2-3 · 3-1 (품목 이름) | | LB Tub Spare Cap | - (품목 이름) | 없음 |
| 신규 | TI-IVT-04-T · LI-IVT-04-T 화면 2-5 · 3-6 (Spare Cap Required Qty, n = 수량) | LID-IVT-130 | {n} ea | - (단위 미번역, LID-IVT-130) | 있음 |

**새로 넣을 줄**

| English | Type | German | Portuguese | Spanish | Italian | French | 검증 상태 | 가장 긴 언어 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| LB Tub (Prep) Spare Cap | txt | - | - | - | - | - | AI 번역 | - (미번역, 23자) |
| PBS Tub Spare Cap | txt | - | - | - | - | - | AI 번역 | - (미번역) |
| Saline Tub Spare Cap | txt | - | - | - | - | - | AI 번역 | - (미번역) |
| LB Tub Spare Cap | txt | - | - | - | - | - | AI 번역 | - (미번역) |

## 요청자 확인

| # | 생긴 날 | 단계 · 절차 (질문 번호 또는 `예외`) | 물은 것 | 관련된 곳 (CID · 디스크립션 번호 · Language ID) | 답을 받을 때까지 둔 모습 (예외 질문만) | 답 (날짜) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 2026-12-17 | 1단계 · 절차 5 (질문 5) | Inventory Overview Tab에도 Tub Spare Cap 항목을 넣을지 (Overview Consumable Storage 열에 LB Tub (Prep) 등 Tub이, Flexible Extraction 열에 Buffer Cartridge Cap이 있음) | TI-IVT-02-T · LI-IVT-02-T #1 | | 넣지 않음 (2026-12-17) |
| 2 | 2026-12-17 | 1단계 · 절차 5 (질문 7) | 요건 목록과 흐름대로 진행하고 2단계로 넘어갈지 | 요건 1 · 2 | | 이대로 진행, 2단계로 (2026-12-17) |
| 3 | 2026-12-17 | 예외 | 어디에 그릴지: 대상 화면의 작업방 섹션은 Inventory_tobe(작업중) - 대조완료 페이지에 있고, Workbench 작업 페이지는 Inventory_asis(작업중) (작업규칙상 asis는 읽기만) | TI-IVT-04-T · LI-IVT-04-T 머리말 `figma` | 1 · 2단계는 Figma를 고치지 않아 영향 없음 | 둘 다 반영 (tobe · asis 두 페이지 모두) (2026-12-17) |
| 4 | 2026-12-17 | 예외 | 보류 중인 논의 대상 DS-0014를 이번 요청 글 내용으로 결정할지 | DS-0014, POL-INV-002 · 003, POL-LOD-004 | 논의 대상은 고치지 않음 | 결정 (Spare Cap은 Tub 바로 아래, Recap 후 반환 메시지를 받으면 Required Qty에 표시) (2026-12-17) |
| 5 | 2026-12-17 | 예외 | Spare Cap 항목을 둘 Tub 범위 | TI-IVT-04-T · LI-IVT-04-T #2-3 | | Trolley 재사용 Tub 4종 (LB Tub (Prep) · PBS Tub · Saline Tub · LB Tub) (2026-12-17) |
| 6 | 2026-12-17 | 예외 | Spare Cap 항목 이름 표기 (용어집에 Spare Cap 없음) | TI-IVT-04-T · LI-IVT-04-T #2-3, `glossary/` | | LB Tub (Prep) Spare Cap (2026-12-17) |
| 7 | 2026-12-17 | 2단계 · 절차 6 (질문 1) | 정책 수정 범위 1 ~ 3을 이대로 결정할지 (POL-LOD-004 규칙 23 바꿈 · cids, POL-INV-003 규칙 9 더함) | POL-LOD-004 · POL-INV-003, DS-0014 | | 이대로 결정 (완료 때 정책서에 반영) (2026-12-17) |
| 9 | 2026-12-17 | 3단계 · 4-5 (예외) | asis를 다 그려, Workbench 작업 페이지를 Inventory_tobe(작업중) - 대조완료로 바꿔 줄지 | TI-IVT-04-T · LI-IVT-04-T (tobe 3903:7491 · 4122:4827) | tobe는 그리지 않음 | 작업 페이지를 tobe로 바꿈, 이어서 그림 (2026-12-17) |
| 10 | 2026-12-17 | 4단계 · 절차 4 | UI팀에 넘길 것을 보여 줌 (작업 범위 1 · 변경 정보 3 · 언어셋 신규 5 · 새로 그린 요소 2) | TI-IVT-04-T · LI-IVT-04-T | | 보여 줌 (2026-12-17) |
| 8 | 2026-12-17 | 2단계 · 절차 6 (예외) | 두 페이지에 그리는 순서: Claude는 Workbench 작업 페이지(지금 Inventory_asis(작업중))만 고칠 수 있음 | TI-IVT-04-T · LI-IVT-04-T (tobe 3903:7491 · 4122:4827) | 그리지 않음 | asis 먼저 그림 → 다 그리면 작업 페이지를 tobe로 바꿔 줌 (2026-12-17) |

## 이 작업의 논의 대상

| 논의 대상 | 상태 (논의 중 / 결정) | 내용 한 줄 | 5단계 반영 |
| --- | --- | --- | --- |
| DS-0014 | 결정 | Spare Cap은 Tub 바로 아래, Recap 후 반환 메시지를 받으면 Required Qty에 표시 (정책 수정 범위 1 ~ 4) | 반영 (2026-12-17, POL-LOD-004 규칙 23 · POL-INV-003 규칙 9, DS 종료) |

## 이 작업이 남긴 것

- 다른 화면의 반영 대기 항목: 없음
- 고친 카탈로그 줄: 없음
