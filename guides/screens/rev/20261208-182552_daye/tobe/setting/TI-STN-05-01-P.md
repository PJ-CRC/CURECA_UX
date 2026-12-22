---
cid: TI-STN-05-01-P
pair_cid:
tl_relation: 단독   # 동일 | 권한 차이 | 기능 추가 | 단독
title: Create New User
path: Setting > Account Setting > Create New User
type: Popup         # Page | Popup | Tab
version: 2.1.03
date: 2026.08.21
author: 정다예
client_mode: []
user_type: [Service, Admin]
policies: [POL-ACC-002, POL-ACC-005, POL-ACC-006, POL-SYS-003]
basis: 2026-12-08 15:08 · history 023bd143f (UX 확정)
basis_versions:
  rules: CURECA 작업규칙 @2026-12-08 10:01
  policy: 정책서 @2026-12-08 10:37
  glossary: 기준데이터 @2026-12-08 13:07
  screens: 화면 정의서 @2026-12-08 15:05
  common_ux: Common UX (common-ux/comm-index.md) @2026-12-07 16:09
source: tobe
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5449-65
---
# TI-STN-05-01-P Create New User

- T/L 차이: T-IOS 단독 (T-IOS와 L-IOS의 통합 사용자 계정 추가, 짝 화면 없음)
- 호출하는 화면: Confirm_007 (7 [Cancel]), [TI-STN-05-02-P] Account Created (8 [Create])
- 호출되는 곳: [TI-STN-05] 4 [Add User]
- 반영 대기 항목: `pending/open.md`에서 이 CID로 찾음 (TI-STN-05-01-P-R01 ~ R06, 이번 작업에서 반영 중)
- 화면 변경 이력: `screen-history.md`의 이 CID 줄

## 디스크립션

**0  Create New User Popup**
- 정의
  - T-IOS와 L-IOS의 통합 사용자 계정 추가 화면
- User Type : Service, Admin
- 정책 참고 : POL-ACC-002

**1  타이틀 및 상세 문구**
- 타이틀 : Create New User
- 내용 : Enter details to create a new user account.

**2  User Type(Radio Button)**
- 동작
  - Default: 신규 생성 시 User 기본 활성화
  - <span style="color:red">User, Admin, Service</span> 중 1개 User Type만 단일 선택 가능
  - <span style="color:red">Service는 Service로 로그인했을 때만 노출</span>
- 정책 참고 : POL-ACC-002
- 케이스 참고 : TI-STN-05-01-P/Case > Case 7

**3  ID(Text Input)**
- 공통 UX 참고 : COMM-5-t
- Placeholder : <span style="color:red">Please enter a valid ID</span>
- 동작
  - 선택시, 입력필드 활성화
  - 이미 유효성 검증 및 중복 체크를 통과하여 완료된 상태이더라도,
    - 사용자가 해당 인풋 박스를 다시 클릭하여 수정하려고 할 경우
    - 기존 입력 값을 초기화 처리
- 입력 조건
  - <span style="color:red">글자 수 : 4 ~ 32자</span>
  - 영문 소문자, 숫자, 특수문자(_ -) 포함 <span style="color:red">4 ~ 32자</span>
  - 대문자 입력 시 소문자로 자동 변환
- 정책 참고 : POL-ACC-005

**3-1  ID 생성 조건 안내 Tooltip**
- 공통 UX 참고 : COMM-5-v
- 케이스 참고 : TI-STN-05-01-P/Case > <span style="color:red">Case 6</span>

**3-2  [Check ID] 버튼**
- 정의
  - 아이디 유효성 검증 및 중복 체크 기능
- 동작
  - 유효성 검증 및 중복 체크 실패 시 안내 문구 노출
  - 노출 문구
    - ID 입력 형식이 유효하지 않을 경우
      - Only 4-32 characters with lowercase letters, numbers, and symbols <span style="color:red">(_, -)</span> are allowed.
    - 등록된(이미 존재하는) ID인 경우
      - This username is already taken.
    - 아이디 유효성 검증을 하지 않은 상태로 [Create] 버튼 선택 시
      - Please check ID availability.
    - 아이디 유효성 검증을 완료한 경우
      - This username is available.
  - <span style="color:red">아이디 유효성 검증을 완료한 경우 ID 입력란 테두리를 초록색으로 표시하고 안내 문구 노출</span>
- 정책 참고 : POL-ACC-005
- 케이스 참고 : TI-STN-05-01-P/Case > Case 1

**4  Temporary Password(Text Input)**
- 공통 UX 참고 : COMM-5-t
- Placeholder : Please enter a valid password
- 동작
  - 선택시, 입력 필드 활성화
  - 유효성 검증 실패 시 안내 문구 노출
  - <span style="color:red">입력값은 마스킹(●) 처리, 보기 버튼 상시 노출</span>
    - <span style="color:red">보기 버튼 선택 시 입력값 노출, 다시 선택 시 마스킹</span>
- 입력 조건
  - <span style="color:red">글자 수 : 8 ~ 64자</span>
  - 영문, 숫자, 특수 문자(! @ # $ % ^ & * ( ) _ - + = [ ] { } ; ' : " , . < > ? /)포함 <span style="color:red">8 ~ 64자</span>
  - 대소문자 구분
  - <span style="color:red">~~각 문자 유형을 최소 1자 이상 포함~~</span>
- 정책 참고 : POL-ACC-006
- 케이스 참고 : TI-STN-05-01-P/Case > Case 4

**4-1  Password 생성 조건 안내 Tooltip**
- 공통 UX 참고 : COMM-5-v
- 케이스 참고 : TI-STN-05-01-P/Case > Case 6

**4-2  [Generate] 버튼**
- 정의
  - 사용자가 비밀번호를 직접 입력하지 않고도, 시스템이 제공하는
    - 임시/난수 비밀번호를 자동으로 생성해 주는 기능
- 동작
  - [Generate] 버튼 클릭 시, Password 입력 필드 내에 조건에
    - 맞는 난수 비밀번호가 자동으로 생성되어 입력
  - 기존에 Password 필드에 입력되어 있던 텍스트가 있다면 새로운 난수로 덮어쓰기 처리함.
- 난수 비밀번호 생성 조건
  - 고정 글자 : 8자
  - 영문 대문자 (A-Z) : 최소 1자 이상 필수 포함
  - 영문 소문자 (a-z) : 최소 1자 이상 필수 포함
  - 숫자 (0-9) : 최소 1자 이상 필수 포함
  - <span style="color:red">특수문자는 넣지 않음</span>
- 정책 참고 : POL-ACC-006

**4-3  [Copy] 버튼**
- 정의
  - 사용자가 직접 입력했거나 [Generate] 버튼을 통해 자동 생성된 Password 필드의 비밀번호를 클립보드에 복사하는 편의 기능
- 동작
  - [Copy] 버튼 클릭 시, 해당 시점에 Password 입력 필드에
    - 입력되어 있는 텍스트 문자열 전체를 사용자 PC/장치의
    - 클립보드로 즉시 복사

**4-4  Password 자동 생성 안내 문구**
- Default : 화면 진입 시 인풋 박스 하단에 기본 노출
- 미노출(숨김)조건
  - 사용자가 비밀번호를 입력한 후 유효성 검증에 실패하여
    - 에러 메시지가 출력되는 시점에는 본 안내 문구를 화면에서
    - 일시적으로 숨김 처리
- 내용
  - Enter a password manually or click the generate button.
- 케이스 참고 : TI-STN-05-01-P/Case > Case 4

**5  Name(Text Input)**
- 공통 UX 참고 : COMM-5-t
- Placeholder : Please enter full name
- 동작
  - 선택시, 입력 필드 활성화
- 입력 조건
  - 필수 값 아님 (Null 허용, 글자 수 및 포맷 제한 없음)

**6  Email(Text Input)**
- 공통 UX 참고 : COMM-5-t
- Placeholder : Please enter a valid email address
- 동작
  - 선택시, 입력 필드 활성화
  - 1자리 이상 입력 시 유효성 검증 필요
  - 유효성 검증 실패 시 안내 문구 노출
- 입력 조건
  - 이메일 표준 포맷 준수 (abc@domain.com 형식)
- 정책 참고 : POL-ACC-002
- 케이스 참고 : TI-STN-05-01-P/Case > Case 5

**6-1  비밀번호 자동 전송 안내 문구**
- Default : 화면 진입 시 인풋 박스 하단에 기본 노출
- 미노출(숨김)조건
  - 사용자가 이메일을 입력한 후 유효성 검증에 실패하여
    - 에러 메시지가 출력되는 시점에는 본 안내 문구를 화면에서
    - 일시적으로 숨김 처리
- 내용
  - SMTP 설정 여부에 따라 다른 문구 노출
- 정책 참고 : POL-SYS-003
- 케이스 참고 : TI-STN-05-01-P/Case > Case 5, TI-STN-05-01-P/Case > Case 2

**7  [Cancel] 버튼**
- 클릭 시 Confirm 노출 : Confirm_007
- Leave 선택 시 TI-STN-05 페이지 노출

**8  [Create] 버튼**
- Default : 비활성화
- 활성화 조건
  - 아이디 유효성 및 중복 체크가 완료된 상태에서 비밀번호가
    - 1자리 이상 입력된 경우
- 클릭 시, 계정 생성 완료 Popup 노출 : TI-STN-05-02-P
- SMTP 설정 및 이메일 입력 여부에 따라 Popup 케이스 분기 노출
- 정책 참고 : POL-ACC-002

## 케이스

### Case 1. [Create] 버튼 활성화 조건

- 디스크립션 번호 :
- 근거 (기존 원본 / 디스크립션 조건 / 요청자 / 기준 화면) : 기존 원본
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -

#### 1-1. 필수 입력 필드 입력 완료 시

- ID 유효성 검증 완료 및 Password 1자 이상 입력 시 (두 조건 필수)

### Case 2. SMTP 설정 여부에 따른 안내 문구

- 디스크립션 번호 :
- 근거 (기존 원본 / 디스크립션 조건 / 요청자 / 기준 화면) : 기존 원본
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -

#### 1-1. SMTP 설정 완료 시

- 계정을 생성하면 임시 비밀번호가 자동으로 이메일로 전송된다는 안내 문구 노출

#### 1-2. SMTP 미설정 시

- 이 이메일 주소로 임시 비밀번호를 자동 전송하려면 SMTP 설정이 필요하다는 문구 노출

### Case 3. 아이디 유효성 체크 및 중복 체크

- 디스크립션 번호 :
- 근거 (기존 원본 / 디스크립션 조건 / 요청자 / 기준 화면) : 기존 원본
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -

#### 3-1. [Check ID] 버튼 선택 시 : ID 입력 형식이 유효하지 않을 경우

#### 3-2. [Check ID] 버튼 선택 시 : <span style="color:red">이미 등록된 ID인 경우</span>

#### 3-3. ID 검증 완료 시

#### 3-4. 검증이 완료된 ID 재 입력 시

### Case 4. 비밀번호 유효성 체크

- 디스크립션 번호 :
- 근거 (기존 원본 / 디스크립션 조건 / 요청자 / 기준 화면) : 기존 원본
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -

### Case 5. 이메일 형식이 올바르지 않은 경우

- 디스크립션 번호 :
- 근거 (기존 원본 / 디스크립션 조건 / 요청자 / 기준 화면) : 기존 원본
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -

- 이메일은 필수 입력 필드가 아니기 때문에 이메일 입력 필드 내 1자 이상 작성할 경우 유효성 검증 진행

### Case 6. 아이디 / 비밀번호 Tooltip

- 디스크립션 번호 :
- 근거 (기존 원본 / 디스크립션 조건 / 요청자 / 기준 화면) : 기존 원본
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -

### Case 7. Admin으로 로그인했을 경우

- 디스크립션 번호 : 2
- 근거 (기존 원본 / 디스크립션 조건 / 요청자 / 기준 화면) : 요청자 (Q21, 로그인한 User Type에 따라 달라지는 곳을 케이스 화면으로 그림)
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -

#### 7-1. Admin으로 로그인 시 User Type

- User, Admin 중 단일 선택 (Service 미노출)

## Alert · Confirm · Toast

| 디스크립션 번호 | 종류 (Alert / Confirm / Toast) | 코드 | 언제 | 버튼 동작 |
| --- | --- | --- | --- | --- |
| 7 | Confirm | Confirm_007 | [Cancel] 버튼 클릭 시 | Leave 선택 시 → TI-STN-05 페이지 노출 / Close 선택 시 → 해당 Confirm 닫힘 |

## 화면 예시 글자

| 디스크립션 번호 | 요소 | 예시 값 | 기준 |
| --- | --- | --- | --- |
| 1 | 타이틀 · 내용 | Create New User / Enter details to create a new user account. | 기존 원본 (`Account Setting_asis` TI-STN-05-01-P `3543:579427`) |
| 2 | User Type 선택 값 | User (User · Admin · Service 중) | 기존 원본 (`3543:579427` User 선택), 디스크립션 (2) Service로 로그인 시 |
| 3 | ID | Placeholder `Please enter a valid ID` | 기존 원본 (`3543:579427`) |
| 4 | Temporary Password | Placeholder `Please enter a valid password` | 기존 원본 (`3543:579427`) |
| 4-4 | 안내 문구 | Enter a password manually or click the generate button. | 기존 원본 (`3543:579427`) |
| 5 | Name | Placeholder `Please enter full name` | 기존 원본 (`3543:579427`) |
| 6 | Email | Placeholder `Please enter a valid email address` | 기존 원본 (`3543:579427`) |
| 6-1 | 안내 문구 | After creating an account, a temporary password will be automatically sent to email. | 기존 원본 (`3543:579427`) |
| Case 1-1 | 빈 화면 · 입력 화면 | 빈 화면 [Create] Disabled / ID seegene1234 + This username is available. · Password •••••••• · Name John Doe · Email user1234@seegene.com | 기존 원본 케이스 (`3543:579748` Case 1) |
| Case 2 1-1 | 안내 문구 | After creating an account, a temporary password will be automatically sent to email. | 기존 원본 케이스 (`3543:579748` Case 2) |
| Case 2 1-2 | 안내 문구 | SMTP setup required to auto-send temporary passwords to this email. | 기존 원본 케이스 (`3543:579748` Case 2) |
| Case 3-1 | ID · 안내 문구 | see / Only 4-32 characters with lowercase letters, numbers, and symbols (_, -) are allowed. | 기존 원본 케이스 (`3543:579748` Case 3), 반영 대기 TI-STN-05-01-P-R04 |
| Case 3-2 | ID · 안내 문구 | seegene_1 / This username is already taken. | 기존 원본 케이스 (`3543:579748` Case 3) |
| Case 3-3 | ID · 안내 문구 | seegene1234 / This username is available. | 기존 원본 케이스 Case 1-1의 ID (원본 3-3 `see`는 입력 조건 4자 미만, 1단계 뒤 단계용 확인 항목 12) |
| Case 3-4 | ID | (빈 칸, 커서) | 기존 원본 케이스 (`3543:579748` Case 3) |
| Case 4 | Temporary Password · 안내 문구 | •••••••• / Only 8-64 characters with English letters, numbers, and special characters (!@#$%^&*()_-+={}[]:;"'<>,.?/) are allowed. | 기존 원본 케이스 (`3543:579748` Case 4) |
| Case 5 | Email · 안내 문구 | user1234seegene.com / Please enter a valid email address. | 기존 원본 케이스 (`3543:579748` Case 5) |
| Case 6 | ID Tooltip | ID Rules / 4–32 characters are allowed. / Lowercase letters (a-z), numbers (0-9), and _, - are allowed. / Case-insensitive (Uppercase will be auto-converted). | 기존 원본 케이스 (`3543:579748` Case 6), Common UX 4장 공통 글자 규칙 |
| Case 6 | Password Tooltip | Password Rules / 8–64 characters are allowed. / Letters (A-Z, a-z), numbers (0-9), and special characters are allowed. / Case-sensitive. | 기존 원본 케이스 (`3543:579748` Case 6), 반영 대기 TI-STN-05-01-P-R06, 언어셋 LID-LOG-015 ~ 018 |
| Case 7-1 | User Type | User · Admin (User 선택) | 디스크립션 (2) Admin으로 로그인 시 |

## 화면 표기 글자

| 화면 표기 글자 (영어) | 출처 | Language ID |
| --- | --- | --- |
| Create New User | 화면 1 · 케이스 전체 | LID-STN-081 |
| Enter details to create a new user account. | 화면 1 · 케이스 전체 | LID-STN-082 |
| User Type | 화면 2 · 케이스 전체 | LID-STN-074 |
| User | 화면 2 · 케이스 Case 7-1 | LID-STN-075 |
| Admin | 화면 2 · 케이스 Case 7-1 | LID-STN-076 |
| Service | 화면 2 | LID-STN-490 |
| ID | 화면 3 · 케이스 전체 | LID-LOG-003 |
| Please enter a valid ID | 화면 3 · 디스크립션 3 | LID-STN-083 |
| Check ID | 화면 3-2 · 케이스 전체 | LID-STN-088 |
| Only 4-32 characters with lowercase letters, numbers, and symbols (_, -) are allowed. | 디스크립션 3-2 · 케이스 Case 3-1 | LID-STN-089 |
| This username is already taken. | 디스크립션 3-2 · 케이스 Case 3-2 | LID-STN-090 |
| Please check ID availability. | 디스크립션 3-2 | LID-STN-091 |
| This username is available. | 디스크립션 3-2 · 케이스 Case 1-1 · 케이스 Case 3-3 | LID-STN-092 |
| Temporary Password | 화면 4 · 케이스 전체 | LID-STN-093 |
| Please enter a valid password | 화면 4 · 디스크립션 4 | LID-LOG-014 |
| Generate | 화면 4-2 · 케이스 전체 | LID-STN-095 |
| Copy | 화면 4-3 · 케이스 전체 | LID-STN-011 |
| Enter a password manually or click the generate button. | 화면 4-4 · 디스크립션 4-4 | LID-STN-094 |
| Only 8-64 characters with English letters, numbers, and special characters (!@#$%^&*()_-+={}[]:;"'<>,.?/) are allowed. | 케이스 Case 4 | LID-LOG-019 |
| Name | 화면 5 · 케이스 전체 | LID-STN-046 |
| Please enter full name | 화면 5 · 디스크립션 5 | LID-STN-281 |
| Email | 화면 6 · 케이스 전체 | LID-CPW-006 |
| Please enter a valid email address | 화면 6 · 디스크립션 6 | LID-STN-491 |
| Please enter a valid email address. | 케이스 Case 5 | LID-CPW-009 |
| After creating an account, a temporary password will be automatically sent to email. | 화면 6-1 · 케이스 Case 2 1-1 | LID-STN-282 |
| SMTP setup required to auto-send temporary passwords to this email. | 케이스 Case 2 1-2 | LID-STN-283 |
| Cancel | 화면 7 · 케이스 전체 | LID-STN-021 |
| Create | 화면 8 · 케이스 전체 | LID-STN-096 |
| ID Rules | 케이스 Case 6 | LID-STN-084 |
| 4–32 characters are allowed. | 케이스 Case 6 | LID-STN-085 |
| Lowercase letters (a-z), numbers (0-9), and _, - are allowed. | 케이스 Case 6 | LID-STN-086 |
| Case-insensitive (Uppercase will be auto-converted). | 케이스 Case 6 | LID-STN-087 |
| Password Rules | 케이스 Case 6 | LID-LOG-015 |
| 8–64 characters are allowed. | 케이스 Case 6 | LID-LOG-016 |
| Letters (A-Z, a-z), numbers (0-9), and special characters are allowed. | 케이스 Case 6 | LID-LOG-017 |
| Case-sensitive. | 케이스 Case 6 | LID-LOG-018 |
