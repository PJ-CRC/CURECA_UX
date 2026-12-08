---
cid: TI-STN-01
pair_cid: LI-STN-01
tl_relation: 기능 추가
title: Policy Setting
path: Policy Setting
type: Page
version: 2.0
date: 2026.06.15
author: BREX
client_mode: []
user_type: [Service, Admin]
policies: [POL-TST-001, POL-TST-002, POL-TST-003, POL-TST-004, POL-TST-005, POL-ACC-001]
basis: 2026-12-08 12:50 · history 50aa4f4e5
basis_versions:
  rules: CURECA 작업규칙 @2026-12-07 13:28
  policy: 없음 (적용한 정책서 없음, 규칙 저장소 policy/ @2026-12-08 10:37)
  glossary: 없음 (적용한 기준데이터 없음, 규칙 저장소 glossary/ @2026-12-08 10:36)
  screens: 없음 (적용한 화면 정의서 없음, 규칙 저장소 screens/ @2026-12-08 11:33)
  common_ux: Common UX (common-ux/comm-index.md) @2026-12-07 16:09
source: tobe
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5082-6
---
# TI-STN-01 Policy Setting

- T/L 차이: T-IOS에서 설정 · 변경(Cost Setting · Extraction Module Usage Setting · [Compare] · Setting count · PCR Protocol · General Setting · [Save]). L-IOS(LI-STN-01)는 같은 항목을 조회만 하고 Cost Setting이 없음
- 호출하는 화면: [TI-STN-01-01] Cost Setting (2 → Popup), [TI-STN-01-02] Extraction Module Usage Setting (3 → Popup), [TI-STN-01-03] Comparison Simulation (4-1 → Popup), [TI-STN-01-04] Analyze Breakpoint (4-3 → Popup), Alert_046 (4-3), Confirm_010 · Confirm_016 (9)
- 호출되는 곳: LNB > Setting > Policy Setting
- 반영 대기 항목: `pending/open.md`에서 이 CID로 찾음
- 화면 변경 이력: `screen-history.md`의 이 CID 줄

## 디스크립션

**0  Policy Setting 화면**
- 정의
  - 검사 정책 항목을 설정 · 변경하는 화면
- User Type : Service, Admin

**1  검사 정책 설정 배너**
- <span style="color:red">~~Default : 항상 노출~~</span>
- <span style="color:red">노출 조건</span>
  - <span style="color:red">장비 통합 상태가 Not Initialized 또는 Ready가 아닐 때 노출</span>
  - <span style="color:red">장비 통합 상태가 Not Initialized 또는 Ready일 때 미노출</span>
- 동작
  - 장비 <span style="color:red">통합</span> 상태가 Not Initialized 또는 Ready가 아닐 때 (2) ~ <span style="color:red">(9)</span> 기능 버튼 모두 비활성화
- 공통 UX 참고 : COMM-5-i
- 정책 참고 : POL-TST-001

**2  Cost Setting [Setting] 버튼**
- 동작
  - 선택 시 Popup 노출 : TI-STN-01-01
- 공통 UX 참고 : COMM-5-c
- 정책 참고 : POL-TST-003

**3  Extraction Module Usage Setting [Setting] 버튼**
- 동작
  - 선택 시 Popup 노출 : TI-STN-01-02
- 공통 UX 참고 : COMM-5-c
- 정책 참고 : POL-TST-005

**4  Nucleic Acid Extraction Device Allocation Policy 영역**
- Default : Prioritize Cost Reduction
- 동작
  - 선택 시 해당 항목 Radio Button 활성화
- 공통 UX 참고 : COMM-5-q
- 정책 참고 : POL-TST-004

**4-1  [Compare] 버튼**
- 동작
  - 선택 시 Popup 노출 : TI-STN-01-03
- 공통 UX 참고 : COMM-5-c
- 정책 참고 : POL-TST-004

**4-2  Setting count(Text Input)**
- 동작
  - 선택 시 Text Input에 입력(Key-in)
- Min/Max 값 : 1 ~ 94
  - 1 미만 값 입력 시 1로 자동 출력
  - 94 초과 값 입력 시 94로 자동 출력
- 공통 UX 참고 : COMM-5-t
- 정책 참고 : POL-TST-004

**4-3  Analyze Breakpoint 버튼**
- 동작
  - 선택 시 Popup 노출 : TI-STN-01-04
  - Cost Setting 미설정 상태에서 선택 시 Alert 노출 : Alert_046
- 공통 UX 참고 : COMM-5-c
- 정책 참고 : POL-TST-003, POL-TST-004

**5  PCR Protocol Setting 영역**
- Default : Cyclic-CMTA
- <span style="color:red">노출 항목</span>
  - <span style="color:red">Cyclic-CMTA (High-Purity Magnetic Bead Extraction)</span>
  - <span style="color:red">End Point-CMTA (Target-Specific Magnetic Bead Extraction)</span>
- 동작
  - 선택 시 해당 항목 Radio Button 활성화
- 공통 UX 참고 : COMM-5-q
- 정책 참고 : POL-TST-001

**6  General Setting 영역**
- 정의
  - 검사실 운영을 위한 추가 설정 영역

**6-1  Test Cut-off Time(Text Input)**
- Default : 06:00
- 동작
  - 선택 시 Text Input에 입력(Key-in)
- <span style="color:red">~~필드 입력 정의 참고 → 세부정의 참고~~</span>
- <span style="color:red">시(hh) Min/Max 값 : 00 ~ 23</span>
  - <span style="color:red">24 입력 시 00으로 자동 치환</span>
  - <span style="color:red">25 이상의 값 입력 시 23으로 자동 출력</span>
- <span style="color:red">분(mm) Min/Max 값 : 00 ~ 59</span>
  - <span style="color:red">60 이상의 값 입력 시 59로 자동 출력</span>
- 공통 UX 참고 : COMM-5-t
- 정책 참고 : POL-TST-002
- 케이스 참고 : TI-STN-01/Case > Case 1

**6-2  Allow Protocol Changes Before Test(Switch)**
- Default : On
- 동작
  - 선택 시 Switch 비활성화
  - <span style="color:red">Off이면 Run 준비의 Check Test Protocol 단계(Run Preparation Step 2)를 건너뛰고 Protocol Setting에서 Apply한 Protocol 적용</span>
- 공통 UX 참고 : COMM-5-q
- 정책 참고 : POL-TST-001

**7  NC/PC Dispensing Order 영역**
- 노출 조건
  - <span style="color:red">~~Service 계정으로 로그인 시~~ User Type이 Service일 때</span>, 해당 영역 노출
  - <span style="color:red">~~그 외 계정으로 로그인 시~~ 그 밖의 User Type일 때</span>, 해당 영역 미노출
- Default : NC-PC
- 공통 UX 참고 : COMM-5-q
- 정책 참고 : POL-TST-001, POL-ACC-001
- 케이스 참고 : TI-STN-01/Case > Case 2

**8  Sample Dispensing Options 영역**
- 노출 조건
  - <span style="color:red">~~Service 계정으로 로그인 시~~ User Type이 Service일 때</span>, 해당 영역 노출
  - <span style="color:red">~~그 외 계정으로 로그인 시~~ 그 밖의 User Type일 때</span>, 해당 영역 미노출
- Default : 96-DWP
- 공통 UX 참고 : COMM-5-q
- 정책 참고 : POL-TST-001, POL-ACC-001
- 케이스 참고 : TI-STN-01/Case > Case 2

**9  [Save] 버튼**
- Default : 비활성화
- 활성화 조건
  - (1) ~ (8) 항목 중 값 변경 시 활성화
  - 값 수정 후 최종 데이터가 기존 값과 동일하더라도 활성화 유지
- 동작
  - 선택 시 Confirm 노출 : Confirm_010
  - <span style="color:red">값 수정 후 [Save] 없이 다른 메뉴로 이동 시 Confirm 노출 : Confirm_016</span>
- 공통 UX 참고 : COMM-5-c
- 정책 참고 : POL-TST-001

## 케이스

### Case 1. Input field Case 정의

- 디스크립션 번호 : 6-1
- 근거 (기존 원본 / 디스크립션 조건 / 요청자) : 기존 원본
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -

#### 1-1. (6-1) Typing Case_Key in

- 06:00 입력

#### 1-2. (6-1) 시/분 입력 초과 Case → 최대값으로 자동 조정

- 시(hh) Min/Max 값 : 00 ~ 23
  - 사용자가 24 입력 시 → ‘00’으로 자동 치환
  - 사용자가 25 이상의 값 입력 시 → ‘23’으로 자동 출력
- 분(mm) Min/Max 값 : 00 ~ 59
  - 사용자가 60 이상의 값 입력 시 → ‘59’로 자동 출력

### Case 2. User Type에 따른 노출 영역

- 디스크립션 번호 : 7, 8
- 근거 (기존 원본 / 디스크립션 조건 / 요청자) : 요청자
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -

#### 2-1. User Type이 Admin일 때

- NC/PC Dispensing Order · Sample Dispensing Options 영역 미노출

## Alert · Confirm · Toast

| 디스크립션 번호 | 종류 (Alert / Confirm / Toast) | 코드 | 언제 | 버튼 동작 |
| --- | --- | --- | --- | --- |
| 4-3 | Alert | Alert_046 | Cost Setting 미설정 상태에서 Analyze Breakpoint 선택 시 | OK 선택 시 → 닫힘, 데이터 반영 없음 |
| 9 | Confirm | Confirm_010 | [Save] 선택 시 | OK 선택 시 → 데이터 저장 & Alert_017 노출 / Close 선택 시 → 해당 Alert 닫힘 |
| 9 | Confirm | Confirm_016 | 값 수정 후 [Save] 없이 다른 메뉴로 이동 시 | 카탈로그 Confirm_016 버튼 동작 그대로 |

## 화면 예시 글자

| 디스크립션 번호 | 요소 | 예시 값 | 기준 |
| --- | --- | --- | --- |
| 1 | 배너 문구 | Policy settings are only available when the instrument status is "Not Initialized" or "Ready". | 기존 원본 (Policy Setting_asis TI-STN-01 `3543:522708`), 공통 글자 규칙 |
| 4 | 선택 값 | Prioritize Cost Reduction | POL-TST-004 Default |
| 4-2 | Setting count | 64 | 기존 원본 |
| 5 | 선택 값 | Cyclic-CMTA | POL-TST-001 Default |
| 6-1 | Test Cut-off Time | 06:00 | POL-TST-002 Default |
| 6-2 | Allow Protocol Changes Before Test | On | POL-TST-001 Default (기존 원본 화면은 Off) |
| 7 | 선택 값 | NC-PC | POL-TST-001 Default |
| 8 | 선택 값 | 96-DWP | POL-TST-001 Default |
| Case 1 | 입력 예시 | 06:00 / 24:00 → 00:00 / 27:00 → 23:00 / 06:78 → 06:59 | 기존 원본 TI-STN-01 / 세부정의 `3543:523249` |

## 화면 표기 글자

| 화면 표기 글자 (영어) | 출처 | Language ID |
| --- | --- | --- |
| Policy Setting | 화면 제목 | LID-STN-104 |
| Policy settings are only available when the instrument status is "Not Initialized" or "Ready". | 화면 1 | LID-STN-105 |
| Cost Setting | 화면 2 | LID-STN-107 |
| Enter consumables and reagents cost. | 화면 2 | LID-STN-108 |
| Setting | 화면 2 · 화면 3 | LID-STN-143 |
| Extraction Module Usage Setting | 화면 3 | LID-STN-109 |
| Select extraction devices for each test. | 화면 3 | LID-STN-110 |
| Nucleic Acid Extraction Device Allocation Policy | 화면 4 | LID-STN-111 |
| Establish priority settings for extraction devices to minimize test costs and TAT (Turnaround Time). | 화면 4 | LID-STN-112 |
| Compare | 화면 4-1 | LID-STN-145 |
| Prioritize Cost Reduction | 화면 4 | LID-STN-113 |
| Prioritize High-throughput Extraction for optimal number you entered or more samples; otherwise, prioritize Flexible Extraction. | 화면 4 | LID-STN-114 |
| Setting count | 화면 4-2 | LID-STN-115 |
| Analyze Breakpoint | 화면 4-3 | LID-STN-144 |
| Prioritize TAT Reduction | 화면 4 | LID-STN-117 |
| Minimize turnaround time by prioritizing High-throughput Extraction | 화면 4 | LID-STN-118 |
| PCR Protocol Setting | 화면 5 | LID-STN-119 |
| Select the PCR protocol type to be applied to Anyplex II STI, HPV products. | 화면 5 | LID-STN-120 |
| Cyclic-CMTA | 화면 5 | LID-STN-121 |
| High-Purity Magnetic Bead Extraction | 화면 5 | LID-STN-122 |
| End Point-CMTA | 화면 5 | LID-STN-123 |
| Target-Specific Magnetic Bead Extraction | 화면 5 | LID-STN-124 |
| General Setting | 화면 6 | LID-STN-125 |
| Additional configuration options for laboratory operations. | 화면 6 | LID-STN-126 |
| Test Cut-off Time | 화면 6-1 | LID-STN-127 |
| Sets the daily cut-off time for laboratory testing. | 화면 6-1 | LID-STN-128 |
| Allow Protocol Changes Before Test | 화면 6-2 | LID-STN-129 |
| Allow editing protocol settings before testing. | 화면 6-2 | LID-STN-130 |
| * If set to ‘OFF’, the protocol specified as ‘Apply’ in ‘Protocol Setting’ will be applied, and ‘Run Preparation Step. 2’ will be skipped. | 화면 6-2 | LID-STN-131 |
| NC/PC Dispensing Order | 화면 7 | LID-STN-132 |
| Select the dispensing order of NC and PC on the PCR plate. | 화면 7 | LID-STN-133 |
| NC-PC | 화면 7 | LID-STN-134 |
| Negative control is dispensed before Positive control | 화면 7 | LID-STN-135 |
| PC-NC | 화면 7 | LID-STN-136 |
| Positive control is dispensed before Negative control | 화면 7 | LID-STN-137 |
| Sample Dispensing Options | 화면 8 | LID-STN-138 |
| Choose how to dispense samples: directly to the DWP or via a standard tube. | 화면 8 | LID-STN-139 |
| 96-DWP | 화면 8 | LID-STN-484 |
| Dispense directly to the DWP | 화면 8 | LID-STN-140 |
| Standard Tube | 화면 8 | LID-STN-141 |
| Dispense via a standard tube | 화면 8 | LID-STN-142 |
| Save | 화면 9 | LID-STN-022 |
