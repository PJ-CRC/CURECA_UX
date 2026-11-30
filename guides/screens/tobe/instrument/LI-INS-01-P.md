---
cid: LI-INS-01-P
pair_cid:
tl_relation: 단독   # 동일 | 권한 차이 | 기능 추가 | 단독
title: Door Control Popup
path: Instrument > Overview Tab > Door Control Popup
type: Popup          # Page | Popup | Tab
version: 2.1.17
date: 2026.11.13
author: 이상헌
client_mode: [Main Mode, Console Mode]
user_type: [Service, Admin, User]
policies: [POL-EQP-004 · DS-0017, POL-EQP-008 · DS-0017, POL-LOD-001]
basis: 2026-11-30 16:28 · history 8efc5dad3
basis_versions:
  rules: CURECA 작업규칙 @2026-11-30 16:01
  policy: CURECA 정책서 @2026-11-30 16:20
  glossary: 기준데이터 @2026-11-30 14:36
  screens: 화면 정의서 @2026-11-30 16:26
  common_ux: Common UX (common-ux/comm-index.md) @2026-11-30 13:19
source: tobe   # To-Be 화면 MD. 작업방에 그렸는지는 머리말 figma로 가름
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4228-14
---
# LI-INS-01-P Door Control Popup

- T/L 차이: L-IOS 단독 Popup (T-IOS 짝 없음)
- 호출하는 화면: Confirm_008 (2-5 장비 모듈 상태가 Running일 때 [Unlock]), Alert_048 (2-5 Door가 Open인 채 [Lock])
- 호출되는 곳: [LI-INS-01-T] Overview Tab 6 [Door Control], Dashboard [LI-DAS] 5-2 [Unlock]
- 반영 대기 항목: `pending/open.md`에서 이 CID로 찾음
- 화면 변경 이력: `screen-history.md`의 이 CID 줄

## 디스크립션

**0  Door Control Popup**
- 정의
  - 외부 유리문 잠금 해제를 수행하기 위한 Popup
  - 같은 Module Type 기준으로 여러 Module의 Door 잠금 해제를 처리하는 구조
  - 모달 형태로 화면 위에 오버레이되어 노출
- 동작
  - <span style="color:red">장비 통합 상태와 조건부 허용 Module 기준으로 Door 잠금 해제 가능 여부 결정</span>
  - <span style="color:red">장비 통합 상태와 관계없이 Door 잠금이 해제되면 그 Module은 Paused로 변경</span>
  - <span style="color:red">Door가 여러 개인 Module은 하나라도 잠금이 해제되면 Paused로 변경</span>
  - <span style="color:red">장비 모듈 상태가 Error인 Module은 잠금을 해제해도 Error 유지</span>
  - Door를 닫아도 자동으로 잠기지 않음, [Lock] 버튼을 눌러야 Door가 잠김 (Door 단위)
- 공통 UX 참고 : COMM-5-m(1/4)
- 정책 참고 : POL-EQP-004, POL-EQP-008
- User Type : Service, Admin, User
- L-IOS Client Mode : Main Mode, Console Mode

**1  Module Type 타이틀**
- 사용자가 선택하여 들어온 Module의 Type명을 Popup 상단에 노출

**2  Module별 영역**
- 정의 : 같은 Type에 속하는 Module을 목록 형태로 나열
- 표기 방식
  - Module은 index 기준으로 구분하여 개별 영역으로 노출
  - 일정 개수 이상 나열되어 화면 영역을 넘으면 오른쪽에 스크롤이 생겨 전체 Module 확인 가능
- 제어 방식 : Door 상태는 Module(index) 단위로 제어

**2-1  Module 상태값**
- 각 Module의 그 시점 상태값 노출
- 처음 진입 시 사용자가 해당 Module을 클릭하여 들어온 순간의 상태값을 그대로 노출
- 상태 업데이트
  - [Unlock] 또는 [Unlock All Doors] 클릭으로 Door가 Unlocked로 바뀌면 Module 상태값도 함께 갱신
  - Running 상태에서 [Unlock] 클릭 시 Module 상태가 Running에서 Pausing으로 전환
  - Door 제어 이벤트가 생기면 Module 상태값도 동기화되어 업데이트
  - [Lock] 클릭으로 Door가 Locked가 되면 Module 상태값도 함께 갱신 (장비 재시작(Running) 흐름을 [Lock] 클릭 기준으로 적용)
  - <span style="color:red">장비 모듈 상태가 Error인 Module은 잠금을 해제해도 Error 유지</span>
  - <span style="color:red">Run 중 잠금을 해제한 뒤 Door를 열지 않아도 Paused 유지, Door가 다시 잠겨야 가동을 이어 감</span>
- 정책 참고 : POL-EQP-004, POL-EQP-008

**2-2  Door Unit Name**
- 해당 Module에서 제공되는 Door Unit의 이름 노출
- Door Unit은 목록형으로 나열, Module이 가진 Door 개수에 따라 노출 개수가 달라짐
- 데이터 구조
  - Door 데이터는 고정된 구조가 아니라 Module 정보에 따라 달라짐
  - 같은 Module Type이라도 제조사별로 Door Unit 개수가 다를 수 있음
  - Door 데이터는 Module 정의 정보(CURECA 시스템 구성 요소 및 상태 정보 문서 등)를 참고하여 구현
- 케이스 참고 : LI-INS-01-P/Case > Case 8
- 정책 참고 : POL-LOD-001

**2-3  Door Status**
- Door의 열림(Open) / 닫힘(Closed) 상태값 노출
- 제어 이벤트가 생기면 상태값도 동기화되어 업데이트

**2-4  Door Lock Status 아이콘**
- Door Unit 옆에 자물쇠 아이콘으로 값 노출
- Door의 Lock 상태와 아이콘이 실시간으로 연동
  - Locked 상태 : 닫힌 자물쇠 아이콘
  - Unlocked 상태 : 열린 자물쇠 아이콘

**2-5  [Unlock] / [Lock] 버튼**
- 활성화 조건
  - <span style="color:red">장비 통합 상태가 Not Initialized · Ready · Error일 때 [Unlock] 활성화, 클릭 시 바로 잠금 해제</span>
  - <span style="color:red">장비 통합 상태가 Initializing · Stopping일 때 [Unlock] Disabled</span>
  - <span style="color:red">장비 통합 상태가 Running · Partial Running · Paused일 때 조건부 허용 Module(Sample Storage · Consumable Storage · Sample Pre-treatment · High-throughput Extraction · Plate Sealing)만 [Unlock] 활성화</span>
  - <span style="color:red">그 밖의 Module(Flexible Extraction · PCR Setup · Universal PCR)은 [Unlock] Disabled</span>
- 동작
  - <span style="color:red">조건부 허용 Module의 장비 모듈 상태가 Running일 때</span> [Unlock] 클릭 시 현재 작업을 마무리한 뒤 잠금 해제
    - [Unlock] 클릭 → Confirm 노출 : <span style="color:red">Confirm_008</span> → <span style="color:red">OK</span> 선택 시 Pausing 상태로 전환 → Paused 상태가 된 뒤 잠금 해제 → Door 열기 가능
  - 잠금 해제가 불가능한 때 [Unlock] 버튼을 Disabled로 노출
  - Door가 Unlocked가 되면 버튼이 [Lock]으로 바뀜 (기존 Unlocked Disabled 표기 대신)
  - [Lock] 버튼 : Lock Status가 Unlocked일 때 노출
    - 클릭 시 해당 Door를 바로 잠금(Locked), 버튼은 [Unlock]으로 바뀜
    - [Lock] 버튼은 늘 활성화(Enabled) 상태로 노출 ([Unlock]과 같은 Filled 스타일)
    - Door가 Open인 상태에서 [Lock] 클릭 시 Alert 노출 : <span style="color:red">Alert_048</span>, [OK] 클릭 시 닫힘 · Door는 Unlocked 유지
  - 자동 잠금 없음 : Door를 닫아도 잠기지 않으며, [Lock]을 눌러야 잠김
- 케이스 참고 : LI-INS-01-P/Case > Case 1
- 케이스 참고 : LI-INS-01-P/Case > Case 2
- 케이스 참고 : LI-INS-01-P/Case > Case 3
- 케이스 참고 : LI-INS-01-P/Case > Case 4
- 케이스 참고 : LI-INS-01-P/Case > Case 7
- 정책 참고 : POL-EQP-004, POL-EQP-008

**2-6  안내 문구**
- Door를 닫은 뒤 [Lock] 버튼을 눌러야 잠긴다는 내용을 안내하는 문구
- <span style="color:red">Door Unit 영역 안 [Lock] 안내(2-7 · 케이스)도 같은 문구 "Close the door and press the 'Lock' button to resume the module." 하나로 씀</span>
- 정책 참고 : POL-EQP-008

**2-7  Door Unit 영역 안 안내 문구**
- 상황별로 Door Unit 영역 하단에 안내 문구 노출
- <span style="color:red">장비 통합 상태가 Running 또는 Partial Running일 때 [Unlock]이 불가능한 Module(Flexible Extraction · PCR Setup · Universal PCR)</span>
  - "Cannot unlock while the system is running." 문구 노출
- 장비 모듈 상태가 Running일 때 사용자가 [Unlock]을 클릭하여 해당 Module이 Pausing 상태로 전환되는 때
  - "Pausing for door unlocking. Please wait." 문구를 Pausing 전환 시점에 노출
- 케이스 참고 : LI-INS-01-P/Case > Case 2
- 케이스 참고 : LI-INS-01-P/Case > Case 3
- 케이스 참고 : LI-INS-01-P/Case > Case 5
- 정책 참고 : POL-EQP-008

**3  [Unlock All Doors] 버튼**
- 활성화 조건
  - 장비 통합 상태가 Ready · Error · Paused · Not Initialized일 때만 활성화
  - 그 밖의 상태에서는 Disabled 처리, 클릭 불가
- 동작
  - 클릭 시 선택된 Type에 속하는 모든 Module의 Door Lock 상태가 Unlocked로 바뀜
  - <span style="color:red">Door 잠금이 해제된 Module은 Paused로 전환, 장비 모듈 상태가 Error인 Module은 Error 유지</span>
  - [Unlock All Doors] 버튼은 클릭 뒤에도 Disabled 처리하지 않고 계속 노출
- [X] 닫기 버튼
  - 클릭 시 해당 Popup 닫힘, 기존 진입 화면 유지
- 케이스 참고 : LI-INS-01-P/Case > Case 5
- 케이스 참고 : LI-INS-01-P/Case > Case 6
- 정책 참고 : POL-EQP-004, POL-EQP-008

## 케이스

### Case 1. Door Control Door Unlock Open 상태값 정의

- 디스크립션 번호 : 2-5
- 근거 (기존 원본 / 디스크립션 조건 / 요청자) : 기존 원본
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -

#### 1-1. 상태값 정의

- 기존 원본 상태값 정의 그림 그대로

### Case 2. 장비 통합 상태가 Running, Partial Running일 때 Door Unlock이 불가능한 케이스 (= Flexible Extraction, PCR Setup, Universal PCR)

- 디스크립션 번호 : 2-5, 2-7
- 근거 (기존 원본 / 디스크립션 조건 / 요청자) : 기존 원본
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -

#### 2-1. Universal PCR (2) Running

- Unlock이 불가한 Door는 Unlock 버튼 Disabled 처리되며, 아래에 ‘Cannot unlock while the system is running.’ 문구 표기
- 변경: [Unlock] 클릭 → Pausing → Paused → 문 닫기 → [Lock] 클릭 → Lock됨 → 장비 재시작(Running) (문을 닫아도 자동 Lock 안 됨)

### Case 3. 장비 통합 상태가 Running, Partial Running일 때 및 장비 모듈 상태가 Running일 때 Button 노출 케이스 (해당 케이스 = Sample Pre-treatment, High-throughput Extraction, Sample Storage, Consumable Storage)

- 디스크립션 번호 : 2-1, 2-5, 2-7
- 근거 (기존 원본 / 디스크립션 조건 / 요청자) : 기존 원본
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -

#### 3-1. Door (Rear) 문의 Unlock 클릭

- Door (Rear) 문의 Unlock 클릭

#### 3-2. 일시 정지 되는 안내 및 계속 진행할 것인지 묻는 Confirm

- 잠금 해제를 묻는 Confirm : <span style="color:red">Confirm_008</span>

#### 3-3. Confirm에서 <span style="color:red">OK</span> 선택 시

- Confirm에서 <span style="color:red">OK</span> 선택 시, 해당 클릭한 Door의 버튼이 Disabled 상태로 변경되며 아래에 메시지 노출

#### 3-4. Paused 완료

- Paused가 완료되면 해당 Door는 Unlocked가 되어 Lock 해제가 되며, 나머지 2개 도어는 이미 Module이 Paused가 된 상태라 disabled된 버튼이 enabled 상태로 변경됨

### Case 4. 장비 통합 상태가 Running이면서 장비 모듈 상태가 Running일 때, 해당 Module과 연관된 Module도 함께 Paused 되는 케이스 (해당 케이스 = Plate Sealing)

- 디스크립션 번호 : 2-5
- 근거 (기존 원본 / 디스크립션 조건 / 요청자) : 기존 원본
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -

#### 4-1. Plate Sealing [Unlock] 클릭 시 Confirm

- 위와 케이스만 같고 <span style="color:red">Confirm도 같은 Confirm_008</span>
- Plate Sealing 내 Cold Storage 접근이 불가하여 PCR Setup Module도 함께 일시정지 됨

### Case 5. 장비 통합 상태가 Running 또는 Partial Running일 경우, Unlock All Doors 버튼 Disabled

- 디스크립션 번호 : 2-7, 3
- 근거 (기존 원본 / 디스크립션 조건 / 요청자) : 기존 원본
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -

#### 5-1. Sample Storage · Universal PCR · Sample Pre-treatment

- Door Lock Status가 1개라도 Unlocked 상태이면 <span style="color:red">그 Module 상태가</span> Paused로 변경됨.

### Case 6. 장비 통합 상태가 Ready, Paused, Error 상태일 경우, Unlock All Doors 버튼 사용 가능

- 디스크립션 번호 : 3
- 근거 (기존 원본 / 디스크립션 조건 / 요청자) : 기존 원본
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -

#### 6-1. Consumable Storage

- 장비 통합 상태가 Ready, Paused, Error 상태일 경우, Unlock All Doors 버튼 사용 가능

### Case 7. Door가 Open인 상태에서 [Lock] 클릭 시, 문을 닫아달라는 안내 Alert 노출

- 디스크립션 번호 : 2-5
- 근거 (기존 원본 / 디스크립션 조건 / 요청자) : 기존 원본
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -

#### 7-1. Door가 Open(Unlocked)일 때 [Lock] 클릭

- Door가 Open(Unlocked)일 때 [Lock] 클릭 → 문 닫기 안내 Alert_048
- [OK] 클릭 시 Alert 닫힘, Door는 Unlocked 그대로
- 문을 닫은 뒤 [Lock]을 다시 눌러야 잠김

### Case 8. Sample Pre-treatment 제조사별 Door 구성

- 디스크립션 번호 : 2-2
- 근거 (기존 원본 / 디스크립션 조건 / 요청자) : 요청자
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -

#### 8-1. 로체시스템즈 장비

- 상하부 도어가 통합된 형태로 Door 하나 노출

#### 8-2. 단디메카 장비

- 상하부 도어가 분리된 형태로 Door (Upper) · Door (Lower) · Door (Rear) 노출

## Alert · Confirm · Toast

| 디스크립션 번호 | 종류 (Alert / Confirm / Toast) | 코드 | 언제 | 버튼 동작 |
| --- | --- | --- | --- | --- |
| 2-5 | Confirm | Confirm_008 | 조건부 허용 Module의 장비 모듈 상태가 Running일 때 [Unlock] 클릭 시 (Plate Sealing 포함) | OK 선택 시 → Pausing으로 전환 후 Paused가 되면 잠금 해제 (Plate Sealing은 PCR Setup도 함께 Pausing) / Cancel 선택 시 → Confirm 닫힘 |
| 2-5 | Alert | Alert_048 | Door가 Open(Unlocked)일 때 [Lock] 클릭 시 | OK 선택 시 → Alert 닫힘 |

## 화면 예시 글자

| 디스크립션 번호 | 요소 | 예시 값 | 기준 |
| --- | --- | --- | --- |
| 0 | Popup 제목 | Door Control | 기존 원본 (Instrument_asis LI-INS-01-P 3543:337511) |
| 1 | Module Type 타이틀 | Sample Storage | 기존 원본, `glossary/modules.csv` |
| 2 · 2-1 | Module · 상태 | Sample Storage (1) · Paused | 기존 원본 (Module `Sample Pre-treatment (1)` → `Sample Storage (1)`, C42), `glossary/status-values.csv` 장비 모듈 상태 |
| 2-2 · 2-3 · 2-5 | Door 2행 | Door (Left) · Open · Lock / Door (Right) · Closed · Unlock | `glossary/module-units.csv` SampleStorage Door, `glossary/status-values.csv` 도어 열림 상태 |
| 2-6 | 안내 문구 | Close the door and press the 'Lock' button to resume the module. | 기존 원본 (마침표 C43, Q5 답 C53) |
| 2-7 | 안내 문구 | Close the door and press the 'Lock' button to resume the module. | Q5 답 (C53) |
| 3 | 버튼 | Unlock All Doors | 기존 원본 (대소문자 C43) |
| - | 기획 메모 | 예시)안내문구 노출영역 - 자세한 내역은 하단케이스 참고필요 | 기존 원본 |
| 2-1 · 2-5 · 2-7 | 케이스 조각 | 기존 원본 그대로, 바꾼 값만: Case 3 · 5 · 6 조건부 허용 Module의 `Cannot unlock while the module is running.` 지움 · [Unlock] 활성 (C32) / Case 5 Sample Storage (1) Door (Right) · Sample Pre-treatment (1) · (3) Door의 `Cannot unlock while the system is running.` 지움 · [Unlock] 활성 (C32) / Case 7 `Confirm_031` → `Alert_048` (C31) / Case 8 Sample Pre-treatment (1) · Closed · Unlock: Door / Door (Upper) · Door (Lower) · Door (Rear) | 기존 원본 (3543:337614), `glossary/module-units.csv` SamplePretreatment Door |
| 2-5 | Case 3 · 4 Confirm | Confirm_008: Unlock the door? / Cancel · OK (Case 3 · 4 같음) | Q1 답 (C52), `alert/alert-catalog.csv` |

## 화면 표기 글자

| 화면 표기 글자 (영어) | 출처 | Language ID |
| --- | --- | --- |
| Door Control | 화면 0 · 케이스 Case 2 ~ 6 | LID-INS-007 |
| Sample Storage | 화면 1 · 화면 2 · 케이스 Case 5-1 | LID-EVT-048 |
| Unlock All Doors | 화면 3 · 케이스 Case 5-1 · 6-1 | LID-INS-014 |
| Paused | 화면 2-1 · 케이스 Case 3-4 · 5-1 | LID-DAS-026 |
| Running | 케이스 Case 2-1 · 3-1 · 5-1 | LID-DAS-023 |
| Pausing | 케이스 Case 3-3 · 5-1 | LID-INS-029 |
| Ready | 케이스 Case 5-1 · 6-1 | LID-DAS-022 |
| Error | 케이스 Case 5-1 | LID-EVT-037 |
| Door (Left) | 화면 2-2 · 케이스 Case 5-1 | LID-INS-061 |
| Door (Right) | 화면 2-2 · 케이스 Case 5-1 | LID-INS-062 |
| Door | 케이스 Case 2-1 · 5-1 · 6-1 · 8-1 | LID-INS-011 |
| Door (Upper) | 케이스 Case 3 · 5-1 · 8-2 | LID-INS-034 |
| Door (Lower) | 케이스 Case 3 · 5-1 · 8-2 | LID-INS-035 |
| Door (Rear) | 케이스 Case 3 · 5-1 · 8-2 | LID-INS-036 |
| Open | 화면 2-3 | LID-EVT-042 |
| Closed | 화면 2-3 · 케이스 Case 2 ~ 8 | LID-EVT-043 |
| Lock | 화면 2-5 · 케이스 Case 3-4 · 5-1 | LID-INS-053 |
| Unlock | 화면 2-5 · 케이스 Case 2 ~ 8 | LID-INS-013 |
| Close the door and press the 'Lock' button to resume the module. | 화면 2-6 · 2-7 · 케이스 Case 3-4 · 5-1 · 6-1 | LID-INS-039 |
| Cannot unlock while the system is running. | 디스크립션 2-7 · 케이스 Case 2-1 · 3 · 5-1 | LID-INS-040 |
| Pausing for door unlocking. Please wait. | 디스크립션 2-7 · 케이스 Case 3-3 · 5-1 | LID-INS-041 |
| Universal PCR | 케이스 Case 2-1 · 5-1 | LID-EVT-053 |
| Sample Pre-treatment | 케이스 Case 3 · 5-1 · 8 | LID-EVT-050 |
| Consumable Storage | 케이스 Case 6-1 | LID-EVT-049 |
| Unlock the door? | 케이스 Case 3-2 · 4-1 | LID-INS-059 |
| Cancel | 케이스 Case 3-2 · 4-1 | LID-STN-021 |
| Please close the door. | 케이스 Case 7-1 | LID-INS-065 |
| The door is open. | 케이스 Case 7-1 | LID-INS-066 |
| Close the door, then press Lock again. | 케이스 Case 7-1 | LID-INS-067 |
| OK | 케이스 Case 3-2 · 4-1 · 7-1 | LID-RUN-011 |
