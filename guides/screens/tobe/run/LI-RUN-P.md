---
cid: LI-RUN-P
pair_cid:
tl_relation: 단독   # 동일 | 권한 차이 | 기능 추가 | 단독
title: Run Notification
path: LNB > Run
type: Popup          # Page | Popup | Tab
version: 2.1.17
date: 2026.11.13
author: 정다예
client_mode: [Main Mode, Console Mode]
user_type: [Service, Admin, User]
policies: [POL-SMP-007 · DS-0023 · DS-0031, POL-EQP-003]
basis: 2026-12-02 09:55 · history 6b5d1b196
basis_versions:
  rules: CURECA 작업규칙 @2026-12-02 09:44
  policy: CURECA 정책서 @2026-12-01 16:54
  glossary: 기준데이터 @2026-11-30 19:08
  screens: 화면 정의서 @2026-12-02 09:44
  common_ux: Common UX (common-ux/comm-index.md) @2026-12-02 09:09
source: tobe
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4321-29621
---
# LI-RUN-P Run Notification

- T/L 차이: L-IOS 단독 화면 (IA에 T 짝 없음)
- 호출하는 화면: 없음 (7 [OK] · 8 [X]는 Popup을 닫고 기존 화면 유지)
- 호출되는 곳: LNB > [Run], LNB > [Quick Start] (DS-0030)
- 반영 대기 항목: `pending/open.md`에서 이 CID로 찾음
- 화면 변경 이력: `screen-history.md`의 이 CID 줄

## 디스크립션

**0  Run 실행 불가 Popup**
- 노출 조건
  - 하위 항목 중 1개 이상 문제가 있을 경우 Popup 노출
- 미노출 조건
  - 모든 항목이 AND 조건으로 만족할 경우 미노출
- 노출 항목
  - <span style="color:red">Sample Not Detected</span> 영역
  - Consumable Trolley Not Detected 영역
  - <span style="color:red">No Tray Detected On Trolley 1F 영역</span>
  - Network Status 영역
  - Door Status 영역
- Popup 유형 : Basic Popup (단순 정보 전달)
- User Type : Service, Admin, User
- L-IOS Client Mode : Main Mode, Console Mode
- 공통 UX 참고 : COMM-5-m(1/4)
- 정책 참고 : POL-SMP-007, POL-EQP-003

**1  Popup 문구**
- 고정 타이틀 및 상세 문구 노출 (데이터 상태에 따른 가변 없음)
- 타이틀 : Notifications Before Run Preparation
- 내용 : Please check all of the items below and run it again.

**2  <span style="color:red">Sample Not Detected</span> 영역**
- 노출 조건
  - <span style="color:red">[Run] · [Quick Start] 버튼 선택 시점 기준</span>
  - <span style="color:red">Trolley · STAT Storage에 도킹된 Sample이 없는 경우</span>
  - Trolley에 장착된 Sample 정보 로드 실패 시
  - STAT Storage 내 Sample 정보 로드 실패 시
- 고정 타이틀 및 상세 문구 노출 (데이터 상태에 따른 가변 없음)
  - 타이틀 : <span style="color:red">Sample Not Detected</span>
  - 내용 : <span style="color:red">No samples are docked or sample data cannot be loaded. Please check and try again.</span>
- 정책 참고 : POL-SMP-007

**3  Consumable Trolley Not Detected 영역**
- 노출 조건
  - <span style="color:red">Consumable Trolley</span>가 도킹되지 않은 경우
  - <span style="color:red">Consumable Trolley</span> 도킹 시 읽어온 Consumable 데이터가 없는 경우
- 고정 타이틀 및 상세 문구 노출 (데이터 상태에 따른 가변 없음)
  - 타이틀 : Consumable Trolley Not Detected
  - 내용 : The trolley is not docked or has no data. Please check and try again.
- 정책 참고 : POL-SMP-007

**4  No Tray Detected On Trolley 1F 영역**
- 노출 조건
  - 도킹된 <span style="color:red">Consumable Trolley</span>에서 Consumable 데이터를 읽어온 상태에서, 1층에 Tray가 장착되어 있지 않은 경우
- 고정 타이틀 및 상세 문구 노출 (데이터 상태에 따른 가변 없음)
  - 타이틀 : No Tray Detected On Trolley 1F (Consumable Trolley)
  - 내용 : Please place an empty tray on trolley 1F and try again.
- 정책 참고 : POL-SMP-007

**5  Network Status 영역**
- 노출 조건
  - 전체 항목 중 1개 이상의 항목이 <span style="color:red">Disconnected</span> 상태일 경우 노출
  - 모든 네트워크 항목이 <span style="color:red">Connected</span> 상태일 경우, 해당 영역 미노출
  - 영역 노출 시, <span style="color:red">Disconnected</span> 항목뿐만 아니라 현재 <span style="color:red">Connected</span>인 항목을 포함한 전체 노출
- 고정 타이틀 및 상세 문구 노출 (데이터 상태에 따른 가변 없음)
  - 타이틀 : Network Status
  - 내용 : <span style="color:red">Please check the network status.</span>
- 노출 항목
  - 네트워크 유형
  - 연결 상태 (<span style="color:red">Connected / Disconnected</span>)
- 공통 UX 참고 : COMM-5-g
- 정책 참고 : POL-SMP-007

**5-1  네트워크 유형**
- 시스템에 등록된 네트워크 유형 노출
- Instrument, T-IOS, D.A PC

**5-2  연결 상태**
- <span style="color:red">Connected / Disconnected</span> 상태 노출
- Instrument의 경우, 1대 이상 <span style="color:red">Disconnected</span> 시 <span style="color:red">Disconnected</span> 상태 노출

**6  Door Status 영역**
- 정의
  - Module의 유리문 대상 (Storage 및 Waste Bin 문 제외)
- 노출 조건
  - 전체 Module 중 1개 이상의 Module에 <span style="color:red">Door 열림 상태가 Open</span>일 경우 노출
  - 전체 Module의 <span style="color:red">Door 열림 상태가 Closed</span>일 경우 해당 영역 미노출
- 고정 타이틀 및 상세 문구 노출 (데이터 상태에 따른 가변 없음)
  - 타이틀 : Door Status
  - 내용 : Please check the door open status of the module.
- 노출 항목
  - <span style="color:red">Door 열림 상태가 Open인 Module 이름</span>
- 공통 UX 참고 : COMM-5-g
- 정책 참고 : POL-SMP-007

**7  [<span style="color:red">OK</span>] 버튼**
- 동작 : 클릭 시, 해당 Popup 닫힘, 기존 진입 화면 유지
- 공통 UX 참고 : COMM-5-c

**8  [X] 버튼**
- 동작 : 클릭 시, Popup이 닫힌 후 기존 화면 노출
- 공통 UX 참고 : COMM-5-m(1/4)

## 케이스

없음 (`Run_asis` 페이지에 LI-RUN-P 케이스 프레임 없음)

## Alert · Confirm · Toast

| 디스크립션 번호 | 종류 (Alert / Confirm / Toast) | 코드 | 언제 | 버튼 동작 |
| --- | --- | --- | --- | --- |

## 화면 예시 글자

| 디스크립션 번호 | 요소 | 예시 값 | 기준 |
| --- | --- | --- | --- |
| 1 | Popup 타이틀 · 내용 | Notifications Before Run Preparation / Please check all of the items below and run it again. | 기존 원본 (`Run_asis` LI-RUN-P `3543:79285`) |
| 2 ~ 6 | 영역 타이틀 · 내용 | 기존 원본 5영역 그대로 · 2 Sample Data Load Failed → Sample Not Detected, Loading Error. Check device status and try again. → No samples are docked or sample data cannot be loaded. Please check and try again. | 기존 원본 `3543:79294` |
| 5-1 · 5-2 | 네트워크 유형 · 연결 상태 | 기존 원본 1행 그대로 (Instrument Connected · T-IOS Connected · D.A PC Disconnected, 상태 아이콘) | 기존 원본 `3543:79321`, `status-values.csv` 연결 상태 |
| 6 | Module | 기존 원본 3행 그대로 (High-throughput Extraction / Flexible Extraction (3) / Universal PCR) · Flexible Extraction(3) → Flexible Extraction (3) | 기존 원본 `3543:79350`, `glossary/glossary.md` 표기 규칙 |

## 화면 표기 글자

| 화면 표기 글자 (영어) | 출처 | Language ID |
| --- | --- | --- |
| Notifications Before Run Preparation | 화면 1 | LID-RUN-001 |
| Please check all of the items below and run it again. | 화면 1 | LID-RUN-002 |
| Sample Not Detected | 화면 2 | LID-RUN-003 |
| No samples are docked or sample data cannot be loaded. Please check and try again. | 화면 2 | LID-RUN-004 |
| Consumable Trolley Not Detected | 화면 3 | LID-RUN-063 |
| The trolley is not docked or has no data. Please check and try again. | 화면 3 | LID-RUN-064 |
| No Tray Detected On Trolley 1F (Consumable Trolley) | 화면 4 | LID-RUN-040 |
| Please place an empty tray on trolley 1F and try again. | 화면 4 | LID-RUN-041 |
| Network Status | 화면 5 | LID-RUN-005 |
| Please check the network status. | 화면 5 | LID-RUN-006 |
| Instrument | 화면 5-1 | LID-EVT-005 |
| T-IOS | 화면 5-1 | LID-RUN-007 |
| D.A PC | 화면 5-1 | LID-RUN-008 |
| Door Status | 화면 6 | LID-RUN-009 |
| Please check the door open status of the module. | 화면 6 | LID-RUN-010 |
| Module | 화면 6 (표 머리) | LID-EVT-012 |
| High-throughput Extraction | 화면 6 | LID-EVT-051 |
| Flexible Extraction | 화면 6 | LID-EVT-052 |
| Universal PCR | 화면 6 | LID-EVT-053 |
| OK | 화면 7 | LID-RUN-011 |
