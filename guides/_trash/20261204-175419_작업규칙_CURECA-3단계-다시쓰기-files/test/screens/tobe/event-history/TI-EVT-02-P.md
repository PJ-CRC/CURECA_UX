---
cid: TI-EVT-02-P
pair_cid: LI-EVT-02-P
tl_relation: 동일   # 동일 | 권한 차이 | 기능 추가 | 단독
title: Event Message
path: -
type: Popup
version: 2.1.14
date: 2026.10.30
author: 서보경
client_mode: []
user_type: [Service, Admin, User]
policies: [POL-EVT-001, POL-EVT-003]
basis:
basis_versions:
source: tobe
figma:         # 테스트 그림은 적지 않음 (step3.md 4-5)
---
# TI-EVT-02-P Event Message

- T/L 차이: 1 ~ 12는 LI-EVT-02-P와 같음. 0 화면 정의의 노출 조건만 다름(T는 Profile > General의 Event notifications, L은 L-IOS Client Mode)
- 호출하는 화면: [TI-EVT-01-P] Event Detail (9 [View Details])
- 호출되는 곳: Event 발생 시
- 반영 대기 항목: `pending/open.md`에서 이 CID로 찾음
- 화면 변경 이력: `screen-history.md`의 이 CID 줄

## 디스크립션

**0  화면 정의**
- Event 발생 시, 화면에 노출되는 Event Message Popup
- <span style="color:red">Profile > General의 Event notifications가 On일 경우 노출, Off일 경우 Popup 미노출</span>
  - <span style="color:red">Default : On</span>
- <span style="color:red">Popup</span> 노출 정책
  - 노출 조건 : 최초 로그인 이후 발생되는 메시지부터 노출되며, 여러 개 발생 시, 누적되어 <span style="color:red">Popup</span>으로 동시에 노출
  - 노출 형태 : 여러 개의 <span style="color:red">Popup</span>이 겹쳐서 화면에 노출
- 스크롤 케이스
  - 노출되는 내용이 많을 경우, 줄임 처리하지 않고 모두 노출
  - 최대 <span style="color:red">Popup</span> 사이즈를 초과할 경우, 스크롤 적용(UI 참고)
- 공통 UX 참고 : COMM-5-m(3/4)
- User Type : Service, Admin, User
- 정책 참고 : POL-EVT-003

**1  Level**
- Event의 Level인 <span style="color:red">Error, Warning</span> 값 노출
- 공통 UX 참고 : COMM-5-j

**2  Code**
- Event Code 노출

**3  Type**
- Instrument, Inventory, Sample, System 중 해당되는 항목 노출

**4  Description**
- <span style="color:red">Event</span> 내용 노출

**5  Effect**
- Event Code에 연계된 Scenario Code의 'description' 내용 노출
- 표기 방식
  - 연계된 코드가 없는 경우, '-' 노출
  - N개인 경우, 목록형으로 기호를 표기하여 N개 노출(UI 참고)
- 참고 문서명 : [SRD] CURECA Prep 및 Dx 장비 Event 정의

**6  Recommended Action**
- 조치 방법 내용 노출

**7  Module, Unit**
- Event가 발생한 <span style="color:red">Instrument</span> 정보 노출
- 정책 참고 : POL-EVT-001

**8  [Close] 버튼**
- <span style="color:red">Popup</span> 닫힘
- N개일 경우, <span style="color:red">Popup</span>이 닫히며 메시지 개수의 총 개수에서 제거되고, 여러 개 <span style="color:red">Popup</span> 구조 리스트에서 제거
- 공통 UX 참고 : COMM-5-c

**9  [View Details] 버튼**
- 클릭 시 해당 Event 상세 노출 : <span style="color:red">TI-EVT-01-P</span>
- N개일 경우, 해당 버튼 클릭 시 <span style="color:red">Popup</span>이 모두 닫히며 이동
- 공통 UX 참고 : COMM-5-c

**10  [Close All] 버튼**
- 노출 조건 : Event Message Popup이 2개 이상일 경우 노출(1개일 경우 미노출)
- 클릭 시, 화면에 떠 있는 모든 Event Message Popup 일괄 닫힘

**11  메시지 개수 표기**
- 노출 조건 : Event Message Popup이 2개 이상일 경우 노출(1개일 경우 미노출)
- 현재 보고 있는 메시지 순서 / 총 발생한 Event Message 개수

**12  [< >] 메시지 변경 버튼**
- 클릭 시, 다음 메시지 또는 이전 메시지 확인 가능
  - [Close]를 클릭한 것이 아닌 이상, 확인했다고 사라지는 구조가 아니라 계속 존재하여 순서대로 선택하여 다시 확인 가능

## 케이스

없음

## Alert · Confirm · Toast

| 디스크립션 번호 | 종류 (Alert / Confirm / Toast) | 코드 | 언제 | 버튼 동작 |
| --- | --- | --- | --- | --- |

없음

## 화면 예시 글자

| 디스크립션 번호 | 요소 | 예시 값 | 기준 |
| --- | --- | --- | --- |
| 1 · 2 · 4 · 5 · 6 · 11 | Level · Code · Description · Effect · Recommended Action · 개수 | 기존 원본 그대로 (Error, E0203, 1/20 등) | 기존 원본 TI-EVT-02-P |
| 3 | Type | Inventory | status-values.csv Event Type (C2) |
| 7 | Module, Unit | Module `High-throughput Extraction (1)` / Unit `M9600` | modules.csv · module-units.csv (반영 대기 TI-EVT-02-P-R04) |

## 화면 표기 글자

| 화면 표기 글자 (영어) | 출처 | Language ID |
| --- | --- | --- |
| Close All | 화면 10 | |
| Event Code | 화면 2 | |
| Type | 화면 3 | |
| Inventory | 화면 3 · 디스크립션 3 | |
| Instrument | 디스크립션 3 | |
| Sample | 디스크립션 3 | |
| System | 디스크립션 3 | |
| Error | 디스크립션 1 | |
| Warning | 디스크립션 1 | |
| Description | 화면 4 | |
| GANTRY Well Plate Expansion Operation Time Out Error | 화면 4 | |
| Effect | 화면 5 | |
| Failed to transfer Consumable to next Module | 화면 5 | |
| Failed to unload consumable from STARlet | 화면 5 | |
| Recommended Action | 화면 6 | |
| Check GANTRY Well Plate Expansion Cylinder | 화면 6 | |
| Module | 화면 7 | |
| Unit | 화면 7 | |
| Close | 화면 8 | |
| View Details | 화면 9 | |
| High-throughput Extraction | 화면 7 | |
| M9600 | 화면 7 | |
