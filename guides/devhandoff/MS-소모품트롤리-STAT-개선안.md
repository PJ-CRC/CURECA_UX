# MS 소모품 Trolley · STAT 개선안 · 중요 포인트 (팀 공유용)

> 담당 · 최종 확인: 서보경. 팀원은 이 문서의 결정을 기준으로 작업하고, 새로 판단할 것이 생기면 임의로 정하지 말고 9장 「남은 것」에 적은 뒤 서보경에게 확인한다. 맨 아래 「팀원 Claude에 붙여 넣을 프롬프트」를 쓰면 같은 기조로 작업할 수 있다.

- 기준: 고객 「소모품 Trolley 운영 정책」(DS-0068)과 2026-12-16 논의 결정
- 상태: 정책서 · 화면 정의서 반영 전. 목요일(12-17) 고객 논의 뒤 반영
- 이 문서에서 「Run 중인 검체 Trolley」 = 그 검체 Trolley로 [Run Start]한 뒤부터 그 검체가 모두 끝날 때까지 (STAT Storage는 STAT Run Start 뒤부터 회수 전까지). 도킹만 하고 Start하지 않았으면 Run 전.

---

## 0. 한눈에

1. 장비가 DWP 배치 계획을 주고, L-IOS가 소모품 Trolley 대수 · 순서 · 수량을 안내함.
2. ★ 계획은 **고르는 순간** 계산하고 저장함. 검체가 바뀔 때만 다시 계산함.
3. STAT은 STAT용 소모품 Trolley를 따로 구성하고, **지금 Trolley에 배정된 DWP가 끝나면** 먼저 처리함. STAT Run Start 뒤에는 회수 전까지 STAT Storage를 열 수 없음.
4. 구성이 있는 검체 Trolley · STAT Storage에서 검체를 **넣거나 빼면** 구성을 지우지 않고 **다시 계산**함(모자라게 된 Ready는 Loading). **Ready가 아닌 소모품 Trolley는 진행 불가.**
5. Tube 단위는 연결된 것을 옮기거나 더할 수 없고, Socket · Tray 단위로 옮기면 이전 검체 Trolley까지 다시 계산함(4-2).
6. 다시 계산 · 옮기기는 모두 **[Done] 때 반영**함 (지금 기조 유지).
7. **Run 중인 검체 Trolley**의 Ready 소모품 Trolley에서는 품목을 빼 갈 수 없음. Run 전이면 교환할 수 있고 빼 간 쪽은 Loading으로 돌아감.
8. Run 중인 검체 Trolley에 엮인 소모품 Trolley의 품목은 **상태와 관계없이 다른 곳으로 옮길 수 없음**. Returned Trolley에 남은 품목은 그 검체 Trolley의 Run이 끝나면 **묻지 않고 그대로** 다시 씀.

---

## 1. 기본 구조 (고객 정책)

- 검체 Trolley 정보를 장비 제어 시스템으로 보내면, 장비가 **DWP 배치 계획**(DWP 개수 · 진행 순서 · DWP별 소모품 · 시약 종류/수량)을 돌려줌.
- L-IOS는 Rack 개수로 **소모품 Trolley 대수 · 투입 순서 · Trolley별 수량**을 안내함.
- 소모품 Trolley = **배정된 DWP 묶음**. 투입되면 L-IOS가 그 Trolley의 배정 DWP · 장착 소모품을 장비로 보냄.
- 배정된 DWP가 모두 끝나면 **PK/IC 빼고 모두 그 Trolley의 1F로 반환** → 반환 완료 알림 → L-IOS 교체 알림 → 다음 Trolley.
  - 반환 위치가 1F인 이유: 돌아온 품목은 원래 자리 위치값이 없음 (사용자).
  - PK/IC는 **Run이 끝나야** 돌아옴 (이번 고도화에서 바꿀 정책, 사용자). PK/IC는 전처리가 모두 끝나고 마지막에 분주하므로, **그 검체 Trolley의 마지막 소모품 Trolley로 반환**되고 마지막 Trolley의 교체 시점은 전처리가 모두 끝날 때가 됨 (사용자 2026-12-16).
- 남은 품목은 그대로 다시 씀: 사용 정보(잔여량 · 사용 횟수)는 L-IOS가 관리하고, 재장착되면 장비로 보냄 (고객 운영 정책서 3.8-2, DS-0067). Tub는 여분 Cap 보충 흐름 그대로(POL-LOD-004).

## 2. ★ 계획 계산 시점

- 대상
  - 검체 Trolley: 검체 Tray를 Trolley에 넣는 메뉴(Load Tray into Trolley)에서 [Done]한 것
  - STAT Storage: 검체가 들어 있는 것
- **소모품 Trolley 구성 메뉴(Select 팝업)에서 고르는 순간** 계산해 알려 줌. 미리 받아 두지 않음.
  - 이유: 미리 받아 두면 검체가 바뀔 때마다 갱신해야 함. 고를 때 계산하면 늘 그 순간의 검체가 기준이라 따로 맞출 게 없음.
- **처음 계산한 결과를 저장**하고, 다시 골라도(Run 중 포함) 저장된 결과를 보여 줌. 검체가 바뀌었을 때만 다시 계산함.
  - 이유: Select 목록에는 Run 중인 검체 Trolley도 나옴(POL-MAT-007 규칙 1). Run 중에 새로 계산하면 끝난 DWP가 빠져 Trolley 번호 · 수량이 달라짐.
- PK/IC · PCR · 소모품 세 흐름은 같은 결과를 씀.

## 3. STAT · 이어서 Run(Continuous Run)

### 3-1. 구성 · 잠금

- STAT용 소모품 Trolley를 따로 구성함 (STAT용 PK/IC도 여기에).
- STAT Storage에 검체를 넣고 소모품을 1개라도 구성한 뒤 검체를 더 넣으면 → 다시 계산 Confirm (4장).
- STAT Run Start 뒤에는 그 검체가 회수될 때까지 STAT Storage에 검체를 넣을 수 없음 (고객). Load Materials에서 STAT Storage QR을 스캔하면 막음 Alert (4장 D).

### 3-2. 처리 순서

- 장비는 **DWP 배치 순서**대로 움직임. STAT Run Start 순간 배치 순서에서 STAT DWP가 지금 Trolley의 DWP 바로 뒤로 들어가고, 뒤 Trolley의 DWP는 밀림.
- 그래서 차례가 된 STAT Trolley가 들어올 때까지 장비는 멈춰 기다림(뒤 Trolley로 건너뛰지 않음). STAT Trolley가 아직 구성되지 않았어도 마찬가지이고, 장비는 Error 상태로 기다림 (사용자: 당연함).

| STAT Run Start 때 상황 | 순서 |
|---|---|
| Ready (검체 Trolley와 함께 넣고 Start) | **STAT** → 1 → 2 … |
| 소모품 Trolley 진행 중 (예: 2번) | 2번에 배정된 DWP 모두 끝 → **STAT** → 3 … |
| 교체 대기 (2번 끝, 3번 아직 안 들어감) | 먼저 꽂은 Trolley로 정해짐. **STAT용 Trolley를 꽂고 STAT [Run]** → **STAT** → 3 … (Prep이 쉬고 있으므로 STAT 먼저가 원칙, 사용자). 3번을 꽂으면 3번이 지금 Trolley → 3 → STAT. Run 조건상 도킹된 Trolley가 있어야 STAT [Run]을 누를 수 있음(9-1) |

- 한 줄 원칙: **Prep이 DWP를 처리 중이면 그 Trolley가 끝난 뒤, 쉬고 있으면 바로 STAT.**

### 3-3. 새 검체 Trolley로 이어서 Run할 때 (Continuous Run ②)

- 첫 검체 Trolley(A)의 검체가 전처리 장비로 모두 넘어가면 새 검체 Trolley(B)를 넣고 Run Start할 수 있음(POL-LOD-001 규칙 6).
- B에 짝지어진 소모품 Trolley는 **A의 마지막 소모품 Trolley가 다 끝난 뒤** 필요함. A의 마지막 Trolley는 PK/IC를 돌려받아야 하므로 A의 전처리가 모두 끝나야 교체됨(1장). 그때까지 B는 실제 처리는 시작하지 못하고 Run Start된 상태로만 남음 (사용자 2026-12-16).
- 교체 알림에는 어느 검체 Trolley의 몇 번째인지 보여야 함 (예: 「Sample Trolley B의 1st Trolley」).
- 고객 기대와 다를 수 있음 → 9장 이슈 4.

## 4. 검체가 바뀌거나 옮겨질 때

### 4-0. 리셋 대신 다시 계산 (2026-12-17 사용자 결정)

- 소모품 구성(PK/IC · PCR · 소모품 중 1개 이상, Loading 포함)이 있는 검체 Trolley · STAT Storage의 검체가 바뀌면(추가 · [Remove] · 옮겨 옴 · 옮겨 감) 구성을 지우지 않고 **다시 계산**함.
  - 실린 소모품 · 차례와 Trolley의 연결은 그대로 두고, 장비에 DWP 배치 계획을 다시 받아 소모품 Trolley(차례)마다 필요 수량을 새로 냄.
  - 차례마다 모자람 · 남음을 보여 줌. 모자라게 된 Ready는 Loading으로. 남는 것은 초과 허용이라 그대로.
  - 검체가 늘어 차례가 늘면 새 차례를 더함(구성 전 상태).
- 이유: 리셋은 검체 하나 때문에 PK/IC · PCR · 소모품 구성을 다시 해야 해 대가가 큼. 소모품은 같은 종류면 어느 Rack이든 같게 쓰이고, PK/IC도 Prep이 쓰기 직전에 맞는 것을 찾으므로(POL-MAT-008) 실린 것을 지울 이유가 없음. Ready가 아니면 진행 불가로 막으므로 다시 계산으로도 위험이 낮음 (사용자).
- **Ready가 아니면 진행 불가** (사용자): 필요 수량을 다 채우지 않은 소모품 Trolley는 진행하지 못하게 막음. 막는 자리는 9장.
- **경고는 분명하게** (사용자): 다시 계산 Confirm(MS_Confirm_031)에 어느 소모품 Trolley가 Ready → Loading으로 바뀌는지 보여 줌.
- PK/IC도 다시 계산 대상: 검체가 늘면 PK/IC도 그만큼 더 필요하고, 다른 검사군이면 그 PK/IC가 아예 없게 됨. PK/IC는 1번 소모품 Trolley에 한 번에 넣고 Run이 끝날 때까지 장비에 남아 뒤 Trolley로 채울 수 없음 → Run 전에 맞춰야 함.
- 같은 Trolley 안에서 Tray 층만 바꾸는 것은 다시 계산 없음: 장비가 검체를 찾아 움직이므로 검체가 그대로면 계획도 그대로 (사용자).
- 다시 계산 · 옮기기 모두 **[Done] 때 반영**: Confirm의 OK는 동의만 기록, [Done] 전에 벗어나면 동의를 버림(POL-MAT-003 규칙 2 · 5).

### 4-1. 정책과 이유

| # | 정책 | 알럿 | 이유 |
|---|---|---|---|
| A | 소모품 구성이 있는 검체 Trolley · STAT Storage에 검체를 추가하거나 빼면([Remove]) 다시 계산 | 다시 계산 Confirm — MS_Confirm_031 | 4-0 |
| ~~C~~ | ~~Tube 단위 옮기기 · 추가 불가~~ → **A-1 · A-2로 다시 계산 Confirm** (2026-12-17 사용자 결정) | — | 리셋이 없어져 막을 이유가 약해짐, 단위마다 규칙이 하나로 맞음 |
| D | STAT Run Start 뒤 STAT Storage는 회수될 때까지 열 수 없음 | 막음 Alert — MS_Alert_037 | Run Start 순간 STAT DWP가 배치 순서에 들어감. 그 뒤 검체가 바뀌면 진행 중인 계획과 STAT Trolley가 맞지 않음 |

- 남는 「불가」는 D(STAT 잠금), 소모품 쪽 B-1(Run 중인 검체 Trolley에 엮인 것), Socket 용도 바꾸기 A-17 · A-18.

### 4-2. 단위별 정리 (2026-12-17 사용자 정리)

「연결」 = 그 검체 Trolley에 소모품 구성이 있음.

| 단위 (화면) | 상황 | 연결 있음 | 연결 없음 |
|---|---|---|---|
| Tube (SAM-01-03) | 다른 Socket에 꽂힌 Tube 스캔(옮기기) | 다시 계산 Confirm(이전 검체 Trolley) — MS_Confirm_031 (A-2) | 지금처럼 MS_Confirm_001 |
| Socket (SAM-01-02) | Tube를 더 꽂으려고 Socket 스캔 | 다시 계산 Confirm — MS_Confirm_031, Socket 스캔 때 한 번 (A-1) | 지금처럼 추가 |
| Tray (SAM-02-02) | 다른 Tray에 있던 Socket 스캔(옮기기) | 이전 검체 Trolley 다시 계산 Confirm — MS_Confirm_031 | 지금처럼 MS_Confirm_004 |
| Trolley (SAM-03-02) | 다른 Trolley에 있던 Tray 스캔(옮기기) | 이전 검체 Trolley 다시 계산 Confirm — MS_Confirm_031 | 지금처럼 MS_Confirm_007 |

- [Remove]는 어느 단위든 다시 계산 Confirm.
- 제안(확인 전): ① 받는 쪽이 연결돼 있을 때도 다시 계산 Confirm(둘 다면 두 Trolley 이름 함께) ② 자리 교체(MS_Confirm_005 · 008)로 빠지는 쪽이 연결돼 있으면 다시 계산 Confirm ③ 용도 바꾸기(MS_Confirm_009 · 012)로 연결된 검체 Tray · Trolley가 빠지면 다시 계산 Confirm ④ STAT Storage(DXI-01)에 연결된 Socket을 넣을 때도 막지 않고 이전 검체 Trolley 다시 계산 Confirm으로 통일.
- MS_Alert_036 · 039는 A-1 · A-2에는 쓰지 않음. 번호는 A-18 · A-17 불가 Alert로 다시 씀(6-3).

### 4-3. 알럿 기준표 (2026-12-17, 번호로 부름)

「연결 있음」 = 그 검체 Trolley · STAT Storage에 소모품 구성이 있음(PK/IC · PCR · 소모품 중 1개 이상, Loading 포함). ★ = 제안, 확인 전.

**기조 (2026-12-17 사용자 확정): Run 중인 것만 빼고 모두 다시 계산.** Run 중인 검체 Trolley는 도킹돼 있어 스캔이 막히고(도킹된 Trolley Alert), STAT은 Run Start 뒤 잠김(A-16). A-5 · 6 · 11 · 13 · 14도 이 기조로 확정. 모두 [Done] 때 반영. 옮기는 쪽 · 받는 쪽이 둘 다 연결돼 있으면 MS_Confirm_031 하나에 두 Trolley 이름을 함께.

**A. 검체 쪽**

| No | 단위 · 화면 | 상황 | 연결 있음 | 연결 없음 |
|---|---|---|---|---|
| A-1 | Socket · SAM-01-02 | Tube를 더 꽂으려고 Socket 스캔 | 다시 계산 Confirm — MS_Confirm_031 (Socket 스캔 때 한 번, Tube는 그냥 꽂고 [Done] 때 계산) | 지금처럼 추가 |
| A-2 | Tube · SAM-01-03 | 다른 Socket에 꽂힌 Tube를 옮김 | 다시 계산 Confirm(이전 검체 Trolley) — MS_Confirm_031 | 지금처럼 MS_Confirm_001 |
| A-3 | Socket · CMP-01 | Tube를 [Remove] | 다시 계산 Confirm — MS_Confirm_031 | 지금처럼 MS_Confirm_023 |
| A-4 | Tray · SAM-02-02 | 다른 Tray의 Socket을 옮겨 옴 | 다시 계산 Confirm(이전 검체 Trolley) — MS_Confirm_031 | 지금처럼 MS_Confirm_004 |
| A-5 | Tray · SAM-02-02 | 받는 Tray가 연결돼 있는데 Socket 추가 | 다시 계산 Confirm(받는 검체 Trolley) — MS_Confirm_031 | 지금처럼 추가 |
| A-6 | Tray · SAM-02-02 | slot 교체로 기존 Socket이 빠짐 | 다시 계산 Confirm(빠지는 쪽) — MS_Confirm_031 | 지금처럼 MS_Confirm_005 |
| A-7 | Tray · CMP-01 | Socket을 [Remove] | 다시 계산 Confirm — MS_Confirm_031 | 지금처럼 MS_Confirm_023 |
| A-8 | Trolley · SAM-03-02 | 다른 검체 Trolley의 Tray를 옮겨 옴 | 다시 계산 Confirm(이전 검체 Trolley) — MS_Confirm_031 | 지금처럼 MS_Confirm_007 |
| A-9 | Trolley · SAM-03-02 | 같은 검체 Trolley 안에서 층만 옮김 | 계산 없음 — MS_Confirm_007 그대로 | 같음 |
| A-10 | Trolley · SAM-03-02 | 받는 검체 Trolley가 연결돼 있는데 Tray 추가 | 다시 계산 Confirm(받는 검체 Trolley) — MS_Confirm_031 | 지금처럼 추가 |
| A-11 | Trolley · SAM-03-02 | floor 교체로 기존 Tray가 빠짐 | 다시 계산 Confirm(빠지는 쪽) — MS_Confirm_031 | 지금처럼 MS_Confirm_008 |
| A-12 | Trolley · CMP-01 | Tray를 [Remove] | 다시 계산 Confirm — MS_Confirm_031 | 지금처럼 MS_Confirm_023 |
| A-13 | 용도 바꾸기 · LCR 흐름 | 검체 Tray · Trolley를 소모품용으로 씀 | 다시 계산 Confirm(빠지는 쪽) — MS_Confirm_031 | 지금처럼 MS_Confirm_009 · 012 |
| A-14 | STAT · DXI-01 | 검체 Tray의 Socket을 STAT에 넣음 | 다시 계산 Confirm(이전 검체 Trolley) — MS_Confirm_031 | MS_Confirm_033 |
| A-15 | STAT · DXI-01 | 구성 있는 STAT Storage에 Socket 추가 · [Remove] | 다시 계산 Confirm — MS_Confirm_031 | 지금처럼 |
| A-16 | STAT · DXI | STAT Run Start 뒤 STAT Storage QR 스캔 | 불가 — MS_Alert_037 | 같음 (연결과 무관) |

- A-1 · A-2: 「불가」에서 다시 계산 Confirm으로 바꿈 — **확정 (2026-12-17 사용자)**. MS_Alert_036 · 039 번호는 A-18 · A-17 불가 Alert로 다시 씀.

**A-17 · A-18. Socket 용도 바꾸기 (검체 ↔ PK/IC)**

| No | 단위 · 화면 | 상황 | 처리 |
|---|---|---|---|
| A-17 | PK/IC 흐름 · PKI-02 · 04 | 검체 Tube가 담긴 Socket을 PK/IC용으로 바꿈 (MS_Confirm_013) | 검체 Trolley **연결 있으면 불가** — MS_Alert_039, 새 Socket 사용 / **연결 없으면** 지금처럼 MS_Confirm_013 (2026-12-17 사용자) |
| A-18 | 검체 흐름 · SAM-01-02 | PK/IC Tube가 담긴 Socket을 검체용으로 바꿈 (MS_Confirm_002) | **불가** — MS_Alert_036, 새 Socket 사용 (2026-12-17 사용자) |

- 빈 Socket은 지금처럼 어느 용도로든 씀. 검사가 끝나 돌아온 Socket은 데이터가 자동 리셋돼 빈 Socket으로 봄.
- Standard Tube는 해당 없음: 전용 Socket에 포장되어 나오고 일회용으로 버려져, 검체 · PK/IC Socket과 함께 쓰일 일이 없음 (사용자). MS_Confirm_002 · 013 조건 글의 「Standard Tube」는 그대로 두되 이 기준에서는 다루지 않음.
- Tray · Trolley 단위 전환(MS_Confirm_003 · 006 · 009 · 012)은 운반 기물이라 그대로(A-13 · B).

**B. 소모품 쪽 (옮기는 품목이 있던 소모품 Trolley 상태 기준, T-1)**

| No | 상태 | 처리 |
|---|---|---|
| B-1 | **Run 중인 검체 Trolley에 엮인 소모품 Trolley (상태 무관: Loading · Ready · In use · Returned)** | **불가** — MS_Alert_038 (2026-12-17 사용자: 무조건 불가) |
| B-2 | Run 전 · Loading | 지금처럼 옮기기 Confirm (MS_Confirm_010 · 011 · 007 · 008 · 026 · 014) |
| B-3 | Run 전 · Ready | MS_Confirm_032 → 원래 소모품 Trolley Loading |
| B-4 | In use | 이미 막힘 (도킹된 Trolley Alert) — Run 중이므로 B-1에도 해당 |
| B-5 | 검체 Trolley의 Run이 끝난 뒤 · Returned | Popup 없이 바로 옮김 |

**C. 도킹 · 진행 → Event로 (2026-12-17 사용자 결정)**

- Alert는 닫으면 끝이라 다시 볼 길이 없음 → Event로 둠. Event는 Event Message Popup으로 뜨고(L-IOS Main · Console Mode, POL-EVT-003) Event History에 Open으로 남아 다시 볼 수 있음.
- Event 문구(Description · Recommended Action)는 고객이 장비 개발사와 관리하는 문서에서 정함(POL-EVT-001 규칙 7) → 우리는 **조건과 알릴 내용만** 고객에게 요청. Level · Type도 고객 문서에서 정하도록 제안만.

| No | 조건 | 알릴 내용 | Level (제안) |
|---|---|---|---|
| C-1 | 차례가 아닌 소모품 Trolley 도킹 | 지금 차례 소모품 Trolley 이름 | Warning |
| C-2 | 차례 연결이 없는 소모품 Trolley 도킹 | 구성되지 않은 Trolley, 배정 DWP 없음 | Warning |
| C-3 | STAT용 Trolley가 꽂혔는데 STAT [Run] 전 | STAT [Run]을 누르면 진행 (안내) | Warning |
| C-4 | Ready가 아닌 소모품 Trolley를 도킹 | 진행 불가, 모자란 품목 채우기 | Error |
| C-6 | 다음 차례 소모품 Trolley가 Ready가 아닌데 교체 알림이 뜰 때 (교체 알림 Event에 함께, 2026-12-17 사용자 결정) | 다음 차례가 아직 Loading, 모자란 품목 — 도킹 전에 미리 알림 | Warning |
| C-5 | 교체 알림의 대상이 바뀜 (3번 → STAT용 Trolley) | 새 대상 이름 | Warning |

- C-4 막는 자리 = 도킹 때 (2026-12-17 사용자): Trolley가 무엇인지는 도킹해야 장비가 알아봄(POL-LOD-001 규칙 1) → 막는 것은 도킹 때만 가능.
- 미리 알리는 길: 상태는 L-IOS 데이터라 도킹 전에도 앎 → ① 교체 알림 Event에 다음 차례가 Ready가 아니면 함께 알림(C-6, 결정) ② Run 준비에 차례별 상태 보여 주기 → 추가 보완 리스트(9-4, 고객과 이야기 뒤) ③ 다시 계산 Confirm(MS_Confirm_031)이 Ready → Loading을 이미 알림. 상태는 데이터 기준이라 실제 적재와 다를 수 있어 도킹 때 막는 C-4는 그대로.
- 확인할 것: 이 판단은 계획 · 차례 연결을 가진 L-IOS가 함 → L-IOS가 일으키는 Event로 고객 문서에 넣을 수 있는지 고객에게 확인.

## 5. 소모품 Trolley 상태와 옮기기 (T-1)

- 근거 화면: Figma 「소모품 트롤리 개선안」(kI8nm6HBJsfBa4fbReZwgh, 13807:118136)의 LI-TSS-PSI-LCR-01-01 오른쪽 목록 「Choose the trolley to load」 — `1st Trolley (0001-0001)` 식 이름 + 상태 배지.

### 5-1. 차례 · 이름 · 상태

- **처음에는 계획만** 나옴: 오른쪽 목록에 1st · 2nd … Trolley 차례만 있음.
- 차례를 골라 **Trolley를 스캔하면 그때 연결**되고 적재를 시작함. **[Done]을 눌러야 연결이 저장**되고 목록에 그 Trolley 이름이 붙음 (예: `1st Trolley (0001-0001)`).
- 괄호 안 = 스캔한 **물리 Trolley의 이름**. Trolley에 QR과 함께 이름이 붙어 있어 그것을 보여 줌 (사용자). 이 이름은 Trolley 것이라 다시 계산과 상관없이 그대로임.
- **다시 계산되면 차례마다 필요 수량이 바뀌고, 차례와 Trolley의 연결은 그대로** (2026-12-17). 모자라게 된 Ready는 Loading으로 바뀜. 차례가 늘면 새 차례(구성 전)가 더해짐.


| 상태 | 뜻 |
|---|---|
| (없음) | 아직 구성 안 함 |
| Loading | 적재를 시작했지만 필요 수량을 다 채우지 못함. 한 번에 다 못 넣는 경우가 있어 **중간 저장**을 허용하므로 생기는 상태 (사용자) |
| Ready | 필요 수량을 모두 채우고 [Done], 투입 대기 |
| In use | 장비에 도킹됨 |
| Returned | 배정된 DWP가 끝나고 반환됨 (목록에서 흐리게, 들어갈 수 없음) |

### 5-2. 다른 곳에서 스캔해 옮길 때

예: 4번을 구성하다가 3번에 실린 Rack을 스캔.

| 품목이 있는 소모품 Trolley | 처리 |
|---|---|
| **Run 중인 검체 Trolley에 엮인 것 (상태 무관)** | **막음 Alert** — MS_Alert_038 (2026-12-17 사용자: 무조건 불가) |
| Run 전 · Loading | 지금처럼 옮기기 Confirm → [Done] 때 반영. 원래 Trolley는 Loading 그대로 |
| Run 전 · Ready | 옮기기 Confirm — 어느 Trolley가 Loading으로 바뀌는지 보여 줌(예: 「Sample Trolley B의 3rd Trolley가 Loading으로 바뀌어요」). [Done] 때 원래 Trolley를 Loading으로 |
| In use | 이미 막힘 (도킹된 Trolley 스캔 Alert, POL-LOD-001 규칙 12) |
| 검체 Trolley의 Run이 끝난 뒤 · Returned | **묻지 않고 바로** 새 Trolley로 적재. 원래 연결은 끊어져도 됨 |

- 왜 Run 중 · Run 전을 나누나: 막는 이유는 「Ready라고 표시된 Trolley가 말없이 모자라게 되는 것」. Run 중인 검체 Trolley의 Ready 소모품 Trolley는 교체 알림이 뜨면 바로 넣어야 해서, 빼 가면 교체 순간에 모자란 것을 알게 되고 장비가 멈춤. Run 전이면 다시 채울 시간이 있고, Loading으로 되돌려 보여 주면 「Ready = 지금 다 차 있음」이 지켜짐. Run 중인 검체 Trolley나 STAT이 급할 때 꺼내 쓰는 쓰임도 있음 (사용자 제안).
- Returned를 묻지 않는 이유: 일이 끝난 Trolley에서 가져가는 것은 당연한 일. 지금 규칙(연결이 남은 것은 Confirm으로 묻고 바꿈, POL-MAT-010 규칙 6)의 예외이고, 「데이터가 있는 게 정상이면 Confirm 없이 진행」(POL-MAT-003 규칙 1)과 같은 종류.
- 대상 Confirm: 소모품 흐름 MS_Confirm_010 · 011 · 007 · 008 · 026, PK/IC 흐름 MS_Confirm_014, 검체 흐름에서 소모품 Tray · Trolley를 검체용으로 쓸 때 MS_Confirm_003 · 006.
- PK/IC도 같은 규칙: Prep은 쓰기 직전에 Dx(Cold Storage)의 Reagent 정보를 받아 맞는 PK/IC를 찾으므로(POL-MAT-008 규칙 2) 어느 소모품 Trolley에 실렸는지와 짝은 상관없음 (사용자).

### 5-3. Ready Trolley를 자기 화면에서 고칠 때

- 오른쪽 목록에서 Ready Trolley를 눌러 들어가 고칠 수 있음.
- [Remove]로 빼서 필요 수량보다 모자라게 되면 [Done] 때 **Ready → Loading**. 본인이 그 화면에서 바로 바꾸는 것이라 문제없음 (사용자).
- 빼낸 품목은 연결이 없어져 다른 Trolley에서 자유롭게 스캔할 수 있음.

### 5-4. 해당 없음

- PCR: PCR Box는 PCR Socket에 담아 Cold Storage로 넣음(POL-MAT-008) → 소모품 Trolley 상태와 상관없음. MS_Confirm_016(Load PCR Reagents에서 다른 PCR Socket에 있는 PCR Box를 스캔 → 새 Socket으로 옮길지)은 지금대로.
- 같은 Trolley 안에서 층 · slot만 바꿀 때: 수량이 그대로라 Ready 유지.

## 6. 화면 · 알럿

### 6-1. 화면

- **Select 팝업(LI-TSS-PSI-01)**: 검체 Trolley와 STAT Storage를 함께 보여 주고 **STAT 탭**으로 나눔. 고르는 순간 계획 계산(2장).
  - STAT 탭 빈 목록 문구 (STAT Storage에 검체가 없을 때):
    - `No STAT samples found.`
    - `Load samples into the STAT Storage to view them here.`
    - 뜻: STAT 검체가 없음 / STAT Storage에 검체를 넣으면 여기에 보임. 「Load」는 Load Materials에서 [Done] · Storage 닫기로 저장까지 포함.
- **구성 화면 오른쪽 목록(LCR-01-01)**: 고른 대상의 소모품 Trolley를 투입 순서대로, 상태 배지와 함께(5-1).
- **교체 알림**: 다음에 넣을 Trolley 이름. 차례가 STAT이면 「STAT용 Trolley」.
- **Trolley 매칭 알림**: Event로 (4-3 C). 차례가 아닌 Trolley · 연결 없는 Trolley 도킹 등.

### 6-2. 알럿 넣을 곳 · 검체 쪽 (기존 화면 기준)

| 메뉴 · 화면 | 상황 | 지금 | 바꿀 것 |
|---|---|---|---|
| Load Samples into Socket (SAM-01-01 ~ 04) | 구성과 연결된 Socket에 Sample을 더 넣을 때 | 그냥 추가 | 다시 계산 Confirm |
| 〃 (SAM-01-01 · 03 · 04) | 다른 Socket에 있는 Sample을 스캔 (옮기기) | MS_Confirm_001 | 원래 Socket이 연결돼 있으면 C 막음 |
| 〃 [Remove] (CMP-01) | 연결된 Socket에서 Sample 빼기 | MS_Confirm_023 | 다시 계산 Confirm |
| Load Socket into Tray (SAM-02-02) | 구성과 연결된 Tray에 Socket 추가 · [Remove] | 그냥 추가 · MS_Confirm_023 | 다시 계산 Confirm |
| 〃 | 다른 Tray slot에 연결된 Socket을 스캔 (옮기기) | MS_Confirm_004 | 연결돼 있으면 C 막음 |
| 〃 | 다른 Socket이 있는 slot을 스캔 (교체 → 원래 Socket 빠짐) | MS_Confirm_005 | 연결돼 있으면 C 막음 |
| Load Tray into Trolley (SAM-03-02) | 구성이 있는 검체 Trolley에 Tray를 더 넣을 때 | 그냥 추가 | 다시 계산 Confirm |
| 〃 | 다른 검체 Trolley floor에 연결된 Tray를 스캔 (옮기기) | MS_Confirm_007 | 원래 Trolley가 연결돼 있으면 C 막음 (같은 Trolley 안 층 이동은 그대로) |
| 〃 | 다른 Tray가 있는 floor를 스캔 (교체 → 원래 Tray 빠짐) | MS_Confirm_008 | 연결돼 있으면 C 막음 |
| 〃 [Remove] (CMP-01) | 구성이 있는 검체 Trolley에서 Tray 빼기 | MS_Confirm_023 | 다시 계산 Confirm |
| STAT Storage 적재 (LI-TSS-DXI-01) | 구성이 있는 STAT Storage에 Socket 추가 · [Remove] | 그냥 추가 · MS_Confirm_023 | 다시 계산 Confirm |
| 〃 | 검체 Tray에 연결된 Socket을 STAT에 넣으려 할 때 | MS_Alert_029 (이미 적재된 Socket) | **그 검체 Trolley에 소모품 구성이 있을 때만 C 막음** — 「소모품이 연결된 Socket이에요. 먼저 [Remove]하세요」 뜻. 사용자는 Load Socket into Tray에서 [Remove](다시 계산 Confirm) 뒤 STAT에 넣음. **소모품 구성이 없으면** 알럿으로 알리고 검체 Tray 연결을 끊고 STAT으로 옮김 (사용자 결정 2026-12-16) |
| Load Materials (LI-TSS-DXI) | STAT Run Start 뒤 STAT Storage QR 스캔 | 열림 → DXI-01 | D 막음 |

- 소모품 쪽 Confirm은 5-2.
- 문구는 새로 만들기 전에 MS 카탈로그(`alert/alert-catalog-ms.csv`)에서 다시 쓸 것부터 찾기.

### 6-3. 새 팝업 초안 (2026-12-16 사용자 확정, MS 카탈로그 반영 전)

- 원칙
  - 기존 옮기기 Confirm(MS_Confirm_001 · 004 · 007 · 008 · 010 · 026)은 그대로 두고, 「소모품 구성과 연결됐을 때」만 아래 새 팝업이 대신 뜸.
  - 어느 검체 Trolley · 소모품 Trolley인지 `{변수}`로 보여 줌(다시 계산 · Loading 대상을 알게).
  - Confirm의 OK(Reset)는 변경 예정만 기록, [Done] 때 반영.
  - 번호는 MS 카탈로그 다음 번호(MS_Alert_036~, MS_Confirm_031~). 카탈로그에 넣을 때 다시 확인.

| # | 번호 (안) | 언제 | 종류 · 등급 | 제목 | 부제 | 버튼 |
|---|---|---|---|---|---|---|
| 1 | MS_Confirm_031 | 다시 계산: 소모품 구성이 있는 검체 Trolley · STAT Storage의 검체가 바뀔 때(추가 · 빼기 · 옮기기) | Confirm · Warning | Recalculate the consumable setup for {대상}? | Required quantities will change. {차례 목록} will change from Ready to Loading. | Recalculate / Cancel |
| 2 | MS_Alert_036 | A-18: 검체 흐름에서 PK/IC Tube가 담긴 Socket 스캔 | Alert · Error | This socket is in use for PK/IC tubes. | Use an empty socket. | OK |
| 7 | MS_Alert_039 | A-17: PK/IC 흐름에서 소모품 구성과 연결된 검체 Socket 스캔 | Alert · Error | This socket is linked to a consumable setup. | Use an empty socket. | OK |
| 3 | MS_Alert_037 | STAT 잠금(D): STAT Run Start 뒤 STAT Storage QR을 스캔할 때 | Alert · Error | The STAT Storage cannot be opened now. | STAT samples are being tested. Try again after they are returned. | OK |
| 4 | MS_Alert_038 | Run 중인 검체 Trolley에 엮인 소모품 Trolley의 품목을 다른 곳에서 스캔할 때 (상태 무관) | Alert · Error | This item is assigned to a sample trolley in progress. | It cannot be moved until the run is complete. | OK |
| 5 | MS_Confirm_032 | Run 전인 검체 Trolley의 Ready 소모품 Trolley에서 품목을 옮길 때 | Confirm · Warning | Move this item from a ready trolley? | {검체 Trolley} – {소모품 Trolley} will change to Loading. | OK / Cancel |
| 6 | MS_Confirm_033 | 소모품 구성이 없는 검체 Tray의 Socket을 STAT에 넣을 때 | Confirm · Warning | Move this socket to the STAT Storage? | The previous tray link will be removed. | OK / Cancel |

- 팝업 없음: Returned 품목 옮기기(바로 옮김), Ready Trolley를 자기 화면에서 고쳐 Loading이 될 때(상태 배지만 바뀜).

## 7. 디스크립션에 넣을 것

1. **계획 계산**: Select 팝업에서 검체 Trolley · STAT Storage를 고르는 순간 계산. 처음 결과를 저장하고 다시 골라도(Run 중 포함) 저장된 결과를 보여 줌. 검체가 바뀌었을 때만 다시 계산. PK/IC · PCR · 소모품 세 흐름은 같은 결과를 씀.
2. **[Done] 기조**: 다시 계산 · 옮기기 Confirm의 OK는 동의와 변경 예정만 기록하고, 실제 다시 계산 · 연결 해제는 [Done]에서 반영. [Done] 전에 메뉴를 벗어나면(MS_Confirm_024) 아무것도 바뀌지 않음.
3. **다시 계산**: 검체 Trolley · STAT Storage에 소모품 구성(PK/IC · PCR · 소모품 중 1개라도)이 있을 때 검체가 바뀌면 실린 것은 그대로 두고 차례마다 필요 수량을 다시 계산. 모자라게 된 Ready는 Loading으로(다시 계산 Confirm에 대상 표시).
4. **검체 쪽 옮기기**: Tube 단위는 연결된 것 불가(막음 Alert). Socket · Tray 단위로 옮기면 이전 검체 Trolley까지 다시 계산(Confirm). 연결이 없으면 지금처럼.
5. **소모품 쪽 옮기기**: 5-2 표대로(Run 중인 검체 Trolley의 Ready는 막음, Run 전 Ready는 Confirm 뒤 Loading, Returned는 바로).
6. **STAT 잠금**: STAT Run Start 뒤에는 회수될 때까지 STAT Storage를 열 수 없음.
7. **Ready가 아니면 진행 불가**: 필요 수량을 다 채우지 않은 소모품 Trolley는 진행 불가(막는 자리는 9장).

## 8. 반영할 때 바뀌는 정책서

| 정책서 | 지금 | 바뀌는 것 |
|---|---|---|
| POL-MAT-007 규칙 1 · 2 · 4 | L-IOS가 계산, 고르기는 안내용 · 데이터 연결 없음 | 장비 DWP 배치 계획 기준, 소모품 Trolley와 배정 DWP가 연결됨, Trolley 대수 · 순서 안내, 고르는 순간 계산 · 저장(2장) |
| POL-MAT-007 규칙 3 · 4, POL-MAT-008 규칙 11 | 다른 검체 Trolley 몫으로 바꾸기(MS_Confirm_026) | 5-2 표대로 |
| POL-MAT-003 C, POL-MAT-010 규칙 6, POL-MAT-006 규칙 4 | 연결된 것은 Confirm으로 묻고 바꿈 | 검체 쪽: 소모품 구성과 연결된 것은 막음(C), 추가 · 빼기는 다시 계산(A). 소모품 쪽: 5-2. Returned 품목은 묻지 않음 |
| POL-LOD-001 규칙 4 | 소모품 Trolley는 Run 중 언제든 바꿈, 쓰던 품목은 새 Trolley 1F로 | 배정 DWP가 끝나면 PK/IC 빼고 그 Trolley의 1F로 반환 → 교체 알림 |
| POL-INV-004 규칙 5 | Tub · Tube · PK · IC는 쓴 것과 함께 반환, 사용자가 버리고 다시 구성 | 남은 품목은 그대로 재장착(고객 정책 3.8-2). PK/IC는 Run이 끝나야 반환 |
| POL-LOD-003 규칙 2, POL-SMP-008 | 진행 중인 Rack까지만 하고 STAT 먼저 | 3장 순서, STAT용 Trolley 따로, Run Start 뒤 잠금 |
| POL-SMP-007 규칙 2 | 소모품 Trolley 미도킹 · 데이터 없음 · 1F Tray 없음이면 Run 준비 불가 | **그대로** (Run 중 STAT [Run]도 같음). Trolley 매칭은 따로 알림(9장) |

## 9. 남은 것

**남은 이슈 6가지** (1 ~ 3 · 6은 내부, 4는 고객과 맞출 것, 5는 장비사 확인)

| # | 이슈 | 볼 곳 |
|---|---|---|
| 1 | Trolley 매칭 알림 → **Event로 결정** (2026-12-17). 남은 것: 고객에게 Event 조건 요청(4-3 C), L-IOS가 일으키는 Event가 되는지 확인 | 4-3 C |
| 2 | ~~새 알럿 · Confirm 문구~~ → **초안 확정(6-3)**. MS 카탈로그 · Figma 「Alert / Confirm」 페이지 반영만 남음 | 6-3 |
| 3 | ~~리셋 뒤 다시 스캔할 때 화면 표시~~ → 리셋 대신 다시 계산으로 바뀌어 필요 없음 (2026-12-17) | 4-0 |
| 4 | **새 검체 Trolley 이어서 Run이 「연속 Run」이라 보기 애매함 (고객과 맞출 것)**: 고객은 트롤리 단위로 바뀌기 전처럼 연속 Run을 기존(지금 도킹된) 소모품 Trolley의 소모품을 써서 이어 갈 것이라 생각함. 새 정책에서는 B의 소모품 Trolley가 A의 마지막 소모품 Trolley가 끝난 뒤에야 들어가고, 그 마지막 Trolley는 PK/IC 반환 때문에 A의 전처리가 모두 끝나야 교체됨 → B는 Run Start만 되고 A의 전처리가 끝날 때까지 처리를 시작하지 못함 | 3-3 |
| 5 | **STAT 중 PK/IC 두 세트가 장비 안에 함께 있을 자리 (장비사 확인)**: 검체 Trolley의 PK/IC는 그 전처리가 끝날 때까지 장비 안에 남음(1장). Run 중에 STAT이 끼어들면 STAT Trolley의 PK/IC도 들어오므로 두 세트가 함께 있게 됨 → 그만큼 둘 자리가 있는지 | 1장 · 3-1 |
| 6 | ~~검체가 바뀔 때 리셋은 대가가 큼~~ → **다시 계산으로 결정** (2026-12-17). 남은 것: ① Ready가 아닌 소모품 Trolley를 어디서 막을지(도킹 때 Trolley 매칭 알림 · 교체 때 · Run 준비) ② 검체가 줄어 차례가 줄면 이미 구성한 차례를 어떻게 보여 줄지 ③ 같은 검체면 장비가 늘 같은 계획을 주는지(장비사) ④ Tube 단위 막기(C)를 그대로 둘지 | 4-0 · 4-1 |


### 9-1. Run 조건은 그대로, Trolley 매칭은 알림으로 분리 (사용자 2026-12-16)

- **Run 조건(POL-SMP-007 규칙 2, LI-RUN-P)은 바꾸지 않음.** 소모품 Trolley 미도킹 · 소모품 데이터 없음 · 1F Tray 없음 세 가지 모두 그대로. Run 중에 누르는 STAT [Run]도 같음.
- 이유: Run 조건은 「장비가 돌 수 있는 상태인가」만 봄. 「맞는 Trolley가 들어왔나」는 다른 질문이라 **Trolley 매칭 알림(이벤트 · 알럿)**으로 따로 알려 줌. Run 조건에 STAT 같은 예외를 붙이지 않음. 재고가 모자라도 Run Start를 막지 않고 쓸 때 알리는 지금 기조(POL-SMP-007 규칙 4)와 같은 결.
- 결과: 교체 대기(2번 뺌, 3번 아직) 중에는 도킹된 Trolley가 없어 STAT [Run]을 누를 수 없음 → **먼저 꽂은 Trolley로 순서가 정해짐** (3-2 표).
- 판단 주체: L-IOS. 계획과 차례 연결을 L-IOS가 가지고 있고, 장비는 도킹한 Trolley가 무엇인지만 알려 주면 됨(도킹하면 자동 인식, POL-LOD-001 규칙 1).

### 9-2. Trolley 매칭 알림 · 경우 (→ Event, 4-3 C로 옮김)

| # | 경우 | 알릴 것 |
|---|---|---|
| 1 | 차례가 아닌 소모품 Trolley를 도킹 (예: STAT 차례인데 3번) | 지금 차례 Trolley 이름 |
| 2 | 차례 연결이 없는 소모품 Trolley를 도킹 (구성 안 함) | 구성되지 않은 Trolley. 배정 DWP가 없어 장비에 보낼 정보가 없음 (Run 시작 전이면 Run 조건 「소모품 데이터 없음」으로도 막힘) |
| 3 | STAT용 Trolley가 꽂혔는데 STAT [Run] 전 | 오류가 아니라 안내 — 「STAT용 Trolley가 들어왔어요. STAT [Run]을 누르면 진행돼요」 뜻. 교체 대기 중 STAT을 먼저 하는 길이 이것 |
| 4 | 교체 알림의 대상이 바뀜 (3번 → STAT용 Trolley) | 바뀐 것을 알아보게. 3번을 들고 장비 앞에 와 있을 수 있음 |
| 5 | Ready에서 검체 Trolley와 STAT을 함께 넣고 1번을 먼저 꽂음 | STAT 차례이므로 STAT용 Trolley를 넣으라고 |

### 9-3. 보류 (지금 생각하지 않음)

- **1F 반환 공간**: 반환 품목은 모두 그 Trolley의 1F로 옴. 예전 장비사 답변으로 모듈 안 Rack은 최대 57개, 1F 빈 Tray는 10칸 → 넘칠 수 있음. 12-04에 「운영해 보고 기획」으로 미뤘고, 지금도 다루지 않기로 함 (사용자 2026-12-16).

### 9-4. 추가 보완 리스트 (고객과 이야기한 뒤 정함)

| No | 보완 | 내용 | 관련 |
|---|---|---|---|
| S-1 | Run 준비에 소모품 Trolley 차례별 상태 보여 주기 | Run Start 때 Run 준비의 Check Consumables에 그 검체 Trolley(· STAT)의 소모품 Trolley 차례별 상태(Loading · Ready 등)를 보여 줌. Run 조건은 그대로, 막지 않음 | 4-3 C-4 · C-6 |

## 10. 이슈 아님 (정리됨)

- **LIS 오더 변경**: 오더는 검체를 Socket에 넣을 때와 검사 시작 전에 확인함. 그 사이 업데이트는 바로 대응할 수 없는 영역. 모자라면 도킹된 Trolley를 Door Control로 열어 소모품을 더 넣는 화면을 만들 예정이라 그것으로 방어됨 (사용자).
- **같은 Trolley 안 층 이동**: 다시 계산 없음 (4장).
- **STAT용 PK/IC 위치**: STAT Trolley에 함께 구성 (3장).
- **STAT Storage 여러 대**: 고객 정책으로 1대만 씀.
- **이미 끝난 Socket과 새 Sample 구분**: 상태값으로 구분되고 위치값은 자동 리셋.
- **STAT Trolley가 구성되지 않았을 때**: 장비는 Error 상태로 기다림. 당연한 동작 (3-2).
- **고객 원문 「3)」 두 번 · 「Continuous Run」**: 두 번째 3)은 4)의 오타. Continuous Run = Run이 진행 중일 때 또 다른 Run을 이어서 돌리는 것이라는 뜻이고, 따로 있는 기능이 아님 (사용자). 경우: ① 검체 Trolley Run 중 STAT [Run], ② 첫 검체 Trolley의 검체가 전처리 장비로 모두 넘어간 순간 새 검체 Trolley를 넣고 또 Run(POL-LOD-001 규칙 6).

## 11. 전달 문서(`ms-trolley-renewal-v2.md`)에 고칠 곳

- 「사용하고 남은 소모품 관리」 해결방안의 「STAT Buffer 공간에 두고 이어 쓰는 방식」 → 「PK/IC 빼고 모두 그 Trolley의 1F로 반환, 남은 품목은 그대로 다시 씀」으로.

## 12. Figma 테스트 반영 (테스트 2 · 다시 계산, 2026-12-17)

- 위치: Part.2 「여기」 페이지, 섹션 「MS 리뉴얼 · 소모품 Trolley / STAT 디스크립션 (테스트 2 · 다시 계산 2026-12-17)」(14304:8067). 테스트 1(리셋 기준, 12-16)은 지우고 다시 그림. 원본은 「Material Setup Ⓛ_2.1(2차)」 기획 화면(PSI-01 · LCR-01-01은 「소모품 트롤리 개선안」 것) 복제, 원본은 그대로.
- 디스크립션: `reference-rules/description.md` 케이스 1 — 더한 글 빨간 글씨, 지운 글 빨간 취소선, 새 줄은 글머리 기호 단계, `Alert 노출 : …` · `Confirm 노출 : …`. **테스트라 새 MS 팝업(031 · 032 · 033 · 037 · 038)은 문구도 함께 적음**(원래는 코드만). Ver · Date · 작성자는 그대로.
- 기준: 4-3 알럿 기준표(A · B), 4-0 다시 계산.

| 줄 | 화면 (복제 id) | 화면 변경 | 디스크립션 (기준표 번호) |
|---|---|---|---|
| 1 | SAM-01-01 (14314:9238) | 없음 | A-2 다른 Socket의 Tube → 연결 시 MS_Confirm_031 |
| 1 | SAM-01-02 (14314:9379) | 없음 | A-1 연결된 Socket 스캔 → MS_Confirm_031(한 번) / A-18 PK/IC Socket → MS_Alert_036 불가(MS_Confirm_002 취소선) |
| 1 | SAM-01-03 (14314:9522) | 프레임 높이만 | A-2, [Done] 때 다시 계산 |
| 1 | SAM-01-04 (14314:9683) | 없음 | A-2 |
| 1 | CMP-01 (14314:9827) | 없음 | A-3 · A-7 · A-12 Remove → MS_Confirm_031, Ready에서 Remove → Loading |
| 2 | SAM-02-01 · 02-03 (14314:10070 · 10355) | 없음 | MS_Confirm_003의 소모품 Tray → B |
| 2 | SAM-02-02 (14314:10204) | 프레임 높이만 | A-4 · A-5 · A-6, [Done] 때 다시 계산 |
| 3 | SAM-03-01 · 03-03 (14314:10492 · 10779) | 없음 | MS_Confirm_006의 소모품 Trolley → B |
| 3 | SAM-03-02 (14314:10627) | 프레임 높이만 | A-8 · A-9 · A-10 · A-11, [Done] 때 다시 계산 |
| 4 | PSI-01 (14314:10920) | **Trolley · STAT 탭**, 번호 (1-2), 로딩 Popup 위치 | (1-2) 탭 블록 / [Skip] 취소선 / 고르는 순간 계산 · 저장 · 검체 바뀔 때만 다시 계산 |
| 4 | LCR-01-01 (14314:11095) | 번호 (1-2) | 차례 기준 필요 수량 / (1-2) Choose the trolley to load(차례 · 이름 · 상태, 다시 계산 때 연결 유지) |
| 4 | LCR-01-02 · 01-04 (14314:11437 · 11880) | 없음 | A-13(MS_Confirm_009) · B(MS_Confirm_026) |
| 4 | LCR-01-03 (14314:11651) | 프레임 높이만 | B(010 · 011) / 차례 기준 · Ready · Loading(중간 저장) |
| 5 | LCR-02-01 · 02-03 (14314:12097 · 12379) | 없음 | A-13(MS_Confirm_012) |
| 5 | LCR-02-02 (14314:12229) | 프레임 높이만 | B(007 · 008) / Ready · Loading |
| 6 | PKI-02 · 04 (14314:12518 · 12914) | 없음 | A-17 연결된 검체 Socket → MS_Alert_039 불가, 연결 없으면 MS_Confirm_013 그대로 · B(026) |
| 6 | PKI-03 (14314:12713) | 프레임 높이만 | B(014) / 차례 기준 필요 수량 |
| 7 | DXI (14314:13109) | 없음 | A-16 MS_Alert_037 |
| 7 | DXI-01 (14314:13367) | 프레임 높이만 | A-14 · A-15, [Done] 때 다시 계산 |

- 그리며 찾은 Socket 용도 바꾸기는 기준표 A-17 · A-18로 정해 반영함(2026-12-17).
- 빠진 것: LPR(MS_Confirm_026 · 016)은 PCR이 Cold Storage로 가서 소모품 Trolley 상태와 상관없어 뺌.
- 고치지 않은 기존 어긋남: LCR-01-01 패널 (2)는 [Next] 버튼인데 화면 버튼은 Previous.
- 새 팝업(MS_Confirm_031 ~ 033, MS_Alert_036 ~ 039)은 MS 카탈로그 · Alert / Confirm 페이지에 아직 없음. 작업방 작업 페이지가 「Setting」이라 Workbench 변경 이력에는 남지 않음.

- 2026-12-17 추가: 소모품 쪽(B) 줄을 「Run 중인 검체 Trolley에 엮인 것은 상태와 관계없이 MS_Alert_038 불가」로 다시 씀(SAM-02-01 · 02-03 · 03-01 · 03-03, LCR-01-02 · 01-03 · 01-04 · 02-02, PKI-02 · 03 · 04).


### 12-2. 테스트 3 · 리셋안 (2026-12-17, 비교용)

- 위치: 같은 「여기」 페이지, 테스트 2 아래 섹션 「MS 리뉴얼 · 소모품 Trolley / STAT 디스크립션 (테스트 3 · 리셋안 2026-12-17)」(14326:11685). 같은 24개 화면을 새로 복제.
- 리셋 범위: **검체 Trolley 단위 전체 리셋**(PK/IC · PCR · 소모품, 모든 차례) — 사용자 결정. 나머지는 리셋 기조 때 정한 기본안.

| 구분 | 테스트 2 · 다시 계산 | 테스트 3 · 리셋안 |
|---|---|---|
| 검체가 바뀔 때 (추가 · Remove · Tray · Trolley 단위 옮기기 · 교체 · 용도 바꾸기 · STAT 넣기) | MS_Confirm_031 Recalculate — 실린 것 · 연결 유지, 필요 수량만 다시 계산, 모자라면 Loading | MS_Confirm_031 Reset — 그 검체 Trolley의 소모품 구성 전체 리셋, 차례 · Trolley Name 연결 삭제 |
| Tube 옮기기 (A-2) | 다시 계산 Confirm | **불가** — MS_Alert_040 (This sample is linked to a consumable setup. / Remove it from its current position first, then load it again.) |
| Socket에 Tube 추가 (A-1) | 다시 계산 Confirm (Socket 스캔 때 한 번) | **불가** — MS_Alert_041 (This socket is linked to a consumable setup. / Samples cannot be added. Use [Remove] to change samples.) |
| 리셋 뒤 다시 구성 | 해당 없음 | 이미 실린 Socket · Rack을 다시 스캔하면 Popup 없이 새 몫으로 카운팅 (LCR-01-02 · 01-03 · 01-04 · 02-02, PKI-02 · 03 · 04) |
| LCR-01-01 (1-2) | 다시 계산 때 연결 유지, 차례가 늘면 새 차례 | 리셋되면 새 계획으로 차례가 새로 생기고 이전 연결 삭제, 괄호 없이 차례만 |
| 같은 것 | 소모품 쪽 B(Run 중이면 무조건 불가), A-17 · A-18, STAT 탭 · 잠금, 고르는 순간 계산, Ready가 아니면 진행 불가, 도킹 · 진행은 Event | 같음 |

- MS_Alert_040 · 041은 테스트 3에서만 쓴 임시 번호(테스트 2의 036 · 039는 A-18 · A-17 불가에 씀).

## 13. 팀원 Claude에 붙여 넣을 프롬프트

아래를 Claude 대화 첫 메시지(또는 작업 지시 앞)에 그대로 붙여 넣는다.

```
MS 소모품 Trolley · STAT 리뉴얼 작업이야. 아래 기조를 지켜서 같이 작업해 줘.

[먼저 읽을 것]
- .history/guides/devhandoff/MS-소모품트롤리-STAT-개선안.md 를 처음부터 끝까지 읽고 그 결정을 기준으로 해. 문서에 없는 판단은 지어내지 말고 「확인 필요」로 나에게 물어보고, 정해지면 그 문서 9장 「남은 것」 또는 해당 장에 적어 줘. 최종 확인은 서보경.
- 디스크립션을 쓰거나 고칠 때는 .history/guides/reference-rules/description.md 와 examples/description-samples.md 를 먼저 읽어.

[핵심 기조]
1. 소모품 필요 수량은 장비의 DWP 배치 계획으로, Select 팝업에서 검체 Trolley · STAT Storage를 「고르는 순간」 계산하고 저장한다. 다시 골라도(Run 중 포함) 저장된 결과를 쓰고, 검체가 바뀌었을 때만 다시 계산한다. PK/IC · PCR · 소모품 세 흐름은 같은 결과를 쓴다.
2. 검체가 바뀌면(추가 · Remove · 옮겨 옴 · 옮겨 감) 리셋하지 않고 「다시 계산」한다. 실린 소모품과 차례 연결은 그대로, 차례마다 필요 수량만 바꾸고 모자라게 된 Ready는 Loading으로. Run 중인 것만 빼고 모두 이 기조다. 경고는 MS_Confirm_031(Recalculate …)로 어느 차례가 Loading이 되는지 분명히 알린다.
3. Ready가 아닌 소모품 Trolley는 진행 불가. 막는 것은 도킹 때만 가능하고(그때 Trolley를 알아봄), 교체 알림 Event에 다음 차례가 Ready가 아니면 함께 알린다.
4. 알럿 판단은 문서 4-3 「알럿 기준표」의 번호(A-1 ~ A-18, B-1 ~ B-5, C-1 ~ C-6)로 부르고 그 표대로 한다. 「연결 있음」 = 그 검체 Trolley · STAT Storage에 소모품 구성(PK/IC · PCR · 소모품 중 1개 이상, Loading 포함)이 있음.
5. 소모품 쪽 옮기기: Run 중인 검체 Trolley에 엮인 소모품 Trolley의 품목은 상태와 관계없이 다른 곳으로 옮길 수 없다(MS_Alert_038). Run 전이면 Loading → 기존 Confirm, Ready → MS_Confirm_032 후 Loading. 검체 Trolley의 Run이 끝난 Returned 품목은 묻지 않고 바로 옮긴다.
6. Socket 용도 바꾸기: PK/IC Socket → 검체용은 불가(새 Socket), 검체 Socket → PK/IC용은 소모품 연결이 있으면 불가 · 없으면 기존 Confirm. Standard Tube는 전용 Socket에 포장된 일회용이라 해당 없음. Tray · Trolley 전환은 운반 기물이라 다시 계산 · B 규칙으로.
7. 도킹 · 진행 알림(차례가 아닌 Trolley, 연결 없는 Trolley, STAT 안내, Ready 아님, 교체 대상 바뀜)은 Alert가 아니라 Event로 한다. Event 문구는 고객이 장비 개발사와 정하므로 우리는 조건과 알릴 내용만 정한다. Run 조건(POL-SMP-007 규칙 2)은 바꾸지 않는다.
8. 리셋 · 다시 계산 · 옮기기 모두 [Done] 때 반영한다(Confirm의 OK는 동의만 기록).
9. STAT: STAT용 소모품 Trolley를 따로 구성하고(STAT PK/IC 포함), 지금 Trolley에 배정된 DWP가 끝나면 STAT을 먼저 한다(장비가 대기 상태에서 함께 넣으면 STAT부터, 교체 대기 중이면 먼저 꽂은 Trolley로). STAT Run Start 뒤에는 회수 전까지 STAT Storage를 열 수 없다(MS_Alert_037).

[말 · 표기]
- 「묶음」이라고 쓰지 말고 「검체 Trolley 기준」으로 쓴다. 「Run 중인 검체 Trolley」 = 그 검체 Trolley로 [Run Start]한 뒤부터 검체가 모두 끝날 때까지.
- Continuous Run = Run 중에 또 다른 Run을 이어서 돌리는 상황(별도 기능 아님).
- 소모품 Trolley 목록의 괄호 안 이름은 QR로 찍은 물리 Trolley의 Name이다. 처음엔 차례만, 스캔하면 연결, [Done]이면 저장.

[디스크립션 · Figma]
- 바뀐 글은 빨간 글씨, 지운 글은 빨간 취소선(케이스 1). 새 줄은 글머리 기호 단계로 쓰고 「ㄴ」 「-」를 직접 치지 않는다. 기존 원문 표현은 살린다. Ver · Date는 바꾸지 않는다.
- 팝업은 `Alert 노출 : MS_Alert_###` · `Confirm 노출 : MS_Confirm_###` 모양. MS 팝업 문구는 원래 디스크립션에 넣지 않는다(테스트 화면에서만 문구를 함께 적음).
- 디자인 작업방(Part.2) 기획 디스크립션에는 새 「공통 UX 참고 : COMM-…」를 넣지 않는다.
- 작업 페이지가 아닌 Figma 페이지는 고치지 말고 먼저 물어본다.
```
