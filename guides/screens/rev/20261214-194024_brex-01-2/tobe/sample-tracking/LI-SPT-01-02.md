---
cid: LI-SPT-01-02
pair_cid: TI-SPT-01-02
tl_relation: 동일
title: Protocol Info - Pre-Treatment Protocol
path: Sample Tracking > Samples > Protocol Info - Pre-Treatment Protocol
type: Popup
version: 2.1.02
date: 2026.08.14
author: 정다예
client_mode: [Main Mode, Console Mode, MS Mode]
user_type: [Service, Admin, User]
policies: [POL-TST-006, POL-SMP-007, POL-TST-001]
basis: 2026-12-08 18:28 · history 04c15ba52
basis_versions:
  rules: CURECA 작업규칙 @2026-12-07 13:28
  policy: CURECA 정책서 @2026-12-08 16:45
  glossary: 기준데이터 @2026-12-08 13:07
  screens: 화면 정의서 @2026-12-08 18:25
  common_ux: Common UX (common-ux/comm-index.md) @2026-12-07 16:09
source: tobe
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5505-5722
---
# LI-SPT-01-02 Protocol Info - Pre-Treatment Protocol

- T/L 차이: 디스크립션은 3 참고 화면 CID(L `LI-STN-03-01-02-01`, T `TI-STN-03-01-02-01-M`)만 다름. 화면 글자는 같음
- 호출하는 화면: [LI-SPT-01-03] Protocol Info - Extraction Protocol (1 Extraction Protocol 탭)
- 호출되는 곳: [LI-SPT-01-01] Sample Details 8-1 [More], [LI-SPT-01-03] Pre-Treatment Protocol 탭 (1)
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

**2  Pre-Treatment Protocol 기본 정보 영역**
- 정의
  - Pre-Treatment(전처리) 단계에서 적용된 <span style="color:red">Protocol</span> 정보
- <span style="color:red">노출</span> 항목
  - Protocol Name
    - <span style="color:red">표기 : 라벨 없이 Protocol 이름만 제목으로 노출</span>
    - <span style="color:red">그 Sample의 Run에 쓰인 Protocol 이름</span>
    - <span style="color:red">Run 준비의 Check Test Protocol 단계에서 고른 Protocol</span>
    - <span style="color:red">그 단계가 없었으면(Policy Setting의 Allow Protocol Changes Before Test가 Off이거나 Quick Start로 Run) Protocol Setting에서 Apply한 Protocol</span>
  - <span style="color:red">Modified By</span>
    - 상위 <span style="color:red">Protocol</span> 정보를 최종으로 편집한 사용자 ID 정보
  - Modified Date/Time
    - 상위 <span style="color:red">Protocol</span> 정보를 최종으로 편집 후 저장한 일시 정보
- 정책 참고 : POL-SMP-007, POL-TST-001, POL-TST-006

**3  Pre-Treatment Protocol 상세 정보 영역**
- 정의
  - <span style="color:red">Protocol Setting</span> > Pre-Treatment Protocol Setting에서 설정한 정보 노출
- <span style="color:red">노출</span> 항목
  - <span style="color:red">Process Number, Process Name, Parameter Value</span>
  - <span style="color:red">값이 없는 Parameter는 '-' 노출</span>
  - Process guide 참고 : <span style="color:red">LI-STN-03-01-02-01</span> / 세부정의
- 정책 참고 : POL-TST-006

**4  [X] 버튼**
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
| 2 | 기본 정보 | Test Protocol AA · Admin 01 · 2026-03-24 10:24:56 | 기존 원본 (asis LI-SPT-01-02 `3543:167936`) |
| 3 | Process 1 ~ 3 | Process 1 Vortexing rpm 1,000 Time (sec) 1,200 / Process 2 Centrifugation G Force (RCF) 1,000 Time (sec) 1,200 / Process 3 Transfer Supernatant - - | 기존 원본 3줄 그대로, `G Force (RCF)`는 TI-STN-03-01-02-01-V tobe 화면 글자 |

## 화면 표기 글자

| 화면 표기 글자 (영어) | 출처 | Language ID |
| --- | --- | --- |
| Protocol Info | 화면 제목 | LID-SPT-042 |
| Pre-Treatment Protocol | 화면 1 | LID-STN-002 |
| Extraction Protocol | 화면 1 | LID-STN-003 |
| Modified By | 화면 2 | LID-STN-009 |
| Modified Date/Time | 화면 2 | LID-STN-010 |
| Process Number | 화면 3 | LID-STN-470 |
| Process Name | 화면 3 | LID-STN-469 |
| Parameter Value | 화면 3 | LID-STN-468 |
| Process 1 | 화면 3 | LID-STN-026 |
| Vortexing | 화면 3 | LID-STN-027 |
| rpm | 화면 3 | LID-STN-028 |
| Time (sec) | 화면 3 | LID-STN-029 |
| Process 2 | 화면 3 | LID-STN-026 |
| Centrifugation | 화면 3 | LID-STN-030 |
| G Force (RCF) | 화면 3 | LID-STN-031 |
| Process 3 | 화면 3 | LID-STN-026 |
| Transfer Supernatant | 화면 3 | LID-STN-032 |
