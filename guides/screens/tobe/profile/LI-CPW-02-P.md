---
cid: LI-CPW-02-P
pair_cid: TI-CPW-02-P
tl_relation: 동일   # 동일 | 권한 차이 | 기능 추가 | 단독
title: Profile (Change Password)
path: LNB > Profile > Change Password
type: Popup          # Page | Popup | Tab
version: 2.1.03
date: 2026.08.21
author: 정다예
client_mode: [Main Mode, Console Mode, MS Mode]
user_type: [Service, Admin, User]
policies: [POL-ACC-009, POL-ACC-006]
basis: 2026-12-10 10:25 · history cc9b74ba1
basis_versions:
  rules: CURECA 작업규칙 @2026-12-10 10:19
  policy: CURECA 정책서 @2026-12-10 10:17
  glossary: 기준데이터 @2026-12-10 09:55
  screens: 화면 정의서 @2026-12-10 09:59
  common_ux: Common UX (common-ux/comm-index.md) @2026-12-09 14:23
source: tobe
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5326-1333
---
# LI-CPW-02-P Profile (Change Password)

- T/L 차이: TI-CPW-02-P와 화면 · 디스크립션이 같음
- 호출하는 화면: [LI-CPW-01-P] Profile (General) (1 Tab General 클릭 시)
- 호출되는 곳: [LI-CPW-01-P] (1) Tab의 Change Password 클릭 시
- 반영 대기 항목: `pending/open.md`에서 이 CID로 찾음
- 화면 변경 이력: `screen-history.md`의 이 CID 줄

## 디스크립션

**0  Profile Popup**
- 정의
  - 사용자의 기본 정보(Name, Email) 수정 및 비밀번호 변경 Popup
- 노출 조건
  - LNB 내 Profile 영역 클릭 시 노출
- User Type : Service, Admin, User
- L-IOS Client Mode : Main Mode, Console Mode, MS Mode
- 공통 UX 참고 : COMM-5-m

**1  정보 유형에 따른 그룹핑 영역(Tab)**
- 정의
  - 사용자 정보 유형에 따른 Tab 메뉴 구성
  - 활성 Tab 변경 시, 해당 Tab의 하위 데이터 세트를 동기화하여 노출
- Default
  - 최초 화면 진입 시 첫 번째 Tab을 기본 선택 상태로 노출
- Tab 노출 항목
  - General
  - Change Password
- 공통 UX 참고 : COMM-5-s

**1-1  Current Password 입력 영역**
- 정의
  - 현재 사용 중인 비밀번호를 입력하는 필드
  - Placeholder : Enter your current password
  - 입력값은 마스킹 처리, 보기 버튼 클릭 시 입력값 노출 · 다시 클릭 시 마스킹
- 동작
  - [Save] 버튼 클릭 시 유효성 검사 진행
  - 입력값 불일치 시 하단에 에러 메시지 노출
- 공통 UX 참고 : COMM-5-t, COMM-5-w
- 케이스 참고 : LI-CPW-02-P/Case > Case 2

**1-2  New Password 입력 영역**
- 정의
  - 새로 변경할 비밀번호를 입력하는 필드
  - Placeholder : Please enter a valid password
  - 입력값은 마스킹 처리, 보기 버튼 클릭 시 입력값 노출 · 다시 클릭 시 마스킹
- 입력 조건
  - 8자 이상, 64자 이하
  - 허용 문자 : 영문 대문자(A-Z), 영문 소문자(a-z), 숫자(0-9), 특수문자(! @ # $ % ^ & * ( ) _ - + = [ ] { } ; ' : " , . < > ? /)
  - 대소문자 구분
- 동작
  - [Save] 버튼 클릭 시 유효성 검사 진행
  - 비밀번호 조건 불일치 시 하단에 에러 메시지 노출
- 공통 UX 참고 : COMM-5-t, COMM-5-w
- 정책 참고 : POL-ACC-006
- 케이스 참고 : LI-CPW-02-P/Case > Case 2

**1-3  Password 생성 조건 안내 Tooltip**
- 동작
  - 안내 아이콘에 마우스를 올리면 Tooltip 노출
- Tooltip 문구
  - Password Rules
  - 8–64 characters are allowed.
  - Letters (A-Z, a-z), numbers (0-9), and special characters are allowed.
  - Case-sensitive.
- 공통 UX 참고 : COMM-5-v
- 케이스 참고 : LI-CPW-02-P/Case > Case 3

**1-4  Confirm New Password 입력 영역**
- 정의
  - 새 비밀번호를 재입력하여 확인하는 필드
  - Placeholder : Repeat the password
  - 입력값은 마스킹 처리, 보기 버튼 클릭 시 입력값 노출 · 다시 클릭 시 마스킹
- 동작
  - [Save] 버튼 클릭 시 유효성 검사 진행
  - (1-2)에 입력한 값과 일치하지 않을 경우 에러 메시지 노출
- 공통 UX 참고 : COMM-5-t, COMM-5-w
- 케이스 참고 : LI-CPW-02-P/Case > Case 2

**2  [Cancel] 버튼**
- 동작
  - 클릭 시, Confirm 노출 : Confirm_007
  - [Leave] 클릭 시 이전 페이지 노출
- 공통 UX 참고 : COMM-5-c
- 정책 참고 : POL-ACC-009

**3  [Save] 버튼**
- 활성화 조건
  - Default : 비활성화
  - Current Password, New Password, Confirm New Password 3개 필드 모두 최소 1자 이상 입력 시 활성화
- 동작
  - 클릭 시, Confirm 노출 : Confirm_010
  - Confirm_010의 [OK] 클릭 시 저장 후 Alert 노출 : Alert_017
  - 단, 유효성 검증에 실패할 경우 노출 항목별 안내 문구 노출
- 공통 UX 참고 : COMM-5-c
- 정책 참고 : POL-ACC-009
- 케이스 참고 : LI-CPW-02-P/Case > Case 1

## 케이스

### Case 1. [Save] 버튼 활성화 조건

- 디스크립션 번호 : 3
- 근거 (기존 원본 / 디스크립션 조건 / 요청자 / 기준 화면) : 기존 원본
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -

#### 1-1. 데이터 수정/변경 시 [Save] 버튼 활성화

- General Tab, `Cancel | Save` 옆 `Disabled 상태`

#### 1-2. 3개 필드 모두 최소 1자 이상 텍스트 입력 시, [Save] 버튼 활성화

- Change Password 모양(Current Password · New Password · Confirm New Password, Placeholder), `Cancel | Save` 옆 `Disabled 상태`

### Case 2. 비밀번호 유효성 검증 문구 Case

- 디스크립션 번호 : 1-1, 1-2, 1-4
- 근거 (기존 원본 / 디스크립션 조건 / 요청자 / 기준 화면) : 기존 원본
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -

#### 2-1. 기존 비밀번호 불일치 시

- Current Password 아래 `The current password you entered is incorrect.`

#### 2-2. 새 비밀번호 유효성 검사 실패 시

- New Password 아래 `Only 8-64 characters with English letters, numbers, and special characters (!@#$%^&*()_-+={}[]:;"'<>,.?/) are allowed.`

#### 2-3. 새 비밀번호 불일치 시

- Confirm New Password 아래 `Passwords do not match.`

### Case 3. 비밀번호 Tooltip

- 디스크립션 번호 : 1-3
- 근거 (기존 원본 / 디스크립션 조건 / 요청자 / 기준 화면) : 기존 원본
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -

#### 3-1. New Password 안내 아이콘

- Tooltip `Password Rules` / `8–64 characters are allowed.` / `Letters (A-Z, a-z), numbers (0-9), and special characters are allowed.` / `Case-sensitive.`

## Alert · Confirm · Toast

| 디스크립션 번호 | 종류 (Alert / Confirm / Toast) | 코드 | 언제 | 버튼 동작 |
| --- | --- | --- | --- | --- |
| 2 | Confirm | Confirm_007 | [Cancel] 클릭 시 | Leave 선택 시 → 메인 화면으로 이동 / Close 선택 시 → 해당 Alert 닫힘 |
| 3 | Confirm | Confirm_010 | [Save] 클릭 시 | OK 선택 시 → 데이터 저장 & Alert_017 노출 / Close 선택 시 → 해당 Alert 닫힘 |
| 3 | Alert | Alert_017 | Confirm_010 [OK]로 저장 완료 시 | OK 선택 시 → 해당 Alert 닫힘 |

## 화면 예시 글자

| 디스크립션 번호 | 요소 | 예시 값 | 기준 |
| --- | --- | --- | --- |
| 1-1 · 1-2 · 1-4 | 비밀번호 칸 3개 | Placeholder만 (입력값 없음) | 기존 원본 그대로 (Profile_asis LI-CPW-02-P 3543:495524) |
| Case 2-1 · 2-2 · 2-3 | 비밀번호 칸 입력값 | 기존 원본 그대로 | 기존 원본 LI-CPW-02-P/Case 3543:496485 |

## 화면 표기 글자

| 화면 표기 글자 (영어) | 출처 | Language ID |
| --- | --- | --- |
| Profile | 화면 제목 | LID-CPW-005 |
| General | 화면 1 · 케이스 Case 1-1 | LID-STN-197 |
| Change Password | 화면 1 | LID-CPW-001 |
| Current Password | 화면 1-1 · 케이스 Case 1-2 · Case 2-1 | LID-CPW-002 |
| Enter your current password | 화면 1-1 · 케이스 Case 1-2 | LID-CPW-003 |
| New Password | 화면 1-2 · 케이스 Case 1-2 · Case 2-2 | LID-LOG-013 |
| Please enter a valid password | 화면 1-2 · 케이스 Case 1-2 | LID-LOG-014 |
| Password Rules | 디스크립션 1-3 · 케이스 Case 3-1 | LID-LOG-015 |
| 8–64 characters are allowed. | 디스크립션 1-3 · 케이스 Case 3-1 | LID-LOG-016 |
| Letters (A-Z, a-z), numbers (0-9), and special characters are allowed. | 디스크립션 1-3 · 케이스 Case 3-1 | LID-LOG-017 |
| Case-sensitive. | 디스크립션 1-3 · 케이스 Case 3-1 | LID-LOG-018 |
| Confirm New Password | 화면 1-4 · 케이스 Case 1-2 · Case 2-3 | LID-LOG-020 |
| Repeat the password | 화면 1-4 · 케이스 Case 1-2 | LID-LOG-021 |
| Cancel | 화면 2 · 케이스 Case 1 | LID-STN-021 |
| Save | 화면 3 · 케이스 Case 1 | LID-STN-022 |
| The current password you entered is incorrect. | 케이스 Case 2-1 | LID-CPW-004 |
| Only 8-64 characters with English letters, numbers, and special characters (!@#$%^&*()_-+={}[]:;"'<>,.?/) are allowed. | 케이스 Case 2-2 | LID-LOG-019 |
| Passwords do not match. | 케이스 Case 2-3 | LID-LOG-022 |
