---
cid: TI-STN-05
pair_cid:
tl_relation: 단독   # 동일 | 권한 차이 | 기능 추가 | 단독
title: Account Setting
path: Setting > Account Setting
type: Page          # Page | Popup | Tab
version: 2.1.03
date: 2026.08.21
author: 정다예
client_mode: []
user_type: [Service, Admin]
policies: [POL-ACC-001, POL-ACC-002]
basis: 2026-12-08 15:08 · history 023bd143f (UX 확정)
basis_versions:
  rules: CURECA 작업규칙 @2026-12-08 10:01
  policy: 정책서 @2026-12-08 10:37
  glossary: 기준데이터 @2026-12-08 13:07
  screens: 화면 정의서 @2026-12-08 15:05
  common_ux: Common UX (common-ux/comm-index.md) @2026-12-07 16:09
source: tobe
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5449-64
---
# TI-STN-05 Account Setting

- T/L 차이: T-IOS 단독 (T-IOS와 L-IOS의 사용자 계정을 함께 관리, 짝 화면 없음)
- 호출하는 화면: [TI-STN-05-03-P] User Details (2 행 클릭), [TI-STN-05-01-P] Create New User (4 [Add User]), Confirm_015 · Alert_055 (3 [Delete])
- 호출되는 곳: LNB > Setting > Account Setting
- 반영 대기 항목: `pending/open.md`에서 이 CID로 찾음 (TI-STN-05-R01 · R04 · R05 · R06, 이번 작업에서 반영 중)
- 화면 변경 이력: `screen-history.md`의 이 CID 줄

## 디스크립션

**0  Account Setting 화면**
- 정의
  - T-IOS와 L-IOS의 사용자 계정을 관리하는 화면
- User Type : Service, Admin
- 정책 참고 : POL-ACC-001, POL-ACC-002

**1  검색 영역**
- 검색 조건에 따라 리스트 내 데이터를 필터링하여 조회하는 영역
- 공통 UX 참고 : COMM-5-p

**1-1  User ID, User Name, Email(Text Input)**
- 기능 : 사용자 ID, 사용자 이름, 이메일을 입력하여 데이터 조회
- 동작
  - 하위 리스트 내 User ID, User Name, Email 컬럼 대상으로 입력
  - 입력한 텍스트가 DB와 완전 일치하는 항목만 리스트에 노출
  - 영문 입력 시 대소문자를 구분하지 않음

**1-2  User Type(Dropdown)**
- 기능
  - User Type을 단일 선택하여 데이터 조회
- 공통 UX 참고 : COMM-5-h
- Default : All
- 드롭다운 리스트 항목
  - All, <span style="color:red">Service, </span>Admin, User
  - <span style="color:red">Service는 Service로 로그인했을 때만 노출</span>
- 케이스 참고 : TI-STN-05/Case > Case 1

**2  User 리스트**
- 정의 : <span style="color:red">로그인한 User Type에 따라 노출하는 계정 리스트</span>
  - <span style="color:red">Service로 로그인 시 : 모든 계정(Service, Admin, User) 노출</span>
  - <span style="color:red">Admin으로 로그인 시 : Service 계정을 제외한 Admin, User 계정만 노출</span>
- 공통 UX 참고 : COMM-5-g
- 정렬
  - Default : Modified Date/Time 기준 최신순(내림차순)
  - Default 조건 동일 시, User ID 기준 오름차순
- <span style="color:red">노출 개수 : Default 10 (10, 30, 50, 100)</span>
- <span style="color:red">표기 : 노출 개수 뒤에 of {전체 개수} Items 한 줄로 노출 (예 : 10 of 638 Items)</span>
- 동작
  - 특정 유저 행 클릭 시 <span style="color:red">User Details Popup 노출 : TI-STN-05-03-P</span>
  - <span style="color:red">데이터가 없을 경우 헤더는 유지하고 목록 영역에 안내 문구 노출 : No results found.</span>
  - <span style="color:red">목록 머리 Checkbox 선택 시 지금 페이지의 행만 모두 선택</span>
- 정책 참고 : POL-ACC-001
- 케이스 참고 : TI-STN-05/Case > Case 1, TI-STN-05/Case > Case 2

**2-1  리스트 노출 항목**
- User ID
  - User 생성 시 ID 필드에 입력한 정보
  - 생성 시 중복 여부 체크 필요
- User Type
  - User 생성 시 설정한 User Type 정보
  - 노출 항목 : <span style="color:red">Service, </span>Admin, User
- User Name
  - User 생성 시 Name 필드에 입력한 정보
  - Null 값일 경우 ‘-’로 노출
- Email
  - User 생성 시 Email 필드에 입력한 정보
  - Null 값일 경우 ‘-’로 노출
- Registration Date
  - 최초 계정 생성 일자 정보
- Last Login Date
  - 해당 계정이 L-IOS 또는 T-IOS에 마지막으로 로그인한 일자 정보
- Modified Date/Time
  - 계정을 최종으로 수정한 일시 정보
  - Popup 내 [Save] 버튼 클릭 완료 시점
- <span style="color:red">Details</span>
  - <span style="color:red">클릭 시 User Details Popup 노출 : TI-STN-05-03-P</span>

**3  [Delete] 버튼**
- 정의 : User List를 단일 또는 다중 선택하여 삭제하는 기능
- 동작
  - Default : Disabled 상태
  - 리스트 내 Checkbox에서 1개 이상의 항목이 선택되는 즉시
    - [Delete] 버튼이 Enabled 상태로 전환
  - [Delete] 버튼 클릭 시 Confirm 노출 : Confirm_015
  - <span style="color:red">선택한 계정에 자기 계정이 있을 경우</span>
    - <span style="color:red">Confirm_015를 노출하지 않고 Alert 노출 : Alert_055</span>
    - <span style="color:red">선택한 계정을 하나도 삭제하지 않음</span>
- 정책 참고 : POL-ACC-002

**4  [Add User] 버튼**
- 정의 : User의 계정을 추가하는 기능
- 동작
  - 선택 시 Popup 노출 : TI-STN-05-01-P

**5  페이지네이션**
- 공통 UX 참고 : COMM-5-l

## 케이스

### Case 1. Admin으로 로그인했을 경우

- 디스크립션 번호 : 1-2, 2
- 근거 (기존 원본 / 디스크립션 조건 / 요청자 / 기준 화면) : 요청자 (Q21, 로그인한 User Type에 따라 달라지는 곳을 케이스 화면으로 그림)
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -

#### 1-1. Admin으로 로그인 시 User 리스트

- Service 계정을 제외한 Admin, User 계정만 노출

#### 1-2. Admin으로 로그인 시 User Type 드롭다운

- 드롭다운 리스트 항목 : All, Admin, User (Service 미노출)

### Case 2. 검색 결과가 없을 경우

- 디스크립션 번호 : 2
- 근거 (기존 원본 / 디스크립션 조건 / 요청자 / 기준 화면) : 디스크립션 조건
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : 5

#### 2-1. 검색 조건에 맞는 계정이 없을 때

- 헤더는 유지하고 목록 영역에 안내 문구 노출

## Alert · Confirm · Toast

| 디스크립션 번호 | 종류 (Alert / Confirm / Toast) | 코드 | 언제 | 버튼 동작 |
| --- | --- | --- | --- | --- |
| 3 | Confirm | Confirm_015 | [Delete] 버튼 클릭 시 (선택한 계정에 자기 계정이 없을 때) | Delete 선택 시 → 해당 Confirm 닫힘 (User List에서 해당 계정 삭제) / Cancel 선택 시 → 해당 Confirm 닫힘 |
| 3 | Alert | Alert_055 | [Delete] 버튼 클릭 시 선택한 계정에 자기 계정이 있을 때 | OK 선택 시 → 해당 Alert 닫힘, 삭제하지 않음 |

## 화면 예시 글자

| 디스크립션 번호 | 요소 | 예시 값 | 기준 |
| --- | --- | --- | --- |
| - | 화면 제목 | Account Setting | 기존 원본 (`Account Setting_asis` TI-STN-05 `3543:579110`) |
| 1-1 | 검색 입력 칸 Placeholder | User ID, User Name, Email | 기존 원본 (`3543:579110`) |
| 1-2 | User Type 선택 값 | All | 기존 원본 (`3543:579110`), 디스크립션 (1-2) Default |
| 2 | Items | 노출 개수 10 · of 638 Items | 기존 원본 (`3543:579110`), 모양은 UI 화면 (Tobe · UI 문구 대조) |
| 2 | 노출 개수 | 10 | Common UX COMM-5-g Default |
| 2-1 | 1행 | User 1 / Service / James Smith / john.doe@seegene.com / 2026-03-05 / 2026-03-07 / 2026-04-24 11:10:20 | 기존 원본 1행, User Type을 Service로 (반영 대기 TI-STN-05-R04 "화면 예시에 Service 계정 행") |
| 2-1 | 2 ~ 4행 | User 2 ~ 4 / Admin / Michael Brown · Sarah Williams · David Jones / david.jones@seegene.com · - · - / 2026-03-05 / 2026-03-07 / 2026-04-24 11:10:20 | 기존 원본 2 ~ 4행 |
| 2-1 | 5 ~ 10행 | User 5 ~ 10 / User / - · - · - · Jessica Miller · - · - / emily.j@seegene.com · sarah.williams@seegene.com · jessica.m@seegene.com · daniel.davis@seegene.com · - · - / 2026-03-05 / 2026-03-07 / 2026-04-24 11:10:20 | 기존 원본 5 ~ 10행 |
| 5 | 페이지 | 1 ~ 10 | 기존 원본 (`3543:579110`) |
| Case 1-1 | 1행 | User 2 / Admin / Michael Brown / david.jones@seegene.com / 2026-03-05 / 2026-03-07 / 2026-04-24 11:10:20 (Service 행 없이 기존 원본 2행부터) | 기존 원본 2 ~ 4행, 디스크립션 (2) Admin으로 로그인 시 |
| Case 1-2 | 드롭다운 리스트 | All, Admin, User | 디스크립션 (1-2) |
| Case 2-1 | 안내 문구 | No results found. | 언어셋 LID-STN-015 (검색 결과 없음) |

## 화면 표기 글자

| 화면 표기 글자 (영어) | 출처 | Language ID |
| --- | --- | --- |
| Account Setting | 화면 제목 | LID-STN-072 |
| User ID, User Name, Email | 화면 1-1 | LID-STN-279 |
| User Type | 화면 1-2 · 화면 2-1 | LID-STN-074 |
| All | 화면 1-2 · 디스크립션 1-2 · 케이스 Case 1-2 | LID-EVT-003 |
| Service | 디스크립션 1-2 · 화면 2-1 | LID-STN-490 |
| Admin | 디스크립션 1-2 · 화면 2-1 · 케이스 Case 1-1 · 케이스 Case 1-2 | LID-STN-076 |
| User | 디스크립션 1-2 · 화면 2-1 · 케이스 Case 1-1 · 케이스 Case 1-2 | LID-STN-075 |
| Search | 화면 1 | LID-STN-016 |
| {N} of {M} Items | 화면 2 (N = 노출 개수 10 · 30 · 50 · 100, M = 638) | LID-EVT-044 |
| Delete | 화면 3 | LID-STN-019 |
| Add User | 화면 4 | LID-STN-080 |
| User ID | 화면 2-1 | LID-STN-073 |
| User Name | 화면 2-1 | LID-STN-280 |
| Email | 화면 2-1 | LID-CPW-006 |
| Registration Date | 화면 2-1 | LID-STN-078 |
| Last Login Date | 화면 2-1 | LID-STN-079 |
| Modified Date/Time | 화면 2-1 | LID-STN-010 |
| Details | 화면 2-1 | LID-STN-012 |
| No results found. | 디스크립션 2 · 케이스 Case 2-1 | LID-STN-015 |
