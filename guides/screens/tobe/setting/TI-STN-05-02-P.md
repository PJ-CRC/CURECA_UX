---
cid: TI-STN-05-02-P
pair_cid:
tl_relation: 단독   # 동일 | 권한 차이 | 기능 추가 | 단독
title: Account Created
path: Setting > Account Setting > Account Created
type: Popup         # Page | Popup | Tab
version: 2.1.03
date: 2026.08.21
author: 정다예
client_mode: []
user_type: [Service, Admin]
policies: [POL-ACC-002, POL-SYS-003]
basis: 2026-12-08 15:08 · history 023bd143f (UX 확정)
basis_versions:
  rules: CURECA 작업규칙 @2026-12-08 10:01
  policy: 정책서 @2026-12-08 10:37
  glossary: 기준데이터 @2026-12-08 13:07
  screens: 화면 정의서 @2026-12-08 15:05
  common_ux: Common UX (common-ux/comm-index.md) @2026-12-07 16:09
source: tobe
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5449-66
---
# TI-STN-05-02-P Account Created

- T/L 차이: T-IOS 단독 (짝 화면 없음)
- 호출하는 화면: 없음 (닫힌 뒤 [TI-STN-05])
- 호출되는 곳: [TI-STN-05-01-P] 8 [Create]
- 반영 대기 항목: `pending/open.md`에서 이 CID로 찾음 (TI-STN-05-02-P-R01 · R02 이번 작업에서 반영 중, R03 대기)
- 화면 변경 이력: `screen-history.md`의 이 CID 줄
- asis의 임시 비밀번호 안내 메일 프레임(`3543:579680`, Ver 1.1)은 옮기지 않음 (반영 대기 TI-STN-05-02-P-R01, 요청자 답 Q9)

## 디스크립션

**0  계정 생성 완료 Popup**
- SMTP 설정 및 이메일 입력 여부에 따라 Popup 케이스 분기 노출
- User Type : Service, Admin
- 정책 참고 : POL-ACC-002, POL-SYS-003

**1  계정 생성 완료 Popup**
- 노출 조건 (AND)
  - SMTP 설정 및 연동 완료 상태
  - Email 입력 및 검증 완료 상태
- 예외 분기 (다른 Popup 노출)
  - SMTP 미연동 또는 Email 미입력 시
  - SMTP 서버 오류로 인한 메일 전송 실패 시
- 타이틀 및 상세 문구
  - 타이틀 : Account Created Successfully
  - 내용 : The user account has been successfully created, and the temporary password has been sent to the registered email address.
- 정책 참고 : POL-ACC-002
- 케이스 참고 : TI-STN-05-02-P/Case

**2  <span style="color:red">[OK]</span> 버튼**
- 클릭 시, 해당 Popup 닫힘, 기존 진입 화면 유지

**3  [X] 버튼**
- 클릭 시, Popup이 닫힌 후 기존 화면 노출

## 케이스

### Case 1. 이메일 유효성 및 입력 여부에 따른 완료 Popup Case

- 디스크립션 번호 :
- 근거 (기존 원본 / 디스크립션 조건 / 요청자 / 기준 화면) : 기존 원본
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -

#### 1-1. 계정 생성 및 임시 비밀번호 메일 전송이 성공한 경우

- 이메일 정보가 일치하여 계정 생성과 임시 비밀번호 전송에 성공한 경우 노출 Popup
- SMTP 설정 완료 및 이메일 입력이 전제되어야 함

#### 1-2. 이메일이 입력되지 않아 메일 발송이 불가한 경우

- 이메일이 입력되지 않거나 SMTP가 미설정된 경우 노출 Popup
- 계정 생성 성공 및 비밀번호 공유 필요 문구 노출
- 1. 계정 생성 완료 안내 문구 Popup
  - 타이틀 및 상세 문구
    - 타이틀 : Account Created
    - 내용 : The new account has been successfully created. Please copy the generated password and deliver it to the user manually.
- 2. 임시 비밀번호 노출 필드
  - 사용자가 직접 입력 또는 자동 생성하여 편집한 비밀번호 노출
  - <span style="color:red">라벨 : Password</span>
- 2-1. Copy Icon
  - 동작
    - 버튼 클릭 시, <span style="color:red">(2)</span> 영역에 노출된 임시 비밀번호 문자열 전체를 사용자의 클립보드에 즉시 복사
    - <span style="color:red">클릭 시 아이콘 위에 Tooltip 노출 : Copied!</span>
- 2-2. Password 전달 안내 문구
  - 내용 : Once this window is closed, the temporary password cannot be displayed again.
- 3. [OK] 버튼
  - 선택 시 Popup 닫힌 후, TI-STN-05 화면 노출
  - 생성된 계정은 Modified Date/Time가 가장 최신으로
  - 리스트 내 최상단에 노출
- 4. [X] 버튼
  - 클릭 시, Popup이 닫힌 후 기존 화면 노출

#### 1-3. SMTP 서버 등의 이슈로 메일 전송에 실패한 경우

- 이메일 전송 후 서버 다운 등 실시간 검증이 가능한 이슈로 메일 전송에 실패한 경우 노출 Popup
- 이메일 주소 오기입 등으로 인한 메일 반송 등, 실시간 검증이 불가능한 예외 케이스는 시스템 내 별도의 피드백을 제공하지 않음
- SMTP 설정 완료 및 이메일 입력이 전제되어야 함
- <span style="color:red">1. 계정 생성 완료 안내 문구 Popup</span>
  - <span style="color:red">타이틀 및 상세 문구</span>
    - <span style="color:red">타이틀 : Account Created</span>
    - <span style="color:red">내용 : The new account has been successfully created.</span>
  - <span style="color:red">안내 상자 (Notice)</span>
    - <span style="color:red">제목 : Email Delivery Failed</span>
    - <span style="color:red">내용 : The user account has been successfully created, but the temporary password email could not be sent. Please copy the password below and deliver it to the user manually.</span>
- <span style="color:red">2. 임시 비밀번호 노출 필드 · 2-1. Copy Icon · 2-2. Password 전달 안내 문구 · 3. [OK] 버튼 · 4. [X] 버튼 : 1-2와 같음</span>

## Alert · Confirm · Toast

없음

## 화면 예시 글자

| 디스크립션 번호 | 요소 | 예시 값 | 기준 |
| --- | --- | --- | --- |
| - | 바닥 화면 | TI-STN-05 (Dim) | 기존 원본 (`Account Setting_asis` TI-STN-05-02-P `3543:580928`) |
| 1 | 타이틀 · 내용 | Account Created Successfully / The user account has been successfully created, and the temporary password has been sent to the registered email address. | 기존 원본 (`3543:580928`) |
| 2 | 버튼 | OK | 기존 원본 (`3543:580928`) |
| Case 1-1 | Popup | Account Created Successfully / The user account has been successfully created, and the temporary password has been sent to the registered email address. / OK | 기존 원본 케이스 (`3543:580489` Case 1) |
| Case 1-2 | Popup | Account Created / The new account has been successfully created. Please copy the generated password and deliver it to the user manually. / Password / alks7j5d3lf / Copied! / Once this window is closed, the temporary password cannot be displayed again. / OK | 기존 원본 케이스 (`3543:580489` Case 1) |
| Case 1-3 | Popup | Account Created / The new account has been successfully created. / Email Delivery Failed / The user account has been successfully created, but the temporary password email could not be sent. Please copy the password below and deliver it to the user manually. / Password / alks7j5d3lf / Once this window is closed, the temporary password cannot be displayed again. / OK | 기존 원본 케이스 (`3543:580489` Case 1) |

## 화면 표기 글자

| 화면 표기 글자 (영어) | 출처 | Language ID |
| --- | --- | --- |
| Account Created Successfully | 화면 1 · 케이스 Case 1-1 | LID-STN-284 |
| The user account has been successfully created, and the temporary password has been sent to the registered email address. | 화면 1 · 케이스 Case 1-1 | LID-STN-285 |
| OK | 화면 2 · 케이스 Case 1-1 · 케이스 Case 1-2 · 케이스 Case 1-3 | LID-RUN-011 |
| Account Created | 케이스 Case 1-2 · 케이스 Case 1-3 | LID-STN-286 |
| The new account has been successfully created. Please copy the generated password and deliver it to the user manually. | 케이스 Case 1-2 | LID-STN-287 |
| Once this window is closed, the temporary password cannot be displayed again. | 케이스 Case 1-2 · 케이스 Case 1-3 | LID-STN-290 |
| Password | 케이스 Case 1-2 · 케이스 Case 1-3 | LID-LOG-005 |
| Copied! | 케이스 Case 1-2 | LID-STN-103 |
| The new account has been successfully created. | 케이스 Case 1-3 | LID-STN-499 |
| Email Delivery Failed | 케이스 Case 1-3 | LID-STN-288 |
| The user account has been successfully created, but the temporary password email could not be sent. Please copy the password below and deliver it to the user manually. | 케이스 Case 1-3 | LID-STN-289 |
