---
cid: TI-STN-06
pair_cid:
tl_relation: 단독   # 동일 | 권한 차이 | 기능 추가 | 단독
title: SMTP Setting
path: Setting > SMTP Setting
type: Page          # Page | Popup | Tab
version: 2.1.11
date: 2026.10.08
author: 정다예
client_mode: []
user_type: [Service, Admin]
policies: [POL-SYS-003, POL-ACC-002]
basis: 2026-12-09 17:47 · history 5980ec30f
basis_versions:
  rules: CURECA 작업규칙 @2026-12-07 13:28
  policy: CURECA 정책서 @2026-12-09 16:59
  glossary: 기준데이터 @2026-12-09 16:59
  screens: 화면 정의서 @2026-12-09 17:42
  common_ux: Common UX (common-ux/comm-index.md) @2026-12-09 14:23
source: tobe
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5341-613
---
# TI-STN-06 SMTP Setting

- T/L 차이: T-IOS 단독 (T-IOS 시스템 전용 메뉴, 짝 화면 없음)
- 호출하는 화면: 없음 ([Save] 선택 시 Confirm_010)
- 호출되는 곳: LNB > Setting > SMTP Setting. 계정 생성 · 수정 시 안내 메일 발송에 쓰임([TI-STN-05-01-P], [TI-STN-05-02-P])
- 반영 대기 항목: `pending/open.md`에서 이 CID로 찾음 (TI-STN-06-R02 이번 작업에서 반영 중, R01 · R03은 제외 2026-12-09)
- 화면 변경 이력: `screen-history.md`의 이 CID 줄

## 디스크립션

**0  SMTP Setting 화면**
- 정의
  - 계정 생성 및 정보 수정 시, 관련 안내 메일(임시 비밀번호 등)을 발송하기 위한 SMTP 서버 연동 설정 화면
  - T-IOS 시스템 전용 메뉴
- User Type : Service, Admin
- 정책 참고 : POL-SYS-003, POL-ACC-002

**1  Use SMTP Feature 사용 여부 설정 영역(Switch)**
- 동작
  - Default: Off
  - 스위치로 켜고 끔 (On = 사용, Off = 사용 안 함)
- 공통 UX 참고 : COMM-5-q
- 정책 참고 : POL-SYS-003

**2  SMTP Server 영역 — Server 주소 및 Port 번호(Text Input)**
- 노출 항목
  - 영역 타이틀 : SMTP Server
  - Server
  - Port Number
- 입력 조건 없음
- 공통 UX 참고 : COMM-5-t

**3  SMTP Authentication 설정 영역**
- 노출 항목
  - Authentication Status
    - Default: Disable
    - Enable 또는 Disable 중 단일 선택 가능
  - User ID
  - Password
- <span style="color:red">동작</span>
  - <span style="color:red">Authentication Status가 Disable일 경우 User ID, Password 비활성화</span>
- 공통 UX 참고 : COMM-5-q, COMM-5-t, COMM-5-i
- 정책 참고 : POL-SYS-003
- <span style="color:red">케이스 참고 : TI-STN-06/Case > Case 3</span>

**3-1  [Verify] 버튼**
- 정의
  - 사용자가 (3)에서 입력한 계정 정보 검증 버튼
- 동작
  - (3) Authentication Status 항목이 Enable일 경우 활성화
    - 단, 상위 개념인 (1)이 Off일 경우 하위 항목 설정과 무관하게 비활성화로 노출
  - 버튼 선택 시 계정 일치 여부에 따른 안내 메시지 노출
    - 일치 : User ID and Password verified successfully.
    - 불일치 : Invalid User ID or Password. Please check and try again.
  - <span style="color:red">아래 경우 안내 메시지 미노출</span>
    - <span style="color:red">화면 진입 시</span>
    - <span style="color:red">User ID 또는 Password 변경 시</span>
- 정책 참고 : POL-SYS-003
- 케이스 참고 : TI-STN-06/Case > Case 1, TI-STN-06/Case > Case 2<span style="color:red">, TI-STN-06/Case > Case 3</span>

**4  Security Method 설정 영역(Radio Button)**
- 동작
  - Default: None
  - 노출 항목 중 단일 선택 가능
- 노출 항목
  - None
  - STARTTLS
  - SSL/TLS
- 공통 UX 참고 : COMM-5-q
- 정책 참고 : POL-SYS-003

**5  [Save] 버튼**
- 동작
  - 최초 설정 포함하여 Use SMTP Feature가 On인 상태에서 Setting 값 중 하나라도 변경 사항 존재 시 활성화
  - SMTP 계정이 일치하지 않을 경우 비활성화
  - <span style="color:red">~~Use SMTP Feature 설정 값이 Disable인 경우 비활성화~~</span>
  - <span style="color:red">Use SMTP Feature를 On에서 Off로 변경한 경우 활성화</span>
  - 선택 시 Confirm 노출 : Confirm_010
  - <span style="color:red">Confirm_010에서 OK 선택 시 저장 후 Alert 노출 : Alert_017</span>
  - <span style="color:red">변경 사항을 저장하지 않고 다른 메뉴로 이동 시 Confirm 노출 : Confirm_016</span>
- 공통 UX 참고 : COMM-5-c
- 정책 참고 : POL-SYS-003
- 케이스 참고 : TI-STN-06/Case > Case 1, TI-STN-06/Case > Case 2

## 케이스

### Case 1. SMTP 계정이 일치하지 않을 경우

- 디스크립션 번호 : 3-1, 5
- 근거 (기존 원본 / 디스크립션 조건 / 요청자) : 기존 원본
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -

#### 1-1. [Verify] 결과 불일치

- SMTP Authentication 영역에 불일치 안내 메시지 노출
- [Save] 버튼 Disabled 상태

### Case 2. SMTP 사용 여부가 Off일 경우

- 디스크립션 번호 : 1, 3-1, 5
- 근거 (기존 원본 / 디스크립션 조건 / 요청자) : 기존 원본 (원본 프레임에 `Case 1.`로 두 번째 있던 케이스)
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -

#### 2-1. Use SMTP Feature Off

- [Verify] 버튼 Disabled 상태
- [Save] 버튼 Disabled 상태

### Case 3. SMTP 인증 사용 여부가 Disable일 경우

- 디스크립션 번호 : 3, 3-1
- 근거 (기존 원본 / 디스크립션 조건 / 요청자) : 요청자 (질문 대기 Q6의 답, 2026-12-09)
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -

#### 3-1. Authentication Status Disable

- User ID, Password 입력란 Disabled 상태
- [Verify] 버튼 Disabled 상태

## Alert · Confirm · Toast

| 디스크립션 번호 | 종류 (Alert / Confirm / Toast) | 코드 | 언제 | 버튼 동작 |
| --- | --- | --- | --- | --- |
| 5 | Confirm | Confirm_010 | [Save] 선택 시 | OK 선택 시 → 데이터 저장 & Alert_017 노출 / Close 선택 시 → 해당 Alert 닫힘 |
| 5 | Alert | Alert_017 | Confirm_010에서 OK 선택 후 저장 완료 시 | OK 선택 시 → 해당 Alert 닫힘 |
| 5 | Confirm | Confirm_016 | 변경 사항을 저장하지 않고 다른 메뉴로 이동 시 | Leave 선택 시 → 클릭한 메뉴로 이동 / Cancel 선택 시 → 해당 Alert 닫힘 |

## 화면 예시 글자

| 디스크립션 번호 | 요소 | 예시 값 | 기준 |
| --- | --- | --- | --- |
| - | 화면 제목 | SMTP Setting | 기존 원본 (`SMTP Setting_asis` TI-STN-06 `3543:595113`) |
| 1 | Use SMTP Feature 스위치 | On | 기존 원본 (`3543:595156` Selected) |
| 2 | Server | \\192.168.0.100\data\csv | 기존 원본 (`3543:595119`), 반영 대기 TI-STN-06-R01은 질문 대기 Q7 답으로 제외(지금 그대로) |
| 2 | Port Number | 464 | 기존 원본 (`3543:595122`) |
| 3 | 검증 안내 메시지 | User ID and Password verified successfully. | 기존 원본 (`3543:595132`), 디스크립션 (3-1) 일치 문구 |
| 3 | Authentication Status 선택 값 | Enable | 기존 원본 (`3543:595137` Selected) |
| 3 | User ID | seegene1234 | 기존 원본 (`3543:595142`) |
| 3 | Password | •••••••• | 기존 원본 (`3543:595147`) |
| 4 | Encryption 선택 값 | None | 기존 원본 (`3543:595165`), POL-SYS-003 규칙 3 기본값 None |
| Case 1-1 | 검증 안내 메시지 | Invalid User ID or Password. Please check and try again. | 기존 원본 케이스 (`3543:595242` Case 1), 디스크립션 (3-1) 불일치 문구 |
| Case 2-1 | Use SMTP Feature 스위치 | Off | 기존 원본 케이스 (`3543:595242` 두 번째 Case) |
| Case 3-1 | Use SMTP Feature 스위치 · Authentication Status 선택 값 | On · Disable | 요청자 (Q6의 답) |

## 화면 표기 글자

| 화면 표기 글자 (영어) | 출처 | Language ID |
| --- | --- | --- |
| SMTP Setting | 화면 제목 · 케이스 Case 1-1 · 케이스 Case 2-1 · 케이스 Case 3-1 | LID-STN-303 |
| Use SMTP Feature | 화면 1 · 케이스 Case 1-1 · 케이스 Case 2-1 · 케이스 Case 3-1 | LID-STN-304 |
| Enable | 화면 3 · 케이스 Case 1-1 · 케이스 Case 2-1 · 케이스 Case 3-1 | LID-INS-046 |
| Disable | 화면 3 · 케이스 Case 1-1 · 케이스 Case 2-1 · 케이스 Case 3-1 | LID-INS-047 |
| SMTP Server | 화면 2 영역 타이틀 · 케이스 Case 1-1 · 케이스 Case 2-1 · 케이스 Case 3-1 | LID-STN-305 |
| Server | 화면 2 · 케이스 Case 1-1 · 케이스 Case 2-1 · 케이스 Case 3-1 | LID-STN-306 |
| Port Number | 화면 2 · 케이스 Case 1-1 · 케이스 Case 2-1 · 케이스 Case 3-1 | LID-STN-307 |
| SMTP Authentication | 화면 3 · 케이스 Case 1-1 · 케이스 Case 2-1 · 케이스 Case 3-1 | LID-STN-308 |
| User ID and Password verified successfully. | 화면 3 · 디스크립션 3-1 | LID-STN-311 |
| Invalid User ID or Password. Please check and try again. | 디스크립션 3-1 · 케이스 Case 1-1 | LID-STN-312 |
| Authentication Status | 화면 3 · 케이스 Case 1-1 · 케이스 Case 2-1 · 케이스 Case 3-1 | LID-STN-309 |
| User ID | 화면 3 · 케이스 Case 1-1 · 케이스 Case 2-1 · 케이스 Case 3-1 | LID-STN-073 |
| Password | 화면 3 · 케이스 Case 1-1 · 케이스 Case 2-1 · 케이스 Case 3-1 | LID-LOG-005 |
| Verify | 화면 3-1 · 케이스 Case 1-1 · 케이스 Case 2-1 · 케이스 Case 3-1 | LID-STN-310 |
| Security Method | 화면 4 · 케이스 Case 1-1 · 케이스 Case 2-1 · 케이스 Case 3-1 | LID-STN-313 |
| Encryption | 화면 4 · 케이스 Case 1-1 · 케이스 Case 2-1 · 케이스 Case 3-1 | LID-STN-314 |
| None | 화면 4 · 케이스 Case 1-1 · 케이스 Case 2-1 · 케이스 Case 3-1 | LID-STN-268 |
| STARTTLS | 화면 4 · 케이스 Case 1-1 · 케이스 Case 2-1 · 케이스 Case 3-1 | LID-STN-315 |
| SSL/TLS | 화면 4 · 케이스 Case 1-1 · 케이스 Case 2-1 · 케이스 Case 3-1 | LID-STN-316 |
| Save | 화면 5 · 케이스 Case 1-1 · 케이스 Case 2-1 · 케이스 Case 3-1 | LID-STN-022 |
