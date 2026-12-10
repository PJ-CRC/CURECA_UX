---
status: 진행 중            # 진행 중 | 끝남 | 멈춤
requester: 최고관리자
menu: Inventory (IVT)
cids: [LI-IVT-01-T, LI-IVT-02-T, LI-IVT-03-T, LI-IVT-03-T-P, LI-IVT-04-T, LI-IVT-04-T-P, LI-IVT-05-T, LI-IVT-06-T]
policies: []
cid_system:
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST (작업방 `Inventory_tobe(진행중)` 페이지)
test: false
basis_start: 2026-11-30 08:51 · history a942dc098
basis: 2026-12-10 13:50 · history 6f33042f1
basis_versions:
  rules: CURECA 작업규칙 @2026-12-10 10:19
  policy: CURECA 정책서 @2026-12-10 10:55
  glossary: 기준데이터 @2026-12-10 10:56
  screens: 화면 정의서 @2026-12-10 13:18
  common_ux: Common UX (common-ux/comm-index.md) @2026-12-09 14:23
started: 2026-11-30
---
# 작업 기록: Inventory L-IOS 화면을 Inventory_tobe에 다시 그리기

## 단계

| 단계 | 끝낸 날 | 마침 점검 | 남긴 것 |
| --- | --- | --- | --- |
| 1. 시작 · 요건 정의 | 2026-11-30 | 요청자 확인 (2026-11-30) | 겹치는 다른 작업: 없음 |
| 2. 근거 · 분석 | 2026-11-30 | 요청자 확인 (2026-11-30) | 정책 수정 범위 없음, 질문 대기 1 · 변경 확인 6 |
| 3. 화면 설계 | 2026-11-30 | 기계 검사 통과 (2026-11-30) | L 8개 그림, 질문 대기 1 · 변경 확인 미해결 43 |
| 4. 수정 · 확인 | 2026-12-10 | 통과 (2026-12-10) | UX 확정 (2026-12-10) · 고객 UX 검토 질의 없음, Q1은 DS-0014 논의 중으로 두고 지금 정책대로 확정 (요청자 답, R017 2026-12-10 13:33). 기계 검사 다시 함 (C93 ~ C100 화면 T · L 12개, 통과 2026-12-10). UI 확정 해당 없음 (UI 작업 줄 대상 아님, 요청자 확인 16 2026-12-10) |
| 5. 완료 | | | |

이어서 작업할 곳: 5단계 · 절차 1 최종 확인 보고함, 절차 2 순서 1 IA(LI-IVT-01-T 짝 화면 동일 Y) · 2 반영 대기(38건 반영 완료, closed.md로) · 3 해당 없음 · 4 해당 없음 · 5 언어셋(원본 · 항목 이력 258줄, 화면 MD ID 바꿈, 반영 대기 LI-RUN-03-R15 만듦) 넣음, 순서 7 화면 변경 이력 할 차례 (다시 읽을 곳: 5단계 절차 2 순서 7 · 8 / screen-history.md)

## 요청
<!-- 1단계 절차 1번. 요청 글 한두 줄과 출처, 공유 파일 (아래 "항목마다 적는 법") -->

- 요청 글: "이번에는 L-IOS 그려줘" + 링크 https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-360786 (`Inventory_asis(진행중)` 페이지)
- 출처: Workbench 요청 R013 (BC4T-R013), 최고관리자, 2026-11-30 08:46. 앞 작업 `20261127-최고관리자-inventory`(T-IOS만 다시 그림, 끝남)에 이어 L-IOS를 그리라는 요청
- 공유 파일 없음

## 요건 목록
<!-- 1단계 절차 2번(요건 · 대상 화면) · 절차 4번 순서 6(요건마다 경로). 틀은 flow/1-requirements.md "요건 목록 틀": 요건마다 `### 요건 번호. 요건` 묶음, 맨 끝에 작업이 지나가는 단계, 그 아래 "찾았지만 대상 아님" · "영향 화면" -->

### 요건 1. Inventory 메뉴의 L-IOS 화면을 `Inventory_asis`에서 `Inventory_tobe`에 다시 그림
- 요청 상태: 최초
- 경로 분기 기준 (근거) · 읽는 강도: 8 옮겨 다시 그림 (케이스 3, 바꾸는 요건 없음) · 케이스 3 (다시 그리기)
- 지나가는 단계: 1 → 2 → 3 → 4 → 5
- UI 작업: 대상 아님 (확정 2026-12-10, 요청자 확인 16. 화면 표기 글자는 바뀌었으나 요청자가 대상 아님으로 정함 - 짝 T-IOS 작업과 같음)

| 대상 화면 | 케이스 | 작업 대상 | 근거 |
| --- | --- | --- | --- |
| Inventory Summary (LI-IVT-01-T) | 3 | O | |
| Inventory Overview (LI-IVT-02-T) | 3 | O | |
| Inventory Consumables (LI-IVT-03-T) | 3 | O | |
| Consumables Item details popup (LI-IVT-03-T-P) | 3 | O | |
| Inventory Reagent (LI-IVT-04-T) | 3 | O | |
| Reagent Item details Popup (LI-IVT-04-T-P) | 3 | O | |
| Waste Bin/Bottle (LI-IVT-05-T) | 3 | O | |
| Inventory Usage History (LI-IVT-06-T) | 3 | O | |
| Inventory Summary (TI-IVT-01-T) 등 T-IOS 8개 | 1 | X | 짝 화면 · 고치지 않음 (요청 글: L-IOS만. 앞 작업 `20261127-최고관리자-inventory`에서 다시 그림). 예외: 작업규칙 수정본 점검(Workbench R017, 2026-12-01)은 요청 글 「여기도」대로 T · L을 함께 고침(C93 ~ C98의 공통 글자 규칙 포함) |

- 대상 화면은 요청 글 "이번에는 L-IOS"와 링크(`Inventory_asis(진행중)` 페이지)를 IA의 Inventory 메뉴(`LI-IVT-…`) L-IOS 화면 8개 모두로 읽었습니다(IA `ia/ia-screens.csv` 200 ~ 207줄). 8개 모두 `screens/tobe/`에 화면 MD가 없어 케이스 3입니다(케이스 3 순서 4대로 빈 틀을 만듦).
- 함께 걸리는 다른 화면: 해당 없음 (옮겨 다시 그리는 요건이라 바뀌는 글자 · Common UX 규칙 · 호출 동작이 없음)

작업이 지나가는 단계: 1 → 2 → 3 → 4 → 5

### 찾았지만 대상 아님

다른 화면 없음

### 영향 화면

없음 (1단계 글자 · Common UX 번호 · 호출 관계로 찾을 바뀌는 것이 없음. 2단계에서 정책으로 찾은 것을 더함)

## 읽은 화면
<!-- 1단계 절차 3번. 틀은 flow/1-requirements.md "읽은 화면 틀" -->

| 화면 (CID) | 읽은 것 (화면 MD / 기획 프레임 / 케이스 프레임 / 호출 화면) | Figma 링크 |
| --- | --- | --- |
| Inventory Summary (LI-IVT-01-T) | 화면 MD (asis, 케이스 절 포함) | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-361772 |
| Inventory Overview (LI-IVT-02-T) | 화면 MD (asis, 케이스 절 포함) | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-371729 |
| Inventory Consumables (LI-IVT-03-T) | 화면 MD (asis) | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-363528 |
| Consumables Item details popup (LI-IVT-03-T-P) | 화면 MD (asis) | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-362215 |
| Inventory Reagent (LI-IVT-04-T) | 화면 MD (asis) | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-362694 |
| Reagent Item details Popup (LI-IVT-04-T-P) | 화면 MD (asis) | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-362427 |
| Waste Bin/Bottle (LI-IVT-05-T) | 화면 MD (asis) | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-369301 |
| Inventory Usage History (LI-IVT-06-T) | 화면 MD (asis) | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-361064 |

- 호출 화면: 8개 화면이 서로 부르는 것(Tab 이동, [Item details] → LI-IVT-03-T-P · LI-IVT-04-T-P)은 위 MD로 읽음. 메뉴 밖으로 부르는 것은 Alert_020(LI-IVT-02-T 3 데이터 로드 실패), 경로 저장 · USB 저장 선택 팝업(LI-IVT-06-T 3 [Export], COMM-5-j(4/4)), Material Setup > Empty Waste Bin의 Confirm Empty(LI-IVT-05-T 3-3 · 3-5, 이 화면에서 열지 않고 초기화 시점만 가리킴)뿐임

## 뒤 단계용 확인 항목(claude)
<!-- 1단계 절차 4번 순서 3. 요청자에게 보여 주지 않음. 틀은 flow/1-requirements.md "뒤 단계용 확인 항목 틀" -->

| # | 무엇 (절차 4번 순서 3 "뒤 단계로 넘김"의 1 ~ 5) | 관련된 곳 (CID · 디스크립션 번호) | 넘기는 곳 (2단계 / 3단계) | 이어진 번호 (Q · C · 논의 대상 ID / 근거로 풀림) |
| --- | --- | --- | --- | --- |
| 1 | 1. 기능 정의가 안 된 요소: [Refresh]에서 데이터 불러오기에 실패했을 때 동작이 없음 (LI-IVT-02-T 3만 Alert_020) | LI-IVT-01-T #4 · LI-IVT-03-T #4 · LI-IVT-04-T #4 · LI-IVT-05-T #4 | 2단계 (POL-LOD) | 근거로 풀림 (POL-INV-001 규칙 4, Alert_020) · C2 |
| 2 | 1. 기능 정의가 안 된 요소: 검색 [Reset] · [Search], Items 건수, 페이지네이션에 디스크립션이 없음 | LI-IVT-06-T #1 · #2 | 3단계 | C24 |
| 3 | 1. 기능 정의가 안 된 요소: 목록 · 팝업에 값이 없을 때 무엇을 보여 주는지 없음 | LI-IVT-03-T-P #2 · LI-IVT-04-T-P #2 · LI-IVT-06-T #2 | 3단계 | 근거로 풀림 (Common UX 빈 목록, COMM-5-g · `flow/3-design.md` 공통 5 종류 5) |
| 4 | 2. Alert · Confirm 보완 필요 지점: [Export] 저장 실패 · 내보낼 목록이 0건일 때 안내가 없음 | LI-IVT-06-T #3 | 2단계 (POL-COM-006) | 근거로 풀림 (Alert_049 · Alert_050) · C6 |
| 5 | 5. 대상 화면에서 찾은 고칠 점: Unit 이름이 Module-Unit 표와 다름 `Sample Pre-treatment (1) Tip Waste Bin`, `High-throughput Extraction(1) Waste Bin`, `Plate Sealing(1) Sealer Waste Bin`, `PCR Setup(1) / 300 μL Tip Storage` (TI-IVT-01-T와 같은 값, 앞 작업 C1로 고친 값에 맞춤) | LI-IVT-01-T #1 · #3 화면 글자 | 3단계 (용어 점검) | C1 |
| 6 | 5. 대상 화면에서 찾은 고칠 점: `Required Qty 250 (3 DWPs)` 단위 없음 → `250 rxns (3 DWPs)`, `150  rxns` 띄어쓰기 두 칸 | LI-IVT-01-T #1-4 화면 글자 | 3단계 | C11 |
| 7 | 5. 대상 화면에서 찾은 고칠 점: 케이스 "구동 중이 아닐 경우, 'No actions required' 문구 표기"의 제목과 조각 글자(`Shown only if system running or Inbound Trolley docked`)가 다름, 케이스 조각 상태값 `Empty` · `Insufficient`(화면은 Insufficient · Low), `Comsumable`, `Pagenation` → `Pagination` | LI-IVT-01-T 케이스 | 3단계 | C12 · C26 · C27 |
| 8 | 5. 대상 화면에서 찾은 고칠 점: L-IOS 화면 GNB에 `T-IOS`가 표기됨 | LI-IVT-01-T · LI-IVT-05-T · LI-IVT-06-T GNB | 3단계 | C8 |
| 9 | 5. 대상 화면에서 찾은 고칠 점: LNB에 다른 화면에 없는 `Status` 메뉴가 있음 | LI-IVT-03-T · LI-IVT-04-T LNB | 3단계 | C9 |
| 10 | 5. 대상 화면에서 찾은 고칠 점: 케이스 조각 단위 `288T` · `300T` → `rxns` (COMM-4-b) | LI-IVT-02-T 케이스 | 3단계 | C16 |
| 11 | 5. 대상 화면에서 찾은 고칠 점: `96 ea  (1 rack)` 띄어쓰기 두 칸, 합계 `2,010rxns  (22 tubes)` 띄어쓰기 | LI-IVT-03-T-P #2-1 · LI-IVT-04-T-P #3 화면 글자 | 3단계 | C20 · C60 |
| 12 | 5. 대상 화면에서 찾은 고칠 점: Module 이름에 번호가 없는 것이 섞임 `Flexible Extraction` · `Universal PCR`, `PlateSealing (1)` 띄어쓰기 | LI-IVT-05-T #2 · #3-1 화면 글자 | 3단계 (용어 점검) | C21 · C77 |
| 13 | 5. 대상 화면에서 찾은 고칠 점: Unit 칸에 Module 이름이 들어간 줄 `Plate Sealing(1) / Plate Sealing`, `PCR Setup(1) / PCR Setup` | LI-IVT-06-T #2 화면 글자 | 3단계 (용어 점검) | C4 |
| 14 | 5. 대상 화면에서 찾은 고칠 점: 0 "Usage Tab"(Tab 이름은 Usage History), "사용되느" 오타 | LI-IVT-06-T #0 | 3단계 | C85 |

## 대상 화면의 반영 대기 항목
<!-- 1단계 절차 3번 순서 4. 틀은 flow/1-requirements.md "대상 화면의 반영 대기 항목 틀" -->

| 묶음 (근거) | 화면 (CID) | 항목 ID | 변경 전 | 변경 후 | 반영 / 이번엔 안 함 / 제외 (바꾸지 않음) |
| --- | --- | --- | --- | --- | --- |
| 1 기준데이터 · IA 표기 (`glossary/terms.csv`) | Inventory Summary (LI-IVT-01-T) | LI-IVT-01-T-R01 | 화면 카드 "Comsumable" | Consumable | 반영 |
| 1 기준데이터 · IA 표기 (`glossary/status-values.csv`) | Inventory Summary (LI-IVT-01-T) | LI-IVT-01-T-R03 | 1 "'Docking' 상태" | Docked | 반영 |
| 1 기준데이터 · IA 표기 (`glossary/status-values.csv`) | Inventory Summary (LI-IVT-01-T) | LI-IVT-01-T-R04 | 3-5 툴팁 "Full and Warning status" | Full and Almost Full | 반영 |
| 1 기준데이터 · IA 표기 (`glossary/terms.csv`) | Inventory Summary (LI-IVT-01-T) | LI-IVT-01-T-R05 | 3-4 "Waste Status Icon" | Waste Bin/Bottle Status Icon | 반영 |
| 1 기준데이터 · IA 표기 (IA) | Inventory Overview (LI-IVT-02-T) | LI-IVT-02-T-R01 | Tab 이름 "Reagent" | Reagents | 반영 |
| 1 기준데이터 · IA 표기 (`glossary/terms.csv`) | Consumables Item details popup (LI-IVT-03-T-P) | LI-IVT-03-T-P-R03 | 2-1 "DX 서랍식 입고", "소모품", "바코드" | Dx 시스템 Storage의 Drawer, Consumable, Barcode | 반영 |
| 1 기준데이터 · IA 표기 (`ia/ia-screens.csv`) | Inventory Consumables (LI-IVT-03-T) | LI-IVT-03-T-R01 | 3-7 "클릭 시, [TI-IVT-03-T-P] 팝업 호출" (L-IOS 화면) | LI-IVT-03-T-P | 반영 |
| 1 기준데이터 · IA 표기 (`ia/ia-screens.csv`) | Reagent Item details Popup (LI-IVT-04-T-P) | LI-IVT-04-T-P-R01 | 프레임 이름과 화면 정보 CID "LI-IVT-04-T" | LI-IVT-04-T-P | 반영 |
| 1 기준데이터 · IA 표기 (`glossary/terms.csv`) | Reagent Item details Popup (LI-IVT-04-T-P) | LI-IVT-04-T-P-R04 | 2-1 "DX 서랍식 입고", "해당 소모품의 위치 값" | Dx 시스템 Storage의 Drawer, 해당 Reagent의 위치 값 | 반영 |
| 1 기준데이터 · IA 표기 (`ia/ia-screens.csv`) | Inventory Reagent (LI-IVT-04-T) | LI-IVT-04-T-R01 | 3-7 "클릭 시, [TI-IVT-04-T-P] 팝업 호출" (L-IOS 화면) | LI-IVT-04-T-P | 반영 |
| 1 기준데이터 · IA 표기 (`ia/ia-screens.csv`) | Waste Bin/Bottle (LI-IVT-05-T) | LI-IVT-05-T-R01 | IA 화면 이름 "Waste bin", 화면 "Waste Bin/Bottle" | IA를 Waste Bin/Bottle로 | 반영 |
| 2 정책을 디스크립션에 반영 (`glossary/status-values.csv 재고 상태`, POL-INV-003 규칙 7) | Inventory Summary (LI-IVT-01-T) | LI-IVT-01-T-R02 | 1-1·1-5 "Empty 및 Insufficient" (화면 카드는 Insufficient, Low) | TI-IVT-01-T 반영 대기 목록 2와 같음 (Empty → Insufficient) | 반영 |
| 2 정책을 디스크립션에 반영 (POL-EQP-009) | Inventory Summary (LI-IVT-01-T) | LI-IVT-01-T-R07 | 번호 2 없음, 0 "사용여부가 '사용'인 모듈" | 번호 정리, Enabled인 Module | 반영 |
| 2 정책을 디스크립션에 반영 (POL-EQP-009, `glossary/terms.csv`) | Inventory Overview (LI-IVT-02-T) | LI-IVT-02-T-R03 | 0 "사용여부가 '사용'인 모듈", 1-1 "투입 트롤리", "회수 트롤리", "검체" | Enabled인 Module, Inbound Trolley, Outbound Trolley, Sample | 반영 |
| 2 정책을 디스크립션에 반영 (POL-INV-001 규칙 8) | Consumables Item details popup (LI-IVT-03-T-P) | LI-IVT-03-T-P-R01 | 같은 CID 프레임이 두 곳에 있음: Inventory 페이지(Ver 2.1.04, 서보경), Run 페이지(Ver 2.1.11, 정다예) | Inventory 페이지 프레임이 원본. Run 페이지 프레임은 같은 Popup을 Run에서 부른다는 표시이므로 다시 그릴 때 Inventory 원본에 맞춤 | 반영 |
| 2 정책을 디스크립션에 반영 (`glossary/status-values.csv 재고 상태`, POL-INV-003) | Inventory Consumables (LI-IVT-03-T) | LI-IVT-03-T-R02 | 2-6 Insufficient·Low 정의, 1 "sufficient" | TI-IVT-03-T 반영 대기 목록 1·2와 같음 | 반영 |
| 2 정책을 디스크립션에 반영 (POL-INV-001 규칙 8) | Reagent Item details Popup (LI-IVT-04-T-P) | LI-IVT-04-T-P-R02 | 같은 CID 프레임이 두 곳에 있음: Inventory 페이지(Ver 2.1.04, 서보경), Run 페이지(Ver 2.1.11, 정다예). 0·2 구성과 2-1 단위 표기가 다름 | LI-IVT-03-T-P 반영 대기 목록 1과 같이 Inventory 원본 기준 | 반영 |
| 2 정책을 디스크립션에 반영 (`glossary/status-values.csv 재고 상태`, POL-INV-003) | Inventory Reagent (LI-IVT-04-T) | LI-IVT-04-T-R03 | Reagent에 재고 상태(Sufficient / Low / Insufficient)를 씀 | TI-IVT-04-T 반영 대기 목록 1·2와 같음 | 반영 |
| 2 정책을 디스크립션에 반영 (POL-INV-005 규칙 5·6, `policy/client-mode-matrix.csv`, DS-0011) | Waste Bin/Bottle (LI-IVT-05-T) | LI-IVT-05-T-R03 | 3-3·3-5 Confirm Empty 위치 "Material Setup > Empty Waste Bin" | 비움 처리는 L-IOS Material Setup > Empty Waste Bin에서 함. T-IOS는 관제용이라 비움 기능 없음. Console Mode에서만 제공 | 반영 |
| 2 정책을 디스크립션에 반영 (POL-INV-006 규칙 7) | Inventory Usage History (LI-IVT-06-T) | LI-IVT-06-T-R01 | 최신 영역 프레임이 Ver 0.6 (2026-05-14). TI-IVT-06-T는 Ver 2.1.11 | L-IOS 화면을 T-IOS(Ver 2.1.11) 기준으로 다시 그림 | 반영 |
| 2 정책을 디스크립션에 반영 (POL-INV-006 규칙 1·2) | Inventory Usage History (LI-IVT-06-T) | LI-IVT-06-T-R02 | 2 Usage 기준 "Storage에서 내부 장치로 이동되는 시점" / T-IOS "폐기 시점의 사용 개수" | T-IOS와 같이: Usage는 폐기 때의 사용 개수, 폐기할 때만 기록 | 반영 |
| 2 정책을 디스크립션에 반영 (POL-COM-006) | Inventory Usage History (LI-IVT-06-T) | LI-IVT-06-T-R07 | [Export] 파일 형식 | 디스크립션에 넣음: 내보내는 파일 형식은 .csv (Run Report만 제외) | 반영 |
| 3 디스크립션 · 화면 글자 정리 (TI-IVT-01-T 반영 대기 목록 6) | Inventory Summary (LI-IVT-01-T) | LI-IVT-01-T-R06 | 1-7 툴팁 취소선이 L-IOS에만 있음 | TI-IVT-01-T와 같은 현재 문구로 맞춤 | 반영 |
| 3 디스크립션 · 화면 글자 정리 (오타) | Inventory Overview (LI-IVT-02-T) | LI-IVT-02-T-R02 | 1-2 "데이트 업데이트", 1-3 "차감되지 않는며" | 데이터 업데이트, 차감되지 않으며 | 반영 |
| 3 디스크립션 · 화면 글자 정리 (TI-IVT-03-T-P 반영 대기 목록 1) | Consumables Item details popup (LI-IVT-03-T-P) | LI-IVT-03-T-P-R02 | 합계 "2,021 (22 rack)" | 2,021 ea (22 racks) | 반영 |
| 3 디스크립션 · 화면 글자 정리 (TI-IVT-03-T) | Inventory Consumables (LI-IVT-03-T) | LI-IVT-03-T-R03 | 2-5 첫 문장 Remaining Qty, 노출 조건, 툴팁 Capacity 문구, "차감되지 않는며", 한국어 혼용 | TI-IVT-03-T 반영 대기 목록 3~7과 같음 | 반영 |
| 3 디스크립션 · 화면 글자 정리 (TI-IVT-04-T-P 반영 대기 목록 2~4) | Reagent Item details Popup (LI-IVT-04-T-P) | LI-IVT-04-T-P-R03 | "유효기한", "흡입한 회수", "반응 수T" | Expiration Date, 흡입한 횟수, rxns | 반영 |
| 3 디스크립션 · 화면 글자 정리 (COMM-4-b) | Inventory Reagent (LI-IVT-04-T) | LI-IVT-04-T-R02 | PCR Kit 구성 시약 나열 순서가 T-IOS와 다름 | 한 가지 정렬 기준으로 통일 (COMM-4-b) | 반영 |
| 3 디스크립션 · 화면 글자 정리 (TI-IVT-04-T) | Inventory Reagent (LI-IVT-04-T) | LI-IVT-04-T-R04 | 번호 중복, 단위 혼용(rxns, T), "유효기간", "유효기가", 2-5 첫 문장 | TI-IVT-04-T 반영 대기 목록 3~7과 같음 | 반영 |
| 3 디스크립션 · 화면 글자 정리 (TI-IVT-05-T) | Waste Bin/Bottle (LI-IVT-05-T) | LI-IVT-05-T-R02 | "Waste Status", "Moule(index)", "[3-6]", Waste Bin만 기준으로 한 노출 조건, 한국어 혼용 | TI-IVT-05-T 반영 대기 목록 2~5·8과 같음 | 반영 |
| 3 디스크립션 · 화면 글자 정리 (TI-IVT-06-T) | Inventory Usage History (LI-IVT-06-T) | LI-IVT-06-T-R03 | 0 Row 기준에 Unit이 없음 | TI-IVT-06-T와 맞춤 | 반영 |
| 3 디스크립션 · 화면 글자 정리 (TI-IVT-06-T) | Inventory Usage History (LI-IVT-06-T) | LI-IVT-06-T-R04 | Item Type 기본값 "All Item Types" (T-IOS "All") | 하나로 통일 | 반영 |
| 3 디스크립션 · 화면 글자 정리 (오타) | Inventory Usage History (LI-IVT-06-T) | LI-IVT-06-T-R05 | 3 형식 ".CVS" | .CSV | 반영 |
| 3 디스크립션 · 화면 글자 정리 (TI-IVT-06-T) | Inventory Usage History (LI-IVT-06-T) | LI-IVT-06-T-R06 | 목록 "Reagents", 빈 Usage·Barcode 값, Module과 Unit이 맞지 않는 예시 줄 | TI-IVT-06-T 반영 대기 목록 1~3과 같음 | 반영 |
| 4 무엇으로 바꿀지 아직 정해지지 않은 항목 (`ia/ia-screens.csv`) | Inventory Summary (LI-IVT-01-T) | LI-IVT-01-T-R08 | IA "짝 화면 동일"이 비어 있으나 화면은 같음 | IA `LI-IVT-01-T` 줄(200줄)의 짝 화면 동일을 Y로 | 반영 (값 Y로 채움) |
| 4 무엇으로 바꿀지 아직 정해지지 않은 항목 (`ia/ia-screens.csv`) | Inventory Overview (LI-IVT-02-T) | LI-IVT-02-T-R04 | IA "짝 화면 동일"이 비어 있으나 TI-IVT-02-T와 같음 | IA 확인 (IA 201줄 `LI-IVT-02-T`는 이미 Y, 앞 작업 TI-IVT-02-T-R08로 채움) | 반영된 것으로 닫음 (앞 작업에서 IA 201줄 Y, `반영 완료`로 closed.md에 옮김) |

## 근거
<!-- 2단계. 틀은 flow/2-evidence.md "작업 기록에 쓰는 것"의 "근거 틀" -->

- 읽은 강도: 요건 1 = 케이스 3 (다시 그리기), 요건 목록의 줄과 같음. `basis`가 있는 화면 없음(모두 케이스 3)
- 화면 MD는 `screens/asis/inventory/`의 LI-IVT 8개와 `pending/open.md`의 그 CID 줄(1단계에서 읽음). 정책 · 기준 자료는 앞 작업 기준(`c133247fe`) 뒤로 바뀌지 않음(바뀐 것은 `alert/alert-catalog.csv` Confirm_020 · 029 · 030뿐, Inventory와 상관없음)

**읽은 자료 목록**

| 요건 | 종류 | 자료 (ID · 파일) | 연결 근거 (왜 이 요건과 관련 있나) | 설계에 씀 (O / -) | 쓰는 화면 · 요소 | 설계에 쓸 규칙 (번호 · 문장, `-`면 쓰지 않는 이유) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 정책 | POL-INV-001 | ① 정책 `cids`에 8개 화면 모두 | O | 8개 화면 0 (User Type · 데이터 기준), [Refresh] (01-T 4 · 02-T 3 · 03-T 4 · 04-T 4 · 05-T 4), 03-T 3-7 · 04-T 3-7, 02-T 1 · 1-1 · 1-2 | 규칙 1 "Inventory는 T-IOS와 L-IOS 모두에 있고, Service, Admin, User 모두 볼 수 있음" / 2 "모든 Tab은 Enabled인 Module의 데이터만 보여 줌 (POL-EQP-009)" / 3 "들어올 때의 데이터를 보여 주고 실시간으로 바꾸지 않음. [Refresh]를 누르면 최신 데이터로 다시 불러옴" / 4 "데이터를 불러오지 못하면 Alert_020" / 5 "[Item details]를 누르면 Barcode 단위 Item details Popup" / 6 "Overview Module 순서 Sample Storage, Consumable Storage, High-throughput Extraction, Flexible Extraction, PCR Setup, Plate Sealing. 기본값 All" / 7 "Sample Storage는 `N ea (M racks)`" / 8 "Item details Popup은 Inventory 화면이며 Run에서도 같은 Popup을 부름" |
| 1 | 정책 | POL-INV-002 | ① `cids` (01-T · 02-T · 03-T · 04-T) | O | Remaining Qty (01-T 1-3, 02-T 1-3, 03-T 2-4 · 3-5, 04-T 2-4 · 3-5, 03-T-P 2-1 · 3, 04-T-P 2-1 · 3), Capacity (03-T 3-4, 04-T 3-3) | 정의 "Storage와 Instrument 안 거치 공간(가져간 품목 포함)의 수량 합" / 규칙 1 "입고하면 늘고, 반환 · 폐기하면 실제 사용 수량만큼, 제거하면 줄어듦" / 2 "거치 공간 품목은 실시간으로 줄이지 않고 소진 · 반환 때 갱신" / 3 "카드는 모든 Location 합, 상세는 Location별" / 4 "Capacity는 최대 적재량을 관리하는 Storage만, Instrument 셋팅 값. Cold Storage는 보여 주지 않음" / 5 "Consumable `{수량} ea ({n} {단위})`, Reagent `{quantity} {baseUnit} ({n} {packagingUnit})`, 1개 단수 · 2개 이상 복수" / 6 "사용량은 폐기할 때만 기록" / 7 "여분의 Cap이 없는 Reagent도 Remaining Qty에 넣음". Popup(03-T-P · 04-T-P)은 `cids`에 없으나 DS-0013(종료: 하지 않음)으로 정해져 정책 참고는 POL-INV-004 규칙 7 |
| 1 | 정책 | POL-INV-003 | ① `cids` (01-T · 03-T · 04-T) | O | 01-T 1 · 1-1 · 1-4 · 1-5 · 1-6, 03-T · 04-T 1 Chip · 2-5 · 2-6 · 3-6 | 정의 표 Sufficient / Low / Insufficient (`status-values.csv`) / 규칙 2 "Required Qty와 Status는 Inbound Trolley 도킹 또는 [Run Start] 뒤 Batch가 끝나기 전이면 보여 줌(Partial Running · Error여도 Batch 전이면 계속), 아니면 '-'" / 3-1 "도킹하면 Run Start 전에도 보여 줌" / 4 "Insufficient > Low > Sufficient" / 5 "둘 다 0이면 숨김, 카드 안 모두 숨김이면 카드도" / 6 "Chip 여러 개, 다시 누르면 해제" / 7 "Summary: Insufficient, Low 순 → 부족 수량 많은 순 → Name 오름차순, 6개씩, 요약 카드 Insufficient와 Low" / 8 "조건 아니면 Shown only if system running or Inbound Trolley docked, 부족 없으면 No actions required" |
| 1 | 정책 | POL-INV-004 | ① `cids` (03-T-P · 04-T · 04-T-P) | O | 04-T 3-3 만료 안내, 03-T-P · 04-T-P 0 · 2 · 2-1 · 3 | 규칙 6 "Location 중 한 곳이라도 Expired면 카드와 목록 사이에 만료 안내" / 7 "Barcode 단위(`Module (Index) > Storage Unit` + Barcode), Buffer 공간 포함, 위에 Remaining Qty 합과 Expired 개수" / 8 "Reagent 정렬 Expiration Date 오름차순 → Remaining Rxns → Used Counts" / 9 "Barcode: Standard Tube 대표, IC 개별, 그 밖 PCR 박스 rxns, UC Kit Tub 대표" / 정의 "Used Counts = Decapping 횟수 / 최대 사용 횟수" |
| 1 | 정책 | POL-INV-005 | ① `cids` (05-T · 01-T) | O | 05-T 0 ~ 3-5, 01-T 3 · 3-1 · 3-3 · 3-4 | 정의 "Available 70% 미만, Almost Full 70% 이상, Full 100%", "Fill Level = 누적 ÷ 최대 × 100" / 규칙 1 ~ 4 (센서 · 99% · 센서 없으면 100% Full) / 5 "비움 처리는 L-IOS Material Setup > Empty Waste Bin에서 [Confirm Empty], Console Mode에서만" / 7 "Waste Bin이나 Liquid Waste Bottle이 있는 Module 모두, Unit 칸은 Module마다 가진 Unit 이름" / 8 "카드 상태 Full > Almost Full > Available, 카드 순서 Sample Pre-treatment … Universal PCR, 상세 Module Index 오름차순" / 9 "Summary는 Full, Almost Full만, Fill Level 높은 순 → Name 오름차순, 없으면 No actions required" |
| 1 | 정책 | POL-INV-006 | ① `cids` (06-T) | O | 06-T 0 ~ 3 | 규칙 1 "폐기할 때만 기록, 반환은 기록하지 않음" / 2 "Unit + Barcode + Usage + Date/Time 한 줄, Usage = 폐기 때 사용 개수, Date/Time = 폐기 시각" / 3 "기본 최근 7일, 최대 1년, 미래 날짜 불가" / 4 "Item Type All · Consumable · Reagent (기본 All), Name · Barcode 부분 일치, Module과 그 Storage Unit 오름차순" / 5 "Date/Time 최신순" / 6 "[Export]는 .csv (POL-COM-006)" / 7 "L-IOS(LI-IVT-06-T)도 T-IOS(TI-IVT-06-T, Ver 2.1.11)와 같은 기준" |
| 1 | 정책 | POL-INV-007 | ① `cids` (04-T · 04-T-P) | O | 04-T PCR 카드 (IC와 Set 묶음) | 정의 표 "IC: Tube, Consumable Storage > Trolley, 100 rxns/tube / 나머지(MOM 등): Set, Plate Sealing > Cold Storage, 100 rxns/set" |
| 1 | 정책 | POL-COM-006 | ① `cids` (06-T) | O | 06-T 3 [Export] | 규칙 1 "내보내는 파일은 모두 .csv" / 4 "L-IOS는 [Export]를 누르면 경로 저장 또는 USB 저장을 고르는 Popup (Common UX COMM-5-m(2/4) Import / Export Popup). 기본 경로는 System Setting의 Export / Import Location (POL-SYS-004 규칙 3)" |
| 1 | 정책 | POL-SYS-004 | ④ POL-COM-006 규칙 4 | O | 06-T 3 [Export] 기본 경로 | 규칙 3 "L-IOS는 Export · Import 파일의 기본 경로(Export / Import Location)를 설정함" |
| 1 | 정책 | POL-LOD-001 | ① `cids` (02-T) | O | 02-T 1-1 Sample Storage | 정의 "Inbound Trolley(Left Door, 투입), Outbound Trolley(Right Door, 회수)" / 규칙 9 "Overview의 Sample Storage 현황을 보고 Trolley를 바꿀 때를 정함" |
| 1 | 정책 | POL-LOD-005 | ① `cids` (05-T) | O | 05-T 3-3 · 3-5 | 규칙 1 "비움 처리는 L-IOS Material Setup > Empty Waste Bin에서만, Console Mode만. T-IOS는 비움 기능 없음" / 5 "[Confirm Empty]로 누적 사용 개수를 0부터 다시 셈" |
| 1 | 정책 | POL-EQP-009 | ③ 반영 대기 근거 · ④ POL-INV-001 규칙 2 | O | 8개 화면 0 데이터 기준 | 정의 "Enabled: Module 또는 Device Unit의 사용 여부. 화면에는 Enabled = Y, Disabled = N". 화면 MD 정책 참고는 POL-INV-001 규칙 2로 잇고 이 정책은 함께 적음 |
| 1 | 정책 | POL-LOD-004 | ④ POL-INV-004 · ⑤ Flexible Extraction | O | 04-T STARMag Universal Cartridge Kit 카드, 02-T Flexible Extraction | 규칙 13 "Buffer Cartridge Cap도 5개 단위로 표기 (예: 5 ea (1 set))" / 20 "Inventory의 STARMag Universal Cartridge Kit에 Buffer Cartridge Cap 항목" / 23 "Prep Tub의 Cap은 Inventory 관리 항목이 아님" (앞 작업 `20261127-최고관리자-inventory`가 옮긴 문장, 정책 바뀌지 않음) |
| 1 | 정책 | POL-SMP-007 · POL-COM-001 · POL-TST-008 · POL-STA-006 · POL-MAT-009 · POL-EQP-008 · POL-MAT-006 · 007 · POL-SMP-001 · POL-EVT-001 | ④ 위 정책이 가리킴 | - | | (Run 준비 · T-IOS 역할 · Assay Pack · 통계 · Lot 구성 · Door · Trolley 구성 · Event 규칙이라 Inventory 화면에 더할 것 없음. 04-T 2-3 Reagents type 이름은 POL-TST-008 File type과 같음) |
| 1 | Alert | Alert_020 (`alert/alert-catalog.csv`) | POL-INV-001 `alerts`, 02-T 3 | O | 01-T 4 · 02-T 3 · 03-T 4 · 04-T 4 · 05-T 4 | "데이터 로드를 실패했을 경우" / Some data failed to load. / Please click the refresh button in the top-right corner and try again. / [OK] → Alert 닫힘. 사용 화면은 지금 LI-IVT-02-T, TI-IVT-02-T뿐 (3단계에서 사용 화면 더함) |
| 1 | Alert | Alert_049 · Alert_050 (`alert/alert-catalog.csv`) | 뒤 단계용 4 ([Export] 저장 실패 · 0건) | O | 06-T 3 [Export] | Alert_049 "Export failed / The file could not be saved. Check the save location and try again. / [OK]" (저장 실패), Alert_050 "No data to export / There is no data in the list to export. / [OK]" (0건). 사용 화면이 TI-IVT-06-T뿐이고 Alert_050 버튼 동작에 "OS 파일 탐색기"가 적혀 있음 → 3단계에서 LI-IVT-06-T를 사용 화면에 더하고 L-IOS 동작(경로 · USB 선택 Popup을 열지 않음)을 함께 적음 |
| 1 | 권한 | `policy/permission-matrix.csv` Inventory · All | 0번 User Type 확인 (IA Lv.1 Inventory) | O | 8개 화면 0 User Type | Service O · Admin O · User O → asis `user_type: [Service, Admin, User]`와 같음 |
| 1 | 모드 | `policy/client-mode-matrix.csv` Inventory · All | 0번 L-IOS Client Mode 확인 | O | 8개 화면 0 L-IOS Client Mode | Main Mode O · Console Mode O · MS Mode O → asis `client_mode: [Main Mode, Console Mode, MS Mode]`와 같음 |
| 1 | 기준데이터 | `glossary/status-values.csv` 재고 상태 · 폐기함/폐액통 상태 · 시약 만료 상태 · 저장 장치 도킹 상태 · 장비 통합 상태 | POL-INV-003 · 004 · 005 · LOD-001 `data` | O | 01-T · 03-T · 04-T Status, 05-T Status, 04-T 3-3 · 04-T-P Expired, 01-T 1 Docked | 재고 상태 Sufficient / Low / Insufficient (Empty는 예전 표기), 폐기함/폐액통 상태 Available / Almost Full / Full, 시약 만료 상태 Valid / Under 30 days / Expired, 저장 장치 도킹 상태 Docked / Undocked, 장비 통합 상태 Running · Partial Running · Error |
| 1 | 기준데이터 | `glossary/glossary.md` 표기 규칙 | 수량 · 이름 표기 | O | 8개 화면 화면 글자 | "이름 (번호) 띄어 씀", "Consumable `{수량} ea ({n} {단위})`", "Reagent `{quantity} {baseUnit} ({n} {packagingUnit})`", "T 표기는 쓰지 않고 rxns", "단위 1개 단수 · 2개 이상 s", "위치는 `Module (Index) > Storage Unit`" |
| 1 | 기준데이터 | `glossary/modules.csv` · `module-units.csv` | POL-INV-002 · 005 `data`, ⑤ | O | 01-T · 02-T · 05-T · 06-T Module · Unit 이름 | 아래 용어 목록 Module · Unit 줄 |
| 1 | 장비 | `policy/modules/sample-pretreatment.md` | ⑤ 05-T · 01-T 3 Module | O | 05-T 3-2 Unit, 01-T 3 목록 | "Waste: 단디메카는 Waste Bin (Upper · Lower), 로체시스템즈는 Tip Waste Bin (Upper · Lower) · Film Waste Bin (Upper · Lower). Liquid Waste Bottle (Upper · Lower)은 둘 다. 화면에는 설치된 제조사의 Unit만 표기" → 절차 6번 질문 4 |
| 1 | 장비 | `policy/modules/ht-extraction.md` | ⑤ 05-T · 01-T 3 | O | 05-T 3-2 · 3-3, 01-T 3 | "Waste: DWP Waste Bin, DWP Film Waste Bin (만재 센서 없음, Counting으로만 관리)" (POL-INV-005 규칙 4) |
| 1 | 장비 | `policy/modules/plate-sealing.md` | ⑤ | O | 05-T · 01-T 3 Sealer Waste Bin, 02-T Plate Sealing 열 | "Sealer Waste Bin (1) · (2), 만재 센서 있음, 최대 수용 Film 20장", "Cold Storage: PCR Reagent 구성품, MM Tube Socket" |
| 1 | 장비 | `policy/modules/sample-storage.md` · `consumable-storage.md` · `flexible-extraction.md` · `pcr-setup.md` · `universal-pcr.md` | ⑤ | - | | (Unit 구성은 `module-units.csv`로 봄. 그 밖은 Inventory 화면에 더할 것 없음) |
| 1 | 논의 대상 | DS-0001 · DS-0004 · DS-0005 · DS-0011 · DS-0013 (모두 `종료`) | 걸린 정책 POL-INV-001 · 002 · 005 · 007, POL-LOD-001 · 005 | - | | (정책서 · 용어집에 이미 반영됨. DS-0013은 POL-INV-002 `cids`에 Popup을 더하지 않기로 함) |
| 1 | 논의 대상 | DS-0014 (`논의 중`) | `cids`에 LI-IVT-04-T, 걸린 정책 POL-INV-002 · 003, POL-LOD-004 | O | 04-T 2 · 2-3 Spare Cap (Buffer Cartridge Cap) 위치 · 부족 표기 | 결정 전: 지금 정책 · 기존 화면대로 그리고 Q1 (질문 대기) |
| 1 | 논의 대상 | DS-0015 (`결정`, `work` 비어 있음) | 걸린 정책 POL-INV-007 | - | | (PCR Reagent Lot 구성 화면(LI-TSS-LTG) 규칙이라 Inventory 화면에 더할 것 없음) |

**관련 자료 없는 영역 · 요소**

| 화면 · 영역 · 요소 | 근거로 삼는 것 |
| --- | --- |
| 01-T 1-7 · 3-5, 02-T 2, 03-T 5 · 04-T 5 Tooltip 문구 | 기존 UX 화면설계서만 근거 (반영 대기 01-T-R04 · R06, 03-T-R03으로 고침, TI-IVT 화면과 같게) |
| 06-T 검색 [Reset] · [Search], Items 건수, 페이지네이션 | 기존 UX 화면설계서만 근거 (3단계 Common UX COMM-5-s Type3) |
| 03-T-P · 04-T-P · 06-T 목록이 비었을 때 | 기존 UX 화면설계서만 근거 (3단계에서 Common UX로 보고, 없으면 질문 대기) |
| 04-T 1 · 2-3 Reagents type Chip | 기존 UX 화면설계서만 근거 (File type 이름은 POL-TST-008 정의와 같음) |
| 01-T 1-6 Pagination, 01-T 케이스 건수별 노출 | 기존 UX 화면설계서만 근거 (POL-INV-003 규칙 7 "한 페이지에 6개") |

**대조**

| 요건 · 화면 · 요소 | 결과 | 근거 | 다음 |
| --- | --- | --- | --- |
| 요건 1 · 8개 화면 · 반영 대기 35건 (작업 중) | 기존 화면이 정책과 다름 | 각 항목의 근거 칸 | 3단계가 그 항목의 변경 후대로 그림 (변경 확인 줄은 3단계에서 항목마다) |
| 요건 1 · 8개 화면 0 User Type · L-IOS Client Mode | 정책에 있음 | `permission-matrix.csv` · `client-mode-matrix.csv` Inventory, POL-INV-001 규칙 1 | 0번 User Type : Service, Admin, User / L-IOS Client Mode : Main Mode, Console Mode, MS Mode |
| 요건 1 · LI-IVT-01-T 화면 1 · 3 Unit 이름 | 기존 화면이 정책과 다름 | `module-units.csv` | C1 |
| 요건 1 · LI-IVT-01-T 4 · 03-T 4 · 04-T 4 · 05-T 4 [Refresh] 불러오기 실패 | 기존 화면이 정책과 다름 (Alert_020이 02-T에만 있음) | POL-INV-001 규칙 4, Alert_020 | C2 |
| 요건 1 · LI-IVT-01-T 1 노출 기준 "통합 상태 Run O / Docking X" | 기존 화면이 정책과 다름 ([Run Start] 뒤 Batch가 끝나기 전이면 Partial Running · Error여도 보여 줌) | POL-INV-003 규칙 2 · 3-1 | C3 |
| 요건 1 · LI-IVT-06-T 2 목록 Unit 칸 `Plate Sealing` · `PCR Setup` | 기존 화면이 정책과 다름 (Unit이 아님) | `module-units.csv`, POL-INV-006 규칙 2 | C4 |
| 요건 1 · LI-IVT-06-T 3 [Export] L-IOS 저장 방식 | 기존 화면이 정책과 다름 (Common UX 참조 COMM-5-j(4/4), 기본 경로 없음, L 화면에 T-IOS 동작이 함께 적힘) | POL-COM-006 규칙 4, POL-SYS-004 규칙 3 | C5 |
| 요건 1 · LI-IVT-06-T 3 [Export] 저장 실패 · 0건 | 기존 화면이 정책과 다름 (안내 없음, 카탈로그에 Alert_049 · 050 있음) | Alert_049 · Alert_050 | C6 |
| 요건 1 · LI-IVT-04-T 2 · 2-3 Spare Cap(Buffer Cartridge Cap) 위치 · 부족 표기 | 논의 대상에 이미 있음 (결정 전) | DS-0014 | Q1 |
| 요건 1 · LI-IVT-05-T 3-2 · LI-IVT-01-T 3 Sample Pre-treatment Waste Unit | 장비사에 따라 화면이 갈림 | `policy/modules/sample-pretreatment.md` Unit, `module-units.csv` | 절차 6번 질문 4 → 케이스 화면으로 나누지 않음 (2026-11-30 요청자 답). 기본 화면(기존 구성) 하나, 디스크립션에 「설치된 제조사의 Unit만 노출」 |
| 요건 1 · LI-IVT-06-T 0 · 1 · 2 | 정책과 다름은 반영 대기 LI-IVT-06-T-R01 · R02 · R03 · R04로 고침 (T-IOS Ver 2.1.11 기준) | POL-INV-006 규칙 1 · 2 · 4 · 7 | 정책 ID로 이음 |

- 1단계 "뒤 단계용 확인 항목(claude)"의 이어진 번호를 채움 (2 · 3 · 6 ~ 12 · 14는 `3단계로`)
- Alert · Confirm 보완 필요 지점(뒤 단계용 4): Alert_049 · Alert_050으로 풀림 → C6

**정책 수정 범위**

없음

**용어 목록**

| 원래 표현 | 표준어 | 어디서 | 새 용어면 처리 | 찾은 때 (2단계 / 3단계) |
| --- | --- | --- | --- | --- |
| Comsumable | Consumable | LI-IVT-01-T 화면 1-1 · 케이스 | | 2단계 |
| Empty (재고 상태) | Insufficient | LI-IVT-01-T 1-1 · 1-3 · 1-5 · 케이스 (건 수별 · 구동 중이 아닐 · 작업해야할 아이템이 없을) | | 2단계 |
| Docking (상태) | Docked | LI-IVT-01-T 1 | | 2단계 |
| 통합 상태 | 장비 통합 상태 | LI-IVT-01-T 1, LI-IVT-03-T 2-5 · 2-6 · 3-6, LI-IVT-04-T 2-5 · 2-6 · 3-6 | | 2단계 |
| Warning (폐기함 상태) | Almost Full | LI-IVT-01-T 3-5, LI-IVT-05-T 3-3 "(Warning)" | | 2단계 |
| Error (폐기함 상태 뒤 괄호) | (지움, 폐기함/폐액통 상태는 Full) | LI-IVT-05-T 3-3 "Full 상태 (Error)" | | 2단계 |
| Waste Status · Waste Status Icon | Waste Bin/Bottle Status · Waste Bin/Bottle Status Icon | LI-IVT-01-T 3-4, LI-IVT-05-T 0 | | 2단계 |
| 폐기물함 · 폐기함 · 폐기물 함 · 폐기물 | Waste Bin/Bottle | LI-IVT-05-T 0 · 2-2 · 3-2 · 3-3 · 3-4 (3-3 "이후 발생하는 폐기물"은 "누적 사용 개수"로) | | 2단계 |
| 모듈 · Moule | Module | 8개 화면 0, LI-IVT-05-T 0 · 2 · 3 · 3-1 | | 2단계 |
| 사용여부가 '사용'인 모듈 | Enabled인 Module | 8개 화면 0 | | 2단계 |
| 소모품 | Consumable | LI-IVT-01-T 0, LI-IVT-03-T 0 · 2 · 2-3 · 2-4 · 3-1 · 3-3 · 3-5 · 3-7, LI-IVT-03-T-P 0 · 1 · 2 · 2-1, LI-IVT-04-T 2-4 · 3-5, LI-IVT-04-T-P 2-1, LI-IVT-06-T 0 · 2 | | 2단계 |
| 시약 | Reagent | LI-IVT-01-T 0, LI-IVT-04-T 0 · 2-3 · 2-4 · 2-5 · 3 · 3-1 · 3-2 · 3-3 · 3-5 · 3-6 · 3-7, LI-IVT-04-T-P 0 · 1 · 2 · 2-1 · 3, LI-IVT-06-T 0 | | 2단계 |
| 검체 · 검체 트롤리 | Sample · Inbound Trolley | LI-IVT-02-T 1-1, LI-IVT-03-T 2-5 · 2-6 · 3-6, LI-IVT-04-T 2-5 · 2-6 · 3-6 | | 2단계 |
| 투입 트롤리 · 회수 트롤리 | Inbound Trolley · Outbound Trolley | LI-IVT-02-T 1-1 | | 2단계 |
| 저장 장치 | Storage | LI-IVT-03-T 2-4, LI-IVT-04-T 2-4 | | 2단계 |
| 바코드 · 튜브 | Barcode · Tube | LI-IVT-03-T-P 0 · 2-1, LI-IVT-04-T-P 0 · 2-1 | | 2단계 |
| DX 서랍식 입고 · 서랍 | Dx 시스템 Storage의 Drawer | LI-IVT-03-T-P 2-1, LI-IVT-04-T-P 2-1 | | 2단계 |
| 유효기간 · 유효기한 · 유효기가 | Expiration Date | LI-IVT-04-T 3-3, LI-IVT-04-T-P 2-1 · 3 | | 2단계 |
| 반응 수T · 10T · 14T · 4T · 288T · 300T | rxns (`{n} rxns`) | LI-IVT-04-T 3-6, LI-IVT-04-T-P 2-1 · 3, LI-IVT-02-T 케이스 (LB DWP 288T, Allplex 300T) | | 2단계 |
| sufficient | Sufficient | LI-IVT-03-T 1, LI-IVT-04-T 1 | | 2단계 |
| 탭 (Chip을 뜻함) | Chip | LI-IVT-05-T 1 "모든 탭이 미선택" | | 2단계 |
| 팝업 | Popup | LI-IVT-03-T 3-7, LI-IVT-04-T 3-7, LI-IVT-03-T-P 0 · 5 · 6, LI-IVT-04-T-P 0 · 5 · 6, LI-IVT-06-T 3 | | 2단계 |
| 표출 | 노출 | LI-IVT-02-T 케이스, LI-IVT-03-T-P 2-1 · LI-IVT-04-T-P 2-1 제목 "리스트 표출 항목" | | 2단계 |
| 표시 (보여 준다는 뜻) | 노출 | 8개 화면 디스크립션 전반 (01-T 1-3 · 1-6, 02-T 1-1, 03-T 2 · 3 · 3-4 · 3-5, 03-T-P 2-1, 04-T 3-4 · 3-5, 04-T-P 2-1, 05-T 3-4, 06-T 2) | | 2단계 |
| 최초 진입: 기본(Default) | Default | LI-IVT-03-T 2, LI-IVT-04-T 2 | | 2단계 |
| Cureca | CURECA | 8개 화면 0 | | 2단계 |
| Usage Tab | Usage History Tab | LI-IVT-06-T 0 | | 2단계 |
| .CVS | .csv | LI-IVT-06-T 3 | | 2단계 |
| Reagents (Item Type 값) | Reagent | LI-IVT-06-T 화면 2 | | 2단계 |
| Pagenation | Pagination | LI-IVT-01-T 케이스 | | 2단계 |
| Module[index] · Module(index) · Moule(index) | `Module (Index)` | LI-IVT-02-T 1-2, LI-IVT-03-T 3 · 3-2, LI-IVT-03-T-P 0 · 2-1, LI-IVT-04-T 3 · 3-2, LI-IVT-04-T-P 0 · 2-1, LI-IVT-05-T 0 · 3 · 3-1 | | 2단계 |
| FlexibleExtraction(1) · High-throughput Extraction(1) · PCR Setup(1) · Plate Sealing(1) · Universal PCR(1) · PlateSealing (1) · 300 μL Tip Storage(1) | 이름 (번호) 띄어 씀: Flexible Extraction (1) · High-throughput Extraction (1) · PCR Setup (1) · Plate Sealing (1) · Universal PCR (1) · 300 μL Tip Storage (1) | LI-IVT-01-T 화면 1 · 3, LI-IVT-03-T 화면 3, LI-IVT-05-T 화면 2, LI-IVT-06-T 화면 2 | | 2단계 |
| Flexible Extraction · Universal PCR (번호 없음, Module (Index) 자리) | Flexible Extraction (1) · Universal PCR (1) | LI-IVT-05-T 화면 2 · 3-1 | | 2단계 |
| WasteBin | Waste Bin | LI-IVT-01-T 화면 3 | | 2단계 |
| Waste Bin (High-throughput Extraction의 Unit) | DWP Waste Bin | LI-IVT-01-T 화면 3 | | 2단계 |
| Sealer Waste Bin (번호 없음) | Sealer Waste Bin (1) | LI-IVT-01-T 화면 3 | | 2단계 |
| Tip Waste Bin (Sample Pre-treatment, Upper · Lower 없음) | Tip Waste Bin (Upper) 또는 (Lower) (로체시스템즈 장비의 Unit) | LI-IVT-01-T 화면 3 | | 2단계 |
| 300 μL Tip Storage (PCR Setup, 번호 없음) | 300 μL Tip Storage (1) | LI-IVT-01-T 화면 1 | | 2단계 |
| Unit 칸 Plate Sealing · PCR Setup (Module 이름) | Plate Sealing Reagent → Cold Storage, PCR Plate → PCR Plate Storage | LI-IVT-06-T 화면 2 | | 2단계 |
| Sample Pre-treatment Waste Unit 구성 | 제조사별: 단디메카 Waste Bin (Upper · Lower), 로체시스템즈 Tip Waste Bin (Upper · Lower) · Film Waste Bin (Upper · Lower). 둘 다 Liquid Waste Bottle (Upper · Lower) | LI-IVT-05-T 화면 3-2 (단디메카 구성으로 그려짐), LI-IVT-01-T 화면 3 (로체 Tip Waste Bin) | 절차 6번 질문 4 | 2단계 |
| T-IOS (L-IOS 화면 GNB) | L-IOS | LI-IVT-01-T · 05-T · 06-T GNB | | 2단계 |

## 설계
<!-- 3단계. 틀은 flow/3-design.md "남는 것". 질문 대기 · 변경 확인은 이 절이 아니라 아래 표에 적음 -->

### 화면별 작업
<!-- T는 앞 작업(20261127-최고관리자-inventory, 끝남)에서 그림. 이번 작업은 L만 (요건 목록 T 줄 작업 대상 X) -->
| T · L 한 쌍 | 따른 케이스 | 요건 번호 | 섹션 | 기획 프레임 | 상태 · 케이스 프레임 |
| --- | --- | --- | --- | --- | --- |
| TI-IVT-01-T (그려 둠) / LI-IVT-01-T | 3 | 1 | [4122:3540](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4122-3540) | [4122:3541](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4122-3541) | 그림 (2026-11-30) · [LI-IVT-01-T/Case 4122:3969](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4122-3969) |
| TI-IVT-02-T (그려 둠) / LI-IVT-02-T | 3 | 1 | [4122:4207](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4122-4207) | [4122:4208](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4122-4208) | 그림 (2026-11-30) · [LI-IVT-02-T/Case 4122:4422](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4122-4422) |
| TI-IVT-03-T (그려 둠) / LI-IVT-03-T | 3 | 1 | [4122:4506](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4122-4506) | [4122:4507](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4122-4507) | 그림 (2026-11-30) · 케이스 없음 |
| TI-IVT-03-T-P (그려 둠) / LI-IVT-03-T-P | 3 | 1 | [4122:4712](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4122-4712) | [4122:4713](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4122-4713) | 그림 (2026-11-30) · 케이스 없음 |
| TI-IVT-04-T (그려 둠) / LI-IVT-04-T | 3 | 1 | [4122:4827](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4122-4827) | [4122:4828](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4122-4828) | 그림 (2026-11-30) · 케이스 없음 |
| TI-IVT-04-T-P (그려 둠) / LI-IVT-04-T-P | 3 | 1 | [4122:5091](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4122-5091) | [4122:5092](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4122-5092) | 그림 (2026-11-30) · 케이스 없음 |
| TI-IVT-05-T (그려 둠) / LI-IVT-05-T | 3 | 1 | [4122:5233](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4122-5233) | [4122:5234](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4122-5234) | 그림 (2026-11-30) · 케이스 없음 |
| TI-IVT-06-T (그려 둠) / LI-IVT-06-T | 3 | 1 | [4122:5553](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4122-5553) | [4122:5554](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4122-5554) | 그림 (2026-11-30) · 케이스 없음 |

### 컴포넌트 없이 그린 요소
| 요소 이름 (종류) | 하는 일 | 쓴 곳 (CID · 디스크립션 번호) | 어디서 (후보 ID / 신규로 만듦 / 기존 화면에서 따옴) | 원본 요약 (기존 화면에서 따옴만: 크기 · 모서리 · 줄 × 칸 · 도형 · 글자 · 인스턴스) | Figma 링크 |
| --- | --- | --- | --- | --- | --- |
| T에서 복제한 요소 전부 (앞 작업 「컴포넌트 없이 그린 요소」 12줄과 같음) | 앞 작업과 같음 | LI-IVT-01-T ~ 06-T (TI와 같은 번호) | 기존 화면에서 따옴 (앞 작업 `20261127-최고관리자-inventory`에서 T 원본으로 따온 것을 흐름 6대로 복제. L 원본(asis LI-IVT) 영역 틀 · 카드 구성이 T 원본과 같음) | 앞 작업 표의 원본 요약과 같음 (복제라 크기 · 줄 · 칸 · 인스턴스 그대로, 04-T PCR 카드 순서만 L 원본대로) | [4122:3540](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4122-3540) ~ [4122:5553](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4122-5553) |

### 근거로 풀린 것
| 질문 | 푼 근거 |
| --- | --- |
| 목록 · Popup에 값이 없을 때 모습 (1단계 뒤 단계용 3) | 2 · 2-1 블록이 Common UX Basic Table(COMM-5-g)을 따르고, 빈 목록은 Common UX가 정함(`flow/3-design.md` 공통 5 종류 5) |

### 찾은 것
- 화면 MD는 케이스 3 흐름 2 · 6대로 씀: L 원본(asis LI-IVT)이 T 원본과 같은 내용이라, 다 그린 T의 To-Be 화면 MD(`screens/tobe/inventory/TI-IVT-*.md`, 앞 작업 UX 확정본)를 바탕으로 CID · 짝 CID · 호출 CID를 L로, 0번에 L-IOS Client Mode, `client_mode`, basis 비움, L만 다른 곳을 바꿈 (2026-11-30)
  - LI-IVT-06-T: 원본 줄을 L 프레임(3543:361064)으로, 3 [Export]를 L-IOS 동작(경로 · USB 선택 Popup, 기본 경로 Export / Import Location, COMM-5-m(2/4), POL-SYS-004)으로, Alert_050 버튼 동작의 "OS 파일 탐색기"를 L 동작으로 (C5 · C6)
  - LI-IVT-04-T: PCR 카드 4장을 L 원본 순서(GI-Bacteria(II) · GI-Parasite · GI-Virus · Respiratory Panel 1, 두 번 나온 카드 없음)로
  - LI-IVT-02-T: Case 3-1 Consumable Storage (1) 예시 순서를 L 원본대로(LB DWP 두 번째)
- 화면 MD의 빨간 글(`<span style="color:red">`)은 T와 같은 변경이라 그대로 둠 (L 원본 = T 원본 내용)
- 그리기 (2026-11-30, 새 세션): T 섹션 8개를 복제해 섹션 · 프레임 이름 · 글의 TI-IVT를 LI-IVT로, LNB(`System=L-IOS`, Inventory Selected On) · GNB(`System=L-IOS`), 패널 0번에 `L-IOS Client Mode` 줄, 06-T 3 블록(경로 · USB 선택 Popup, 기본 저장 경로 빨강, 공통 UX 참고 COMM-5-m(2/4), POL-SYS-004), 04-T PCR 카드 순서, 02-T Case 3-1 행 순서(LB DWP 두 번째)를 바꿈. T 메모(재설계 후 변경 내역 포함)는 지우고 asis L 메모를 원본 간격대로 옮김. 패널이 길어진 01-T · 03-T · 04-T · 06-T는 기획 프레임 높이를 패널에 맞춤(1768 · 2878 · 3058 · 1104)
- 기획 진행 표시: asis L 줄 `3543:364034` 「✅ SB-Update : 2026.10.23 (컨펌 완료)」 → `4122:3538` 「검토 완료」로 옮김
- 규칙에 없어 판단한 곳: 화면 번호 없이 적힌 앞 작업 변경 확인 줄(반영 대기에서 온 것)은 그 줄 「기존 화면」 칸의 번호로 「관련된 곳」을 채움(C27 · C33 · C34 · C38 · C45 · C48 · C53 · C61 ~ C63 · C68 · C70 · C75 · C76 · C82 · C83). 화면 전체 · IA에 걸린 줄(C25 · C71 · C88)은 0번에 둠(라벨 없음). 여러 번호에 걸린 항목은 라벨을 번호마다 두고, 목록 항목은 첫 번호 블록에 한 번만 둠. 케이스에 걸린 줄(C12 · C15 · C16)은 케이스 프레임의 Case 제목 · 노란 띠 글 옆에 라벨, 목록은 본 화면 1번 블록
- 사용자 확인 라벨 · 목록 그리기 도우미: `projects/etCQFF3CTf1EA6C79d4BBf/tools/review-list.figma.js`
- 작업규칙 수정본(2026-12-01 14:40 · 15:35, history a942dc098 뒤 바뀐 `flow/3-design.md` 공통 3-2 · 3-9 ③ · 공통 4 메뉴 보드 · 마침 점검 7 · 12 · 19 · 20)으로 Inventory T · L 16개 섹션을 다시 봄 (Workbench R017, 2026-12-01). 화면 내용 · 화면 MD는 바뀌지 않아 변경 확인 · 라벨은 두지 않음(Assay Pack R016과 같은 방법)
  - 높이 되돌림(공통 3-2 · 마침 점검 7): Item details Popup(03-T-P · 04-T-P, T · L) 표 칸 240개 35 → 54 · 머리 36, 행을 다시 쌓고 번호 표시 4 · 5를 +191 옮김(Popup은 Dim 가운데에 다시 둠, 프레임 높이 1031 안) / 02-T Module 카드 Dropdown 20개 30 → 38(카드 11px 길어져 콘텐츠 바탕 · 화면 바탕을 11px 늘림) / 03-T · 04-T [Item details] Square S 20개 25 → 32(카드마다 7px 길어져 카드 안 번호 표시를 따라 옮김) / 아이콘 58개 컴포넌트 크기 24로(가운데 유지) / 번호 표시 16개 24 → 21
  - Popup 버튼(3-9 ③): [Close] Square XL(40) → Size L(48) 4개
  - 같은 파일 원본으로 바꿈(공통 3-2): 다른 라이브러리 것이던 번호 표시 178개 · Info · Chevron_Up · Refresh 아이콘 32개를 Common UX · SB-Components 원본으로. 남은 다른 라이브러리 것: `Interface/triangle-exclamation_Solid` 30개(05-T, 같은 파일에 원본 없음) · `ver` 36개(asis에서 옮긴 메모, 다른 페이지도 같음)
  - 맨 위(마침 점검 20): 01-T(T · L) Pagination에 가려진 번호 표시 2개를 맨 위로
  - 메뉴 보드 · 차수 보드(공통 4 · 마침 점검 12): 다른 컴포넌트(`진행상태-기획`, 5500 · 2896)이던 것을 `진행상태-기획 보드` 인스턴스(색=파랑 「Inventory」 4000 · 색=하늘 「2.1 2차」 2896)로 바꾸고 x -7896 · -3396, 높이 12074(T 시스템 구분 위 끝 ~ LI-IVT-01-T 아래 끝). 옛 보드의 날짜 글(26.03.25)은 새 컴포넌트에 없어 빠짐. 타이틀 글 상자는 인스턴스에서 폭을 고정할 수 없어 Fill(보드 폭 − 260)
  - Style(공통 3-2, 2026-12-01 15:35): Refresh Filled(혼자 놓인 버튼) · Item details Outlined(Popup으로 이동) · Reset Gray · Search Filled · Export Outlined는 COMM-5-c 가르는 법과 같음. Popup의 하나뿐인 [Close] Filled는 「버튼이 하나뿐이면 Filled」와 「닫기는 Outlined」가 갈려 요청자 확인 11로 물음
  - 글자 표기(마침 점검 19): 규칙이 생기기 전에 그린 글자 9종이 공통 글자 규칙과 다름 - 요청자 확인 11로 물음(4단계 절차 4 「화면이 규칙과 다름」대로 화면 · 언어셋을 바로 고치지 않음)
  - 요청자 확인 11 Q1 답 「규칙대로 고침」(2026-12-01): 9종을 변경 확인 C93 ~ C98(화면마다 한 줄) → 화면 MD 12개(TI · LI 01-T ~ 04-T-P, 디스크립션은 빨간 글) → Figma(T · L 12개 섹션, 글 노드 98개)로 고침. 옛 업데이트 메모(v2.1.14 · v2.1.18)와 IA 화면 이름(`Consumables Item details popup` · 경로)은 고치지 않음. 글이 1자 늘어난 곳도 칸 넘침 없음. 언어셋 DB 맞추기는 4단계 절차 4에서 함
  - 다시 보다 찾은 것: 01-T 1-7 툴팁 `Shows the quantity of consumables required for the Run.`의 `the Run`이 UX가이드 4장 문장 안 예외(예: `required for the run`)와 다름 - 요청자 확인 12 Q3으로 물음 → 답 「규칙대로 고침」, C99로 화면 MD 2개 · Figma 디스크립션 2개 고침(2026-12-01). Q2 답 Filled 유지라 [Close]는 그대로

## 질문 대기
<!-- 사용자 확인 목록의 질문 대기. 원본은 이 표(화면 MD에는 두지 않음). 2단계(대조에서 나온 것) · 3단계(설계하며 나온 것)가 앞의 다섯 칸으로 줄을 만들고, 4단계가 "풀린 날 · 어떻게"를 채움. 번호 Q1 · Q2 …는 작업 하나에 통번호(2단계부터 이어 매김, T · L에 같은 것은 같은 번호)이고, 사용자 확인 라벨 · Figma 사용자 확인 목록에 같은 번호를 씀. "질문"은 요청자가 정할 것을 명사형으로, 근거는 괄호로(reference-rules/description.md 5절). 정책을 정해야 하는 질문은 논의 대상 ID를 적음. 줄은 지우지 않음 -->

| 번호 (Q) | 질문 | 관련된 곳 (CID · 디스크립션 번호) | 논의 대상 | T · L 같음 | 풀린 날 · 어떻게 |
| --- | --- | --- | --- | --- | --- |
| Q1 | Spare Cap(Buffer Cartridge Cap) 위치와 부족 표기 (고객 요청, 결정 전. 지금 정책 · 기존 화면대로 그림) | LI-IVT-04-T #2 · #2-3 | DS-0014 | O (TI-IVT-04-T도 같음, 이번 작업은 L-IOS만) | 2026-12-10 · 지금 정책 · 기존 화면대로 확정 (그린 그대로). DS-0014는 논의 중으로 둠 - 결정되면 다른 작업으로 반영 (요청자 답, 요청자 확인 13) |

## 변경 확인
<!-- 사용자 확인 목록의 변경 확인이자 이 작업으로 화면에서 바뀐 요소의 목록. 원본은 이 표(화면 MD에는 두지 않음). reference-rules/work-log.md "틀"의 주석대로 -->

| 번호 (C) | 기존 화면 | 바꿔 그린 것 | 화면 표기 글자 (기존 → 새) | 관련된 곳 (CID · 디스크립션 번호) | 근거 | T · L 같음 | 업데이트 메모 (O / -) | 확인한 날 · 답 (맞음 / 되돌림) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| C1 | Unit 이름 `High-throughput Extraction(1) Waste Bin` · `Plate Sealing(1) Sealer Waste Bin` · `Sample Pre-treatment (1) Tip Waste Bin` · `PCR Setup(1) / 300 μL Tip Storage` · `WasteBin` | Module-Unit 표의 UI 표기로 (module-units.csv) | Waste Bin → DWP Waste Bin · Sealer Waste Bin → Sealer Waste Bin (1) · Tip Waste Bin → Tip Waste Bin (Upper) · 300 μL Tip Storage → 300 μL Tip Storage (1) · WasteBin → Waste Bin | LI-IVT-01-T #1 · #3 | `glossary/module-units.csv` | - (T-IOS 고치지 않음) | O | 맞음 (2026-11-30) |
| C2 | [Refresh] 불러오기 실패 동작 없음 | 불러오기 실패 때 Alert_020 (POL-INV-001 규칙 4) | | LI-IVT-01-T #4 · LI-IVT-03-T #4 · LI-IVT-04-T #4 · LI-IVT-05-T #4 | POL-INV-001 규칙 4, Alert_020 | - (T-IOS 고치지 않음) | O | 맞음 (2026-11-30) |
| C3 | 1 노출 기준 "통합 상태 Run O / Docking X" | Inbound Trolley 도킹 또는 [Run Start] 뒤 Batch가 끝나기 전이면 보여 줌 (Partial Running · Error여도) (POL-INV-003 규칙 2 · 3-1) | | LI-IVT-01-T #1 | POL-INV-003 규칙 2 · 3-1 | - (T-IOS 고치지 않음) | O | 맞음 (2026-11-30) |
| C4 | 목록 Unit 칸 `Plate Sealing` · `PCR Setup` (Module 이름) | Unit 이름으로 (module-units.csv, POL-INV-006 규칙 2) | Plate Sealing → Cold Storage · PCR Setup → PCR Plate Storage | LI-IVT-06-T #2 | `glossary/module-units.csv`, POL-INV-006 규칙 2 | - (T-IOS 고치지 않음) | O | 맞음 (2026-11-30) |
| C5 | [Export] "COMM-5-j(4/4)", T-IOS 동작 줄 함께 있음 | L-IOS 경로 저장 · USB 저장 선택 Popup (COMM-5-m(2/4)), 기본 경로 Export / Import Location, T-IOS 줄 뺌 (POL-COM-006 규칙 4, POL-SYS-004 규칙 3) | | LI-IVT-06-T #3 | POL-COM-006 규칙 4, POL-SYS-004 규칙 3 | - (T-IOS 고치지 않음) | O | 맞음 (2026-11-30) |
| C6 | [Export] 저장 실패 · 0건 안내 없음 | 저장 실패 Alert_049, 내보낼 목록 0건 Alert_050 (경로 · USB 선택 Popup을 열지 않음) | | LI-IVT-06-T #3 | Alert_049 · Alert_050 | - (T-IOS 고치지 않음) | O | 맞음 (2026-11-30) |
| C7 | Tab ⛔️ Item_Segment Tabs | Tab을 Common UX Underline Tab으로 (Common UX) |  | LI-IVT-01-T · 02-T · 03-T · 04-T · 05-T · 06-T #0 | COMM-5-s | - (T-IOS 고치지 않음) | O | 맞음 (2026-11-30) |
| C8 | GNB에 `T-IOS` 표기 (L-IOS 화면) | GNB를 L-IOS로 | T-IOS → L-IOS | LI-IVT-01-T · 05-T · 06-T #0 | 1단계 뒤 단계용 확인 항목 8, COMM-2-a | - (T-IOS 고치지 않음) | O | 맞음 (2026-11-30) |
| C9 | LNB에 `Status` 메뉴 | LNB에서 Status 메뉴 지움 (다른 화면 LNB와 같게) | Status → 없음 | LI-IVT-03-T · 04-T #0 | 1단계 뒤 단계용 확인 항목 9, COMM-2-a | - (T-IOS 고치지 않음) | O | 맞음 (2026-11-30) |
| C10 | 페이지 이동 `< 1/2 >` | Common UX Indicator Pagination으로 (Common UX) |  | LI-IVT-01-T #1-6 · #3 | COMM-5-l | - (T-IOS 고치지 않음) | O | 맞음 (2026-11-30) |
| C11 | `Required Qty 250 (3 DWPs)` | 단위 rxns를 붙임 | 250 (3 DWPs) → 250 rxns (3 DWPs) | LI-IVT-01-T #1-4 | `glossary.md` Reagent 수량 | - (T-IOS 고치지 않음) | - | 맞음 (오타, 2026-11-30) |
| C12 | 케이스 프레임에 Case 번호 없음, 01-T 케이스 제목 "구동 중이 아닐 경우, 'No actions required' 문구 표기" | Case 1 ~ 3으로 번호를 매김, 01-T Case 2 제목을 조각 글자에 맞춤 ('Shown only if system running or Inbound Trolley docked') |  | LI-IVT-01-T Case · LI-IVT-02-T Case | 기존 원본 케이스 조각, `flow/3-design.md` 공통 5 | - (T-IOS 고치지 않음) | - | 맞음 (2026-11-30) |
| C13 | 제조사별 Unit 설명 없음 | 「각 Module에 설치된 제조사의 Waste Bin/Bottle Unit만 노출」 더함 |  | LI-IVT-01-T #3 · LI-IVT-05-T #0 | 2단계 요청자 답 (요청자 확인 7), `policy/modules/sample-pretreatment.md` | - (T-IOS 고치지 않음) | O | 맞음 (2026-11-30) |
| C14 | `BB TUB, WB1 TUB, WB2 TUB, WB3 TUB, EB TUB` | 품목 표기대로 | BB TUB, WB1 TUB, WB2 TUB, WB3 TUB, EB TUB → BB Tub, WB1 Tub, WB2 Tub, WB3 Tub, EB Tub | LI-IVT-01-T #1 | `glossary/consumables.csv` | - (T-IOS 고치지 않음) | - | 맞음 (오타, 2026-11-30) |
| C15 | 케이스 300 μL Tip Required Qty `100 rxns (2 racks)` | Consumable 수량 표기로 | 100 rxns (2 racks) → 100 ea (2 racks) | LI-IVT-01-T Case 1-1 | `glossary.md` Consumable 수량 | - (T-IOS 고치지 않음) | O | 맞음 (2026-11-30) |
| C16 | 케이스 수량 `288T` · `300T` | rxns로 | 288T (3 DWPs) → 288 rxns (3 DWPs) · 300T (3 sets) → 300 rxns (3 sets) | LI-IVT-02-T Case 3-1 · 3-2 | `glossary.md` T 표기 쓰지 않음 | - (T-IOS 고치지 않음) | O | 맞음 (2026-11-30) |
| C17 | 번호 2-3이 두 번, 3-3 안에 번호 없는 Capacity | 두 번째 2-3 Reagents type → 2-7, Capacity → 3-8 (끝 번호 다음) |  | LI-IVT-04-T #2-7 · #3-8 | `flow/3-design-case3.md` 3-2 번호 | - (T-IOS 고치지 않음) | - | 맞음 (2026-11-30) |
| C18 | 2-3 카드 내 항목에 IC · Set 입고 위치, Buffer Cartridge Cap 설명 없음 | IC는 Tube 단위 Consumable Storage > Trolley, 나머지 구성품은 Set 단위 Plate Sealing > Cold Storage, UC Kit에 Buffer Cartridge Cap 항목(5개 단위) 설명 더함 |  | LI-IVT-04-T #2-3 | POL-INV-007 정의, POL-LOD-004 규칙 13 · 20 | - (T-IOS 고치지 않음) | O | 맞음 (2026-11-30) |
| C19 | Capacity "*해당 화면설계에 없으나 아래 다른 예시 화면에서 확인 가능" | 가리키는 예시 화면이 없어 그 문구를 제거(빨간 취소선) |  | LI-IVT-04-T #3-8 | 1단계 요청자 답 (요청자 확인 4) | - (T-IOS 고치지 않음) | - | 맞음 (2026-11-30) |
| C20 | `96 ea  (1 rack)` (띄어쓰기 두 칸) | 띄어쓰기 한 칸 | 96 ea  (1 rack) → 96 ea (1 rack) | LI-IVT-03-T-P #2-1 | `glossary.md` | - (T-IOS 고치지 않음) | - | 맞음 (오타, 2026-11-30) |
| C21 | Module 이름 `Flexible Extraction` · `Universal PCR` (번호 없음) | Module (Index)로 | Flexible Extraction → Flexible Extraction (1) · Universal PCR → Universal PCR (1) | LI-IVT-05-T #2 · #3-1 | `glossary.md` 이름 (번호), POL-INV-005 규칙 8 | - (T-IOS 고치지 않음) | O | 맞음 (2026-11-30) |
| C22 | Ver 0.6 프레임 (Item Type 기본값 All Item Types, Usage = Storage에서 내부 장치로 이동되는 시점) | T-IOS(Ver 2.1.11) 기준으로 다시 그림 (Item Type 기본값 All, 폐기 시점만, Usage = 폐기 시점의 사용 개수) | All Item Types → All | LI-IVT-06-T #0 · #1 · #2 | 반영 대기 LI-IVT-06-T-R01 · R02 · R04, POL-INV-006 규칙 1 · 2 · 4 · 7 | - (T-IOS 고치지 않음) | O | 맞음 (2026-11-30) |
| C23 | 노출 개수 선택 없음 | 노출 개수 Dropdown 추가 (Common UX, Basic Table) | 없음 → 10 items | LI-IVT-06-T #4 | COMM-5-g | - (T-IOS 고치지 않음) | O | 맞음 (2026-11-30) |
| C24 | [Reset] · [Search], Items, 페이지네이션에 번호 · 디스크립션 없음 | 번호와 정의, 공통 UX 참고를 더함 (화면에 이미 보이는 것) |  | LI-IVT-06-T #5 · #6 · #7 | COMM-5-p · COMM-5-g · COMM-5-l | - (T-IOS 고치지 않음) | - | 맞음 (Common UX, 2026-11-30) |
| C25 | 카드 · Chip · Dropdown · 표 · Info Box · 버튼을 기존 컴포넌트로 그림 | Common UX 컴포넌트로 다시 그림 (Header Table Card · Table Card · Filter Chip · Basic Dropdown · Basic Table · Info Box · Square Button, 모양만 달라짐) |  | LI-IVT-01-T · 02-T · 03-T · 03-T-P · 04-T · 04-T-P · 05-T · 06-T #0 | COMM-5-e · 5-f · 5-h · 5-g · 5-i · 5-c | - (T-IOS 고치지 않음) | O | 맞음 (2026-11-30) |
| C26 | 화면 카드 "Comsumable" | Consumable | Comsumable → Consumable | LI-IVT-01-T | LI-IVT-01-T-R01 · `glossary/terms.csv` | - (T-IOS 고치지 않음) | - | 맞음 (오타, 2026-11-30) |
| C27 | 1-1·1-5 "Empty 및 Insufficient" (화면 카드는 Insufficient, Low) | Empty는 예전 값이며 Insufficient로 바뀜. 요약 정보와 Stock Status Icon은 Insufficient·Low로 나눔 (1 정렬 기준과 같음). 1-3 "Empty 상태일 경우 '0'"도 Insufficient로 | Empty → Insufficient · Insufficient → Low | LI-IVT-01-T #1-1 · #1-5 | LI-IVT-01-T-R02 · `glossary/status-values.csv 재고 상태`, POL-INV-003 규칙 7 | - (T-IOS 고치지 않음) | O | 맞음 (2026-11-30) |
| C28 | 1 "Inbound Trolley Unit이 'Docking' 상태" | Docked |  | LI-IVT-01-T | LI-IVT-01-T-R03 · `glossary/status-values.csv` 저장 장치 도킹 상태 | - (T-IOS 고치지 않음) | - | 맞음 (기계 검사, 2026-11-30) |
| C29 | 3-5 툴팁 "prioritized by Full and Warning status" | Full and Almost Full (Warning은 Waste Bin/Bottle Status 값이 아님) | prioritized by Full and Warning status → prioritized by Full and Almost Full status | LI-IVT-01-T | LI-IVT-01-T-R04 · `glossary/status-values.csv` | - (T-IOS 고치지 않음) | O | 맞음 (기계 검사, 2026-11-30) |
| C30 | 3-4 "Waste Status Icon" | Waste Bin/Bottle Status Icon |  | LI-IVT-01-T | LI-IVT-01-T-R05 · `glossary/terms.csv` | - (T-IOS 고치지 않음) | - | 맞음 (기계 검사, 2026-11-30) |
| C31 | 0 "사용여부가 '사용'인 모듈" | Enabled인 Module |  | LI-IVT-01-T | LI-IVT-01-T-R08 · POL-EQP-009 | - (T-IOS 고치지 않음) | - | 맞음 (기계 검사, 2026-11-30) |
| C32 | 화면 "FlexibleExtraction(1)", "WasteBin", "PCR Setup(1)" 등 | Flexible Extraction (1), Waste Bin, PCR Setup (1) | FlexibleExtraction(1) → Flexible Extraction (1) · WasteBin → Waste Bin · PCR Setup(1) → PCR Setup (1) · High-throughput Extraction(1) → High-throughput Extraction (1) · Plate Sealing(1) → Plate Sealing (1) · Universal PCR(1) → Universal PCR (1) | LI-IVT-01-T | LI-IVT-01-T-R09 · 이름 (번호) 띄어쓰기, `glossary/terms.csv` | - (T-IOS 고치지 않음) | - | 맞음 (오타, 2026-11-30) |
| C33 | 1 "통합 상태 Run O / X" | 장비 통합 상태 Running 여부로 표기 |  | LI-IVT-01-T #1 | LI-IVT-01-T-R10 · `glossary/terms.csv` 장비 통합 상태 | - (T-IOS 고치지 않음) | O | 맞음 (2026-11-30) |
| C34 | 3-3 "Waste bin/bottle tab 내 2-3 참고" (Fill Level은 LI-IVT-05-T 3-3) | LI-IVT-05-T 3-3 참고 |  | LI-IVT-01-T #3-3 | LI-IVT-01-T-R11 · LI-IVT-05-T | - (T-IOS 고치지 않음) | - | 맞음 (2026-11-30) |
| C35 | Tab 이름 "Reagent" (다른 Tab 화면은 Reagents) | Reagents | Reagent → Reagents | LI-IVT-02-T | LI-IVT-02-T-R01 · IA, LI-IVT-01-T 화면 글자 | - (T-IOS 고치지 않음) | O | 맞음 (기계 검사, 2026-11-30) |
| C36 | 1-2 "데이트 업데이트", 1-3 "차감되지 않는며" | 데이터 업데이트, 차감되지 않으며 |  | LI-IVT-02-T | LI-IVT-02-T-R02 · 오타 | - (T-IOS 고치지 않음) | - | 맞음 (오타, 2026-11-30) |
| C37 | 0 "사용여부가 '사용'인 모듈" | Enabled인 Module |  | LI-IVT-02-T | LI-IVT-02-T-R03 · POL-EQP-009 | - (T-IOS 고치지 않음) | - | 맞음 (기계 검사, 2026-11-30) |
| C38 | 1 "아래 Inventory Overview Detail Info 예시 참고하여 작업요청" (CID 없는 프레임을 가리킴) | 케이스 규칙을 디스크립션이나 정책으로 옮김 |  | LI-IVT-02-T #1 | LI-IVT-02-T-R04 · `screens/inventory/_menu.md` | - (T-IOS 고치지 않음) | - | 맞음 (2026-11-30) |
| C39 | 화면 "Samples (Test In Progress) 48 ea (1 racks)" | 1 rack | 48 ea (1 racks) → 48 ea (1 rack) | LI-IVT-02-T | LI-IVT-02-T-R05 · 단수·복수 | - (T-IOS 고치지 않음) | - | 맞음 (오타, 2026-11-30) |
| C40 | 1-1 "투입 트롤리", "회수 트롤리", "검체" | Inbound Trolley, Outbound Trolley, Sample |  | LI-IVT-02-T | LI-IVT-02-T-R06 · `glossary/terms.csv` | - (T-IOS 고치지 않음) | - | 맞음 (기계 검사, 2026-11-30) |
| C41 | 2 툴팁 "all modules . Select" | all modules. Select | all modules . Select → all modules. Select | LI-IVT-02-T | LI-IVT-02-T-R07 · 띄어쓰기 | - (T-IOS 고치지 않음) | - | 맞음 (오타, 2026-11-30) |
| C42 | 합계 "2,021 (22 rack)" (단위 없음). Run 화면 프레임은 "2,021 ea (22 rack)" | 2,021 ea (22 racks) | 2,021 (22 rack) → 2,021 ea (22 racks) | LI-IVT-03-T-P | LI-IVT-03-T-P-R01 · 3 표기 방식, LI-IVT-03-T-P Run 프레임 | - (T-IOS 고치지 않음) | O | 맞음 (기계 검사, 2026-11-30) |
| C43 | 2-1 "DX 서랍식 입고" | Dx 시스템 Storage의 Drawer |  | LI-IVT-03-T-P | LI-IVT-03-T-P-R03 · `glossary/terms.csv` Drawer, Dx 시스템 | - (T-IOS 고치지 않음) | - | 맞음 (기계 검사, 2026-11-30) |
| C44 | "소모품", "바코드" 한국어 혼용 | Consumable, Barcode |  | LI-IVT-03-T-P | LI-IVT-03-T-P-R04 · `glossary/terms.csv` | - (T-IOS 고치지 않음) | - | 맞음 (기계 검사, 2026-11-30) |
| C45 | 2-6 Insufficient "재고가 0인 경우", Low "1개 이상 부족한 경우" | 디스크립션에 넣음: 재고 상태 정의는 상태값 표와 같음. Insufficient = 잔여 수량 0이라 그 품목을 쓰는 단계에서 Error가 생겨 가동이 중단됨, Low = 필요 수량보다 1개 이상 적으나 가동 가능 (예: 1000개 필요, 999개 이하). 화면의 "재고 0", "1개 이상 부족"은 이 정의의 예시로 남김 |  | LI-IVT-03-T #2-6 | LI-IVT-03-T-R01 · `glossary/status-values.csv 재고 상태`, POL-INV-003 | - (T-IOS 고치지 않음) | O | 맞음 (2026-11-30) |
| C46 | 1 "sufficient" | Sufficient |  | LI-IVT-03-T | LI-IVT-03-T-R02 · `glossary/status-values.csv` | - (T-IOS 고치지 않음) | - | 맞음 (오타, 2026-11-30) |
| C47 | 2-5 Required Qty 절의 첫 문장이 "좌측 영역의 Remaining Qty는…" | 좌측 영역의 Required Qty는… |  | LI-IVT-03-T | LI-IVT-03-T-R03 · 디스크립션 | - (T-IOS 고치지 않음) | - | 맞음 (기계 검사, 2026-11-30) |
| C48 | 2-5·2-6·3-6 노출 조건 "검체 트롤리가 도킹된 상태 또는 통합 상태가 Running, Partial Running" / LI-IVT-01-T 1은 "Running이거나 Inbound Trolley Docked" | 디스크립션에 넣음: Required Qty와 Status(Run 대비 재고 상태)는 Inbound Trolley가 도킹되어 있거나, [Run Start] 뒤 진행 중인 Batch가 끝나지 않았으면 보여 줌 (둘 중 하나). Partial Running·Error가 되어도 Batch가 끝나기 전이면 계속 보여 주고, Run 중 Trolley를 분리해도 계속 보여 줌. 그 밖에는 '-' |  | LI-IVT-03-T #2-5 · #2-6 · #3-6 | LI-IVT-03-T-R04 · POL-INV-003 규칙 2·3 | - (T-IOS 고치지 않음) | O | 맞음 (2026-11-30) |
| C49 | "단,장비 내 거치 공간에 있는 소모품은 … 차감되지 않는며" (2-4, 3-5) | 차감되지 않으며 |  | LI-IVT-03-T | LI-IVT-03-T-R06 · 오타 | - (T-IOS 고치지 않음) | - | 맞음 (오타, 2026-11-30) |
| C50 | "검체 트롤리", "소모품", "저장 장치" 한국어 혼용 | Inbound Trolley, Consumable, Storage |  | LI-IVT-03-T | LI-IVT-03-T-R07 · `glossary/terms.csv` | - (T-IOS 고치지 않음) | - | 맞음 (기계 검사, 2026-11-30) |
| C51 | Capacity "11 rack", "300 μL Tip Storage(1)" | 11 racks, 300 μL Tip Storage (1) | 11 rack → 11 racks · 300 μL Tip Storage(1) → 300 μL Tip Storage (1) · 300 μL Tip Storage(2) → 300 μL Tip Storage (2) | LI-IVT-03-T | LI-IVT-03-T-R08 · 단수·복수, 이름 (번호) 띄어쓰기 | - (T-IOS 고치지 않음) | - | 맞음 (오타, 2026-11-30) |
| C52 | 0 "사용여부가 '사용'인 모듈" | Enabled인 Module |  | LI-IVT-03-T | LI-IVT-03-T-R10 · POL-EQP-009 | - (T-IOS 고치지 않음) | - | 맞음 (기계 검사, 2026-11-30) |
| C53 | 2-4 정책 안내 2) "저장 장치로 반환 시 실제 사용 수량을 이력에 기록" | 디스크립션에 넣음: 사용량(Usage History)은 폐기할 때만 기록함. 반환할 때는 Remaining Qty만 줄임 |  | LI-IVT-03-T #2-4 | LI-IVT-03-T-R11 · POL-INV-002 규칙 6, POL-INV-006 규칙 1 | - (T-IOS 고치지 않음) | O | 맞음 (2026-11-30) |
| C54 | 프레임 이름과 화면 정보 CID "LI-IVT-04-T" | LI-IVT-04-T-P |  | LI-IVT-04-T-P | LI-IVT-04-T-P-R01 · `ia/ia-screens.csv` | - (T-IOS 고치지 않음) | - | 맞음 (기계 검사, 2026-11-30) |
| C55 | "유효기한", "유효기한이 지난" | Expiration Date, Expired |  | LI-IVT-04-T-P | LI-IVT-04-T-P-R02 · `glossary/terms.csv` Expiration Date, 시약 만료 상태 | - (T-IOS 고치지 않음) | - | 맞음 (기계 검사, 2026-11-30) |
| C56 | 2-1 Used Counts "흡입한 회수" | 흡입한 횟수 |  | LI-IVT-04-T-P | LI-IVT-04-T-P-R03 · 오타 | - (T-IOS 고치지 않음) | - | 맞음 (오타, 2026-11-30) |
| C57 | 2-1 Remaining Rxns "남은 반응 수 rxns 표기"와 "표기 방식 : 반응 수T"가 함께 있음 ("T"의 뜻이 없음) | 단위 하나로 (rxns) |  | LI-IVT-04-T-P | LI-IVT-04-T-P-R04 · 디스크립션, COMM-4-b | - (T-IOS 고치지 않음) | - | 맞음 (기계 검사, 2026-11-30) |
| C58 | 2-1 Location in storage "해당 소모품의 위치 값" (Reagent 화면) | 해당 Reagent의 위치 값 |  | LI-IVT-04-T-P | LI-IVT-04-T-P-R05 · Consumables Popup에서 복사 | - (T-IOS 고치지 않음) | - | 맞음 (기계 검사, 2026-11-30) |
| C59 | 2-1 "DX 서랍식 입고", "시약", "바코드", "튜브" | Dx 시스템 Storage의 Drawer, Reagent, Barcode, Tube |  | LI-IVT-04-T-P | LI-IVT-04-T-P-R06 · `glossary/terms.csv` | - (T-IOS 고치지 않음) | - | 맞음 (기계 검사, 2026-11-30) |
| C60 | "2,010rxns  (22 tubes)" | 2,010 rxns (22 tubes) | 2,010rxns  (22 tubes) → 2,010 rxns (22 tubes) | LI-IVT-04-T-P | LI-IVT-04-T-P-R07 · 띄어쓰기 | - (T-IOS 고치지 않음) | - | 맞음 (오타, 2026-11-30) |
| C61 | Reagent에 재고 상태(Sufficient / Low / Insufficient)를 씀. 상태값 표의 재고 상태 대상은 Consumable뿐이었음 | 디스크립션에 넣음: Reagent도 Consumable과 같은 재고 상태(Sufficient, Low, Insufficient)를 씀. 상태값 표 대상을 Consumable / Reagent로 고침 |  | LI-IVT-04-T #2-6 | LI-IVT-04-T-R01 · `glossary/status-values.csv 재고 상태`, POL-INV-003 | - (T-IOS 고치지 않음) | O | 맞음 (2026-11-30) |
| C62 | 2-6 Insufficient "재고가 0인 경우", Low "1개 이상 부족한 경우", 1 "sufficient" | LI-IVT-03-T 반영 대기 목록 1과 같이, Sufficient |  | LI-IVT-04-T #1 · #2-6 | LI-IVT-04-T-R02 · `glossary/status-values.csv 재고 상태`, POL-INV-003 | - (T-IOS 고치지 않음) | O | 맞음 (2026-11-30) |
| C63 | 2-5 Required Qty 절 첫 문장 "좌측 영역의 Remaining Qty는…", 예외 처리 "검사 진행 중이 아닐 경우" (2-6·3-6은 "위의 상황이 아닐 경우") | Required Qty, 예외 처리 문장 통일 |  | LI-IVT-04-T #2-5 | LI-IVT-04-T-R04 · 디스크립션 | - (T-IOS 고치지 않음) | - | 맞음 (2026-11-30) |
| C64 | 단위 혼용: 2-5 "10rxns", 3-6 "10T", 화면 "200T (2 racks)" | rxns로 통일 (COMM-4-b) |  | LI-IVT-04-T | LI-IVT-04-T-R05 · 디스크립션 | - (T-IOS 고치지 않음) | - | 맞음 (기계 검사, 2026-11-30) |
| C65 | 2-4·3-5 "표기 방식: 0번 디스크립션 참고" (0의 표기 방식은 취소선) | Common UX COMM-4-b 참고 |  | LI-IVT-04-T | LI-IVT-04-T-R06 · Figma 취소선 | - (T-IOS 고치지 않음) | - | 맞음 (기계 검사, 2026-11-30) |
| C66 | 3-3 "유효기간", "유효기가 만료" | Expiration Date, Expired |  | LI-IVT-04-T | LI-IVT-04-T-R07 · `glossary/terms.csv` Expiration Date, 오타 | - (T-IOS 고치지 않음) | - | 맞음 (기계 검사, 2026-11-30) |
| C67 | "검체 트롤리", "시약", "소모품", "저장 장치", "장비 내 거치 공간(장비가 가져간 소모품 포함)" (Reagent 화면에 소모품) | Inbound Trolley, Reagent, Storage |  | LI-IVT-04-T | LI-IVT-04-T-R09 · `glossary/terms.csv` | - (T-IOS 고치지 않음) | - | 맞음 (기계 검사, 2026-11-30) |
| C68 | 2-5·2-6·3-6 노출 조건이 LI-IVT-01-T 1과 다름 (Partial Running 포함 여부) | LI-IVT-03-T 반영 대기 목록 4와 같이 |  | LI-IVT-04-T #2-5 · #2-6 · #3-6 | LI-IVT-04-T-R10 · POL-INV-003 규칙 2·3 | - (T-IOS 고치지 않음) | O | 맞음 (2026-11-30) |
| C69 | 0 "사용여부가 '사용'인 모듈" | Enabled인 Module |  | LI-IVT-04-T | LI-IVT-04-T-R12 · POL-EQP-009 | - (T-IOS 고치지 않음) | - | 맞음 (기계 검사, 2026-11-30) |
| C70 | 2-4 정책 안내 2) 반환 시 이력 기록 | LI-IVT-03-T 반영 대기 목록 (사용량은 폐기할 때만 기록)와 같음 |  | LI-IVT-04-T #2-4 | LI-IVT-04-T-R13 · POL-INV-002 규칙 6, POL-INV-006 규칙 1 | - (T-IOS 고치지 않음) | O | 맞음 (2026-11-30) |
| C71 | IA 화면 이름 "Waste bin", 화면 "Waste Bin/Bottle" | IA를 Waste Bin/Bottle로 (IA는 5단계에서 반영) |  | LI-IVT-05-T #0 | LI-IVT-05-T-R01 · `ia/ia-screens.csv`, 화면 정보 | - (T-IOS 고치지 않음) | - | 맞음 (2026-11-30) |
| C72 | 0 "상태 값(Waste Status)" | Waste Bin/Bottle Status |  | LI-IVT-05-T | LI-IVT-05-T-R02 · `glossary/terms.csv` | - (T-IOS 고치지 않음) | - | 맞음 (기계 검사, 2026-11-30) |
| C73 | 0 "Moule(index)" | Module (index) |  | LI-IVT-05-T | LI-IVT-05-T-R03 · 오타 | - (T-IOS 고치지 않음) | - | 맞음 (오타, 2026-11-30) |
| C74 | 3-3 "[3-6] 최대 개수 도달/초과 후…" (3-6 없음) | 번호 지움 |  | LI-IVT-05-T | LI-IVT-05-T-R04 · 디스크립션 | - (T-IOS 고치지 않음) | - | 맞음 (기계 검사, 2026-11-30) |
| C75 | 2·3 "Waste Bin이 존재하지 않는 모듈은 제외", "Waste Bin이 1개이상 존재하는 Module" | Waste Bin/Bottle은 Module마다 가진 Waste Bin과 Liquid Waste Bottle을 함께 부르는 이름이므로 "Waste Bin/Bottle이 있는 Module"로 씀. Unit 칸은 Module별 Unit 이름 그대로 |  | LI-IVT-05-T #2 · #3 | LI-IVT-05-T-R05 · POL-INV-005 규칙 7, `glossary/module-units.csv` | - (T-IOS 고치지 않음) | O | 맞음 (2026-11-30) |
| C76 | 3-3 99% 고정 시 Almost Full, Fill Level 70%·100% 기준은 COMM-4-a에만 있음 | 상태값 표 기준(Available 70% 미만, Almost Full 70% 이상, Full 100%)과 99% 제한·센서 규칙을 정책으로 묶음 |  | LI-IVT-05-T #3-3 | LI-IVT-05-T-R06 · `glossary/status-values.csv` | - (T-IOS 고치지 않음) | O | 맞음 (2026-11-30) |
| C77 | "PlateSealing (2)" | Plate Sealing (2) | PlateSealing (1) → Plate Sealing (1) · PlateSealing (2) → Plate Sealing (2) | LI-IVT-05-T | LI-IVT-05-T-R07 · 띄어쓰기 | - (T-IOS 고치지 않음) | - | 맞음 (오타, 2026-11-30) |
| C78 | "폐기물함", "폐기함", "폐기물 함", "모듈" 한국어 혼용 | Waste Bin/Bottle, Module |  | LI-IVT-05-T | LI-IVT-05-T-R08 · `glossary/terms.csv` | - (T-IOS 고치지 않음) | - | 맞음 (기계 검사, 2026-11-30) |
| C79 | 1 "Default : 모든 탭이 미선택 된 상태" (Chip을 말함) | 모든 Chip이 선택되지 않은 상태 |  | LI-IVT-05-T | LI-IVT-05-T-R09 · 디스크립션 | - (T-IOS 고치지 않음) | - | 맞음 (기계 검사, 2026-11-30) |
| C80 | 0 "사용여부가 '사용'인 모듈" | Enabled인 Module |  | LI-IVT-05-T | LI-IVT-05-T-R10 · POL-EQP-009 | - (T-IOS 고치지 않음) | - | 맞음 (기계 검사, 2026-11-30) |
| C81 | 목록 Item Type 값 "Reagents" (디스크립션 데이터는 Consumable, Reagent) | Reagent | Reagents → Reagent | LI-IVT-06-T | LI-IVT-06-T-R01 · 디스크립션 1 | - (T-IOS 고치지 않음) | O | 맞음 (기계 검사, 2026-11-30) |
| C82 | Consumable Storage(1)의 Unit이 "Plate Sealing"인 줄, Plate Sealing(1)의 Unit이 "Trolley"인 줄 | 실제 Module-Unit 조합으로 | Plate Sealing → Cold Storage · PCR Setup → PCR Plate Storage | LI-IVT-06-T #2 | LI-IVT-06-T-R03 · `glossary/module-units.csv` | - (T-IOS 고치지 않음) | O | 맞음 (2026-11-30) |
| C83 | 2 "오늘 기준 7일간의 내용만 목록에 노출" / 1 기간 검색 최대 1년 | 기본 조회 기간이 7일이라는 뜻으로 고침 |  | LI-IVT-06-T #2 | LI-IVT-06-T-R04 · 디스크립션 | - (T-IOS 고치지 않음) | - | 맞음 (2026-11-30) |
| C84 | 3 ".CVS" | .CSV |  | LI-IVT-06-T | LI-IVT-06-T-R05 · 오타 | - (T-IOS 고치지 않음) | - | 맞음 (오타, 2026-11-30) |
| C85 | 0 "'Usage Tab'", "사용되느" | Usage History Tab, 사용되는 |  | LI-IVT-06-T | LI-IVT-06-T-R06 · 오타, IA | - (T-IOS 고치지 않음) | - | 맞음 (오타, 2026-11-30) |
| C86 | "Plate Sealing(1)", "Consumable Storage(1)" | Plate Sealing (1), Consumable Storage (1) | Plate Sealing(1) → Plate Sealing (1) · PCR Setup(1) → PCR Setup (1) | LI-IVT-06-T | LI-IVT-06-T-R07 · 이름 (번호) 띄어쓰기 | - (T-IOS 고치지 않음) | - | 맞음 (오타, 2026-11-30) |
| C87 | 0 "사용여부가 '사용'인 모듈", "소모품", "시약" | Enabled인 Module, Consumable, Reagent |  | LI-IVT-06-T | LI-IVT-06-T-R08 · POL-EQP-009, `glossary/terms.csv` | - (T-IOS 고치지 않음) | - | 맞음 (기계 검사, 2026-11-30) |
| C88 | 0 이력 기준 "장비가 사용 후 폐기하는 시점" / LI-IVT-03-T 2-4 정책 안내는 "저장 장치로 반환 시"에도 사용 수량을 이력에 기록 | 디스크립션에 넣음: Usage History는 폐기할 때만 기록함 (사용 완료, 최대 사용 횟수 초과, Expiration Date 경과). 반환할 때는 기록하지 않음 |  | LI-IVT-06-T #0 | LI-IVT-06-T-R09 · POL-INV-006 규칙 1 | - (T-IOS 고치지 않음) | - | 맞음 (2026-11-30) |
| C89 | [Export] 파일 형식 | 디스크립션에 넣음: 내보내는 파일 형식은 .csv (Run Report만 제외) |  | LI-IVT-06-T #3 | LI-IVT-06-T-R10 · POL-COM-006 | - (T-IOS 고치지 않음) | O | 맞음 (2026-11-30) |
| C90 | 1-7 Tooltip 문구 4줄 | 앞 2줄을 빨간 취소선으로 지우고 뒤 2줄만 둠 | Shows required items by replenishment priority, visible only when system is running or Inbound Trolley is docked → 없음 · Shows required items by replenishment priority → 없음 | LI-IVT-01-T #1-7 | Q2의 답 (반영 대기 LI-IVT-01-T-R06) | - (T-IOS 고치지 않음) | O | 맞음 (2026-11-30) |
| C91 | Reagents type Chip `# Sample Preparation` (다른 Chip은 `#` 뒤 붙임) | `#` 뒤를 붙여 통일 | # Sample Preparation → #Sample Preparation | LI-IVT-04-T #1 | Q7의 답 (반영 대기 LI-IVT-04-T-R08) | - (T-IOS 고치지 않음) | O | 맞음 (2026-11-30) |
| C92 | 품목 이름 `Anyplex™II STI-12 Detection` | 공통 품목 표기대로 띄어씀 | Anyplex™II STI-12 Detection → Anyplex™ II STI-12 Detection | LI-IVT-02-T #1 | 요청자 확인 12의 답 (LID-COM-TRM-101) | - (T-IOS 고치지 않음) | - | 맞음 (2026-11-30) |
| C93 | 타이틀 `Inventory status`, 3-3 `Fill level`, 3-5 툴팁 끝 마침표 없음, 안내 문구 `Shown only if system running or Inbound Trolley docked` · `No actions required` 마침표 없음 | 공통 글자 규칙(대소문자 · 마침표) 적용 | Inventory status → Inventory Status · Fill level → Fill Level · Shows waste bin/bottle requiring emptying, prioritized by Full and Almost Full status → Shows waste bin/bottle requiring emptying, prioritized by Full and Almost Full status. · Shown only if system running or Inbound Trolley docked → Shown only if system running or Inbound Trolley docked. · No actions required → No actions required. | LI-IVT-01-T #1 · #1-7 · #3 · #3-3 · #3-5 · Case 2 · Case 3 | Common UX 4장 공통 글자 규칙 · 요청자 확인 11 Q1의 답 | O (TI-IVT-01-T도 같이 고침, Workbench R017) | O | 맞음 (2026-12-01) |
| C94 | 툴팁 끝 마침표 없음, 케이스 안내 문구 마침표 없음 | 공통 글자 규칙(대소문자 · 마침표) 적용 | Displays total inventory aggregated across all modules. Select a module to view its individual stock details → Displays total inventory aggregated across all modules. Select a module to view its individual stock details. · No docked trolleys → No docked trolleys. · No registered modules available → No registered modules available. | LI-IVT-02-T #2 · Case 1 · Case 2 | Common UX 4장 공통 글자 규칙 · 요청자 확인 11 Q1의 답 | O (TI-IVT-02-T도 같이 고침, Workbench R017) | O | 맞음 (2026-12-01) |
| C95 | 버튼 `Item details`, Status 툴팁 끝 마침표 없음 | 공통 글자 규칙(대소문자 · 마침표) 적용 | Item details → Item Details · Status is determined by run availability: Sufficient(enough stock), Low(partial shortage), Insufficient(no stock) → Status is determined by run availability: Sufficient(enough stock), Low(partial shortage), Insufficient(no stock). | LI-IVT-03-T #3-7 · #5 | Common UX 4장 공통 글자 규칙 · 요청자 확인 11 Q1의 답 | O (TI-IVT-03-T도 같이 고침, Workbench R017) | O | 맞음 (2026-12-01) |
| C96 | Popup 타이틀 `Item details`, 표 항목명 `Location in storage` | 공통 글자 규칙(대소문자 · 마침표) 적용 | Item details → Item Details · Location in storage → Location In Storage | LI-IVT-03-T-P #1 · #2-1 | Common UX 4장 공통 글자 규칙 · 요청자 확인 11 Q1의 답 | O (TI-IVT-03-T-P도 같이 고침, Workbench R017) | O | 맞음 (2026-12-01) |
| C97 | 타이틀 `Reagents type`, 버튼 `Item details`, Status 툴팁 끝 마침표 없음 | 공통 글자 규칙(대소문자 · 마침표) 적용 | Reagents type → Reagents Type · Item details → Item Details · Status is determined by run availability: Sufficient(enough stock), Low(partial shortage), Insufficient(no stock) → Status is determined by run availability: Sufficient(enough stock), Low(partial shortage), Insufficient(no stock). | LI-IVT-04-T #1 · #2-7 · #3-7 · #5 | Common UX 4장 공통 글자 규칙 · 요청자 확인 11 Q1의 답 | O (TI-IVT-04-T도 같이 고침, Workbench R017) | O | 맞음 (2026-12-01) |
| C98 | Popup 타이틀 `Item details`, 표 항목명 `Location in storage` | 공통 글자 규칙(대소문자 · 마침표) 적용 | Item details → Item Details · Location in storage → Location In Storage | LI-IVT-04-T-P #1 · #2-1 | Common UX 4장 공통 글자 규칙 · 요청자 확인 11 Q1의 답 | O (TI-IVT-04-T-P도 같이 고침, Workbench R017) | O | 맞음 (2026-12-01) |
| C99 | 1-7 툴팁 문장 안 `the Run` | 공통 글자 규칙(문장 안 일반 명사 소문자) 적용 | Shows the quantity of consumables required for the Run. → Shows the quantity of consumables required for the run. | LI-IVT-01-T #1-7 | Common UX 4장 공통 글자 규칙 · 요청자 확인 12 Q3의 답 | O (TI-IVT-01-T도 같이 고침, Workbench R017) | O | 맞음 (2026-12-01) |
| C100 | Status 툴팁 한 줄 `Status is determined by run availability: Sufficient(enough stock), Low(partial shortage), Insufficient(no stock).` | Run 화면(LI-RUN-02)과 같게 첫 문장 끝 마침표, 상태 설명을 줄마다 나누고 괄호 앞 띄움 · 끝 마침표 | Status is determined by run availability → Status is determined by run availability. · Sufficient(enough stock) → Sufficient (enough stock). · Low(partial shortage) → Low (partial shortage). · Insufficient(no stock). → Insufficient (no stock). | LI-IVT-03-T #5 · LI-IVT-04-T #5 | 요청자 확인 14 Q14의 답 (반영 대기 LI-IVT-03-T-R04 · LI-IVT-04-T-R05) | - (T-IOS 고치지 않음, 반영 대기가 L-IOS에만 있음) | O | 맞음 (2026-12-10) |

## 검토 질의
<!-- 4단계 절차 2번. 틀은 flow/4-revise-verify.md "검토 질의 틀" -->

## 언어셋
<!-- 4단계 절차 4번. 틀은 flow/4-revise-verify.md "언어셋 틀" -->

| 변경 상태 | CID · 출처 | Language ID | English (변경은 변경 전 → 변경 후) | 번역 대상 (O / - 이유) | 언어셋 DB 대조 |
| --- | --- | --- | --- | --- | --- |
| 변경 | TI-IVT-01-T · LI-IVT-01-T 화면 1 타이틀 (C93) | LID-IVT-156 | Inventory status → Inventory Status (표기 규칙) | O | 있음 (LID-DAS-027) |
| 변경 | TI-IVT-01-T · LI-IVT-01-T 화면 3-5 툴팁 (C93) | LID-IVT-011 | Shows waste bin/bottle requiring emptying, prioritized by Full and Almost Full status → Shows waste bin/bottle requiring emptying, prioritized by Full and Almost Full status. (표기 규칙) | O | 없음 (표기 규칙 - 그 줄을 고침) |
| 변경 | TI-IVT-01-T · LI-IVT-01-T 화면 1-7 툴팁 (C99) | LID-IVT-042 | Shows the quantity of consumables required for the Run. → Shows the quantity of consumables required for the run. (표기 규칙) | O | 없음 (표기 규칙 - 그 줄을 고침) |
| 변경 | TI-IVT-02-T · LI-IVT-02-T 화면 2 툴팁 (C94) | LID-IVT-013 | Displays total inventory aggregated across all modules. Select a module to view its individual stock details → Displays total inventory aggregated across all modules. Select a module to view its individual stock details. (표기 규칙) | O | 없음 (표기 규칙 - 그 줄을 고침) |
| 변경 | TI-IVT-02-T · LI-IVT-02-T Case 1 안내 문구 (C94) | LID-IVT-014 | No docked trolleys → No docked trolleys. (표기 규칙) | O | 없음 (표기 규칙 - 그 줄을 고침) |
| 변경 | TI-IVT-02-T · LI-IVT-02-T Case 2 안내 문구 (C94) | LID-IVT-015 | No registered modules available → No registered modules available. (표기 규칙) | O | 없음 (표기 규칙 - 그 줄을 고침) |
| 변경 | TI-IVT-03-T-P · LI-IVT-03-T-P · TI-IVT-04-T-P · LI-IVT-04-T-P 화면 2-1 컬럼 (C96 · C98) | LID-IVT-047 | Location in storage → Location In Storage (표기 규칙) | O | 없음 (표기 규칙 - 그 줄을 고침) |
| 변경 | TI-IVT-04-T · LI-IVT-04-T 화면 1 타이틀 (C97) | LID-RUN-049 | Reagents type → Reagents Type (표기 규칙) | O | 없음 (표기 규칙 - 그 줄을 고침) |
| 변경 | TI-IVT-03-T · TI-IVT-04-T 디스크립션 5 툴팁 끝 (C95 · C97) | LID-IVT-159 | Insufficient(no stock) → Insufficient(no stock). (표기 규칙) | O | 없음 (표기 규칙 - 그 줄을 고침) |
| 변경 | LI-IVT-03-T · LI-IVT-04-T 디스크립션 5 툴팁 (C100) | LID-IVT-157 | Sufficient(enough stock) → Sufficient (enough stock). | O | 있음 (LID-RUN-054) |
| 변경 | LI-IVT-03-T · LI-IVT-04-T 디스크립션 5 툴팁 (C100) | LID-IVT-158 | Low(partial shortage) → Low (partial shortage). | O | 있음 (LID-RUN-055) |
| 변경 | LI-IVT-03-T · LI-IVT-04-T 디스크립션 5 툴팁 (C100) | LID-IVT-159 | Insufficient(no stock). → Insufficient (no stock). | O | 있음 (LID-RUN-056) |
| 변경 | LI-IVT-06-T 화면 1 Item Type 기본값 (C22) | LID-IVT-035 | All Item Types → All | O | 있음 (LID-EVT-003) |
| 신규 | LI-IVT-03-T 화면 3-7 · LI-IVT-03-T-P 화면 1 · LI-IVT-04-T 화면 2-7 · 3-7 · LI-IVT-04-T-P 화면 1 (C95 ~ C98, Item details → Item Details, 기존 글자는 언어셋 DB에 없음) | LID-IVT-137 | Item Details | O | 있음 (LID-IVT-137, 플랫폼 T → T/L) |
| 신규 | LI-IVT-04-T 화면 1 Chip (C91, 기존 글자 # Sample Preparation은 언어셋 DB에 없음) | LID-IVT-144 | #Sample Preparation | O | 있음 (LID-IVT-144, 플랫폼 T → T/L) |
| 제거 | LI-IVT-01-T 화면 1-7 (C90, DB 비고: 툴팁) | LID-IVT-006 | Shows required items by replenishment priority. | - (제거) | 있음 |
| 제거 | LI-IVT-01-T 화면 1-6 · 3 페이지 이동 (C10 Indicator Pagination으로 바꿈) | LID-IVT-043 · LID-RUN-027 | No.{N} · Previous | - (제거) | 있음 |
| DB 맞춤 (제거) | LI-IVT-03-T-P · LI-IVT-04-T-P (지금 표에 없음) | LID-EVT-044 | {N} of {M} Items | - (제거) | 있음 |
| DB 맞춤 (제거) | LI-IVT-03-T · LI-IVT-04-T (지금 표에 없음) | LID-SPT-015 | More | - (제거) | 있음 |
| DB 맞춤 (제거) | LI-IVT-04-T (지금 표에 없음) | LID-RUN-062 | Reagent | - (제거) | 있음 |
| DB 맞춤 (제거) | LI-IVT-05-T (지금 표에 없음) | LID-EVT-012 | Module | - (제거) | 있음 |
| DB 맞춤 (CID 추가) | LI-IVT-01-T | LID-IVT-052 · LID-IVT-054 · LID-IVT-055 · LID-IVT-056 · LID-IVT-057 · LID-IVT-058 · LID-IVT-059 · LID-IVT-060 · LID-IVT-061 · LID-IVT-062 · LID-IVT-063 · LID-MAS-013 · LID-EVT-051 · LID-SPT-026 · LID-EVT-049 · LID-EVT-052 · LID-SPT-032 · LID-EVT-053 · LID-EVT-050 · LID-IVT-064 · LID-IVT-065 · LID-EVT-064 · LID-EVT-056 · LID-EVT-063 · LID-IVT-066 · LID-IVT-067 · LID-IVT-122 · LID-IVT-068 · LID-IVT-069 · LID-IVT-123 · LID-IVT-124 · LID-IVT-125 · LID-IVT-126 · LID-IVT-127 · LID-IVT-128 | 35개 (플랫폼이 T인 줄은 T/L로) | DB 그대로 | 있음 |
| DB 맞춤 (CID 추가) | LI-IVT-02-T | LID-IVT-001 · LID-EVT-048 · LID-EVT-049 · LID-EVT-051 · LID-EVT-052 · LID-SPT-026 · LID-SPT-032 · LID-SPT-020 · LID-IVT-058 · LID-IVT-056 · LID-IVT-070 · LID-IVT-071 · LID-IVT-072 · LID-IVT-073 · LID-IVT-074 · LID-IVT-075 · LID-IVT-076 · LID-IVT-077 · LID-IVT-078 · LID-IVT-079 · LID-IVT-080 · LID-IVT-057 · LID-IVT-081 · LID-IVT-082 · LID-IVT-083 · LID-MAS-014 · LID-IVT-084 · LID-IVT-085 · LID-IVT-055 · LID-IVT-054 · LID-IVT-086 · LID-IVT-087 · LID-IVT-088 · LID-MAS-013 · LID-IVT-059 · LID-IVT-063 · LID-IVT-060 · LID-IVT-061 · LID-IVT-062 · LID-IVT-129 · LID-SPT-031 · LID-IVT-089 · LID-IVT-090 · LID-IVT-091 · LID-IVT-092 · LID-IVT-093 · LID-IVT-094 · LID-IVT-095 · LID-IVT-096 · LID-IVT-097 · LID-IVT-098 · LID-IVT-099 · LID-IVT-130 · LID-IVT-124 · LID-IVT-126 · LID-IVT-123 · LID-IVT-131 · LID-IVT-132 · LID-IVT-133 · LID-IVT-125 · LID-IVT-134 · LID-IVT-128 · LID-IVT-135 · LID-IVT-136 | 64개 (플랫폼이 T인 줄은 T/L로) | DB 그대로 | 있음 |
| DB 맞춤 (CID 추가) | LI-IVT-03-T-P | LID-IVT-058 · LID-EVT-049 · LID-EVT-056 · LID-IVT-126 · LID-IVT-124 | 5개 (플랫폼이 T인 줄은 T/L로) | DB 그대로 | 있음 |
| DB 맞춤 (CID 추가) | LI-IVT-03-T | LID-IVT-001 · LID-SPT-020 · LID-SPT-031 · LID-IVT-058 · LID-IVT-056 · LID-IVT-070 · LID-IVT-071 · LID-IVT-089 · LID-IVT-090 · LID-IVT-072 · LID-EVT-049 · LID-SPT-026 · LID-EVT-056 · LID-IVT-100 · LID-EVT-064 · LID-IVT-130 · LID-IVT-126 · LID-IVT-124 · LID-IVT-136 · LID-IVT-138 · LID-IVT-139 · LID-IVT-140 · LID-IVT-141 | 23개 (플랫폼이 T인 줄은 T/L로) | DB 그대로 | 있음 |
| DB 맞춤 (CID 추가) | LI-IVT-04-T-P | LID-IVT-075 · LID-EVT-049 · LID-EVT-056 · LID-IVT-142 · LID-IVT-132 · LID-IVT-143 | 6개 (플랫폼이 T인 줄은 T/L로) | DB 그대로 | 있음 |
| DB 맞춤 (CID 추가) | LI-IVT-04-T | LID-IVT-001 · LID-IVT-145 · LID-IVT-146 · LID-IVT-101 · LID-IVT-102 · LID-IVT-093 · LID-IVT-096 · LID-IVT-103 · LID-IVT-092 · LID-SPT-024 · LID-SPT-025 · LID-SPT-033 · LID-IVT-080 · LID-IVT-057 · LID-IVT-081 · LID-IVT-082 · LID-IVT-083 · LID-IVT-084 · LID-IVT-085 · LID-IVT-055 · LID-IVT-073 · LID-IVT-054 · LID-IVT-086 · LID-IVT-087 · LID-IVT-088 · LID-IVT-059 · LID-IVT-063 · LID-IVT-060 · LID-IVT-061 · LID-IVT-062 · LID-IVT-079 · LID-MAS-013 · LID-MAS-014 · LID-IVT-129 · LID-IVT-104 · LID-IVT-105 · LID-IVT-106 · LID-IVT-107 · LID-IVT-108 · LID-IVT-075 · LID-IVT-109 · LID-IVT-110 · LID-IVT-077 · LID-IVT-111 · LID-IVT-112 · LID-IVT-113 · LID-IVT-074 · LID-IVT-114 · LID-IVT-115 · LID-EVT-049 · LID-EVT-056 · LID-IVT-125 · LID-IVT-134 · LID-IVT-123 · LID-IVT-131 · LID-IVT-128 · LID-IVT-127 · LID-IVT-132 · LID-IVT-133 · LID-IVT-135 · LID-IVT-139 · LID-IVT-141 | 62개 (플랫폼이 T인 줄은 T/L로) | DB 그대로 | 있음 |
| DB 맞춤 (CID 추가) | LI-IVT-05-T | LID-IVT-001 · LID-EVT-050 · LID-EVT-051 · LID-EVT-052 · LID-SPT-026 · LID-SPT-032 · LID-EVT-053 · LID-IVT-147 · LID-IVT-116 · LID-IVT-148 · LID-IVT-117 · LID-IVT-149 | 12개 (플랫폼이 T인 줄은 T/L로) | DB 그대로 | 있음 |
| DB 맞춤 (CID 추가) | LI-IVT-06-T | LID-IVT-001 · LID-IVT-150 · LID-IVT-151 · LID-IVT-152 · LID-IVT-153 · LID-RUN-011 · LID-IVT-154 · LID-IVT-155 · LID-IVT-118 · LID-IVT-107 · LID-IVT-105 · LID-IVT-119 · LID-IVT-112 · LID-IVT-108 · LID-IVT-083 · LID-IVT-058 · LID-IVT-071 · LID-SPT-031 · LID-IVT-070 · LID-SPT-032 · LID-EVT-049 · LID-SPT-026 · LID-IVT-120 · LID-EVT-056 · LID-IVT-121 | 25개 (플랫폼이 T인 줄은 T/L로) | DB 그대로 | 있음 |

**새로 넣을 줄**: 없음 (대조가 `없음`인 줄은 모두 `(표기 규칙)` 줄이라 그 줄을 고침)

- 화면 MD Language ID: 모든 줄이 이미 채워져 있음(3단계). `변경 — 있음 (ID)` 줄(LID-IVT-156 → LID-DAS-027, LID-IVT-157 ~ 159 → LID-RUN-054 ~ 056, LID-IVT-035 → LID-EVT-003)은 5단계에서 찾은 ID로 바꿈
- 같은 글자로 본 것 (요청자 확인 없이, 짝 T-IOS 작업 `20261127-최고관리자-inventory` 요청자 확인 10 · 11의 답과 같은 쌍): 화면 `Fill Level` = LID-RUN-060 `Fill Level(%)`, 화면 툴팁 앞부분 `Status is determined by run availability` (T-IOS) = LID-RUN-053 `Status is determined by run availability.`
- 공통 파일에만 있는 글자 · 규칙과 다른 화면 글자: 없음 (2026-12-10 대조)
- 번역 대상 `-`: 제거 줄만. 바뀐 글자는 모두 번역 대상

## 요청자 확인
<!-- 요청자에게 물은 것을 모두 한 줄씩 적음. 줄은 지우지 않음 (reference-rules/work-log.md "틀") -->

| # | 생긴 날 | 단계 · 절차 (질문 번호 또는 `예외`) | 물은 것 | 관련된 곳 (CID · 디스크립션 번호 · Language ID) | 답을 받을 때까지 둔 모습 (예외 질문만) | 답 (날짜) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 2026-11-30 | 시작 전 (Workbench) | `Inventory_tobe(진행중)` 페이지가 보기 전용인데 어떻게 할지 | 요청 R013 | 그리지 않고 보류 | 작업 페이지를 바꿨음, 이어서 진행 (2026-11-30) |
| 2 | 2026-11-30 | 1단계 · 절차 5번 질문 6 | 이번 작업 화면의 반영 대기 항목을 묶음 1 ~ 3마다 반영 / 이번엔 안 함 가운데 고름 | LI-IVT-01-T ~ LI-IVT-06-T 반영 대기 34건 | | 세 묶음 모두 반영 (2026-11-30) |
| 3 | 2026-11-30 | 1단계 · 절차 5번 질문 6 (묶음 4, 값을 함께 물음) | LI-IVT-01-T-R08: IA `LI-IVT-01-T` 줄(200줄)의 "짝 화면 동일"(비어 있음)을 Y로 채울지 / 바꾸지 않음 / 이번엔 안 함 | LI-IVT-01-T-R08, `ia/ia-screens.csv` 43 · 200줄 | | 「정확히 뭘 말하는거지?」 (2026-11-30) → 풀어서 다시 물음 (6번 줄) |
| 4 | 2026-11-30 | 1단계 · 절차 5번 질문 6 (묶음 4, 값을 함께 물음) | LI-IVT-02-T-R04: IA `LI-IVT-02-T` 줄(201줄)이 이미 Y라 반영된 것으로 닫을지 / 이번엔 안 함 | LI-IVT-02-T-R04, `ia/ia-screens.csv` 201줄 | | 반영된 것으로 닫음 (2026-11-30) |
| 5 | 2026-11-30 | 1단계 · 절차 5번 질문 7 | 위 요건 목록과 흐름대로 진행할지 (2단계로 넘어갈지 함께) | 요건 1 | | 이대로 진행 (2026-11-30) |
| 6 | 2026-11-30 | 1단계 · 절차 5번 질문 6 (묶음 4, 3번 줄 다시 물음) | LI-IVT-01-T-R08: IA 화면 목록 표의 Inventory Summary L-IOS 줄(LI-IVT-01-T)에도 T-IOS 줄처럼 「짝 화면 동일 = Y」를 채울지 (IA 한 칸만 바뀌고 화면 변경 없음) / 바꾸지 않음 / 이번엔 안 함 | LI-IVT-01-T-R08, `ia/ia-screens.csv` 43 · 200줄 | | Y로 채움 (2026-11-30) |
| 7 | 2026-11-30 | 2단계 · 절차 6번 질문 4 | Sample Pre-treatment 폐기함 Unit(제조사별)을 케이스 화면으로 나눠 그릴지: 나누지 않음(기본 화면 하나 + 디스크립션 「설치된 제조사의 Unit만 노출」, 추천) / 케이스로 나눔 | LI-IVT-05-T #3-2 · LI-IVT-01-T #3 | | 나누지 않음 (2026-11-30) |
| 8 | 2026-11-30 | 2단계 · 절차 6번 (단계 전환) | 3단계로 넘어갈지 | 요건 1 | | 넘어감 (2026-11-30) |
| 9 | 2026-11-30 | 4단계 · 절차 2번 (고객 UX 검토 기다림) | 고객 UX 검토 질의나 Q1 답 | 요건 1 | | 질의 없음 - UX 확정으로 (2026-11-30). Q1이 미해결(DS-0014 논의 중)이라 절차 3번 순서 1대로 UX 확정을 기입하지 않고 Q1 답을 다시 물음 |
| 10 | 2026-11-30 | 4단계 · 절차 3번 순서 1 (미해결 Q1) | Q1 답: 지금 그린 대로 / 제안 1대로 / 고객 답 기다림 | LI-IVT-04-T #2 · #2-3, DS-0014 | | 고객 답 기다림 (2026-11-30) |
| 11 | 2026-12-01 | 작업규칙 수정본 점검 (Workbench R017) | Q1 공통 글자 규칙과 다른 화면 글자 9종을 규칙대로 고칠지 / Q2 Item details Popup의 하나뿐인 [Close] Style(Filled 유지 / Outlined) | TI · LI-IVT-01-T · 02-T Case · 03-T · 03-T-P · 04-T · 04-T-P | 그대로 둠 | Q1 규칙대로 고침 → C93 ~ C98 / Q2 「어떤거!!」(어느 버튼인지 물음) → 풀어서 다시 물음 (12번 줄) (2026-12-01) |
| 12 | 2026-12-01 | 작업규칙 수정본 점검 (Workbench R017) | Q2 Item details Popup 아래 하나뿐인 [Close] 버튼 Style: Filled 유지 / Outlined (11번 줄 다시 물음) / Q3 01-T 1-7 툴팁 `required for the Run.` → `required for the run.` (UX가이드 4장 문장 안 예외)으로 고칠지 | TI · LI-IVT-03-T-P · 04-T-P #5 [Close] / TI · LI-IVT-01-T #1-7 | 그대로 둠 | Q2 Filled 유지(바꾸지 않음) / Q3 규칙대로 고침 → C99 (2026-12-01) |
| 13 | 2026-12-10 | 4단계 · 절차 3번 순서 1 (미해결 Q1, Workbench R017) | 4단계가 Q1(DS-0014 고객 답 기다림) 하나로 멈춰 있음 - 어떻게 할지 | LI-IVT-04-T #2 · #2-3, DS-0014 | | Q1은 DS-0014 보류로 두고 지금 정책대로 UX 확정, 5단계까지 (2026-12-10) |
| 14 | 2026-12-10 | 4단계 · 절차 3번 (시작 뒤 새 반영 대기, `reference-rules/work-log.md` "쓰는 법") | Q14 Consumables · Reagents Status 툴팁을 Run 화면과 같은 표기(줄마다 마침표, 괄호 앞 띄움)로 고칠지: 이번에 고침 (추천) / 지금 그대로 | LI-IVT-03-T · LI-IVT-04-T #5, 반영 대기 LI-IVT-03-T-R04 · LI-IVT-04-T-R05, LID-RUN-054 ~ 056 | 그대로 둠 | 이번에 고침 → C100 (2026-12-10) |
| 15 | 2026-12-10 | 4단계 · 절차 3번 순서 2 | Q15 기계 검사를 한 번 더 할지 (11-30 검사 뒤 C93 ~ C99 글자만 고침): 하지 않음 / 검사함 | C93 ~ C99 | | 검사함 (2026-12-10) |
| 16 | 2026-12-10 | 4단계 · 절차 3번 순서 3 | Q16 요건 1 UI 작업 줄: 대상 (추천, 화면 표기 글자 바뀜) / 대상 아님. Ver은 케이스 3이라 묻지 않음 | 요건 1 | | 대상 아님 (2026-12-10) |

## 이 작업의 논의 대상
<!-- 2 · 3 · 4단계가 논의 대상을 만들거나 결정 줄을 더할 때마다 한 줄. 5단계는 `결정`인 줄을 반영함 (reference-rules/work-log.md "쓰는 법") -->

| 논의 대상 | 상태 (논의 중 / 결정) | 내용 한 줄 | 5단계 반영 |
| --- | --- | --- | --- |

## 이 작업이 남긴 것

- 다른 화면의 반영 대기 항목:
- 고친 카탈로그 줄:
