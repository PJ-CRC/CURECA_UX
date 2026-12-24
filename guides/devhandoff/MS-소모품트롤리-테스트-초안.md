# MS 소모품 Trolley · STAT 테스트 초안

> 기준: 2026-12-24 · Figma SH Room Section 4 · 최종 확인: 서보경

---

## 0. 한눈에

1. 장비가 DWP 배치 계획을 주고, L-IOS가 소모품 Trolley 대수 · 순서 · 수량을 안내함.
2. ★ 계획은 **고르는 순간** 계산하고 저장함. 검체가 바뀌면 구성된 소모품 Trolley를 리셋하고, 다시 고를 때 새로 계산함 (5장).
3. STAT은 STAT용 소모품 Trolley를 따로 구성함. 함께 Run Start하면 STAT 먼저, **Run 중간에 넣으면 마지막 순번**에 진행함 (3-2). STAT Run Start 뒤에는 회수 전까지 STAT Storage를 열 수 없음.
4. 구성이 있는 검체 Trolley · STAT Storage에서 검체를 **넣거나 · 옮기거나 · 빼면**, Run Start 전(Batch ID 없음)이면 구성된 소모품 Trolley를 **상태와 관계없이 리셋**함. Batch ID가 있으면 검체 수정 불가 (5장).
5. Tube · Socket · Tray 단위 모두 옮기거나 더할 수 있고, 구성 있는 쪽 소모품 Trolley를 리셋함 (5-2).
6. 리셋 · 옮기기는 모두 **[Done] 때 반영**함. LCR-01-02 ~ 01-04에서 한 변경은 LCR-01-04 **[Save] 때 반영**하고, 필요 수량 차감과 MS_Confirm_032 · 033으로 바꾼 차례 연결도 함께 반영함. [Add new](LCR-01-03으로)와 [Next](LCR-01-05로)는 이동만 함.
7. 소모품 Trolley 상태는 (없음) · Preparing · Ready · In use · Completed. **Run Start 뒤 In use는 Completed 전까지 유지되고 undocking 불가**. 해당 차례가 아니거나 Preparing이면 도킹되지 않고 Event로 알림 (4-2).
8. 검체 Trolley가 Run 중이어도 소모품 Trolley는 고칠 수 있음(추가 · 제거 · 옮기기). In use Trolley 자체는 다른 차례나 검체용으로 쓸 수 없음. Completed 품목은 Run 중에도 다른 차례에 씀. 부족하면 장비가 Error.

---

## 1. 기본 구조 (고객 정책)

- 검체 Trolley 정보를 장비 제어 시스템으로 보내면, 장비가 **DWP 배치 계획**(DWP 개수 · 진행 순서 · DWP별 소모품 · 시약 종류/수량)을 돌려줌.
- L-IOS는 Rack 개수로 **소모품 Trolley 대수 · 투입 순서 · Trolley별 수량**을 안내함.
- 소모품 Trolley = **배정된 DWP 묶음**. 투입되면 L-IOS가 그 Trolley의 배정 DWP · 장착 소모품을 장비로 보냄.
- 배정된 DWP가 모두 끝나면 **PK/IC 빼고 모두 그 Trolley의 1F로 반환** → 반환 완료 알림 → L-IOS 교체 알림 → 다음 Trolley.
  - PK/IC는 **Run이 끝나야** 돌아옴. PK/IC는 전처리가 모두 끝나고 마지막에 분주하므로, **그 검체 Trolley의 마지막 소모품 Trolley로 반환**되고 마지막 Trolley의 교체 시점은 전처리가 모두 끝날 때가 됨.
- 남은 품목은 그대로 다시 씀: 사용 정보(잔여량 · 사용 횟수)는 L-IOS가 관리하고, 재장착되면 장비로 보냄. Tub는 여분 Cap을 보충해 씀.

## 2. ★ 계획 계산 시점

- 대상
  - 검체 Trolley: 검체 Tray를 Trolley에 넣는 메뉴(Load Tray into Trolley)에서 [Done]한 것
  - STAT Storage: 검체가 들어 있는 것
- **소모품 Trolley 구성 메뉴(Select 팝업)에서 고르는 순간** 계산해 알려 줌. 미리 받아 두지 않음.
- **처음 계산한 결과를 저장**하고, 다시 골라도(Run 중 포함) 저장된 결과를 보여 줌. 검체가 바뀌면 리셋되고, 다시 고를 때 새로 계산함 (5-3). In use 상태에서 필요 수량이 추가되면 그 차례의 필요 수량을 갱신함 (4-2).
- PK/IC · PCR · 소모품 세 흐름은 같은 결과를 씀.

## 3. STAT · 이어서 Run(Continuous Run)

### 3-1. 구성 · 잠금

- STAT용 소모품 Trolley를 따로 구성함 (STAT용 PK/IC도 여기에).
- STAT Storage에 검체를 넣고 소모품을 1개라도 구성한 뒤 검체를 더 넣으면 → 리셋 (5-2 D-1 · D-2)
- STAT Run Start 뒤에는 그 검체가 회수될 때까지 STAT Storage에 검체를 넣을 수 없음 (고객). Load Materials에서 STAT Storage QR을 스캔하면 MS_Alert_037로 막음 (5-2 D-7).

### 3-2. 처리 순서

| STAT Run Start 때 상황 | 순서 |
|---|---|
| 검체 Trolley와 함께 넣고 Run Start | **STAT** → 1 → 2 … |
| Run 중간에 STAT을 넣음 | 1 → 2 → 3 … → **STAT** |
| A 검사 중에 STAT을 넣고, 이어서 새 검체 Trolley B도 Run Start | A의 남은 순번 → **STAT** → B |

- 중간에 넣은 STAT은 기존 검체 Trolley 순번이 다 끝난 뒤 STAT 검체와 STAT 소모품 Trolley를 씀 (장비가 중간 순번 투입을 지원하지 않음)

### 3-3. 새 검체 Trolley로 이어서 Run할 때 (Continuous Run ②)

- 첫 검체 Trolley(A)의 검체가 전처리 장비로 모두 넘어가면 새 검체 Trolley(B)를 넣고 Run Start할 수 있음(POL-LOD-001 규칙 6).
- B에 짝지어진 소모품 Trolley는 **A의 마지막 소모품 Trolley가 다 끝난 뒤** 필요함. A의 마지막 Trolley는 PK/IC를 돌려받아야 하므로 A의 전처리가 모두 끝나야 교체됨(1장). 그때까지 B는 실제 처리는 시작하지 못하고 Run Start된 상태로만 남음.
- 교체 알림에는 어느 검체 Trolley의 몇 번째인지 보여야 함 (예: 「Sample Trolley B의 1st Trolley」).

## 4. 검체 적재 구조 · 소모품 Trolley 구성

### 4-1. 검체가 적재되는 carrier

| carrier | 적재되는 것 |
|---|---|
| Socket | 검체 Tube |
| Tray | 검체 Tube가 적재된 Socket |
| 검체 Trolley | 검체 Socket이 적재된 Tray |
| STAT Storage | 검체 Tube가 적재된 Socket (Tray 없이 Socket을 바로 넣음) |

### 4-2. 소모품 Trolley 구성

- 소모품 Trolley를 구성할 때, 검체 Trolley 또는 STAT Storage에 적재된 항목을 선택함
- DWP 배치 계획에 따라 소모품 Trolley 차례(1st · 2nd …)마다 실어야 할 소모품 · 시약의 종류와 수량을 보여 줌
- 검체 Trolley로 구성한 소모품 Trolley 목록과 STAT으로 구성한 목록은 **섞이지 않음** (진입 경로가 달라 고른 쪽 목록만 노출)
- 적재 순서: (1) 메인 화면에서 소모품 Trolley 적재 선택 → (2) 검체 Trolley 또는 STAT 선택 팝업(LI-TSS-PSI-01) → (3) 소모품 Trolley 차례 선택(LCR-01-01) → (4) Trolley 스캔(LCR-01-02) → (5) Tray 스캔(LCR-01-03) → (6) 소모품 · 시약 스캔과 Tray slot 스캔(LCR-01-04) → (7) 적재한 Tray 스캔과 Trolley floor 스캔(LCR-01-05)
- PK/IC: 모든 차례 Trolley floor에 적재 가능. 그 차례를 구성할 때 Required Quantity 영역에 필요한 PK/IC Tube를 보여 줌(장비 알고리즘이 차례별 수량을 줘야 함). 필요 수량이 0인 차례는 PK/IC 행을 보이지 않음

**상태**

| 상태 | 정해지는 때 |
|---|---|
| (없음) | 아직 적재하지 않음, 또는 리셋됨 |
| Preparing | 적재를 시작했지만 Ready 조건을 다 채우지 못한 상태: LCR-01-04 [Save]로 저장한 뒤 나감 · LCR-01-05에서 [Done] 없이 나감 · LCR-01-05에서 필요 수량을 floor에 모두 적재하지 않거나 1F에 빈 Tray 없이 [Done] · Ready 차례의 Tray나 소모품/시약이 빠져 필요 수량이 모자람 (다른 차례나 검체용으로 옮긴 경우 등) |
| Ready | 필요 수량을 모두 floor에 적재하고 1F에 빈 Tray를 적재한 뒤 LCR-01-05 [Done]. 투입 대기 |
| In use | 장비에 도킹됨 (Ready → In use). **Run Start 뒤에는 Completed 전까지 undocking 불가.** Run Start 전에 undocking하면 필요 수량을 모두 채운 경우 Ready, 모자라면 Preparing |
| Completed | 배정된 DWP가 끝나고 반환됨. 품목이 남아도 Completed |

**도킹**

- 해당 차례가 아니거나 Preparing인 소모품 Trolley는 **도킹되지 않음**. 도킹을 시도하는 순간 장비가 Event로 알리고, 상태는 그대로 유지
- **Unlock ≠ Undocking**: Lock · Unlock은 Door 컨트롤. Door를 Unlock해 모듈이 Paused여도 도킹과 In use는 그대로
- [Run] 조건은 POL-SMP-007을 따름. 위 Event는 Run 조건과 별개로 옴
- 소모품 · 시약이 부족하면 장비가 Event(Error)로 알리고, 그때 추가 적재함
- Run 중에도 소모품 Trolley는 고칠 수 있음(추가 · 제거 · 옮기기). 불량 · 바코드 인식 실패로 더 넣어야 할 때도 같음
- 반환 위치: 돌아온 품목은 1F Tray slot 순서대로 놓임 (A1, A2 …, Tray 위치값 기준)
- Completed가 된 때는 장비가 L-IOS에 알려 줌. L-IOS는 그것으로 배지를 바꿈

**차례 선택 (LCR-01-01)**

- 각 Trolley 목록의 **[Set up]** 버튼으로 선택해 LCR-01-02로 이동 (목록 영역 선택으로는 이동하지 않음).
- Completed: [Set up] 미노출
- 도킹되지 않은 Ready · Preparing · 상태 없음: 항상 활성화 (Run 중 다음 차례 채우기 포함)
- 도킹된 차례(In use): 소모품 Trolley 모듈(Consumable Storage) 상태로 가름

| 모듈 상태 | [Set up] |
|---|---|
| Running · Pausing · Initializing · Stopping | 비활성화 (움직이는 중) |
| Not Initialized · Ready · Paused · Error | 활성화. 고장 Error, 연결 끊김 · 시스템 오류도 Error로 봄 |

**필요 수량 (Required Quantity)**

| 화면 | 노출 |
|---|---|
| LCR-01-01 | 적재되지 않은 항목 · 수량만. In use에서 필요 수량이 추가되면 갱신 |
| LCR-01-04 · (없음) · Preparing · Ready | 적재 수량 / 필요 수량 |
| LCR-01-04 · In use | 영역 · 타이틀만. 필요 수량이 추가되면 추가된 항목만 (예: 0 ea / 192 ea (2 racks)) |

- 차감 시점: LCR-01-04의 **[Save]**

**다른 차례의 소모품 Trolley를 스캔할 때 (LCR-01-02)**

- 다른 차례 = 다른 검체 Trolley의 차례 + 같은 검체 Trolley의 다른 차례 (예: 1st를 구성하면서 2nd에 구성된 Trolley 스캔)

| 스캔한 Trolley | 동작 |
|---|---|
| 선택한 차례에 구성 중이거나 연결 없음 | Confirm 없이 진행 (도킹된 자기 차례 Trolley 포함) |
| 선택한 차례에 이미 구성된 소모품 Trolley(Preparing · Ready · In use)가 있는데 다른 Trolley | 막음 (MS_Alert_042). 다른 팝업과 함께 해당되면 MS_Alert_042만 노출. Preparing · Ready는 [Reset]한 뒤 다른 Trolley로 구성 |
| 다른 차례의 Preparing · Ready | 어느 검체 Trolley의 몇 번째 차례인지 알리고 옮길지 물음 (MS_Confirm_033) |
| 다른 차례의 Completed | 이어서 쓸지, 위치값을 지울지 물음 (MS_Confirm_032 [Continue] / [Reset] / [X]). 어느 쪽이든 이전 차례 연결은 풀리고 잔여 수량은 유지 |
| 다른 차례의 In use | 막음 (MS_Alert_041) |

- 032 · 033으로 바꾼 연결은 LCR-01-04 [Save] 때 반영
- 다른 차례로 연결한 뒤 이전 차례: Completed는 Completed 유지, Preparing · Ready는 (없음)으로 변경
- In use 소모품 Trolley는 검체 적재 화면(SAM-03-01 · 03-03)에서 스캔해도 MS_Alert_041로 막음

**도킹된 차례에서 할 수 있는 것**

- 추가 · 제거 · 옮기기 모두 가능. 필요 수량을 못 채우면 LCR-01-04 [Next] 비활성화. LCR-01-05에서는 저장한 Tray를 floor에 모두 적재하지 않아도 [Done] 가능
- [Save], [Next], [Done]을 눌러도 배지는 **In use** 유지
- 작업 중 Lock해 Running으로 돌아가도 막지 않고 [Save], [Done]을 반영함. 실물과 데이터가 어긋나면 장비가 Error → Error 상태에서 다시 들어가 고침

## 5. 검체가 바뀔 때 · 소모품 Trolley 리셋

### 5-1. 기본 규칙

- 검체 항목을 추가 · 변경 · 제거하면 구성된 소모품 Trolley를 모두 리셋
  - 변경 = 옮기기 · slot · floor 교체, 같은 Trolley 안 층 이동 포함
  - 검체 Trolley · STAT Storage 자체를 [Remove]해도 리셋
  - 용도 바꾸기(검체 Tray · Trolley를 소모품용으로)도 리셋. 그 안의 검체는 연결이 풀려 검체 Trolley에서 빠짐
  - STAT Storage도 같은 규칙
- 리셋 조건 = 검체 Trolley · STAT이 **Run Start 전(Batch ID 없음)**
  - 소모품 Trolley 상태와 관계없이 리셋. **예외: 도킹된 In use도 리셋** ([Reset] 버튼은 In use 리셋 불가, 5-6). In use는 In use로 유지되고 내용만 비워짐(사실상 빈 Trolley) (5-3)
  - 장비에 장착돼 있어도 Run Start 전이면 수정 가능
  - Run Start 전에는 Completed가 생길 수 없음
- **Batch ID가 있으면 검체 수정 불가** (X-0)
  - Run Start를 누르면 Batch ID가 생김. 앞 작업 때문에 대기 중이어도 같음
  - Sample Storage가 Paused면 검체 Trolley를 빼낼 수 있지만, Batch ID가 있어 수정 불가
- 리셋 범위: 소모품 Trolley에 적재된 것 모두(소모품 · PK/IC · PCR의 검체 Trolley 몫), 모든 차례, 차례와 Trolley Name 연결(In use는 연결 유지)
  - 유지: PK/IC Tube ↔ Socket, PCR Box ↔ Socket, Standard Tube · Tub 관계. 다시 구성할 때 Socket을 스캔하면 새 몫으로 카운팅 (Tube · Box는 다시 스캔하지 않음)
  - Completed 잔여를 실어 구성한 소모품 Trolley도 똑같이 리셋
- 「구성 있음」 = 그 검체 Trolley · STAT Storage에 연결된 소모품 Trolley가 있음 (Preparing 포함). 리셋으로 비워진 In use는 다시 적재하기 전까지 「구성 없음」
- 동시 작업 없음: MS는 한 PC에서만 작업

**리셋 Confirm**

- **처음 한 번만** 묻고, 마지막 화면 [Done] 때 반영 (LCR은 LCR-01-04 [Save] 때). 그전에 메뉴를 벗어나면 아무것도 반영 안 됨
  - 예: 검체 Trolley A의 Socket에 Tube 5개 추가 → 첫 Tube 때만 물음
  - 다른 쪽(B)의 소모품 Trolley가 새로 걸리면 다시 물음
- 기존 Confirm과 같이 걸리면 MS_Confirm_031만 노출. 구성 없으면 기존 Confirm 노출
- 취소하면 스캔 취소, 현재 화면 유지

### 5-2. 시나리오

결과 칸의 「리셋」 = 안내(Confirm) → 동의하면 진행 → [Done] 때 구성 있는 쪽의 **소모품 Trolley** 리셋 (검체 Trolley가 리셋되는 것이 아님).

- 「A쪽」 = 옮기기 전 검체에 구성된 소모품 Trolley, 「받는 쪽」 = 받는 carrier에 구성된 소모품 Trolley

| No | carrier | 동작 | 상황 | 안내 시점 | 결과 |
|---|---|---|---|---|---|
| S-1 | Socket | 추가 | 구성 있는 검체 Trolley의 Socket에 새 Tube를 꽂음 | Socket 스캔 (SAM-01-02) | 리셋 (그 검체 Trolley에 구성된 소모품 Trolley) |
| S-2 | Socket | 변경 | 구성 있는 쪽 Tube를 다른 Socket으로 옮김 | A쪽: 옮길 Tube 스캔 / 받는 쪽: Socket 스캔 | 받는 쪽 구성 없음: 리셋 (A쪽) / 받는 쪽 구성 있음: 리셋 (A쪽 + 받는 쪽) |
| S-3 | Socket | 변경 | 구성 없는 쪽 Tube를 구성 있는 쪽 Socket으로 옮겨 옴 | Socket 스캔 (SAM-01-02) | 리셋 (받는 쪽) |
| S-4 | Socket | 제거 | 구성 있는 쪽 Socket에서 Tube [Remove] | [Remove] | 리셋 (그 검체 Trolley에 구성된 소모품 Trolley) |
| T-1 | Tray | 추가 | 구성 있는 쪽 Tray 빈 slot에 새 Socket을 넣음 | 넣는 Socket 스캔 | 리셋 (그 검체 Trolley에 구성된 소모품 Trolley) |
| T-2 | Tray | 변경 | 구성 있는 쪽 Socket을 다른 Tray로 옮김 | 옮길 Socket 스캔 | 받는 쪽 구성 없음: 리셋 (A쪽) / 받는 쪽 구성 있음: 리셋 (A쪽 + 받는 쪽) |
| T-3 | Tray | 변경 | 구성 없는 쪽 Socket을 구성 있는 쪽 Tray로 옮겨 옴 | 옮길 Socket 스캔 | 리셋 (받는 쪽) |
| T-4 | Tray | 변경 | 구성 있는 쪽 Tray slot에 다른 Socket을 넣어 기존 Socket이 빠짐 | 넣는 Socket 스캔 | 리셋 (빠지는 쪽 · 받는 쪽 중 구성 있는 쪽 모두) |
| T-5 | Tray | 제거 | 구성 있는 쪽 Tray에서 Socket [Remove] | [Remove] | 리셋 (그 검체 Trolley에 구성된 소모품 Trolley) |
| R-1 | 검체 Trolley | 추가 | 구성 있는 검체 Trolley의 빈 floor에 새 Tray를 넣음 | 넣는 Tray 스캔 | 리셋 (그 검체 Trolley에 구성된 소모품 Trolley) |
| R-2 | 검체 Trolley | 변경 | 구성 있는 쪽 Tray를 다른 검체 Trolley로 옮김 | 옮길 Tray 스캔 | 받는 쪽 구성 없음: 리셋 (A쪽) / 받는 쪽 구성 있음: 리셋 (A쪽 + 받는 쪽) |
| R-3 | 검체 Trolley | 변경 | 구성 없는 검체 Trolley의 Tray를 구성 있는 쪽으로 옮겨 옴 | 옮길 Tray 스캔 | 리셋 (받는 쪽) |
| R-4 | 검체 Trolley | 변경 | 구성 있는 검체 Trolley floor에 다른 Tray를 넣어 기존 Tray가 빠짐 | 넣는 Tray 스캔 | 리셋 (빠지는 쪽 · 받는 쪽 중 구성 있는 쪽 모두) |
| R-5 | 검체 Trolley | 변경 | 같은 검체 Trolley 안에서 층만 옮김 | 옮길 Tray 스캔 | 리셋 (그 검체 Trolley에 구성된 소모품 Trolley) |
| R-6 | 검체 Trolley | 제거 | 구성 있는 검체 Trolley에서 Tray [Remove] | [Remove] | 리셋 (그 검체 Trolley에 구성된 소모품 Trolley) |
| R-7 | 검체 Tray · Trolley | 변경 | 구성 있는 검체 Tray · Trolley를 소모품용으로 바꿔 씀 | 바꿔 쓸 Tray · Trolley 스캔 (MS_Confirm_031만 노출) | 리셋 (그 검체 Trolley에 구성된 소모품 Trolley). 그 Tray · Trolley에 있던 검체 Socket · Tray는 연결이 풀려 검체 Trolley에서 빠짐 |
| R-8 | 검체 Trolley | 제거 | 구성 있는 검체 Trolley 자체를 [Remove] | [Remove] | 리셋 (그 검체 Trolley에 구성된 소모품 Trolley) |
| D-1 | STAT Storage | 추가 | 구성 있는 STAT Storage에 새 Socket을 넣음 | 넣는 Socket 스캔 | 리셋 (STAT용 소모품 Trolley) |
| D-2 | STAT Storage | 추가 | 구성 있는 STAT Storage의 Socket에 새 Tube를 꽂음 | Socket 스캔 (SAM-01-02) | 리셋 (STAT용 소모품 Trolley) |
| D-3 | STAT Storage | 변경 | 검체 Tray의 Socket을 STAT Storage로 옮김 | 옮길 Socket 스캔 | 구성 없음: MS_Confirm_004 / 구성 있음: MS_Confirm_031만 노출 (검체 Trolley · STAT 중 구성 있는 쪽 모두) |
| D-4 | STAT Storage | 변경 | STAT Storage의 Socket을 검체 Tray로 옮김 | 옮길 Socket 스캔 | 리셋 (STAT · 검체 Trolley 중 구성 있는 쪽 모두) |
| D-5 | STAT Storage | 제거 | 구성 있는 STAT Storage에서 Socket [Remove] | [Remove] | 리셋 (STAT용 소모품 Trolley) |
| D-6 | STAT Storage | 제거 | 구성 있는 STAT Storage의 Socket에서 Tube [Remove] | [Remove] | 리셋 (STAT용 소모품 Trolley) |
| D-7 | STAT Storage | 모두 | STAT Run Start 뒤 Load Materials에서 STAT Storage QR 스캔 | - | 불가, MS_Alert_037 (투입된 검체가 모두 반환되기 전까지) |
| D-8 | STAT Storage | 제거 | 구성 있는 STAT Storage 자체를 [Remove] (Run Start 전) | [Remove] | 리셋 (STAT용 소모품 Trolley) |
| X-0 | 모든 carrier | 모두 | Batch ID가 있는 검체 Trolley(running 중 · 앞 작업 때문에 대기 중 · Sample Storage paused로 빼냄)의 Tube · Socket · Tray · Trolley를 스캔 | 스캔 | 수정 불가, MS_Alert_036. In use · Completed 소모품 Trolley는 리셋 안 됨 |
| X-1 | 모든 carrier | 모두 | 장비에 장착됨, Run Start 전 (Batch ID 없음) | S · T · R · D 행과 같음 | 수정 가능, 리셋. In use는 유지 (5-3) |
| N-1 | 모든 carrier | 모두 | 양쪽 모두 구성 없음 | - | 리셋 없음. 기존 Confirm 노출 |

### 5-3. 리셋 뒤

- 리셋된 소모품 Trolley는 상태 없음(빈 Trolley)으로 돌아감. 단, 이미 도킹된 Trolley는 **In use를 유지**하고 내용만 비워짐
  - 검체 Trolley · STAT Storage와의 연결, Trolley Name 표시가 사라짐 (In use는 유지)
  - 실물(소모품 · PK/IC · PCR)은 실려 있어도 데이터는 비어 있음
- 사용자는 검체 항목을 선택해 소모품 Trolley 상태값으로 리셋을 확인
- Select 팝업에서 다시 고르면 새 계획으로 차례가 새로 생김 (괄호 없이 차례만)
- 리셋 전에 실려 있던 Rack · Socket을 다시 스캔하면 새 차례 몫으로 카운팅
- 도킹된 채로 리셋된 경우는 따로 막지 않음. [Run] 조건은 POL-SMP-007을 따르고, 소모품/시약이 부족하면 장비 Event(Error)가 뜬 뒤 추가 적재함
- 다시 구성하지 않은 소모품 Trolley는 해당 차례가 아니므로 도킹되지 않음 (Event)

### 5-4. PCR 리셋 · 새 기능 「IC ↔ PCR Lot 찾기」

**PCR 리셋**
- 끊는 것은 **PCR socket과 검체 Trolley · STAT의 연결(몫)**뿐이고, PCR socket과 그 안 PCR Box의 관계는 유지
- 다시 쓰려면 Load PCR Reagents에서 다른 검체 Trolley · STAT을 고르고 끊긴 PCR socket을 스캔한 뒤 바로 [Done]. 스캔한 것이 그 수량에 더해짐
- 끊긴 PCR socket이 Cold Storage 안에 있으면 Load Materials(LI-TSS-DXI-06)에서 [Remove]한 뒤 꺼내 Load PCR Reagents에서 스캔 → [Done] → 다시 Cold Storage에 적재

**IC ↔ PCR Lot 찾기**

리셋 뒤 IC Tube와 같은 Lot의 PCR socket을 찾아 주는 팝업.

1. IC Tube를 스캔 → IC와 Lot으로 묶인 PCR 시약이 폐기됐는지 봄
   - 폐기(폐기 처리 · 만료 · 0 rxns · 최대 사용 횟수 충족)면: IC를 쓸 수 없다고 안내
   - 폐기가 아니고 Cold Storage 안에 있으면: Cold Storage 위치값을 보여 줌
   - 폐기가 아니고 Cold Storage 안에 없으면: (2)로 유도
   - PCR Box가 PCR socket에 담기지 않았으면: Lot grouping된 항목이 없다고 안내
2. PCR socket을 스캔
   - 그 socket의 A 또는 B에 같은 Lot의 PCR Box가 있으면: A 또는 B에 있다고 안내
   - 다른 Lot의 PCR Box만 있으면: IC Tube와 페어링된 PCR 시약이 아니라고 안내
   - 빈 socket이면: 위와 **다르게** 안내

- 들어가는 곳: Group Lots(LI-TSS-LTG), Load PK/IC Tubes(LI-TSS-PSI-PKI), Load PCR Reagents(LI-TSS-PSI-LPR)
- 정할 것
  - Socket에 Tube Cap만 꽂혀 있는 경우 무엇을 보여 줄지
  - 각 메뉴에서 여는 위치(버튼 · 화면), 화면 · 문구 · Alert ID

### 5-5. Protocol Setting · Policy Setting 수정 조건

- 장비 통합 상태가 Not Initialized 또는 Ready이고 **소모품 구성이 없을 때만** 수정 가능
- Completed와 리셋으로 비워진 In use는 소모품 구성으로 보지 않음

### 5-6. 소모품 Trolley 개별 리셋 (LCR-01-01 [Reset])

- 각 Trolley 목록의 [Reset] ([Set up] 좌측) → MS_Confirm_034 → 바로 리셋. 리셋 범위는 검체 항목 변경 때와 같음 (5-1)

| 상태 | [Reset] | 리셋 뒤 |
|---|---|---|
| (없음) · Completed | 미노출 | - |
| In use | 비활성화 | - |
| Preparing · Ready | 활성화 | Trolley Name · Status 미노출, 해당 차례의 필요 수량 업데이트 |

- 장비 통합 상태와 관계없이 Trolley 상태로만 정함
- In use Trolley를 리셋하려면 Run Start 전에 undocking해 Ready · Preparing으로 바꿔야 함. Run Start 뒤에는 undocking할 수 없어 리셋 불가

## 6. STAT Storage

- LI-TSS-PSI-01의 **STAT 탭**에 **한 행**으로 노출. Location은 「STAT Storage」 고정
  - 노출 조건: STAT 검체가 있고 모두 반환되기 전 (Run Start 뒤 포함)
  - Setup Date/Time: LI-TSS-DXI-01 [Done] 시각 (Storage를 닫은 것 포함). 변경 없이 닫으면 바뀌지 않음
- STAT용 소모품 Trolley도 DWP 계획대로 여러 대 가능. 차례(1st · 2nd …) 선택과 적재는 검체 Trolley와 같음 (4-2)
- STAT 묶음은 한 번에 하나뿐. 내부에서는 STAT 묶음 ID로 구분 (첫 Socket을 넣을 때 생성, Run Start 뒤 Batch ID와 연결, Run이 끝나 연결이 풀리면 닫음)
- STAT Storage 칸 수: 단디메카 4, 로체시스템즈 3
- Run이 끝나도 소모품 Trolley는 리셋되지 않음 (검체 Trolley도 같음)
  - 다 쓴 품목만 시스템이 Rack → Tray → Trolley 순으로 자동 리셋. 모두 다 쓰면 빈 Trolley가 됨
  - 남은 품목은 Trolley · Tray 위치값을 유지하고, 다른 Trolley에 다시 스캔하면 새 몫으로 카운팅

## 7. DX 적재

- 쓰고 돌아온 항목을 다시 장착할 수 있는 것은 MB Tube · Buffer Cartridge · PCR 시약 3가지뿐
  - MB Tube: 최대 사용 횟수 10회. 넘으면 장비가 자동 폐기
  - Buffer Cartridge Tub: Cap을 보충한 뒤 [Confirm]으로 기록. 최대 사용 횟수 10회
  - PCR 시약: 최대 사용 횟수 3회, Expiration Date 확인
- 그 외 항목은 신규만 장착할 수 있고, 이미 쓴 항목을 스캔하면 MS_Alert_038로 막음
  - 판단: 낱개 · Rack · 박스 바코드(`glossary/consumables.csv`)와 사용 이력
  - Sealing Film은 제외. MM Tube는 PCR 시약과 같이 봄
- Tip: 버퍼 공간으로 옮겨도 다 쓰고 폐기될 때까지 원래 적재 칸을 점유함

## 8. 화면별 정의 (CID별)

> 「구성 있음」 = 소모품 Trolley가 구성된 검체 Trolley · STAT Storage

### 8-1. 검체 적재

| 화면 | 항목 | 정의 |
|---|---|---|
| SAM-01-01 · 01-03 · 01-04 | 다른 socket에 적재된 Sample 스캔 | 구성 없음: MS_Confirm_001 / 구성 있음: MS_Confirm_031 |
| SAM-01-01 · 01-03 · 01-04 | Batch ID가 있는 검체 Trolley의 Sample 스캔 | MS_Alert_036 |
| SAM-01-02 | 구성 있는 socket 스캔 | MS_Confirm_031 |
| SAM-01-02 | Batch ID가 있는 검체 Trolley의 socket 스캔 | MS_Alert_036 |
| SAM-01-03 | 구성 있는 socket에 Tube를 이어서 추가 | 다시 묻지 않음 (01-02에서 동의) |
| SAM-02-01 · 02-03 | Batch ID가 있는 검체 Trolley의 Tray 스캔 | MS_Alert_036 |
| SAM-02-02 | 이미 Tray 또는 STAT Storage에 적재된 socket 스캔 | 구성 없음: MS_Confirm_004 / 구성 있음: MS_Confirm_031 |
| SAM-02-02 | socket이 있는 slot 스캔 | 구성 없음: MS_Confirm_005 / 구성 있음: MS_Confirm_031 |
| SAM-02-02 | 구성 있는 Tray에 새 socket 스캔 | MS_Confirm_031 |
| SAM-02-02 | Batch ID가 있는 검체 Trolley의 socket 스캔 | MS_Alert_036 |
| SAM-03-01 · 03-03 | 소모품 Trolley 스캔 | MS_Confirm_006. 사용 중(In use)이면 MS_Alert_041 |
| SAM-03-01 · 03-03 | Batch ID가 있는 검체 Trolley 스캔 (Sample Storage에서 꺼낸 것 포함) | MS_Alert_036 |
| SAM-03-02 | 이미 Trolley에 적재된 Tray 스캔 | 구성 없음: MS_Confirm_007 / 구성 있음: MS_Confirm_031 (같은 Trolley 안 층 이동 포함) |
| SAM-03-02 | Tray가 있는 floor 스캔 | 구성 없음: MS_Confirm_008 / 구성 있음: MS_Confirm_031 |
| SAM-03-02 | 구성 있는 검체 Trolley에 새 Tray 스캔 | MS_Confirm_031 |
| SAM-03-02 | Batch ID가 있는 검체 Trolley의 Tray 스캔 | MS_Alert_036 |
| SAM-01-03 · 02-02 · 03-02 | [Remove] | 구성 있음: MS_Confirm_031 → [OK] 시 LI-TSS-CMP-01 / 구성 없음: LI-TSS-CMP-01 |
| SAM-01-03 · 02-02 · 03-02 | [Done] | 적재 1개 이상이면 활성화 (0개면 비활성화, DXI-01과 다름). 데이터 저장 & 동의한 소모품 Trolley 리셋 반영 |

### 8-2. Select 팝업 · 소모품 구성

| 화면 | 항목 | 정의 |
|---|---|---|
| PSI-01 | Tab | Sample Trolley 탭(디폴트) · STAT 탭 (6장) |
| PSI-01 | [Select] | Run Start(Batch ID 생성)한 Trolley도 선택 가능. STAT 검체가 없으면 STAT 탭에서 비활성화 |
| LCR-01-01 | 필요 수량 | 적재되지 않은 항목 · 수량만 노출 (4-2) |
| LCR-01-01 | Trolley 차례 Dropdown | All(디폴트) · 1st Trolley · 2nd Trolley … |
| LCR-01-01 | Choose the trolley to load | 차례를 투입 순서대로 노출. LCR-01-05 [Done] 뒤 Trolley Name + 상태 배지 |
| LCR-01-01 | [Reset] | MS_Confirm_034 (5-6) |
| LCR-01-01 | [Set up] | 선택한 차례의 LCR-01-02로 이동 (4-2) |
| LCR-01-02 | 검체 적재 trolley 스캔 | 구성 없음: MS_Confirm_012 / 구성 있음: MS_Confirm_031 |
| LCR-01-02 | PSI-01에서 선택한 검체 Trolley 스캔 | MS_Alert_001로 막음 (MS_Confirm_012 · 031 미노출) |
| LCR-01-02 | 다른 차례의 소모품 Trolley 스캔 | 4-2 표 |
| LCR-01-03 | 검체 적재 tray 스캔 | 구성 없음: MS_Confirm_009 / 구성 있음: MS_Confirm_031 |
| LCR-01-03 | 다른 차례(같은 검체 Trolley의 다른 차례 포함) 몫 소모품 Tray 스캔 | MS_Confirm_026. 이전 차례가 Ready이고 필요 수량이 모자라면 Preparing으로 변경. 리셋으로 연결이 끊긴 Tray, Completed된 소모품 Trolley의 Tray, MS_Confirm_032 · 033으로 연결한 Trolley의 Tray는 026 미노출 |
| LCR-01-03 | 잔여 항목이 적재된 Tray 스캔 | 적재된 만큼 slot 점유 & 선택한 Trolley 몫으로 카운팅 |
| LCR-01-03 | 저장한 Tray가 5개인 차례에서 다른 Tray 스캔 | MS_Alert_043. 다른 팝업과 함께 해당되면 MS_Alert_043만 노출 |
| LCR-01-04 · 01-04-01 | 필요 항목 외 소모품/시약 스캔 | MS_Alert_040. 이어서 쓰는 Trolley의 잔여 항목이 필요 항목 외면 「적재 수량 / -」 표기 |
| LCR-01-04 | Required Quantity | LCR-01-01에서 선택한 차례의 필요 수량을 노출. 필요 수량을 채운 항목은 회색 & 체크 아이콘 노출 |
| LCR-01-04 | [Add new] | LCR-01-03으로 이동만 함 (저장 안 함). 새 Tray를 저장하기 전, 추가 · 제거 등 수정하고 [Save]를 누르기 전 (저장된 Tray를 수정하지 않았으면 활성화), 5번째 Tray를 구성하고 [Save]를 누른 뒤에는 비활성화. Trolley당 Tray는 최대 5개 |
| LCR-01-04 | [Save] | 저장하지 않은 변경 사항이 있으면 활성화. Tray & 하위 데이터 저장, 필요 수량 차감, 현재 화면 유지 & MS_Toast_006 |
| LCR-01-04 | [Next] | 필요 수량을 모두 채우면 활성화. 추가, 제거 등 수정하면 [Save]를 눌러야 활성화 (이미 저장된 차례에 다시 들어와 수정하지 않았으면 바로 활성화). LCR-01-05로 이동만 함 (저장 안 함) |
| LCR-01-05 | Tray 스캔 | LCR-01-03에서 스캔한 Tray만 적재 가능 (이전에 [Save]로 저장한 해당 차례의 Tray 포함). 소모품/시약이 적재된 그 외 Tray는 MS_Alert_001. 빈 Tray는 1F에 적재 가능 |
| LCR-01-05 | 적재한 Tray 개수 | 이미 floor에 적재된 Tray가 있는 Trolley는 적재된 개수부터 노출 (예: 4/6) |
| LCR-01-05 | 이어서 쓰는 Trolley | 이미 적재된 2F~6F Tray는 최대 5개에 포함, 1F Tray는 미포함. 1F에 소모품/시약이 적재된 Tray(반환된 Tray)가 있으면 빈 Tray로 교체해야 Ready (1F 스캔 시 MS_Confirm_008). 교체하지 않고 [Done]하면 Preparing. 뺀 Tray는 2F~6F에 적재할 수 있고, 이때 5개에 포함 |
| LCR-01-05 | [Remove] | 적재된 Trolley floor 수가 1개 이상이면 활성화 |
| LCR-01-05 | [Done] | Tray를 1개 이상 적재하면 활성화 (필요 수량을 floor에 모두 적재하지 않아도 가능). 저장 뒤 상태는 필요 수량을 floor에 모두 적재하고 1F에 빈 Tray를 적재했으면 Ready, 하나라도 모자라면 Preparing, 도킹된 Trolley는 In use 유지. LCR-01-01로 이동하고 새로 Ready가 된 경우만 MS_Toast_008 |
| PKI-02 · 04, LPR-02 · 04 | 다른 검체 Trolley나 STAT 몫 socket 스캔 | MS_Confirm_026. 리셋으로 연결이 끊긴 socket은 026 없이 새 몫으로 카운팅하고, 적재된 Tube · Box는 다시 스캔하지 않음 |
| PKI-03, LPR-03 | 필요 항목 외 PK/IC Tube · PCR Box 스캔 | MS_Alert_040. 026으로 옮겨 온 socket의 잔여 항목이 필요 항목 외면 「NN/-」 표기 |
| LTG-02-01 · 02-03 | Lot grouping 완료한 PCR Box 재스캔 | 구성품이 모두 미사용: MS_Confirm_030 / 1개 이상 사용(Used Counts 1 이상): MS_Alert_039 |

### 8-3. Load Materials (STAT · DX)

| 화면 | 항목 | 정의 |
|---|---|---|
| DXI | STAT Run Start 뒤 STAT 검체가 모두 반환되기 전 STAT Storage QR 스캔 | MS_Alert_037 |
| DXI-01 | 검체 Tray에 적재된 socket 스캔 | 구성 없음: MS_Confirm_004 / 구성 있음: MS_Confirm_031 |
| DXI-01 | 구성 있는 STAT Storage에 새 socket 스캔 | MS_Confirm_031 |
| DXI-01 | [Remove] | 구성 있음: MS_Confirm_031 → [OK] 시 LI-TSS-CMP-01 / 구성 없음: LI-TSS-CMP-01 |
| DXI-01 | [Done] | 변경 사항이 있으면 활성화 (적재된 STAT이 0개여도). 데이터 저장 & 동의한 STAT용 소모품 Trolley 리셋 반영 & Setup Date/Time 갱신 |
| DXI-02 | 이미 쓴 DWP · Spin Tip 스캔 | MS_Alert_038 |
| DXI-05 | 이미 쓴 Tip · PCR Plate 스캔 | MS_Alert_038 |

## 9. 새 팝업 · 열린 것

### 9-1. 새 팝업

| ID | 쓰는 때 | 쓰는 화면 |
|---|---|---|
| MS_Confirm_031 | 소모품 Trolley가 구성된 검체 항목을 추가 · 제거 · 이동할 때. STAT이면 Trolley 이름 자리에 STAT Storage로 노출 | SAM-01-01 ~ 04 · 02-02 · 03-02, LCR-01-02 · 01-03, DXI-01 |
| MS_Confirm_032 | 사용 완료(Completed)된 소모품 Trolley 스캔. STAT이면 Trolley 이름 자리에 STAT Storage로 노출 | LCR-01-02 |
| MS_Confirm_033 | 다른 차례의 Preparing · Ready 소모품 Trolley 스캔. STAT이면 Trolley 이름 자리에 STAT Storage로 노출 | LCR-01-02 |
| MS_Confirm_034 | 소모품 Trolley 목록의 [Reset] 선택 | LCR-01-01 |
| MS_Alert_036 | Run Start(Batch ID 생성)한 검체 Trolley의 Tube · Socket · Tray · Trolley 스캔 | SAM-01-01 ~ 03-03 |
| MS_Alert_037 | STAT Run Start 뒤 STAT 검체가 모두 반환되기 전 STAT Storage 스캔 | DXI |
| MS_Alert_038 | 이미 사용한 DWP · Spin Tip · Tip · PCR Plate 스캔 | DXI-02 · 05 |
| MS_Alert_039 | Lot 구성을 완료했고, 구성품을 1개 이상 사용한 PCR Box 스캔 | LTG-02-01 · 02-03 |
| MS_Alert_040 | 필요 항목 외 소모품/시약 스캔 | LCR-01-04 · 01-04-01, PKI-03, LPR-03 |
| MS_Alert_041 | 사용 중(In use)인 소모품 Trolley를 다른 차례에 구성하거나 검체 Trolley로 쓰려고 스캔 | LCR-01-02, SAM-03-01 · 03-03 |
| MS_Alert_042 | 이미 소모품 Trolley가 구성된 차례에서 다른 Trolley 스캔 | LCR-01-02 |
| MS_Alert_043 | 저장한 Tray가 5개인 차례에서 다른 Tray 스캔 | LCR-01-03 |

- 도킹 불가 · 부족 · 교체 알림은 장비가 만드는 Event (UX에서 문구를 정하지 않음)

### 9-2. 열린 것

| 누구 | 내용 |
|---|---|
| 장비사 (현업이 협의) | PCR 리셋 · IC ↔ PCR Lot 찾기 (5-4, 「정할 것」 포함) |
| 고객 | ~~새 검체 Trolley로 이어서 Run할 때, 고객은 지금 도킹된 소모품 Trolley의 소모품으로 이어 간다고 생각함 (3-3)~~ → 끝 (2026-12-24 · 서보경): A 마지막 소모품 Trolley(PK/IC) · STAT 뒤 B 투입 확정 (DS-0068) |

## 10. 정책서 변경 항목

> 최종 정책 협의 뒤 정책서에 반영함.

### 10-1. STAT

| No | 정책서 | 지금 정책서 | 바꿀 내용 |
|---|---|---|---|
| 1 | POL-SMP-008 요약 · 규칙 1 | 지금 돌고 있는 소모품 Trolley까지 마친 뒤 STAT, 그다음 남은 순번 (예: 1 → 2 → STAT → 3 → 4) | 기존 검체 Trolley 순번이 다 끝난 뒤 마지막 순번에 진행. 이어서 Run Start한 새 검체 Trolley보다는 STAT이 먼저. 함께 Run Start하면 STAT 먼저 |
| 2 | POL-LOD-003 요약 · 규칙 2 | 지금 돌고 있는 소모품 Trolley까지 마친 뒤 STAT, 그다음 남은 순번 (예: 1 → 2 → STAT → 3 → 4) | 1번과 같음 |
| 3 | `modules/sample-pretreatment.md` 규칙 2 · 3 | 지금 돌고 있는 소모품 Trolley까지 마친 뒤 STAT, 그다음 남은 순번 (예: 1 → 2 → STAT → 3 → 4). 넣은 칸은 돌아올 때까지 비워 둠 | 1번 · 4번과 같음 |
| 4 | POL-LOD-003 규칙 4 · 질문 2 · 3 | Rack을 넣은 칸은 돌아올 때까지 다른 Rack을 넣을 수 없음 | 삭제 (논리적 점유). DXI-01에서 MS_Alert_028도 뺌 |
| 5 | POL-MAT-006 규칙 10 | Setup Date/Time은 검체 Trolley [Done] 시각 | STAT Storage는 DXI-01 [Done] 시각(Storage를 닫은 것 포함) 추가 |
| 6 | POL-MAT-003 규칙 12, POL-LOD-002 규칙 5 | Load Materials는 Confirm을 쓰지 않음 | STAT Storage(DXI-01)는 예외로 MS_Confirm_004 · 031을 씀 |
| 7 | DS-0068 5) · 2026-12-24 결정 | 12-23 「맨 마지막 순번」을 거두고 1 → 2 → STAT → 3 → 4 | 1번 내용으로 변경 |

### 10-2. 도킹 · 상태

| No | 정책서 | 지금 정책서 | 바꿀 내용 |
|---|---|---|---|
| 8 | POL-LOD-001 요약 · 규칙 4, `modules/consumable-storage.md` 규칙 2 | 배정된 DWP가 끝나면 반환 · 교체 알림. undocking 가능 조건 없음 | Run Start 뒤에는 Completed 전까지 undocking 불가. Run Start 전 undocking은 가능하고, 필요 수량을 모두 채운 경우 Ready, 모자라면 Preparing으로 변경 |
| 9 | POL-MAT-007 규칙 10 | 품목이 모자라 Run 중 Trolley를 바꿀 때를 대비해 1F에 빈 Tray | 모자라면 In use Trolley에 추가 적재. 1F 빈 Tray는 그대로 두고 이유만 반환 자리로 정리 |
| 10 | POL-LOD-001 규칙 11 | [Unlock]하면 장비가 도킹을 풂 | Unlock과 Undocking은 다름. Unlock해도 도킹 유지 |
| 11 | POL-LOD-001 정의, `glossary/status-values.csv` 저장 장치 도킹 상태 | Docked = 닫힘, Undocked = 열림 | 소모품 Trolley는 Door를 열어도 도킹 유지로 나눔 |
| 12 | POL-LOD-001 규칙 1 · 10 | 도킹하면 자동 인식 | 해당 차례가 아니거나 Preparing이면 도킹 불가 & Event 알림 추가 |
| 13 | POL-LOD-001 규칙 12 · 질문 1, POL-MAT-006 (해당 규칙 없음) | 도킹된 Trolley 스캔은 모두 Alert | 자기 차례는 스캔 가능. 다른 차례의 In use와 검체 적재 화면에서는 MS_Alert_041, Run Start한 검체 Trolley는 MS_Alert_036 |

- 소모품 Trolley 상태: (없음) · Preparing · Ready · In use · Completed를 정책서에 새로 정의
- POL-SMP-007(Run 조건)은 바꾸지 않음

### 10-3. 적재 · 필요 수량

| No | 정책서 | 지금 정책서 | 바꿀 내용 |
|---|---|---|---|
| 14 | POL-MAT-002 규칙 1 | [Done]을 누를 때 한꺼번에 저장 | LCR-01-04 [Save]도 저장 (저장 뒤 나가면 Preparing). LCR-01-04 버튼은 [Add new](이동만) · [Save] · [Next](이동만)이고 Trolley당 Tray는 최대 5개 (초과 스캔은 MS_Alert_043) |
| 17 | POL-MAT-007 규칙 3 | 필요 항목 외 스캔은 MS_Confirm_027 뒤 적재 | MS_Alert_040으로 막음. 리셋된 Tray는 026 없이 카운팅. 026으로 옮겨 이전 차례가 모자라면 Preparing. 026 미노출은 「검사가 끝난 Trolley 몫 Tray」를 「Completed된 소모품 Trolley의 Tray」로 변경. 같은 검체 Trolley의 다른 차례 Tray도 026 |
| 18 | POL-MAT-007 규칙 4 · 5 | [Done] 기준으로 저장 · 셈 | LCR-01-04 [Save]에서 차감, 화면 · 상태별 노출 (4-2) |
| 19 | POL-MAT-007 규칙 1 ~ 5 · 7, POL-MAT-008 정의 · 규칙 11 | [Skip], MS_Confirm_027 | [Skip] 삭제, MS_Confirm_027 → MS_Alert_040 |
| 20 | POL-MAT-006 · 007 · 008 | 스캔 화면 [Next] | 삭제 (PKI-01 · LPR-01 안내 화면 [Next]는 유지, LCR-01-04는 [Done]을 [Next]로 변경) |
| 21 | POL-MAT-003 Confirm 표 | LCR-01-02 새 Confirm 없음 | MS_Confirm_032 · 033 추가. 소모품 Trolley 구성이 있는 검체 항목이면 기존 Confirm 대신 MS_Confirm_031만 노출 |
| 22 | POL-LOD-002 | 해당 규칙 없음 | MS_Alert_037(STAT Storage 스캔) · 038(이미 쓴 항목 스캔) 추가 |
| 23 | POL-MAT-002 ~ 005 · 007, POL-LOD-001의 화면 ID | 옛 LCR-01-0x · 02-0x | LCR-01-01 ~ 01-05, 01-04-01 |
| 30 | POL-MAT-007 규칙 10 · 11 | 1F에 반드시 빈 Tray를 넣음 ([Done] 조건 없음) | LCR-01-05 [Done]은 Tray를 1개 이상 적재하면 활성화. 필요 수량을 floor에 모두 적재하고 1F에 빈 Tray를 적재해야 Ready, 하나라도 모자라면 Preparing (도킹된 Trolley는 In use 유지). LCR-01-05에는 LCR-01-03에서 스캔한 Tray와 빈 Tray만 적재 가능. 이어서 쓰는 Trolley는 2F~6F Tray를 최대 5개에 포함하고, 1F의 반환된 Tray는 빈 Tray로 교체해야 Ready |
| 32 | POL-MAT-007 규칙 6 · 7 | Step 1 guide Popup | Loading Guide로 이름 변경 (Basic Guide · Standard Tube · Tub 탭) |
| 33 | POL-MAT-007 규칙 12 | 검체 Tray가 적재된 Trolley를 스캔하면 MS_Confirm_012 | PSI-01에서 선택한 검체 Trolley는 MS_Alert_001로 막음 |

### 10-4. 리셋 · Lot · Protocol

| No | 정책서 | 지금 정책서 | 바꿀 내용 |
|---|---|---|---|
| 24 | POL-MAT-010 요약 · 규칙 5 | 품목이 모두 소진된 때만 리셋 | Run Start 전 검체 항목이 바뀌면 리셋(MS_Confirm_031. 도킹된 In use도 예외로 리셋하되 In use는 유지하고 적재 데이터만 비움), 다른 차례의 Completed Trolley는 MS_Confirm_032 [Reset]으로 위치값 삭제, LCR-01-01 [Reset] 선택 시 개별 리셋(MS_Confirm_034, Preparing · Ready만) 추가 |
| 25 | POL-MAT-010 규칙 4 | 품목이 남으면 「사용 중인 Trolley」 | 「품목이 남은 Trolley」로 바꿈 (In use와 구분) |
| 26 | POL-MAT-009 규칙 4 | Lot을 구성한 PCR Box는 MS_Confirm_030으로 재구성 | 구성품이 모두 미사용일 때만. 1개라도 썼으면 MS_Alert_039로 막음 |
| 27 | POL-MAT-009 규칙 1, POL-INV-007 규칙 1 | 다른 박스와 섞어 쓰지 않음 | 사용자가 지킬 원칙이고 시스템이 걸러내지 못함을 명시 |
| 28 | POL-TST-001 규칙 8, POL-SMP-007 정의 · 규칙 1 · 5 · 8 | Allow Protocol Changes Before Test가 On이면 Run 준비의 Check Test Protocol에서 Protocol을 바꿀 수 있음 | Run 준비 중 Protocol 변경 기능 제거. Protocol Setting에서 Apply한 Protocol로만 Run |
| 29 | POL-TST-001 규칙 3, POL-TST-006 규칙 3 | 장비 통합 상태가 Not Initialized 또는 Ready일 때만 수정 가능 | 소모품 구성이 없어야 한다는 조건 추가 (Completed와 리셋으로 비워진 In use는 구성으로 보지 않음) |
| 31 | POL-MAT-010 규칙 6 | 먼저 지우게 하지 않고 Confirm으로 묻고 바로 바꿈 | 예외 추가: 이미 소모품 Trolley가 구성된 차례에서 다른 Trolley를 스캔하면 MS_Alert_042로 막음 ([Reset]한 뒤 구성) |

### 10-5. 정책서와 함께 바꿀 것

- 팝업 목록: MS_Confirm_031 ~ 034, MS_Alert_036 ~ 043 추가, MS_Confirm_027 사용 안 함
- Common UX 가이드 Confirm: 버튼 3개인 경우 추가 (MS_Confirm_032는 [Continue] · [Reset] · [X])

### 10-6. 아직 정하지 않은 것

- POL-INV-004 규칙 5: 정책서는 Tub를 뺀 Tube · PK/IC를 다시 쓰려면 쓴 것을 버리고 다시 구성하라고 함. 지금 설계서는 잔여 항목이 실린 Tray를 그대로 이어서 씀 → 최종 협의 때 정함
