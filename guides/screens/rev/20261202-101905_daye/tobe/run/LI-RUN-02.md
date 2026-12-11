---
cid: LI-RUN-02
pair_cid:
tl_relation: 단독   # 동일 | 권한 차이 | 기능 추가 | 단독
title: Check Consumables
path: LNB > Run
type: Page          # Page | Popup | Tab
version: 2.1.13
date: 2026.10.23
author: 정다예
client_mode: [Main Mode, Console Mode]
user_type: [Service, Admin, User]
policies: [POL-SMP-007, POL-INV-002, POL-INV-003]
basis: 2026-12-02 09:55 · history 6b5d1b196
basis_versions:
  rules: CURECA 작업규칙 @2026-12-02 09:44
  policy: CURECA 정책서 @2026-12-01 16:54
  glossary: 기준데이터 @2026-11-30 19:08
  screens: 화면 정의서 @2026-12-02 09:44
  common_ux: Common UX (common-ux/comm-index.md) @2026-12-02 09:09
source: tobe
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4321-29623
---
# LI-RUN-02 Check Consumables

- T/L 차이: L-IOS 단독 화면 (IA에 T 짝 없음). Run Preparation Step 2 (Check Test Protocol 단계가 있으면 Step 3)
- 호출하는 화면: [LI-RUN-01] 또는 [LI-RUN-02-01] (7 [Previous]), [LI-RUN-03] (8 [Next]), LI-IVT-03-T-P Item details (3-7), Confirm_001 (0 · 6 [Cancel]), Alert_001 (0)
- 호출되는 곳: [LI-RUN-01] 7 [Next], [LI-RUN-02-01] 6 [Next], [LI-RUN-03] 7 [Previous]
- 반영 대기 항목: `pending/open.md`에서 이 CID로 찾음
- 화면 변경 이력: `screen-history.md`의 이 CID 줄

## 디스크립션

**0  Run Preparation 화면**
- 정의
  - [Step 2/4] Run 실행을 위한 Consumable 정보 확인 화면
  - 단, Check Test Protocol 단계가 노출될 경우 Step 3로 노출
- 동작
  - 페이지 이탈 시(LNB 메뉴 선택 등) Confirm 노출 : Confirm_001
  - <span style="color:red">Run Preparation 진행 중 Sample 정보를 읽지 못한 경우 (예: Trolley 도킹 해제, STAT Storage 장착 해제)</span> Alert 노출 : Alert_001
- User Type : Service, Admin, User
- L-IOS Client Mode : Main Mode, Console Mode
- 정책 참고 : POL-SMP-007

**1  Status 필터 영역(Chip)**
- 기능
  - Status : Insufficient, Low, <span style="color:red">Sufficient</span>
  - 상태값 옆 숫자는 좌측 영역의 Status별 건수 노출
- Default : 모든 Chip이 미선택된 상태, 전체 데이터 항목 노출
- 동작
  - Chip 선택 시 : Status 값에 해당하는 데이터만 필터링하여 노출
  - 선택 상태의 Chip 재선택 : 선택 해제, 필터링 해제되어 전체 데이터 노출
  - 다중 선택 : Chip은 여러 개 동시에 선택 가능하며 선택된 상태값에 해당되는 모든 데이터가 필터링되어 노출
  - 적용 범위 : 좌측 / 우측 영역 모두 선택된 Status 값에 해당하는 항목만 필터링하여 노출
- 공통 UX 참고 : COMM-5-f
- 정책 참고 : POL-INV-003

**2  카드 리스트(좌측 영역)**
- 데이터 노출
  - Consumable 이름을 기준으로 성질이 유사한 항목들을 그룹화하여 카드 형태로 노출
  - 단, 그룹화 불가 항목은 단일 카드로 별도 노출
    - Stool Swab, Sealing Film
- 동작
  - Default : 첫 번째 카드가 선택된 상태로 노출
  - 클릭 영역 : 카드 전체 단위로 클릭 가능
  - 클릭 시 우측 영역(3)에 해당 카드의 상세 정보 노출
- 정렬(항목 또는 카드 전체 해당)
  - 공통 UX 참고 : COMM-4-b
- 노출 조건(항목 또는 카드 전체 해당)
  - Remaining Qty가 1개 이상 존재하거나 Required Qty가 1개 이상 필요한 경우 노출
  - Remaining Qty 및 Required Qty가 모두 0일 경우 해당 항목(Consumable)은 숨김 처리
  - 카드 영역 내 모든 항목이 미노출 조건일 시 카드가 전체 미노출
- 공통 UX 참고 : COMM-5-e
- 정책 참고 : POL-SMP-007, POL-INV-003

**2-1  카드 제목**
- 표기 방식
  - 카드 내에 묶인 항목들의 성질을 대표하는 항목명으로 노출

**2-2  Remaining Qty(좌측 영역)**
- 정의
  - 해당 Consumable이 적재된 모든 Storage의 개수를 합산하여 노출
- 산출 방식
  - 도킹된 Trolley + Storage 영역 + Instrument 내 Buffer 공간에 적재된 수량을 모두 포함
  - 단, Instrument 내 거치 공간에 있는 Consumable은 실시간으로 차감되지 않으며, 적재된 순간의 수량을 그대로 유지함
  - Consumable이 모두 소진되거나 다시 Storage로 반환되는 기준으로 재고가 업데이트 됨
- 표기 방식
  - Consumable 표기 방식에 따름 : 낱개 수량(입고 단위 수량)
  - 100개당 1 Rack일 경우, 입고 단위 수량을 올림 처리
    - 예 : 101 → 2 Rack
- 정책 참고 : POL-INV-002

**2-3  Required Qty(좌측 영역)**
- 정의
  - 현재 준비 중인 Run + 진행 중인 Run 기준으로 해당 Consumable의 재고를 제외한 부족 수량을 노출
- 산출 방식
  - 총 필요 수량(진행 예정 Run + 진행 중 Run)에서
  - 현재 재고(도킹된 Trolley + Storage 영역 + Instrument 내 Buffer 공간)를 제외한 부족 수량을 계산
  - 예 : 남은 재고 10개, 필요 수량 14개 → Required Qty = 4
- 표기 방식
  - Consumable 표기 방식에 따름 : 낱개 수량(입고 단위 수량)
  - 100개당 1 Rack일 경우, 입고 단위 수량을 올림 처리
    - 예 : 101 → 2 Rack
- 정책 참고 : POL-INV-003

**2-4  Status**
- 정의
  - 현재 준비 중인 Run + 진행 중인 Run 기준으로 필요 수량 대비 재고 상태를 노출
  - 각 상태별 정의된 아이콘 형식으로 노출
- 상태 정의
  - 공통 UX 참고 : COMM-4-a
- 표기 방식
  - 동일 Consumable을 기준으로 우측 Module별 Consumable 상태 값이 다를 경우
  - 왼쪽 상태 값은 우선 순위 (Insufficient > Low > Sufficient)로 노출
  - 예 : 설계서의 '300 μL Tip' → 우측 상세에는 Insufficient 1개, Low 1개 노출되어 있지만, 좌측 카드에는 Insufficient 값으로 노출
- <span style="color:red">Run 진행</span>
  - <span style="color:red">재고 상태와 관계없이 다음 단계로 넘어가 [Run Start] 가능</span>
  - <span style="color:red">없는 Consumable은 그것을 쓰는 단계에 이르렀을 때 Error 발생</span>
- 정책 참고 : POL-INV-003, POL-SMP-007

**3  카드 리스트(우측 영역)**
- 정의
  - 좌측에서 선택된 Consumable 카드의 정보를 Module 기준으로 노출
  - Consumable별 Module[index] + Storage 기준으로 Location Row 생성
- 정렬
  - 공통 UX 참고 : COMM-4-b
  - 하위 항목 : Module[index] 기준 오름차순
- 노출 조건(항목 또는 카드 전체 해당)
  - Remaining Qty가 1개 이상 존재하거나 Required Qty가 1개 이상 필요한 경우 노출
  - Remaining Qty 및 Required Qty가 모두 0일 경우 해당 항목(Consumable)은 숨김 처리
  - 카드 영역 내 모든 항목이 미노출 조건일 시 카드가 전체 미노출
- 공통 UX 참고 : COMM-5-e
- 정책 참고 : POL-INV-002, POL-INV-003

**3-1  Consumable 개별 카드**
- 정의
  - 좌측에서 선택한 카드의 항목에 해당되는 'Consumable 이름' 기준 구성
- 타이틀
  - 좌측 항목의 Consumable 이름으로 노출

**3-2  Location**
- 해당 Consumable이 적재되는 'Module[index] > Storage Unit' 기준으로 노출

**3-3  구분선**
- 정의
  - 동일 Consumable이 다른 유형의 Storage에 적재되는 경우 노출
- 표기 방식
  - 동일 Consumable이 서로 다른 유형의 Storage Unit에 적재될 경우,
  - 각 위치 정보를 구분선(Line)으로 나누어 노출
  - 구분선은 시각적으로 항목 간 경계를 명확히 하여 사용자가 Storage별 적재 현황을 쉽게 인지할 수 있도록 함

**3-4  Capacity(우측 영역_Module+Storage 기준)**
- 정의
  - 최대 적재량을 관리할 수 있는 Storage에 한해 Capacity 값 노출
- 최대 노출값
  - Instrument에서 설정된 값을 노출
  - 기존에는 값이 fix되어 있었으나 26.08.20 기준, 제작 시 Instrument 설계 방식에 따라 적재 용량이 다르게 적용되는 케이스가 발생하여 Instrument 셋팅 시, 설정된 값을 노출하는 방식으로 적용
- 예외 처리
  - 여러 품목을 혼합 적재하여 최대 적재량 관리가 불가능한 경우 해당 영역은 미제공 (예시: Cold Storage)
- 정책 참고 : POL-INV-002

**3-5  Remaining Qty(우측 영역_도킹된 Trolley+Module+Storage 기준)**
- 정의
  - 해당 Consumable이 적재된 Location(Trolley+Module+Storage) 기준으로 Instrument에 남은 개수 노출
- 산출 방식
  - 도킹된 Trolley + Storage 영역 + Instrument 내 Buffer 공간에 적재된 수량을 모두 포함
  - 단, Instrument 내 거치 공간에 있는 Consumable은 실시간으로 차감되지 않으며, 적재된 순간의 수량을 그대로 유지함
  - Consumable이 모두 소진되거나 다시 Storage로 반환되는 기준으로 재고가 업데이트 됨
- 표기 방식
  - Consumable 표기 방식에 따름 : 낱개 수량(입고 단위 수량)
  - 100개당 1 Rack일 경우, 입고 단위 수량을 올림 처리
    - 예 : 101 → 2 Rack
- 정책 참고 : POL-INV-002

**3-6  Required Qty(우측 영역_도킹된 Trolley+Module+Storage 기준)**
- 정의
  - 현재 준비 중인 Run + 진행 중인 Run 기준으로 해당 Consumable의 재고를 제외한 부족 수량을 노출
- 산출 방식
  - 총 필요 수량(진행 예정 Run + 진행 중 Run)에서
  - 현재 재고(도킹된 Trolley + Storage 영역 + Instrument 내 Buffer 공간)를 제외한 부족 수량을 계산
  - 예 : 남은 재고 10개, 필요 수량 14개 → Required Qty = 4
- 표기 방식
  - Consumable 표기 방식에 따름 : 낱개 수량(입고 단위 수량)
  - 100개당 1 Rack일 경우, 입고 단위 수량을 올림 처리
    - 예 : 101 → 2 Rack
- 정책 참고 : POL-INV-003

**3-7  [Item Details] 버튼**
- 정의 : 해당 Consumable의 개별 상세 정보를 확인할 수 있는 Popup 노출
- 동작 : 클릭 시 Popup 노출 : <span style="color:red">LI-IVT-03-T-P</span>
- 공통 UX 참고 : COMM-5-c

**4  [Refresh] 버튼**
- 동작
  - 버튼 클릭 시 전체 데이터가 최신 상태로 갱신되어 노출
  - 현재 검색 필터 유지
- 공통 UX 참고 : COMM-5-c

**5  Capacity Tooltip**
- Tooltip 내용
  - Capacity : Shown only for fixed-capacity storage.
  - Required Qty : Displays the additional quantity required based on current inventory.
  - Status : Status is determined by run availability.
    - Sufficient (enough stock).
    - Low (partial shortage).
    - Insufficient (no stock).
- <span style="color:red">Status 정의</span>
  - <span style="color:red">Sufficient : 잔여 수량이 Run에 필요한 수량 이상</span>
  - <span style="color:red">Low : 잔여 수량이 필요한 수량보다 1개 이상 적으나 지금 Run 계속 가능</span>
  - <span style="color:red">Insufficient : 잔여 수량 0, 그 Consumable을 쓰는 단계에서 Error 발생</span>
- 공통 UX 참고 : COMM-5-v
- 케이스 참고 : LI-RUN-02/Case > Case 1
- 정책 참고 : POL-INV-003

**6  [Cancel] 버튼**
- 동작 : 클릭 시 Confirm 노출 : Confirm_001
- 공통 UX 참고 : COMM-5-c

**7  [Previous] 버튼**
- 동작
  - 클릭 시 LI-RUN-01(이전 단계)로 이동
  - <span style="color:red">Check Test Protocol 단계가 노출될 경우 LI-RUN-02-01로 이동</span>
- 공통 UX 참고 : COMM-5-c
- 정책 참고 : POL-SMP-007

**8  [Next] 버튼**
- 동작 : 클릭 시 LI-RUN-03(다음 단계)로 이동
- 공통 UX 참고 : COMM-5-c

## 케이스

### Case 1. Progress 상태 정보 Tooltip

- 디스크립션 번호 : 5
- 근거 (기존 원본 / 디스크립션 조건 / 요청자) : 기존 원본
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -

#### 1-1. Info 아이콘의 Tooltip 노출


## Alert · Confirm · Toast

| 디스크립션 번호 | 종류 (Alert / Confirm / Toast) | 코드 | 언제 | 버튼 동작 |
| --- | --- | --- | --- | --- |
| 0 | Confirm | Confirm_001 | 페이지 이탈 시(LNB 메뉴 선택 등) | OK 선택 시 → Confirm이 닫힌 후, Dashboard로 이동 / Cancel 선택 시 → 해당 Confirm 닫힘, 기존 작업 화면 유지 |
| 0 | Alert | Alert_001 | Run Preparation 진행 중 Sample 정보를 읽지 못한 경우 (예: Trolley 도킹 해제, STAT Storage 장착 해제) | OK 선택 시 → Alert이 닫힌 후, Dashboard로 이동 |
| 6 | Confirm | Confirm_001 | [Cancel] 클릭 시 | OK 선택 시 → Confirm이 닫힌 후, Dashboard로 이동 / Cancel 선택 시 → 해당 Confirm 닫힘, 기존 작업 화면 유지 |

## 화면 예시 글자

| 디스크립션 번호 | 요소 | 예시 값 | 기준 |
| --- | --- | --- | --- |
| - | 화면 제목 | Run Preparation | 기존 원본 (`Run_asis` LI-RUN-02 `3543:76660`) |
| 1 (진행 상태) | 진행 상태 | STEP 1 Check Samples / STEP 2 Check Consumables (현재) / STEP 3 Check Reagents / STEP 4 Check Waste Bin/Bottle | 기존 원본, 공통 글자 규칙 |
| 1 | Chip | Insufficient 4 / Low 3 / Sufficient 2 | 기존 원본, `status-values.csv` 재고 상태 |
| 2 | 좌측 카드 | 기존 원본 5장 그대로 (Plates · Tips(선택) · Tubes · Sealing Film · Stool Swab). 다른 카드 자리에 겹쳐 남아 있던 Tub 카드는 그리지 않음 | 기존 원본, `consumables.csv` |
| 3 | 우측 카드 (Tips) | 기존 원본 3장 그대로 (1000 μL Tip · 300 μL Tip · Wide Bore Tip) / 11 rack → 11 racks / 300 μL Tip Storage(1) → 300 μL Tip Storage (1) | 기존 원본, `glossary/glossary.md` 표기 규칙 |
| 5 · Case 1 | Tooltip | Capacity : Shown only for fixed-capacity storage. / Required Qty : Displays the additional quantity required based on current inventory. / Status : Status is determined by run availability. / Sufficient (enough stock). / Low (partial shortage). / Insufficient (no stock). | 기존 원본 케이스 `3543:79398`, 공통 글자 규칙 |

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
| Insufficient | 화면 1 · 2-4 | LID-DAS-028 |
| Low | 화면 1 · 2-4 | LID-DAS-029 |
| Sufficient | 화면 1 · 2-4 | LID-RUN-043 |
| Refresh | 화면 4 | LID-RUN-033 |
| Plates | 화면 2-1 | LID-RUN-045 |
| Tips | 화면 2-1 | LID-RUN-046 |
| Tubes | 화면 2-1 | LID-RUN-047 |
| Sealing Film | 화면 2-1 | LID-IVT-090 |
| Stool Swab | 화면 2-1 | LID-IVT-072 |
| Remaining Qty | 화면 2-2 · 3-5 | LID-RUN-030 |
| Required Qty | 화면 2-3 · 3-6 | LID-RUN-031 |
| Location | 화면 3-2 | LID-RUN-050 |
| Capacity | 화면 3-4 | LID-IVT-022 |
| Item Details | 화면 3-7 | LID-IVT-137 |
| Shown only for fixed-capacity storage. | 케이스 Case 1-1 | LID-RUN-052 |
| Displays the additional quantity required based on current inventory. | 케이스 Case 1-1 | LID-RUN-032 |
| Status is determined by run availability. | 케이스 Case 1-1 | LID-RUN-053 |
| Sufficient (enough stock). | 케이스 Case 1-1 | LID-RUN-054 |
| Low (partial shortage). | 케이스 Case 1-1 | LID-RUN-055 |
| Insufficient (no stock). | 케이스 Case 1-1 | LID-RUN-056 |
| Cancel | 화면 6 | LID-STN-021 |
| Previous | 화면 7 | LID-RUN-027 |
| Next | 화면 8 | LID-RUN-025 |
