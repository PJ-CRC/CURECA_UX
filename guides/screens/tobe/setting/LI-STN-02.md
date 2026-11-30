---
cid: LI-STN-02
pair_cid: TI-STN-02
tl_relation: 기능 추가
title: System Setting
path: Setting > System Setting
type: Page
version: 2.1.17
date: 2026.11.13
author: 서보경
client_mode: [Main Mode, Console Mode, MS Mode]
user_type: [Service, Admin]
policies: [POL-ACC-008, POL-SYS-004 · DS-0021, POL-COM-004 · DS-0020]
basis:
basis_versions:
source: tobe
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4253-11
---
# LI-STN-02 System Setting

- T/L 차이: L-IOS에만 1 Language · 3 Export / Import Location · 7 저장 조건(Alert_049) · 7-2 재시작 Confirm(Confirm_032)이 있음. [Export]는 경로 저장 또는 USB 저장 Popup(COMM-5-m(2/4))
- 호출하는 화면: Alert_016 (2 세션 종료 뒤 조작 → 로그인 화면), Confirm_009 (3-2 로컬 드라이브 경로), Confirm_016 (7-1), Confirm_032 (7-2 재시작 여부), Alert_049 (7-3 저장 불가), Toast_003 (7 저장 완료), Alert_053 (6-2 저장 실패), 경로 저장 · USB 저장 Popup (6-2, COMM-5-m(2/4))
- 호출되는 곳: LNB > Setting > System Setting
- 반영 대기 항목: `pending/open.md`에서 이 CID로 찾음
- 화면 변경 이력: `screen-history.md`의 이 CID 줄

## 디스크립션

**0  System Setting 화면**
- 정의
  - <span style="color:red">CURECA</span> 어플리케이션의 시스템 설정 및 <span style="color:red">~~데이터 백업, 복구,~~</span> 로그 추출을 할 수 있는 메뉴
- <span style="color:red">백업 · 복원</span>
  - <span style="color:red">데이터 백업 · 복원은 서버에서 관리하며 이 화면에서 제공하지 않음</span>
- 진입 방법
  - LNB의 'Setting > System Setting'을 통해 진입
- User Type : Service, Admin
- L-IOS Client Mode : Main Mode, Console Mode, MS Mode

**1  <span style="color:red">Language</span>(Dropdown)**
- 기능
  - 어플리케이션의 언어를 변경하는 기능
- Default : English
- 드롭다운 리스트 항목
  - Deutsch, English, Español, Français, Italiano, Português, 한국어
- 정렬
  - 오름차순 (유니코드 정렬 결과와 같음)
  - ~~현재 기준, 'English'만 제공~~
- 설정 범위
  - 이 PC에 설치된 L-IOS 프로그램에만 적용됨
  - 같은 장비에 연결된 다른 PC의 L-IOS 프로그램(L-IOS Client Mode별 PC)에는 적용되지 않으며, PC마다 따로 설정함
- 저장 조건
  - General 영역의 다른 설정과 같이, CURECA Status가 Ready 또는 Not Initialized일 때만 [Save]로 저장할 수 있음 (7 참고)
- 적용 시점
  - [Save] 후 L-IOS 프로그램을 다시 시작해야 변경한 언어가 화면에 적용됨 (7-2)
- 공통 UX 참고 : COMM-5-h(1/2)
- 정책 참고 : POL-COM-004

**2  Session Timeout(Radio Button)**
- 정의
  - 사용자의 비활성 상태가 일정 시간 이상 지속될 경우, 보안을 위해 자동으로 세션을 종료시키는 기능
  - 관리자는 Session Timeout 시간을 설정하여 사용자의 로그인 유지 시간을 제어할 수 있으며, 설정된 시간이 초과되면 자동 로그아웃 처리
- Default : <span style="color:red">Off</span>
- 적용 조건
  - <span style="color:red">CURECA Status가 Ready 또는 Not Initialized일 때만 적용</span>
- 동작
  - 세션이 종료된 이후 사용자가 화면을 다시 조작하거나 접근을 시도할 경우, 세션 종료 안내 Alert를 표시하고 재로그인 페이지로 이동
  - Alert 노출 : Alert_016
- 적용 방식
  - 이미 로그인 중인 사용자 세션 → 기존 Timeout 유지
  - 설정 변경 이후 새롭게 로그인하거나 세션 생성된 사용자 → 신규 Timeout 적용
- 안내 문구
  - <span style="color:red">*Automatically logs out after a period of inactivity.</span>
- 공통 UX 참고 : COMM-5-q
- 정책 참고 : POL-ACC-008

**2-1  시간 설정(Dropdown)**
- 기능
  - Session Timeout 설정이 On일 경우, 5분 단위로 선택할 수 있음
- Default : 60 <span style="color:red">min</span>
- 드롭다운 리스트 항목
  - 5, 10, 15 ~ 120 <span style="color:red">min</span> (오름차순)
- 활성화 조건
  - Session Timeout <span style="color:red">설정</span>이 Off로 되어 있을 경우, disabled 처리
- 공통 UX 참고 : COMM-5-h(1/2)
- 정책 참고 : POL-ACC-008

**3  Export / Import Location 영역**
- 정의
  - 사용자가 Export / Import 파일이 저장되거나 불러와질 기본 경로(Location)를 설정할 수 있음
  - 사용자는 직접 경로(Path)를 입력할 수 있으며, 경로 선택 버튼(3-2)을 통해 원하는 폴더를 선택하여 경로를 자동으로 입력할 수 있음
- 적용 방식
  - Save 이후 신규 작업부터 적용
- 정책 참고 : POL-SYS-004

**3-1  Path(Text Input)**
- 기능
  - 경로를 직접 <span style="color:red">입력</span> 또는 폴더 경로 선택 기능을 통해 자동 입력 가능
  - 입력 가능한 형식은 Windows 경로 형식을 따름
    - 예: D:\Backup\Config
  - <span style="color:red">값이 없을 때 Placeholder 노출 : Enter or select a folder path</span>
- 공통 UX 참고 : COMM-5-t

**3-2  [폴더 경로 선택] 버튼**
- 동작
  - 버튼을 클릭하면 Windows 탐색기(Folder Browser Dialog) 실행
  - 탐색기에서 선택 가능한 대상은 "폴더(Folder)" 기준으로 제한
  - 폴더 선택 후 [확인] 버튼 클릭 시
    - Validation 체크
      - (본 Confirm은 권장 안내 목적이며 저장을 강제 제한하지 않음)
      - 로컬 드라이브 경로가 감지될 경우 Confirm 노출 : Confirm_009
        - (예, C:\, D:\ 기타 Local Disk 경로)
      - 그 외 네트워크 경로일 경우, Confirm 없이 아래 입력 정책에 따라 입력됨
    - 선택한 폴더 경로가 Path 입력 필드에 자동 입력됨
    - 기존 입력값이 있을 경우 선택한 경로로 변경됨
  - [취소] 선택 시 기존 값은 유지됨
- 공통 UX 참고 : COMM-5-c
- 정책 참고 : POL-SYS-004

**6  Log Management 영역**
- 정의
  - 시스템 로그 및 오류 로그에 대한 내역을 Export할 수 있는 기능
  - 시스템 로그
    - 시스템 운영 전반의 상태를 기록 (예: 로그인/로그아웃, 장비 상태 제어, 장비 상태 변화, 검사 진행, Sample 및 Consumable 투입/배출, 인터페이스 시스템 간 통신, Event 발생, 설정 변경 등)
  - 오류 로그
    - 시스템 오류 발생 시 원인 분석을 위한 데이터 기록 (예: 오류 기본 정보, 오류 발생 직전 로그, Stack Trace, 시스템 환경 정보 등)
  - 자세한 내역은 SRS 참고 필요
- 정책 참고 : POL-SYS-004

**6-1  Log Date Range(Calendar)**
- 기능
  - 1일 이상 기간으로 선택 할 수 있음
  - 최대 30일 선택 가능
  - 오늘 날짜까지 선택 가능하며 미래 날짜는 선택 불가
- <span style="color:red">Default : 최근 7일 (오늘 포함)</span>
- 공통 UX 참고 : COMM-5-d
- 정책 참고 : POL-SYS-004

**6-2  [Export] 버튼**
- 동작
  - <span style="color:red">~~L-IOS 경우~~</span> 클릭 시, 경로 저장 또는 USB 저장 선택하는 Popup 노출 : COMM-5-m(2/4)
  - <span style="color:red">~~T-IOS 경우 클릭 시, 윈도우 탐색기가 호출되며, 원하는 경로를 지정할 수 있음~~</span>
  - <span style="color:red">~~전체 로그를 하나의 파일로 Packaging 하여 지정된 폴더 경로에 저장~~</span>
  - <span style="color:red">선택한 기간의 Log 파일을 고른 경로 또는 USB에 내려받음</span>
  - <span style="color:red">파일을 저장하지 못한 경우(경로 없음 · USB 없음 등) Alert 노출 : Alert_053</span>
- 공통 UX 참고 : COMM-5-c, COMM-5-m(2/4)
- 정책 참고 : POL-SYS-004

**7  [Save] 버튼**
- 동작
  - 설정 변경 후 Save 버튼을 클릭해야 최종적으로 설정이 반영
  - 저장이 완료되면 Toast 노출 : Toast_003
  - Language를 변경하고 저장한 경우, Toast 노출 후 재시작 여부 Confirm 노출 : Confirm_032 (7-2)
  - Language 외 설정만 변경한 경우에는 Toast만 노출(언어 변경하지 않았을 경우 시스템 재시작 Confirm 미노출)
- 저장 조건
  - CURECA Status가 Ready 또는 Not Initialized일 때만 저장할 수 있음. 그 외 상태(예: Running)에서 [Save]를 선택하면 Alert 노출 : Alert_049 (7-3)
  - General 영역의 설정(Language, Session Timeout, Export / Import Location)은 [Save]로 함께 저장되므로, Alert_049가 노출되면 General 영역의 변경 내용을 모두 저장하지 않음
- 공통 UX 참고 : COMM-5-c, COMM-5-u
- 정책 참고 : POL-SYS-004, POL-COM-004
- 케이스 참고 : LI-STN-02/Case > Case 1

**7-1  저장되지 않은 변경사항 안내**
- 동작
  - 수정 후 저장하지 않고 페이지 이동 또는 메뉴 변경 시, Confirm 노출 : Confirm_016
- 공통 UX 참고 : COMM-5-m(4/4)

**7-2  Confirm_032 (재시작 여부)**
- 동작
  - Language를 변경하고 [Save]로 저장이 완료되면 Toast 노출 후 이어서 노출
  - [Restart Now] 선택 시 → L-IOS 프로그램이 다시 시작되고 변경한 언어로 실행됨
  - [Later] 선택 시 → Confirm 닫힘, 지금 언어로 계속 사용. 다음에 L-IOS 프로그램을 실행할 때 변경한 언어 적용
- 공통 UX 참고 : COMM-5-m(4/4)
- 정책 참고 : POL-COM-004
- 케이스 참고 : LI-STN-02/Case > Case 1

**7-3  Alert_049 (저장 불가)**
- 동작
  - CURECA Status가 Ready 또는 Not Initialized가 아닐 때(예: Running) [Save]를 선택하면 노출
  - [OK] 선택 시 → Alert 닫힘, General 영역의 변경 내용을 모두 저장하지 않고 화면 유지
- 공통 UX 참고 : COMM-5-m(4/4)
- 정책 참고 : POL-SYS-004
- 케이스 참고 : LI-STN-02/Case > Case 1

## 케이스

### Case 1. General 설정 변경 후 [Save] 선택

- 디스크립션 번호 : 7, 7-2, 7-3
- 근거 (기존 원본 / 디스크립션 조건 / 요청자) : 기존 원본
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -

#### 1-1. CURECA Status가 Ready 또는 Not Initialized일 때 (Language 변경)

- Language를 바꾸고 [Save]를 선택하면 저장 완료 Toast가 노출된 뒤, 이어서 재시작 여부 Confirm_032가 노출됨
- 1. Language에서 다른 언어 선택 (예: Deutsch)
- 2. [Save] 선택
- 3. 저장 완료 Toast 노출 (Settings have been saved.)
- 4. 재시작 여부 Confirm_032 노출

#### 1-2. CURECA Status가 Ready 또는 Not Initialized가 아닐 때 (예: Running)

- General 영역의 설정을 바꾸고 [Save]를 선택하면 Alert_049가 노출되고, 변경 내용은 모두 저장되지 않음

## Alert · Confirm · Toast

| 디스크립션 번호 | 종류 (Alert / Confirm / Toast) | 코드 | 언제 | 버튼 동작 |
| --- | --- | --- | --- | --- |
| 2 | Alert | Alert_016 | 세션이 종료된 뒤 화면을 다시 조작할 때 | OK 선택 시 → 로그인 페이지(LI-LOG)로 이동 |
| 3-2 | Confirm | Confirm_009 | 선택한 폴더가 로컬 드라이브 경로일 때 | Confirm 선택 시 → 선택한 경로 적용 / Cancel 선택 시 → 경로 적용 취소 |
| 6-2 | Alert | Alert_053 | Log 파일을 저장하지 못했을 때 (경로 없음 · USB 없음 등) | OK 선택 시 → Alert 닫힘, 파일 저장 안 됨 |
| 7 | Toast | Toast_003 | [Save]로 저장이 완료됐을 때 | - |
| 7 · 7-3 | Alert | Alert_049 | CURECA Status가 Ready 또는 Not Initialized가 아닐 때 [Save] | OK 선택 시 → Alert 닫힘, General 영역의 변경 내용을 모두 저장하지 않고 화면 유지 |
| 7-1 | Confirm | Confirm_016 | 수정 후 저장하지 않고 페이지 이동 · 메뉴 변경 시 | Leave 선택 시 → 클릭한 메뉴로 이동 / Cancel 선택 시 → 해당 Alert 닫힘 |
| 7 · 7-2 | Confirm | Confirm_032 | Language를 변경하고 저장이 완료됐을 때 (Toast 노출 후) | Restart Now 선택 시 → L-IOS 프로그램이 다시 시작되고 변경한 언어로 실행 / Later 선택 시 → Confirm 닫힘, 다음에 L-IOS 프로그램을 실행할 때 변경한 언어 적용 |

## 화면 예시 글자

| 디스크립션 번호 | 요소 | 예시 값 | 기준 |
| --- | --- | --- | --- |
| - | General 영역 제목 | General | 기존 원본 화면 글자 (`System Setting_asis` LI-STN-02) |
| 1 | Language 선택 값 | English | 기존 원본 화면 글자 (Default English, POL-COM-004) |
| 2 | Session Timeout 선택 값 | 기존 원본 선택 그대로 (On / Off) | 기존 원본 화면 |
| 2-1 | 시간 | 60 min | 기존 원본 60 분 → 단위 영어 (LI-STN-02-R05) |
| 3-1 | Path | \\192.168.0.100\data\csv | 기존 원본 화면 글자 |
| 6-1 | Log Date Range | 2026-03-11 ~ 2026-03-17 | 기존 원본 화면 글자 |
| - | Case 1-1 Language | Deutsch | 기존 원본 케이스 그대로 |

## 화면 표기 글자

| 화면 표기 글자 (영어) | 출처 | Language ID |
| --- | --- | --- |
| System Setting | 화면 제목 | |
| General | 화면 General 영역 제목 | |
| Language | 화면 1 · 케이스 Case 1-1 | |
| Deutsch | 디스크립션 1 · 케이스 Case 1-1 | |
| English | 화면 1 · 디스크립션 1 | |
| Español | 디스크립션 1 | |
| Français | 디스크립션 1 | |
| Italiano | 디스크립션 1 | |
| Português | 디스크립션 1 | |
| 한국어 | 디스크립션 1 | |
| Session Timeout | 화면 2 | |
| On | 화면 2 | |
| Off | 화면 2 | |
| {n} min | 화면 2-1 (n = 60) | |
| *Automatically logs out after a period of inactivity. | 화면 2 안내 문구 · 디스크립션 2 | LID-STN-174 |
| Export / Import Location | 화면 3 | |
| Path: | 화면 3-1 | |
| Enter or select a folder path | 디스크립션 3-1 (Placeholder) | |
| *Please configure a network location for importing and exporting files. Saving to local drives (such as C: or D:) is not recommended. | 화면 3 안내 문구 | |
| Save | 화면 7 · 케이스 Case 1-1 · 1-2 | |
| Log Management | 화면 6 | |
| Log Date Range | 화면 6-1 | |
| Export | 화면 6-2 | |
| *Export system activity and error logs for the selected period, including device status, test and Event history, inventory usage, detailed error information, and login/logout activity. | 화면 6 안내 문구 | |
| Settings have been saved. | 케이스 Case 1-1 (Toast_003) | |
| Restart to apply the language? | 케이스 Case 1-1 (Confirm_032) | |
| The new language will be applied after L-IOS restarts. You can restart now or later. | 케이스 Case 1-1 (Confirm_032) | |
| Later | 케이스 Case 1-1 (Confirm_032) | |
| Restart Now | 케이스 Case 1-1 (Confirm_032) | |
| Settings cannot be saved now. | 케이스 Case 1-2 (Alert_049) | |
| Settings can be saved only when CURECA Status is Ready or Not Initialized. | 케이스 Case 1-2 (Alert_049) | |
| OK | 케이스 Case 1-2 (Alert_049) | |
