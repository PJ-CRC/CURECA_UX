---
cid: LI-EVT-01-P
pair_cid: TI-EVT-01-P
tl_relation: 기능 추가   # 동일 | 권한 차이 | 기능 추가 | 단독
title: Event Detail
path: Event History > Event Detail
type: Popup
version: 2.1.14
date: 2026.10.30
author: 서보경
client_mode: [Main Mode, Console Mode, MS Mode]
user_type: [Service, Admin, User]
policies: [POL-EVT-001, POL-EVT-002]
basis:
basis_versions:
source: tobe
figma:         # 테스트 그림은 적지 않음 (step3.md 4-5)
---
# LI-EVT-01-P Event Detail

- T/L 차이: L-IOS에만 1-2 Status Toggle(상태 변경)과 3 Notes의 Resolution Notes 입력(Inline Input)이 있음
- 호출하는 화면: [LI-EVT-P] Event History (5 List 버튼)
- 호출되는 곳: [LI-EVT-P] Event History 목록 행 클릭, [LI-EVT-02-P] Event Message [View Details]
- 반영 대기 항목: `pending/open.md`에서 이 CID로 찾음
- 화면 변경 이력: `screen-history.md`의 이 CID 줄

## 디스크립션

**0  화면 정의**
- Event History의 특정 Event 상세 정보가 노출되는 화면
- 진입 방법
  - Event History 목록에서 특정 Event 클릭 시 진입
    - 이중 <span style="color:red">Popup</span>이 아닌, Event <span style="color:red">Popup</span> 내에서 목록 → 상세로 전환되는 구조
- User Type : Service, Admin, User
- L-IOS Client Mode : Main Mode, Console Mode, MS Mode

**1  Event Info**
- Event Info 영역은 선택한 Event의 상세 정보를 확인할 수 있는 영역으로, Event와 관련된 주요 속성 제공
- Event ID : Event를 식별하기 위한 고유 키 값으로, Event별로 서로 다른 ID 부여
  - ID 생성규칙 : Event 생성 시 시스템에서 자동으로 순차 증가되는 고유 ID 부여. 생성된 ID는 중복되지 않으며, Event 식별을 위한 Primary Key로 사용
- Event Code : Event의 발생 유형을 구분하는 코드 값(에러 코드와 유사한 개념)
- Description : Event Code에 따라 정의된 Event의 상세 내용 노출
- Effect : Event Code에 연계된 Scenario Code의 'description' 내용 노출
  - 표기 방식
    - 연계된 코드가 없는 경우, '-' 노출
    - N개인 경우, 목록형으로 기호를 표기하여 N개 노출(UI 참고)
  - 참고 문서명 : [SRD] CURECA Prep 및 Dx 장비 Event 정의
- <span style="color:red">Recommended Action : Event Code에 따라 정의된 조치 방법 노출</span>
- Level : Event의 중요도를 나타내며, Error 또는 Warning 값으로 구분
- Status : Event 최초 생성 시 Open 상태로 설정되며, (1-2) 영역의 Toggle 기능을 통해 상태 변경 가능
- <span style="color:red">Occurred Date/Time : Event 발생 일시</span>
  - 표기 : <span style="color:red">YYYY-MM-DD hh:mm</span>
- 공통 UX 참고 : COMM-5-j
- 정책 참고 : POL-EVT-001

**1-2  <span style="color:red">Status(Toggle)</span>**
- <span style="color:red">Open ↔ Closed 상태값 변경</span>
- <span style="color:red">기능 활성화 조건</span>
  - <span style="color:red">Main Mode에서만 변경 가능</span>
  - <span style="color:red">Console Mode · MS Mode는 조회만 가능</span>
- <span style="color:red">공통 UX 참고 : COMM-5-q</span>
- <span style="color:red">정책 참고 : POL-EVT-002</span>

**2  Instrument Info**
- Event가 <span style="color:red">Instrument</span>에서 발생한 경우, 해당 <span style="color:red">Instrument</span>의 Module / Unit / Process 정보 노출
- Event가 Module 단위에서만 유효한 경우, Unit 값은 '-' 노출
- <span style="color:red">Instrument</span>와 무관한 Event의 경우, Module / Unit / Process 전체를 '-' 노출
- 정책 참고 : POL-EVT-001

**3  Notes**
- Resolution Notes 영역은 선택한 Event에 대한 조치 이력을 기록할 수 있는 메모장 역할
- Optional : 입력 필수값이 아니며, 사용자가 필요 시 작성 가능
- Input Type : 멀티라인 텍스트 박스(Multiline Textarea) 제공, 최대 300자 입력 가능
- Placeholder : Enter action details
- Inline Editing : 텍스트 박스를 클릭하면 활성화 상태로 전환되며, 입력 완료 후 우측에 Save / Cancel 버튼 아이콘 노출
  - Behavior : 저장 시 입력 내용이 해당 Event의 조치 기록으로 등록되며, 취소 시 입력한 내용 반영 안 됨
- 기능 활성화 조건
  - <span style="color:red">Main Mode에서만 작성 가능</span>
  - <span style="color:red">Console Mode · MS Mode는 조회만 가능</span>
- 공통 UX 참고 : COMM-5-t
- 정책 참고 : POL-EVT-002
- 케이스 참고 : LI-EVT-01-P/Case > Case 1

**4  Updated Date/Time, Updated by**
- Event의 Status 값이나 Resolution Notes가 변경/작성될 경우, 변경 시점과 변경 사용자의 정보를 노출하는 영역
- Updated Date : 정보가 변경된 일시
  - 표기 : <span style="color:red">YYYY-MM-DD hh:mm</span>
- Updated by : 정보를 변경한 사용자의 로그인 ID
- 정책 참고 : POL-EVT-002

**5  List 버튼**
- 동작 : 버튼 클릭 시 Event 목록 페이지로 이동
  - 이전 페이지 유지 : 사용자가 특정 페이지(예: 페이지 3)에서 상세 페이지로 진입한 경우, 이전에 조회하던 페이지(페이지 3)로 복귀

**6  닫기**
- 클릭 시, Event <span style="color:red">Popup</span> 닫힘

## 케이스

### Case 1. Resolution Notes - Inline edit

- 디스크립션 번호 : 3
- 근거 (기존 원본 / 디스크립션 조건 / 요청자) : 기존 원본
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -

#### 1-1. 최초 진입 및 입력된 값이 없을 경우, Placeholder 'Enter action details.' 표기

#### 1-2. Text box 클릭 시, 영역 활성화 되며 우측에 Cancel 및 Save Icon 노출

#### 1-3. 입력 완료 후 Save Icon을 클릭 시, 영역 비활성화 되며 입력된 내용만 노출됨

## Alert · Confirm · Toast

| 디스크립션 번호 | 종류 (Alert / Confirm / Toast) | 코드 | 언제 | 버튼 동작 |
| --- | --- | --- | --- | --- |

없음

## 화면 예시 글자

| 디스크립션 번호 | 요소 | 예시 값 | 기준 |
| --- | --- | --- | --- |
| 1 | Event Info | 기존 원본 그대로 / Occurred Date/Time `2025-09-29 15:57` | 기존 원본 LI-EVT-01-P (C13) |
| 2 | Instrument Info | Module `Flexible Extraction (1)` / Unit `STARlet` / Process Nucleic Acid Extraction | modules.csv · module-units.csv (반영 대기 LI-EVT-01-P-R04) |
| 3 | Notes | Placeholder `Enter action details.` | 기존 원본 LI-EVT-01-P (C12) |
| 4 | Updated | Updated Date/Time. 2026-09-29 16:01 / Updated by. ID123423 | 기존 원본 (C13) |
| Case 1-2 | Notes 글자 수 | 0 /300자 | POL-EVT-002 (C11) |
| Case 1-2 · Case 1-3 | Notes 입력 예 | Pick up failure confirmed | 테스트 그림에서 넣음 — 기존 원본은 1-2 Placeholder · 1-3 `텍스트 입력 완료` (마침 점검 걸림, 정할 것) |

## 화면 표기 글자

| 화면 표기 글자 (영어) | 출처 | Language ID |
| --- | --- | --- |
| Event History | 화면 제목 | |
| Event Info | 화면 1 | |
| Updated Date/Time | 화면 4 | |
| Updated by | 화면 4 | |
| Event ID | 화면 1 | |
| Type | 화면 1 | |
| Occurred Date/Time | 화면 1 | |
| Code | 화면 1 | |
| Level | 화면 1 | |
| Status | 화면 1 | |
| Description | 화면 1 | |
| Effect | 화면 1 | |
| Recommended Action | 화면 1 | |
| Instrument | 화면 1 | |
| Error | 화면 1 | |
| Warning | 디스크립션 1 | |
| Open | 화면 1-2 · 디스크립션 1-2 | |
| Closed | 디스크립션 1-2 | |
| Pick Up Fail | 화면 1 | |
| Vision inspection for After Used consumable Check failed | 화면 1 | |
| Failed to dispose of consumable | 화면 1 | |
| Verify the unit inside the device | 화면 1 | |
| Instrument Info | 화면 2 | |
| Module | 화면 2 | |
| Unit | 화면 2 | |
| Process | 화면 2 | |
| Nucleic Acid Extraction | 화면 2 | |
| Notes | 화면 3 | |
| Resolution Notes | 케이스 Case 1-1 · Case 1-2 · Case 1-3 | |
| Enter action details. | 화면 3 · 케이스 Case 1-1 | |
| List | 화면 5 | |
| Flexible Extraction | 화면 2 | |
| STARlet | 화면 2 | |
| Pick up failure confirmed | 케이스 Case 1-2 · Case 1-3 | |
