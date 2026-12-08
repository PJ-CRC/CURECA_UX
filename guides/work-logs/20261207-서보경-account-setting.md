---
status: 진행 중            # 진행 중 | 끝남 | 멈춤
requester: 서보경
menu: Setting · Account Setting (STN-05)
cids: [TI-STN-05, TI-STN-05-01-P, TI-STN-05-02-P, TI-STN-05-03-P]
policies: [POL-ACC-002, POL-ACC-006]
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
| 1. 시작 · 요건 정의 | 2026-12-08 | 요청자 확인 (2026-12-08, 정다예 이어 받음) | 겹치는 다른 작업: 없음 |
| 2. 근거 · 분석 | 2026-12-08 | 요청자 확인 (2026-12-08) | 논의 대상 DS-0052 · 0053 · 0054 (결정) |
| 3. 화면 설계 | | | |
| 4. 수정 · 확인 | | | |
| 5. 완료 | | | |

이어서 작업할 곳: 3단계 · 화면 MD 모두 씀, TI-STN-05부터 그릴 차례 (다시 읽을 곳: `flow/3-design-case3.md` 4-1 흐름 · 4-4 · `flow/3-design.md` 4-4 · 4-5 · 4-6 / 작업 기록 "설계" 화면별 작업 · "질문 대기" · "변경 확인")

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
| 1 | 1. 기능 정의가 안 된 요소: Temporary Password 칸의 눈 아이콘(Eye_Slash, 비밀번호 보기 · 가리기) 동작이 없음 | TI-STN-05-01-P #4 · TI-STN-05-03-P/Case 1 | 3단계 질문 대기 | 근거로 풀림 (COMM-5-t Password Input) → C6 |
| 2 | 1. 기능 정의가 안 된 요소: 목록 머리 체크박스(전체 선택) 동작 · 검색 [Search] 동작 · 검색 결과가 없을 때 보이는 것이 디스크립션에 없음 (COMM-5-s · COMM-5-m에 있는지 3단계에서 봄) | TI-STN-05 #1 · #2 | 3단계 | C5 (빈 결과, COMM-5-g No Data) · 3단계로 (전체 선택 · [Search]) |
| 3 | 1. 기능 정의가 안 된 요소: 편집 모드 Email 아래 안내 문구가 계정 생성 문구("After creating an account, …")와 같음. 수정 화면에서 보일 문구 · 조건이 없음 | TI-STN-05-03-P 편집 #5-1 | 3단계 질문 대기 | 3단계로 |
| 4 | 2. Alert · Confirm 보완 필요 지점: 임시 비밀번호를 보여 주는 완료 팝업(Account Created · Password Updated, 수동 전달 케이스)을 [X] · [OK]로 닫으면 다시 볼 수 없는데 닫을 때 다시 묻는 것이 없음 | TI-STN-05-02-P/Case 1-2 · 1-3 · TI-STN-05-03-P/Case 2 | 2단계 | Q1 |
| 5 | 2. Alert · Confirm 보완 필요 지점: [Password Reset] 뒤 [Save] 때 일반 정보 변경은 Confirm_10을 보이지만 비밀번호 변경은 다시 묻는 것이 없음 | TI-STN-05-03-P 편집 #7 · Case 2 | 2단계 | Q2 |
| 6 | 4. 요청과 기존 화면이 맞지 않는 곳(정책으로 풀릴 수 있음): Temporary Password 입력 조건 "최소 8자"에 최대 길이가 없는데 오류 문구 · Tooltip은 "8-64 characters" | TI-STN-05-01-P #4 · Case 4 · Case 6 | 2단계 | 근거로 풀림 (POL-ACC-006 규칙 1) → C1 · C2 |
| 7 | 4. 요청과 기존 화면이 맞지 않는 곳: Confirm 이름 `Confirm_10`이 다른 Confirm(`Confirm_007` · `Confirm_015`)과 번호 자릿수가 다름 | TI-STN-05-03-P/Case 2 | 2단계 (Alert 카탈로그) | 근거로 풀림 (Alert 카탈로그 Confirm_010) → C3 |
| 8 | 5. 대상 화면에서 찾은 고칠 점: 참고 케이스 번호가 틀림 — ID Tooltip 표출 예시 `Case 3` → `Case 6` | TI-STN-05-01-P #3-1 | 3단계 | 3단계로 |
| 9 | 5. 대상 화면에서 찾은 고칠 점: 참고 케이스 번호가 틀림 — 비밀번호 유효성 메시지 `TI-STN-05-01-P/Case > Case 2` → `Case 4`, Tooltip 표출 예시 `Case 3` → `Case 6`, 안내 문구 참고 `Case 2` → `Case 4` | TI-STN-05-03-P/Case 1 (번호 없음 · 1-1 · 1-4) | 3단계 | 3단계로 |
| 10 | 5. 대상 화면에서 찾은 고칠 점: 복사 아이콘 설명 "[3] 영역에 표출된 임시 비밀번호" → 비밀번호 표시 필드 번호 `[2]` | TI-STN-05-02-P/Case 1 #2-1 · TI-STN-05-03-P/Case 1 #3-1 | 3단계 | 3단계로 |
| 11 | 5. 대상 화면에서 찾은 고칠 점: Case 3-2 제목이 3-1과 같음 "ID 입력 형식이 유효하지 않을 경우" → "이미 등록된 ID인 경우"(화면은 This username is already taken.) | TI-STN-05-01-P/Case 3-2 | 3단계 | 3단계로 |
| 12 | 5. 대상 화면에서 찾은 고칠 점: Case 3-3 "ID 검증 완료" 예시 ID가 `see`(3자, 입력 조건 4자 미만) | TI-STN-05-01-P/Case 3-3 | 3단계 | 3단계로 |
| 13 | 5. 대상 화면에서 찾은 고칠 점: 보기 화면 Password 자리 글 `Passwords are encrypted for security` / Case 1-1 `Passwords are encrypted for security.` 마침표가 다름 | TI-STN-05-03-P #1 · Case 1-1 | 3단계 | 3단계로 |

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

**읽은 자료 목록**

| 요건 | 종류 | 자료 (ID · 파일) | 연결 근거 (왜 이 요건과 관련 있나) | 설계에 씀 (O / -) | 쓰는 화면 · 요소 | 설계에 쓸 규칙 (번호 · 문장, `-`면 쓰지 않는 이유) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 정책 | POL-ACC-001 User Type과 권한 | 정책 `cids`에 TI-STN-05 · 05-01-P · 05-03-P | O | Account Setting (TI-STN-05) 2 목록 · 2-1 User Type · 1-2 드롭다운, User Details (TI-STN-05-03-P) 0 노출 조건 · 편집 1 | 규칙 6: "Account Setting(TI-STN-05) 목록: User Type이 Admin인 사용자에게는 Service 계정을 빼고 보여 줌. User Type이 Service인 사용자에게는 모든 계정(Service · Admin · User)을 보여 줌." 규칙 7: "Admin은 다른 Admin 계정을 수정할 수 있음 (User Details, TI-STN-05-03-P)." |
| 1 | 정책 | POL-ACC-002 계정 생성 | 정책 `cids`에 네 화면 | O | Create New User (TI-STN-05-01-P) 2 · 3 · 3-2 · 5 · 6 · 8, Account Created (TI-STN-05-02-P) 0 · 1, TI-STN-05 3 [Delete], TI-STN-05-03-P 편집 1 · 2 | 규칙 2 · 3: 정책 수정 범위 1로 물음. 규칙 4: "ID는 [Check ID]로 형식과 중복을 확인해야 계정을 만들 수 있음. 확인한 뒤 ID 칸을 다시 고치면 확인 결과가 초기화됨." 규칙 6: "계정을 만들 때 Name과 Email은 필수가 아님. Email을 입력하면 이메일 형식을 검증함." 규칙 7: "SMTP가 연동되어 있고 Email을 입력했으면 임시 비밀번호를 그 이메일로 보냄. SMTP가 연동되지 않았거나 Email이 없거나 메일 전송에 실패하면 다른 안내를 보여 줌." 규칙 8: "계정을 만든 뒤 ID는 바꿀 수 없음." 규칙 9 ~ 11: "Service 계정은 최소 1개를 남겨야 하며, 모든 Service 계정을 지울 수 없음." "자기 계정은 지울 수 없음." "[Delete]로 지우려는 계정에 자기 계정이나 마지막 Service 계정이 들어 있으면 Alert_055를 띄우고 지우지 않음." |
| 1 | 정책 | POL-ACC-003 초기 비밀번호 변경 | 정책 `cids`에 TI-STN-05-03-P | O | TI-STN-05-03-P 편집 3 [Password Reset] · Case 2 | 규칙 6: "Admin 또는 Service가 Account Setting의 User Details에서 다른 사용자의 비밀번호를 다시 정하면, 그 사용자가 다음에 로그인할 때 Reset Initial Password Popup을 보여 줌." 규칙 7: "비밀번호를 다시 정할 때 SMTP가 연동되어 있고 그 사용자의 Email이 있으면 새 비밀번호를 메일로 보냄." |
| 1 | 정책 | POL-ACC-005 ID 조건 | 정책 `cids`에 TI-STN-05-01-P | O | TI-STN-05-01-P 3 ID · 3-1 Tooltip · 3-2 [Check ID] | 규칙 1 ~ 4: "ID 길이는 4자 이상 32자 이하임." "쓸 수 있는 문자는 영문 소문자(a-z), 숫자(0-9), 특수문자 _ - 임." "대문자를 입력하면 소문자로 바꿔 저장함." "이미 쓰고 있는 ID는 만들 수 없음." |
| 1 | 정책 | POL-ACC-006 비밀번호 조건 | 정책 `cids`에 TI-STN-05-01-P · 05-03-P | O | TI-STN-05-01-P 4 · 4-1 · 4-2, TI-STN-05-03-P Case 1 Temporary Password | 규칙 1: "비밀번호 길이는 8자 이상 64자 이하임." 규칙 2: 영문 대문자 · 소문자 · 숫자 · 특수문자(! @ # $ % ^ & * ( ) _ - + = [ ] { } ; ' : " , . < > ? /). 규칙 3: 대소문자 구분. 규칙 4: "문자 유형을 각각 1자 이상 넣어야 하는 규칙은 두지 않음." 규칙 5: "[Generate]는 규칙 1~3에 맞는 8자 난수 비밀번호를 만들고, 영문 대문자·소문자·숫자를 각각 1자 이상 넣음 (특수문자는 선택)." 규칙 6: 계정 생성의 임시 비밀번호에 규칙 1~3을 같게 씀 |
| 1 | 정책 | POL-SYS-003 SMTP 연동 | 정책 `cids`에 05-01-P · 05-02-P · 05-03-P | O | TI-STN-05-01-P 6-1, TI-STN-05-02-P 1 · Case, TI-STN-05-03-P 편집 5-1 · Case 2 | 규칙 1: "Use SMTP Feature의 기본값은 Disable임. Disable이면 안내 메일을 보내지 않음." alerts: Confirm_010 |
| 1 | 정책 | POL-COM-005 | POL-ACC-001 규칙 3이 가리킴 | - | | (계정을 CURECA마다 T-IOS · L-IOS가 함께 씀. 0번 정의 "T-IOS와 L-IOS의 사용자 계정"과 같고 따로 걸리는 요소 없음) |
| 1 | 기준 자료 | `policy/permission-matrix.csv` Setting > Account Setting | 0번 User Type 확인 (IA Lv.1 · Lv.2) | O | 네 화면 0번 User Type | "Setting, Account Setting, All: Service O, Admin O, User X" — asis `user_type: [Service, Admin]`과 같음 |
| 1 | 임시 정책 | PV-0002 (승인 2026-11-05, 고객 확인 CA-0003 기다림) | 반영 대기 TI-STN-05-R04 · R05 · R06, 05-01-P-R05, 05-03-P-R01 · R03의 근거 | O | TI-STN-05 2 · 1-2 · 3, TI-STN-05-01-P 2, TI-STN-05-03-P 0 · 편집 1 | POL-ACC-001 규칙 6 · 7, POL-ACC-002 규칙 9 ~ 11로 정책서에 들어감. 후속 확인: 고객 확인(CA-0003) 답에 따라 다시 바뀔 수 있음 |
| 1 | Alert 카탈로그 | Alert_055 | POL-ACC-002 alerts, 반영 대기 TI-STN-05-R06 | O | TI-STN-05 3 [Delete] | "Account cannot be deleted." / "You cannot delete your own account or the last Service account." / OK → 닫힘, 삭제하지 않음 |
| 1 | Alert 카탈로그 | Confirm_015 | TI-STN-05 3 디스크립션 | O | TI-STN-05 3 [Delete] | "Delete user?" / "Are you sure you want to delete this user? This action cannot be undone." / Delete · Cancel |
| 1 | Alert 카탈로그 | Confirm_007 | TI-STN-05-01-P 7 · TI-STN-05-03-P 편집 6 디스크립션 | O | 두 Popup [Cancel] | "Leave without saving?" / "Your current progress will not be stored." / Leave · Close |
| 1 | Alert 카탈로그 | Confirm_010 | TI-STN-05-03-P Case 2 (원문 Confirm_10), POL-SYS-003 alerts, 카탈로그 사용 화면에 TI-STN-05-03-P | O | TI-STN-05-03-P 편집 7 [Save] 일반 정보 변경 | "Would you like to save?" / OK · Close, OK → 저장 & Alert_017 |
| 1 | 논의 대상 | DS-0008 (종료) | 디스크립션 "팝업 노출 : Confirm_015" 표기 | O | 네 화면 디스크립션 | Popup · Alert · Confirm · Toast로 씀 (예: `Confirm 노출 : Confirm_015`, `Popup 노출 : TI-STN-05-01-P`) |
| 1 | Common UX | COMM-5-g Data Table Type 1 · No Data | TI-STN-05 2 목록 (관련 자료 없는 요소) | O | TI-STN-05 2 · Items | "T-IOS(웹형): 노출 개수 선택 가능" · 노출 개수 드롭다운 "Default 10 items (10·30·50·100 items)" · "노출 개수 초과 시 페이지네이션 제공". No Data: "데이터가 없는 경우 헤더는 유지하고, 목록 영역 내 안내 문구 노출" |
| 1 | Common UX | COMM-5-r Sorting Type 1 | TI-STN-05 2 정렬 | O | TI-STN-05 2 | "최초 조회 시 Default 정렬 기준은 화면별 정의" · "정렬 가능한 컬럼에만 정렬 아이콘 노출" · "다른 컬럼을 정렬하면 이전 컬럼의 정렬 상태 해제" |
| 1 | Common UX | COMM-5-p Search Bar Type 1 | TI-STN-05 1 검색 영역 | O | TI-STN-05 1 | "조회 조건이 3개 이상일 경우 Reset 버튼 제공" (지금 조건 2개) · "각 조회 조건의 입력 규칙·Default는 화면별 정의" |
| 1 | Common UX | COMM-5-l Pagination Type 1 | TI-STN-05 5 | O | TI-STN-05 5 | "최대 10페이지씩 노출, 10 단위로 번호 변경" · "2페이지 이하는 « » 없이 ‹ ›만 노출" |
| 1 | Common UX | COMM-5-t Text Field Box Input · Password Input | 입력 칸 (관련 자료 없는 동작) | O | TI-STN-05-01-P 3 ~ 6, TI-STN-05-03-P 편집 4 · 5 · Case 1 | Box Input: "검증이 필요한 필드는 검증 완료 후 다시 선택 시 입력값 초기화 가능(화면별 SB 정의)". Password Input: "입력값은 마스킹(●) 처리, 보기 버튼과 함께 사용" · "보기 버튼은 상시 노출" · 보기 버튼 "선택 시 입력값 표시 · 다시 선택 시 마스킹" |
| 1 | Common UX | COMM-5-v Tool Tip Type 2 Info Tooltip | TI-STN-05-01-P 3-1 · 4-1 | O | ID · Password 안내 Tooltip | "아이콘 하단을 기준으로 정렬하여 노출" · "마우스 아웃(Roll-out) 시 즉시 제거" |
| 1 | Common UX | COMM-5-h Dropdown Type 1 | TI-STN-05 1-2 | - | | (조건이 목록 높이 · 말줄임뿐이라 기존 동작과 다른 곳 없음. 3단계에서 그리며 읽음) |

**관련 자료 없는 영역 · 요소**

| 화면 · 영역 · 요소 | 없는 것 (정책 / 기준데이터) | Common UX Type (COMM 번호 / 없음) | 2단계 처리 (C 번호 · Q 번호 / 3단계 요소 결정으로) |
| --- | --- | --- | --- |
| Account Setting (TI-STN-05) 1 검색 영역 · [Search] | 정책 · 기준데이터 | COMM-5-p Type 1 | 3단계 요소 결정으로 |
| Account Setting (TI-STN-05) 2 목록 노출 개수 · 페이지 | 정책 · 기준데이터 | COMM-5-g Type 1 · COMM-5-l Type 1 | C4 |
| Account Setting (TI-STN-05) 2 검색 결과가 없을 때 | 정책 · 기준데이터 | COMM-5-g No Data | C5 |
| Account Setting (TI-STN-05) 2 정렬 | 정책 · 기준데이터 | COMM-5-r Type 1 | 3단계 요소 결정으로 |
| Account Setting (TI-STN-05) 목록 머리 체크박스 (전체 선택) | 정책 · 기준데이터 | 없음 | 3단계 요소 결정으로 |
| Create New User (TI-STN-05-01-P) 4 · User Details (TI-STN-05-03-P) Case 1 Temporary Password 보기 버튼 | 정책 · 기준데이터 | COMM-5-t Password Input | C6 |
| Create New User (TI-STN-05-01-P) 3-1 · 4-1 안내 Tooltip | 정책 · 기준데이터 | COMM-5-v Type 2 | 3단계 요소 결정으로 |
| Create New User (TI-STN-05-01-P) 4-3 · Account Created (TI-STN-05-02-P) · User Details (TI-STN-05-03-P) Case 2 [Copy] | 정책 · 기준데이터 | 없음 | 3단계 요소 결정으로 |
| Account Created (TI-STN-05-02-P) · User Details (TI-STN-05-03-P) Case 2 임시 비밀번호를 보여 주는 완료 Popup 닫기 | 정책 · 기준데이터 · Alert 카탈로그 | 없음 | Q1 |
| User Details (TI-STN-05-03-P) 편집 7 [Save] 비밀번호 변경 저장 확인 | 정책 · Alert 카탈로그 | 없음 | Q2 |
| User Details (TI-STN-05-03-P) 편집 5-1 Email 아래 안내 문구 | 정책 · 기준데이터 | 없음 | 3단계 요소 결정으로 |

**대조**

| 요건 · 화면 · 요소 | 결과 | 근거 | 다음 |
| --- | --- | --- | --- |
| 1 · Account Setting (TI-STN-05) 2 · 2-1 목록 범위 · User Type 표출 항목 | 정책에 있음 | POL-ACC-001 규칙 6 | 반영 대기 TI-STN-05-R04대로, 정책 ID로 이음 |
| 1 · Account Setting (TI-STN-05) 1-2 User Type 드롭다운 Service 항목 | 정책에 있음 (규칙 6의 목록 범위에서 나옴, 요청자 답 Q15 안 1) | POL-ACC-001 규칙 6 | 반영 대기 TI-STN-05-R05대로 |
| 1 · Account Setting (TI-STN-05) 3 [Delete] 삭제 제한 | 정책에 있음 (알리는 때 · 여러 개는 요청자 답 Q16 안 1) | POL-ACC-002 규칙 9 ~ 11, Alert_055 | 반영 대기 TI-STN-05-R06대로 |
| 1 · Create New User (TI-STN-05-01-P) 2 User Type 라디오 Service 항목 | 정책을 바꿔야 함 | POL-ACC-002 규칙 2 · 3 ("Admin과 User 중 하나를 고름") ↔ 요청자 답 Q13 안 1 | 정책 수정 범위 1 |
| 1 · Create New User (TI-STN-05-01-P) 3 ID 입력 조건 | 정책에 있음 | POL-ACC-005 규칙 1 ~ 3 | 반영 대기 TI-STN-05-01-P-R02대로 |
| 1 · Create New User (TI-STN-05-01-P) 3 확인한 ID를 다시 고칠 때 입력 값 초기화 | 정책에 있음 | POL-ACC-002 규칙 4, COMM-5-t Box Input "검증 완료 후 다시 선택 시 입력값 초기화 가능" | 정책 ID로 이음 |
| 1 · Create New User (TI-STN-05-01-P) 4 Temporary Password 입력 조건 | 기존 화면이 정책과 다름 | POL-ACC-006 규칙 1 · 4 · 6 (8 ~ 64자, 문자 유형 각 1자 조건 없음) ↔ 기존 "최소 8자", "각 문자 유형을 최소 1자 이상 포함" | C1 |
| 1 · Create New User (TI-STN-05-01-P) 4-2 [Generate] 조건 | 정책을 바꿔야 함 (요청자 답 Q3의 "특수문자는 넣지 않음"이 정책 "특수문자는 선택"과 다름) | POL-ACC-006 규칙 5 | 정책 수정 범위 2 |
| 1 · Create New User (TI-STN-05-01-P) 6-1 · Account Created (TI-STN-05-02-P) 1 · User Details (TI-STN-05-03-P) Case 2 SMTP · Email 분기 | 정책에 있음 | POL-ACC-002 규칙 7, POL-ACC-003 규칙 7, POL-SYS-003 규칙 1 | 정책 ID로 이음 |
| 1 · User Details (TI-STN-05-03-P) 편집 3 비밀번호를 다시 정했을 때 | 정책에 있음 | POL-ACC-003 규칙 6 · 7 | 반영 대기 TI-STN-05-03-P-R01대로 |
| 1 · User Details (TI-STN-05-03-P) 0 · 편집 1 수정 범위 | 정책에 있음 | POL-ACC-001 규칙 7 | 반영 대기 TI-STN-05-03-P-R03대로 |
| 1 · User Details (TI-STN-05-03-P) 편집 1 마지막 Service 계정의 User Type 변경 막음 | 정책에 없음 (규칙 9는 삭제만 막음, 요청자 답 Q14 안 1) | POL-ACC-002 규칙 9 | 정책 수정 범위 3 |
| 1 · User Details (TI-STN-05-03-P) 편집 1 User Type 라디오에 Service 항목 | 정책에 없음 (계정 만들기 Q13과 같게 할지 정하지 않음) | POL-ACC-002 규칙 3, 정책 수정 범위 1 | Q3 |
| 1 · User Details (TI-STN-05-03-P) Case 1 Temporary Password 입력 조건 | 기존 화면이 정책과 다름 | POL-ACC-006 규칙 1 · 6 ↔ 기존 "최소 8자" (최대 없음) | C2 |
| 1 · User Details (TI-STN-05-03-P) Case 2 일반 정보 저장 Confirm | 기존 화면이 정책과 다름 | Alert 카탈로그 Confirm_010, POL-SYS-003 alerts ↔ 기존 "Confirm_10" | C3 |
| 1 · Account Setting (TI-STN-05) 2 목록 노출 개수 | 기존 화면이 정책과 다름 (Common UX 동작 · 값만 다름) | COMM-5-g Type 1 번호 2 ↔ 기존 10행 고정 | C4 |
| 1 · Account Setting (TI-STN-05) 2 검색 결과가 없을 때 | 기존 화면이 정책과 다름 (Common UX 동작만 다름, 기존 정의 없음) | COMM-5-g No Data | C5 |
| 1 · Create New User (TI-STN-05-01-P) 4 · User Details (TI-STN-05-03-P) Case 1 보기 버튼 | 기존 화면이 정책과 다름 (Common UX 동작만 다름, 기존 정의 없음) | COMM-5-t Password Input | C6 |
| 1 · 네 화면 0번 User Type | 정책에 있음 | `policy/permission-matrix.csv` Account Setting (Service O · Admin O · User X) | asis `user_type` 그대로 |
| 1 · Account Created (TI-STN-05-02-P) · User Details (TI-STN-05-03-P) Case 2 수동 전달 Popup 닫기 | 정책에 없음 (Alert 카탈로그에 그 동작의 Confirm 없음) | Alert 카탈로그 | Q1 |
| 1 · User Details (TI-STN-05-03-P) 편집 7 비밀번호 변경 저장 확인 | 정책에 없음 (Alert 카탈로그에 그 동작의 Confirm 없음) | Alert 카탈로그 | Q2 |

- 로그인한 User Type(Service · Admin)에 따라 달라지는 곳(TI-STN-05 목록 Service 계정 행 · 1-2 드롭다운 Service 항목, TI-STN-05-01-P 2 라디오 Service 항목, TI-STN-05-03-P Service 계정 상세 · 마지막 Service 계정 라디오 비활성)은 케이스 화면으로 모두 그림 (요청자 답 Q21, 2026-12-08)

**정책 수정 범위**

| # | 바꿈 / 더함 | 정책 ID · 규칙 (또는 기준 자료) | 변경 전 | 변경 후 (안) | 논의 대상 |
| --- | --- | --- | --- | --- | --- |
| 1 | 바꿈 | POL-ACC-002 규칙 2 · 3 | 2. User Type이 Service 또는 Admin일 때 Admin과 User 계정을 만들 수 있음. 3. 새 계정의 User Type 기본값은 User이며, Admin과 User 중 하나를 고름. | 2. User Type이 Service이면 Service · Admin · User 계정을, Admin이면 Admin · User 계정을 만들 수 있음. 3. 새 계정의 User Type 기본값은 User이며, Service는 Service · Admin · User 중, Admin은 Admin · User 중 하나를 고름. | DS-0052 |
| 2 | 바꿈 | POL-ACC-006 규칙 5 | 5. … 영문 대문자·소문자·숫자를 각각 1자 이상 넣음 (특수문자는 선택). | 5. … 영문 대문자·소문자·숫자를 각각 1자 이상 넣고, 특수문자는 넣지 않음. | DS-0053 |
| 3 | 더함 | POL-ACC-002 규칙 12 | 없음 (규칙 9는 삭제만 막음) | 12. 마지막 Service 계정의 User Type은 다른 User Type으로 바꿀 수 없음. | DS-0054 |

**용어 목록**

| 원래 표현 | 표준어 | 어디서 | 새 용어면 처리 | 찾은 때 (2단계 / 3단계) |
| --- | --- | --- | --- | --- |
| 팝업 | Popup (Alert · Confirm이면 그 이름, DS-0008) | TI-STN-05 2 · 3 · 4, TI-STN-05-01-P 0 · 7 · 8, TI-STN-05-02-P 0 · 1 · 2 · 3 · Case, TI-STN-05-03-P 0 · 1 · 3(보기) · 편집 6 · 7 · Case 1 · Case 2 | | 2단계 |
| 툴팁 | Tooltip | TI-STN-05-01-P 3-1 · 4-1 · Case 6, TI-STN-05-03-P Case 1 1-1 | | 2단계 |
| 표출 | 노출 | TI-STN-05 2-1, TI-STN-05-01-P 3-1 · 3-2 · 4-1, TI-STN-05-02-P Case 2-1, TI-STN-05-03-P 1(보기) · Case 1 1-1 · 3-1 | | 2단계 |
| 표시 (보여 줌의 뜻) | 노출 | TI-STN-05-02-P Case "임시 비밀번호 표시 필드", TI-STN-05-03-P Case 1 같은 줄 | | 2단계 |
| 공통 UX | Common UX | TI-STN-05 1 · 1-2 · 2 · 5, TI-STN-05-01-P 3 · 3-1 · 4 · 4-1 · 5 · 6, TI-STN-05-03-P 편집 4 · 5 · Case 1 | | 2단계 |
| 사용자 유형, 유형 (User Type의 뜻) | User Type | TI-STN-05 1-2 "사용자 유형", TI-STN-05 2-1 · TI-STN-05-03-P 1(보기) "설정한 유형 정보" | | 2단계 |
| 권한 (User Type의 뜻) | User Type | TI-STN-05-01-P 2 "User 권한 기본 활성화" · "1개 권한만", TI-STN-05-03-P 편집 1 같은 줄 | | 2단계 |
| 체크박스 | Checkbox | TI-STN-05 3 "리스트 내 체크박스" | | 2단계 |
| TIOS (GNB 글자) | T-IOS | TI-STN-05 화면 글자 GNB | GNB는 Common UX 레이아웃대로 그림 | 2단계 |

- 화면에 보이는 영어 글자가 바뀌는 말은 위 표에 없음(바뀌는 화면 글자는 반영 대기 항목 · C1 ~ C6이 정함). Module · Unit 이름은 이 메뉴에 없음.
- 옛 Common UX 번호(COMM-5-s · 5-m · 5-i · 5-f · 5-n · 5-o)는 지금 번호(Search Bar 5-p · Data Table 5-g · Pagination 5-l · Dropdown 5-h · Text Field 5-t · Tool Tip 5-v)로 3단계에서 고쳐 씀(comm-index 옛 번호 칸).

## 설계

### 화면별 작업

| T · L 한 쌍 | 따른 케이스 | 요건 번호 | 섹션 | 기획 프레임 | 상태 · 케이스 프레임 |
| --- | --- | --- | --- | --- | --- |
| TI-STN-05 (짝 없음) | 3 | 1 | | | |
| TI-STN-05-01-P (짝 없음) | 3 | 1 | | | |
| TI-STN-05-02-P (짝 없음) | 3 | 1 | | | |
| TI-STN-05-03-P (짝 없음, 보기 · 편집 2프레임) | 3 | 1 | | | |

### 컴포넌트 없이 그린 요소

| 요소 이름 (종류) | 하는 일 | 쓴 곳 (CID · 디스크립션 번호) | 어디서 (후보 ID 또는 작업 기록 · CID / 신규로 만듦 / 기존 화면에서 따옴) | 원본 요약 (기존 화면에서 따옴만: 크기 · 모서리 · 줄 × 칸 · 도형 · 글자 · 인스턴스) | Figma 링크 |
| --- | --- | --- | --- | --- | --- |

### 근거로 풀린 것

| 질문 | 푼 근거 |
| --- | --- |
| TI-STN-05 1 검색 [Search] 동작 (1단계 뒤 단계용 확인 항목 2) | COMM-5-p Type 1 Search Area (조회 조건 · Search 버튼). 디스크립션 1 `공통 UX 참고 : COMM-5-p`로 둠 |
| TI-STN-05 2 정렬 (관련 자료 없는 요소) | COMM-5-r Type 1. 기존 디스크립션의 Default 정렬 그대로, 정렬 동작은 COMM-5-g가 COMM-5-r를 가리킴 |
| TI-STN-05-01-P 3-1 · 4-1 안내 Tooltip | COMM-5-v Type 2 Info Tooltip (`공통 UX 참고 : COMM-5-v`) |
| TI-STN-05 2 검색 결과가 없을 때 안내 문구 (C5) | 언어셋 LID-STN-015 `No results found.` (검색 결과 없음, 다른 메뉴에서 같은 쓰임) |

### 찾은 것

- 원본 케이스와 디스크립션이 다른 곳: asis TI-STN-05-03-P/Case 패널(`3543:580561`)의 번호 2 · 3 · 3-1 · 3-2 · 4(비밀번호 변경 완료 Popup)는 Case 1 프레임에 그 번호 표시가 없고, Case 2 1-2 조각에는 번호 표시 1 · 2 · 2-1 · 2-2 · 3 · 4(TI-STN-05-02-P와 같은 매김)가 있음. 패널 타이틀 `Temporary Password Issued` · 안내 `Copy the generated password and send it to the user.`도 화면(`Password Updated` · `Once this window is closed, …`)과 다름 → Q6
- asis TI-STN-05-03-P/Case 2 패널(`3543:580578`)의 번호 0(저장 뒤 Popup 분기, Confirm_10)은 번호 표시가 없어, 반영 대기 TI-STN-05-03-P-R02대로 편집 7 [Save]에 옮겨 씀 (C3 · C20)
- 화면 MD 요약과 원본이 다른 곳: asis 화면 MD(`screens/asis/setting/TI-STN-05-03-P.md`) 케이스 절은 Case 1 패널 번호를 `(번호 없음)`으로 적었으나 원본 패널에는 1 · 2 · 3 · 4 번호가 있음 (원본대로 tobe에 씀)
- 규칙에 없어 판단한 곳: 기획 화면은 Service로 로그인한 모습(Service 계정 행 · 드롭다운 · 라디오 Service 노출)으로, Admin으로 로그인한 모습은 케이스로 그림 (Q21 "모두 그림"과 반영 대기 TI-STN-05-R04 "화면 예시에 Service 계정 행")

## 질문 대기

| 번호 (Q) | 질문 | 관련된 곳 (CID · 디스크립션 번호) | 논의 대상 | T · L 같음 | 풀린 날 · 어떻게 |
| --- | --- | --- | --- | --- | --- |
| Q1 | 임시 비밀번호를 보여 주는 완료 Popup(Account Created · Password Updated, 수동 전달 케이스)을 [X] · [OK]로 닫으면 비밀번호를 다시 볼 수 없는데, 닫기 전에 다시 묻지 않음. 닫을 때 Confirm을 둘지 (기존: 묻지 않고 닫음 / Alert 카탈로그에 그 동작의 Confirm 없음). 먼저 그림: 기존 | TI-STN-05-02-P/Case 1-2 · 1-3, TI-STN-05-03-P/Case 2 1-2 · 1-3 | | T-IOS 단독 | |
| Q2 | [Password Reset] 뒤 [Save] 때 일반 정보 변경은 Confirm_010을 보이지만 비밀번호 변경은 다시 묻지 않고 바로 저장 뒤 Popup을 보임. 비밀번호 변경 저장에도 Confirm을 둘지. 먼저 그림: 기존 | TI-STN-05-03-P 편집 7 · Case 2 | | T-IOS 단독 | |
| Q3 | User Details 편집의 User Type 라디오에도 Service를 더할지 (Create New User는 Service로 로그인했을 때만 Service를 보임 — 요청자 답 Q13 안 1). 먼저 그림: 기존(User · Admin. Service 계정을 열면 Service로 보임 — 요청자 답 Q14 안 1) | TI-STN-05-03-P 편집 1 | 정책 수정 범위 1과 이어짐 | T-IOS 단독 | |
| Q4 | User Details 편집 Email 아래 안내 문구가 계정 생성 문구(`After creating an account, a temporary password will be automatically sent to email.`)와 같음. 계정 수정 화면에서 보일 문구 · 조건 (기존 원본 · 정책서 · Common UX에 없음). 먼저 그림: 기존 | TI-STN-05-03-P 편집 5-1 | | T-IOS 단독 | |
| Q5 | 목록 머리 Checkbox(전체 선택)를 누를 때 고르는 범위 (지금 페이지의 행 / 검색 결과 전체). COMM-5-q는 Mix Selected 모양만 정함. 먼저 그림: 기존 (머리 Checkbox만 그리고 디스크립션 없음) | TI-STN-05 2 · 3 | | T-IOS 단독 | |
| Q6 | 비밀번호 변경 완료 Popup(Case 2 1-2) 패널 번호 · 글이 화면과 다름 (패널 2 · 3 · 3-1 · 3-2 · 4 ↔ 화면 번호 표시 1 · 2 · 2-1 · 2-2 · 3 · 4, 타이틀 Temporary Password Issued ↔ 화면 Password Updated, 안내 Copy the generated password and send it to the user. ↔ 화면 Once this window is closed, …). 먼저 그림: 화면 번호 표시 번호에 패널 글을 내용대로 붙이고 글은 원본 그대로 | TI-STN-05-03-P/Case 2 1-2 | | T-IOS 단독 | |

## 변경 확인

| 번호 (C) | 기존 화면 | 바꿔 그린 것 | 화면 표기 글자 (기존 → 새) | 관련된 곳 (CID · 디스크립션 번호) | 근거 | T · L 같음 | 업데이트 메모 (O / -) | 확인한 날 · 답 (맞음 / 되돌림) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| C1 | Temporary Password 입력 조건 "최소 8자", "각 문자 유형을 최소 1자 이상 포함" | 입력 조건: 8 ~ 64자, 영문 대문자 · 소문자 · 숫자 · 특수문자, 대소문자 구분. 문자 유형 각 1자 조건 없음 (POL-ACC-006 규칙 1 ~ 4 · 6) | - | TI-STN-05-01-P 4 | POL-ACC-006 규칙 1 · 4 · 6 | T-IOS 단독 | | |
| C2 | Temporary Password 입력 조건 "최소 8자" (최대 없음) | 입력 조건: 8 ~ 64자 (POL-ACC-006 규칙 1 · 6) | - | TI-STN-05-03-P/Case 1 Temporary Password | POL-ACC-006 규칙 1 · 6 | T-IOS 단독 | | |
| C3 | 일반 정보 변경 저장 때 "Confirm_10" | Confirm 노출 : Confirm_010 | - | TI-STN-05-03-P/Case 2 | Alert 카탈로그 Confirm_010, POL-SYS-003 alerts | T-IOS 단독 | | |
| C4 | 목록 10행 고정, 노출 개수 고르기 없음 | Items 바로 오른쪽에 노출 개수 Dropdown, Default 10 items (10 · 30 · 50 · 100 items), 넘치면 Pagination (COMM-5-g Type 1 번호 2 · COMM-5-l) | 노출 개수 Dropdown 글자 `10 items` 더함 | TI-STN-05 2 · 5 | COMM-5-g Type 1 | T-IOS 단독 | | |
| C5 | 검색 결과가 없을 때 정의 없음 | 데이터가 없으면 헤더는 두고 목록 영역에 안내 문구 노출 (COMM-5-g No Data). 문구는 3단계에서 언어셋으로 정함 | - | TI-STN-05 2 | COMM-5-g No Data | T-IOS 단독 | | |
| C6 | Temporary Password 칸 눈 아이콘(Eye_Slash)의 동작 없음 | 보기 버튼 상시 노출, 선택 시 입력값 표시 · 다시 선택 시 마스킹(●) (COMM-5-t Password Input) | - | TI-STN-05-01-P 4, TI-STN-05-03-P/Case 1 Temporary Password | COMM-5-t Password Input | T-IOS 단독 | | |
| C7 | 2 행 클릭 시 "계정 상세 팝업 노출 : TI-STN-05-02-P" | 행 클릭 시 User Details Popup 노출 : TI-STN-05-03-P | - | TI-STN-05 2 | 반영 대기 TI-STN-05-R01 | T-IOS 단독 | O |  |
| C8 | 2 정의 "Admin이 생성한 모든 계정 (Admin, User 포함) 리스트", 2-1 User Type 노출 항목 Admin, User | 2 정의: Service로 로그인하면 모든 계정, Admin으로 로그인하면 Service 계정을 뺀 Admin · User 계정. 2-1 노출 항목 Service, Admin, User. 화면 1행을 Service 계정으로 | 목록 1행 User Type `Admin` → `Service` | TI-STN-05 2 · 2-1 | 반영 대기 TI-STN-05-R04, POL-ACC-001 규칙 6 | T-IOS 단독 | O |  |
| C9 | 1-2 드롭다운 리스트 항목 All, Admin, User | All, Service, Admin, User (Service는 Service로 로그인했을 때만) | 드롭다운 항목 `Service` 더함 | TI-STN-05 1-2 | 반영 대기 TI-STN-05-R05 | T-IOS 단독 | O |  |
| C10 | 3 [Delete] 삭제 제한 없음 | 선택한 계정에 자기 계정이 있거나 삭제 시 Service 계정이 남지 않으면 Confirm_015 없이 Alert 노출 : Alert_055, 하나도 지우지 않음 | - | TI-STN-05 3 | 반영 대기 TI-STN-05-R06, POL-ACC-002 규칙 9 ~ 11 | T-IOS 단독 | O |  |
| C11 | [Generate] 난수 비밀번호 조건에 특수문자 언급 없음 | 특수문자는 넣지 않음 줄 더함 | - | TI-STN-05-01-P 4-2 · TI-STN-05-03-P/Case 1-3 (1-2) | 반영 대기 TI-STN-05-01-P-R01, POL-ACC-006 규칙 5 (DS-0053) | T-IOS 단독 | O |  |
| C12 | 3 ID 입력 조건 "최소 글자 수: 4자", "4자 이상" | 글자 수 : 4 ~ 32자 | - | TI-STN-05-01-P 3 | 반영 대기 TI-STN-05-01-P-R02, POL-ACC-005 규칙 1 | T-IOS 단독 | O |  |
| C13 | 3 Placeholder "Please enter your ID" | Placeholder : Please enter a valid ID (화면 글자 그대로) | - | TI-STN-05-01-P 3 | 반영 대기 TI-STN-05-01-P-R03 (요청자 답 Q5) | T-IOS 단독 | O |  |
| C14 | 3-2 · Case 3-1 문구 "symbols (_ , -)" | symbols (_, -) | `… symbols (_ , -) are allowed.` → `… symbols (_, -) are allowed.` | TI-STN-05-01-P 3-2 · Case 3-1 | 반영 대기 TI-STN-05-01-P-R04 | T-IOS 단독 | - | 맞음 (오타, 2026-12-08) |
| C15 | 비밀번호 규칙 Tooltip 제목 "Password rules", 문구 마침표 없음 | Password Rules, 문구마다 마침표 (언어셋 LID-LOG-015 ~ 018) | `Password rules` → `Password Rules` · `8–64 characters are allowed` → `8–64 characters are allowed.` · `Letters (A-Z, a-z), numbers (0-9), and special characters are allowed` → `….` · `Case-sensitive` → `Case-sensitive.` | TI-STN-05-01-P/Case 6 (TI-STN-05-03-P/Case 1-3 1-1이 가리킴) | 반영 대기 TI-STN-05-01-P-R06 · TI-STN-05-03-P-R04 | T-IOS 단독 | - |  |
| C16 | 2 User Type 라디오 User · Admin | User · Admin · Service (Service는 Service로 로그인했을 때만). Admin으로 로그인한 모습은 Case 7 | 라디오 `Service` 더함 | TI-STN-05-01-P 2 · Case 7 | 반영 대기 TI-STN-05-01-P-R05, POL-ACC-002 규칙 2 · 3 (DS-0052) | T-IOS 단독 | O |  |
| C17 | 2 "[확인] 버튼" | 2 [OK] 버튼 (화면과 맞춤) | - | TI-STN-05-02-P 2 | 반영 대기 TI-STN-05-02-P-R02 | T-IOS 단독 | - |  |
| C18 | 수정할 수 있는 계정 범위 없음, User Type 노출 항목 User · Admin | 보기 0 노출 조건: Admin은 다른 Admin · User 계정 수정 가능. 보기 1: Service 계정은 Service로 노출. 편집 1: 남은 Service 계정이 하나뿐이면 라디오 비활성. Case 3 더함 | Case 3 라디오 `Service` 더함 | TI-STN-05-03-P 보기 0 · 1, 편집 1, Case 3 | 반영 대기 TI-STN-05-03-P-R03, POL-ACC-001 규칙 7, POL-ACC-002 규칙 12 (DS-0054) | T-IOS 단독 | O |  |
| C19 | 편집 3 비밀번호를 다시 정했을 때의 동작 없음 | 다음 로그인 시 Reset Initial Password Popup에서 변경, SMTP 연동 · Email이 있으면 새 비밀번호를 메일로 전송 | - | TI-STN-05-03-P 편집 3 | 반영 대기 TI-STN-05-03-P-R01, POL-ACC-003 규칙 6 · 7 | T-IOS 단독 | O |  |
| C20 | 편집 7 [Save] 저장 뒤 동작이 Case 2 패널에만 있음, Modified Date/Time 갱신 없음 | 일반 정보 변경 시 Confirm_010 · 임시 비밀번호 변경 시 완료 Popup 분기를 7에 씀, 저장 완료 시 TI-STN-05 (2-1) Modified Date/Time 갱신 | - | TI-STN-05-03-P 편집 7 | 반영 대기 TI-STN-05-03-P-R02 | T-IOS 단독 | O |  |
| C21 | 3-1 표출 예시 "Case 3" | 케이스 참고 : TI-STN-05-01-P/Case > Case 6 | - | TI-STN-05-01-P 3-1 | 1단계 찾은 고칠 점 (뒤 단계용 확인 항목 8) | T-IOS 단독 | - |  |
| C22 | Case 1-3 패널 유효성 메시지 "Case 2", Tooltip 표출 예시 "Case 3", 안내 문구 참고 "Case 2" | Case 4 · Case 6 · Case 4 | - | TI-STN-05-03-P/Case 1-3 (1 · 1-1 · 1-4) | 1단계 찾은 고칠 점 (뒤 단계용 확인 항목 9) | T-IOS 단독 | - |  |
| C23 | Copy Icon 설명 "[3] 영역" | (2) 영역 (임시 비밀번호 노출 필드 번호) | - | TI-STN-05-02-P/Case 1-2 (2-1) · TI-STN-05-03-P/Case 2 1-2 (2-1) | 1단계 찾은 고칠 점 (뒤 단계용 확인 항목 10) | T-IOS 단독 | - |  |
| C24 | Case 3-2 제목 "ID 입력 형식이 유효하지 않을 경우" (3-1과 같음) | [Check ID] 버튼 선택 시 : 이미 등록된 ID인 경우 | - | TI-STN-05-01-P/Case 3-2 | 1단계 찾은 고칠 점 (뒤 단계용 확인 항목 11) | T-IOS 단독 | - |  |
| C25 | Case 3-3 ID 검증 완료 예시 ID `see` (3자, 입력 조건 미만) | 같은 화면 Case 1-1의 ID `seegene1234` | Case 3-3 ID `see` → `seegene1234` | TI-STN-05-01-P/Case 3-3 | 1단계 찾은 고칠 점 (뒤 단계용 확인 항목 12), POL-ACC-005 규칙 1 | T-IOS 단독 | - |  |
| C26 | 공통 글자 규칙(대소문자 · 마침표) 적용 | 공통 글자 규칙(대소문자 · 마침표) 적용 | `ID rules` → `ID Rules` · `4–32 characters are allowed` → `4–32 characters are allowed.` · `Lowercase letters (a-z), numbers (0-9), and _, - are allowed` → `Lowercase letters (a-z), numbers (0-9), and _, - are allowed.` · `Case-insensitive (Uppercase will be auto-converted)` → `Case-insensitive (Uppercase will be auto-converted).` | TI-STN-05-01-P/Case 6 | Common UX 4장 공통 글자 규칙 | T-IOS 단독 | - | 맞음 (Common UX, 2026-12-08) |
| C27 | 공통 글자 규칙(대소문자 · 마침표) 적용 | 공통 글자 규칙(대소문자 · 마침표) 적용 | `Passwords are encrypted for security.` → `Passwords are encrypted for security` (Placeholder, 1단계 뒤 단계용 확인 항목 13) | TI-STN-05-03-P/Case 1-1 | Common UX 4장 공통 글자 규칙 | T-IOS 단독 | - | 맞음 (Common UX, 2026-12-08) |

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
| Q18 | 2026-12-08 | 2단계 · 절차 6 (질문 1) | 정책 POL-ACC-002 규칙 2 · 3 (누가 어떤 User Type 계정을 만드는지)을 바꿀지 | TI-STN-05-01-P 2 (정책 수정 범위 1) | | 이대로 결정 → DS-0052 결정 (정다예, 2026-12-08) |
| Q19 | 2026-12-08 | 2단계 · 절차 6 (질문 1) | [Generate] 난수 비밀번호에 특수문자를 넣는지 — 정책 POL-ACC-006 규칙 5 "선택"과 Q3 답 "넣지 않음"이 다름 | TI-STN-05-01-P 4-2 (정책 수정 범위 2, TI-STN-05-01-P-R01) | | 특수문자 넣지 않음 (정다예가 준 [Generate] 조건 원문: 8자, 영문 대문자 · 소문자 · 숫자를 조합해 각 1자 이상) → DS-0053 결정 (정다예, 2026-12-08) |
| Q20 | 2026-12-08 | 2단계 · 절차 6 (질문 1) | 정책 POL-ACC-002에 "마지막 Service 계정의 User Type은 바꿀 수 없음"을 더할지 | TI-STN-05-03-P 편집 1 (정책 수정 범위 3) | | 더함 → DS-0054 결정 (정다예, 2026-12-08) |
| Q21 | 2026-12-08 | 2단계 · 절차 6 (질문 4) | 로그인한 User Type(Service · Admin)에 따라 달라지는 곳을 케이스 화면으로 나눠 그릴지 | TI-STN-05 2 · 1-2, TI-STN-05-01-P 2, TI-STN-05-03-P 0 · 편집 1 | | 모두 그림 (정다예, 2026-12-08) |

## 이 작업의 논의 대상

| 논의 대상 | 상태 (논의 중 / 결정) | 내용 한 줄 | 5단계 반영 |
| --- | --- | --- | --- |
| DS-0052 | 결정 | 계정 만들기 User Type: Service는 Service · Admin · User, Admin은 Admin · User (POL-ACC-002 규칙 2 · 3) | 정책서 POL-ACC-002 규칙 2 · 3 고침 |
| DS-0053 | 결정 | [Generate] 난수 비밀번호에 특수문자를 넣지 않음 (POL-ACC-006 규칙 5) | 정책서 POL-ACC-006 규칙 5 고침 |
| DS-0054 | 결정 | 마지막 Service 계정의 User Type은 바꿀 수 없음 (POL-ACC-002 규칙 12 더함) | 정책서 POL-ACC-002 규칙 12 더함 |

## 이 작업이 남긴 것

- 다른 화면의 반영 대기 항목:
- 고친 카탈로그 줄:
