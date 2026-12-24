# MS 소모품 Trolley · STAT 테스트 초안

> 기준: 2026-12-24. Figma SH Room Section 4 설계서와 같음. 정책서는 최종 정책 협의 뒤 10장대로 반영함.
> 최종 확인: 서보경.

---

## 0. 한눈에

1. 장비가 DWP 배치 계획을 주고, L-IOS가 소모품 Trolley 대수 · 순서 · 수량을 안내함.
2. ★ 계획은 **고르는 순간** 계산하고 저장함. 검체가 바뀌면 구성된 소모품 Trolley를 리셋하고, 다시 고를 때 새로 계산함 (5장).
3. STAT은 STAT용 소모품 Trolley를 따로 구성함. 함께 Run Start하면 STAT 먼저, **Run 중간에 넣으면 마지막 순번**에 진행함 (3-2). STAT Run Start 뒤에는 회수 전까지 STAT Storage를 열 수 없음.
4. 구성이 있는 검체 Trolley · STAT Storage에서 검체를 **넣거나 · 옮기거나 · 빼면**, Run Start 전(Batch ID 없음)이면 구성된 소모품 Trolley를 **상태와 관계없이 리셋**함. Batch ID가 있으면 검체 수정 불가 (5장).
5. Tube · Socket · Tray 단위 모두 옮기거나 더할 수 있고, 구성 있는 쪽 소모품 Trolley를 리셋함 (5-2).
6. 리셋 · 옮기기는 모두 **[Done] 때 반영**함. LCR-01-04 [Add new]는 Tray를 저장하고 필요 수량을 차감함.
7. 소모품 Trolley 상태는 (없음) · Preparing · Ready · In use · Completed. **In use는 Completed 전까지 유지되고 undocking 불가**. 해당 차례가 아니거나 Preparing이면 도킹되지 않고 Event로 알림 (4-2).
8. 검체 Trolley가 Run 중이어도 소모품 Trolley는 고칠 수 있음(추가 · 제거 · 옮기기). In use Trolley 자체는 다른 차례나 검체용으로 쓸 수 없음. Completed 품목은 Run 중에도 다른 차례에 씀. 부족하면 장비가 Error.

---

## 1. 기본 구조 (고객 정책)

- 검체 Trolley 정보를 장비 제어 시스템으로 보내면, 장비가 **DWP 배치 계획**(DWP 개수 · 진행 순서 · DWP별 소모품 · 시약 종류/수량)을 돌려줌.
- L-IOS는 Rack 개수로 **소모품 Trolley 대수 · 투입 순서 · Trolley별 수량**을 안내함.
- 소모품 Trolley = **배정된 DWP 묶음**. 투입되면 L-IOS가 그 Trolley의 배정 DWP · 장착 소모품을 장비로 보냄.
- 배정된 DWP가 모두 끝나면 **PK/IC 빼고 모두 그 Trolley의 1F로 반환** → 반환 완료 알림 → L-IOS 교체 알림 → 다음 Trolley.
  - 반환 위치가 1F인 이유: 돌아온 품목은 원래 자리 위치값이 없음.
  - PK/IC는 **Run이 끝나야** 돌아옴 (이번 고도화에서 바꿀 정책). PK/IC는 전처리가 모두 끝나고 마지막에 분주하므로, **그 검체 Trolley의 마지막 소모품 Trolley로 반환**되고 마지막 Trolley의 교체 시점은 전처리가 모두 끝날 때가 됨.
- 남은 품목은 그대로 다시 씀: 사용 정보(잔여량 · 사용 횟수)는 L-IOS가 관리하고, 재장착되면 장비로 보냄 (고객 운영 정책서 3.8-2, DS-0067). Tub는 여분 Cap 보충 흐름 그대로(POL-LOD-004).

## 2. ★ 계획 계산 시점

- 대상
  - 검체 Trolley: 검체 Tray를 Trolley에 넣는 메뉴(Load Tray into Trolley)에서 [Done]한 것
  - STAT Storage: 검체가 들어 있는 것
- **소모품 Trolley 구성 메뉴(Select 팝업)에서 고르는 순간** 계산해 알려 줌. 미리 받아 두지 않음.
  - 이유: 미리 받아 두면 검체가 바뀔 때마다 갱신해야 함. 고를 때 계산하면 늘 그 순간의 검체가 기준이라 따로 맞출 게 없음.
- **처음 계산한 결과를 저장**하고, 다시 골라도(Run 중 포함) 저장된 결과를 보여 줌. 검체가 바뀌면 리셋되고, 다시 고를 때 새로 계산함 (5-3). In use 상태에서 필요 수량이 추가되면 그 차례의 필요 수량을 갱신함 (4-2).
  - 이유: Select 목록에는 Run 중인 검체 Trolley도 나옴(POL-MAT-007 규칙 1). Run 중에 새로 계산하면 끝난 DWP가 빠져 Trolley 번호 · 수량이 달라짐.
- PK/IC · PCR · 소모품 세 흐름은 같은 결과를 씀.

## 3. STAT · 이어서 Run(Continuous Run)

### 3-1. 구성 · 잠금

- STAT용 소모품 Trolley를 따로 구성함 (STAT용 PK/IC도 여기에).
- STAT Storage에 검체를 넣고 소모품을 1개라도 구성한 뒤 검체를 더 넣으면 → 리셋 (5-2 D-1 · D-2)
- STAT Run Start 뒤에는 그 검체가 회수될 때까지 STAT Storage에 검체를 넣을 수 없음 (고객). Load Materials에서 STAT Storage QR을 스캔하면 MS_Alert_037로 막음 (6-1, 5-2 D-7).

### 3-2. 처리 순서

| STAT Run Start 때 상황 | 순서 |
|---|---|
| 검체 Trolley와 함께 넣고 Run Start | **STAT** → 1 → 2 … |
| Run 중간에 STAT을 넣음 | 1 → 2 → 3 … → **STAT** |
| A 검사 중에 STAT을 넣고, 이어서 새 검체 Trolley B도 Run Start | A의 남은 순번 → **STAT** → B |

- 중간에 넣은 STAT은 **마지막 순번**에 진행함. 기존 검체 Trolley 순번이 다 끝난 뒤 STAT 검체와 STAT 소모품 Trolley를 씀.
  - 이유: 장비가 중간 순번 투입을 지원하지 않음.

### 3-3. 새 검체 Trolley로 이어서 Run할 때 (Continuous Run ②)

- 첫 검체 Trolley(A)의 검체가 전처리 장비로 모두 넘어가면 새 검체 Trolley(B)를 넣고 Run Start할 수 있음(POL-LOD-001 규칙 6).
- B에 짝지어진 소모품 Trolley는 **A의 마지막 소모품 Trolley가 다 끝난 뒤** 필요함. A의 마지막 Trolley는 PK/IC를 돌려받아야 하므로 A의 전처리가 모두 끝나야 교체됨(1장). 그때까지 B는 실제 처리는 시작하지 못하고 Run Start된 상태로만 남음.
- A 검사 중에 넣은 STAT이 있으면 STAT을 먼저 진행하고 그다음 B를 진행함 (3-2).
- 교체 알림에는 어느 검체 Trolley의 몇 번째인지 보여야 함 (예: 「Sample Trolley B의 1st Trolley」).
- 고객 기대와 다를 수 있음 (고객과 맞출 것): 고객은 지금 도킹된 소모품 Trolley의 소모품으로 연속 Run을 이어 간다고 생각함.

## 4. 검체 적재 구조 · 소모품 Trolley 구성

### 4-1. 검체가 적재되는 carrier

| carrier | 적재되는 것 |
|---|---|
| Socket | 검체 Tube |
| Tray | 검체 Tube가 적재된 Socket |
| 검체 Trolley | 검체 Socket이 적재된 Tray |
| STAT Storage | 검체 Tube가 적재된 Socket (Tray 없이 Socket을 바로 넣음) |

- 적재 흐름: 검체 Tube → Socket → Tray → 검체 Trolley

### 4-2. 소모품 Trolley 구성

- 소모품 Trolley를 구성할 때, 검체 Trolley 또는 STAT Storage에 적재된 항목을 선택함
- 선택한 검체를 소화하기 위한 필요 수량을 적재할 수 있도록 알고리즘(DWP 배치 계획)이 노출됨
  - 소모품 Trolley 차례(1st · 2nd …)마다 실어야 할 소모품 · 시약의 종류와 수량
- 검체 Trolley로 구성한 소모품 Trolley 목록과 STAT으로 구성한 목록은 **섞이지 않음** (진입 경로가 달라 고른 쪽 목록만 노출)
- 적재 순서: (1) 메인 화면에서 소모품 Trolley 적재 선택 → (2) 검체 Trolley 또는 STAT 선택 팝업(LI-TSS-PSI-01) → (3) 소모품 Trolley 차례 선택(LCR-01-01) → (4) Trolley 스캔(LCR-01-02) → (5) Tray 스캔(LCR-01-03) → (6) 소모품 · 시약 스캔과 Tray slot 스캔(LCR-01-04) → (7) 적재한 Tray 스캔과 Trolley floor 스캔(LCR-01-05)
- PK/IC: 모든 차례 Trolley floor에 적재 가능. 그 차례를 구성할 때 Required Quantity 영역에 필요한 PK/IC Tube를 보여 줌(장비 알고리즘이 차례별 수량을 줘야 함). 필요 수량이 0인 차례는 PK/IC 행을 보이지 않음

**상태**

| 상태 | 정해지는 때 |
|---|---|
| (없음) | 아직 적재하지 않음, 또는 리셋됨 |
| Preparing | 필요 수량을 다 채우지 못하고 중간 저장함: LCR-01-04 [Add new]로 저장한 뒤 나감 · LCR-01-05에서 [Done] 없이 나감 · Ready 차례의 Tray나 소모품/시약을 다른 차례로 옮겨 필요 수량이 모자람 |
| Ready | 필요 수량을 모두 채우고 LCR-01-05 [Done]. 투입 대기 |
| In use | 장비에 도킹됨 (Ready → In use). **Completed 전까지 유지, undocking 불가** |
| Completed | 배정된 DWP가 끝나고 반환됨. 품목이 남아도 Completed |

**도킹**

- 해당 차례가 아니거나 Preparing인 소모품 Trolley는 **도킹되지 않음**. 도킹을 시도하는 순간 장비가 Event로 알리고, 상태는 그대로 유지
- **Unlock ≠ Undocking**: Lock · Unlock은 Door 컨트롤. Door를 Unlock해 모듈이 Paused여도 도킹과 In use는 그대로
- [Run] 조건은 지금 정책(POL-SMP-007, LI-RUN-P) 그대로 유지. 위 Event는 Run 조건과 별개로 옴
- 소모품 · 시약이 부족하면 장비가 Event(Error)로 알리고, 그때 추가 적재함
- Run 중에도 소모품 Trolley는 고칠 수 있음(추가 · 제거 · 옮기기). 불량 · 바코드 인식 실패로 더 넣어야 할 때도 같음
- 반환 위치: 돌아온 품목은 1F Tray slot 순서대로 놓임 (A1, A2 …, Tray 위치값 기준)
- Completed가 된 때는 장비가 L-IOS에 알려 줌. L-IOS는 그것으로 배지를 바꿈

**차례 선택 (LCR-01-01)**

- Completed: 선택 불가
- 도킹되지 않은 Ready · Preparing · 상태 없음: 늘 선택 가능 (Run 중 다음 차례 채우기 포함)
- 도킹된 차례(In use): 소모품 Trolley 모듈(Consumable Storage) 상태로 가름

| 모듈 상태 | 선택 |
|---|---|
| Running · Pausing · Initializing · Stopping | 불가 (움직이는 중) |
| Not Initialized · Ready · Paused · Error | 가능. 고장 Error, 연결 끊김 · 시스템 오류도 Error로 봄 |

**필요 수량 (Required Quantity)**

| 화면 | 노출 |
|---|---|
| LCR-01-01 | 적재되지 않은 항목 · 수량만. In use에서 필요 수량이 추가되면 갱신 |
| LCR-01-04 · (없음) · Preparing · Ready | 적재 수량 / 필요 수량 |
| LCR-01-04 · In use | 영역 · 타이틀만. 필요 수량이 추가되면 추가된 항목만 (예: 0 ea / 192 ea (2 racks)) |

- 차감 시점: LCR-01-04의 **[Add new]와 [Done] 둘 다**. [Add new]는 저장 기능도 포함함

**다른 차례의 소모품 Trolley를 스캔할 때 (LCR-01-02)**

| 스캔한 Trolley | 동작 |
|---|---|
| 선택한 차례에 구성 중이거나 연결 없음 | Confirm 없이 진행 (도킹된 자기 차례 Trolley 포함) |
| 다른 차례의 Preparing · Ready | 옮길지 물음 (MS_Confirm_033) |
| 다른 차례의 Completed | 위치값을 지울지, 이어서 쓸지 물음 (MS_Confirm_032 [Reset] / [Continue]). 어느 쪽이든 이전 차례 연결은 풀리고 잔여 수량은 유지 |
| 다른 차례의 In use | 막음 (MS_Alert_041) |

- In use 소모품 Trolley는 검체 적재 화면(SAM-03-01 · 03-03)에서 스캔해도 MS_Alert_041로 막음

**도킹된 차례에서 할 수 있는 것**

- 추가 · 제거 · 옮기기 모두 가능. 필요 수량을 못 채우면 [Done] 불가
- [Add new]나 [Done]을 눌러도 배지는 **In use** 유지
- 작업 중 Lock해 Running으로 돌아가도 막지 않고 [Done]을 반영함. 실물과 데이터가 어긋나면 장비가 Error → Error 상태에서 다시 들어가 고침

## 5. 검체가 바뀔 때 · 소모품 Trolley 리셋

### 5-1. 기본 규칙

- 검체 항목을 추가 · 변경 · 제거하면 구성된 소모품 Trolley를 모두 리셋
  - 변경 = 옮기기 · slot · floor 교체, 같은 Trolley 안 층 이동 포함
  - 검체 Trolley · STAT Storage 자체를 [Remove]해도 리셋
  - 용도 바꾸기(검체 Tray · Trolley를 소모품용으로)도 리셋. 그 안의 검체는 연결이 풀려 검체 Trolley에서 빠짐
  - STAT Storage도 같은 규칙
- 리셋 조건 = 검체 Trolley · STAT이 **Run Start 전(Batch ID 없음)**
  - 소모품 Trolley 상태와 관계없이 리셋(도킹된 In use 포함). In use는 In use로 유지되고 내용만 비워짐(사실상 빈 Trolley) (5-3)
  - 장비에 장착돼 있어도 Run Start 전이면 수정 가능
  - Run Start 전에는 Completed가 생길 수 없음
- **Batch ID가 있으면 검체 수정 불가** (X-0)
  - Run Start를 누르면 Batch ID가 생김. 앞 작업 때문에 대기 중이어도 같음
  - Sample Storage가 Paused면 검체 Trolley를 빼낼 수 있지만, Batch ID가 있어 수정 불가
- 리셋 범위: 소모품 Trolley에 적재된 것 모두(소모품 · PK/IC · PCR의 검체 Trolley 몫), 모든 차례, 차례와 Trolley Name 연결
  - 유지: PK/IC Tube ↔ Socket, PCR Box ↔ Socket, Standard Tube · Tub 관계. 다시 구성할 때 Socket을 스캔하면 새 몫으로 카운팅 (Tube · Box는 다시 스캔하지 않음)
  - Completed 잔여를 실어 구성한 소모품 Trolley도 똑같이 리셋
- 「구성 있음」 = 그 검체 Trolley · STAT Storage에 연결된 소모품 Trolley가 있음 (Preparing 포함)
- 구성 없는 검체는 지금 흐름 그대로 (사용 중인 carrier 스캔 시 지금 Confirm)
- 동시 작업 없음: MS는 한 PC에서만 작업

**리셋 Confirm**

- **처음 한 번만** 묻고, 마지막 화면 [Done] 때 반영. [Done] 전에 메뉴를 벗어나면 아무것도 반영 안 됨
  - 예: 검체 Trolley A의 Socket에 Tube 5개 추가 → 첫 Tube 때만 물음
  - 다른 쪽(B)의 소모품 Trolley가 새로 걸리면 다시 물음
- 수정한 사람에게만 Confirm으로 알림. 다른 작업자 알림 · Event 없음
- 묻는 때
  - 옮기기: 옮길 검체 항목(Tube · Socket · Tray · Trolley)을 스캔할 때
    - Case 1. 구성 있음 → 구성 없는 carrier: A쪽 리셋을 물음
    - Case 2. 구성 있음 → 구성 있는 carrier: A쪽과 받는 쪽 리셋을 물음
    - Tube 옮기기: 옮길 Tube 스캔(SAM-01-01 · 03 · 04) 때 A쪽(MS_Confirm_031), 받는 쪽은 Socket 스캔(SAM-01-02) 때
  - 제거: [Remove] 선택 시 묻고, OK하면 LI-TSS-CMP-01을 띄움
  - 추가: 대상에 연결된 소모품 Trolley 리셋을 물음 (한쪽 / 양쪽)
    - 첫 Tube 추가는 Socket 스캔 때 (Tube 스캔 때는 들어갈 Socket을 모름)
- 기존 Confirm과 같이 걸리면 MS_Confirm_031만 노출 (9-1). 구성 없으면 지금 Confirm 그대로
- 취소하면 스캔 취소, 현재 화면 유지
- 화면 문구에 「Reset」 그대로 써도 됨 (Group Lots의 Reset과 같은 말)

### 5-2. 시나리오

결과 칸의 「리셋」 = 안내(Confirm) → 동의하면 진행 → [Done] 때 구성 있는 쪽의 **소모품 Trolley** 리셋 (검체 Trolley가 리셋되는 것이 아님).

- 「A쪽」 = 옮기기 전 검체에 구성된 소모품 Trolley, 「받는 쪽」 = 받는 carrier에 구성된 소모품 Trolley

| No | carrier | 동작 | 상황 | 안내 시점 | 결과 |
|---|---|---|---|---|---|
| S-1 | Socket | 추가 | 구성 있는 검체 Trolley의 Socket에 새 Tube를 꽂음 | Socket 스캔 (SAM-01-02) | 리셋 (그 검체 Trolley에 구성된 소모품 Trolley) |
| S-2 | Socket | 변경 | 구성 있는 쪽 Tube를 다른 Socket으로 옮김 | A쪽: 옮길 Tube 스캔 / 받는 쪽: Socket 스캔 | 받는 쪽 구성 없음: 리셋 (A쪽, Case 1) / 받는 쪽 구성 있음: 리셋 (A쪽 + 받는 쪽, Case 2) |
| S-3 | Socket | 변경 | 구성 없는 쪽 Tube를 구성 있는 쪽 Socket으로 옮겨 옴 | Socket 스캔 (SAM-01-02) | 리셋 (받는 쪽) |
| S-4 | Socket | 제거 | 구성 있는 쪽 Socket에서 Tube [Remove] | [Remove] | 리셋 (그 검체 Trolley에 구성된 소모품 Trolley) |
| T-1 | Tray | 추가 | 구성 있는 쪽 Tray 빈 slot에 새 Socket을 넣음 | 넣는 Socket 스캔 | 리셋 (그 검체 Trolley에 구성된 소모품 Trolley) |
| T-2 | Tray | 변경 | 구성 있는 쪽 Socket을 다른 Tray로 옮김 | 옮길 Socket 스캔 | 받는 쪽 구성 없음: 리셋 (A쪽, Case 1) / 받는 쪽 구성 있음: 리셋 (A쪽 + 받는 쪽, Case 2) |
| T-3 | Tray | 변경 | 구성 없는 쪽 Socket을 구성 있는 쪽 Tray로 옮겨 옴 | 옮길 Socket 스캔 | 리셋 (받는 쪽) |
| T-4 | Tray | 변경 | 구성 있는 쪽 Tray slot에 다른 Socket을 넣어 기존 Socket이 빠짐 | 넣는 Socket 스캔 | 리셋 (빠지는 쪽 · 받는 쪽 중 구성 있는 쪽 모두) |
| T-5 | Tray | 제거 | 구성 있는 쪽 Tray에서 Socket [Remove] | [Remove] | 리셋 (그 검체 Trolley에 구성된 소모품 Trolley) |
| R-1 | 검체 Trolley | 추가 | 구성 있는 검체 Trolley의 빈 floor에 새 Tray를 넣음 | 넣는 Tray 스캔 | 리셋 (그 검체 Trolley에 구성된 소모품 Trolley) |
| R-2 | 검체 Trolley | 변경 | 구성 있는 쪽 Tray를 다른 검체 Trolley로 옮김 | 옮길 Tray 스캔 | 받는 쪽 구성 없음: 리셋 (A쪽, Case 1) / 받는 쪽 구성 있음: 리셋 (A쪽 + 받는 쪽, Case 2) |
| R-3 | 검체 Trolley | 변경 | 구성 없는 검체 Trolley의 Tray를 구성 있는 쪽으로 옮겨 옴 | 옮길 Tray 스캔 | 리셋 (받는 쪽) |
| R-4 | 검체 Trolley | 변경 | 구성 있는 검체 Trolley floor에 다른 Tray를 넣어 기존 Tray가 빠짐 | 넣는 Tray 스캔 | 리셋 (빠지는 쪽 · 받는 쪽 중 구성 있는 쪽 모두) |
| R-5 | 검체 Trolley | 변경 | 같은 검체 Trolley 안에서 층만 옮김 | 옮길 Tray 스캔 | 리셋 (그 검체 Trolley에 구성된 소모품 Trolley) |
| R-6 | 검체 Trolley | 제거 | 구성 있는 검체 Trolley에서 Tray [Remove] | [Remove] | 리셋 (그 검체 Trolley에 구성된 소모품 Trolley) |
| R-7 | 검체 Tray · Trolley | 변경 | 구성 있는 검체 Tray · Trolley를 소모품용으로 바꿔 씀 | 바꿔 쓸 Tray · Trolley 스캔 (MS_Confirm_031만 노출) | 리셋 (그 검체 Trolley에 구성된 소모품 Trolley). 그 Tray · Trolley에 있던 검체 Socket · Tray는 연결이 풀려 검체 Trolley에서 빠짐 |
| R-8 | 검체 Trolley | 제거 | 구성 있는 검체 Trolley 자체를 [Remove] | [Remove] | 리셋 (그 검체 Trolley에 구성된 소모품 Trolley) |
| D-1 | STAT Storage | 추가 | 구성 있는 STAT Storage에 새 Socket을 넣음 | 넣는 Socket 스캔 | 리셋 (STAT용 소모품 Trolley) |
| D-2 | STAT Storage | 추가 | 구성 있는 STAT Storage의 Socket에 새 Tube를 꽂음 | Socket 스캔 (SAM-01-02) | 리셋 (STAT용 소모품 Trolley) |
| D-3 | STAT Storage | 변경 | 검체 Tray의 Socket을 STAT Storage로 옮김 (STAT Storage는 Load Materials 중 예외로 Confirm을 씀, POL-MAT-003 규칙 12) | 옮길 Socket 스캔 | 구성 없음: MS_Confirm_004와 같은 Confirm (Tray 연결을 끊고 STAT slot으로 옮길지. STAT slot = Tray slot과 같은 역할) / 구성 있음: MS_Confirm_031만 노출 (검체 Trolley · STAT 중 구성 있는 쪽 모두) |
| D-4 | STAT Storage | 변경 | STAT Storage의 Socket을 검체 Tray로 옮김 | 옮길 Socket 스캔 | 리셋 (STAT · 검체 Trolley 중 구성 있는 쪽 모두) |
| D-5 | STAT Storage | 제거 | 구성 있는 STAT Storage에서 Socket [Remove] | [Remove] | 리셋 (STAT용 소모품 Trolley) |
| D-6 | STAT Storage | 제거 | 구성 있는 STAT Storage의 Socket에서 Tube [Remove] | [Remove] | 리셋 (STAT용 소모품 Trolley) |
| D-7 | STAT Storage | 모두 | STAT Run Start 뒤 Load Materials에서 STAT Storage QR 스캔 | - | 불가, MS_Alert_037 (투입된 검체가 모두 반환되기 전까지. 6-1) |
| D-8 | STAT Storage | 제거 | 구성 있는 STAT Storage 자체를 [Remove] (Run Start 전) | [Remove] | 리셋 (STAT용 소모품 Trolley) |
| X-0 | 모든 carrier | 모두 | Batch ID가 있는 검체 Trolley(running 중 · 앞 작업 때문에 대기 중 · Sample Storage paused로 빼냄)의 Tube · Socket · Tray · Trolley를 스캔 | 스캔 | 수정 불가, MS_Alert_036. In use · Completed 소모품 Trolley는 리셋 안 됨 |
| X-1 | 모든 carrier | 모두 | 장비에 장착됨, Run Start 전 (Batch ID 없음) | S · T · R · D 행과 같음 | 수정 가능, 리셋. In use는 유지 (5-3) |
| N-1 | 모든 carrier | 모두 | 양쪽 모두 구성 없음 | - | 지금 동작 그대로 (사용 중인 carrier 스캔 시 지금 Confirm) |

### 5-3. 리셋 뒤

- 리셋된 소모품 Trolley는 상태 없음(빈 Trolley)으로 돌아감. 단, 이미 도킹된 Trolley는 **In use를 유지**하고 내용만 비워짐
  - 검체 Trolley · STAT Storage와의 연결, Trolley Name 표시가 사라짐
  - 실물(소모품 · PK/IC · PCR)은 실려 있어도 데이터는 비어 있음
- 사용자는 검체 항목을 선택해 소모품 Trolley 상태값으로 리셋을 확인
- Select 팝업에서 다시 고르면 새 계획으로 차례가 새로 생김 (괄호 없이 차례만)
- 리셋 전에 실려 있던 Rack · Socket을 다시 스캔하면 새 차례 몫으로 카운팅
- 도킹된 채로 리셋된 경우는 따로 막지 않음. [Run] 조건은 지금 정책(POL-SMP-007, LI-RUN-P)을 그대로 따르고, 소모품/시약이 부족하면 장비 Event(Error)가 뜬 뒤 추가 적재함
- 다시 구성하지 않은 옛 소모품 Trolley는 해당 차례가 아니므로 도킹되지 않음 (Event)

### 5-4. PCR 리셋과 새 기능 「IC ↔ PCR Lot 찾기」

**PCR 리셋**
- PCR도 리셋 범위에 들어감. 끊는 것은 **PCR socket과 검체 Trolley · STAT의 연결(몫)**뿐이고, PCR socket과 그 안 PCR Box의 관계는 유지
- 다시 쓰려면 Load PCR Reagents에서 다른 검체 Trolley · STAT을 고르고 끊긴 PCR socket을 스캔한 뒤 바로 [Done]. Box가 이미 담겨 있어 저장 조건을 만족하고, 스캔한 것이 그 수량에 더해짐 (8-2 LPR-02)
- 끊긴 PCR socket이 Cold Storage 안에 있으면 그대로 스캔할 수 없음(기존 PCR socket이 칸을 점유하고 있어 Alert). Load Materials(LI-TSS-DXI-06)에서 [Remove]한 뒤 꺼내 Load PCR Reagents에서 스캔 → [Done] → 다시 Cold Storage에 적재

**왜 새 기능이 필요한가**
- 검체 추가 · 제거로 소모품 Trolley가 리셋되면, PK/IC Socket 안 IC Tube가 어느 PCR socket의 PCR과 같은 Lot인지 눈으로 알 수 없음 (MT-20260820-01 우려와 같음). PCR은 반드시 같은 Lot끼리 씀 (POL-MAT-009 규칙 1)
- 그래서 IC Tube와 PCR socket을 스캔해 짝을 찾아 주는 팝업을 둠. 사용자는 이것으로 관련 IC Tube와 PCR socket을 모아 둠

**흐름**
1. IC Tube를 스캔 → IC와 Lot으로 묶인 PCR 시약이 폐기됐는지 봄
   - 폐기 = 폐기 처리 · 만료 · 0 rxns · 최대 사용 횟수 충족
   - 폐기면: IC를 쓸 수 없다고 안내
   - 폐기가 아니고 Cold Storage 안에 있으면: Cold Storage 위치값을 보여 줌 (위치값 기준 안내)
   - 폐기가 아니고 Cold Storage 안에 없으면: (2)로 유도
   - PCR Box가 아예 PCR socket에 담기지 않았으면: Lot grouping된 항목이 없다고 안내
2. PCR socket을 스캔
   - 그 socket의 A 또는 B에 같은 Lot의 PCR Box가 있으면: A 또는 B에 있다고 안내
   - 다른 Lot의 PCR Box만 있으면: IC Tube와 페어링된 PCR 시약이 아니라고 안내
   - 빈 socket이면: 위와 **다르게** 안내. 문구는 Alert · Confirm 정리 때

**근거 · 전제**
- 위치값: Cold Storage는 위치 스캔으로 적재해 칸마다 위치값이 있음 (LI-TSS-DXI-06, POL-LOD-002 정의 표, 칸 예 PCR reagent socket B1 ~ G4). Inventory 시약 상세(LI-IVT-04-T-P)의 Location in storage도 「DX 서랍식 입고: 서랍 위치값」
- 연결: IC → Lot(PCR Box와 박스 안 모든 Tube, POL-MAT-009) → PCR socket A · B (POL-MAT-008 규칙 8, LPR-03) → Cold Storage 칸
- Cold Storage에서 꺼낼 때는 반드시 [Remove]를 거침. 그냥 꺼내면 막을 방법이 없고, 이때 위치값은 실제와 다를 수 있음 (POL-LOD-004 규칙 6)

**들어가는 곳 (3군데)**
- Group Lots 메뉴 (LI-TSS-LTG)
- Load PK/IC Tubes (LI-TSS-PSI-PKI)
- Load PCR Reagents (LI-TSS-PSI-LPR)

**정할 것**
- Socket에 Tube Cap만 꽂혀 있는 경우(Tube가 장비 안에서 쓰이는 중, POL-LOD-004 정의 표)에 무엇을 보여 줄지
- 각 메뉴에서 어디(버튼 · 화면)에서 여는지, 화면 · 문구 · Alert ID

## 6. STAT Storage

### 6-1. 정리

- 선택 팝업 = Select Trolley Popup(LI-TSS-PSI-01). 검체 항목(검체 Trolley · STAT Storage)을 고르는 팝업으로, STAT Storage Door를 열고 닫아 검체를 넣은 뒤 STAT Storage를 골라 필요 개수를 확인함
- 처리 순서는 3-2: 함께 Run Start하면 STAT 먼저, Run 중간에 넣으면 마지막 순번
- Unlock 불가 = STAT Run Start 뒤 투입된 검체가 모두 반환되기 전까지 STAT Storage를 열 수 없음. Load Materials에서 STAT Storage QR을 스캔하면 막음 (MS_Alert_037)
- STAT용 소모품 Trolley도 DWP 계획대로 여러 대 가능. 차례(1st · 2nd …)도 검체 Trolley와 같이 붙음
- Run이 끝나도 소모품 Trolley는 리셋되지 않음. 다 쓴 품목만 시스템이 Rack → Tray → Trolley 순으로 자동 리셋하고(POL-MAT-010 규칙 1 ~ 3 · 5), 남은 품목은 Trolley · Tray 위치값을 유지함. 모두 다 쓰면 빈 Trolley가 됨. 남은 품목을 다른 Trolley에 다시 스캔하면 새 몫으로 카운팅 (STAT · 검체 Trolley 모두 같음)
- STAT Storage Door가 닫힐 때마다 LI-TSS-PSI-01의 **STAT 탭**에 STAT Storage가 보여야 함. **한 행**으로 보임. Location은 「STAT Storage」 고정
  - 한 번에 STAT 묶음은 하나뿐(잠금 정책)이라 이름이 그 순간의 키. 지난 STAT과 섞이지 않게 내부에서는 STAT 묶음 ID를 둠 (첫 Socket 넣을 때 생성, Run이 끝나 연결이 풀리면 닫음, Run Start 뒤 Batch ID와 이어 붙임)
  - Run Start 뒤에도 STAT 검체가 모두 반환되기 전까지 목록에 남음 (검체 Trolley와 같음). 차례 선택 · 적재는 검체 Trolley와 같음 (4-2)
  - Setup Date/Time = STAT Storage 화면(LI-TSS-DXI-01)의 [Done] 시각
    - 근거: 검체 Trolley는 [Done] 시각이 Setup Date/Time (POL-MAT-006 규칙 10). LI-TSS-DXI-01은 storage를 물리적으로 닫으면 [Done]과 같은 동작 → 결국 「변경을 저장하며 Door를 닫은 마지막 시각」
    - 변경 없이 닫으면 저장하지 않으므로 시각도 바뀌지 않음
  - 검체 수 컬럼은 두지 않음 (검체 Trolley 행에도 없음)
- STAT Storage 칸 수: 단디메카 4, 로체시스템즈 3 (POL-LOD-003 규칙 5 「3 또는 4」와 같음)
- 논리적 점유 정책 삭제 (현업 결정)
  - POL-LOD-003 규칙 4(Rack을 넣은 칸은 돌아올 때까지 다른 Rack을 넣을 수 없음) 삭제
  - 회수 안 된 칸에 넣으면 뜨던 「사용 중」 Alert도 삭제
  - 이유: Run Start 뒤 모두 반환될 때까지 STAT Storage가 잠기므로 칸마다 자리를 잡아 둘 필요가 없음

## 7. DX 적재

### 7-1. 정리

- 재장착 = 쓰고 돌아온(재사용) 항목을 다시 장착하는 것. 재장착할 수 있는 것은 MB Tube · Buffer Cartridge · PCR 시약 3가지뿐
- 그 외 항목은 신규 소모품/시약만 장착할 수 있음
  - 이미 쓴 항목을 스캔하면 MS_Alert_038로 막음
  - 「이미 쓴 항목」 판단: 낱개 · Rack · 박스 바코드나 사용량으로 막음
    - 바코드 단위는 품목 표 `glossary/consumables.csv` 「바코드 고유 코드 · 바코드 체계」를 따름. 예: Tip은 Rack 바코드(Part Number 6 + Lot Number 7 + Production Identifier 5), PCR Plate는 낱개(알파벳 1 + 숫자 6), DWP는 낱개(카탈로그 번호 8 + LOT 6 + 일련번호 5)
    - 사용 이력: 로봇팔이 Storage에서 옮기기 시작하면 Out, 폐기하면 Usage History에 Unit + Barcode + Usage로 남음 (POL-INV-006 규칙 1 · 2)
    - Sealing Film은 제외: 개수를 입력해 Apply하는 품목이라 다른 항목과 다르고 막을 수 없음
    - MM Tube는 PCR Rack과 함께 넣으므로 PCR 시약과 같이 봄 (따로 막지 않음)
- 재장착 3가지의 조건
  - MB Tube: 사용량으로 확인. 최대 사용 횟수 10회(품목 표), Decapping할 때마다 1회 셈(POL-INV-004 규칙 2), 넘으면 Instrument가 자동 폐기(규칙 3). 바코드는 씨젠이 부착해 관리(「UC96, MB01」, 품목 표 비고)
  - Buffer Cartridge Tub: Cap을 보충한 뒤 [Confirm]으로 기록, 최대 사용 횟수 10회 (POL-LOD-004 규칙 13 ~ 19, 품목 표)
  - PCR 시약: 최대 사용 횟수 3회(구성품별 maxUsageCount), Expiration Date 확인 (POL-INV-004)
- Tip: Storage 안의 버퍼 공간에 거치해 쓰다가 수량을 다 쓰면 장비가 자동으로 Waste Bin에 폐기
  - 버퍼 공간으로 옮겨도 다 쓰고 폐기될 때까지 원래 적재 칸을 점유함. 그 칸을 스캔하면 지금의 점유 Alert가 뜸
  - 사용자에게 따로 알리지 않음

## 8. 바뀌는 화면 (CID별)

> 새 팝업은 9-1 표. 「리셋 Confirm」 = MS_Confirm_031.
> 기준: `screens/asis/material-setup` · `screens/asis/run` 디스크립션 원문의 항목 번호 · Case. 「구분」 = 수정(원문 줄을 바꿈) · 추가(원문에 없는 줄을 더함) · 삭제.

### 8-1. 검체 적재

**LI-TSS-PSI-SAM-01-01 Scan the sample tube**

| 항목 | 구분 | 원문 | 바뀔 것 |
|---|---|---|---|
| 1. Sample 스캔 > 정상 > Case 1) | 수정 | 다른 socket에 적재된 Sample 스캔 → MS_Confirm_001 | 원래 socket이 구성 없음: MS_Confirm_001 그대로 / 구성 있음: MS_Confirm_031만 노출 |
| 1. Sample 스캔 > 오류 | 추가 | - | Case 4) Batch ID가 있는 검체 Trolley의 Sample 스캔 → MS_Alert_036 |

**LI-TSS-PSI-SAM-01-02 Scan the socket**

| 항목 | 구분 | 원문 | 바뀔 것 |
|---|---|---|---|
| 1. 전용 Socket 노출 > Socket 스캔 > 정상 | 추가 | Case 1) PK/IC · Standard Tube socket → MS_Confirm_002 | Case 2) 스캔한 socket이 구성 있는 검체 Trolley · STAT Storage에 있음 → 리셋 Confirm(받는 쪽). 첫 Tube 추가는 여기서 안내 (S-1 · S-3 · D-2) |
| 1. … > 오류 | 추가 | - | Case 3) Batch ID가 있는 검체 Trolley의 socket 스캔 → MS_Alert_036 |

**LI-TSS-PSI-SAM-01-03 Insert the sample tube**

| 항목 | 구분 | 원문 | 바뀔 것 |
|---|---|---|---|
| 1. Samples 스캔 > 정상 > Case 1) | 수정 | 다른 socket Sample → MS_Confirm_001 | SAM-01-01 1. Case 1)과 같음 |
| 1. Samples 스캔 > 정상 | 추가 | - | 구성 있는 socket에 Tube를 더 넣을 때 다시 묻지 않음 (02에서 동의) |
| 1. Samples 스캔 > 오류 | 추가 | - | Case 8) Batch ID가 있는 검체 Trolley의 Sample 스캔 → MS_Alert_036 |
| 2-1. [Remove] | 수정 | → LI-TSS-CMP-01 | 구성 있는 socket이면 리셋 Confirm → OK 시 LI-TSS-CMP-01 (S-4) |
| 3. [Done] > 정상 | 추가 | Socket & 하위 Samples 데이터 저장 | + 동의한 소모품 Trolley 리셋 반영 |

**LI-TSS-PSI-SAM-01-04 Confirm the socket**

| 항목 | 구분 | 원문 | 바뀔 것 |
|---|---|---|---|
| 1. New Sample tube 스캔 > 정상 > Case 1) | 수정 | 다른 socket Sample → MS_Confirm_001 | SAM-01-01 1. Case 1)과 같음 |
| 1. … > 오류 | 추가 | - | Case 4) MS_Alert_036 |

**LI-TSS-PSI-SAM-02-01 Scan the tray**

| 항목 | 구분 | 원문 | 바뀔 것 |
|---|---|---|---|
| 1. Tray 스캔 | 추가 | 빈 tray · 검체 tray → 02-02 / Case 1) 소모품 tray → MS_Confirm_003 | Case 2) Batch ID가 있는 검체 Trolley의 Tray → MS_Alert_036 |

**LI-TSS-PSI-SAM-02-02 Scan loaded socket**

| 항목 | 구분 | 원문 | 바뀔 것 |
|---|---|---|---|
| 1. > 정상 > Case 1) | 수정 | 이미 Tray에 적재된 socket → MS_Confirm_004 | 양쪽 구성 없음: 004 그대로 / 한쪽 이상 구성 있음: MS_Confirm_031만 노출 (T-2 · T-3) |
| 1. > 정상 > Case 2) | 수정 | socket이 있는 slot → MS_Confirm_005 | 구성 없음: 005 그대로 / 구성 있음: MS_Confirm_031만 노출 (T-4) |
| 1. > 정상 | 추가 | - | Case 3) 구성 있는 Tray에 새 socket 스캔 → 리셋 Confirm (T-1) |
| 1. > 정상 | 추가 | - | Case 4) STAT Storage에 적재된 socket 스캔 → 구성 있음: 리셋 Confirm / 구성 없음: MS_Confirm_004 (D-4) |
| 1. > 오류 | 추가 | - | Case 4) Batch ID가 있는 검체 Trolley의 socket → MS_Alert_036 |
| 2-1. [Remove] | 수정 | → LI-TSS-CMP-01 | 구성 있는 Tray면 리셋 Confirm → OK 시 LI-TSS-CMP-01 (T-5) |
| 3. [Done] | 추가 | Tray & 하위 Socket 데이터 저장 | + 동의한 소모품 Trolley 리셋 반영 |

**LI-TSS-PSI-SAM-02-03 Confirm the tray**

| 항목 | 구분 | 원문 | 바뀔 것 |
|---|---|---|---|
| 1. New tray 스캔 | 추가 | - | Batch ID가 있는 검체 Trolley의 Tray → MS_Alert_036 |

**LI-TSS-PSI-SAM-03-01 Scan the trolley**

| 항목 | 구분 | 원문 | 바뀔 것 |
|---|---|---|---|
| 1. Trolley 스캔 | 추가 | 빈 · 검체 trolley → 03-02 / Case 1) 소모품 trolley → MS_Confirm_006 | Case 2) Batch ID가 있는 검체 Trolley (Sample Storage paused로 빼낸 것 포함) → MS_Alert_036 |
| 1. Trolley 스캔 | 추가 | - | Case 3) 사용 중(In use)인 소모품 Trolley → MS_Alert_041 (MS_Confirm_006 미노출) |

**LI-TSS-PSI-SAM-03-02 Scan loaded tray**

| 항목 | 구분 | 원문 | 바뀔 것 |
|---|---|---|---|
| 1. > 정상 > Case 1) | 수정 | 이미 Trolley에 적재된 Tray → MS_Confirm_007 | 구성 없음: 007 그대로 / 구성 있음: MS_Confirm_031만 노출. **같은 Trolley 안 층 이동도 리셋** (R-2 · R-3 · R-5) |
| 1. > 정상 > Case 2) | 수정 | Tray가 있는 floor → MS_Confirm_008 | 구성 없음: 008 그대로 / 구성 있음: MS_Confirm_031만 노출 (R-4) |
| 1. > 정상 | 추가 | - | Case 3) 구성 있는 검체 Trolley에 새 Tray 스캔 → 리셋 Confirm (R-1) |
| 1. > 오류 | 추가 | - | Case 5) Batch ID가 있는 검체 Trolley의 Tray → MS_Alert_036 |
| 2-1. [Remove] | 수정 | → LI-TSS-CMP-01 | 구성 있는 검체 Trolley면 리셋 Confirm → OK 시 LI-TSS-CMP-01 (R-6) |
| 3. [Done] | 추가 | Trolley & 하위 Tray 데이터 저장 | + 동의한 소모품 Trolley 리셋 반영 |

**LI-TSS-PSI-SAM-03-03 Confirm the trolley**

| 항목 | 구분 | 원문 | 바뀔 것 |
|---|---|---|---|
| 1. New trolley 스캔 | 추가 | - | Batch ID가 있는 검체 Trolley → MS_Alert_036 |
| 1. New trolley 스캔 | 추가 | - | 사용 중(In use)인 소모품 Trolley → MS_Alert_041 (MS_Confirm_006 미노출) |

- LI-TSS-CMP-01: 바뀌는 것 없음 (MS_Confirm_023 그대로). 리셋 Confirm은 CMP-01을 열기 전 [Remove]에서 노출.

### 8-2. Select 팝업 · 소모품 구성

**LI-TSS-PSI-01 Select Trolley**

| 항목 | 구분 | 바뀔 것 |
|---|---|---|
| 1. Tab | 추가 | Sample Trolley 탭(디폴트) · STAT 탭. STAT 탭은 Location(「STAT Storage」 고정) · Setup Date/Time을 **한 행**으로 노출 |
| STAT 탭 > 노출 조건 | 추가 | STAT 검체가 있고 모두 반환되기 전. 없으면 목록 미노출 & [Select] 비활성화 |
| STAT 탭 > Setup Date/Time | 추가 | LI-TSS-DXI-01 [Done] 시점(Storage를 닫은 것 포함). 변경 없이 닫으면 갱신 안 됨 |
| [Select] | 추가 | Run Start(Batch ID 생성)한 Trolley도 선택 가능 |

**LI-TSS-PSI-LCR-01-01 Check required quantities**

| 항목 | 구분 | 바뀔 것 |
|---|---|---|
| 1. 필요 수량 | 수정 | 적재되지 않은 항목 · 수량만 노출. 차감 시점은 LCR-01-04 [Add new] · [Done]. In use에서 추가되면 갱신 |
| 1-2. Trolley 차례 Dropdown | 추가 | All(디폴트) · 1st Trolley · 2nd Trolley … |
| 3. Choose the trolley to load | 추가 | 차례를 투입 순서대로. 처음엔 차례만, LCR-01-05 [Done] 뒤 Trolley Name + 상태 배지 |
| 3-1. Status | 추가 | (없음) · Preparing · Ready · In use · Completed (4-2) |

**LI-TSS-PSI-LCR-01-02 Scan the trolley**

| 항목 | 구분 | 바뀔 것 |
|---|---|---|
| Case 1) 검체 적재 trolley | 수정 | 구성 없음: MS_Confirm_012 / 구성 있음: MS_Confirm_031 (R-7) |
| Case 2) 다른 차례의 Completed | 추가 | MS_Confirm_032 |
| Case 3) 다른 차례의 Preparing · Ready | 추가 | MS_Confirm_033 |
| Case 4) 다른 차례의 In use | 추가 | MS_Alert_041 |

**LI-TSS-PSI-LCR-01-03 Scan the tray**

| 항목 | 구분 | 바뀔 것 |
|---|---|---|
| Case 1) 검체 적재 tray | 수정 | 구성 없음: MS_Confirm_009 / 구성 있음: MS_Confirm_031 (R-7) |
| Case 2) 다른 검체 Trolley 몫 소모품 Tray | 수정 | MS_Confirm_026. 이전 차례가 Ready이고 필요 수량이 모자라면 Preparing으로 변경. 리셋으로 연결이 끊긴 Tray, MS_Confirm_032 · 033으로 연결한 Trolley의 Tray는 026 미노출 |
| 잔여 항목이 적재된 Tray | 추가 | 적재된 만큼 slot 점유 & 선택한 Trolley 몫으로 카운팅 |

**LI-TSS-PSI-LCR-01-04 Load materials · 01-04-01 Loading Guide**

| 항목 | 구분 | 바뀔 것 |
|---|---|---|
| 필요 항목 외 소모품/시약 스캔 | 수정 | MS_Alert_040으로 막음. 「적재 수량 / -」 표기는 이어서 쓰는 Trolley의 잔여 항목이 필요 항목 외일 때만 |
| Required Quantity | 수정 | 상태별 노출 (4-2). PK/IC Tube 필요 수량이 0이면 행 미노출 |
| [Add new] | 추가 | Tray & 하위 데이터 저장, 필요 수량 차감, LCR-01-03으로 이동. 나가면 Preparing (In use는 유지) |
| [Done] | 수정 | 필요 수량을 모두 채워야 활성화. 저장 & 차감 뒤 LCR-01-05로 이동 |

**LI-TSS-PSI-LCR-01-05 Scan loaded tray**

| 항목 | 구분 | 바뀔 것 |
|---|---|---|
| [Done] | 추가 | 저장 후 상태: 도킹된 Trolley면 In use, 그 외 Ready. LCR-01-01로 이동 |

**LI-TSS-PSI-PKI-02 · 03 · 04**

| 항목 | 구분 | 바뀔 것 |
|---|---|---|
| 02 · 04 > Case 2) 다른 검체 Trolley 몫 PK/IC socket | 수정 | MS_Confirm_026. 리셋된 socket은 몫이 없으므로 026 없이 새 몫으로 카운팅. PKI-03에서 Tube를 다시 스캔하지 않음 |
| 03 > Case 6) 필요 항목 외 PK/IC Tube | 수정 | MS_Alert_040으로 막음. 「NN/-」 표기는 026으로 옮겨 온 socket의 잔여 항목일 때만 |

**LI-TSS-PSI-LPR-02 · 03 · 04**

| 항목 | 구분 | 바뀔 것 |
|---|---|---|
| 02 · 04 > Case 2) 다른 검체 Trolley 몫 PCR socket | 수정 | MS_Confirm_026. 리셋으로 연결이 끊긴 PCR socket은 026 없이 받고, Box를 다시 스캔하지 않고 [Done] 가능 → 새로 고른 검체 Trolley · STAT의 수량에 더해짐 |
| 03 > Case 6) 필요 항목 외 PCR Box | 수정 | MS_Alert_040으로 막음. 「NN/-」 표기는 PKI-03과 같음 |

**LI-TSS-LTG-02-01 · 02-03 Group PCR Reagent Kit**

| 항목 | 구분 | 바뀔 것 |
|---|---|---|
| Lot grouping 완료한 PCR Box 재스캔 | 수정 | 구성품이 모두 미사용: MS_Confirm_030 / 1개 이상 사용(Used Counts 1 이상): MS_Alert_039로 막음 |

- 새 기능 「IC ↔ PCR Lot 찾기」 진입점은 5-4.

### 8-3. Load Materials (STAT · DX)

**LI-TSS-DXI Load Materials**

| 항목 | 구분 | 원문 | 바뀔 것 |
|---|---|---|---|
| 1. QR code 영역 스캔 > 오류 | 추가 | MS_Alert_026 · 001 · 031 | STAT Run Start 뒤 STAT Storage QR 스캔 → MS_Alert_037 (D-7) |

**LI-TSS-DXI-01 STAT Storage**

| 항목 | 구분 | 원문 | 바뀔 것 |
|---|---|---|---|
| 1. > 정상 | 추가 | - | Case 1) 검체 Tray에 매핑된 socket 스캔 → 구성 없음: MS_Confirm_004(Tray 연결을 끊고 STAT slot으로 옮길지) / 검체 Trolley · STAT 중 구성 있음: MS_Confirm_031만 노출 (D-3) |
| 1. > 정상 | 추가 | - | Case 2) 구성 있는 STAT Storage에 새 socket 스캔 → 리셋 Confirm (D-1) |
| 1. > 오류 > Case 3) | 삭제 | 사용 중인 위치값 → MS_Alert_028 | DXI-01에서는 MS_Alert_028을 쓰지 않음 (논리적 점유 삭제, 6-1). 다른 DXI 화면은 그대로 |
| 2-1. [Remove] | 수정 | → LI-TSS-CMP-01 | 구성 있는 STAT이면 리셋 Confirm → OK 시 LI-TSS-CMP-01 (D-5) |
| 3. [Done] > 활성화 조건 | 수정 | STAT 1개 이상 | 변경 사항이 있으면 활성화 (적재된 STAT이 0개여도) |
| 3. [Done] | 추가 | STAT 데이터 저장 | + 동의한 STAT용 소모품 Trolley 리셋 반영 / + 이 시각이 LI-TSS-PSI-01의 Setup Date/Time |

**LI-TSS-DXI-02 DWP/Spin Tip storage**

| 항목 | 구분 | 원문 | 바뀔 것 |
|---|---|---|---|
| 1. > 오류 | 추가 | Case 1) 만료 003 ~ Case 6) 가득 참 030 | 이미 쓴 DWP · Spin Tip 스캔 → MS_Alert_038 (신규만, 7-1) |

**LI-TSS-DXI-05 Tip/PCR Plate storage**

| 항목 | 구분 | 원문 | 바뀔 것 |
|---|---|---|---|
| 2. > 오류 | 추가 | Case 1) 폐기 004 ~ Case 4) 가득 참 030 | 이미 쓴 Tip Rack · PCR Plate 스캔 → MS_Alert_038 (신규만, 7-1) |
| 3. 카운팅 조건 | 확인 | Tip or PCR Plate 스캔 시 카운팅 추가 | Tip을 버퍼 공간으로 옮겨도 다 쓰고 폐기될 때까지 그 칸을 점유. 그 칸을 스캔하면 지금의 점유 Alert |

**LI-TSS-DXI-06 Cold Storage**

| 항목 | 구분 | 원문 | 바뀔 것 |
|---|---|---|---|
| - | - | - | 바뀌는 것 없음. MM Tube는 PCR Rack과 함께 넣고, PCR 시약은 재장착 허용 |

- LI-TSS-DXI-03 MB Tube · LI-TSS-DXI-04 Buffer Cartridge: 바뀌는 것 없음 (재장착 허용. 사용량을 넘으면 자동 폐기 → 지금 MS_Alert_004로 막힘).
- LI-TSS-DXI-07 Sealer Film: 바뀌는 것 없음 (제외).

## 9. 팝업 · 열린 것

### 9-1. 새 팝업

| ID | 쓰는 때 | 쓰는 화면 |
|---|---|---|
| MS_Confirm_031 | 소모품 Trolley가 구성된 검체 항목을 추가 · 제거 · 이동할 때 리셋 안내. 검체 항목별 처음 한 번 (5-1) | SAM-01-01 ~ 04 · 02-02 · 03-02, LCR-01-02 · 01-03(용도 바꾸기), DXI-01 |
| MS_Confirm_032 | 다른 차례에서 Completed된 소모품 Trolley 스캔 ([Reset] / [Continue]) | LCR-01-02 |
| MS_Confirm_033 | 다른 차례의 Preparing · Ready 소모품 Trolley 스캔 | LCR-01-02 |
| MS_Alert_036 | Run Start(Batch ID 생성)한 검체 Trolley의 Tube · Socket · Tray · Trolley 스캔 (X-0) | SAM-01-01 ~ 03-03 |
| MS_Alert_037 | STAT Run Start 뒤 STAT 검체가 모두 반환되기 전 STAT Storage 스캔 (D-7) | DXI |
| MS_Alert_038 | 신규만 넣는 품목에 이미 쓴 항목 스캔 (7-1) | DXI-02 · 05 |
| MS_Alert_039 | 이미 쓴 구성품이 있는 PCR Box의 Lot 재구성 | LTG-02-01 · 02-03 |
| MS_Alert_040 | 필요 항목 외 소모품/시약 스캔 | LCR-01-04 · 01-04-01, PKI-03, LPR-03 |
| MS_Alert_041 | In use 소모품 Trolley를 다른 차례 또는 검체 적재 화면에서 스캔 | LCR-01-02, SAM-03-01 · 03-03 |

- MS_Confirm_031과 기존 Confirm이 한 번의 스캔에 같이 걸리면 **031만 노출**. 리셋에 이미 동의한 뒤의 스캔, 구성 없는 경우는 기존 Confirm 그대로
- MS_Confirm_027은 쓰지 않음 (MS_Alert_040으로 바뀜). MS_Alert_028은 DXI-01에서만 빠짐
- 리셋 완료 안내는 두지 않음
- 도킹 불가 · 부족 · 교체 알림은 장비가 만드는 Event라 UX에서 문구를 정하지 않음 (POL-EVT-001 규칙 7)

### 9-2. 열린 것

| No | 누구 | 질문 | 기획 안 |
|---|---|---|---|
| O-8 | 장비사 (현업이 협의) | PCR 리셋 · IC ↔ PCR Lot 찾기 (5-4, 「정할 것」 포함) | 협의 결과를 받고 정함 |

### 9-3. 변경 기록

| 날짜 | 바뀐 것 |
|---|---|
| 2026-12-23 | Run 중 넣은 STAT은 마지막 순번 · In use는 Completed 전까지 undocking 불가 · Loading → Preparing · 필요 수량 노출과 차감 시점([Add new] · [Done]) · 순번이 틀리거나 Preparing이면 도킹 불가(Event) · Ready에서 옮겨 모자라면 Preparing · In use Trolley 스캔 막음(MS_Alert_041) · Unlock해도 도킹 유지 · Run 정책은 그대로 |
| 2026-12-24 | STAT은 검체 · 소모품 Trolley 모두 마지막 순번으로 확정(장비가 중간 투입을 지원하지 않음) · STAT 뒤에 이어서 Run Start한 검체 Trolley B보다 STAT이 먼저 · [Add new]는 저장 기능 포함 · MS_Alert_041 부제 변경. 지금과 다른 옛 내용을 이 문서에서 지움 |

## 10. 정책서 변경 항목

> 정책서는 아직 고치지 않음. 최종 정책 협의 뒤 이 목록대로 반영함.

### 10-1. STAT

| No | 정책서 | 지금 정책서 | 바꿀 내용 |
|---|---|---|---|
| 1 | POL-SMP-008 요약 · 규칙 1 · 5 | Run 중 넣은 STAT을 처리 중이던 Socket 다음에 먼저 검사 | 기존 검체 Trolley 순번이 다 끝난 뒤 마지막 순번에 진행. 이어서 Run Start한 새 검체 Trolley보다는 STAT이 먼저. 함께 Run Start하면 STAT 먼저 |
| 2 | POL-LOD-003 요약 · 규칙 2 | Run 중 넣은 STAT을 Trolley 검체보다 먼저 검사 | 1번과 같음 |
| 3 | `modules/sample-pretreatment.md` 규칙 2 · 3 | STAT 먼저 처리, 넣은 칸은 돌아올 때까지 비워 둠 | 1번 · 4번과 같음 |
| 4 | POL-LOD-003 규칙 4 · 질문 2 · 3 | Rack을 넣은 칸은 돌아올 때까지 다른 Rack을 넣을 수 없음 | 삭제 (논리적 점유). DXI-01에서 MS_Alert_028도 뺌 |
| 5 | POL-MAT-006 규칙 10 | Setup Date/Time은 검체 Trolley [Done] 시각 | STAT Storage는 DXI-01 [Done] 시각(Storage를 닫은 것 포함) 추가 |
| 6 | POL-MAT-003 규칙 12, POL-LOD-002 규칙 5 | Load Materials는 Confirm을 쓰지 않음 | STAT Storage(DXI-01)는 예외로 MS_Confirm_004 · 031을 씀 |
| 7 | DS-0068 5) | 1 → 2 → STAT → 3 | 1번 결정으로 바뀐 것을 기록 |

### 10-2. 도킹 · 상태

| No | 정책서 | 지금 정책서 | 바꿀 내용 |
|---|---|---|---|
| 8 | POL-LOD-001 요약 · 규칙 4, `modules/consumable-storage.md` 규칙 2 | 소모품 Trolley는 Run 중 언제든 빼고 새로 도킹 | Completed 전까지 undocking 불가 |
| 9 | POL-MAT-007 규칙 10 | 품목이 모자라 Run 중 Trolley를 바꿀 때를 대비해 1F에 빈 Tray | 모자라면 In use Trolley에 추가 적재. 1F 빈 Tray는 그대로 두고 이유만 반환 자리로 정리 |
| 10 | POL-LOD-001 규칙 11 | [Unlock]하면 장비가 도킹을 풂 | Unlock과 Undocking은 다름. Unlock해도 도킹 유지 |
| 11 | POL-LOD-001 정의, `glossary/status-values.csv` 저장 장치 도킹 상태 | Docked = 닫힘, Undocked = 열림 | 소모품 Trolley는 Door를 열어도 도킹 유지로 나눔 |
| 12 | POL-LOD-001 규칙 1 · 10 | 도킹하면 자동 인식 | 해당 차례가 아니거나 Preparing이면 도킹 불가 & Event 알림 추가 |
| 13 | POL-LOD-001 규칙 12 · 질문 1 | 도킹된 Trolley 스캔은 모두 Alert | 자기 차례는 스캔 가능. 다른 차례의 In use와 검체 적재 화면에서는 MS_Alert_041, Run Start한 검체 Trolley는 MS_Alert_036 |

- 소모품 Trolley 상태: (없음) · Preparing · Ready · In use · Completed를 정책서에 새로 정의
- POL-SMP-007(Run 조건)은 바꾸지 않음

### 10-3. 적재 · 필요 수량

| No | 정책서 | 지금 정책서 | 바꿀 내용 |
|---|---|---|---|
| 14 | POL-MAT-002 규칙 1 | [Done]을 누를 때 한꺼번에 저장 | LCR-01-04 [Add new]도 저장 (Preparing) |
| 15 | POL-MAT-007 규칙 1 | Select 목록은 검체 Trolley만 | STAT 탭 추가, STAT Storage 한 행 |
| 16 | POL-MAT-007 규칙 2 | 고르기는 안내용, 데이터 연결 없음 | 소모품 Trolley가 검체 Trolley · STAT의 차례로 연결됨 |
| 17 | POL-MAT-007 규칙 3 | 필요 항목 외 스캔은 MS_Confirm_027 뒤 적재 | MS_Alert_040으로 막음. 리셋된 Tray는 026 없이 카운팅. 026으로 옮겨 이전 차례가 모자라면 Preparing |
| 18 | POL-MAT-007 규칙 4 · 5 | [Done] 기준으로 저장 · 셈 | [Add new]와 [Done]에서 차감, 화면 · 상태별 노출 (4-2) |
| 19 | POL-MAT-007 규칙 1 ~ 5 · 7, POL-MAT-008 정의 · 규칙 11 | [Skip], MS_Confirm_027 | [Skip] 삭제, MS_Confirm_027 → MS_Alert_040 |
| 20 | POL-MAT-006 · 007 · 008 | 스캔 화면 [Next] | 삭제 (PKI-01 · LPR-01 안내 화면 [Next]는 유지) |
| 21 | POL-MAT-003 Confirm 표 | LCR-01-02 새 Confirm 없음 | MS_Confirm_032 · 033 추가 |
| 22 | POL-LOD-002 | 해당 규칙 없음 | MS_Alert_037(STAT Storage 스캔) · 038(이미 쓴 항목 스캔) 추가 |
| 23 | POL-MAT-002 ~ 005 · 007, POL-LOD-001의 화면 ID | 옛 LCR-01-0x · 02-0x | LCR-01-01 ~ 01-05, 01-04-01 |

### 10-4. 리셋 · Lot

| No | 정책서 | 지금 정책서 | 바꿀 내용 |
|---|---|---|---|
| 24 | POL-MAT-010 요약 · 규칙 5 | 품목이 모두 소진된 때만 리셋 | Run Start 전 검체 항목이 바뀌면 리셋(MS_Confirm_031), 다른 차례의 Completed Trolley는 MS_Confirm_032 [Reset]으로 위치값 삭제 추가 |
| 25 | POL-MAT-010 규칙 4 | 품목이 남으면 「사용 중인 Trolley」 | 「품목이 남은 Trolley」로 바꿈 (In use와 구분) |
| 26 | POL-MAT-009 규칙 4 | Lot을 구성한 PCR Box는 MS_Confirm_030으로 재구성 | 구성품이 모두 미사용일 때만. 1개라도 썼으면 MS_Alert_039로 막음 |
| 27 | POL-MAT-009 규칙 1, POL-INV-007 규칙 1 | 다른 박스와 섞어 쓰지 않음 | 사용자가 지킬 원칙이고 시스템이 걸러내지 못함을 명시 |

### 10-5. 정책서와 함께 바꿀 것

- 팝업 목록: MS_Confirm_031 ~ 033, MS_Alert_036 ~ 041 추가, MS_Confirm_027 사용 안 함
- Common UX 가이드 Confirm: 버튼 3개인 경우 추가 (MS_Confirm_032는 [Reset] · [Continue] · [X])

### 10-6. 아직 정하지 않은 것

- POL-INV-004 규칙 5: 정책서는 Tub를 뺀 Tube · PK/IC를 다시 쓰려면 쓴 것을 버리고 다시 구성하라고 함. 지금 설계서는 잔여 항목이 실린 Tray를 그대로 이어서 씀 → 최종 협의 때 정함
