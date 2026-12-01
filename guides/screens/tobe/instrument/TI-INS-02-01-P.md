---
cid: TI-INS-02-01-P
pair_cid: LI-INS-02-01-P
tl_relation: 기능 추가   # 동일 | 권한 차이 | 기능 추가 | 단독
title: Management Popup
path: Instrument > All Tab > Management Popup
type: Popup          # Page | Popup | Tab
version: 2.1.18
date: 2026.11.19
author: 이상헌
client_mode: []
user_type: [Service, Admin, User]
policies: [POL-EQP-005, POL-EQP-009, POL-EQP-010]
basis: 2026-11-30 16:28 · history 8efc5dad3
basis_versions:
  rules: CURECA 작업규칙 @2026-11-30 16:01
  policy: CURECA 정책서 @2026-11-30 16:20
  glossary: 기준데이터 @2026-11-30 14:36
  screens: 화면 정의서 @2026-11-30 16:26
  common_ux: Common UX (common-ux/comm-index.md) @2026-11-30 13:19
source: tobe   # To-Be 화면 MD. 작업방에 그렸는지는 머리말 figma로 가름
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4228-8
---
# TI-INS-02-01-P Management Popup

- T/L 차이: T-IOS는 User Type이 Service일 때 사용 여부를 바꾸는 설정 Popup(Enable / Disable 라디오, 1-3, 3 [Save] · [Cancel]), L-IOS(LI-INS-02-01-P)는 모든 User Type이 조회만(Enabled Y / N, [OK])
- 호출하는 화면: Alert_013 · Alert_014 · Alert_015 · Toast_003 (3 [Save])
- 호출되는 곳: [TI-INS-02-T] All Tab 2-2 [Management]
- 반영 대기 항목: `pending/open.md`에서 이 CID로 찾음
- 화면 변경 이력: `screen-history.md`의 이 CID 줄

## 디스크립션

**0  Management Popup**
- 정의
  - Module 및 Device 장치의 사용 여부를 설정하는 Popup
  - <span style="color:red">사용 여부 변경은 User Type이 Service일 때만 가능, Admin · User는 조회만 가능</span>
- 동작
  - Instrument 메뉴의 <span style="color:red">Detail</span> 페이지에서 [Management] 클릭 시 진입
- 공통 UX 참고 : COMM-5-m(1/4)
- 정책 참고 : POL-EQP-009
- User Type : Service, Admin, User

**1  목록**
- 처음 진입 시 모든 아코디언이 열린 상태로 진입
- Serial No. : Module 또는 Device의 제조번호 노출
  - 제공하지 않을 때 '-' 표기
  - 실제 설치된 Module 및 Device를 구분하는 값으로 <span style="color:red">사용될</span> 예정
- Run-time : 아래 내역 참고
  - Run-time 집계 정의
    - 1) 집계 대상
      - Module : 전체
      - Device : Sample Processing, Sample Aliquoting, M9600, STARlet, Sealer, CFX96
    - 2) 집계 기준
      - Module 또는 Device 상태가 Running인 시간의 누적 값
    - 3) 데이터 저장 및 처리
      - 제어단에서 누적 Run-time을 집계하여 각 시스템(제어, L-IOS, T-IOS)의 데이터베이스(또는 파일)에 영구 저장 (Running 상태에서 다른 상태로 전환되는 시점에 저장)
      - Run-time 데이터가 데이터베이스(혹은 파일)에 저장되는 시점에 해당 데이터를 L-IOS로 전송하여 사용자에게 정보 제공 및 유지보수 기반 정보로 활용
      - Run-time에 기반하여 여러 Module 또는 CFX96 6대에 작업 배정 시, 균등하게 배정하여 특정 Module 또는 Device로의 작업 쏠림 방지
- 케이스 참고 : TI-INS-02-01-P/Case > Case 3
- 정책 참고 : POL-EQP-005

**1-1  Module Type(Dropdown)**
- Default : 진입 전 Detail 페이지에서 선택된 Module의 Type이 선택된 상태로 진입
- 드롭다운 리스트 항목
  - Sample Storage, Consumable Storage, Sample Pre-treatment, High-throughput Extraction, Flexible Extraction, PCR Setup, Plate Sealing, Universal PCR
- 정렬 기준 : 위에 적은 순서대로 정렬
- Module Type을 선택하면 그에 맞는 내용으로 자동 변경
- 공통 UX 참고 : COMM-5-h(1/2)

**1-2  아코디언**
- Module 안에 Device가 있을 때 아코디언 기능 제공
- 각각 따로 작동, N개를 동시에 열 수 있는 구조
- Module 안에 Device가 없을 때 아코디언 기능 미제공
- 케이스 참고 : TI-INS-02-01-P/Case > Case 1
- 공통 UX 참고 : COMM-5-a

**1-3  Radio 버튼 작동 방식**
- Module을 Disable로 바꾸면 하위 Device Unit도 자동으로 Disable이 선택되며 Enable은 선택할 수 없게 비활성화
- Module을 Disable에서 Enable로 바꾸면 Device Unit도 자동으로 Enable 상태로 변경
- <span style="color:red">Device Unit별 Enable / Disable은 한 Module 안에 같은 Device Unit이 2대 이상일 때만 노출</span>
- <span style="color:red">User Type이 Service일 때만 Radio 버튼 노출, Admin · User는 Enabled 값(Y / N)만 노출</span>
- 케이스 참고 : TI-INS-02-01-P/Case > Case 2
- 케이스 참고 : TI-INS-02-01-P/Case > Case 3
- 공통 UX 참고 : COMM-5-q
- 정책 참고 : POL-EQP-009

**2  Error Rate**
- <span style="color:red">User Type</span>에 따라 항목 노출
  - <span style="color:red">User Type이 Service일 때만</span> 노출
- 1) 집계 대상
  - Module : 전체
  - Device : Sample Processing, Sample Aliquoting, M9600, STARlet, Sealer, CFX96
- 2) 집계 기준
  - (가동 실패 횟수 / 총 가동 횟수) x 100
  - 총 가동 횟수 집계 기준
    - Prep Sample · Consumable 저장 Module : Module에 Trolley가 입고되어 가동이 시작된 시점
    - Prep Sample 전처리 Module : Module에 Sample이 장착된 Rack이 로딩되어 가동이 시작된 시점
    - Dx 전체 Module · Device : Module 또는 Device에 Plate가 입고되어 가동이 시작된 시점
  - 가동 실패 횟수 집계 기준 : 가동이 시작된 뒤(총 가동 횟수 집계 시점 이후), 오류로 가동이 중단된 시점 (단, Consumable 부족이나 Waste Bin Full로 가동이 중단된 것은 집계 제외)
- 3) 데이터 저장 및 처리
  - 제어단에서 누적 불량률을 집계하여 각 시스템(제어, L-IOS, T-IOS)의 데이터베이스(또는 파일)에 영구 저장 (가동 중단 발생 시점에 저장)
  - 불량률 데이터가 데이터베이스(혹은 파일)에 저장되는 시점에 해당 데이터를 L-IOS로 전송하여 사용자(엔지니어)에게 정보 제공 및 유지보수 기반 정보로 활용
  - 불량률에 기반하여 여러 Module 또는 CFX96 6대에 작업 배정 시, 불량률이 높은 Module 또는 Device로의 배정 우선순위를 낮춤
- 케이스 참고 : TI-INS-02-01-P/Case > Case 2
- 정책 참고 : POL-EQP-010

**3  [Save] 버튼**
- 유효성 체크
  - 정책
    - Module : 최소 1대 이상 Enabled 상태가 되어야 함
      - Module이 N대일 때 최소 1대는 Enabled, 1대일 때는 Disable로 변경 불가
      - 모두 Disable을 선택한 뒤 [Save] 클릭 시 Alert 노출 : Alert_014
    - Device Unit : Module이 Enabled일 때 Device가 최소 1대 이상 Enabled 상태가 되어야 함
      - 모두 Disable을 선택한 뒤 [Save] 클릭 시 Alert 노출 : Alert_015
  - 장비 상태 체크
    - 수정 가능한 상태 : <span style="color:red">장비 통합 상태가 Ready 또는 Not Initialized이고 장비 모듈 상태가 Ready 또는 Not Initialized일 때만 수정 가능</span>
    - 장비 상태가 Running일 때 Alert 노출 : Alert_013
- 유효성 체크가 정상으로 확인되면 내역 저장, Popup 닫힘, Toast 노출 : Toast_003
- Popup이 닫힌 뒤 Popup 진입 전 화면에서 새로고침 적용
- <span style="color:red">[Cancel]</span> 버튼
  - 클릭 시 해당 Popup 닫힘, 기존 진입 화면 유지
- <span style="color:red">User Type이 Admin · User일 때 [Save] · [Cancel] 대신 [OK] 노출, 클릭 시 Popup 닫힘</span>
- 케이스 참고 : TI-INS-02-01-P/Case > Case 2
- 정책 참고 : POL-EQP-009

## 케이스

### Case 1. Module에 Device Unit이 없는 Case

- 디스크립션 번호 : 1-2
- 근거 (기존 원본 / 디스크립션 조건 / 요청자) : 기존 원본
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -

#### 1-1. Sample Storage

- Module에 Device Unit이 없는 Case

### Case 2. <span style="color:red">User Type</span>별 노출 Case

- 디스크립션 번호 : 1-3, 2, 3
- 근거 (기존 원본 / 디스크립션 조건 / 요청자) : 기존 원본
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -

#### 2-1. <span style="color:red">User Type</span>=User or Admin일 경우, Error Rate 미표기

- <span style="color:red">User Type</span>=User or Admin일 경우, Error Rate 미표기
- <span style="color:red">사용 여부는 조회만 가능, Enabled 값(Y / N)과 [OK] 노출</span>

#### 2-2. <span style="color:red">User Type</span>=Service일 경우, Error Rate 표기

- <span style="color:red">User Type</span>=Service일 경우, Error Rate 표기

### Case 3. 모듈별 예시 노출 예시

- 디스크립션 번호 : 1, 1-3
- 근거 (기존 원본 / 디스크립션 조건 / 요청자) : 기존 원본
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -

#### 3-1. Module Type별 목록

- 모듈별 예시 노출 예시
- <span style="color:red">같은 Device Unit이 2대 이상인 Module만 Device Unit별 Enable / Disable 노출</span>

## Alert · Confirm · Toast

| 디스크립션 번호 | 종류 (Alert / Confirm / Toast) | 코드 | 언제 | 버튼 동작 |
| --- | --- | --- | --- | --- |
| 3 | Alert | Alert_014 | Module을 모두 Disable로 선택한 뒤 [Save] 클릭 시 | OK 선택 시 → 해당 Alert 닫힘, 기존 작업 화면 유지 |
| 3 | Alert | Alert_015 | Module이 Enabled일 때 Device를 모두 Disable로 선택한 뒤 [Save] 클릭 시 | OK 선택 시 → 해당 Alert 닫힘, 기존 작업 화면 유지 |
| 3 | Alert | Alert_013 | 장비 상태가 Running일 때 [Save] 클릭 시 | OK 선택 시 → 해당 Alert 닫힘, 기존 작업 화면 유지 |
| 3 | Toast | Toast_003 | 유효성 체크 통과 후 저장 시 | - |

## 화면 예시 글자

| 디스크립션 번호 | 요소 | 예시 값 | 기준 |
| --- | --- | --- | --- |
| 0 | Popup 제목 | Management | 기존 원본 (Instrument_asis TI-INS-02-01-P 3543:318226) |
| 1-1 | Module Type | Sample Pre-treatment | 기존 원본, `glossary/modules.csv` |
| 1 | 열 | Module - Device / Serial No. / Run-time(h) / Enabled | 기존 원본 (`Enable` → `Enabled` C26) |
| 1 · 1-3 | 9행 (Module · Device · Serial No. · Run-time(h) · Enable / Disable) | Sample Pre-treatment (1) · A123B123C1234f123 · 9,193 · Enable · Disable / Sample Aliquoting (Upper) · A123B123C1234f123 · 9,193 · Enable · Disable / Sample Aliquoting (Lower) · A123B123C1234f123 · 9,193 · Enable · Disable / Sample Pre-treatment (2) · A123B123C1234f123 · 9,193 · Enable · Disable / Sample Aliquoting (Upper) · A123B123C1234f123 · 9,193 · (라디오 없음) / Sample Processing (Lower) · A123B123C1234f123 · 9,193 · (라디오 없음) / Sample Pre-treatment (3) · A123B123C1234f123 · 9,193 · Enable · Disable / Sample Aliquoting (Upper) · A123B123C1234f123 · 9,193 · (라디오 없음) / Sample Processing (Lower) · A123B123C1234f123 · 9,193 · (라디오 없음) | 기존 원본 9행 (같은 Device Unit 1대인 행의 라디오 없음 C37), `glossary/module-units.csv` SamplePretreatment |
| 3 | 버튼 | Cancel / Save | 기존 원본 (`Cancle` → `Cancel` C24) |
| 1-2 | Case 1 조각 | 기존 원본 그대로 (Sample Storage (1) · (2) · (3), Cancel C24) | 기존 원본 (3543:318226 case) |
| 1-3 · 2 · 3 | Case 2-1 조각 | Sample Pre-treatment 목록, Enabled 열 Y / N, OK | 기존 원본 (3543:318226 case), 라디오 대신 Y / N · OK (C35, Q8 답 지금 그린 대로) |
| 2 | Case 2-2 조각 | 기존 원본 그대로 (Sample Storage (1) · (2), Error Rate 8%, Enabled 열 이름 C26) | 기존 원본 (3543:318226 case) |
| 1 · 1-3 | Case 3 조각 | 기존 원본 그대로, 바꾼 값만: 같은 Device Unit이 1대인 Device 행의 라디오 없음 (Sample Pre-treatment (2) · (3)의 Device, Enabled 열 이름 C26) | 기존 원본 (3543:319005, C37) |

## 화면 표기 글자

| 화면 표기 글자 (영어) | 출처 | Language ID |
| --- | --- | --- |
| Management | 화면 0 · 케이스 Case 1 ~ 3 | LID-INS-043 |
| Sample Pre-treatment | 화면 1-1 · 화면 1 · 케이스 Case 2-1 · 3-1 | LID-EVT-050 |
| Module - Device | 화면 1 · 케이스 Case 1 ~ 3 | LID-INS-044 |
| Serial No. | 화면 1 · 케이스 Case 1 ~ 3 | LID-INS-045 |
| Run-time(h) | 화면 1 · 케이스 Case 1 ~ 3 | LID-INS-017 |
| Enabled | 화면 1 · 케이스 Case 1 ~ 3 | LID-INS-003 |
| Error Rate | 케이스 Case 2-2 | LID-INS-019 |
| Sample Aliquoting (Upper) | 화면 1 · 케이스 Case 3-1 | LID-STA-057 |
| Sample Aliquoting (Lower) | 화면 1 · 케이스 Case 3-1 | LID-STA-058 |
| Sample Processing (Lower) | 화면 1 · 케이스 Case 3-1 | LID-STA-059 |
| Enable | 화면 1-3 · 케이스 Case 1 ~ 3 | LID-INS-046 |
| Disable | 화면 1-3 · 케이스 Case 1 ~ 3 | LID-INS-047 |
| Cancel | 화면 3 · 케이스 Case 1 · 2-2 · 3-1 | LID-STN-021 |
| Save | 화면 3 · 케이스 Case 1 · 2-2 · 3-1 | LID-STN-022 |
| OK | 케이스 Case 2-1 | LID-RUN-011 |
| Sample Storage | 케이스 Case 1-1 · 2-2 · 3-1 | LID-EVT-048 |
| Consumable Storage | 디스크립션 1-1 · 케이스 Case 3-1 | LID-EVT-049 |
| High-throughput Extraction | 디스크립션 1-1 · 케이스 Case 3-1 | LID-EVT-051 |
| Flexible Extraction | 디스크립션 1-1 · 케이스 Case 3-1 | LID-EVT-052 |
| PCR Setup | 디스크립션 1-1 · 케이스 Case 3-1 | LID-SPT-026 |
| Plate Sealing | 디스크립션 1-1 · 케이스 Case 3-1 | LID-SPT-032 |
| Universal PCR | 디스크립션 1-1 · 케이스 Case 3-1 | LID-EVT-053 |
| M9600 | 케이스 Case 3-1 | LID-EVT-058 |
| STARlet | 케이스 Case 3-1 | LID-EVT-059 |
| Sealer | 케이스 Case 3-1 | LID-INS-058 |
| CFX96 | 케이스 Case 3-1 | LID-EVT-060 |
| Y | 케이스 Case 2-1 | LID-INF-010 |
