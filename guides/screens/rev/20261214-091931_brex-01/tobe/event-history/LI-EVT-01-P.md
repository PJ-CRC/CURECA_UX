---
cid: LI-EVT-01-P
pair_cid: TI-EVT-01-P
tl_relation: 기능 추가
title: Event Detail
path: Event History > Event Detail
type: Popup
version: 2.1.14
date: 2026.12.02
author: 서보경
client_mode: [Main Mode, Console Mode, MS Mode]
user_type: [Service, Admin, User]
policies: [POL-EVT-001, POL-EVT-002]
basis: 2026-12-02 19:22 · history d26b6f284
basis_versions:
  rules: CURECA 작업규칙 @2026-12-02 19:20
  policy: 정책서 @2026-12-02 10:53
  glossary: 기준데이터 @2026-11-30 19:08
  screens: 화면 정의서 @2026-12-02 19:15
  common_ux: Common UX (common-ux/comm-index.md) @2026-12-02 19:18
source: tobe
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3706-1258
---
# LI-EVT-01-P Event Detail

- T/L 차이: L-IOS에만 1-2 Status Toggle(상태 변경)과 3 Notes 입력(Inline Editing)이 있음
- 호출하는 화면: [LI-EVT-P] Event History 목록 (5 [List] 버튼)
- 호출되는 곳: [LI-EVT-P] Event History 목록에서 Event 클릭, [LI-EVT-02-P] Event Message의 [View Details]
- 반영 대기 항목: `pending/open.md`에서 이 CID로 찾음
- 화면 변경 이력: `screen-history.md`의 이 CID 줄

## 디스크립션

**0  Event Detail 화면**
- 정의
  - Event History의 특정 Event의 상세 정보가 노출되는 화면
- 동작
  - Event History 목록에서 Event 클릭 시 진입 : LI-EVT-P (3)
  - Event Message의 [View Details] 클릭 시 진입 : LI-EVT-02-P (9)
  - 별도 Popup이 아닌, Event Popup 안에서 목록 → 상세로 전환
- User Type : Service, Admin, User
- L-IOS Client Mode : Main Mode, Console Mode, MS Mode

**1  Event Info**
- 정의
  - 선택한 Event의 상세 정보 영역
- 노출 항목
  - Event ID : Event를 구분하는 고유 번호 (Event 생성 시 시스템이 순차 부여)
  - Type : Event 종류 (Instrument, Inventory, Sample, System)
  - Occurred Date/Time : Event 발생 일시 / 표기 : YYYY-MM-DD hh:mm
  - Event Code : Event의 발생 유형을 구분하는 Code
  - Level : Event 중요도 (Error, Warning)
  - Status : Event Status 값 (Open, Closed), (1-2) Toggle로 노출
  - Description : Event Code에 따라 정의된 Event 내용
    - 값이 없을 경우, '-' 노출
  - Effect : Event Code에 연계된 Scenario Code의 description
    - 연계된 코드가 없을 경우, '-' 노출
    - 2개 이상일 경우, 글머리 기호 목록으로 모두 노출
    - 참고 문서 : [SRD] CURECA Prep 및 Dx 장비 Event 정의
  - Recommended Action : Event Code에 따라 정의된 조치 방법
    - 값이 없을 경우, '-' 노출
  - Description, Effect, Recommended Action은 내용이 길 경우 줄바꿈하여 모두 노출
- 정책 참고 : POL-EVT-001, POL-EVT-002

**1-2  Status(Toggle)**
- 정의
  - Event의 Status(Open / Closed)를 변경하는 Toggle
- Default : Event 생성 시 Open
- 활성화 조건
  - L-IOS Client Mode가 Main Mode일 때 활성화
  - Console Mode, MS Mode일 때 비활성화 (현재 Status 값 노출)
- 동작
  - 클릭 시, Open ↔ Closed 변경
  - 변경 시, (4) Updated Date/Time, Updated by 갱신
- 공통 UX 참고 : COMM-5-q
- 정책 참고 : POL-EVT-002

**2  Instrument Info**
- 정의
  - Event가 발생한 Instrument 정보 영역
- 노출 항목
  - Module : Event가 발생한 Module
  - Unit : Event가 발생한 Unit
    - Module 단위 Event일 경우, '-' 노출
  - Process : Event가 발생한 Module이 담당하는 검사 단계 (Sample Preparation, Nucleic Acid Extraction, PCR Setup, Plate Sealing, PCR)
  - Instrument와 무관한 Event일 경우, Module, Unit, Process 모두 '-' 노출
- 정책 참고 : POL-EVT-001

**3  Notes**
- 정의
  - 선택한 Event의 조치 기록(<span style="color:red">Notes</span>)을 작성하는 영역
- 기능
  - 필수 입력 아님
  - 여러 줄 입력, 최대 300자
  - Placeholder : Enter action details
- 활성화 조건
  - L-IOS Client Mode가 Main Mode일 때 활성화
  - Console Mode, MS Mode일 때 비활성화 (작성된 내용 노출)
- 동작
  - 텍스트 박스 클릭 시, 편집 상태로 전환되며 우측에 [Cancel] · [Save] 버튼 노출
  - [Save] 클릭 시, 입력 내용 저장 후 (4) Updated Date/Time, Updated by 갱신
  - [Cancel] 클릭 시, 입력 내용 미반영
  - 300자 초과 입력 불가
- 케이스 참고 : LI-EVT-01-P/Case > Case 1
- 공통 UX 참고 : COMM-5-t
- 정책 참고 : POL-EVT-002

**4  Updated Date/Time, Updated by**
- 정의
  - Event의 Status 값이나 <span style="color:red">Notes</span>가 변경/작성될 경우, 변경 시점과 변경 사용자의 정보를 노출하는 영역
- 노출 항목
  - Updated Date/Time : 정보가 변경된 일시 / 표기 : YYYY-MM-DD hh:mm
  - Updated by : 정보를 변경한 사용자의 로그인 ID
  - 변경 이력이 없을 경우, 각 값 '-' 노출
  - 레이블과 값을 따로 표기 (레이블 뒤 마침표 없음)
- 정책 참고 : POL-EVT-002

**5  [List] 버튼**
- 동작
  - 클릭 시, Event 목록으로 전환 : LI-EVT-P
  - 목록에서 진입한 경우, 이전에 조회하던 검색 조건과 페이지 유지
  - Event Message에서 진입한 경우, Default 검색 조건의 목록 1페이지 노출
  - (3) <span style="color:red">Notes</span> 입력 중 클릭 시, Confirm 노출 : Confirm_016

**6  닫기**
- 동작
  - 클릭 시, Event Popup 닫힘
  - (3) <span style="color:red">Notes</span> 입력 중 클릭 시, Confirm 노출 : Confirm_016

**7  [Back to list] 버튼**
- 위치 : Popup 왼쪽 위 (제목 위)
- 동작
  - 클릭 시, Event 목록으로 전환 : LI-EVT-P (5 [List]와 같음)
  - (3) <span style="color:red">Notes</span> 입력 중 클릭 시, Confirm 노출 : Confirm_016
- 공통 UX 참고 : COMM-5-c (Text Button Underline)

## 케이스

### Case 1. Notes - Inline edit

- 디스크립션 번호 : 3
- 근거 (기존 원본 / 디스크립션 조건 / 요청자) : 기존 원본
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -

#### 1-1. 최초 진입 및 입력된 값이 없을 경우

- Placeholder 'Enter action details' 표기

#### 1-2. Text box 클릭 시

- 영역 활성화 되며 우측에 [Cancel] · [Save] 버튼 노출

#### 1-3. 입력 완료 후 [Save] 버튼을 클릭 시

- 영역 비활성화 되며 입력된 내용만 노출됨

## Alert · Confirm · Toast

| 디스크립션 번호 | 종류 (Alert / Confirm / Toast) | 코드 | 언제 | 버튼 동작 |
| --- | --- | --- | --- | --- |
| 5 | Confirm | Confirm_016 | Notes 입력 중 [List] 클릭 시 | Leave 선택 시 → 입력한 내용 미반영, Event 목록으로 이동 / Cancel 선택 시 → 해당 Confirm 닫힘 |
| 6 | Confirm | Confirm_016 | Notes 입력 중 닫기 클릭 시 | Leave 선택 시 → 입력한 내용 미반영, Popup 닫힘 / Cancel 선택 시 → 해당 Confirm 닫힘 |
| 7 | Confirm | Confirm_016 | Notes 입력 중 [Back to list] 클릭 시 | Leave 선택 시 → 입력한 내용 미반영, Event 목록으로 이동 / Cancel 선택 시 → 해당 Confirm 닫힘 |

## 화면 예시 글자

| 디스크립션 번호 | 요소 | 예시 값 | 기준 |
| --- | --- | --- | --- |
| - | 제목 | Event History | 기존 원본 (LI-EVT-01-P 기획 프레임 `3543:46640`) |
| 1 | Event Info 표 | 기존 원본 그대로 (Event ID 235123 · Type Instrument · Event Code F180T001 · Level Error · Description Pick Up Fail · Effect 2줄 · Recommended Action) / Occurred Date/Time `2025-09-29 15:57` | 기존 원본 `3543:46640`, COMM-4-a(1/4) 일시 표기 |
| 1-2 | Status Toggle | Open | 기존 원본 `3543:46640` |
| 2 | Module · Unit · Process | Flexible Extraction · STARlet · Nucleic Acid Extraction | 기존 원본, 반영 대기 LI-EVT-01-P-R04 (`glossary/modules.csv` · `module-units.csv`), Q4 답 (Module 1대면 번호 표기 안 함) |
| 3 | Notes | Enter action details (placeholder) | 기존 원본, Placeholder는 마침표 없음 (UX가이드 4장 공통 글자 규칙) |
| 4 | Updated Date/Time · Updated by | 2026-09-29 16:01 · ID123423 | 기존 원본, COMM-4-a(1/4) 일시 표기 |
| 5 | 버튼 | List | 기존 원본 |
| Case 1-2 | 입력 칸 | 텍스트 입력 중 / 0/300 Characters | 기존 원본 `3543:46798` (100자 → 300자, POL-EVT-002) |
| Case 1-3 | 입력 칸 | 텍스트 입력 완료 | 기존 원본 `3543:46798` |

## 화면 표기 글자

| 화면 표기 글자 (영어) | 출처 | Language ID |
| --- | --- | --- |
| Event History | 화면 제목 | LID-EVT-001 |
| Event Info | 화면 1 | LID-EVT-029 |
| Event ID | 화면 1 | LID-EVT-030 |
| Type | 화면 1 | LID-EVT-004 |
| Instrument | 화면 1 | LID-EVT-005 |
| Occurred Date/Time | 화면 1 | LID-EVT-016 |
| Event Code | 화면 1 | LID-EVT-041 |
| Level | 화면 1 | LID-EVT-014 |
| Error | 화면 1 | LID-EVT-037 |
| Status | 화면 1 | LID-EVT-017 |
| Open | 화면 1-2 | LID-EVT-042 |
| Description | 화면 1 | LID-EVT-011 |
| Effect | 화면 1 | LID-EVT-045 |
| Recommended Action | 화면 1 | LID-EVT-031 |
| Instrument Info | 화면 2 | LID-EVT-032 |
| Module | 화면 2 | LID-EVT-012 |
| Unit | 화면 2 | LID-EVT-013 |
| Process | 화면 2 | LID-STN-026 |
| Flexible Extraction | 화면 2 | LID-EVT-052 |
| STARlet | 화면 2 | LID-EVT-059 |
| Nucleic Acid Extraction | 화면 2 | LID-SPT-025 |
| Notes | 화면 3 · 케이스 Case 1 | LID-EVT-033 |
| Enter action details | 화면 3 · 케이스 Case 1-1 | LID-EVT-034 |
| Save | 케이스 Case 1-2 (편집 상태) | LID-STN-022 |
| Cancel | 케이스 Case 1-2 (편집 상태) | LID-STN-021 |
| Updated Date/Time | 화면 4 | LID-EVT-027 |
| Updated by | 화면 4 | LID-EVT-028 |
| List | 화면 5 | LID-EVT-036 |
| Back to list | 화면 7 | LID-EVT-026 |
| {n}/{max} Characters | 케이스 Case 1-2 (n = 0, max = 300) | LID-EVT-035 |
