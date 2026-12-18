# MS 소모품 Trolley · STAT 테스트 초안

> 상태: 테스트 초안. 확정이 아니므로 정책서 · 화면 정의서 · 작업 기록에 반영하지 않음.
> 최종 확인: 서보경.

---

## 0. 한눈에

1. 장비가 DWP 배치 계획을 주고, L-IOS가 소모품 Trolley 대수 · 순서 · 수량을 안내함.
2. ★ 계획은 **고르는 순간** 계산하고 저장함. 검체가 바뀌면 구성된 소모품 Trolley를 리셋하고, 다시 고를 때 새로 계산함 (5장).
3. STAT은 STAT용 소모품 Trolley를 따로 구성하고, **지금 Trolley에 배정된 DWP가 끝나면** 먼저 처리함. STAT Run Start 뒤에는 회수 전까지 STAT Storage를 열 수 없음.
4. 구성이 있는 검체 Trolley · STAT Storage에서 검체를 **넣거나 · 옮기거나 · 빼면**, Run Start 전(Batch ID 없음)이면 구성된 소모품 Trolley를 **상태와 관계없이 리셋**함. Batch ID가 있으면 검체 수정 불가 (5장).
5. Tube · Socket · Tray 단위 모두 옮기거나 더할 수 있고, 구성 있는 쪽 소모품 Trolley를 리셋함 (5-2).
6. 리셋 · 옮기기는 모두 **[Done] 때 반영**함.
7. 소모품 Trolley 상태는 (없음) · Loading · Ready · In use · Returned. 도킹된 차례도 모듈이 움직이는 중이 아니면 들어가 고칠 수 있음 (4-2).
8. Run 중 빼기 · 옮기기(개선안 B-1)와 Returned 잔여를 쓰는 때는 확인 중 (9장 O-1 · O-2).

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
- **처음 계산한 결과를 저장**하고, 다시 골라도(Run 중 포함) 저장된 결과를 보여 줌. 검체가 바뀌면 리셋되고, 다시 고를 때 새로 계산함 (5-3).
  - 이유: Select 목록에는 Run 중인 검체 Trolley도 나옴(POL-MAT-007 규칙 1). Run 중에 새로 계산하면 끝난 DWP가 빠져 Trolley 번호 · 수량이 달라짐.
- PK/IC · PCR · 소모품 세 흐름은 같은 결과를 씀.

## 3. STAT · 이어서 Run(Continuous Run)

### 3-1. 구성 · 잠금

- STAT용 소모품 Trolley를 따로 구성함 (STAT용 PK/IC도 여기에).
- STAT Storage에 검체를 넣고 소모품을 1개라도 구성한 뒤 검체를 더 넣으면 → 리셋 (5-2 D-1 · D-2)
- STAT Run Start 뒤에는 그 검체가 회수될 때까지 STAT Storage에 검체를 넣을 수 없음 (고객). Load Materials에서 STAT Storage QR을 스캔하면 막음 Alert (6-1 Unlock 불가, 5-2 D-7).

### 3-2. 처리 순서

- 장비는 **DWP 배치 순서**대로 움직임. STAT Run Start 순간 배치 순서에서 STAT DWP가 지금 Trolley의 DWP 바로 뒤로 들어가고, 뒤 Trolley의 DWP는 밀림.
- 그래서 차례가 된 STAT Trolley가 들어올 때까지 장비는 멈춰 기다림(뒤 Trolley로 건너뛰지 않음). STAT Trolley가 아직 구성되지 않았어도 마찬가지이고, 장비는 Error 상태로 기다림 (사용자: 당연함).

| STAT Run Start 때 상황 | 순서 |
|---|---|
| Ready (검체 Trolley와 함께 넣고 Start) | **STAT** → 1 → 2 … |
| 소모품 Trolley 진행 중 (예: 2번) | 2번에 배정된 DWP 모두 끝 → **STAT** → 3 … |
| 교체 대기 (2번 끝, 3번 아직 안 들어감) | 먼저 꽂은 Trolley로 정해짐. **STAT용 Trolley를 꽂고 STAT [Run]** → **STAT** → 3 … (Prep이 쉬고 있으므로 STAT 먼저가 원칙). 3번을 꽂으면 3번이 지금 Trolley → 3 → STAT. Run 조건상 도킹된 Trolley가 있어야 STAT [Run]을 누를 수 있음(개선안 9-1) |

- 한 줄 원칙: **Prep이 DWP를 처리 중이면 그 Trolley가 끝난 뒤, 쉬고 있으면 바로 STAT.**

### 3-3. 새 검체 Trolley로 이어서 Run할 때 (Continuous Run ②)

- 첫 검체 Trolley(A)의 검체가 전처리 장비로 모두 넘어가면 새 검체 Trolley(B)를 넣고 Run Start할 수 있음(POL-LOD-001 규칙 6).
- B에 짝지어진 소모품 Trolley는 **A의 마지막 소모품 Trolley가 다 끝난 뒤** 필요함. A의 마지막 Trolley는 PK/IC를 돌려받아야 하므로 A의 전처리가 모두 끝나야 교체됨(1장). 그때까지 B는 실제 처리는 시작하지 못하고 Run Start된 상태로만 남음.
- 교체 알림에는 어느 검체 Trolley의 몇 번째인지 보여야 함 (예: 「Sample Trolley B의 1st Trolley」).
- 고객 기대와 다를 수 있음 → 개선안 9장 이슈 4.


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
- 검체 Trolley로 구성한 소모품 Trolley 목록과 STAT으로 구성한 목록은 **섞이지 않음**
- 적재 순서: (1) 메인 화면에서 소모품 Trolley 적재 선택 → (2) 검체 Trolley 또는 STAT 검체 선택 팝업(LI-TSS-PSI-01) → (3) 소모품 Trolley 차례 선택(LCR-01-01) → (4) Trolley 바코드 스캔 → (5) Tray 바코드 스캔 → (6) 소모품 · 시약 스캔과 Tray slot 스캔 → (7) 적재할 Tray 스캔과 Trolley floor 스캔
- PK/IC: 모든 차례 Trolley floor에 적재 가능. 차례별 필요 수량은 장비가 줌. 필요 수량이 0인 차례는 PK/IC 행을 보이지 않음

**상태**

| 상태 | 정해지는 때 |
|---|---|
| (없음) | 아직 적재하지 않음, 또는 리셋됨 |
| Loading | (6) [Add new] 뒤 나감 · (7)에서 [Done] 없이 나감 · 도킹 중 불량(코드 인식 불가 등)으로 필요 수량이 모자라게 됨 |
| Ready | (7) [Done]. (6) [Done]은 필요 수량을 다 채워야 활성 |
| In use | Trolley 운반 장비 버튼으로 도킹 |
| Returned | DWP 배치 계획상 그 차례 품목을 더 쓰지 않게 됨. 품목이 남아도 Returned이고, 다음 차례로 바꾸라는 Event가 뜸 |

- 도킹 중 Loading: 도킹된 채로 Loading 배지. 문을 닫으면 장비가 Error로 거르고, 안 닫으면 Loading이라 필요 수량을 채우게 유도
- 언도킹하면 그 차례의 실린 수량(지금 남은 품목)과 필요 수량(남은 DWP 몫)을 **리프레시**해 Ready · Loading을 다시 매김. 남은 몫은 장비가 줘야 함 (9장 O-7)
- 필요 수량을 다 채우지 못한 Loading Trolley도 도킹 가능. 장비가 부족 Event를 띄움 (POL-INV-003)
- 도킹 ≠ Lock: 도킹 · 언도킹은 운반 장비, Lock · Unlock은 Door 컨트롤. Door를 Unlock해 모듈이 Paused여도 도킹(In use)은 그대로
- 반환 위치: 돌아온 품목은 1F Tray slot 순서대로 놓임 (A1, A2 …, Tray 위치값 기준)
- Returned Trolley를 새 차례로 쓸 때: 다른 검체 Trolley · STAT의 새 차례로 스캔하면(LCR-02-01) 신규 작업 Confirm(POL-MAT-010 규칙 4, MS_Confirm_012 계열). OK면 이전 차례 연결이 풀리고 새 차례로 연결됨

**차례 선택 (LCR-01-01)**

- Returned: 선택 불가
- 도킹되지 않은 Ready · Loading · 상태 없음: 늘 선택 가능 (Run 중 다음 차례 채우기 포함)
- 도킹된 차례(In use · 도킹 중 Loading): 소모품 Trolley 모듈(Consumable Storage) 상태로 가름

| 모듈 상태 | 선택 |
|---|---|
| Running · Pausing · Initializing · Stopping | 불가 (움직이는 중) |
| Not Initialized · Ready · Paused · Error | 가능. 고장 Error, 연결 끊김 · 시스템 오류도 Error로 봄 |

**도킹된 차례에서 할 수 있는 것**

- 추가 · 제거 · 옮기기 모두 가능. 필요 수량을 못 채우면 [Done] 불가. 그대로 돌리면 장비가 부족 Error
- 도킹된 소모품 Trolley 스캔(POL-LOD-001 규칙 12): 선택 가능한 모듈 상태에서만 스캔 가능, 그 밖은 Alert (9장 O-4)
- 작업 중 Lock해 Running으로 돌아가도 막지 않고 [Done]을 반영함. 실물과 데이터가 어긋나면 장비가 Error → Error 상태에서 다시 들어가 고침

## 5. 검체가 바뀔 때 · 소모품 Trolley 리셋 (테스트)

> 이 장은 **리셋으로 간다는 가정**의 시나리오. 동작만 적고 팝업 코드는 다루지 않음.

### 5-1. 기본 규칙

- 검체 항목을 추가 · 변경 · 제거하면 구성된 소모품 Trolley를 모두 리셋
  - 변경 = 옮기기 · slot · floor 교체, 같은 Trolley 안 층 이동 포함
  - 검체 Trolley · STAT Storage 자체를 [Remove]해도 리셋
  - 용도 바꾸기(검체 Tray · Trolley를 소모품용으로)도 리셋. 그 안의 검체는 연결이 풀려 검체 Trolley에서 빠짐
  - STAT Storage도 같은 규칙
- 리셋 조건 = 검체 Trolley · STAT이 **Run Start 전(Batch ID 없음)**
  - 소모품 Trolley 상태와 관계없이 리셋(도킹된 In use 포함). 그 상태로 [Run]을 누르면 LI-RUN-P에서 막음 (X-1)
  - 장비에 장착돼 있어도 Run Start 전이면 수정 가능
  - Run Start 전에는 Returned가 생길 수 없음
- **Batch ID가 있으면 검체 수정 불가** (X-0)
  - Run Start를 누르면 Batch ID가 생김. 앞 작업 때문에 대기 중이어도 같음
  - Sample Storage가 Paused면 검체 Trolley를 빼낼 수 있지만, Batch ID가 있어 수정 불가
- 리셋 범위: 소모품 Trolley에 적재된 것 모두(소모품 · PK/IC · PCR의 검체 Trolley 몫), 모든 차례, 차례와 Trolley Name 연결
  - 유지: PK/IC Tube ↔ Socket, PCR Box ↔ Socket, Standard Tube · Tub 관계. 다시 구성할 때 Socket을 스캔하면 새 몫으로 카운팅 (Tube · Box는 다시 스캔하지 않음)
  - Returned 잔여를 실어 구성한 소모품 Trolley도 똑같이 리셋
- 「구성 있음」 = 그 검체 Trolley · STAT Storage에 연결된 소모품 Trolley가 있음 (Loading 포함)
- 구성 없는 검체는 지금 흐름 그대로 (사용 중인 carrier 스캔 시 지금 Confirm)
- Run Start는 검체 Trolley와 그 소모품 Trolley를 함께 넣어야 함. 짝이 맞지 않으면 Event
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
    - Tube 옮기기: 옮길 Tube 스캔(SAM-01-01 · 03 · 04) 때 A쪽(MS_Confirm_001과 합침), 받는 쪽은 Socket 스캔(SAM-01-02) 때
  - 추가 · 제거: 대상에 연결된 소모품 Trolley 리셋을 물음 (한쪽 / 양쪽)
    - 첫 Tube 추가는 Socket 스캔 때 (Tube 스캔 때는 들어갈 Socket을 모름)
- 기존 Confirm(MS_Confirm_009 · 012 등)과 겹치면 하나로 합침. 구성 없으면 지금 Confirm 그대로
- 취소하면 스캔 취소, 현재 화면 유지
- 화면 문구에 「Reset」 그대로 써도 됨 (Group Lots의 Reset과 같은 말)

### 5-2. 시나리오

결과 칸의 「리셋」 = 안내(Confirm) → 동의하면 진행 → [Done] 때 구성 있는 쪽의 **소모품 Trolley** 리셋 (검체 Trolley가 리셋되는 것이 아님).

- 「A쪽」 = 옮기기 전 검체에 구성된 소모품 Trolley, 「받는 쪽」 = 받는 carrier에 구성된 소모품 Trolley

| No | carrier | 동작 | 상황 | 안내 시점 | 결과 |
|---|---|---|---|---|---|
| S-1 | Socket | 추가 | 구성 있는 검체 Trolley의 Socket에 새 Tube를 꽂음 | 넣는 Tube 스캔 | 리셋 (그 검체 Trolley에 구성된 소모품 Trolley) |
| S-2 | Socket | 변경 | 구성 있는 쪽 Tube를 다른 Socket으로 옮김 | 옮길 Tube 스캔 | 받는 쪽 구성 없음: 리셋 (A쪽, Case 1) / 받는 쪽 구성 있음: 리셋 (A쪽 + 받는 쪽, Case 2) |
| S-3 | Socket | 변경 | 구성 없는 쪽 Tube를 구성 있는 쪽 Socket으로 옮겨 옴 | 옮길 Tube 스캔 | 리셋 (받는 쪽) |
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
| R-7 | 검체 Tray · Trolley | 변경 | 구성 있는 검체 Tray · Trolley를 소모품용으로 바꿔 씀 | 바꿔 쓸 Tray · Trolley 스캔 (기존 용도 바꾸기 Confirm과 합침) | 리셋 (그 검체 Trolley에 구성된 소모품 Trolley). 그 Tray · Trolley에 있던 검체 Socket · Tray는 연결이 풀려 검체 Trolley에서 빠짐 |
| R-8 | 검체 Trolley | 제거 | 구성 있는 검체 Trolley 자체를 [Remove] | [Remove] | 리셋 (그 검체 Trolley에 구성된 소모품 Trolley) |
| D-1 | STAT Storage | 추가 | 구성 있는 STAT Storage에 새 Socket을 넣음 | 넣는 Socket 스캔 | 리셋 (STAT용 소모품 Trolley) |
| D-2 | STAT Storage | 추가 | 구성 있는 STAT Storage의 Socket에 새 Tube를 꽂음 | 넣는 Tube 스캔 | 리셋 (STAT용 소모품 Trolley) |
| D-3 | STAT Storage | 변경 | 검체 Tray의 Socket을 STAT Storage로 옮김 | 옮길 Socket 스캔 | 구성 없음: MS_Confirm_004와 같은 Confirm (Tray 연결을 끊고 STAT slot으로 옮길지. STAT slot = Tray slot과 같은 역할) / 구성 있음: 그 Confirm과 리셋 Confirm을 하나로 (검체 Trolley · STAT 중 구성 있는 쪽 모두) |
| D-4 | STAT Storage | 변경 | STAT Storage의 Socket을 검체 Tray로 옮김 | 옮길 Socket 스캔 | 리셋 (STAT · 검체 Trolley 중 구성 있는 쪽 모두) |
| D-5 | STAT Storage | 제거 | 구성 있는 STAT Storage에서 Socket [Remove] | [Remove] | 리셋 (STAT용 소모품 Trolley) |
| D-6 | STAT Storage | 제거 | 구성 있는 STAT Storage의 Socket에서 Tube [Remove] | [Remove] | 리셋 (STAT용 소모품 Trolley) |
| D-7 | STAT Storage | 모두 | STAT Run Start 뒤 Load Materials에서 STAT Storage QR 스캔 | - | 불가, 막음 Alert (투입된 검체가 모두 반환되기 전까지. 6-1 Unlock 불가) |
| D-8 | STAT Storage | 제거 | 구성 있는 STAT Storage 자체를 [Remove] (Run Start 전) | [Remove] | 리셋 (STAT용 소모품 Trolley) |
| X-0 | 모든 carrier | 모두 | Batch ID가 있는 검체 Trolley(running 중 · 앞 작업 때문에 대기 중 · Sample Storage paused로 빼냄)의 Tube · Socket · Tray · Trolley를 스캔 | 스캔 | 수정 불가, 막음 Alert (새로 필요). In use · Returned 소모품 Trolley는 리셋 안 됨 |
| X-1 | 모든 carrier | 모두 | 장비에 장착됨, Run Start 전 (Batch ID 없음) | S · T · R · D 행과 같음 | 수정 가능, 리셋. 그 뒤 [Run]을 누르면 LI-RUN-P로 막음 (5-3) |
| N-1 | 모든 carrier | 모두 | 양쪽 모두 구성 없음 | - | 지금 동작 그대로 (사용 중인 carrier 스캔 시 지금 Confirm) |

### 5-3. 리셋 뒤

- 리셋된 소모품 Trolley는 상태 없음(빈 Trolley)으로 돌아감
  - 검체 Trolley · STAT Storage와의 연결, Trolley Name 표시가 사라짐
  - 실물(소모품 · PK/IC · PCR)은 실려 있어도 데이터는 비어 있음
- 사용자는 검체 항목을 선택해 소모품 Trolley 상태값으로 리셋을 확인
- Select 팝업에서 다시 고르면 새 계획으로 차례가 새로 생김 (괄호 없이 차례만)
- 리셋 전에 실려 있던 Rack · Socket을 다시 스캔하면 새 차례 몫으로 카운팅
- 장착한 채로 리셋된 뒤 [Run]을 누르면 Run 준비로 넘어가지 않고 LI-RUN-P에 문제 항목을 보여 줌 (POL-SMP-007 규칙 2 「도킹했는데 읽은 Consumable 데이터가 없음」. 「읽은 데이터」 = L-IOS에 구성된 데이터)
  - 검사는 [Run]을 누르는 순간에 하므로 장착 뒤 리셋돼도 걸림. 버튼 비활성이 아니라 누르면 팝업으로 막음
- 검체를 모두 빼서 빈 검체 Trolley가 되면 Select 팝업 목록에서 빠짐. 검체를 다시 넣어야 목록에 나옴
- 다시 구성하지 않은 옛 소모품 Trolley는 차례 연결이 없음 → 도킹하면 진행 불가 (Event)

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

## 6. STAT Storage (테스트)

### 6-1. 정리

- 선택 팝업 = Select Trolley Popup(LI-TSS-PSI-01). 검체 항목(검체 Trolley · STAT Storage)을 고르는 팝업으로, STAT Storage Door를 열고 닫아 검체를 넣은 뒤 STAT Storage를 골라 필요 개수를 확인함. **이번 수정 범위**
- Run Start(STAT [Run]) 때 [In Use] 다음 순번 = 3-2 처리 순서와 같음
  - Prep이 DWP를 처리 중이면 지금 In Use Trolley에 배정된 DWP가 끝난 뒤, 쉬고 있으면 바로 STAT
- Unlock 불가 = STAT Run Start 뒤 투입된 검체가 모두 반환되기 전까지 STAT Storage를 열 수 없음. Load Materials에서 STAT Storage QR을 스캔하면 막음 Alert (개선안 MS_Alert_037과 같음)
- STAT용 소모품 Trolley도 DWP 계획대로 여러 대 가능. 차례(1st · 2nd …)도 검체 Trolley와 같이 붙음
- Run이 끝나도 소모품 Trolley는 리셋되지 않음. 다 쓴 품목만 시스템이 Rack → Tray → Trolley 순으로 자동 리셋하고(POL-MAT-010 규칙 1 ~ 3 · 5), 남은 품목은 Trolley · Tray 위치값을 유지함. 모두 다 쓰면 빈 Trolley가 됨. 남은 품목을 다른 Trolley에 다시 스캔하면 새 몫으로 카운팅 (STAT · 검체 Trolley 모두 같음)
- STAT Storage Door가 닫힐 때마다 LI-TSS-PSI-01에서 STAT Storage가 보여야 함. **한 행**으로 보임. 이름은 「STAT Storage」 고정
  - 한 번에 STAT 묶음은 하나뿐(잠금 정책)이라 이름이 그 순간의 키. 지난 STAT과 섞이지 않게 내부에서는 STAT 묶음 ID를 둠 (첫 Socket 넣을 때 생성, Run이 끝나 연결이 풀리면 닫음, Run Start 뒤 Batch ID와 이어 붙임)
  - Run Start 뒤에도 STAT 검체가 모두 반환되기 전까지 목록에 남음 (검체 Trolley와 같음). 골랐을 때 Ready · Loading · 상태 없음 차례 적재 가능 
  - Setup Date/Time = STAT Storage 화면(LI-TSS-DXI-01)의 [Done] 시각
    - 근거: 검체 Trolley는 [Done] 시각이 Setup Date/Time (POL-MAT-006 규칙 10). LI-TSS-DXI-01은 storage를 물리적으로 닫으면 [Done]과 같은 동작 → 결국 「변경을 저장하며 Door를 닫은 마지막 시각」
    - 변경 없이 닫으면 저장하지 않으므로 시각도 바뀌지 않음
  - 검체 수 컬럼은 두지 않음 (검체 Trolley 행에도 없음)
- STAT Storage 칸 수: 단디메카 4, 로체시스템즈 3 (POL-LOD-003 규칙 5 「3 또는 4」와 같음)
- 논리적 점유 정책 삭제 (현업 결정)
  - POL-LOD-003 규칙 4(Rack을 넣은 칸은 돌아올 때까지 다른 Rack을 넣을 수 없음) 삭제
  - 회수 안 된 칸에 넣으면 뜨던 「사용 중」 Alert도 삭제
  - 이유: Run Start 뒤 모두 반환될 때까지 STAT Storage가 잠기므로 칸마다 자리를 잡아 둘 필요가 없음

## 7. DX 적재 (테스트)

### 7-1. 정리

- 재장착 = 쓰고 돌아온(재사용) 항목을 다시 장착하는 것. 재장착할 수 있는 것은 MB Tube · Buffer Cartridge · PCR 시약 3가지뿐
- 그 외 항목은 신규 소모품/시약만 장착할 수 있음
  - 이미 쓴 항목을 스캔하면 Alert로 막음. 새 Alert가 필요할 수 있음, 문구 · 코드는 나중에
  - 「이미 쓴 항목」 판단: 낱개 · Rack · 박스 바코드나 사용량으로 막음
    - 바코드 단위는 품목 표 `glossary/consumables.csv` 「바코드 고유 코드 · 바코드 체계」를 따름. 예: Tip은 Rack 바코드(Part Number 6 + Lot Number 7 + Production Identifier 5), PCR Plate는 낱개(알파벳 1 + 숫자 6), DWP는 낱개(카탈로그 번호 8 + LOT 6 + 일련번호 5)
    - 사용 이력: 로봇팔이 Storage에서 옮기기 시작하면 Out, 폐기하면 Usage History에 Unit + Barcode + Usage로 남음 (POL-INV-006 규칙 1 · 2)
    - Sealing Film은 제외: 개수를 입력해 Apply하는 품목이라 다른 항목과 다르고 막을 수 없음
    - MM Tube는 바코드가 없음 → 9장 O-9
- 재장착 3가지의 조건
  - MB Tube: 사용량으로 확인. 최대 사용 횟수 10회(품목 표), Decapping할 때마다 1회 셈(POL-INV-004 규칙 2), 넘으면 Instrument가 자동 폐기(규칙 3). 바코드는 씨젠이 부착해 관리(「UC96, MB01」, 품목 표 비고)
  - Buffer Cartridge Tub: Cap을 보충한 뒤 [Confirm]으로 기록, 최대 사용 횟수 10회 (POL-LOD-004 규칙 13 ~ 19, 품목 표)
  - PCR 시약: 최대 사용 횟수 3회(구성품별 maxUsageCount), Expiration Date 확인 (POL-INV-004)
- Tip: Storage 안의 버퍼 공간에 거치해 쓰다가 수량을 다 쓰면 장비가 자동으로 Waste Bin에 폐기
  - 버퍼 공간으로 옮겨도 다 쓰고 폐기될 때까지 원래 적재 칸을 점유함. 그 칸을 스캔하면 지금의 점유 Alert가 뜸
  - 사용자에게 따로 알리지 않음

## 8. 바뀌는 화면 (CID별, 테스트)

> 기준: `screens/asis/material-setup` · `screens/asis/run` 디스크립션 원문의 항목 번호 · Case. 「구분」 = 수정(원문 줄을 바꿈) · 추가(원문에 없는 줄을 더함) · 삭제. 「리셋 Confirm」 = 5-2 머리말의 안내(문구 · 코드 나중). 「Batch ID Alert」 = X-0의 새 Alert.

### 8-1. 검체 적재

**LI-TSS-PSI-SAM-01-01 Scan the sample tube**

| 항목 | 구분 | 원문 | 바뀔 것 |
|---|---|---|---|
| 1. Sample 스캔 > 정상 > Case 1) | 수정 | 다른 socket에 적재된 Sample 스캔 → MS_Confirm_001 | 원래 socket이 구성 없음: MS_Confirm_001 그대로 / 구성 있음: MS_Confirm_001과 리셋 Confirm(A쪽)을 하나로 |
| 1. Sample 스캔 > 오류 | 추가 | - | Case 4) Batch ID가 있는 검체 Trolley의 Sample 스캔 → Batch ID Alert |

**LI-TSS-PSI-SAM-01-02 Scan the socket**

| 항목 | 구분 | 원문 | 바뀔 것 |
|---|---|---|---|
| 1. 전용 Socket 노출 > Socket 스캔 > 정상 | 추가 | Case 1) PK/IC · Standard Tube socket → MS_Confirm_002 | Case 2) 스캔한 socket이 구성 있는 검체 Trolley · STAT Storage에 있음 → 리셋 Confirm(받는 쪽). 첫 Tube 추가는 여기서 안내 (S-1 · S-3 · D-2) |
| 1. … > 오류 | 추가 | - | Case 3) Batch ID가 있는 검체 Trolley의 socket 스캔 → Batch ID Alert |

**LI-TSS-PSI-SAM-01-03 Insert the sample tube**

| 항목 | 구분 | 원문 | 바뀔 것 |
|---|---|---|---|
| 1. Samples 스캔 > 정상 > Case 1) | 수정 | 다른 socket Sample → MS_Confirm_001 | SAM-01-01 1. Case 1)과 같음 |
| 1. Samples 스캔 > 정상 | 추가 | - | 구성 있는 socket에 Tube를 더 넣을 때 다시 묻지 않음 (02에서 동의) |
| 1. Samples 스캔 > 오류 | 추가 | - | Case 8) Batch ID가 있는 검체 Trolley의 Sample 스캔 → Batch ID Alert |
| 2-1. [Remove] | 수정 | → LI-TSS-CMP-01 | → LI-TSS-CMP-01. 구성 있는 socket이면 CMP-01에서 리셋 Confirm (8-1 CMP-01) |
| 3. [Done] > 정상 | 추가 | Socket & 하위 Samples 데이터 저장 | + 동의한 소모품 Trolley 리셋 반영 |

**LI-TSS-PSI-SAM-01-04 Confirm the socket**

| 항목 | 구분 | 원문 | 바뀔 것 |
|---|---|---|---|
| 1. New Sample tube 스캔 > 정상 > Case 1) | 수정 | 다른 socket Sample → MS_Confirm_001 | SAM-01-01 1. Case 1)과 같음 |
| 1. … > 오류 | 추가 | - | Case 4) Batch ID Alert |

**LI-TSS-PSI-SAM-02-01 Scan the tray**

| 항목 | 구분 | 원문 | 바뀔 것 |
|---|---|---|---|
| 1. Tray 스캔 | 추가 | 빈 tray · 검체 tray → 02-02 / Case 1) 소모품 tray → MS_Confirm_003 | Case 2) Batch ID가 있는 검체 Trolley의 Tray → Batch ID Alert |

**LI-TSS-PSI-SAM-02-02 Scan loaded socket**

| 항목 | 구분 | 원문 | 바뀔 것 |
|---|---|---|---|
| 1. > 정상 > Case 1) | 수정 | 이미 Tray에 적재된 socket → MS_Confirm_004 | 양쪽 구성 없음: 004 그대로 / 한쪽 이상 구성 있음: 004와 리셋 Confirm을 하나로 (Case 1 · 2, T-2 · T-3) |
| 1. > 정상 > Case 2) | 수정 | socket이 있는 slot → MS_Confirm_005 | 구성 없음: 005 그대로 / 구성 있음: 005와 리셋 Confirm을 하나로 (T-4) |
| 1. > 정상 | 추가 | - | Case 3) 구성 있는 Tray에 새 socket 스캔 → 리셋 Confirm (T-1) |
| 1. > 오류 | 추가 | - | Case 4) Batch ID가 있는 검체 Trolley의 socket → Batch ID Alert |
| 2-1. [Remove] | 수정 | → LI-TSS-CMP-01 | 구성 있는 Tray면 CMP-01에서 리셋 Confirm (T-5) |
| 3. [Done] | 추가 | Tray & 하위 Socket 데이터 저장 | + 동의한 소모품 Trolley 리셋 반영 |

**LI-TSS-PSI-SAM-02-03 Confirm the tray**

| 항목 | 구분 | 원문 | 바뀔 것 |
|---|---|---|---|
| 1. New tray 스캔 | 추가 | - | Batch ID가 있는 검체 Trolley의 Tray → Batch ID Alert |

**LI-TSS-PSI-SAM-03-01 Scan the trolley**

| 항목 | 구분 | 원문 | 바뀔 것 |
|---|---|---|---|
| 1. Trolley 스캔 | 추가 | 빈 · 검체 trolley → 03-02 / Case 1) 소모품 trolley → MS_Confirm_006 | Case 2) Batch ID가 있는 검체 Trolley (Sample Storage paused로 빼낸 것 포함) → Batch ID Alert |

**LI-TSS-PSI-SAM-03-02 Scan loaded tray**

| 항목 | 구분 | 원문 | 바뀔 것 |
|---|---|---|---|
| 1. > 정상 > Case 1) | 수정 | 이미 Trolley에 적재된 Tray → MS_Confirm_007 | 구성 없음: 007 그대로 / 구성 있음: 007과 리셋 Confirm을 하나로. **같은 Trolley 안 층 이동도 리셋** (R-2 · R-3 · R-5) |
| 1. > 정상 > Case 2) | 수정 | Tray가 있는 floor → MS_Confirm_008 | 구성 없음: 008 그대로 / 구성 있음: 008과 리셋 Confirm을 하나로 (R-4) |
| 1. > 정상 | 추가 | - | Case 3) 구성 있는 검체 Trolley에 새 Tray 스캔 → 리셋 Confirm (R-1) |
| 1. > 오류 | 추가 | - | Case 5) Batch ID가 있는 검체 Trolley의 Tray → Batch ID Alert |
| 2-1. [Remove] | 수정 | → LI-TSS-CMP-01 | 구성 있는 검체 Trolley면 CMP-01에서 리셋 Confirm (R-6) |
| 3. [Done] | 추가 | Trolley & 하위 Tray 데이터 저장 | + 동의한 소모품 Trolley 리셋 반영. Tray를 모두 빼 빈 검체 Trolley가 되면 LI-TSS-PSI-01 목록에서 빠짐 |

**LI-TSS-PSI-SAM-03-03 Confirm the trolley**

| 항목 | 구분 | 원문 | 바뀔 것 |
|---|---|---|---|
| 1. New trolley 스캔 | 추가 | - | Batch ID가 있는 검체 Trolley → Batch ID Alert |

**LI-TSS-CMP-01 Select positions to remove**

| 항목 | 구분 | 원문 | 바뀔 것 |
|---|---|---|---|
| 3. [Remove] | 수정 | → MS_Confirm_023 → MS_Alert_033 | 구성 있는 검체(Socket · Tray · 검체 Trolley · STAT Storage)에서 빼면 MS_Confirm_023 대신 리셋 Confirm (023과 하나로). 구성 없으면 023 그대로 (S-4 · T-5 · R-6 · D-5 · D-6) |

### 8-2. Select 팝업 · 소모품 구성

**LI-TSS-PSI-01 Select Trolley** (개선안 6-1의 STAT 탭 포함)

| 항목 | 구분 | 원문 | 바뀔 것 |
|---|---|---|---|
| 1. Trolley 목록 > 노출 조건 | 추가 | 검체 구성이 완료된 trolley & 마지막 socket이 회수 trolley 반환 전 | + STAT Storage: STAT 검체가 있고 모두 반환되기 전이면 **한 행** / + 검체가 하나도 없는 검체 Trolley는 빠짐 |
| 1. > 출력 | 추가 | Trolley name · Setup Date/Time | STAT Storage 행의 이름은 「STAT Storage」 고정 |
| 1-1. Setup Date/Time | 추가 | SAM-03-02 [Done] 시점, 마지막 [Done] 기준 | STAT Storage는 LI-TSS-DXI-01 [Done] 시점(storage를 물리적으로 닫은 것 포함). 변경 없이 닫으면 갱신 안 됨 |
| 3. [Select] | 추가 | → PKI-01 / LPR-01 / LCR-01-01 | Batch ID가 있는 행도 고를 수 있음. 검체 수정만 막히고 Ready · Loading · 상태 없음 차례는 적재 가능 |

**LI-TSS-PSI-LCR-01-01 Check required quantities** (개선안 오른쪽 차례 목록 기준)

| 항목 | 구분 | 원문 | 바뀔 것 |
|---|---|---|---|
| 1. 노출 정의 | 추가 | 그 trolley에 필요한 소모품 · 시약 개수 | 리셋된 뒤 다시 고르면 새 계획으로 차례가 새로 생김. 괄호(Trolley Name) 없이 차례만, 상태 없음. 사용자는 여기서 상태값으로 리셋을 알아봄 (5-3) |
| (1-2) Choose the trolley to load | 추가 | (없음) | 차례를 투입 순서대로. 처음엔 차례만, 한 사이클(Trolley 스캔 → 적재 → [Done])을 마치면 Trolley Name. 상태 배지 (없음) · Loading · Ready · In use · Returned. Returned 선택 불가. 도킹된 차례는 모듈 상태로 가름 (4-2 차례 선택) |
| 2. [Next] → [Previous] | 수정 | [Next] → LCR-01-02 | 화면엔 [Previous]만. → LI-TSS-PSI |

**LI-TSS-PSI-LCR-01-02 Scan the tray**

| 항목 | 구분 | 원문 | 바뀔 것 |
|---|---|---|---|
| 1. Tray 스캔 > Case 1) | 수정 | 검체 적재 tray → MS_Confirm_009 | 구성 없음: 009 그대로 / 구성 있는 검체 Trolley의 Tray: 009와 리셋 Confirm을 하나로 (R-7) |
| 1. Tray 스캔 > Case 2) | 수정 | 다른 검체 Trolley 몫 소모품 Tray → MS_Confirm_026 | 리셋된 Tray는 몫이 없으므로 026 없이 새 몫으로 카운팅 |

**LI-TSS-PSI-LCR-02-01 Scan the trolley**

| 항목 | 구분 | 원문 | 바뀔 것 |
|---|---|---|---|
| 1. Trolley 스캔 > Case 1) | 수정 | 검체 적재 trolley → MS_Confirm_012 | 구성 없음: 012 그대로 / 구성 있음: 012와 리셋 Confirm을 하나로 (R-7) |
| 1. Trolley 스캔 | 추가 | - | 도킹된 소모품 Trolley: 모듈이 움직이는 중이 아니면 스캔 가능, 움직이는 중이면 Alert (POL-LOD-001 규칙 12, 9장 O-4) |

**LI-TSS-PSI-LCR-01-03 · 02-02 (소모품 · 시약 스캔, Tray 적재)**

| 항목 | 구분 | 원문 | 바뀔 것 |
|---|---|---|---|
| 필요 수량 목록 | 추가 | - | PK/IC 필요 수량이 0인 차례는 PK/IC 행을 보이지 않음 |
| [Done] | 추가 | - | 도킹된 차례에서도 추가 · 제거 · 옮기기 가능. 작업 중 모듈이 Running으로 돌아가도 막지 않음 (4-2). [Done] 뒤 배지는 9장 O-5 |

**LI-TSS-PSI-PKI-02 Scan the socket**

| 항목 | 구분 | 원문 | 바뀔 것 |
|---|---|---|---|
| 1. > Case 2) | 수정 | 다른 검체 Trolley 몫 PK/IC socket → MS_Confirm_026 | 리셋된 socket은 몫이 없으므로 026 없이 새 몫으로 카운팅. Tube ↔ Socket 관계가 남아 있어 PKI-03에서 Tube를 다시 스캔하지 않음 |

**LI-TSS-PSI-LPR-02 Scan the PCR socket**

| 항목 | 구분 | 원문 | 바뀔 것 |
|---|---|---|---|
| 1. Socket 스캔 > Case 2) | 수정 | 다른 검체 Trolley 몫 PCR socket → MS_Confirm_026 | 리셋으로 검체 Trolley · STAT과의 연결이 끊긴 PCR socket은 몫이 없으므로 026 없이 받음. Socket ↔ PCR Box 관계는 남아 있어 Box를 다시 스캔하지 않고 [Done] 가능(적재 수 1 이상이라 [Done] 활성, LPR-03 3.) → 새로 고른 검체 Trolley · STAT의 수량에 더해짐 |

- LI-TSS-PSI-LPR-01 · 03 · 04: 바뀌는 것 없음. 새 기능 「IC ↔ PCR Lot 찾기」 진입점은 5-4.

### 8-3. Load Materials (STAT · DX)

**LI-TSS-DXI Load Materials**

| 항목 | 구분 | 원문 | 바뀔 것 |
|---|---|---|---|
| 1. QR code 영역 스캔 > 오류 | 추가 | MS_Alert_026 · 001 · 031 | STAT Run Start 뒤 STAT Storage QR 스캔 → 막음 Alert (개선안 MS_Alert_037, D-7) |

**LI-TSS-DXI-01 STAT Storage**

| 항목 | 구분 | 원문 | 바뀔 것 |
|---|---|---|---|
| 1. > 정상 | 추가 | - | Case 1) 검체 Tray에 매핑된 socket 스캔 → MS_Confirm_004와 같은 Confirm(Tray 연결을 끊고 STAT slot으로 옮길지). 검체 Trolley · STAT 중 구성 있는 쪽이 있으면 리셋 Confirm과 하나로 (D-3) |
| 1. > 정상 | 추가 | - | Case 2) 구성 있는 STAT Storage에 새 socket 스캔 → 리셋 Confirm (D-1) |
| 1. > 오류 > Case 3) | 수정 | 사용 중인 위치값 → MS_Alert_028 | 논리적 점유 삭제: 「회수 안 된 칸」 사유는 빠지고 실제로 socket이 있는 위치만 (6-1) |
| 2-1. [Remove] | 수정 | → LI-TSS-CMP-01 | 구성 있는 STAT이면 CMP-01에서 리셋 Confirm (D-5) |
| 3. [Done] | 추가 | STAT 데이터 저장 | + 동의한 STAT용 소모품 Trolley 리셋 반영 / + 이 시각이 LI-TSS-PSI-01의 Setup Date/Time |

**LI-TSS-DXI-02 DWP/Spin Tip storage**

| 항목 | 구분 | 원문 | 바뀔 것 |
|---|---|---|---|
| 1. > 오류 | 추가 | Case 1) 만료 003 ~ Case 6) 가득 참 030 | 이미 쓴 DWP · Spin Tip 스캔 → 새 Alert (신규만, 7-1) |

**LI-TSS-DXI-05 Tip/PCR Plate storage**

| 항목 | 구분 | 원문 | 바뀔 것 |
|---|---|---|---|
| 2. > 오류 | 추가 | Case 1) 폐기 004 ~ Case 4) 가득 참 030 | 이미 쓴 Tip Rack · PCR Plate 스캔 → 새 Alert (신규만, 7-1) |
| 3. 카운팅 조건 | 확인 | Tip or PCR Plate 스캔 시 카운팅 추가 | Tip을 버퍼 공간으로 옮겨도 다 쓰고 폐기될 때까지 그 칸을 점유. 그 칸을 스캔하면 지금의 점유 Alert |

**LI-TSS-DXI-06 Cold Storage**

| 항목 | 구분 | 원문 | 바뀔 것 |
|---|---|---|---|
| 1. > 오류 | 확인 | - | MM Tube socket의 「신규만」을 어떻게 지킬지 (9장 O-9). PCR 시약은 재장착 허용이라 그대로 |

- LI-TSS-DXI-03 MB Tube · LI-TSS-DXI-04 Buffer Cartridge: 바뀌는 것 없음 (재장착 허용. 사용량을 넘으면 자동 폐기 → 지금 MS_Alert_004로 막힘).
- LI-TSS-DXI-07 Sealer Film: 바뀌는 것 없음 (제외).

### 8-4. Run

**LI-RUN-P Notifications Before Run Preparation**

| 항목 | 구분 | 원문 | 바뀔 것 |
|---|---|---|---|
| 3. 소모품 트롤리 감지 실패 알림 > 노출 조건 | 수정 | Consumables Trolley 도킹 시 읽어온 소모품 데이터가 없는 경우 | 도킹된 Consumables Trolley에 L-IOS에 구성된 소모품 데이터가 없는 경우 (리셋된 Trolley 포함). [Run]을 누르는 순간 판단 (5-3) |

### 8-5. 함께 바뀌는 정책서

- POL-LOD-003 규칙 4 삭제 (논리적 점유)
- POL-MAT-007 규칙 1: Select 목록에 STAT Storage 한 행, 빈 검체 Trolley 제외
- POL-MAT-006 규칙 10: STAT Storage의 Setup Date/Time = DXI-01 [Done] 시각
- POL-SMP-007 규칙 2: 「읽은 Consumable 데이터」 = L-IOS에 구성된 데이터
- POL-LOD-001 규칙 12: 도킹된 소모품 Trolley는 그 모듈(Consumable Storage)이 움직이는 중이 아니면 스캔 가능, 그 밖은 Alert (9장 O-4). Alert ID는 아직 없음
- (정식 반영 때 사용자에게 다시 물음) POL-LOD-001 정의 · 규칙 10 · 11, status-values.csv: 도킹(운반 장비)과 Lock(Door)을 나눔

## 9. 열린 것

| No | 누구 | 질문 | 기획 안 |
|---|---|---|---|
| O-1 | 사용자 | Run 중인 검체 Trolley에 엮인 소모품 Trolley에서 빼기 · 옮기기를 막는 개선안 B-1(MS_Alert_038)이 남는지. 도킹된 차례는 제거 · 옮기기를 허용(4-2)해 어긋남 | B-1 삭제. Run 중이어도 도킹 안 된 차례와 선택 가능한 도킹 차례는 빼기 · 옮기기 가능, 빼 간 쪽은 Loading |
| O-2 | 사용자 | Returned Trolley의 남은 품목을 그 검체 Trolley의 Run이 끝나기 **전에** 다른 차례에 써도 되는지 (개선안: Run이 끝나면 씀) | Returned = 그 차례가 끝남 → Run 중이어도 씀 |
| O-3 | 사용자 | [Run]을 누를 때 도킹된 첫 차례가 Loading이면 막는지 (개선안 「Ready가 아닌 소모품 Trolley는 진행 불가」 ↔ 4-2 「Loading도 도킹 가능, 장비 부족 Event」) | 막지 않음. LI-RUN-P는 구성 데이터가 없을 때만 막고, 부족은 장비 Error · Event |
| O-4 | 사용자 | 도킹된 소모품 Trolley를 스캔할 수 있는 모듈 상태 (규칙 12 결정은 「Paused만」, 차례 선택은 Not Initialized · Ready · Paused · Error) | 차례 선택과 같게. 「Paused만」이면 Run Start 전(Ready) 리셋된 도킹 Trolley를 다시 구성하려면 Door를 먼저 Unlock해야 함 |
| O-5 | 사용자 | 도킹된 차례에서 [Done]하면 배지 | In use (도킹 중). 도킹 중 Loading도 채우고 [Done]하면 In use |
| O-6 | 사용자 | Load PK/IC Tubes 메뉴의 필요 수량은 검체 Trolley 전체 기준 그대로인지, 차례별로 나뉘는지 (PK/IC가 모든 차례에 실림) | 메뉴는 전체 기준 그대로, 차례별 수량은 LCR 흐름에서 |
| O-7 | 장비사 (현업이 문의) | 언도킹한 차례의 남은 DWP 몫(필요 수량)을 줄 수 있는지 | 받으면 리프레시 (4-2) |
| O-8 | 장비사 (현업이 협의) | PCR 리셋 · IC ↔ PCR Lot 찾기 (5-4, 「정할 것」 포함) | 협의 결과를 받고 정함 |
| O-9 | 현업 (사용자가 물음) | 바코드가 없는 MM Tube의 「신규만」을 어떻게 지키는지 (7-1) | |

### 9-1. 나중에

- Alert · Confirm 정리: 리셋 Confirm(한쪽 / 양쪽, MS_Confirm_001 · 004 · 005 · 007 · 008 · 009 · 012 · 023과 합친 판), Batch ID Alert(X-0), 도킹된 Trolley 스캔 Alert(규칙 12), DX 「이미 쓴 항목」 Alert(7-1), MS_Alert_028 사유(논리적 점유 삭제, 8-3), [Done] 뒤 결과 안내가 필요한지
- 정책 완료 뒤 한 번에: Figma(LCR-01-01 등, PK/IC 모든 차례 표기), POL-LOD-001 도킹 정의
