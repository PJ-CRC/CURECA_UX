---
cid: LI-INS-02-T
pair_cid: TI-INS-02-T
tl_relation: 기능 추가   # 동일 | 권한 차이 | 기능 추가 | 단독
title: All Tab
path: Instrument > All Tab
type: Tab          # Page | Popup | Tab
version: 2.1.18
date: 2026.12.09
author: 최고관리자
client_mode: [Main Mode, Console Mode, MS Mode]
user_type: [Service, Admin, User]
policies: [POL-EQP-001, POL-EQP-004, POL-EQP-005, POL-EQP-008, POL-EQP-009, POL-EVT-001]
basis: 2026-12-09 15:55 · history cb5f5b1e4
basis_versions:
  rules: CURECA 작업규칙 @2026-12-07 13:28
  policy: CURECA 정책서 @2026-12-09 15:12
  glossary: 기준데이터 @2026-12-09 15:12
  screens: 화면 정의서 @2026-12-09 15:48
  common_ux: Common UX (common-ux/comm-index.md) @2026-12-09 14:23
source: tobe   # To-Be 화면 MD. 작업방에 그렸는지는 머리말 figma로 가름
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4228-15
---
# LI-INS-02-T All Tab

- T/L 차이: L-IOS에만 3 Door의 Lock Status · [Unlock] / [Lock] 버튼과 3-1이 있고, 2-2 [Management]가 L-IOS용 Popup(LI-INS-02-01-P, 조회만)을 엶
- 호출하는 화면: [LI-INS-02-01-P] Management Popup (2-2), Confirm_008 · Alert_048 (3-1), Event History Popup (1-3 Event 아이콘, 7-1 [More])
- 호출되는 곳: [LI-INS-01-T] Overview Tab 1 Tab (All) · 3-4 [View All]
- 반영 대기 항목: `pending/open.md`에서 이 CID로 찾음
- 화면 변경 이력: `screen-history.md`의 이 CID 줄

## 디스크립션

**0  All Tab 화면**
- 정의
  - 전체 장비 정보를 목록 형태로 제공하는 화면
  - Module 목록에서 고른 Module의 Unit 단위 상세 정보 제공
- User Type : Service, Admin, User
- L-IOS Client Mode : Main Mode, Console Mode, MS Mode

**1  Module 목록(왼쪽 영역)**
- 한 페이지에 최대 10개 노출(1920*1080 기준)
- 정렬 : Module Name 기준 오름차순
- 처음 진입 시 첫 번째 Unit이 선택된 상태로 노출
- 컬럼 항목
  - Module · Connected · Status · Door · Enabled · <span style="color:red">~~Run-time(h) ·~~</span> Event 순서로 노출
  - Connected : Module의 연결 상태 노출
    - 상태값 : Connected / Disconnected
  - Status : Module의 작동 상태 노출
    - 상세 정의는 Common UX 기준 따름
  - ~~Enable~~ → Enabled : 장비의 사용 여부 값 표기
    - Enabled = Y / Disabled = N
  - <span style="color:red">~~Run-time : 장비가 Running 상태였던 시간 기준으로 표기~~</span>
    - <span style="color:red">~~Run-time = 상태가 Running인 시간의 총합~~</span>
    - <span style="color:red">~~11시간 55분일 때 11h로 표기 (분 단위 버림)~~</span>
    - <span style="color:red">~~Run-time 집계 정의~~</span>
      - <span style="color:red">~~1) 집계 대상~~</span>
        - <span style="color:red">~~Module : 전체~~</span>
        - <span style="color:red">~~Device : Sample Processing, Sample Aliquoting, M9600, STARlet, Sealer, CFX96~~</span>
      - <span style="color:red">~~2) 집계 기준~~</span>
        - <span style="color:red">~~Module 또는 Device 상태가 Running인 시간의 누적 값~~</span>
      - <span style="color:red">~~3) 데이터 저장 및 처리~~</span>
        - <span style="color:red">~~제어단에서 누적 Run-time을 집계하여 각 시스템(제어, L-IOS, T-IOS)의 데이터베이스(또는 파일)에 영구 저장 (Running 상태에서 다른 상태로 전환되는 시점에 저장)~~</span>
        - <span style="color:red">~~Run-time 데이터가 데이터베이스(혹은 파일)에 저장되는 시점에 해당 데이터를 L-IOS로 전송하여 사용자에게 정보 제공 및 유지보수 기반 정보로 활용~~</span>
        - <span style="color:red">~~Run-time에 기반하여 여러 Module 또는 CFX96 6대에 작업 배정 시, 균등하게 배정하여 특정 Module 또는 Device로의 작업 쏠림 방지~~</span>
- 페이지네이션 : Type 1 Number
- 데이터가 없을 때 목록 영역에 No data available. 문구 노출 (COMM-5-g Case 1 No Data)
- 공통 UX 참고 : COMM-5-g
- 공통 UX 참고 : COMM-5-l
- 정책 참고 : POL-EQP-001
- <span style="color:red">~~정책 참고 : POL-EQP-005~~</span>

**1-1  검색 필터(Dropdown)**
- Module Name 검색 기능
- 텍스트 입력(Search) 방식으로 검색 가능
- Default : All Modules
- 데이터 : 전체 Module List 기준
- 정렬 기준 : 오름차순 정렬
- 공통 UX 참고 : COMM-5-h(1/2)

**1-2  Module 개수 표기**
- Module List 타이틀 옆에 (n) 값 노출
- 현재 목록에 해당하는 Module 수 노출 (해당 페이지가 아닌 목록의 총 개수)

**1-3  Event 아이콘**
- Module 단위 Event 현황 확인 및 접근
- 기능 및 동작
  - 아이콘 클릭 시 해당 Module Name으로 필터링된 Event History Popup 노출 (Error와 Warning은 따로 클릭되지 않고 같은 영역에서 접근)
  - 필터링 조건 : 클릭한 Module Name과 일치하는 Event만 필터링하여 노출 (최신순)
  - 박스 안 숫자 : Level별로 Status가 Open인 Event 수를 세어 노출 (Event가 0건이어도 클릭 가능)
  - 빨간 박스 : Error 수 / 노란 박스 : Warning 수
- 정책 참고 : POL-EVT-001

**1-4  Door 상태값 표기**
- 열림 : Open / 닫힘 : Closed
- Door가 여러 개인 Module(Sample Storage, Door가 여러 개인 제조사의 Sample Pre-treatment)
  - 하나라도 열려 있을 때 : Open
  - 모두 닫혀 있을 때 : Closed
- 정책 참고 : POL-EQP-001

**2  Module Details(오른쪽 영역)**
- Module 안 Unit 단위 장비의 상세 정보를 확인하는 영역
- Title : Module명 + 인덱스 표기

**2-2  [Management] 버튼**
- 클릭 시 Popup 노출 : LI-INS-02-01-P

**3  Door**
- Module의 Door Status와 Lock Status 확인
- Lock Status : Locked / Unlocked
- Locked → [Unlock] 버튼, Unlocked → [Lock] 버튼 노출
- 케이스 참고 : LI-INS-02-T/Case > Case 1
- 정책 참고 : POL-EQP-008

**3-1  [Unlock] / [Lock] 버튼**
- [Unlock] 클릭 시
  - Door Control과 같은 흐름으로 잠금 해제
  - 조건부 허용 Module의 장비 모듈 상태가 Running이면 Confirm 노출 : Confirm_008, 확인 뒤 Pausing → Paused가 되면 잠금 해제
  - 그 밖에 잠금 해제가 가능한 때는 바로 잠금 해제
  - 잠금 해제가 불가능한 때는 [Unlock] Disabled
- [Lock] 클릭 시 (Lock Status = Unlocked일 때)
  - 바로 잠금 → Lock Status Locked, 버튼은 [Unlock]으로 바뀜
  - [Lock] 버튼은 늘 활성화(Enabled) 상태로 노출
  - Door가 Open이면 [Lock] 클릭 시 Alert 노출 : Alert_048
- 화면 참고 : LI-INS-01-P
- 정책 참고 : POL-EQP-004
- 정책 참고 : POL-EQP-008

**4  Device**
- Device : Module에 속한 검사 장비 상태 확인
- Unit : Device 장비명 노출
- Connected : Device 연결 상태 노출
- Status : Device 작동 상태 노출 (Ready, Running, Error)
- ~~Enable~~ → Enabled
  - 해당 없을 때 '-' 표기
  - 상태값 : 사용(Enabled) = Y, 사용 안 함(Disabled) = N
  - T-IOS에서 사용 여부 설정 가능
- 화면 참고 : TI-INS-02-01-P
- 공통 UX 참고 : COMM-4-a(3/4)

**5  Storage**
- Sample · Consumable · Reagent를 저장하는 Unit의 정보를 확인하는 영역
- Unit : Storage 장비명 노출
- Docking Status : Trolley 단위로 입고하는 Unit일 때 상태 노출
  - Sample · Consumable · Reagent 투입 구역 Trolley 또는 Drawer의 열림 / 닫힘 상태 노출
- Storage Type : 상온 저장소 여부 및 냉장 저장소 여부 노출
- Current Temp. : Storage Type이 Refrigerator일 때 해당 냉장 장치의 현재 온도 노출
- 공통 UX 참고 : COMM-4-a(3/4)

**6  Waste**
- Consumable · Reagent 사용 후 폐기되는 Waste Unit 현황 확인
- Unit : Waste Bin/Bottle 장비명 노출
- Docking Status : Waste Bin 문의 열림 / 닫힘 상태 노출
  - Docking Status가 없는 것은 '-'로 표기
- Waste Bin/Bottle Status : Waste Bin 폐기물 양 상태값 노출
- 케이스 참고 : LI-INS-02-T/Case > Case 1
- 공통 UX 참고 : COMM-4-a(3/4)

**7  Event History**
- 선택된 장비의 Event 내역을 확인하는 영역
- 발생 시간 기준 최신순으로 Status가 Open인 Event 최대 4건 노출
- Date/Time 표기 방법
  - 오늘일 때 : hh:mm:ss(시:분:초)
  - 오늘 이전일 때 : mm-dd(월-일)
- Event가 없을 때 목록 영역에 No data available. 문구 노출 (COMM-5-g Case 1 No Data)
- 정책 참고 : POL-EVT-001

**7-1  [More] 버튼**
- 버튼 클릭 시 Event History Popup 노출
- 필터링 조건 : 클릭한 Module Name과 일치하는 Event만 필터링하여 노출 (최신순)

## 케이스

### Case 1. Sample Pre-treatment 제조사별 Door · Waste Bin/Bottle 구성

- 디스크립션 번호 : 3, 6
- 근거 (기존 원본 / 디스크립션 조건 / 요청자) : 요청자
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -

#### 1-1. 로체시스템즈 장비

- Door : 상하부 도어가 통합된 형태로 Door 하나 노출
- Waste Bin/Bottle : Tip과 Film을 Waste Bin 둘에 나눠 버리는 형태로 Tip Waste Bin · Film Waste Bin · Liquid Waste Bottle을 층(Upper · Lower)마다 노출

#### 1-2. 단디메카 장비

- Door : 상하부 도어가 분리된 형태로 Door (Upper) · Door (Lower) · Door (Rear) 노출
- Waste Bin/Bottle : Tip과 Film을 Waste Bin 하나에 함께 버리는 형태로 Waste Bin · Liquid Waste Bottle을 층(Upper · Lower)마다 노출

## Alert · Confirm · Toast

| 디스크립션 번호 | 종류 (Alert / Confirm / Toast) | 코드 | 언제 | 버튼 동작 |
| --- | --- | --- | --- | --- |
| 3-1 | Confirm | Confirm_008 | 조건부 허용 Module의 장비 모듈 상태가 Running일 때 [Unlock] 클릭 시 | OK 선택 시 → Pausing으로 전환 후 Paused가 되면 잠금 해제 / Cancel 선택 시 → Confirm 닫힘 |
| 3-1 | Alert | Alert_048 | Door가 Open(Unlocked)일 때 [Lock] 클릭 시 | OK 선택 시 → Alert 닫힘 |

## 화면 예시 글자

| 디스크립션 번호 | 요소 | 예시 값 | 기준 |
| --- | --- | --- | --- |
| - | 화면 제목 | Instrument | 기존 원본 (Instrument_asis LI-INS-02-T 3543:336701, `Instruments` → `Instrument` C20) |
| - | Tab | Overview / All / Sample Storage / Consumable Storage / Sample Pre-treatment / High-throughput Extraction / Flexible Extraction / PCR Setup / Plate Sealing / Universal PCR | `glossary/modules.csv` (C16) |
| 1-1 · 1-2 | 목록 제목 · 검색 | Module List (34) / All Modules | 기존 원본 |
| 1 | 열 | Module / Connected / Status / Door / Enabled / Event | 기존 원본 (순서 C21), Run-time(h) 열 없앰 (요청 R026 · DS-0058) |
| 1 | 10행 (Module · Connected · Status · Door · Enabled · Event Error · Warning) | Universal PCR (2) · Connected · Running · Closed · Y · 10 · 10 / Sample Storage (2) · Connected · Running · Closed · Y · 10 · 10 / Consumable Storage (1) · - · - · - · N · - / Consumable Storage (2) · Connected · Running · Closed · Y · 10 · 10 / Sample Pre-treatment (1) · Connected · Running · Closed · Y · 10 · 10 / Sample Pre-treatment (2) · Connected · Running · Closed · Y · 10 · 10 / High-throughput Extraction (1) · Connected · Running · Closed · Y · 10 · 10 / High-throughput Extraction (2) · Connected · Running · Closed · Y · 10 · 10 / Flexible Extraction (1) · Connected · Running · Closed · Y · 10 · 10 / Flexible Extraction (2) · Connected · Running · Closed · Y · 10 · 10 | 기존 원본 10행 (열 순서 · Connected 값 C21, 이름 (번호) C13, Connected 상태값 `glossary/status-values.csv` C8) |
| 1 | 페이지네이션 | 1 ~ 10 (2쪽 선택) | 기존 원본 |
| 2 | 상세 제목 · 버튼 | Universal PCR (2) / Management | 기존 원본 (C13) |
| 3 | Door 표 | Door · Status · Lock Status / Door · Closed · Locked · Unlock | 기존 원본, `glossary/module-units.csv` UniversalPcr Door |
| 4 | Device 표 | Unit · Connected · Status · Enabled / CFX96 (1) · Connected · Running · Y / CFX96 (2) · Connected · Running · Y / CFX96 (3) · - · - · N / CFX96 (4) · Connected · Running · Y / CFX96 (5) · Connected · Running · Y / CFX96 (6) · Connected · Running · Y | 기존 원본 6행 그대로 |
| 5 | Storage 표 | Unit · Docking Status · Storage Type · Current Temp. / No data available. | 기존 원본, Current Temp. 요청자 확인 (C1), 빈 문구는 Common UX COMM-5-g Case 1 (LID-COM-MSG-001) |
| 6 | Waste Bin/Bottle 표 | Unit · Docking Status · Waste Bin/Bottle Status / Waste Bin · - · Available | 기존 원본 (C12 · C14), `glossary/module-units.csv` UniversalPcr WasteBin, `glossary/status-values.csv` 폐기함 |
| 7 | Event History 표 | Description · Level · Date/Time / Pick up fail · Error · 15:57:20 (3행) / Pick up fail · Error · 04-09 | 기존 원본 4행 그대로 |
| 3 · 6 | Case 1 조각 (Door 표 · Waste Bin/Bottle 표) | 1-1 Door · Closed · Locked · Unlock / Tip Waste Bin (Upper) · Tip Waste Bin (Lower) · Film Waste Bin (Upper) · Film Waste Bin (Lower) · Liquid Waste Bottle (Upper) · Liquid Waste Bottle (Lower) · - · Available / 1-2 Door (Upper) · Door (Lower) · Door (Rear) · Closed · Locked · Unlock / Waste Bin (Upper) · Waste Bin (Lower) · Liquid Waste Bottle (Upper) · Liquid Waste Bottle (Lower) · - · Available | `glossary/module-units.csv` SamplePretreatment, `glossary/status-values.csv` |

## 화면 표기 글자

| 화면 표기 글자 (영어) | 출처 | Language ID |
| --- | --- | --- |
| Instrument | 화면 제목 | LID-EVT-005 |
| Overview | 화면 Tab | LID-IVT-003 |
| All | 화면 Tab | LID-EVT-003 |
| Sample Storage | 화면 Tab · 화면 1 | LID-EVT-048 |
| Consumable Storage | 화면 Tab · 화면 1 | LID-EVT-049 |
| Sample Pre-treatment | 화면 Tab · 화면 1 | LID-EVT-050 |
| High-throughput Extraction | 화면 Tab · 화면 1 | LID-EVT-051 |
| Flexible Extraction | 화면 Tab · 화면 1 | LID-EVT-052 |
| PCR Setup | 화면 Tab | LID-SPT-026 |
| Plate Sealing | 화면 Tab | LID-SPT-032 |
| Universal PCR | 화면 Tab · 화면 1 · 화면 2 | LID-EVT-053 |
| Module List | 화면 1-2 | LID-INS-015 |
| All Modules | 화면 1-1 | LID-INS-051 |
| Module | 화면 1 | LID-EVT-012 |
| Connected | 화면 1 · 화면 4 | LID-INS-005 |
| Disconnected | 디스크립션 1 | LID-INS-006 |
| Status | 화면 1 · 화면 3 · 화면 4 | LID-INS-016 |
| Door | 화면 1 · 화면 3 · 케이스 Case 1-1 | LID-INS-011 |
| Enabled | 화면 1 · 화면 4 | LID-INS-003 |
| Event | 화면 1 | LID-INS-018 |
| Running | 화면 1 · 화면 4 | LID-DAS-023 |
| Closed | 화면 1 · 화면 3 · 케이스 Case 1 | LID-EVT-043 |
| Management | 화면 2-2 | LID-INS-043 |
| Lock Status | 화면 3 | LID-INS-063 |
| Locked | 화면 3 · 케이스 Case 1 | LID-INS-030 |
| Unlocked | 디스크립션 3 | LID-INS-031 |
| Unlock | 화면 3-1 · 케이스 Case 1 | LID-INS-013 |
| Lock | 디스크립션 3-1 | LID-INS-053 |
| Device | 화면 4 | LID-INS-020 |
| Unit | 화면 4 · 화면 5 · 화면 6 | LID-EVT-013 |
| Storage | 화면 5 | LID-INS-021 |
| Docking Status | 화면 5 · 화면 6 | LID-INS-022 |
| Storage Type | 화면 5 | LID-INS-023 |
| Current Temp. | 화면 5 | LID-INS-064 |
| No data available. | 화면 5 · 디스크립션 1 · 디스크립션 7 | LID-COM-MSG-001 |
| Waste Bin/Bottle | 화면 6 | LID-IVT-053 |
| Waste Bin/Bottle Status | 화면 6 | LID-IVT-010 |
| Waste Bin | 화면 6 · 케이스 Case 1-2 | LID-IVT-066 |
| Available | 화면 6 · 케이스 Case 1 | LID-RUN-059 |
| Event History | 화면 7 | LID-EVT-001 |
| More | 화면 7-1 | LID-SPT-015 |
| Description | 화면 7 | LID-EVT-011 |
| Level | 화면 7 | LID-EVT-014 |
| Date/Time | 화면 7 | LID-IVT-040 |
| Error | 화면 7 | LID-EVT-037 |
| Door (Upper) | 케이스 Case 1-2 | LID-INS-034 |
| Door (Lower) | 케이스 Case 1-2 | LID-INS-035 |
| Door (Rear) | 케이스 Case 1-2 | LID-INS-036 |
| Tip Waste Bin (Upper) | 케이스 Case 1-1 | LID-IVT-069 |
| Tip Waste Bin (Lower) | 케이스 Case 1-1 | LID-INS-055 |
| Film Waste Bin (Upper) | 케이스 Case 1-1 | LID-INS-056 |
| Film Waste Bin (Lower) | 케이스 Case 1-1 | LID-INS-057 |
| Liquid Waste Bottle (Upper) | 케이스 Case 1 | LID-IVT-116 |
| Liquid Waste Bottle (Lower) | 케이스 Case 1 | LID-IVT-117 |
| Waste Bin (Upper) | 케이스 Case 1-2 | LID-IVT-147 |
| Waste Bin (Lower) | 케이스 Case 1-2 | LID-IVT-148 |
