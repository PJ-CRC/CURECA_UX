---
status: 진행 중            # 진행 중 | 끝남 | 멈춤
requester: 서보경
menu: Setting · Account Setting (STN-05)
cids: [TI-STN-05, TI-STN-05-01-P, TI-STN-05-02-P, TI-STN-05-03-P]
policies: []
cid_system:
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5293-4474 (작업방 UX-AI-TEST · Account Setting_tobe(작업중) 페이지)
test: false
basis_start: 2026-12-07 16:40 · history 8984a3a37
basis:
basis_versions:
  rules:
  policy:
  glossary:
  screens:
  common_ux:
started: 2026-12-07
---
# 작업 기록: Account Setting 메뉴를 tobe 페이지로 옮겨 다시 그리기

## 단계

| 단계 | 끝낸 날 | 마침 점검 | 남긴 것 |
| --- | --- | --- | --- |
| 1. 시작 · 요건 정의 | | | 겹치는 다른 작업: 없음 |
| 2. 근거 · 분석 | | | |
| 3. 화면 설계 | | | |
| 4. 수정 · 확인 | | | |
| 5. 완료 | | | |

이어서 작업할 곳: 1단계 · 절차 5 요건 목록 확인 질문(Q1 ~ Q17) 보냄, 답 기다림. 답 받으면 "요청자 확인" 표에 답 기입 → 반영 대기 목록 고침 → 1단계 마침 점검 → 2단계 (다시 읽을 곳: `flow/1-requirements.md` 절차 5번 "답을 받은 뒤" · "대상 화면의 반영 대기 항목 틀" / 작업 기록 "요청자 확인" · "대상 화면의 반영 대기 항목")

## 요청

- 요청 글: 「Account Setting 메뉴 옮겨줘. 2단계까지만 진행할꺼야.」
- 출처: Workbench 요청 R014 (JKSB-R014, 서보경, 2026-12-07)
- 공유 파일: 이전 작업페이지 [Account Setting_asis(작업중)](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-578958) (작업방 UX-AI-TEST)
- 진행 범위: 요청 글대로 2단계(근거 · 분석)까지

## 요건 목록

### 요건 1. Account Setting 메뉴(TI-STN-05와 팝업 3개)를 Account Setting_asis에서 Account Setting_tobe로 옮겨 다시 그림
- 요청 상태: 최초
- 경로 분기 기준 (근거) · 읽는 강도: 8 옮겨 다시 그림 (케이스 3, 바꾸는 요건 없이 asis 화면을 tobe에 다시 그림) · 케이스 3 (다시 그리기)
- 지나가는 단계: 1 → 2 → 3 → 4 → 5 (요청 글: 이번 요청은 2단계까지 진행)
- UI 작업: 대상 아님 (케이스 3 기본값, 4단계 UX 확정 때 다시 정함)

| 대상 화면 | 케이스 | 작업 대상 | 근거 |
| --- | --- | --- | --- |
| Account Setting (TI-STN-05) | 3 | O | |
| Create New User (TI-STN-05-01-P) | 3 | O | IA Account Setting 메뉴 아래 화면 (`ia/ia-screens.csv`) |
| Account Created (TI-STN-05-02-P) | 3 | O | IA Account Setting 메뉴 아래 화면 (`ia/ia-screens.csv`) |
| User Details (TI-STN-05-03-P) | 3 | O | IA Account Setting 메뉴 아래 화면 (`ia/ia-screens.csv`) |

- 짝 화면: 네 화면 모두 IA에 짝 CID 없음 (T-IOS 단독, T-IOS · L-IOS 계정을 함께 관리)

작업이 지나가는 단계: 1 → 2 → 3 → 4 → 5 (요청 글대로 이번 요청은 2단계까지)

### 찾았지만 대상 아님

| 찾은 화면 (CID) | 찾은 법 (말 · 번호 · CID) | 대상이 아닌 이유 |
| --- | --- | --- |
| SMTP Setting (TI-STN-06) | 호출 관계 (asis 화면 MD에 TI-STN-05-01-P 6-1 · TI-STN-05-02-P가 나옴) | 옮겨 다시 그리는 요건이라 호출 관계 · 동작이 바뀌지 않음. SMTP 연동 여부를 안내 문구 · 완료 팝업 조건으로만 씀 |

### 영향 화면

없음 — 같은 글자 · Common UX 번호 · 호출 관계로 찾았으나 다른 메뉴에서 맞춰 고칠 화면이 없음 (2단계에서 정책으로 다시 찾음)

## 읽은 화면

| 화면 (CID) | 읽은 것 (화면 MD / 기획 프레임 / 케이스 프레임 / 호출 화면) | Figma 링크 |
| --- | --- | --- |
| Account Setting (TI-STN-05) | 화면 MD (asis, 케이스 · 참조 섹션 절 포함) | [3543:579110](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-579110) |
| Create New User (TI-STN-05-01-P) | 화면 MD (asis, 케이스 Case 1 ~ 6 포함) | [3543:579427](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-579427) |
| Account Created (TI-STN-05-02-P) | 화면 MD (asis, 케이스 Case 1 · 임시 비밀번호 안내 메일 프레임 포함) | [3543:580928](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-580928) |
| User Details (TI-STN-05-03-P) | 화면 MD (asis, 보기 · 편집 프레임, 케이스 Case 1 · 2 포함) | [3543:579535](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-579535) |
| SMTP Setting (TI-STN-06) | 호출 화면 (asis 화면 MD 머리 "호출되는 곳" 줄만) | |

- Confirm_015 · Confirm_007 · Confirm_10(원문 표기) 같은 Alert · Confirm은 2단계에서 Alert 카탈로그로 읽음
- To-Be 화면 MD 4개(`screens/tobe/setting/TI-STN-05*.md`)를 `templates/screen.md` 빈 틀로 만듦 (2026-12-07)

## 뒤 단계용 확인 항목(claude)

| # | 무엇 (절차 4번 순서 3 "뒤 단계로 넘김"의 1 ~ 5) | 관련된 곳 (CID · 디스크립션 번호) | 넘기는 곳 (2단계 / 3단계) | 이어진 번호 (Q · C · 논의 대상 ID / 근거로 풀림) |
| --- | --- | --- | --- | --- |
| 1 | 1. 기능 정의가 안 된 요소: Temporary Password 칸의 눈 아이콘(Eye_Slash, 비밀번호 보기 · 가리기) 동작이 없음 | TI-STN-05-01-P #4 · TI-STN-05-03-P/Case 1 | 3단계 질문 대기 | |
| 2 | 1. 기능 정의가 안 된 요소: 목록 머리 체크박스(전체 선택) 동작 · 검색 [Search] 동작 · 검색 결과가 없을 때 보이는 것이 디스크립션에 없음 (COMM-5-s · COMM-5-m에 있는지 3단계에서 봄) | TI-STN-05 #1 · #2 | 3단계 | |
| 3 | 1. 기능 정의가 안 된 요소: 편집 모드 Email 아래 안내 문구가 계정 생성 문구("After creating an account, …")와 같음. 수정 화면에서 보일 문구 · 조건이 없음 | TI-STN-05-03-P 편집 #5-1 | 3단계 질문 대기 | |
| 4 | 2. Alert · Confirm 보완 필요 지점: 임시 비밀번호를 보여 주는 완료 팝업(Account Created · Password Updated, 수동 전달 케이스)을 [X] · [OK]로 닫으면 다시 볼 수 없는데 닫을 때 다시 묻는 것이 없음 | TI-STN-05-02-P/Case 1-2 · 1-3 · TI-STN-05-03-P/Case 2 | 2단계 | |
| 5 | 2. Alert · Confirm 보완 필요 지점: [Password Reset] 뒤 [Save] 때 일반 정보 변경은 Confirm_10을 보이지만 비밀번호 변경은 다시 묻는 것이 없음 | TI-STN-05-03-P 편집 #7 · Case 2 | 2단계 | |
| 6 | 4. 요청과 기존 화면이 맞지 않는 곳(정책으로 풀릴 수 있음): Temporary Password 입력 조건 "최소 8자"에 최대 길이가 없는데 오류 문구 · Tooltip은 "8-64 characters" | TI-STN-05-01-P #4 · Case 4 · Case 6 | 2단계 | |
| 7 | 4. 요청과 기존 화면이 맞지 않는 곳: Confirm 이름 `Confirm_10`이 다른 Confirm(`Confirm_007` · `Confirm_015`)과 번호 자릿수가 다름 | TI-STN-05-03-P/Case 2 | 2단계 (Alert 카탈로그) | |
| 8 | 5. 대상 화면에서 찾은 고칠 점: 참고 케이스 번호가 틀림 — ID Tooltip 표출 예시 `Case 3` → `Case 6` | TI-STN-05-01-P #3-1 | 3단계 | |
| 9 | 5. 대상 화면에서 찾은 고칠 점: 참고 케이스 번호가 틀림 — 비밀번호 유효성 메시지 `TI-STN-05-01-P/Case > Case 2` → `Case 4`, Tooltip 표출 예시 `Case 3` → `Case 6`, 안내 문구 참고 `Case 2` → `Case 4` | TI-STN-05-03-P/Case 1 (번호 없음 · 1-1 · 1-4) | 3단계 | |
| 10 | 5. 대상 화면에서 찾은 고칠 점: 복사 아이콘 설명 "[3] 영역에 표출된 임시 비밀번호" → 비밀번호 표시 필드 번호 `[2]` | TI-STN-05-02-P/Case 1 #2-1 · TI-STN-05-03-P/Case 1 #3-1 | 3단계 | |
| 11 | 5. 대상 화면에서 찾은 고칠 점: Case 3-2 제목이 3-1과 같음 "ID 입력 형식이 유효하지 않을 경우" → "이미 등록된 ID인 경우"(화면은 This username is already taken.) | TI-STN-05-01-P/Case 3-2 | 3단계 | |
| 12 | 5. 대상 화면에서 찾은 고칠 점: Case 3-3 "ID 검증 완료" 예시 ID가 `see`(3자, 입력 조건 4자 미만) | TI-STN-05-01-P/Case 3-3 | 3단계 | |
| 13 | 5. 대상 화면에서 찾은 고칠 점: 보기 화면 Password 자리 글 `Passwords are encrypted for security` / Case 1-1 `Passwords are encrypted for security.` 마침표가 다름 | TI-STN-05-03-P #1 · Case 1-1 | 3단계 | |

## 대상 화면의 반영 대기 항목

| 묶음 (근거) | 화면 (CID) | 항목 ID | 변경 전 | 변경 후 | 반영 / 이번엔 안 함 / 제외 (바꾸지 않음) |
| --- | --- | --- | --- | --- | --- |
| 1 IA · 정책 기준 자료 | Account Setting (TI-STN-05) | TI-STN-05-R01 | 2 "행 클릭 시 계정 상세 팝업 : TI-STN-05-02-P" | 디스크립션에 넣음: 2 행 클릭 시 User Details 팝업 노출 : TI-STN-05-03-P (05-02-P는 Account Created) | 반영 (Q1) |
| 1 IA · 정책 기준 자료 | Account Created (TI-STN-05-02-P) | TI-STN-05-02-P-R03 | 화면 이름 "Account Setting" | Account Created | 이번엔 안 함 (Q2, 메일 프레임을 tobe에 옮기지 않음 · Q9) |
| 1 IA · 정책 기준 자료 | Create New User (TI-STN-05-01-P) | TI-STN-05-01-P-R01 | [Generate] 난수 비밀번호는 대문자·소문자·숫자만 필수, 특수문자 없음. 4 비밀번호 조건은 "각 문자 유형 최소 1자" | 디스크립션에 넣음: 4-2 [Generate] → 대문자 · 소문자 · 숫자 각 1자 이상, 특수문자는 넣지 않음(지금 조건 그대로). POL-ACC-006 참고 | 반영 (Q3) |
| 1 IA · 정책 기준 자료 | Create New User (TI-STN-05-01-P) | TI-STN-05-01-P-R02 | 3 ID 입력 조건에 최대 길이(32자)가 없음. 오류 문구에는 "4-32 characters" | 디스크립션에 넣음: 3 입력 조건 → 영문 소문자 · 숫자 · 특수문자(_ -) 4 ~ 32자 (POL-ACC-005 참고) | 반영 (Q4) |
| 2 점검 발견 (화면 글자 · 표기 · Figma) | Create New User (TI-STN-05-01-P) | TI-STN-05-01-P-R03 | 3 Placeholder "Please enter your ID", 화면 "Please enter a valid ID" | 디스크립션 3 Placeholder를 화면 글자로 맞춤: Please enter a valid ID (화면 글자 그대로) | 반영 (Q5, 화면 문구 유지) |
| 2 점검 발견 (화면 글자 · 표기 · Figma) | Create New User (TI-STN-05-01-P) | TI-STN-05-01-P-R04 | "symbols (_ , -)" | Only 4-32 characters with lowercase letters, numbers, and symbols (_, -) are allowed. | 반영 (Q6) |
| 2 점검 발견 (화면 글자 · 표기 · Figma) | Create New User (TI-STN-05-01-P) · User Details (TI-STN-05-03-P) | TI-STN-05-01-P-R06 · TI-STN-05-03-P-R04 | 비밀번호 규칙 Tooltip 제목 "Password rules", 문구 마침표 없음 | Tooltip 제목 "Password Rules", 문구마다 마침표. 언어셋 LID-LOG-015 ~ 018이 이미 이 표기 | 반영 (Q7) |
| 2 점검 발견 (화면 글자 · 표기 · Figma) | Account Created (TI-STN-05-02-P) | TI-STN-05-02-P-R02 | 버튼 설명 [확인], [X], 화면은 [OK] 하나 | 디스크립션에 넣음: 2 [OK] 버튼 · 3 [X] 버튼 (화면과 맞춤) | 반영 (Q8) |
| 2 점검 발견 (화면 글자 · 표기 · Figma) | Account Created (TI-STN-05-02-P) | TI-STN-05-02-P-R01 | 같은 CID 프레임이 2개 (Ver 1.1, Ver 2.1.03) | tobe에는 Account Created 팝업과 케이스만 그림. 임시 비밀번호 안내 메일 프레임(Ver 1.1)은 옮기지 않음(asis 페이지에만 남음) | 반영 (Q9, tobe에 옮기지 않음) |
| 3 논의 결정 · 다른 화면 파급 (PV-0002 등) | Account Setting (TI-STN-05) | TI-STN-05-R04 | 2 User 리스트 정의 "Admin이 생성한 모든 계정 (Admin, User 포함) 리스트", 2-1 User Type 표출 항목 "Admin, User" | 2 정의: Admin으로 로그인하면 Service 계정은 빼고 Admin · User 계정만, Service로 로그인하면 모든 계정(Service · Admin · User). 2-1 표출 항목 Service, Admin, User (Service는 Service로 로그인했을 때만). 화면 예시에 Service 계정 행 | 반영 (Q10) |
| 3 논의 결정 · 다른 화면 파급 (PV-0002 등) | User Details (TI-STN-05-03-P) | TI-STN-05-03-P-R01 | 편집 모드에서 Password를 다시 정했을 때의 동작이 없음 | 다음 로그인 때 Reset Initial Password Popup으로 비밀번호를 바꿈, SMTP 연동 · Email 있으면 새 비밀번호를 메일로 보냄. Admin은 다른 Admin 계정도 수정 가능 | 반영 (Q11) |
| 3 논의 결정 · 다른 화면 파급 (PV-0002 등) | User Details (TI-STN-05-03-P) | TI-STN-05-03-P-R02 | 편집 모드 저장([Save]) 설명이 없음. 목록의 Modified Date/Time은 "팝업 내 [Save]" 시점 | 디스크립션에 넣음: 편집 7 [Save] 활성 조건 · 저장 뒤 팝업 분기, 저장하면 목록(TI-STN-05)의 Modified Date/Time이 그 시각으로 바뀜 (편집 모드 프레임 내용까지 옮겨 정리) | 반영 (Q12) |
| 4 Claude가 안을 만든 항목 (`대기 (확인 필요)`) | Create New User (TI-STN-05-01-P) | TI-STN-05-01-P-R05 | 2 User Type 라디오가 User · Admin뿐 | 디스크립션에 넣음: 2 User Type 라디오 → User · Admin · Service (Service는 Service로 로그인했을 때만 보임) | 반영 (Q13 안 1) |
| 4 Claude가 안을 만든 항목 (`대기 (확인 필요)`) | User Details (TI-STN-05-03-P) | TI-STN-05-03-P-R03 | 수정할 수 있는 계정 범위가 없음. 1 User Type 표출 항목이 User · Admin뿐 | 디스크립션에 넣음: 0 노출 조건 → Admin은 다른 Admin 계정과 User 계정을 열어 수정할 수 있음(Service 계정은 Admin의 목록에 보이지 않음, TI-STN-05-R04). Service 계정 상세는 1 User Type에 Service로 보임. 편집 1 → 남은 Service 계정이 하나뿐이면 그 계정의 User Type 라디오를 비활성 | 반영 (Q14 안 1) |
| 4 Claude가 안을 만든 항목 (`대기 (확인 필요)`) | Account Setting (TI-STN-05) | TI-STN-05-R05 | 1-2 User Type 드롭다운 항목 "All, Admin, User" | 디스크립션에 넣음: 1-2 User Type 드롭다운 항목 → All, Service, Admin, User (Service는 Service로 로그인했을 때만 보임) | 반영 (Q15 안 1) |
| 4 Claude가 안을 만든 항목 (`대기 (확인 필요)`) | Account Setting (TI-STN-05) | TI-STN-05-R06 | 3 [Delete] 동작에 삭제 제한 없음 | 디스크립션에 넣음: 3 [Delete] 동작 → 선택한 계정에 자기 계정이 있거나, 지우면 Service 계정이 하나도 남지 않으면 Confirm_015를 보이지 않고 바로 Alert_055(Account cannot be deleted. / You cannot delete your own account or the last Service account.)를 보여 주며, 고른 계정을 하나도 지우지 않음 | 반영 (Q16 안 1) |

## 근거

## 설계

## 질문 대기

| 번호 (Q) | 질문 | 관련된 곳 (CID · 디스크립션 번호) | 논의 대상 | T · L 같음 | 풀린 날 · 어떻게 |
| --- | --- | --- | --- | --- | --- |

## 변경 확인

| 번호 (C) | 기존 화면 | 바꿔 그린 것 | 화면 표기 글자 (기존 → 새) | 관련된 곳 (CID · 디스크립션 번호) | 근거 | T · L 같음 | 업데이트 메모 (O / -) | 확인한 날 · 답 (맞음 / 되돌림) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |

## 검토 질의

## 언어셋

## 요청자 확인

| # | 생긴 날 | 단계 · 절차 (질문 번호 또는 `예외`) | 물은 것 | 관련된 곳 (CID · 디스크립션 번호 · Language ID) | 답을 받을 때까지 둔 모습 (예외 질문만) | 답 (날짜) |
| --- | --- | --- | --- | --- | --- | --- |
| Q1 | 2026-12-07 | 1단계 · 절차 5 (질문 6) | 목록 행을 누르면 여는 팝업 | TI-STN-05 #2 (TI-STN-05-R01) |  | 안대로 넣음 (정다예, 2026-12-08) |
| Q2 | 2026-12-07 | 1단계 · 절차 5 (질문 6) | Account Created 옛 프레임 패널의 화면 이름 | TI-STN-05-02-P (TI-STN-05-02-P-R03) |  | 이번엔 안 함 (Q9로 메일 프레임을 옮기지 않아 고칠 프레임 없음) (정다예, 2026-12-08) |
| Q3 | 2026-12-07 | 1단계 · 절차 5 (질문 6) | 비밀번호 조건과 [Generate] 조건 설명 | TI-STN-05-01-P #4 · #4-2 (TI-STN-05-01-P-R01) |  | 안대로 넣음 (정다예, 2026-12-08) |
| Q4 | 2026-12-07 | 1단계 · 절차 5 (질문 6) | ID 입력 조건의 최대 길이 | TI-STN-05-01-P #3 (TI-STN-05-01-P-R02) |  | 안대로 넣음 (정다예, 2026-12-08) |
| Q5 | 2026-12-07 | 1단계 · 절차 5 (질문 6) | ID 입력 칸 안내 글(Placeholder) | TI-STN-05-01-P #3 (TI-STN-05-01-P-R03) |  | 화면 문구 유지: Please enter a valid ID (정다예, 2026-12-08) |
| Q6 | 2026-12-07 | 1단계 · 절차 5 (질문 6) | ID 오류 문구의 기호 띄어쓰기 | TI-STN-05-01-P #3-2 · Case 3-1 (TI-STN-05-01-P-R04) |  | 안대로 넣음 (정다예, 2026-12-08) |
| Q7 | 2026-12-07 | 1단계 · 절차 5 (질문 6) | 비밀번호 규칙 Tooltip 표기 | TI-STN-05-01-P Case 6 · TI-STN-05-03-P Case 1 (TI-STN-05-01-P-R06 · TI-STN-05-03-P-R04) |  | 안대로 넣음 (정다예, 2026-12-08) |
| Q8 | 2026-12-07 | 1단계 · 절차 5 (질문 6) | 완료 팝업 버튼 설명 | TI-STN-05-02-P #2 (TI-STN-05-02-P-R02) |  | 안대로 넣음 (정다예, 2026-12-08) |
| Q9 | 2026-12-07 | 1단계 · 절차 5 (질문 6) | 임시 비밀번호 안내 메일 옛 프레임(Ver 1.1) 처리 | TI-STN-05-02-P 3543:579680 (TI-STN-05-02-P-R01) |  | tobe에 옮기지 않음 (정다예, 2026-12-08) |
| Q10 | 2026-12-07 | 1단계 · 절차 5 (질문 6) | 로그인한 User Type에 따른 계정 목록 범위 | TI-STN-05 #2 · #2-1 (TI-STN-05-R04) |  | 안대로 넣음 (정다예, 2026-12-08) |
| Q11 | 2026-12-07 | 1단계 · 절차 5 (질문 6) | 편집에서 비밀번호를 다시 정했을 때의 동작 | TI-STN-05-03-P 편집 #3 (TI-STN-05-03-P-R01) |  | 안대로 넣음 (정다예, 2026-12-08) |
| Q12 | 2026-12-07 | 1단계 · 절차 5 (질문 6) | 편집 [Save] 설명 | TI-STN-05-03-P 편집 #7 (TI-STN-05-03-P-R02) |  | 안대로 넣음 (정다예, 2026-12-08) |
| Q13 | 2026-12-07 | 1단계 · 절차 5 (질문 6) | 계정 만들기 User Type에 Service를 더할지 | TI-STN-05-01-P #2 (TI-STN-05-01-P-R05) |  | 안 1 (Service로 로그인했을 때만 보임) (정다예, 2026-12-08) |
| Q14 | 2026-12-07 | 1단계 · 절차 5 (질문 6) | 계정 상세의 수정 범위와 마지막 Service 계정 보호 | TI-STN-05-03-P #0 · 편집 #1 (TI-STN-05-03-P-R03) |  | 안 1 (하나만 남았으면 라디오 비활성) (정다예, 2026-12-08) |
| Q15 | 2026-12-07 | 1단계 · 절차 5 (질문 6) | 검색 User Type 드롭다운에 Service를 더할지 | TI-STN-05 #1-2 (TI-STN-05-R05) |  | 안 1 (Service로 로그인했을 때만) (정다예, 2026-12-08) |
| Q16 | 2026-12-07 | 1단계 · 절차 5 (질문 6) | [Delete]가 막힐 때 Alert_055를 보이는 때와 여러 개 지울 때 | TI-STN-05 #3 (TI-STN-05-R06) |  | 안 1 (Confirm 전에 Alert_055, 하나도 지우지 않음) (정다예, 2026-12-08) |
| Q17 | 2026-12-07 | 1단계 · 절차 5 (질문 7) | 요건 목록과 흐름대로 진행하고 2단계로 넘어갈지 | 요건 1 |  | 이대로 진행 (다 풀리면 2단계로) (정다예, 2026-12-08) |

## 이 작업의 논의 대상

| 논의 대상 | 상태 (논의 중 / 결정) | 내용 한 줄 | 5단계 반영 |
| --- | --- | --- | --- |

## 이 작업이 남긴 것

- 다른 화면의 반영 대기 항목:
- 고친 카탈로그 줄:
