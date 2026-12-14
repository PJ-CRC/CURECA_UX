---
cid: TI-STN-05-03-P
pair_cid:
tl_relation: 단독   # 동일 | 권한 차이 | 기능 추가 | 단독
title: User Details
path: Setting > Account Setting > User Details
type: Popup         # Page | Popup | Tab
version: 2.1.03
date: 2026.08.21
author: 정다예
client_mode: []
user_type: [Service, Admin]
policies: [POL-ACC-001, POL-ACC-002, POL-ACC-003, POL-ACC-006, POL-SYS-003]
basis: 2026-12-08 15:08 · history 023bd143f (UX 확정)
basis_versions:
  rules: CURECA 작업규칙 @2026-12-08 10:01
  policy: 정책서 @2026-12-08 10:37
  glossary: 기준데이터 @2026-12-08 13:07
  screens: 화면 정의서 @2026-12-08 15:05
  common_ux: Common UX (common-ux/comm-index.md) @2026-12-07 16:09
source: tobe
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5449-67
---
# TI-STN-05-03-P User Details

- T/L 차이: T-IOS 단독 (T-IOS와 L-IOS의 통합 사용자 계정 상세, 짝 화면 없음)
- 기획 프레임이 2개입니다: 보기(읽기 모드, 디스크립션 0 ~ 4)와 편집(디스크립션 0 ~ 7). asis(`3543:579535` · `3543:579605`)와 같게 두 프레임을 차례로 둡니다.
- 호출하는 화면: Confirm_007 (편집 6 [Cancel]), Confirm_010 (편집 7 [Save] 일반 정보 변경), 비밀번호 변경 완료 Popup (편집 7 [Save] → TI-STN-05-03-P/Case > Case 2)
- 호출되는 곳: [TI-STN-05] 2 목록 행 클릭
- 반영 대기 항목: `pending/open.md`에서 이 CID로 찾음 (TI-STN-05-03-P-R01 ~ R04, 이번 작업에서 반영 중)
- 화면 변경 이력: `screen-history.md`의 이 CID 줄

## 디스크립션

보기 프레임

**0  User Details Popup**
- 정의
  - T-IOS와 L-IOS의 통합 사용자 계정 상세 화면
- 노출 조건
  - Account Setting 내 List에서 하나의 User List 선택 시 노출
  - <span style="color:red">Admin은 다른 Admin 계정과 User 계정을 열어 수정 가능</span>
    - <span style="color:red">Service 계정은 Admin으로 로그인 시 목록에 노출되지 않음 : TI-STN-05 (2)</span>
- User Type : Service, Admin
- 정책 참고 : POL-ACC-001

**1  User Details Popup**
- 타이틀
  - User Details
- 동작
  - Default: 모든 항목 비활성화 (읽기 모드)
  - [Edit]버튼 선택 시 ID를 제외한 모든 항목 활성화 (편집 가능)
- 노출 항목
  - User Type
    - User 생성 시 설정한 User Type 정보
    - <span style="color:red">Service 계정은 Service로 노출</span>
  - User ID
    - User 생성 시 ID 필드에 입력한 정보
  - Password
    - Placeholder : Passwords are encrypted for security
  - Name
    - User 생성 시 Name 필드에 입력한 정보
  - Email
    - User 생성 시 Email 필드에 입력한 정보
- 케이스 참고 : TI-STN-05-03-P/Case > Case 3

**2  [Edit] 버튼**
- 클릭 시, ID를 제외한 모든 항목 활성화
- 화면 참고 : TI-STN-05-03-P

**3  [X] 버튼**
- 클릭 시, Popup 닫힘 및 TI-STN-05 페이지 노출

**<span style="color:red">4  [Cancel] 버튼</span>**
- <span style="color:red">클릭 시, Popup 닫힘 및 TI-STN-05 페이지 노출</span>

편집 프레임

**0  User Details Popup**
- 정의
  - T-IOS와 L-IOS의 통합 사용자 계정 상세 화면
- 노출 조건
  - Account Setting 내 List에서 하나의 User List 선택 시 노출
- User Type : Service, Admin
- 정책 참고 : POL-ACC-001

**1  User Type(Radio Button)**
- 동작
  - Default : 사용자가 최종으로 설정한 User Type 활성화
  - User 또는 Admin 중 1개 User Type만 단일 선택 가능
  - <span style="color:red">Service 계정은 User Type 라디오 비활성화 (Service 계정의 User Type은 바꿀 수 없음)</span>
- 정책 참고 : POL-ACC-002
- 케이스 참고 : TI-STN-05-03-P/Case > Case 3

**2  ID (Read-only)**
- 최초 계정 생성 시 DB에 저장된 사용자 ID 정보를 그대로 노출
- 최초 생성 이후 변경이 불가하므로 비활성화 상태로 고정
- 정책 참고 : POL-ACC-002

**3  Password : [Password Reset] 버튼**
- 선택 시 비밀번호 입력 필드 활성화, 자동 생성 및 복사 버튼 노출
- <span style="color:red">비밀번호를 다시 정해 저장하면</span>
  - <span style="color:red">해당 사용자가 다음 로그인 시 Reset Initial Password Popup에서 비밀번호 변경</span>
  - <span style="color:red">SMTP 연동 및 해당 사용자의 Email이 있으면 새 비밀번호를 메일로 전송</span>
- 정책 참고 : POL-ACC-003
- 케이스 참고 : TI-STN-05-03-P/Case > Case 1

**4  Name(Text Input)**
- 공통 UX 참고 : COMM-5-t
- Default : 사용자가 최종으로 입력한 정보 그대로 노출
- 동작
  - 선택시, 입력 필드 활성화
- 입력 조건
  - 필수 값 아님 (Null 허용, 글자 수 및 포맷 제한 없음)

**5  Email(Text Input)**
- 공통 UX 참고 : COMM-5-t
- Default : 사용자가 최종으로 입력한 정보 그대로 노출
- 동작
  - 선택시, 입력 필드 활성화
  - 수정 시 유효성 재검증 필요
  - 유효성 검증 실패 시 안내 문구 노출
- 입력 조건
  - 이메일 표준 포맷 준수 (abc@domain.com 형식)
- 케이스 참고 : TI-STN-05-03-P/Case > Case 1

**5-1  비밀번호 자동 전송 안내 문구**
- Default : 화면 진입 시 인풋 박스 하단에 기본 노출
- 미노출(숨김)조건
  - 사용자가 이메일을 입력한 후 유효성 검증에 실패하여
    - 에러 메시지가 출력되는 시점에는 본 안내 문구를 화면에서
    - 일시적으로 숨김 처리
- 내용
  - SMTP 설정 여부에 따라 다른 문구 노출
    - <span style="color:red">SMTP 미설정 시 : SMTP setup required to auto-send temporary passwords to this email.</span>
- 케이스 참고 : TI-STN-05-01-P/Case > Case 5, TI-STN-05-01-P/Case > Case 2

**6  [Cancel] 버튼**
- 클릭 시 Confirm 노출 : Confirm_007
- Leave 선택 시 TI-STN-05 페이지 노출

**7  [Save] 버튼**
- Default : 비활성화
- 활성화 조건
  - 변경 사항이 있을 경우 and 입력된 항목의 검증이 완료되었을 경우
- 선택 시, 변경 항목에 따라 Popup 케이스 분기 노출
  - <span style="color:red">일반 정보 변경 시 (User Type, Name, Email 중 1개 이상 변경된 경우) Confirm 노출 : Confirm_010</span>
  - <span style="color:red">임시 비밀번호 변경 시 (Temporary Password 항목이 변경된 경우) 저장 후 비밀번호 변경 완료 Popup 노출</span>
- <span style="color:red">저장 완료 시 TI-STN-05 (2-1) Modified Date/Time을 저장 시각으로 갱신</span>
- 케이스 참고 : TI-STN-05-03-P/Case > Case 2

## 케이스

### Case 1. User Details 정보 변경 Case (ID 제외)

- 디스크립션 번호 :
- 근거 (기존 원본 / 디스크립션 조건 / 요청자 / 기준 화면) : 기존 원본
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -

#### 1-1. User List 선택 시

#### 1-2. [Edit] 버튼 선택 시

#### 1-3. [Password Reset] 버튼 선택 시

- 1. Temporary Password(Text Input)
  - 공통 UX 참고 : COMM-5-t
  - 동작
    - 이전 Popup에서 [Password Reset] 선택 시 바로 입력 필드 활성화
    - <span style="color:red">입력값은 마스킹(●) 처리, 보기 버튼 상시 노출</span>
      - <span style="color:red">보기 버튼 선택 시 입력값 노출, 다시 선택 시 마스킹</span>
  - 입력 조건
    - <span style="color:red">글자 수 : 8 ~ 64자</span>
    - 영문, 숫자, 특수 문자(! @ # $ % ^ & * ( ) _ - + = [ ] { } ; ' : " , . < > ? /)포함 <span style="color:red">8 ~ 64자</span>
    - 대소문자 구분
  - 정책 참고 : POL-ACC-006
  - 케이스 참고 : TI-STN-05-01-P/Case > <span style="color:red">Case 4</span>
- 1-1. Password 생성 조건 안내 Tooltip
  - 공통 UX 참고 : COMM-5-v
  - 케이스 참고 : TI-STN-05-01-P/Case > <span style="color:red">Case 6</span>
- 1-2. [Generate] 버튼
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
- 1-3. <span style="color:red">Copy Icon</span>
  - 정의
    - 사용자가 직접 입력했거나 [Generate] 버튼을 통해 자동 생성된 Password 필드의 비밀번호를 클립보드에 복사하는 편의 기능
  - 동작
    - <span style="color:red">Copy Icon</span> 클릭 시, 해당 시점에 Password 입력 필드에
      - 입력되어 있는 텍스트 문자열 전체를 사용자 PC/장치의
      - 클립보드로 즉시 복사
- 1-4. Password 자동 생성 안내 문구
  - Default : 화면 진입 시 인풋 박스 하단에 기본 노출
  - 미노출(숨김)조건
    - 사용자가 비밀번호를 입력한 후 유효성 검증에 실패하여
      - 에러 메시지가 출력되는 시점에는 본 안내 문구를 화면에서
      - 일시적으로 숨김 처리
  - 내용
    - Enter a password manually or click the generate button.
  - 케이스 참고 : TI-STN-05-01-P/Case > <span style="color:red">Case 4</span>

#### 1-4. [Save] 버튼 선택 시 : 비밀번호 유효성 검증 실패

- 비밀번호 직접 입력 시 유효성 체크 필요
- 비밀번호 변경 및 저장 완료 후 사용자가 최초 시스템에 접근 시 비밀번호 세팅 필요

#### 1-5. [Save] 버튼 선택 시 : Email 유효성 검증 실패

- Email 1자리 이상 입력 시 유효성 검증 필요
- 이메일 표준 포맷 준수 (abc@domain.com 형식) 여부 검증

### Case 2. [save] 버튼 선택 후 노출 Popup Case

- 디스크립션 번호 :
- 근거 (기존 원본 / 디스크립션 조건 / 요청자 / 기준 화면) : 기존 원본
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -

#### 1-1. 비밀번호 수정 및 임시 비밀번호 메일 전송이 성공한 경우

- 이메일 정보가 존재하고 비밀번호 변경 및 임시 비밀번호 전송에 성공한 경우 노출 Popup
- SMTP 연동 완료 및 이메일 입력이 전제되어야 함

#### 1-2. 이메일이 입력되지 않아 메일 발송이 불가한 경우

- 이메일이 입력되지 않거나 SMTP가 미설정된 상태에서 비밀번호를 변경한 경우 노출 Popup
- 비밀번호 변경 성공 및 생성된 비밀번호 수동 전달(공유) 안내 문구 노출
- 1. Password 변경 완료 안내 문구 Popup
  - 타이틀 및 상세 문구
    - 타이틀 : <span style="color:red">Password Updated</span>
    - 내용 : <span style="color:red">The password has been successfully updated. Please copy the generated password and deliver it to the user manually.</span>
- 2. 임시 비밀번호 노출 필드
  - 사용자가 직접 입력 또는 자동 생성하여 편집한 비밀번호 노출
  - <span style="color:red">라벨 : Password</span>
- 2-1. Copy Icon
  - 동작
    - 버튼 클릭 시, <span style="color:red">(2)</span> 영역에 노출된 임시 비밀번호 문자열 전체를 사용자의 클립보드에 즉시 복사
    - <span style="color:red">클릭 시 아이콘 위에 Tooltip 노출 : Copied!</span>
- 2-2. Password 전달 안내 문구
  - 내용 : <span style="color:red">Once this window is closed, the temporary password cannot be displayed again.</span>
- 3. [OK] 버튼
  - 선택 시 Popup 닫힌 후, TI-STN-05 화면 노출
  - 편집된 계정은 Modified Date/Time가 가장 최신으로
  - 리스트 내 최상단에 노출

#### 1-3. SMTP 서버 등의 이슈로 메일 전송에 실패한 경우

- 이메일 전송 후 서버 다운 등 실시간 검증이 가능한 이슈로 메일 전송에 실패한 경우 노출 Popup
- 이메일 주소 오기입 등으로 인한 메일 반송 등, 실시간 검증이 불가능한 예외 케이스는 시스템 내 별도의 피드백을 제공하지 않음
- SMTP 설정 완료 및 이메일 입력이 전제되어야 함
- <span style="color:red">1. Password 변경 완료 안내 문구 Popup</span>
  - <span style="color:red">타이틀 및 상세 문구</span>
    - <span style="color:red">타이틀 : Password Updated</span>
    - <span style="color:red">내용 : The password has been successfully updated.</span>
  - <span style="color:red">안내 상자 (Notice)</span>
    - <span style="color:red">제목 : Email Delivery Failed</span>
    - <span style="color:red">내용 : The password has been successfully updated, but the temporary password email could not be sent. Please copy the password below and deliver it to the user manually.</span>
- <span style="color:red">2. 임시 비밀번호 노출 필드 · 2-1. Copy Icon · 2-2. Password 전달 안내 문구 · 3. [OK] 버튼 : 1-2와 같음</span>

### Case 3. Service 계정 상세

- 디스크립션 번호 : 보기 1, 편집 1
- 근거 (기존 원본 / 디스크립션 조건 / 요청자 / 기준 화면) : 요청자 (Q21, 로그인한 User Type에 따라 달라지는 곳을 케이스 화면으로 그림)
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -

#### 3-1. Service 계정 선택 시 (Service로 로그인)

- User Type에 Service로 노출

#### 3-2. <span style="color:red">Service 계정의</span> [Edit] 버튼 선택 시

- User Type 라디오 비활성화 (<span style="color:red">Service 계정의</span> User Type은 바꿀 수 없음)

## Alert · Confirm · Toast

| 디스크립션 번호 | 종류 (Alert / Confirm / Toast) | 코드 | 언제 | 버튼 동작 |
| --- | --- | --- | --- | --- |
| 편집 6 | Confirm | Confirm_007 | [Cancel] 버튼 클릭 시 | Leave 선택 시 → TI-STN-05 페이지 노출 / Close 선택 시 → 해당 Confirm 닫힘 |
| 편집 7 | Confirm | Confirm_010 | [Save] 버튼 클릭 시 일반 정보(User Type, Name, Email)가 변경된 경우 | OK 선택 시 → 데이터 저장 & Alert_017 노출 / Close 선택 시 → 해당 Alert 닫힘 |

## 화면 예시 글자

| 디스크립션 번호 | 요소 | 예시 값 | 기준 |
| --- | --- | --- | --- |
| 보기 1 | User Type 선택 값 | User (User · Admin 중) | 기존 원본 (`Account Setting_asis` TI-STN-05-03-P 보기 `3543:579535`) |
| 보기 1 | ID · Password · Name · Email | seegene1234 / Passwords are encrypted for security / John Doe / user1234@seegene.com | 기존 원본 (`3543:579535`) |
| 편집 1 ~ 5-1 | User Type · ID · Password · Name · Email · 안내 문구 | User / seegene1234 / Password Reset / John Doe / user1234@seegene.com / After creating an account, a temporary password will be automatically sent to email. | 기존 원본 (`Account Setting_asis` TI-STN-05-03-P 편집 `3543:579605`) |
| Case 1-1 | Password | Passwords are encrypted for security | 기존 원본 케이스 (`3543:580559` Case 1-1, 원본 끝 마침표 뺌 — Placeholder 공통 글자 규칙) |
| Case 3-1 | User Type | Service (User · Admin · Service 중 Service 선택, 읽기 모드) | 디스크립션 보기 (1) Service 계정은 Service로 노출 |
| Case 3-2 | User Type | Service 선택 (User · Admin · Service 모두 비활성화) | 디스크립션 편집 (1) Service 계정은 비활성화 |

## 화면 표기 글자

| 화면 표기 글자 (영어) | 출처 | Language ID |
| --- | --- | --- |
| User Details | 화면 1 · 케이스 Case 1 · 케이스 Case 3 | LID-STN-097 |
| User Type | 화면 1 · 화면 편집 1 · 케이스 Case 1 · 케이스 Case 3 | LID-STN-074 |
| User | 화면 1 · 화면 편집 1 · 케이스 Case 1 · 케이스 Case 3 | LID-STN-075 |
| Admin | 화면 1 · 화면 편집 1 · 케이스 Case 1 · 케이스 Case 3 | LID-STN-076 |
| Service | 케이스 Case 3-1 · 케이스 Case 3-2 | LID-STN-490 |
| ID | 화면 1 · 화면 편집 2 · 케이스 Case 1 · 케이스 Case 3 | LID-LOG-003 |
| Password | 화면 1 · 화면 편집 3 · 케이스 Case 1 · 케이스 Case 2 1-2 · 케이스 Case 2 1-3 · 케이스 Case 3 | LID-LOG-005 |
| Passwords are encrypted for security | 화면 1 · 디스크립션 1 · 케이스 Case 1-1 · 케이스 Case 3-1 | LID-STN-296 |
| Name | 화면 1 · 화면 편집 4 · 케이스 Case 1 · 케이스 Case 3 | LID-STN-046 |
| Email | 화면 1 · 화면 편집 5 · 케이스 Case 1 · 케이스 Case 3 | LID-CPW-006 |
| Edit | 화면 2 · 케이스 Case 1-1 · 케이스 Case 3-1 | LID-STN-017 |
| Password Reset | 화면 편집 3 · 케이스 Case 1-2 · 케이스 Case 3-2 | LID-STN-098 |
| After creating an account, a temporary password will be automatically sent to email. | 화면 편집 5-1 · 케이스 Case 1-2 · 케이스 Case 3-2 | LID-STN-282 |
| Temporary Password | 케이스 Case 1-3 · 케이스 Case 1-4 · 케이스 Case 1-5 | LID-STN-093 |
| Generate | 케이스 Case 1-3 · 케이스 Case 1-4 · 케이스 Case 1-5 | LID-STN-095 |
| Enter a password manually or click the generate button. | 케이스 Case 1-3 · 디스크립션 Case 1-3 1-4 | LID-STN-094 |
| Password Rules | 케이스 Case 1-3 (1-1) Tooltip (TI-STN-05-01-P/Case > Case 6) | LID-LOG-015 |
| 8–64 characters are allowed. | 케이스 Case 1-3 (1-1) Tooltip (TI-STN-05-01-P/Case > Case 6) | LID-LOG-016 |
| Letters (A-Z, a-z), numbers (0-9), and special characters are allowed. | 케이스 Case 1-3 (1-1) Tooltip (TI-STN-05-01-P/Case > Case 6) | LID-LOG-017 |
| Case-sensitive. | 케이스 Case 1-3 (1-1) Tooltip (TI-STN-05-01-P/Case > Case 6) | LID-LOG-018 |
| SMTP setup required to auto-send temporary passwords to this email. | 디스크립션 편집 5-1 · 케이스 Case 1-3 | LID-STN-283 |
| Only 8-64 characters with English letters, numbers, and special characters (!@#$%^&*()_-+={}[]:;"'<>,.?/) are allowed. | 케이스 Case 1-4 | LID-LOG-019 |
| Please enter a valid email address. | 케이스 Case 1-5 | LID-CPW-009 |
| Cancel | 화면 4 · 화면 편집 6 · 케이스 Case 1 · 케이스 Case 3 | LID-STN-021 |
| Save | 화면 편집 7 · 케이스 Case 1 · 케이스 Case 3-2 | LID-STN-022 |
| Password Updated Successfully | 케이스 Case 2 1-1 | LID-STN-297 |
| The password has been successfully updated, and the temporary password has been sent to the registered email address. | 케이스 Case 2 1-1 | LID-STN-298 |
| OK | 케이스 Case 2 1-1 · 케이스 Case 2 1-2 · 케이스 Case 2 1-3 | LID-RUN-011 |
| Password Updated | 케이스 Case 2 1-2 · 케이스 Case 2 1-3 | LID-STN-299 |
| The password has been successfully updated. Please copy the generated password and deliver it to the user manually. | 케이스 Case 2 1-2 | LID-STN-300 |
| Once this window is closed, the temporary password cannot be displayed again. | 케이스 Case 2 1-2 · 케이스 Case 2 1-3 | LID-STN-290 |
| Copied! | 케이스 Case 2 1-2 | LID-STN-103 |
| The password has been successfully updated. | 케이스 Case 2 1-3 | LID-STN-500 |
| Email Delivery Failed | 케이스 Case 2 1-3 | LID-STN-288 |
| The password has been successfully updated, but the temporary password email could not be sent. Please copy the password below and deliver it to the user manually. | 케이스 Case 2 1-3 | LID-STN-302 |
