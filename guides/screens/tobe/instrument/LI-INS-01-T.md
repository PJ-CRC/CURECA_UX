---
cid: LI-INS-01-T
pair_cid: TI-INS-01-T
tl_relation: 기능 추가   # 동일 | 권한 차이 | 기능 추가 | 단독
title: Overview Tab
path: Instrument > Overview Tab
type: Page          # Page | Popup | Tab
version: 2.1.18
date: 2026.11.19
author: 이상헌
client_mode: [Main Mode, Console Mode, MS Mode]
user_type: [Service, Admin, User]
policies: [POL-EQP-001, POL-EQP-008 · DS-0017, POL-EQP-009, POL-EVT-001]
basis: 2026-11-30 16:28 · history 8efc5dad3
basis_versions:
  rules: CURECA 작업규칙 @2026-11-30 16:01
  policy: CURECA 정책서 @2026-11-30 16:20
  glossary: 기준데이터 @2026-11-30 14:36
  screens: 화면 정의서 @2026-11-30 16:26
  common_ux: Common UX (common-ux/comm-index.md) @2026-11-30 13:19
source: tobe   # To-Be 화면 MD. 작업방에 그렸는지는 머리말 figma로 가름
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4228-13
---
# LI-INS-01-T Overview Tab

- T/L 차이: L-IOS에만 Module 카드마다 [Door Control] 버튼(6)이 있고 범례가 7번. MS Mode에서는 [Door Control]을 보여 주지 않음
- 호출하는 화면: [LI-INS-02-T] All Tab (1 Tab, 3-4 [View All] → Module Type Tab), [LI-INS-01-P] Door Control Popup (6), Alert_004 (1 등록되지 않은 Module Tab)
- 호출되는 곳: LNB > Instrument
- 반영 대기 항목: `pending/open.md`에서 이 CID로 찾음
- 화면 변경 이력: `screen-history.md`의 이 CID 줄

## 디스크립션

**0  Overview Tab 화면**
- 정의
  - <span style="color:red">CURECA</span> 장비의 현황을 확인하고 상세 내용을 조회하는 화면
  - 장비를 Module 단위로 조회
- 동작
  - LNB의 Instrument 메뉴로 진입
- User Type : Service, Admin, User
- L-IOS Client Mode : Main Mode, Console Mode, MS Mode

**1  Tab 영역**
- 정의
  - Overview : 전체 장비 현황을 이미지 기반 대시보드 형태로 제공
  - All : 전체 장비 정보를 목록 형태로 제공
  - 그 외 Tab : Module Type 기준으로 제공
- 동작
  - 등록되지 않은 Module의 Tab 진입 시 Alert 노출 : Alert_004
- 공통 UX 참고 : COMM-5-s

**2  Prep / Dx 장비 구분 영역**
- Prep System
  - 총 3개의 Module로 구성
  - 검체 입고 후 전처리 과정을 수행하는 단계
- Dx System
  - 총 5개의 Module로 구성
  - 전처리 이후의 진단 과정을 수행하는 단계

**3  Module 영역**
- 정의
  - Module 단위로 구분하여 정보 제공
  - Module별 전체 장비 대수의 상태를 요약 형태로 제공

**3-1  Module Type Title**
- 각 카드 상단에 Module Type Title 노출

**3-2  Module 사용 여부 Status**
- <span style="color:red">Enabled : Enabled 상태의 Module 수 노출</span>
- <span style="color:red">Total : 해당 Module Type의 전체 등록 수 노출</span>
- <span style="color:red">Disabled : Disabled 상태의 Module이 있을 때만 Total 뒤 괄호 안에 수량 노출</span>
- 정책 참고 : POL-EQP-009

**3-3  Module 이미지 영역**
- Module Type에 따라 해당 장비를 대표하는 이미지를 카드 영역에 노출

**3-4  [View All] 버튼**
- 동작
  - 클릭 시 해당 Module Type Tab으로 이동, 같은 Type의 Module을 목록으로 노출

**3-5  Module Status 영역**
- 상태별로 해당되는 Module 수 노출
- 왼쪽 항목(Connected · Status · Door Status) 기준으로 Module 수를 구분하여 노출
- <span style="color:red">Connected : 연결 상태(Connected · Disconnected)별 Module 수</span>
- <span style="color:red">Status : 장비 모듈 상태(Running · Paused · Error · Ready)별 Module 수</span>
- <span style="color:red">Door Status : 도어 열림 상태(Open · Closed)별 Module 수</span>
- 정책 참고 : POL-EQP-001

**3-6  Event History 요약 영역**
- Module Type에서 발생한 Event 개수를 합산하여 노출
- 합산 기준 : Event Status가 Open인 Event만 포함
- Level을 구분하여 Error와 Warning 수를 따로 노출
  - Error : 빨강
  - Warning : 노랑
- 정책 참고 : POL-EVT-001

**4  Event 표기 영역**
- Module에서 발생한 장비 Event가 있을 때 노출
- 아이콘 표시
  - Event Level에 따라 차등 표현 (Error / Warning)

**4-1  Event Icon**
- 아이콘 클릭 시 Tooltip 형식으로 내용 노출, [X] 클릭 시 닫힘
- 노출 조건 : Event 상태가 Open인 항목이 있을 때
- 표시 기준 : Open 상태 Event 중 최신 1건 노출
- 표기 형식
  - [{Module Name}]
  - {Event Code}, {Event Description}
- 공통 UX 참고 : COMM-5-v
- 정책 참고 : POL-EVT-001

**6  [Door Control] 버튼**
- 정의
  - <span style="color:red">Module Type별 Door 잠금을 해제 · 잠그는 Door Control Popup을 여는 버튼</span>
- 노출 조건
  - <span style="color:red">Main Mode · Console Mode에서 노출</span>
  - <span style="color:red">MS Mode에서는 미노출</span>
- 활성화 조건
  - <span style="color:red">Door 잠금 해제 조건은 Door Control Popup에서 Door마다 적용</span>
- 동작
  - 클릭 시 Popup 노출 : LI-INS-01-P
  - Door Control Popup에서 Door별 [Unlock](잠금 해제) · [Lock](잠금) 가능
- 케이스 참고 : LI-INS-01-T/Case > Case 1
- 정책 참고 : POL-EQP-008

**7  범례 영역**
- 위 상태값 표시 영역의 범례 제공

## 케이스

### Case 1. L-IOS Client Mode별 [Door Control] 버튼 노출

- 디스크립션 번호 : 6
- 근거 (기존 원본 / 디스크립션 조건 / 요청자) : 요청자
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -

#### 1-1. Main Mode · Console Mode

- Module 카드마다 [Door Control] 버튼 노출

#### 1-2. MS Mode

- [Door Control] 버튼 미노출

## Alert · Confirm · Toast

| 디스크립션 번호 | 종류 (Alert / Confirm / Toast) | 코드 | 언제 | 버튼 동작 |
| --- | --- | --- | --- | --- |
| 1 | Alert | Alert_004 | 등록되지 않은 Module의 Tab 진입 시 | OK 선택 시 → 해당 Alert 닫힘, 기존 작업 화면 유지 |

## 화면 예시 글자

| 디스크립션 번호 | 요소 | 예시 값 | 기준 |
| --- | --- | --- | --- |
| - | 화면 제목 | Instrument | 기존 원본 (Instrument_asis LI-INS-01-T 3543:336180) |
| 1 | Tab | Overview / All / Sample Storage / Consumable Storage / Sample Pre-treatment / High-throughput Extraction / Flexible Extraction / PCR Setup / Plate Sealing / Universal PCR | `glossary/modules.csv` 이름 · 순서 (C16) |
| 2 | 장비 구분 | Sample Preparation (Prep) System / Diagnostics (Dx) System | 기존 원본 (C18 오타) |
| 3-1 · 3-2 | Module 카드 8개 (제목 · 사용 수) | Sample Storage · Enabled 1 · Total 1 / Consumable Storage · Enabled 1 · Total 1 / Sample Pre-treatment · Enabled 3 · Total 4 (Disabled 1) / High-throughput Extraction · Enabled 3 · Total 3 / Flexible Extraction · Enabled 3 · Total 3 / PCR Setup · Enabled 3 · Total 4 (Disabled 1) / Plate Sealing · Enabled 2 · Total 3 (Disabled 1) / Universal PCR · Enabled 6 · Total 6 | 기존 원본 8개 그대로 (Sample Pre-treatment `Enablde` → `Enabled`, C18), Module 이름 `glossary/modules.csv` |
| 3-5 · 3-6 | Module Status 값 | 기존 원본 8개 카드 그대로 | 기존 원본 (Instrument_asis LI-INS-01-T 카드 값) |
| 4-1 | Event Tooltip | [High-throughput Extraction (3)] / E0001, Plate Gripper Failure. | 기존 원본 (Module 이름 C15) |
| 6 | 버튼 | Door Control | 기존 원본 |
| 7 | 범례 | Connected / Disconnected / Running / Paused / Error / Ready | `glossary/status-values.csv` 연결 상태 · 장비 모듈 상태 (순서 C22) |

## 화면 표기 글자

| 화면 표기 글자 (영어) | 출처 | Language ID |
| --- | --- | --- |
| Instrument | 화면 제목 | LID-EVT-005 |
| Overview | 화면 1 | LID-IVT-003 |
| All | 화면 1 | LID-EVT-003 |
| Sample Storage | 화면 1 · 화면 3-1 | LID-EVT-048 |
| Consumable Storage | 화면 1 · 화면 3-1 | LID-EVT-049 |
| Sample Pre-treatment | 화면 1 · 화면 3-1 | LID-EVT-050 |
| High-throughput Extraction | 화면 1 · 화면 3-1 · 화면 4-1 | LID-EVT-051 |
| Flexible Extraction | 화면 1 · 화면 3-1 | LID-EVT-052 |
| PCR Setup | 화면 1 · 화면 3-1 | LID-SPT-026 |
| Plate Sealing | 화면 1 · 화면 3-1 | LID-SPT-032 |
| Universal PCR | 화면 1 · 화면 3-1 | LID-EVT-053 |
| Sample Preparation (Prep) System | 화면 2 | LID-INS-001 |
| Diagnostics (Dx) System | 화면 2 | LID-INS-002 |
| Enabled | 화면 3-2 | LID-INS-003 |
| Total | 화면 3-2 | LID-SPT-023 |
| Disabled | 화면 3-2 | LID-INS-004 |
| View All | 화면 3-4 | LID-INS-060 |
| Connected | 화면 3-5 · 화면 7 | LID-INS-005 |
| Status | 화면 3-5 | LID-INS-016 |
| Door Status | 화면 3-5 | LID-RUN-009 |
| Open | 화면 3-5 | LID-EVT-042 |
| Closed | 화면 3-5 | LID-EVT-043 |
| Event | 화면 3-6 | LID-INS-018 |
| Door Control | 화면 6 · 케이스 Case 1-1 | LID-INS-007 |
| Disconnected | 화면 7 | LID-INS-006 |
| Running | 화면 7 | LID-DAS-023 |
| Paused | 화면 7 | LID-DAS-026 |
| Error | 화면 7 | LID-EVT-037 |
| Ready | 화면 7 | LID-DAS-022 |
