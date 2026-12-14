---
cid: TI-EVT-01-P
pair_cid: LI-EVT-01-P
tl_relation: 기능 추가
title: Event Detail
path: Event History > Event Detail
type: Popup
version: 2.1.14
date: 2026.12.02
author: 서보경
client_mode: []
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
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3706-1251
---
# TI-EVT-01-P Event Detail

- T/L 차이: L-IOS(LI-EVT-01-P)는 1-2 Status Toggle(상태 변경)과 3 Notes 입력이 있음. T-IOS는 Status 값만 노출하고 Notes는 읽기 전용
- 호출하는 화면: [TI-EVT-P] Event History 목록 (5 [List] 버튼)
- 호출되는 곳: [TI-EVT-P] Event History 목록에서 Event 클릭, [TI-EVT-02-P] Event Message의 [View Details]
- 반영 대기 항목: `pending/open.md`에서 이 CID로 찾음
- 화면 변경 이력: `screen-history.md`의 이 CID 줄

## 디스크립션

**0  Event Detail 화면**
- 정의
  - Event History의 특정 Event의 상세 정보가 노출되는 화면
- 동작
  - Event History 목록에서 Event 클릭 시 진입 : TI-EVT-P (3)
  - Event Message의 [View Details] 클릭 시 진입 : TI-EVT-02-P (9)
  - 별도 Popup이 아닌, Event Popup 안에서 목록 → 상세로 전환
- User Type : Service, Admin, User

**1  Event Info**
- 정의
  - 선택한 Event의 상세 정보 영역
- 노출 항목
  - Event ID : Event를 구분하는 고유 번호 (Event 생성 시 시스템이 순차 부여)
  - Type : Event 종류 (Instrument, Inventory, Sample, System)
  - Occurred Date/Time : Event 발생 일시 / 표기 : YYYY-MM-DD hh:mm
  - Event Code : Event의 발생 유형을 구분하는 Code
  - Level : Event 중요도 (Error, Warning)
  - Status : Event Status 값 (Open, Closed)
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
  - 선택한 Event의 조치 기록(<span style="color:red">Notes</span>)을 보여 주는 읽기 전용 영역
- 노출 항목
  - 작성된 <span style="color:red">Notes</span>가 있을 경우, 그 내용 노출
  - 없을 경우, 빈 칸 노출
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
  - 클릭 시, Event 목록으로 전환 : TI-EVT-P
  - 목록에서 진입한 경우, 이전에 조회하던 검색 조건과 페이지 유지
  - Event Message에서 진입한 경우, Default 검색 조건의 목록 1페이지 노출

**6  닫기**
- 동작
  - 클릭 시, Event Popup 닫힘

**7  [Back to list] 버튼**
- 위치 : Popup 왼쪽 위 (제목 위)
- 동작
  - 클릭 시, Event 목록으로 전환 : TI-EVT-P (5 [List]와 같음)
- 공통 UX 참고 : COMM-5-c (Text Button Underline)

## 케이스

없음 (`Event History_asis` 페이지에 TI-EVT-01-P 케이스 프레임 없음)

## Alert · Confirm · Toast

| 디스크립션 번호 | 종류 (Alert / Confirm / Toast) | 코드 | 언제 | 버튼 동작 |
| --- | --- | --- | --- | --- |
| - | - | - | 없음 | - |

## 화면 예시 글자

| 디스크립션 번호 | 요소 | 예시 값 | 기준 |
| --- | --- | --- | --- |
| - | 제목 | Event History | 기존 원본 `3543:47431` |
| 1 | Event Info 표 | 기존 원본 그대로 (Event ID 235123 · Type Instrument · Occurred Date/Time 2025-09-29 15:57 · Event Code F180T001 · Level Error · Status Open · Description Pick Up Fail · Effect 2줄 · Recommended Action) | 기존 원본 `3543:47436` |
| 2 | Module · Unit · Process | Flexible Extraction · STARlet · Nucleic Acid Extraction | 기존 원본 `3543:47488`, 반영 대기 TI-EVT-01-P-R01 (`glossary/modules.csv` · `module-units.csv`), Q4 답 (Module 1대면 번호 표기 안 함) |
| 3 | Notes | (빈 칸) | 기존 원본 `3543:47506` |
| 4 | Updated Date/Time · Updated by | 2026-09-29 16:01 · ID123423 | 기존 원본 `3543:47483` |
| 5 | 버튼 | List | 기존 원본 `3543:47519` |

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
| Open | 화면 1 | LID-EVT-042 |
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
| Notes | 화면 3 | LID-EVT-033 |
| Updated Date/Time | 화면 4 | LID-EVT-027 |
| Updated by | 화면 4 | LID-EVT-028 |
| List | 화면 5 | LID-EVT-036 |
| Back to list | 화면 7 | LID-EVT-026 |
