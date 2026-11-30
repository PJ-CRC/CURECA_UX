---
cid: TI-STN-02
pair_cid: LI-STN-02
tl_relation: 기능 추가
title: System Setting
path: Setting > System Setting
type: Page
version: 2.1.17
date: 2026.11.13
author: 서보경
client_mode: []
user_type: [Service, Admin]
policies: [POL-ACC-008, POL-SYS-004 · DS-0019, POL-COM-006 · DS-0019]
basis: 2026-11-30 17:05 · history 7f2c0456f
basis_versions:
  rules: CURECA 작업규칙 @2026-11-30 16:57
  policy: 정책서 @2026-11-30 16:37
  glossary: 기준데이터 @2026-11-30 14:36
  screens: 화면 정의서 @2026-11-30 16:54
  common_ux: Common UX (common-ux/comm-index.md) @2026-11-30 13:19
source: tobe
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4253-6
---
# TI-STN-02 System Setting

- T/L 차이: T-IOS에는 Language · Export / Import Location이 없음. [Export]는 웹 브라우저 다운로드로 바로 내려받음(L-IOS는 경로 저장 · USB 저장 Popup). General 저장 조건(Alert_049) · 재시작 Confirm(Confirm_032)은 L-IOS에만 있음
- 호출하는 화면: Alert_016 (1 세션 종료 뒤 조작 → 로그인 화면), Confirm_016 (3-1 저장하지 않고 이동), Toast_003 (3 저장 완료)
- 호출되는 곳: LNB > Setting > System Setting
- 반영 대기 항목: `pending/open.md`에서 이 CID로 찾음
- 화면 변경 이력: `screen-history.md`의 이 CID 줄

## 디스크립션

**0  System Setting 화면**
- 정의
  - CURECA 어플리케이션의 시스템 설정 및 로그 추출을 할 수 있는 메뉴
- 백업 · 복원
  - 데이터 백업 · 복원은 서버에서 관리하며 이 화면에서 제공하지 않음
- 진입 방법
  - LNB의 'Setting > System Setting'을 통해 진입
- User Type : Service, Admin

**1  Session Timeout(Radio Button)**
- 정의
  - 사용자의 비활성 상태가 일정 시간 이상 지속될 경우, 보안을 위해 자동으로 세션을 종료시키는 기능
  - 관리자는 Session Timeout 시간을 설정하여 사용자의 로그인 유지 시간을 제어할 수 있으며, 설정된 시간이 초과되면 자동 로그아웃 처리
- Default : Off
- 적용 조건
  - CURECA Status가 Ready 또는 Not Initialized일 때만 적용
- 동작
  - 세션이 종료된 이후 사용자가 화면을 다시 조작하거나 접근을 시도할 경우, 세션 종료 안내 Alert를 표시하고 재로그인 페이지로 이동
  - Alert 노출 : Alert_016
- 적용 방식
  - 이미 로그인 중인 사용자 세션 → 기존 Timeout 유지
  - 설정 변경 이후 새롭게 로그인하거나 세션 생성된 사용자 → 신규 Timeout 적용
- 안내 문구
  - *Automatically logs out after a period of inactivity.
- 공통 UX 참고 : COMM-5-q
- 정책 참고 : POL-ACC-008

**1-1  시간 설정(Dropdown)**
- 기능
  - Session Timeout 설정이 On일 경우, 5분 단위로 선택할 수 있음
- Default : 60 min
- 드롭다운 리스트 항목
  - 5, 10, 15 ~ 120 min (오름차순)
- 활성화 조건
  - Session Timeout 설정이 Off로 되어 있을 경우, disabled 처리
- 공통 UX 참고 : COMM-5-h(1/2)
- 정책 참고 : POL-ACC-008

**2  Log Management 영역**
- 정의
  - 시스템 로그 및 오류 로그에 대한 내역을 Export할 수 있는 기능
  - 시스템 로그
    - 시스템 운영 전반의 상태를 기록 (예: 로그인/로그아웃, 장비 상태 제어, 장비 상태 변화, 검사 진행, Sample 및 Consumable 투입/배출, 인터페이스 시스템 간 통신, Event 발생, 설정 변경 등)
  - 오류 로그
    - 시스템 오류 발생 시 원인 분석을 위한 데이터 기록 (예: 오류 기본 정보, 오류 발생 직전 로그, Stack Trace, 시스템 환경 정보 등)
  - 자세한 내역은 SRS 참고 필요
- 정책 참고 : POL-SYS-004

**2-1  Log Date Range(Calendar)**
- 기능
  - 1일 이상 기간으로 선택 할 수 있음
  - 최대 30일 선택 가능
  - 오늘 날짜까지 선택 가능하며 미래 날짜는 선택 불가
- Default : 최근 7일 (오늘 포함)
- 공통 UX 참고 : COMM-5-d
- 정책 참고 : POL-SYS-004

**2-2  [Export] 버튼**
- 동작
  - 클릭 시, 선택한 기간의 Log 파일을 웹 브라우저 다운로드로 바로 내려받음 (저장 경로를 선택하지 않음)
  - 다운로드 실패 시 별도 Alert는 없으며, 실패 여부는 웹 브라우저의 다운로드 목록에서 확인
- 공통 UX 참고 : COMM-5-c
- 정책 참고 : POL-SYS-004, POL-COM-006

**3  [Save] 버튼**
- 동작
  - 설정 변경 후 Save 버튼을 클릭해야 최종적으로 설정이 반영
  - 저장이 완료되면 Toast 노출 : Toast_003
- 공통 UX 참고 : COMM-5-c, COMM-5-u

**3-1  저장되지 않은 변경사항 안내**
- 동작
  - 수정 후 저장하지 않고 페이지 이동 또는 메뉴 변경 시, Confirm 노출 : Confirm_016
- 공통 UX 참고 : COMM-5-m(4/4)

## 케이스

없음 (기존 원본에 TI-STN-02 케이스 프레임 없음)

## Alert · Confirm · Toast

| 디스크립션 번호 | 종류 (Alert / Confirm / Toast) | 코드 | 언제 | 버튼 동작 |
| --- | --- | --- | --- | --- |
| 1 | Alert | Alert_016 | 세션이 종료된 뒤 화면을 다시 조작할 때 | OK 선택 시 → 로그인 페이지(LI-LOG)로 이동 |
| 3 | Toast | Toast_003 | [Save]로 저장이 완료됐을 때 | - |
| 3-1 | Confirm | Confirm_016 | 수정 후 저장하지 않고 페이지 이동 · 메뉴 변경 시 | Leave 선택 시 → 클릭한 메뉴로 이동 / Cancel 선택 시 → 해당 Alert 닫힘 |

## 화면 예시 글자

| 디스크립션 번호 | 요소 | 예시 값 | 기준 |
| --- | --- | --- | --- |
| - | General 영역 제목 | General | 기존 원본 화면 글자 (`System Setting_asis` TI-STN-02) |
| 1 | Session Timeout 선택 값 | 기존 원본 선택 그대로 (On / Off) | 기존 원본 화면 |
| 1-1 | 시간 | 60 min | 기존 원본 60 분 → 단위 영어 (TI-STN-02-R06) |
| 2-1 | Log Date Range | 2026-03-11 ~ 2026-03-17 | 기존 원본 화면 글자 |

## 화면 표기 글자

| 화면 표기 글자 (영어) | 출처 | Language ID |
| --- | --- | --- |
| System Setting | 화면 제목 | LID-STN-168 |
| General | 화면 General 영역 제목 | LID-STN-197 |
| Session Timeout | 화면 1 | LID-STN-172 |
| On | 화면 1 | LID-STN-070 |
| Off | 화면 1 | LID-STN-071 |
| {n} min | 화면 1-1 (n = 60) | |
| *Automatically logs out after a period of inactivity. | 화면 1 안내 문구 · 디스크립션 1 | LID-STN-174 |
| Save | 화면 3 | LID-STN-022 |
| Log Management | 화면 2 | LID-STN-185 |
| Log Date Range | 화면 2-1 | LID-STN-186 |
| Export | 화면 2-2 | LID-EVT-023 |
| *Export system activity and error logs for the selected period, including device status, test and Event history, inventory usage, detailed error information, and login/logout activity. | 화면 2 안내 문구 | LID-STN-187 |
