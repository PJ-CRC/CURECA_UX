---
cid: LI-STN-01
pair_cid: TI-STN-01
tl_relation: 기능 추가
title: Policy Setting
path: Setting > Policy Setting
type: Page
version: 2.0
date: 2026.06.15
author: BREX
client_mode: [Main Mode, Console Mode, MS Mode]
user_type: [Service, Admin]
policies: [POL-TST-001, POL-TST-002, POL-TST-003, POL-TST-004, POL-ACC-001]
basis: 2026-12-08 12:50 · history 50aa4f4e5
basis_versions:
  rules: CURECA 작업규칙 @2026-12-07 13:28
  policy: 없음 (적용한 정책서 없음, 규칙 저장소 policy/ @2026-12-08 10:37)
  glossary: 없음 (적용한 기준데이터 없음, 규칙 저장소 glossary/ @2026-12-08 10:36)
  screens: 없음 (적용한 화면 정의서 없음, 규칙 저장소 screens/ @2026-12-08 11:33)
  common_ux: Common UX (common-ux/comm-index.md) @2026-12-07 16:09
source: tobe
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5082-15
---
# LI-STN-01 Policy Setting

- T/L 차이: L-IOS는 View 화면(설정 값 조회만). Cost Setting · [Compare] · [Save]가 없고 Extraction Module Usage Setting 버튼이 [View]
- 호출하는 화면: [LI-STN-01-02] Extraction Module Usage Setting (2 → Popup), [LI-STN-01-04] Analyze Breakpoint (3 → Popup), Alert_046 (3)
- 호출되는 곳: LNB > Setting > Policy Setting
- 반영 대기 항목: `pending/open.md`에서 이 CID로 찾음
- 화면 변경 이력: `screen-history.md`의 이 CID 줄

## 디스크립션

**0  Policy Setting 화면**
- 정의
  - 검사 정책 항목을 조회하는 View 화면
- User Type : Service, Admin
- L-IOS Client Mode : Main Mode, Console Mode, MS Mode

**1  Policy Setting**
- 정의 : L-IOS에서는 View 화면 제공
  - 세부 항목 설정의 경우 T-IOS 화면에서 가능 (only)
- 정책 참고 : POL-TST-001

**2  Extraction Module Usage Setting [View] 버튼**
- 동작
  - 선택 시 Popup 노출 : LI-STN-01-02
- 공통 UX 참고 : COMM-5-c
- 정책 참고 : POL-TST-005

**3  Analyze Breakpoint 버튼**
- 동작
  - 선택 시 Popup 노출 : <span style="color:red">~~LI-STN-01-03~~ LI-STN-01-04</span>
  - <span style="color:red">Cost Setting(T-IOS) 미설정 상태에서 선택 시 Alert 노출 : Alert_046</span>
- 공통 UX 참고 : COMM-5-c
- 정책 참고 : POL-TST-004

**4  NC/PC Dispensing Order 영역**
- 노출 조건
  - <span style="color:red">~~Service 계정으로 로그인 시~~ User Type이 Service일 때</span>, 해당 영역 노출
  - <span style="color:red">~~그 외 계정으로 로그인 시~~ 그 밖의 User Type일 때</span>, 해당 영역 미노출
- Default : NC-PC
- 공통 UX 참고 : COMM-5-q
- 정책 참고 : POL-TST-001, POL-ACC-001
- 케이스 참고 : LI-STN-01/Case > Case 1

**5  Sample Dispensing Options 영역**
- 노출 조건
  - <span style="color:red">~~Service 계정으로 로그인 시~~ User Type이 Service일 때</span>, 해당 영역 노출
  - <span style="color:red">~~그 외 계정으로 로그인 시~~ 그 밖의 User Type일 때</span>, 해당 영역 미노출
- Default : 96-DWP
- 공통 UX 참고 : COMM-5-q
- 정책 참고 : POL-TST-001, POL-ACC-001
- 케이스 참고 : LI-STN-01/Case > Case 1

**6  <span style="color:red">Nucleic Acid Extraction Device Allocation Policy 영역</span>**
- <span style="color:red">정의 : 설정된 추출 장치 할당 정책과 Count 조회</span>
- <span style="color:red">Default : Prioritize Cost Reduction</span>
- 공통 UX 참고 : COMM-5-q
- 정책 참고 : POL-TST-004

**7  <span style="color:red">PCR Protocol Setting 영역</span>**
- <span style="color:red">정의 : 설정된 PCR Protocol 조회</span>
- <span style="color:red">노출 항목</span>
  - <span style="color:red">Cyclic-CMTA (High-Purity Magnetic Bead Extraction)</span>
  - <span style="color:red">End Point-CMTA (Target-Specific Magnetic Bead Extraction)</span>
- <span style="color:red">Default : Cyclic-CMTA</span>
- 공통 UX 참고 : COMM-5-q
- 정책 참고 : POL-TST-001

**8  <span style="color:red">General Setting 영역</span>**
- <span style="color:red">정의 : 검사실 운영을 위한 추가 설정 값 조회</span>

**8-1  <span style="color:red">Test Cut-off Time</span>**
- <span style="color:red">Default : 06:00</span>
- 정책 참고 : POL-TST-002

**8-2  <span style="color:red">Allow Protocol Changes Before Test(Switch)</span>**
- <span style="color:red">Default : On</span>
- 표기 : Switch 안에 현재 값 On / Off 노출
- <span style="color:red">Off이면 Run 준비의 Check Test Protocol 단계(Run Preparation Step 2)를 건너뛰고 Protocol Setting에서 Apply한 Protocol 적용</span>
- 공통 UX 참고 : COMM-5-q
- 정책 참고 : POL-TST-001

## 케이스

### Case 1. User Type에 따른 노출 영역

- 디스크립션 번호 : 4, 5
- 근거 (기존 원본 / 디스크립션 조건 / 요청자) : 요청자
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -

#### 1-1. User Type이 Admin일 때

- NC/PC Dispensing Order · Sample Dispensing Options 영역 미노출

## Alert · Confirm · Toast

| 디스크립션 번호 | 종류 (Alert / Confirm / Toast) | 코드 | 언제 | 버튼 동작 |
| --- | --- | --- | --- | --- |
| 3 | Alert | Alert_046 | Cost Setting(T-IOS) 미설정 상태에서 Analyze Breakpoint 선택 시 | OK 선택 시 → 닫힘, 데이터 반영 없음 |

## 화면 예시 글자

| 디스크립션 번호 | 요소 | 예시 값 | 기준 |
| --- | --- | --- | --- |
| 1 | 배너 문구 | You can configure the following settings in the T-IOS. | 기존 원본 (Policy Setting_asis LI-STN-01 `3543:522491`), 공통 글자 규칙 |
| 6 | 선택 값 · Count | Prioritize Cost Reduction · 64 | POL-TST-004 Default, 기존 원본 |
| 7 | 선택 값 | Cyclic-CMTA | POL-TST-001 Default |
| 8-1 | Test Cut-off Time | 06:00 | POL-TST-002 Default |
| 8-2 | Allow Protocol Changes Before Test | On | POL-TST-001 Default (기존 원본 화면은 Off) |
| 4 | 선택 값 | NC-PC | POL-TST-001 Default |
| 5 | 선택 값 | 96-DWP | POL-TST-001 Default |

## 화면 표기 글자

| 화면 표기 글자 (영어) | 출처 | Language ID |
| --- | --- | --- |
| Policy Setting | 화면 1 | LID-STN-104 |
| You can configure the following settings in the T-IOS. | 화면 1 | LID-STN-106 |
| Extraction Module Usage Setting | 화면 2 | LID-STN-109 |
| Select extraction devices for each test. | 화면 2 | LID-STN-110 |
| View | 화면 2 | LID-STN-218 |
| Nucleic Acid Extraction Device Allocation Policy | 화면 6 | LID-STN-111 |
| Establish priority settings for extraction devices to minimize test costs and TAT (Turnaround Time). | 화면 6 | LID-STN-112 |
| Prioritize Cost Reduction | 화면 6 | LID-STN-113 |
| Prioritize High-throughput Extraction for optimal number you entered or more samples; otherwise, prioritize Flexible Extraction. | 화면 6 | LID-STN-114 |
| Count | 화면 6 | LID-STN-116 |
| Analyze Breakpoint | 화면 3 | LID-STN-144 |
| Prioritize TAT Reduction | 화면 6 | LID-STN-117 |
| Minimize turnaround time by prioritizing High-throughput Extraction | 화면 6 | LID-STN-118 |
| PCR Protocol Setting | 화면 7 | LID-STN-119 |
| Select the PCR protocol type to be applied to Anyplex II STI, HPV products. | 화면 7 | LID-STN-120 |
| Cyclic-CMTA | 화면 7 | LID-STN-121 |
| High-Purity Magnetic Bead Extraction | 화면 7 | LID-STN-122 |
| End Point-CMTA | 화면 7 | LID-STN-123 |
| Target-Specific Magnetic Bead Extraction | 화면 7 | LID-STN-124 |
| General Setting | 화면 8 | LID-STN-125 |
| Additional configuration options for laboratory operations. | 화면 8 | LID-STN-126 |
| Test Cut-off Time | 화면 8-1 | LID-STN-127 |
| Sets the daily cut-off time for laboratory testing. | 화면 8-1 | LID-STN-128 |
| Time | 화면 8-1 (입력칸 글자) | LID-STN-261 |
| Allow Protocol Changes Before Test | 화면 8-2 | LID-STN-129 |
| Allow editing protocol settings before testing. | 화면 8-2 | LID-STN-130 |
| * If set to ‘OFF’, the protocol specified as ‘Apply’ in ‘Protocol Setting’ will be applied, and ‘Run Preparation Step. 2’ will be skipped. | 화면 8-2 | LID-STN-131 |
| On | 화면 8-2 (Switch 값) | LID-STN-070 |
| Off | 화면 8-2 (Switch 값) | LID-STN-071 |
| NC/PC Dispensing Order | 화면 4 | LID-STN-132 |
| Select the dispensing order of NC and PC on the PCR plate. | 화면 4 | LID-STN-133 |
| NC-PC | 화면 4 | LID-STN-134 |
| Negative control is dispensed before Positive control | 화면 4 | LID-STN-135 |
| PC-NC | 화면 4 | LID-STN-136 |
| Positive control is dispensed before Negative control | 화면 4 | LID-STN-137 |
| Sample Dispensing Options | 화면 5 | LID-STN-138 |
| Choose how to dispense samples: directly to the DWP or via a standard tube. | 화면 5 | LID-STN-139 |
| 96-DWP | 화면 5 | LID-STN-484 |
| Dispense directly to the DWP | 화면 5 | LID-STN-140 |
| Standard Tube | 화면 5 | LID-STN-141 |
| Dispense via a standard tube | 화면 5 | LID-STN-142 |
