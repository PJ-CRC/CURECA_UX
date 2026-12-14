---
cid: TI-CPW-01-P
pair_cid: LI-CPW-01-P
tl_relation: 기능 추가   # 동일 | 권한 차이 | 기능 추가 | 단독
title: Profile (General)
path: LNB > Profile > General
type: Popup          # Page | Popup | Tab
version: 2.1.17
date: 2026.11.13
author: 정다예
client_mode: []
user_type: [Service, Admin, User]
policies: [POL-ACC-009, POL-ACC-002, POL-EVT-003, POL-COM-004]
basis: 2026-12-10 10:25 · history cc9b74ba1
basis_versions:
  rules: CURECA 작업규칙 @2026-12-10 10:19
  policy: CURECA 정책서 @2026-12-10 10:17
  glossary: 기준데이터 @2026-12-10 09:55
  screens: 화면 정의서 @2026-12-10 09:59
  common_ux: Common UX (common-ux/comm-index.md) @2026-12-09 14:23
source: tobe
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5320-2
---
# TI-CPW-01-P Profile (General)

- T/L 차이: T-IOS에만 1-4 Language(Dropdown) · 1-5 Event Notifications(<span style="color:red">Toggle Switch</span>)가 있음
- 호출하는 화면: [TI-CPW-02-P] Profile (Change Password) (1 Tab Change Password 클릭 시), Event Message Popup 예시 [TI-EVT-02-P] (1-5)
- 호출되는 곳: LNB의 Profile 영역 클릭 시 (0)
- 반영 대기 항목: `pending/open.md`에서 이 CID로 찾음
- 화면 변경 이력: `screen-history.md`의 이 CID 줄

## 디스크립션

**0  Profile Popup**
- 정의
  - 사용자의 기본 정보(Name, Email) 수정, Language · Event Notifications 설정 및 비밀번호 변경 Popup
- 노출 조건
  - LNB 내 Profile 영역 클릭 시 노출
- User Type : Service, Admin, User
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

**1-1  ID (Read-only)**
- 최초 계정 생성 시 DB에 저장된 사용자 ID 정보를 그대로 노출
- <span style="color:red">사용자 아이콘 · 계정 종류(User Type) · ID를 카드 형태로 노출</span>
- <span style="color:red">계정 종류 : Service, Admin, User</span>
- 최초 생성 이후 변경이 불가하므로 비활성화 상태로 고정
- 정책 참고 : POL-ACC-009, POL-ACC-002

**1-2  Name(Text Input)**
- Default : 사용자가 최종으로 입력한 정보 그대로 노출
- 동작
  - 클릭 시, 입력 필드 활성화
- 입력 조건
  - 필수 값 아님 (Null 허용, 글자 수 및 포맷 제한 없음)
- 공통 UX 참고 : COMM-5-t
- 정책 참고 : POL-ACC-009

**1-3  Email(Text Input)**
- Default : 사용자가 최종으로 입력한 정보 그대로 노출
- 동작
  - 클릭 시, 입력 필드 활성화
  - 수정 시 유효성 재검증 필요
  - 유효성 검증 실패 시 안내 문구 노출
- 입력 조건
  - 필수 값 아님 (Null 허용)
  - 1자 이상 입력 시 유효성 검증
  - 이메일 표준 포맷 준수 (abc@domain.com 형식)
- 공통 UX 참고 : COMM-5-t, COMM-5-w
- 정책 참고 : POL-ACC-009
- 케이스 참고 : TI-CPW-01-P/Case > Case 2

**1-4  Language(Dropdown)**
- Default : English
- 드롭다운 리스트 항목
  - Deutsch, English, Español, Français, Italiano, Português, 한국어
- 정렬기준
  - 오름차순 (유니코드 정렬 결과와 같음)
- 설정 범위
  - 현재 로그인한 계정의 T-IOS에만 적용
  - 같은 계정의 L-IOS에는 적용되지 않음
- 동작
  - 변경 후 [Save] 버튼 클릭 시, 즉시 적용
- 공통 UX 참고 : COMM-5-h
- 정책 참고 : POL-COM-004

**1-5  Event Notifications(<span style="color:red">Toggle Switch</span>)**
- Default : On
- <span style="color:red">안내 문구 : Receive alerts errors and warnings.</span>
- 동작
  - <span style="color:red">토글로 On · Off 전환</span>
  - On 설정
    - Event 발생 시 Event Message Popup 노출
    - 노출 Popup 예시 : TI-EVT-02-P
  - Off 설정
    - Event Message Popup 미노출
- 공통 UX 참고 : COMM-5-q
- 정책 참고 : POL-EVT-003

**2  [Cancel] 버튼**
- 동작
  - 클릭 시, Confirm 노출 : Confirm_007
  - [Leave] 클릭 시 이전 페이지 노출
- 공통 UX 참고 : COMM-5-c
- 정책 참고 : POL-ACC-009

**3  [Save] 버튼**
- 활성화 조건
  - Default : 비활성화
  - 기존 값 대비 변경 사항 존재 시 활성화
- 동작
  - 클릭 시, Confirm 노출 : Confirm_010
  - Confirm_010의 [OK] 클릭 시 저장 후 Alert 노출 : Alert_017
  - 단, 유효성 검증에 실패할 경우 안내 문구 노출
- 공통 UX 참고 : COMM-5-c
- 정책 참고 : POL-ACC-009
- 케이스 참고 : TI-CPW-01-P/Case > Case 1

## 케이스

### Case 1. [Save] 버튼 활성화 조건

- 디스크립션 번호 : 3
- 근거 (기존 원본 / 디스크립션 조건 / 요청자 / 기준 화면) : 기존 원본
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -

#### 1-1. 데이터 수정/변경 시 [Save] 버튼 활성화

- General Tab(ID <span style="color:red">카드 (Admin · user1234)</span> · Name · Email · Language English · Event Notifications <span style="color:red">토글 On · Receive alerts errors and warnings.</span>), `Cancel | Save` 옆 `Disabled 상태`

#### 1-2. 3개 필드 모두 최소 1자 이상 텍스트 입력 시, [Save] 버튼 활성화

- Change Password 모양(Current Password · New Password · Confirm New Password, Placeholder), `Cancel | Save` 옆 `Disabled 상태`

### Case 2. 이메일 형식이 올바르지 않은 경우

- 디스크립션 번호 : 1-3
- 근거 (기존 원본 / 디스크립션 조건 / 요청자 / 기준 화면) : 기존 원본
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -

#### 2-1. 이메일 유효성 검증 실패 시 안내 문구 노출

- 이메일은 필수 입력 필드가 아니기 때문에 이메일 입력 필드 내 1자 이상 작성할 경우 유효성 검증 진행
- Email `user1234seegene.com` 아래 `Please enter a valid email address.`

## Alert · Confirm · Toast

| 디스크립션 번호 | 종류 (Alert / Confirm / Toast) | 코드 | 언제 | 버튼 동작 |
| --- | --- | --- | --- | --- |
| 2 | Confirm | Confirm_007 | [Cancel] 클릭 시 | Leave 선택 시 → 메인 화면으로 이동 / Close 선택 시 → 해당 Alert 닫힘 |
| 3 | Confirm | Confirm_010 | [Save] 클릭 시 | OK 선택 시 → 데이터 저장 & Alert_017 노출 / Close 선택 시 → 해당 Alert 닫힘 |
| 3 | Alert | Alert_017 | Confirm_010 [OK]로 저장 완료 시 | OK 선택 시 → 해당 Alert 닫힘 |

## 화면 예시 글자

| 디스크립션 번호 | 요소 | 예시 값 | 기준 |
| --- | --- | --- | --- |
| 1-1 | ID | user1234 | 반영 대기 TI-CPW-01-P-R02 (Email 예시와 같은 ID) |
| 1-1 | <span style="color:red">계정 종류</span> | <span style="color:red">Admin</span> | <span style="color:red">UI 화면 (Tobe · UI 문구 대조)</span> |
| 1-2 | Name | John Doe | 기존 원본 그대로 (Profile_asis TI-CPW-01-P 3543:496407) |
| 1-3 | Email | user1234@seegene.com | 기존 원본 그대로 |
| 1-4 | Language | English | POL-COM-004 Default |
| 1-5 | Event Notifications | <span style="color:red">토글 On</span> | POL-EVT-003 Default |
| Case 2-1 | Email | user1234seegene.com | 기존 원본 그대로 |

## 화면 표기 글자

| 화면 표기 글자 (영어) | 출처 | Language ID |
| --- | --- | --- |
| Profile | 화면 제목 | LID-CPW-005 |
| General | 화면 1 · 케이스 Case 1-1 | LID-STN-197 |
| Change Password | 화면 1 · 케이스 Case 1-2 | LID-CPW-001 |
| ID | 화면 1-1 · 케이스 Case 1-1 | LID-LOG-003 |
| <span style="color:red">Admin</span> | <span style="color:red">화면 1-1 · 케이스 Case 1-1 · Case 2-1</span> | <span style="color:red">LID-STN-076</span> |
| <span style="color:red">User</span> | <span style="color:red">디스크립션 1-1</span> | <span style="color:red">LID-STN-075</span> |
| <span style="color:red">Service</span> | <span style="color:red">디스크립션 1-1</span> | <span style="color:red">LID-STN-490</span> |
| Name | 화면 1-2 · 케이스 Case 1-1 | LID-STN-046 |
| Email | 화면 1-3 · 케이스 Case 1-1 · Case 2-1 | LID-CPW-006 |
| Language | 화면 1-4 · 케이스 Case 1-1 | LID-STN-170 |
| Deutsch | 디스크립션 1-4 | LID-STN-443 |
| English | 화면 1-4 · 디스크립션 1-4 | LID-STN-171 |
| Español | 디스크립션 1-4 | LID-STN-444 |
| Français | 디스크립션 1-4 | LID-STN-445 |
| Italiano | 디스크립션 1-4 | LID-STN-446 |
| Português | 디스크립션 1-4 | LID-STN-447 |
| 한국어 | 디스크립션 1-4 | LID-STN-448 |
| Event Notifications | 화면 1-5 · 케이스 Case 1-1 | LID-CPW-007 |
| <span style="color:red">Receive alerts errors and warnings.</span> | <span style="color:red">화면 1-5 · 케이스 Case 1-1 · Case 2-1</span> | <span style="color:red">LID-CPW-008</span> |
| Cancel | 화면 2 · 케이스 Case 1 | LID-STN-021 |
| Save | 화면 3 · 케이스 Case 1 | LID-STN-022 |
| Current Password | 케이스 Case 1-2 | LID-CPW-002 |
| New Password | 케이스 Case 1-2 | LID-LOG-013 |
| Confirm New Password | 케이스 Case 1-2 | LID-LOG-020 |
| Enter your current password | 케이스 Case 1-2 | LID-CPW-003 |
| Please enter a valid password | 케이스 Case 1-2 | LID-LOG-014 |
| Repeat the password | 케이스 Case 1-2 | LID-LOG-021 |
| Please enter a valid email address. | 케이스 Case 2-1 | LID-CPW-009 |
