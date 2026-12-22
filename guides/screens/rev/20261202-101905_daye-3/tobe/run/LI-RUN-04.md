---
cid: LI-RUN-04
pair_cid:
tl_relation: 단독   # 동일 | 권한 차이 | 기능 추가 | 단독
title: Check waste bin/bottle
path: LNB > Run
type: Page          # Page | Popup | Tab
version: 2.1.11
date: 2026.10.08
author: 정다예
client_mode: [Main Mode, Console Mode]
user_type: [Service, Admin, User]
policies: [POL-SMP-007, POL-EQP-003, POL-INV-005]
basis: 2026-12-02 09:55 · history 6b5d1b196
basis_versions:
  rules: CURECA 작업규칙 @2026-12-02 09:44
  policy: CURECA 정책서 @2026-12-01 16:54
  glossary: 기준데이터 @2026-11-30 19:08
  screens: 화면 정의서 @2026-12-02 09:44
  common_ux: Common UX (common-ux/comm-index.md) @2026-12-02 09:09
source: tobe
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4321-29626
---
# LI-RUN-04 Check waste bin/bottle

- T/L 차이: L-IOS 단독 화면 (IA에 T 짝 없음). Run Preparation Step 4 (Check Test Protocol 단계가 있으면 Step 5)
- 호출하는 화면: [LI-RUN-03] (6 [Previous]), Confirm_002 (7 [Run Start]), Confirm_001 (0 · 5 [Cancel]), Alert_001 (0)
- 호출되는 곳: [LI-RUN-03] 8 [Next]
- 반영 대기 항목: `pending/open.md`에서 이 CID로 찾음
- 화면 변경 이력: `screen-history.md`의 이 CID 줄

## 디스크립션

**0  Run Preparation 화면**
- 정의
  - [Step 4/4] Run 실행을 위한 <span style="color:red">Waste Bin/Bottle 상태</span> 확인 화면
  - 단, Check Test Protocol 단계가 노출될 경우 Step 5로 노출
- 동작
  - 페이지 이탈 시(LNB 메뉴 선택 등) Confirm 노출 : Confirm_001
  - <span style="color:red">Run Preparation 진행 중 Sample 정보를 읽지 못한 경우 (예: Trolley 도킹 해제, STAT Storage 장착 해제)</span> Alert 노출 : Alert_001
- User Type : Service, Admin, User
- L-IOS Client Mode : Main Mode, Console Mode
- 정책 참고 : POL-SMP-007

**1  Status Filter(Chip 영역)**
- Status
  - Full, Almost Full, Available
  - 상태값 옆 숫자는 좌측 영역의 Status별 건수 노출
- Default : 모든 Chip이 미선택된 상태, 전체 데이터 항목 노출
- 동작
  - Chip 선택 시 : Status 값에 해당하는 데이터만 필터링하여 노출
  - 선택 상태의 Chip 재선택 : 선택 해제, 필터링 해제되어 전체 데이터 노출
  - 다중 선택 : Chip은 여러 개 동시에 선택 가능하며 선택된 상태값에 해당되는 모든 데이터가 필터링되어 노출
- 적용 범위
  - 좌측 / 우측 영역 모두 선택된 Status 값에 해당하는 항목만 필터링하여 노출
- 공통 UX 참고 : COMM-5-f

**2  카드 리스트(좌측 영역)**
- 데이터 노출
  - Module 유형을 기준으로 그룹화하여 카드 형태로 노출
  - 단, <span style="color:red">Waste Bin/Bottle</span>이 존재하지 않는 Module은 제외
- 동작
  - Default : 첫 번째 카드가 선택된 상태로 노출
  - 클릭 영역 : 카드 전체 단위로 클릭 가능
  - 클릭 시 우측 영역(3)에 해당 카드의 상세 정보 노출
- 정렬(항목 또는 카드 전체 해당)
  - 설계서에 정의된 순서에 따라 정렬
    - Sample Pre-treatment
    - High-throughput Extraction
    - Flexible Extraction
    - PCR Setup
    - Plate Sealing
    - Universal PCR
- 공통 UX 참고 : COMM-5-e
- 정책 참고 : POL-INV-005

**2-1  카드 제목**
- 표기 방식
  - <span style="color:red">Waste Bin/Bottle</span>이 존재하는 Module 유형을 기준으로 노출

**2-2  Status**
- 정의
  - 각 <span style="color:red">Waste Bin/Bottle의 적재율(Fill Level)</span>을 기준하여 상태 노출
  - 각 상태별 정의된 아이콘 형식으로 노출
- 상태 정의
  - <span style="color:red">Available : 적재율 70% 미만</span>
  - <span style="color:red">Almost Full : 적재율 70% 이상 (최대 99%)</span>
  - <span style="color:red">Full : 만재 센서 감지 (100%)</span>
  - 공통 UX 참고 : COMM-4-a
- 표기 방식
  - 동일 Module 유형을 기준으로 우측 Module별 <span style="color:red">Waste Bin/Bottle</span> 상태 값이 다를 경우 왼쪽 상태 값은 우선순위(Full > Almost Full > Available)로 노출
  - 예시 : Sample Pre-treatment (2)
    - 설계서의 우측 상세에는 Full 1개, Almost Full 1개 노출되어 있지만, 좌측 카드에는 Full 값으로 노출
- 정책 참고 : POL-INV-005

**3  카드 리스트(우측 영역)**
- 정의
  - 좌측에서 선택된 Module 유형별 카드 정보를 각 Module 인덱스 단위로 노출
  - Module[index] + <span style="color:red">Waste Bin/Bottle</span> 기준으로 Row 생성
- 정렬
  - 상위 항목 : Module[index] 기준 오름차순
  - 하위 항목 : 설계서에 정의된 순서 따라 정렬
- 노출 조건(항목 또는 카드 전체 해당)
  - <span style="color:red">Waste Bin/Bottle</span>이 1개 이상 존재하는 Module 기준 노출
- 공통 UX 참고 : COMM-5-e
- 정책 참고 : POL-INV-005

**3-1  Module 개별 카드**
- 정의
  - 좌측에서 선택한 카드 항목에 해당되는 'Module 이름' 기준 구성
- 타이틀
  - 시스템에서 관리하고 있는 Module 이름(Module[index])

**3-2  Unit**
- 해당 Module에 포함되어 있는 <span style="color:red">Waste Bin/Bottle</span>을 기준으로 'Unit' 기준으로 노출
- <span style="color:red">Sample Pre-treatment Unit은 Instrument 제조사에 따라 다름</span>
  - <span style="color:red">단디메카 : Waste Bin (Upper), Waste Bin (Lower), Liquid Waste Bottle (Upper), Liquid Waste Bottle (Lower)</span>
  - <span style="color:red">로체시스템즈 : Tip Waste Bin (Upper), Film Waste Bin (Upper), Tip Waste Bin (Lower), Film Waste Bin (Lower), Liquid Waste Bottle (Upper), Liquid Waste Bottle (Lower)</span>
- 정책 참고 : POL-INV-005

**3-3  Fill Level(%)**
- 정의
  - <span style="color:red">Waste Bin/Bottle</span> 용량 대비 사용량 기준으로 계산한 현황 정보
  - 각 <span style="color:red">Waste Bin/Bottle</span>별 최대 수용 개수(Max Capacity)와 누적 사용 개수(Used Count)를 기반으로 산출
- 데이터 계산식
  - (현재까지 누적 사용 개수 / 최대 수용 개수) * 100(%)
  - 백분율(%) 형태로 환산하여 노출
  - 단, 만재 센서 미감지 상태에서 산출된 계산값이 100% 이상이 되더라도 최대 노출 퍼센트는 99%로 제한함
- 동작
  - 누적 사용 개수 기반으로 Fill Level(%)을 계산하여 실시간 노출 (최대 99%까지 노출)
- 예외 케이스
  - <span style="color:red">~~[3-6]~~</span> 최대 개수 도달/초과 후 만재 센서 미작동 시
    - 노출 퍼센트 : 99% 고정
    - Status 상태 : <span style="color:red">Almost Full</span>
  - 최대 개수 도달 전 만재 센서 작동 시
    - 노출 퍼센트 : 100% 상태로 즉시 변경
    - Status 상태 : <span style="color:red">Full</span>
  - 만재 센서가 없는 <span style="color:red">Waste Bin/Bottle</span>인 경우
    - 센서 감지 로직을 제외, 계산식에 의해 100% 도달 시 100% / <span style="color:red">Full</span> 상태로 처리
- 동작
  - Material Setup > Empty Waste Bin에서 [Confirm Empty] 버튼을 통해 비움 처리를 수행한 시점 기준으로 초기화
  - 이후 발생하는 폐기물은 0부터 재카운팅
- 정책 참고 : POL-INV-005

**3-4  Module 하위 <span style="color:red">Waste Bin/Bottle</span> 별 Status**
- 정의
  - 각 <span style="color:red">Waste Bin/Bottle</span>별 <span style="color:red">적재율</span>을 기반으로 상태 노출
- 상태 정의
  - 공통 UX 참고 : COMM-4-a
- 표기 방식
  - <span style="color:red">Available(적재율 70% 미만) 상태와 Almost Full(적재율 70% 이상) 상태는 누적 사용 개수로 계산한 적재율을 기반으로 상태 노출</span>
  - <span style="color:red">Full(100%)은 만재 센서가 감지한 시점에 상태 노출</span>
- 정책 참고 : POL-INV-005

**3-5  Last Emptied Date/Time**
- 정의
  - Material Setup > Empty Waste Bin에서 [Confirm Empty] 버튼을 통해 비움 처리를 마지막으로 수행한 시점
  - <span style="color:red">Instrument 셋팅 뒤 비움 처리를 한 번도 하지 않은 경우 '-' 노출</span>
- 정책 참고 : POL-INV-005

**4  [Refresh] 버튼**
- 동작 : 버튼 클릭 시 목록의 데이터가 최신 상태로 갱신되어 노출
- 공통 UX 참고 : COMM-5-c

**5  [Cancel] 버튼**
- 동작 : 클릭 시 Confirm 노출 : Confirm_001
- 공통 UX 참고 : COMM-5-c

**6  [Previous] 버튼**
- 동작 : 클릭 시 LI-RUN-03(이전 단계)로 이동
- 공통 UX 참고 : COMM-5-c

**7  [Run Start] 버튼**
- 동작
  - 클릭 시 Confirm 노출 : Confirm_002
  - <span style="color:red">Waste Bin/Bottle 상태와 관계없이 [Run Start] 가능</span>
  - <span style="color:red">Full인 Waste Bin/Bottle은 그것을 쓰는 단계에 이르렀을 때 Error 발생</span>
- 공통 UX 참고 : COMM-5-c
- 정책 참고 : POL-SMP-007, POL-EQP-003

## 케이스

없음 (`Run_asis` 페이지에 LI-RUN-04 케이스 프레임 없음)

## Alert · Confirm · Toast

| 디스크립션 번호 | 종류 (Alert / Confirm / Toast) | 코드 | 언제 | 버튼 동작 |
| --- | --- | --- | --- | --- |
| 0 | Confirm | Confirm_001 | 페이지 이탈 시(LNB 메뉴 선택 등) | OK 선택 시 → Confirm이 닫힌 후, Dashboard로 이동 / Cancel 선택 시 → 해당 Confirm 닫힘, 기존 작업 화면 유지 |
| 0 | Alert | Alert_001 | Run Preparation 진행 중 Sample 정보를 읽지 못한 경우 (예: Trolley 도킹 해제, STAT Storage 장착 해제) | OK 선택 시 → Alert이 닫힌 후, Dashboard로 이동 |
| 5 | Confirm | Confirm_001 | [Cancel] 클릭 시 | OK 선택 시 → Confirm이 닫힌 후, Dashboard로 이동 / Cancel 선택 시 → 해당 Confirm 닫힘, 기존 작업 화면 유지 |
| 7 | Confirm | Confirm_002 | [Run Start] 클릭 시 | OK 선택 시 → Confirm이 닫힌 후, Dashboard로 이동 / Cancel 선택 시 → 해당 Confirm 닫힘, 기존 작업 화면 유지 |

## 화면 예시 글자

| 디스크립션 번호 | 요소 | 예시 값 | 기준 |
| --- | --- | --- | --- |
| - | 화면 제목 | Run Preparation | 기존 원본 (`Run_asis` LI-RUN-04 `3543:78123`) |
| - (진행 상태) | 진행 상태 | STEP 1 Check Samples / STEP 2 Check Consumables / STEP 3 Check Reagents / STEP 4 Check Waste Bin/Bottle (현재) | 기존 원본, 공통 글자 규칙 |
| 1 | Chip | Full 3 / Almost Full 4 / Available 3 | 기존 원본, `status-values.csv` 폐기함/폐액통 상태 |
| 2 | 좌측 카드 | 기존 원본 6장 그대로 / PlateSealing (1) → Plate Sealing (1) · PlateSealing (2) → Plate Sealing (2) | 기존 원본, `modules.csv` |
| 3 | 우측 카드 (Sample Pre-treatment) | 기존 원본 3장 그대로 (Sample Pre-treatment (1) ~ (3), Unit · Fill Level · Status · Last Emptied Date/Time) | 기존 원본, `module-units.csv` (단디메카) |

## 화면 표기 글자

| 화면 표기 글자 (영어) | 출처 | Language ID |
| --- | --- | --- |
| Run Preparation | 화면 제목 | LID-RUN-012 |
| STEP {n} | 화면 진행 상태 (n = 1 · 2 · 3 · 4) | LID-STN-063 |
| Check Samples | 화면 진행 상태 | LID-RUN-013 |
| Check Consumables | 화면 진행 상태 | LID-RUN-015 |
| Check Reagents | 화면 진행 상태 | LID-RUN-016 |
| Check Waste Bin/Bottle | 화면 진행 상태 | LID-RUN-042 |
| Status | 화면 1 | LID-EVT-017 |
| Full | 화면 1 · 2-2 · 3-4 | LID-DAS-030 |
| Almost Full | 화면 1 · 2-2 · 3-4 | LID-DAS-031 |
| Available | 화면 1 · 2-2 · 3-4 | LID-RUN-059 |
| Refresh | 화면 4 | LID-RUN-033 |
| Sample Pre-treatment | 화면 2-1 · 3-1 | LID-EVT-050 |
| High-throughput Extraction | 화면 2-1 | LID-EVT-051 |
| Flexible Extraction | 화면 2-1 | LID-EVT-052 |
| PCR Setup | 화면 2-1 | LID-SPT-026 |
| Plate Sealing | 화면 2-1 | LID-SPT-032 |
| Universal PCR | 화면 2-1 | LID-EVT-053 |
| Unit | 화면 3-2 | LID-EVT-013 |
| Waste Bin | 화면 3-2 | LID-IVT-066 |
| Liquid Waste Bottle | 화면 3-2 | LID-IVT-067 |
| Fill Level(%) | 화면 3-3 | LID-RUN-060 |
| Last Emptied Date/Time | 화면 3-5 | LID-IVT-031 |
| Cancel | 화면 5 | LID-STN-021 |
| Previous | 화면 6 | LID-RUN-027 |
| Run Start | 화면 7 | LID-RUN-039 |
