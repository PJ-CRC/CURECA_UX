---
cid: LI-SPT-01-03
pair_cid: TI-SPT-01-03
tl_relation: 동일
title: Protocol Info - Extraction Protocol
path: Sample Tracking > Samples > Protocol Info - Extraction Protocol
type: Popup
version: 2.1.02
date: 2026.08.14
author: 정다예
client_mode: [Main Mode, Console Mode, MS Mode]
user_type: [Service, Admin, User]
policies: [POL-TST-006 · DS-0045, POL-TST-007 · DS-0045, POL-SMP-007 · DS-0045, POL-TST-001]
basis: 2026-12-08 18:28 · history 04c15ba52
basis_versions:
  rules: CURECA 작업규칙 @2026-12-07 13:28
  policy: CURECA 정책서 @2026-12-08 16:45
  glossary: 기준데이터 @2026-12-08 13:07
  screens: 화면 정의서 @2026-12-08 18:25
  common_ux: Common UX (common-ux/comm-index.md) @2026-12-07 16:09
source: tobe
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5505-5723
---
# LI-SPT-01-03 Protocol Info - Extraction Protocol

- T/L 차이: 디스크립션은 3 참고 화면 CID(L `LI-STN-03-02-02`, T `TI-STN-03-02-02-M`)만 다름. 화면 글자는 같음
- 호출하는 화면: [LI-SPT-01-02] Protocol Info - Pre-Treatment Protocol (1 Pre-Treatment Protocol 탭)
- 호출되는 곳: [LI-SPT-01-01] Details 8-1 [More] 뒤 Extraction Protocol 탭, [LI-SPT-01-02] Extraction Protocol 탭 (1)
- 반영 대기 항목: `pending/open.md`에서 이 CID로 찾음
- 화면 변경 이력: `screen-history.md`의 이 CID 줄

## 디스크립션

**0  Protocol Info <span style="color:red">Popup</span>**
- 정의
  - Pre-Treatment(전처리) 및 Extraction(핵산 추출) 단계에서 사용되는 <span style="color:red">Protocol</span> 정보
- 공통 UX 참고 : COMM-5-m(1/4)
- User Type : Service, Admin, User
- L-IOS Client Mode : Main Mode, Console Mode, MS Mode

**1  Protocol 유형(Tab)**
- 정의
  - <span style="color:red">Protocol</span> 유형 탭(Tab) 구성
  - 활성 탭 변경 시, 해당 단계의 하위 데이터 세트를 동기화하여 노출
- Default
  - 최초 화면 진입 시 첫번째 탭을 기본 선택 상태로 노출
- <span style="color:red">노출</span> 항목
  - Pre-Treatment Protocol
  - Extraction Protocol
- 공통 UX 참고 : COMM-5-s

**2  Extraction Protocol 기본 정보 영역**
- 정의
  - <span style="color:red">Nucleic Acid Extraction</span> 단계에서 적용된 <span style="color:red">Protocol</span> 정보
- <span style="color:red">노출</span> 항목
  - Protocol Name
    - <span style="color:red">그 Sample의 Run에 쓰인 Protocol 이름</span>
    - <span style="color:red">Run 준비의 Check Test Protocol 단계에서 고른 Protocol</span>
    - <span style="color:red">그 단계가 없었으면(Policy Setting의 Allow Protocol Changes Before Test가 Off이거나 Quick Start로 Run) Protocol Setting에서 Apply한 Protocol</span>
  - <span style="color:red">Modified By</span>
    - 상위 <span style="color:red">Protocol</span> 정보를 최종으로 편집한 사용자 ID 정보
  - Modified Date/Time
    - 상위 <span style="color:red">Protocol</span> 정보를 최종으로 편집 후 저장한 일시 정보
- 정책 참고 : POL-SMP-007, POL-TST-001, POL-TST-006

**3  Extraction Protocol 상세 정보 영역**
- 정의
  - <span style="color:red">Protocol Setting</span> > Extraction Protocol Setting에서 설정한 정보 노출
- <span style="color:red">노출</span> 항목
  - Process guide 참고 : <span style="color:red">LI-STN-03-02-02</span> / 세부정의
- 정책 참고 : POL-TST-006, POL-TST-007

**4  [Close] 버튼**
- 클릭 시, 해당 <span style="color:red">Popup</span> 닫힘, 기존 진입 화면 유지

**5  [X] 버튼**
- 클릭 시, <span style="color:red">Popup</span>이 닫힌 후 기존 화면 노출

## 케이스

없음

## Alert · Confirm · Toast

| 디스크립션 번호 | 종류 (Alert / Confirm / Toast) | 코드 | 언제 | 버튼 동작 |
| --- | --- | --- | --- | --- |
| (없음) | | | | |

## 화면 예시 글자

| 디스크립션 번호 | 요소 | 예시 값 | 기준 |
| --- | --- | --- | --- |
| 2 | 기본 정보 | Test Protocol AA · Admin 01 · 2026-03-24 10:24:56 | 기존 원본 (asis LI-SPT-01-03 `3543:168008`) |
| 3 | Standby State Setting Conditions 표 머리 범위 | Volume(μL) (0~2,000) · Keep Temp.(˚C) (0~130) | 기존 원본 |
| 3 | Plate 1 ~ 8 | Plate 1 LB 600 25 For. U/D / Plate 2 WB1 500 25 For. U/D / Plate 3 WB2 500 25 For. U/D / Plate 4 MB 200 N/A For. U/D / Plate 5 Not Used 0 N/A Not Used / Plate 6 EB 100 50 For. U/D / Plate 7 Not Used 0 N/A Not Used / Plate 8 Tip N/A N/A N/A | 기존 원본 8행, Plate 5 · 7 · 8 표기는 POL-TST-007 (TI-STN-03-02-02-V tobe와 같음) |
| 3 | Operation Conditions 표 머리 범위 | Step (1~35) · Plate (1~8) · Temp.(˚C) (0~130) · Mixing Time(min) (0 ~ 60) · Mixing Speed(rpm) (500 ~ 3600) · Collect Time(sec) (0.0 ~ 999.9) · Vapor Time(min) (0.0 ~ 999.9) | 기존 원본, Temp. 범위는 TI-STN-03-02-02-M Temp. Input 0 ~ 130, Mixing Time 범위는 TI-STN-03-02-02-M Mixing Time Input 0 ~ 60 |
| 3 | Step 1 ~ 6 | 1 4 N/A 0.5 3,000 30 0.0 Off / 2 1 25 5.0 3,000 300 0.0 Off / 3 2 25 1.0 3,000 30 0.0 Off / 4 3 25 2.0 3,000 30 0.0 Off / 5 6 100 10.0 1,500 300 0.0 Off / 6 4 N/A 0.3 500 0 0.0 Off | TI-STN-03-02-02-V tobe Step 6행 (같은 Test Protocol AA), Heating 없는 Plate의 Temp. N/A는 POL-TST-007 |

## 화면 표기 글자

| 화면 표기 글자 (영어) | 출처 | Language ID |
| --- | --- | --- |
| Protocol Info | 화면 제목 | LID-SPT-042 |
| Pre-Treatment Protocol | 화면 1 | LID-STN-002 |
| Extraction Protocol | 화면 1 | LID-STN-003 |
| Protocol Name | 화면 2 | LID-STN-007 |
| Modified By | 화면 2 | LID-STN-009 |
| Modified Date/Time | 화면 2 | LID-STN-010 |
| Standby State Setting Conditions | 화면 3 | LID-STN-043 |
| Operation Conditions | 화면 3 | LID-STN-062 |
| Name | 화면 3 | LID-STN-046 |
| Volume(μL) | 화면 3 | LID-STN-053 |
| Keep Temp.(˚C) | 화면 3 | LID-STN-054 |
| Action | 화면 3 | LID-STN-055 |
| Step | 화면 3 | LID-STN-483 |
| Plate | 화면 3 | LID-STN-045 |
| Temp.(˚C) | 화면 3 | LID-STN-064 |
| Mixing Time(min) | 화면 3 | LID-STN-065 |
| Mixing Speed(rpm) | 화면 3 | LID-STN-066 |
| Collect Time(sec) | 화면 3 | LID-STN-067 |
| Vapor Time(min) | 화면 3 | LID-STN-068 |
| Pause | 화면 3 | LID-STN-069 |
| Plate {n} | 화면 3 (n = 1 ~ 8) | LID-STN-045 |
| LB | 화면 3 | LID-STN-047 |
| WB1 | 화면 3 | LID-STN-048 |
| WB2 | 화면 3 | LID-STN-049 |
| MB | 화면 3 | LID-STN-482 |
| EB | 화면 3 | LID-STN-051 |
| Tip | 화면 3 | LID-STN-052 |
| Not Used | 화면 3 | |
| N/A | 화면 3 | LID-STN-061 |
| For. U/D | 화면 3 | LID-STN-058 |
| Off | 화면 3 | LID-STN-071 |
| Close | 화면 4 | LID-EVT-039 |
