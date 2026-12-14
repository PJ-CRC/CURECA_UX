---
cid: TI-EVT-02-P
pair_cid: LI-EVT-02-P
tl_relation: 동일
title: Event Message
path: Event Message
type: Popup
version: 2.1.14
date: 2026.10.30
author: 서보경
client_mode: []
user_type: [Service, Admin, User]
policies: [POL-EVT-001, POL-EVT-003]
basis: 2026-11-26 20:00 · history a15b3986
basis_versions:
  rules: CURECA 작업규칙 @2026-11-26 14:30
  policy: 정책서 @2026-11-25 21:21
  glossary: 기준데이터 @2026-11-26 15:17
  screens: 화면 정의서 @2026-11-26 03:39
  common_ux: Common UX (common-ux/comm-index.md) @2026-11-25 16:08
source: tobe
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3706-1252
---
# TI-EVT-02-P Event Message

- T/L 차이: 0 화면 정의만 다름(T-IOS는 Profile > General의 Event notifications 설정에 따라 노출). 1 ~ 12는 같음
- 호출하는 화면: [TI-EVT-01-P] Event Details (9 [View Details])
- 호출되는 곳: Event 발생 시
- 반영 대기 항목: `pending/open.md`에서 이 CID로 찾음
- 화면 변경 이력: `screen-history.md`의 이 CID 줄

## 디스크립션

**0  Event Message 화면**
- 정의
  - Event 발생 시, 화면에 노출되는 Event Message Popup
- 노출 조건
  - Profile > General의 Event notifications 설정이 On일 때 노출 (Default : On)
  - 로그인 이후 발생한 Event부터 노출
  - 여러 개 발생 시, 하나의 Popup에 누적되어 (12) [< >] 버튼으로 하나씩 확인 가능
- 스크롤
  - 내용이 많을 경우, 줄임 없이 모두 노출
  - 내용이 Popup 최대 높이를 넘을 경우, 내용 영역 스크롤
- User Type : Service, Admin, User
- 공통 UX 참고 : COMM-5-m(3/4)
- 정책 참고 : POL-EVT-003

**1  Level(Icon)**
- 정의
  - Event Level에 맞는 아이콘 노출 (Error, Warning)
- 정책 참고 : POL-EVT-001

**2  Event Code**
- 정의
  - Event Code 노출

**3  Type**
- 정의
  - Event 종류 노출 (Instrument, Inventory, Sample, System)
- 정책 참고 : POL-EVT-001

**4  Description**
- 정의
  - Event Code에 따라 정의된 Event 내용 노출

**5  Effect**
- 정의
  - Event Code에 연계된 Scenario Code의 description 노출
- 노출 항목
  - 연계된 코드가 없을 경우, '-' 노출
  - 2개 이상일 경우, 글머리 기호 목록으로 모두 노출
  - 참고 문서 : [SRD] CURECA Prep 및 Dx 장비 Event 정의

**6  Recommended Action**
- 정의
  - Event Code에 따라 정의된 조치 방법 노출

**7  Module, Unit**
- 정의
  - Event가 발생한 Module, Unit 노출
- 노출 항목
  - Module 단위 Event일 경우, Unit '-' 노출
  - Instrument와 무관한 Event일 경우, Module, Unit 모두 '-' 노출

**8  [Close] 버튼**
- 동작
  - 클릭 시, 지금 보고 있는 메시지 닫힘
  - 여러 개일 경우, 닫은 메시지는 누적 목록과 (11) 총 개수에서 빠지고 다음 메시지 노출
  - [Close]를 누르지 않은 메시지는 (12) [< >]로 이동해도 누적 목록에 남음
  - Event Status는 변경되지 않음 (Open 유지)
- 정책 참고 : POL-EVT-003

**9  [View Details] 버튼**
- 동작
  - 클릭 시, Event Message Popup이 모두 닫히고 해당 Event의 Event Details로 이동 : TI-EVT-01-P
- 정책 참고 : POL-EVT-003

**10  [Close All] 버튼**
- 노출 조건
  - Event Message Popup이 2개 이상일 경우 노출(1개일 경우 미노출)
- 동작
  - 클릭 시, 화면에 떠 있는 모든 Event Message Popup 일괄 닫힘
- 정책 참고 : POL-EVT-003

**11  메시지 개수 표기**
- 노출 조건
  - Event Message Popup이 2개 이상일 경우 노출(1개일 경우 미노출)
- 노출 항목
  - 현재 보고 있는 메시지 순서 / 총 발생한 Event Message 개수
  - 표기 : {n} / {m} Event
- 정책 참고 : POL-EVT-003

**12  [< >] 메시지 변경 버튼**
- 노출 조건
  - Event Message Popup이 2개 이상일 경우 노출(1개일 경우 미노출)
- 동작
  - [<] 클릭 시 이전 메시지, [>] 클릭 시 다음 메시지 노출
  - 첫 번째 메시지에서 [<], 마지막 메시지에서 [>] 비활성화
- 공통 UX 참고 : COMM-5-m(3/4)

## 케이스

없음 (`Event History_asis` 페이지에 TI-EVT-02-P 케이스 프레임 없음)

## Alert · Confirm · Toast

| 디스크립션 번호 | 종류 (Alert / Confirm / Toast) | 코드 | 언제 | 버튼 동작 |
| --- | --- | --- | --- | --- |
| - | - | - | 없음 | - |

## 화면 예시 글자

| 디스크립션 번호 | 요소 | 예시 값 | 기준 |
| --- | --- | --- | --- |
| 1 | Level 아이콘 | Error | 기존 원본 `3543:47691` (Icon/Popup Status) · `glossary/status-values.csv` Event Level |
| 2 | Event Code | E0203 | 기존 원본 `3543:47691` |
| 3 | Type | Inventory | `glossary/status-values.csv` Event Type (기존 Consumable → Inventory) |
| 4 | Description | GANTRY Well Plate Expansion Operation Time Out Error | 기존 원본 |
| 5 | Effect | Failed to transfer Consumable to next Module / Failed to unload consumable from STARlet | 기존 원본 |
| 6 | Recommended Action | Check GANTRY Well Plate Expansion Cylinder | 기존 원본 |
| 7 | Module · Unit | High-throughput Extraction · M9600 | 기존 원본, 반영 대기 TI-EVT-02-P-R04 (이름과 번호 띄어 씀), Q4 답 (Module 1대면 번호 표기 안 함) |
| 11 | 메시지 개수 | 1/20 | 기존 원본 |

## 화면 표기 글자

| 화면 표기 글자 (영어) | 출처 | Language ID |
| --- | --- | --- |
| {n} / {m} | 화면 11 (n = 1, m = 20) | |
| Event | 화면 11 | LID-INS-018 |
| Close All | 화면 10 | LID-EVT-046 |
| Event Code | 화면 2 | LID-EVT-041 |
| Type | 화면 3 | LID-EVT-004 |
| Inventory | 화면 3 | LID-IVT-001 |
| Instrument | 디스크립션 3 | LID-EVT-005 |
| Sample | 디스크립션 3 | LID-SPT-022 |
| System | 디스크립션 3 | LID-EVT-009 |
| Error | 디스크립션 1 | LID-EVT-037 |
| Warning | 디스크립션 1 | LID-EVT-038 |
| Description | 화면 4 | LID-EVT-011 |
| Effect | 화면 5 | LID-EVT-045 |
| Recommended Action | 화면 6 | LID-EVT-031 |
| Module | 화면 7 | LID-EVT-012 |
| Unit | 화면 7 | LID-EVT-013 |
| High-throughput Extraction | 화면 7 | LID-EVT-051 |
| M9600 | 화면 7 | LID-EVT-058 |
| Close | 화면 8 | LID-EVT-039 |
| View Details | 화면 9 | LID-EVT-040 |
