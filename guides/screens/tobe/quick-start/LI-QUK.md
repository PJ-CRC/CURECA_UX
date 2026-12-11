---
cid: LI-QUK
pair_cid:
tl_relation: 단독   # 동일 | 권한 차이 | 기능 추가 | 단독
title: Quick Start
path: LNB > Quick Start
type: Popup          # Page | Popup | Tab
version: 2.1.11
date: 2026.10.08
author: 정다예
client_mode: [Main Mode, Console Mode]
user_type: [Service, Admin, User]
policies: [POL-EQP-003, POL-SMP-007, POL-SMP-005, POL-SMP-008, POL-INV-003, POL-INV-004, POL-INV-005]
basis: 2026-12-01 11:00 · history 5b3f55d9b         # 화면 기준: 4단계 UX 확정 때 적음
basis_versions:
  rules: CURECA 작업규칙 @2026-12-01 10:53
  policy: CURECA 정책서 @2026-11-30 19:08
  glossary: 기준데이터 @2026-11-30 19:08
  screens: 화면 정의서 @2026-11-26 03:39
  common_ux: Common UX (common-ux/comm-index.md) @2026-11-30 19:21
source: tobe
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4367-6
---
# LI-QUK Quick Start

- T/L 차이: L-IOS 단독 화면 (IA에 T 짝 없음)
- 호출하는 화면: Confirm_001 (7 [Cancel]), Confirm_002 (8 [Quick Start]), [LI-RUN-P] Run Notification (0 노출 조건을 하나라도 만족하지 않으면 이 Popup 대신 노출)
- 호출되는 곳: LNB > Quick Start
- 반영 대기 항목: `pending/open.md`에서 이 CID로 찾음
- 화면 변경 이력: `screen-history.md`의 이 CID 줄

## 디스크립션

**0  Quick Start Popup**
- 노출 조건
  - <span style="color:red">[Quick Start] 버튼은 장비 통합 상태가 Ready, Running, Partial Running일 때만 선택 가능</span>
  - <span style="color:red">[Quick Start] 버튼 선택 시 아래 조건을 모두 만족하면 Popup 노출</span>
    - <span style="color:red">Sample 정보 로드 성공</span>
    - <span style="color:red">Consumable Trolley 도킹 및 Consumable 데이터 있음</span>
    - <span style="color:red">Consumable Trolley 1층 Tray 장착</span>
    - <span style="color:red">네트워크(Instrument, T-IOS, D.A PC) 연결</span>
    - <span style="color:red">Module Door(Storage, Waste Bin 문 제외) 닫힘</span>
  - 단, <span style="color:red">위 조건을 하나라도 만족하지 않으면 이 Popup 대신</span> Popup 노출 : LI-RUN-P
- 노출 항목
  - <span style="color:red">(2)</span> 검사 대상 Sample 수 영역
  - <span style="color:red">(3)</span> Run 실행을 위해 필요한 Consumable 수량 기준 재고 상태
  - <span style="color:red">(4)</span> Run 실행을 위해 필요한 Reagent 수량 기준 재고 상태
  - <span style="color:red">(4-1) 만료 Reagent 안내 문구</span>
  - <span style="color:red">(5) Run 실행 시 적용되는 Protocol</span>
  - <span style="color:red">(6) Waste Bin/Bottle 상태</span>
- <span style="color:red">동작</span>
  - <span style="color:red">Consumable · Reagent 데이터 로딩 중 (3) ~ (6) 영역 자리에 Spinner 노출</span>
  - <span style="color:red">Consumable · Reagent 데이터 로딩 중 (2) Sample 수 영역도 노출하지 않고 Spinner 영역에 포함, [Quick Start] 버튼 비활성화</span>
- <span style="color:red">Popup 유형 : Basic Popup (하단 [Cancel] · [Quick Start] 버튼)</span>
- User Type : Service, Admin, User
- L-IOS Client Mode : Main Mode, Console Mode
- <span style="color:red">공통 UX 참고 : COMM-5-m(1/4), COMM-5-k</span>
- <span style="color:red">케이스 참고 : LI-QUK/Case > Case 1</span>
- <span style="color:red">정책 참고 : POL-EQP-003, POL-SMP-007</span>

**1  Popup 문구**
- 고정 타이틀 및 상세 문구 노출 (데이터 상태에 따른 가변 없음)
- 타이틀 : Quick Start
- 내용 : Check samples, consumables, and reagents for the run<span style="color:red">.</span>

**2  Run 대상 Sample 수 영역**
- 노출 항목
  - Total Sample<span style="color:red">s</span> : <span style="color:red">Trolley 또는 STAT Storage로 도킹된 Run 대상 Sample 수 (Sample 단위)</span>
  - STAT Sample<span style="color:red">s</span> : <span style="color:red">Total Samples 중 STAT(응급) 상태인 Sample 수 (Total Samples에 포함됨)</span>
- <span style="color:red">정책 참고 : POL-SMP-007, POL-SMP-008, POL-SMP-005</span>

**3  Run 실행을 위해 필요한 Consumable 수량 기준 재고 상태 영역**
- 타이틀 : Check <span style="color:red">Consumables Stock</span>
- 노출 항목
  - Insufficient : 재고가 0인<span style="color:red">(Insufficient: 그 품목을 쓰는 단계에서 Error로 가동 중단)</span> Consumable 항목 수
  - Low : <span style="color:red">필요 수량보다 1개 이상 적으나 가동은 가능한(Low)</span> Consumable 항목 수
  - Sufficient : 재고가 충분한 Consumable 항목 수
- <span style="color:red">항목 수가 0이어도 0으로 노출</span>
- <span style="color:red">항목 수를 선택해도 상세 화면으로 이동하지 않음</span>
- <span style="color:red">재고 상태(Insufficient, Low)와 관계없이 [Quick Start] 선택 가능</span>
- 데이터 집계 기준
  - Module 하위의 Unit 기준 카운팅
- 공통 UX 참고 : COMM-4-a(4/4)
- <span style="color:red">정책 참고 : POL-INV-003, POL-SMP-007</span>

**4  Run 실행을 위해 필요한 Reagent 수량 기준 재고 상태 영역**
- 타이틀 : Check <span style="color:red">Reagent Stock</span>
- 노출 항목
  - <span style="color:red">Insufficient</span> : 재고가 0인<span style="color:red">(Insufficient: 그 품목을 쓰는 단계에서 Error로 가동 중단)</span> Reagent 항목 수
  - Low : <span style="color:red">필요 수량보다 1개 이상 적으나 가동은 가능한(Low)</span> Reagent 항목 수
  - Sufficient : 재고가 충분한 Reagent 항목 수
  - <span style="color:red">재고 상태는 Consumable과 같은 값(Sufficient, Low, Insufficient) 사용</span>
- <span style="color:red">항목 수가 0이어도 0으로 노출</span>
- <span style="color:red">항목 수를 선택해도 상세 화면으로 이동하지 않음</span>
- <span style="color:red">재고 상태(Insufficient, Low)와 관계없이 [Quick Start] 선택 가능</span>
- 데이터 집계 기준
  - Module 하위의 Unit 기준 카운팅
- 공통 UX 참고 : COMM-4-a(4/4)
- <span style="color:red">정책 참고 : POL-INV-003, POL-SMP-007</span>

**4-1  Reagent <span style="color:red">Expiration Date</span> 만료 문구**
- 노출 조건
  - 현재 적재된 Location(Trolley+Module+Storage) 내 <span style="color:red">Expiration Date</span>가 만료된 Reagent가 1개라도 있을 경우 노출
- 노출 문구
  - Expired reagents are discarded or returned unused, depending on the instrument.
- <span style="color:red">만료 Reagent가 있어도 [Quick Start] 선택 가능</span>
- <span style="color:red">공통 UX 참고 : COMM-5-i</span>
- <span style="color:red">정책 참고 : POL-INV-004, POL-SMP-007</span>

**5  Run 실행 시 적용되는 Protocol 항목 영역**
- 타이틀 : Check <span style="color:red">Test Protocol</span>
- 노출 항목
  - Pre-Treatment Protocol : Protocol Setting 메뉴에서 Applied 된 Protocol Name 노출
  - Extraction Protocol : Protocol Setting 메뉴에서 Applied 된 Protocol Name 노출
- <span style="color:red">Quick Start는 Protocol Setting의 Applied Protocol로만 Run</span>
- <span style="color:red">Allow Protocol Changes Before Test가 On이어도 이 Popup에서 Protocol 선택 불가</span>
- <span style="color:red">정책 참고 : POL-SMP-007</span>

**6  Instrument 내 <span style="color:red">Waste Bin/Bottle</span> 상태 영역**
- 타이틀 : Check <span style="color:red">Waste Bin/Bottle</span>
- 노출 항목
  - Full : <span style="color:red">만재 센서가 감지한 경우 (센서가 없는 Waste Bin/Bottle은 Fill Level 계산값이 100%인 경우)</span>
  - Almost Full : <span style="color:red">Waste Bin/Bottle</span> Fill Level이 70% 이상인 경우<span style="color:red"> (만재 센서가 감지하지 않으면 계산값이 100% 이상이어도 Almost Full)</span>
  - Available : <span style="color:red">Waste Bin/Bottle</span> Fill Level이 70% 미만인 경우
- <span style="color:red">항목 수가 0이어도 0으로 노출</span>
- <span style="color:red">항목 수를 선택해도 상세 화면으로 이동하지 않음</span>
- <span style="color:red">Waste Bin/Bottle 상태(Full, Almost Full)와 관계없이 [Quick Start] 선택 가능</span>
- 데이터 집계 기준
  - Module별 하위 <span style="color:red">Waste Bin/Bottle</span> 기준으로 카운팅
- 공통 UX 참고 : COMM-4-a(3/4)
- <span style="color:red">정책 참고 : POL-INV-005, POL-SMP-007</span>

**7  [Cancel] 버튼**
- 동작 : 클릭 시 Confirm 노출 : Confirm_001
- <span style="color:red">공통 UX 참고 : COMM-5-c</span>
- <span style="color:red">정책 참고 : POL-SMP-007</span>

**8  [Quick Start] 버튼**
- <span style="color:red">활성화 조건</span>
  - <span style="color:red">Consumable · Reagent 데이터 로딩 중 비활성화</span>
  - <span style="color:red">재고 상태(Insufficient, Low) · Waste Bin/Bottle 상태(Full, Almost Full)와 관계없이 활성화</span>
  - <span style="color:red">부족 · 가득 찬 항목은 그 항목을 쓰는 단계에서 Error 발생</span>
- 동작 : 클릭 시 Confirm 노출 : Confirm_002
- <span style="color:red">공통 UX 참고 : COMM-5-c</span>
- <span style="color:red">정책 참고 : POL-SMP-007</span>

## 케이스

### Case 1. Consumable / Reagent 데이터 로딩 중 Case

- 디스크립션 번호 : 0
- 근거 (기존 원본 / 디스크립션 조건 / 요청자) : 기존 원본
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -

#### 1-1. Consumable · Reagent 데이터를 불러오는 중

- [Quick Start] 버튼 Disabled 상태

## Alert · Confirm · Toast

| 디스크립션 번호 | 종류 (Alert / Confirm / Toast) | 코드 | 언제 | 버튼 동작 |
| --- | --- | --- | --- | --- |
| 7 | Confirm | Confirm_001 | [Cancel] 버튼 클릭 시 | OK 선택 시 → Confirm이 닫힌 후, Dashboard로 이동 / Cancel 선택 시 → 해당 Confirm 닫힘, 기존 작업 화면 유지 |
| 8 | Confirm | Confirm_002 | [Quick Start] 버튼 클릭 시 | OK 선택 시 → Confirm이 닫힌 후, Dashboard로 이동 / Cancel 선택 시 → 해당 Confirm 닫힘, 기존 작업 화면 유지 |

## 화면 예시 글자

| 디스크립션 번호 | 요소 | 예시 값 | 기준 |
| --- | --- | --- | --- |
| 1 | Popup 타이틀 · 내용 | Quick Start / Check samples, consumables, and reagents for the run. | 기존 원본 (`Quick Start_asis` LI-QUK `3543:95273`), 마침표는 공통 글자 규칙 |
| 2 | Total Samples · STAT Samples | 1,500 / 20 | 기존 원본 `3543:95285` · `3543:95301` |
| 3 | 재고 상태별 항목 수 | Insufficient 10 / Low 20 / Sufficient 50 | 기존 원본 `3543:95380`, `status-values.csv` 재고 상태 |
| 4 · 4-1 | 재고 상태별 항목 수 · 안내 문구 | Insufficient 2 / Low 30 / Sufficient 70, Expired reagents are discarded or returned unused, depending on the instrument. | 기존 원본 `3543:95317`, `status-values.csv` 재고 상태 |
| 5 | Protocol | Pre-Treatment Protocol: Seegene Protocol (SG protocol) / Extraction Protocol: Test Protocol BB | 기존 원본 `3543:95353`, Seegene Protocol은 UI 기준 (2026-12-11 Tobe · UI 문구 대조) |
| 6 | Waste Bin/Bottle 상태별 수 | Full 10 / Almost Full 20 / Available 50 | 기존 원본 `3543:95412`, `status-values.csv` 폐기함/폐액통 상태 |
| 7 · 8 | 버튼 | Cancel / Quick Start | 기존 원본 `3543:95316` · `3543:95281` |

## 화면 표기 글자

| 화면 표기 글자 (영어) | 출처 | Language ID |
| --- | --- | --- |
| Quick Start | 화면 1 · 화면 8 · 케이스 Case 1-1 | LID-QUK-001 |
| Check samples, consumables, and reagents for the run. | 화면 1 · 케이스 Case 1-1 | LID-QUK-002 |
| Total Samples | 화면 2 | LID-RUN-017 |
| STAT Samples | 화면 2 | LID-RUN-018 |
| Check Consumables Stock | 화면 3 | LID-QUK-003 |
| Check Reagent Stock | 화면 4 | LID-QUK-004 |
| Insufficient | 화면 3 · 화면 4 | LID-DAS-028 |
| Low | 화면 3 · 화면 4 | LID-DAS-029 |
| Sufficient | 화면 3 · 화면 4 | LID-RUN-043 |
| Expired reagents are discarded or returned unused, depending on the instrument. | 화면 4-1 · 디스크립션 4-1 | LID-RUN-058 |
| Check Test Protocol | 화면 5 | LID-RUN-014 |
| Pre-Treatment Protocol | 화면 5 | LID-STN-002 |
| Extraction Protocol | 화면 5 | LID-STN-003 |
| Seegene Protocol | 화면 5 (Pre-Treatment Protocol 이름) | LID-RUN-065 |
| SG protocol | 화면 5 | LID-STN-013 |
| Check Waste Bin/Bottle | 화면 6 | LID-RUN-042 |
| Full | 화면 6 | LID-DAS-030 |
| Almost Full | 화면 6 | LID-DAS-031 |
| Available | 화면 6 | LID-RUN-059 |
| Cancel | 화면 7 · 케이스 Case 1-1 | LID-STN-021 |
