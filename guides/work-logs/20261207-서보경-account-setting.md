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
basis: 2026-12-08 15:08 · history 023bd143f (UX 확정)
basis_versions:
  rules: CURECA 작업규칙 @2026-12-08 10:01
  policy: 정책서 @2026-12-08 10:37
  glossary: 기준데이터 @2026-12-08 13:07
  screens: 화면 정의서 @2026-12-08 15:05
  common_ux: Common UX (common-ux/comm-index.md) @2026-12-07 16:09
started: 2026-12-07
---
# 작업 기록: Account Setting 메뉴를 tobe 페이지로 옮겨 다시 그리기

## 단계

| 단계 | 끝낸 날 | 마침 점검 | 남긴 것 |
| --- | --- | --- | --- |
| 1. 시작 · 요건 정의 | 2026-12-08 | 요청자 확인 (2026-12-08, 정다예 이어 받음) | 겹치는 다른 작업: 없음 |
| 2. 근거 · 분석 | 2026-12-08 | 요청자 확인 (2026-12-08) | 논의 대상 DS-0052 · 0053 · 0054 (결정) |
| 3. 화면 설계 | 2026-12-08 | 기계 검사 통과 (2026-12-08) | Figma 섹션 4개 · 화면 MD 4개, 질문 대기 Q1 ~ Q9 · 변경 확인 C1 ~ C6 · C25 넘김 |
| 4. 수정 · 확인 | 2026-12-08 | 통과 (2026-12-08) | UX 확정 (2026-12-08) · 내부 검토 반영 (정다예 확정, 고객 검토 질의 없음) · UI 확정 해당 없음 (요건 1 UI 작업 대상 아님) |
| 5. 완료 | | | |

이어서 작업할 곳: 5단계 · 절차 2 순서 1 IA (해당 없음) · 2 반영 대기 16개 반영 완료 · 3 User Type (해당 없음) · 4 정책 (POL-ACC-002 · 006, DS-0052 · 0053 · 0054 종료) · 5 언어셋 (setting-account.md · history.md 26줄, 새 ID LID-STN-490 ~ 493) 넣음, 순서 7 화면 변경 이력 할 차례 (다시 읽을 곳: 5단계 절차 2 / screen-history.md)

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
- UI 작업: 대상 아님 (확정 2026-12-08, 정다예. Claude는 화면 요소 · 표기 글자가 바뀌어 「대상」을 제안했으나 요청자가 「대상 아님」 유지)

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
| TI-STN-05 (짝 없음) | 3 | 1 | [5449:64](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5449-64) | [5455:159](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5455-159) | [5455:1872](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5455-1872) |
| TI-STN-05-01-P (짝 없음) | 3 | 1 | [5449:65](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5449-65) | [5455:3137](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5455-3137) | [5461:1736](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5461-1736) |
| TI-STN-05-02-P (짝 없음) | 3 | 1 | [5449:66](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5449-66) | [5455:1331](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5455-1331) | [5455:2428](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5455-2428) |
| TI-STN-05-03-P (짝 없음, 보기 · 편집 2프레임) | 3 | 1 | [5449:67](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5449-67) | 보기 [5455:2777](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5455-2777) · 편집 [5455:2907](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5455-2907) | [5463:2671](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5463-2671) |

### 컴포넌트 없이 그린 요소

| 요소 이름 (종류) | 하는 일 | 쓴 곳 (CID · 디스크립션 번호) | 어디서 (후보 ID 또는 작업 기록 · CID / 신규로 만듦 / 기존 화면에서 따옴) | 원본 요약 (기존 화면에서 따옴만: 크기 · 모서리 · 줄 × 칸 · 도형 · 글자 · 인스턴스) | Figma 링크 |
| --- | --- | --- | --- | --- | --- |
| 콘텐츠 영역 바탕 (바탕 도형, 데이터 없는 틀) | 화면 콘텐츠 영역 바탕 | TI-STN-05 1 | 기존 화면에서 따옴 (asis 3543:579111) | Rectangle 1701×983, #E9EDF4, 모서리 0 | [5455:663](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5455-663) |
| 검색 영역 바탕 (바탕 도형, 데이터 없는 틀) | 검색 영역 바탕 | TI-STN-05 1 · Case 1-2 | 기존 화면에서 따옴 (asis 3543:579133) | Rectangle 1639×70, #FFFFFF, 모서리 0 | [5455:665](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5455-665) |
| 리스트 영역 바탕 (바탕 도형, 데이터 없는 틀) | User 리스트 영역 바탕 | TI-STN-05 2 | 기존 화면에서 따옴 (asis 3543:579134) | 1639×779 #FFFFFF 모서리 0 → 행 높이 60 → Table/Cell 48이라 결정표 3-1 ①대로 높이 665로 다시 그림 (페이지네이션 아래 여백 유지) | [5455:816](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5455-816) |
| 화면 제목 Account Setting (글자, Common UX에 없음 (화면 제목)) | 화면 제목 | TI-STN-05 | 기존 화면에서 따옴 (asis 3543:579132) | TEXT 1개, Inter Bold 24 #000000 | [5455:664](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5455-664) |
| Items · 개수 (글자, Common UX에 없음 (COMM-5-g Items 표기, 컴포넌트 줄 없음)) | 리스트 전체 개수 표기 | TI-STN-05 2 | 기존 화면에서 따옴 (asis Frame 2095590008) | TEXT 2개: Items Inter Regular 14 #000000, 개수 Inter Bold 14 #000000, 간격 10 | [5455:817](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5455-817) |
| 선택 칸 (표 칸, Table/Cell · Table/Header Cell은 글자 칸뿐이라 Checkbox를 담지 못함) | 행 선택 · 전체 선택 | TI-STN-05 2-1, Case 1-1 · 2-1 | 기존 화면에서 따옴 (asis 칸 80×60) | 칸 80×36(머리) · 80×48(행): Table/Header Cell · Table/Cell(글자 레이어 숨김) 위에 COMM-5-q Square Checkbox 24 가운데. asis 칸 80×60 · 아래 테두리 #DDDDDD 1, Form/CheckBox 28 | [5455:989](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5455-989) |
| 행 이동 화살표 칸 (표 칸, Table/Cell은 글자 칸뿐이라 아이콘을 담지 못함) | 행 클릭 시 User Details Popup 이동 표시 | TI-STN-05 2-1, Case 1-1 · 2-1 | 기존 화면에서 따옴 (asis 칸 70×60) | 칸 70×36(머리, 빈 칸) · 70×48(행): Table/Cell(글자 레이어 숨김) 위에 Group/Icon Arrow/Chevron_Right 20. asis Arrow/Chevron_Right 20 (12,20) | [5455:1011](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5455-1011) |
| No Data 목록 영역 (글자 · 틀, Common UX에 없음 (COMM-5-g No Data, 컴포넌트 줄 없음)) | 검색 결과가 없을 때 안내 문구 | TI-STN-05/Case 2-1 | 신규로 만듦 (COMM-5-g No Data 예시 값) | - | [5455:2245](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5455-2245) |
| Create New User Popup 틀 (틀, Common UX에 없음 (COMM-5-m Type 1, PC 컴포넌트 없음)) | Popup 바탕 · 테두리 | TI-STN-05-01-P 0, 케이스 조각 | 기존 화면에서 따옴 (asis 3543:579433) | 651×660, 모서리 0, 테두리 #D6DBE1 1 안쪽, 그림자 없음, 여백 40/35/27/40. 안: 제목 1 · 부제 1 · 입력 묶음 5 · 하단 버튼 2 (tobe는 Common UX 높이로 679) | [5455:3139](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5455-3139) |
| Popup 타이틀 · 상세 문구 (글자, Popup/Popup Middle Text가 다른 파일 라이브러리 사본이라 같은 파일 원본 없음) | Popup 제목 · 설명 | TI-STN-05-01-P 1 | 기존 화면에서 따옴 (asis Popup/Popup Middle Text) | 제목 Inter Bold 28 #1A1F23 줄높이 140%, 부제 Inter Medium 16 #333333 줄높이 140%, 2줄 | [5455:3139](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5455-3139) |
| 입력 라벨 줄 (글자 · 아이콘, Text Input Label 칸에 필수 * · Info 아이콘을 담지 못함) | 입력란 이름, 필수 표시, Tooltip 여는 아이콘 | TI-STN-05-01-P 2 · 3 · 3-1 · 4 · 4-1 · 5 · 6 | 기존 화면에서 따옴 (asis 라벨) | Inter Regular 14 #000000, * #E53E3E, 간격 5, Group/Icon Interface/Info_Circle_Outlined 16 (ID · Temporary Password) | [5455:3139](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5455-3139) |
| 입력란 아래 안내 문구 (글자, Text Input Helper는 오류 글 · Complete에서 숨김이라 회색 안내 문구를 담지 못함 — Q9) | Password 자동 생성 안내 · 비밀번호 자동 전송 안내 | TI-STN-05-01-P 4-4 · 6-1, TI-STN-05-03-P 편집 5-1 · Case 1 · Case 2 · Case 3-2 | 기존 화면에서 따옴 (asis Wrap text · 3543:579651) | Inter Regular 12 #5F666E 줄높이 140%, 입력란 아래 5. Text Input Helper로 바꿀 여지: 입력란 아래 문구 | [5455:3139](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5455-3139) |
| Dim (바탕 도형, 데이터 없는 틀) | Popup 뒤 화면 가림 | TI-STN-05-01-P, TI-STN-05-02-P, TI-STN-05-03-P 보기 · 편집 | 기존 화면에서 따옴 (asis Container · 3543:579540) | #000000 80%, 1920 × 기획 프레임 높이 | [5455:3137](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5455-3137) |
| Temporary Password 오류 문구 (글자, Text Input Password=On Error에 Helper 칸이 없어 오류 문구를 담지 못함 — Q7) | 비밀번호 유효성 실패 문구 | TI-STN-05-01-P/Case 4, TI-STN-05-03-P/Case 1-4 | 기존 화면에서 따옴 (asis 3543:580706 안 Frame 1984080462) | 01-P: Inter Regular 12 #EA3625, 폭 576, 2줄 / 03-P: Interface/Exclamation_Circle_Solid 16 + 간격 5 + 14 Regular #EA3625, 폭 420. Text Input Helper로 바꿀 여지: 오류 메시지 | [5461:1736](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5461-1736) |
| 케이스 조각 표시 (기획 표시 도형, 데이터 없는 틀) | 케이스 조각의 흐름 · 강조 · 누른 곳 표시 | TI-STN-05-01-P/Case 1 · 2 · 3 · 6, TI-STN-05-02-P/Case 1-2, TI-STN-05-03-P/Case 1-1 · 1-2 · 1-3 · Case 2 1-2 | 기존 화면에서 따옴 (asis 3543:579748 · 3543:580553 · 3543:580871 · 3543:580874 · 3543:580696 · 3543:580925) | 화살표 1 #FF0000 점선 · #000000 실선, 강조 #FF0000 20%, 원 51 · 60 #FF0000 20%(점선 테두리), Copy 강조 사각형 30 테두리 #3242FF 1, 커서 벡터 13×19 | [5461:1736](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5461-1736) |
| Case 7 조각 틀 (틀, Common UX에 없음 (COMM-5-m Type 1, PC 컴포넌트 없음)) | Admin으로 로그인 시 User Type 줄 | TI-STN-05-01-P/Case 7 | 신규로 만듦 (Popup 틀과 같은 테두리) | - | [5461:1736](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5461-1736) |
| Account Created Popup 틀 (틀, Common UX에 없음 (COMM-5-m Type 1, PC 컴포넌트 없음)) | 계정 생성 완료 안내 Popup | TI-STN-05-02-P 1, Case 1-1 | 기존 화면에서 따옴 (asis 3543:580934 · 3543:580507) | 543×283, #FFFFFF, 테두리 #D6DBE1 1 안쪽, 모서리 0. 제목 줄(Popup/Popup Middle Text Title 439×28 + Interface/Close 24 #3A3F49), 본문 Body 455×66, 하단 Square L Filled 130×48 1개. 글 3 · 인스턴스 4 | [5455:1333](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5455-1333) |
| 임시 비밀번호 노출 Popup (틀, Common UX에 없음 (COMM-5-m Type 1, PC 컴포넌트 없음)) | 메일을 보내지 못했을 때 임시 비밀번호 노출 · 복사 | TI-STN-05-02-P/Case 1-2 · 1-3, TI-STN-05-03-P/Case 2 1-2 · 1-3 | 기존 화면에서 따옴 (asis 3543:580515 · 3543:580534 · 3543:580887 · 3543:580906) | Popup 627×359 · 627×373, 테두리 #D6DBE1 1, 모서리 0. 내용 세로 gap 15: 제목 줄, 본문, 비밀번호 표시 칸 551×89(#FFFFFF, 테두리 #4560CA 1, 모서리 4, 글 Inter Bold 18 #4560CA + File&Folder/Copy_Outlined 24), 안내 글 12 #5F666E, 하단 Square L Filled 130×48. Text Input(COMM-5-t Password Input)로 바꿀 여지: 비밀번호 표시 칸 | [5455:2460](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5455-2460) |
| User Details Popup 틀 (틀, Common UX에 없음 (COMM-5-m Type 1, PC 컴포넌트 없음)) | User Details · 비밀번호 변경 완료 Popup 바탕 | TI-STN-05-03-P 보기 · 편집, Case 1-1 ~ 1-5, Case 3-1 · 3-2 | 기존 화면에서 따옴 (asis 3543:579541 · 3543:579611 · 3543:580879) | 651 너비, #FFFFFF, 테두리 #D6DBE1 1 안쪽, 모서리 0, 그림자 없음, 여백 40 | [5455:2909](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5455-2909) |
| Popup 제목 · 본문 (인스턴스 (외부 라이브러리 Popup/Popup Middle Text), Common UX에 없음 (COMM-5-m Type 1, PC 컴포넌트 없음)) | Popup 제목, 결과 Popup 본문 | TI-STN-05-02-P · TI-STN-05-03-P 모든 Popup | 기존 화면에서 따옴 (asis 3538:11659 Title · 3538:11666 Body, 같은 파일 원본 없음) | 글꼴만 Pretendard → Inter, 왼쪽 정렬 | [5455:2909](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5455-2909) |
| User Type · Password 라벨, 라디오 옆 글 (글자, Circle Radio Button에 글 칸이 없고 라벨에 필수 *를 담지 못함) | 항목 이름 | TI-STN-05-03-P 보기 · 편집 · 케이스 | 기존 화면에서 따옴 (asis 3543:579550 · 3543:579636) | 라벨 14 Regular #000000(* #E53E3E), 라디오 글 14 Medium #364153, 라디오와 글 간격 8, 선택지 간격 24 | [5455:2909](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5455-2909) |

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
- 원본 케이스와 디스크립션이 다른 곳: asis TI-STN-05-02-P 기획 프레임의 번호 표시 2 · 3 자리가 디스크립션과 반대(2 = [X] 옆, 3 = [OK] 옆). 화면 MD 번호대로 2 = [OK], 3 = [X]에 붙임
- 원본 케이스와 디스크립션이 다른 곳: asis TI-STN-05-03-P 편집 프레임 · Case 1-2 · Case 3-2의 [Save]가 Enabled로 그려져 있으나 디스크립션 7은 Default 비활성화. asis 그림대로 Enabled로 둠
- 규칙에 없어 판단한 곳: Popup 제목 · 본문(Popup/Popup Middle Text)은 같은 파일에 원본이 없어 asis가 쓰는 외부 라이브러리 컴포넌트(3538:11659 · 3538:11666)를 인스턴스로 넣음(TI-STN-05-02-P · 03-P). TI-STN-05-01-P는 같은 값의 글로 그림
- 규칙에 없어 판단한 곳: asis 업데이트 메모 ver/Variant11은 외부 라이브러리 사본이라, 같은 색(#C5B1FE)인 SB ver v0.4에 글 · 글머리를 그대로 넣음 (01-P는 230×36으로 맞춤)
- 규칙에 없어 판단한 곳: 메뉴 보드 제목 글 상자를 보드 너비로 늘려도 1380에 머물러, asis처럼 `Account` / `Setting` 두 줄로 둠
- 컴포넌트로 바꿔 크기가 달라진 곳: TI-STN-05 목록 행 60 → Table/Cell 48(리스트 바탕 높이 665로 다시 그림), 입력란 옆 버튼 Square XL 41 → Square M 40(Q8), 라디오 20 → 24 · Text Input M 64로 Popup 높이 몇 px 다름

## 질문 대기

| 번호 (Q) | 질문 | 관련된 곳 (CID · 디스크립션 번호) | 논의 대상 | T · L 같음 | 풀린 날 · 어떻게 |
| --- | --- | --- | --- | --- | --- |
| Q1 | 임시 비밀번호를 보여 주는 완료 Popup(Account Created · Password Updated, 수동 전달 케이스)을 [X] · [OK]로 닫으면 비밀번호를 다시 볼 수 없는데, 닫기 전에 다시 묻지 않음. 닫을 때 Confirm을 둘지 (기존: 묻지 않고 닫음 / Alert 카탈로그에 그 동작의 Confirm 없음). 먼저 그림: 기존 | TI-STN-05-02-P/Case 1-2 · 1-3, TI-STN-05-03-P/Case 2 1-2 · 1-3 |  | T-IOS 단독 | 2026-12-08 · 기존대로 (묻지 않고 닫음) (정다예) |
| Q2 | [Password Reset] 뒤 [Save] 때 일반 정보 변경은 Confirm_010을 보이지만 비밀번호 변경은 다시 묻지 않고 바로 저장 뒤 Popup을 보임. 비밀번호 변경 저장에도 Confirm을 둘지. 먼저 그림: 기존 | TI-STN-05-03-P 편집 7 · Case 2 |  | T-IOS 단독 | 2026-12-08 · 두지 않음 (기존대로 바로 저장) (정다예) |
| Q3 | User Details 편집의 User Type 라디오에도 Service를 더할지 (Create New User는 Service로 로그인했을 때만 Service를 보임 — 요청자 답 Q13 안 1). 먼저 그림: 기존(User · Admin. Service 계정을 열면 Service로 보임 — 요청자 답 Q14 안 1) | TI-STN-05-03-P 편집 1 | 정책 수정 범위 1과 이어짐 | T-IOS 단독 | 2026-12-08 · 화면에는 더하지 않고 디스크립션에만 반영 (정다예) → C30 |
| Q4 | User Details 편집 Email 아래 안내 문구가 계정 생성 문구(`After creating an account, a temporary password will be automatically sent to email.`)와 같음. 계정 수정 화면에서 보일 문구 · 조건 (기존 원본 · 정책서 · Common UX에 없음). 먼저 그림: 기존 | TI-STN-05-03-P 편집 5-1 |  | T-IOS 단독 | 2026-12-08 · 문구는 같아도 됨, SMTP 미설정 때 다른 문구가 나오는 것만 디스크립션에 씀 (정다예) → C31 |
| Q5 | 목록 머리 Checkbox(전체 선택)를 누를 때 고르는 범위 (지금 페이지의 행 / 검색 결과 전체). COMM-5-q는 Mix Selected 모양만 정함. 먼저 그림: 기존 (머리 Checkbox만 그리고 디스크립션 없음) | TI-STN-05 2 · 3 |  | T-IOS 단독 | 2026-12-08 · 지금 페이지의 행만 선택 (정다예) → C28 |
| Q6 | 비밀번호 변경 완료 Popup(Case 2 1-2) 패널 번호 · 글이 화면과 다름 (패널 2 · 3 · 3-1 · 3-2 · 4 ↔ 화면 번호 표시 1 · 2 · 2-1 · 2-2 · 3 · 4, 타이틀 Temporary Password Issued ↔ 화면 Password Updated, 안내 Copy the generated password and send it to the user. ↔ 화면 Once this window is closed, …). 먼저 그림: 화면 번호 표시 번호에 패널 글을 내용대로 붙이고 글은 원본 그대로 | TI-STN-05-03-P/Case 2 1-2 |  | T-IOS 단독 | 2026-12-08 · Figma 번호 표시 4를 정다예가 직접 지움, MD를 맞춤 (정다예) → C32 |
| Q7 | Text Input Password=On의 Error 상태에 Helper(오류 문구) 칸이 없어 맞는 Variant가 없음. Temporary Password 오류 문구를 글로 따로 그림 (결정표 3-1: Text Input에 맞는 Variant가 없어 Error 상태 + 따로 그린 문구로 그림) | TI-STN-05-01-P/Case 4, TI-STN-05-03-P/Case 1-4 |  | T-IOS 단독 | 2026-12-08 · 지금 그린 대로 (정다예) |
| Q8 | 입력란 옆 버튼([Check ID] · [Generate] · Copy · [Password Reset])의 Size를 COMM-5-c 가르는 법에서 고를 줄이 없음. Square에 맞는 Variant가 없어 입력란 M 높이에 맞춰 Square Outlined M으로 그림 | TI-STN-05-01-P 3-2 · 4-2 · 4-3, TI-STN-05-03-P 편집 3 |  | T-IOS 단독 | 2026-12-08 · 지금 그린 대로 (정다예) |
| Q9 | Text Input Helper는 오류 글(빨강)만 있고 Complete · Disabled에서 숨어, 입력란 아래 회색 안내 문구 상태가 없음. Text Input에 맞는 Variant가 없어 안내 문구를 글로 따로 그림 | TI-STN-05-01-P 4-4 · 6-1, TI-STN-05-03-P 편집 5-1 |  | T-IOS 단독 | 2026-12-08 · 지금 그린 대로 (정다예) |

## 변경 확인

| 번호 (C) | 기존 화면 | 바꿔 그린 것 | 화면 표기 글자 (기존 → 새) | 관련된 곳 (CID · 디스크립션 번호) | 근거 | T · L 같음 | 업데이트 메모 (O / -) | 확인한 날 · 답 (맞음 / 되돌림) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| C1 | Temporary Password 입력 조건 "최소 8자", "각 문자 유형을 최소 1자 이상 포함" | 입력 조건: 8 ~ 64자, 영문 대문자 · 소문자 · 숫자 · 특수문자, 대소문자 구분. 문자 유형 각 1자 조건 없음 (POL-ACC-006 규칙 1 ~ 4 · 6) | - | TI-STN-05-01-P 4 | POL-ACC-006 규칙 1 · 4 · 6 | T-IOS 단독 | O | 맞음 (2026-12-08) |
| C2 | Temporary Password 입력 조건 "최소 8자" (최대 없음) | 입력 조건: 8 ~ 64자 (POL-ACC-006 규칙 1 · 6) | - | TI-STN-05-03-P/Case 1 Temporary Password | POL-ACC-006 규칙 1 · 6 | T-IOS 단독 | O | 맞음 (2026-12-08) |
| C3 | 일반 정보 변경 저장 때 "Confirm_10" | Confirm 노출 : Confirm_010 | - | TI-STN-05-03-P/Case 2 | Alert 카탈로그 Confirm_010, POL-SYS-003 alerts | T-IOS 단독 | - | 맞음 (2026-12-08) |
| C4 | 목록 10행 고정, 노출 개수 고르기 없음 | Items 바로 오른쪽에 노출 개수 Dropdown, Default 10 items (10 · 30 · 50 · 100 items), 넘치면 Pagination (COMM-5-g Type 1 번호 2 · COMM-5-l) | 노출 개수 Dropdown 글자 `10 items` 더함 | TI-STN-05 2 · 5 | COMM-5-g Type 1 | T-IOS 단독 | O | 맞음 (2026-12-08) |
| C5 | 검색 결과가 없을 때 정의 없음 | 데이터가 없으면 헤더는 두고 목록 영역에 안내 문구 노출 (COMM-5-g No Data). 문구는 3단계에서 언어셋으로 정함 | 없음 → `No results found.` | TI-STN-05 2 | COMM-5-g No Data | T-IOS 단독 | O | 맞음 (2026-12-08) |
| C6 | Temporary Password 칸 눈 아이콘(Eye_Slash)의 동작 없음 | 보기 버튼 상시 노출, 선택 시 입력값 표시 · 다시 선택 시 마스킹(●) (COMM-5-t Password Input) | - | TI-STN-05-01-P 4, TI-STN-05-03-P/Case 1 Temporary Password | COMM-5-t Password Input | T-IOS 단독 | O | 맞음 (2026-12-08) |
| C7 | 2 행 클릭 시 "계정 상세 팝업 노출 : TI-STN-05-02-P" | 행 클릭 시 User Details Popup 노출 : TI-STN-05-03-P | - | TI-STN-05 2 | 반영 대기 TI-STN-05-R01 | T-IOS 단독 | O | 맞음 (기계 검사, 2026-12-08) |
| C8 | 2 정의 "Admin이 생성한 모든 계정 (Admin, User 포함) 리스트", 2-1 User Type 노출 항목 Admin, User | 2 정의: Service로 로그인하면 모든 계정, Admin으로 로그인하면 Service 계정을 뺀 Admin · User 계정. 2-1 노출 항목 Service, Admin, User. 화면 1행을 Service 계정으로 | 목록 1행 User Type `Admin` → `Service` | TI-STN-05 2 · 2-1 | 반영 대기 TI-STN-05-R04, POL-ACC-001 규칙 6 | T-IOS 단독 | O | 맞음 (기계 검사, 2026-12-08) |
| C9 | 1-2 드롭다운 리스트 항목 All, Admin, User | All, Service, Admin, User (Service는 Service로 로그인했을 때만) | 드롭다운 항목 `Service` 더함 | TI-STN-05 1-2 | 반영 대기 TI-STN-05-R05 | T-IOS 단독 | O | 맞음 (기계 검사, 2026-12-08) |
| C10 | 3 [Delete] 삭제 제한 없음 | 선택한 계정에 자기 계정이 있거나 삭제 시 Service 계정이 남지 않으면 Confirm_015 없이 Alert 노출 : Alert_055, 하나도 지우지 않음 | - | TI-STN-05 3 | 반영 대기 TI-STN-05-R06, POL-ACC-002 규칙 9 ~ 11 | T-IOS 단독 | O | 맞음 (기계 검사, 2026-12-08) |
| C11 | [Generate] 난수 비밀번호 조건에 특수문자 언급 없음 | 특수문자는 넣지 않음 줄 더함 | - | TI-STN-05-01-P 4-2 · TI-STN-05-03-P/Case 1-3 (1-2) | 반영 대기 TI-STN-05-01-P-R01, POL-ACC-006 규칙 5 (DS-0053) | T-IOS 단독 | O | 맞음 (기계 검사, 2026-12-08) |
| C12 | 3 ID 입력 조건 "최소 글자 수: 4자", "4자 이상" | 글자 수 : 4 ~ 32자 | - | TI-STN-05-01-P 3 | 반영 대기 TI-STN-05-01-P-R02, POL-ACC-005 규칙 1 | T-IOS 단독 | O | 맞음 (기계 검사, 2026-12-08) |
| C13 | 3 Placeholder "Please enter your ID" | Placeholder : Please enter a valid ID (화면 글자 그대로) | - | TI-STN-05-01-P 3 | 반영 대기 TI-STN-05-01-P-R03 (요청자 답 Q5) | T-IOS 단독 | O | 맞음 (기계 검사, 2026-12-08) |
| C14 | 3-2 · Case 3-1 문구 "symbols (_ , -)" | symbols (_, -) | `… symbols (_ , -) are allowed.` → `… symbols (_, -) are allowed.` | TI-STN-05-01-P 3-2 · Case 3-1 | 반영 대기 TI-STN-05-01-P-R04 | T-IOS 단독 | - | 맞음 (오타, 2026-12-08) |
| C15 | 비밀번호 규칙 Tooltip 제목 "Password rules", 문구 마침표 없음 | Password Rules, 문구마다 마침표 (언어셋 LID-LOG-015 ~ 018) | `Password rules` → `Password Rules` · `8–64 characters are allowed` → `8–64 characters are allowed.` · `Letters (A-Z, a-z), numbers (0-9), and special characters are allowed` → `….` · `Case-sensitive` → `Case-sensitive.` | TI-STN-05-01-P/Case 6 (TI-STN-05-03-P/Case 1-3 1-1이 가리킴) | 반영 대기 TI-STN-05-01-P-R06 · TI-STN-05-03-P-R04 | T-IOS 단독 | - | 맞음 (기계 검사, 2026-12-08) |
| C16 | 2 User Type 라디오 User · Admin | User · Admin · Service (Service는 Service로 로그인했을 때만). Admin으로 로그인한 모습은 Case 7 | 라디오 `Service` 더함 | TI-STN-05-01-P 2 · Case 7 | 반영 대기 TI-STN-05-01-P-R05, POL-ACC-002 규칙 2 · 3 (DS-0052) | T-IOS 단독 | O | 맞음 (기계 검사, 2026-12-08) |
| C17 | 2 "[확인] 버튼" | 2 [OK] 버튼 (화면과 맞춤) | - | TI-STN-05-02-P 2 | 반영 대기 TI-STN-05-02-P-R02 | T-IOS 단독 | - | 맞음 (기계 검사, 2026-12-08) |
| C18 | 수정할 수 있는 계정 범위 없음, User Type 노출 항목 User · Admin | 보기 0 노출 조건: Admin은 다른 Admin · User 계정 수정 가능. 보기 1: Service 계정은 Service로 노출. 편집 1: 남은 Service 계정이 하나뿐이면 라디오 비활성. Case 3 더함 | Case 3 라디오 `Service` 더함 | TI-STN-05-03-P 보기 0 · 1, 편집 1, Case 3 | 반영 대기 TI-STN-05-03-P-R03, POL-ACC-001 규칙 7, POL-ACC-002 규칙 12 (DS-0054) | T-IOS 단독 | O | 맞음 (기계 검사, 2026-12-08) |
| C19 | 편집 3 비밀번호를 다시 정했을 때의 동작 없음 | 다음 로그인 시 Reset Initial Password Popup에서 변경, SMTP 연동 · Email이 있으면 새 비밀번호를 메일로 전송 | - | TI-STN-05-03-P 편집 3 | 반영 대기 TI-STN-05-03-P-R01, POL-ACC-003 규칙 6 · 7 | T-IOS 단독 | O | 맞음 (기계 검사, 2026-12-08) |
| C20 | 편집 7 [Save] 저장 뒤 동작이 Case 2 패널에만 있음, Modified Date/Time 갱신 없음 | 일반 정보 변경 시 Confirm_010 · 임시 비밀번호 변경 시 완료 Popup 분기를 7에 씀, 저장 완료 시 TI-STN-05 (2-1) Modified Date/Time 갱신 | - | TI-STN-05-03-P 편집 7 | 반영 대기 TI-STN-05-03-P-R02 | T-IOS 단독 | O | 맞음 (기계 검사, 2026-12-08) |
| C21 | 3-1 표출 예시 "Case 3" | 케이스 참고 : TI-STN-05-01-P/Case > Case 6 | - | TI-STN-05-01-P 3-1 | 1단계 찾은 고칠 점 (뒤 단계용 확인 항목 8) | T-IOS 단독 | - | 맞음 (기계 검사, 2026-12-08) |
| C22 | Case 1-3 패널 유효성 메시지 "Case 2", Tooltip 표출 예시 "Case 3", 안내 문구 참고 "Case 2" | Case 4 · Case 6 · Case 4 | - | TI-STN-05-03-P/Case 1-3 (1 · 1-1 · 1-4) | 1단계 찾은 고칠 점 (뒤 단계용 확인 항목 9) | T-IOS 단독 | - | 맞음 (기계 검사, 2026-12-08) |
| C23 | Copy Icon 설명 "[3] 영역" | (2) 영역 (임시 비밀번호 노출 필드 번호) | - | TI-STN-05-02-P/Case 1-2 (2-1) · TI-STN-05-03-P/Case 2 1-2 (2-1) | 1단계 찾은 고칠 점 (뒤 단계용 확인 항목 10) | T-IOS 단독 | - | 맞음 (기계 검사, 2026-12-08) |
| C24 | Case 3-2 제목 "ID 입력 형식이 유효하지 않을 경우" (3-1과 같음) | [Check ID] 버튼 선택 시 : 이미 등록된 ID인 경우 | - | TI-STN-05-01-P/Case 3-2 | 1단계 찾은 고칠 점 (뒤 단계용 확인 항목 11) | T-IOS 단독 | - | 맞음 (기계 검사, 2026-12-08) |
| C25 | Case 3-3 ID 검증 완료 예시 ID `see` (3자, 입력 조건 미만) | 같은 화면 Case 1-1의 ID `seegene1234` | Case 3-3 ID `see` → `seegene1234` | TI-STN-05-01-P/Case 3-3 | 1단계 찾은 고칠 점 (뒤 단계용 확인 항목 12), POL-ACC-005 규칙 1 | T-IOS 단독 | - | 맞음 (2026-12-08) → C29 |
| C26 | 공통 글자 규칙(대소문자 · 마침표) 적용 | 공통 글자 규칙(대소문자 · 마침표) 적용 | `ID rules` → `ID Rules` · `4–32 characters are allowed` → `4–32 characters are allowed.` · `Lowercase letters (a-z), numbers (0-9), and _, - are allowed` → `Lowercase letters (a-z), numbers (0-9), and _, - are allowed.` · `Case-insensitive (Uppercase will be auto-converted)` → `Case-insensitive (Uppercase will be auto-converted).` | TI-STN-05-01-P/Case 6 | Common UX 4장 공통 글자 규칙 | T-IOS 단독 | - | 맞음 (Common UX, 2026-12-08) |
| C27 | 공통 글자 규칙(대소문자 · 마침표) 적용 | 공통 글자 규칙(대소문자 · 마침표) 적용 | `Passwords are encrypted for security.` → `Passwords are encrypted for security` (Placeholder, 1단계 뒤 단계용 확인 항목 13) | TI-STN-05-03-P/Case 1-1 | Common UX 4장 공통 글자 규칙 | T-IOS 단독 | - | 맞음 (Common UX, 2026-12-08) |
| C28 | 목록 머리 Checkbox(전체 선택) 동작 정의 없음 | 2 동작에 「목록 머리 Checkbox 선택 시 지금 페이지의 행만 모두 선택」 더함 | - | TI-STN-05 2 | Q5의 답 | T-IOS 단독 | O | 맞음 (2026-12-08) |
| C29 | 기존 원본 Case 3-3 · Case 4는 ID 검증 완료 때 입력란 테두리 초록(#00A63E), tobe는 Text Input Complete(회색 테두리)로 그림. 디스크립션에 검증 완료 표시 없음 | 3-2 동작에 「아이디 유효성 검증을 완료한 경우 ID 입력란 테두리를 초록색으로 표시하고 안내 문구 노출」 더함. Case 3-3 · Case 4 ID 입력란 테두리를 초록(#00A63E)으로 (Text Input에 검증 완료 Variant가 없어 Complete 인스턴스 테두리 색을 덮어씀). Case 1-1 · 3-3 · 4 · 5의 안내 문구 This username is available.가 Complete 상태에서 투명(Message 불투명도 0)이라 보이지 않던 것을 보이게 함 | - | TI-STN-05-01-P 3-2 · Case 1-1 · 3-3 · 4 · 5 | C25 확인 때 정다예 요청 (2026-12-08, 「검증 완료 시 필드창 초록색 효과 및 메시지 노출 내용 반영 필요」) | T-IOS 단독 | O | 맞음 (2026-12-08) |
| C30 | 편집 1 User Type 단일 선택 User 또는 Admin | 편집 1 동작에 「Service로 로그인 시 Service도 노출, User · Admin · Service 중 1개 선택」 더함. 화면에는 그리지 않음 | - | TI-STN-05-03-P 편집 1 | Q3의 답 | T-IOS 단독 | O | 맞음 (2026-12-08) |
| C31 | 편집 5-1 내용 「SMTP 설정 여부에 따라 다른 문구 노출」만 있음 | SMTP 미설정 시 문구(SMTP setup required to auto-send temporary passwords to this email.)를 디스크립션에 씀 | - | TI-STN-05-03-P 편집 5-1 | Q4의 답 | T-IOS 단독 | - | 맞음 (2026-12-08) |
| C32 | Case 2 1-2 번호 표시 1 · 2 · 2-1 · 2-2 · 3 · 4 (4는 디스크립션 없음), 설명 글 타이틀 Temporary Password Issued · 내용 The temporary password for this user has been successfully generated · 2-2 Copy the generated password and send it to the user. | 번호 표시 4 지움(정다예가 Figma에서), 설명 글을 화면 글자에 맞춤: 타이틀 Password Updated · 내용 The password has been successfully updated. Please copy the generated password and deliver it to the user manually. · 2-2 Once this window is closed, the temporary password cannot be displayed again. | - | TI-STN-05-03-P/Case 2 1-2 | Q6의 답 | T-IOS 단독 | - | 맞음 (2026-12-08) |

## 검토 질의

## 언어셋

| 변경 상태 | CID · 출처 | Language ID | English (변경은 변경 전 → 변경 후) | 번역 대상 (O / - 이유) | 언어셋 DB 대조 |
| --- | --- | --- | --- | --- | --- |
| 신규 | TI-STN-05 화면 2 | LID-IVT-151 | {n} items | O | 있음 |
| 신규 | TI-STN-05 디스크립션 2 · 케이스 Case 2-1 | LID-STN-015 | No results found. | O | 있음 |
| 신규 | TI-STN-05 디스크립션 1-2 · 화면 2-1, TI-STN-05-01-P 화면 2, TI-STN-05-03-P 케이스 Case 3-1 · 3-2 | LID-STN-490 | Service | O | 없음 |
| 신규 | TI-STN-05-01-P 케이스 Case 6 | LID-LOG-015 · LID-LOG-016 · LID-LOG-017 · LID-LOG-018 | Password Rules · 8–64 characters are allowed. · Letters (A-Z, a-z), numbers (0-9), and special characters are allowed. · Case-sensitive. (바뀌기 전 표기가 메뉴 파일에 없음) | O | 있음 |
| 변경 | TI-STN-05-01-P 디스크립션 3-2 · 케이스 Case 3-1 | LID-STN-089 | Only 4-32 characters with lowercase letters, numbers, and symbols (_ , -) are allowed. → Only 4-32 characters with lowercase letters, numbers, and symbols (_, -) are allowed. (표기 규칙) | O | 없음 (표기 규칙, 그 줄을 고침) |
| 변경 | TI-STN-05-01-P 케이스 Case 6 | LID-STN-084 | ID rules → ID Rules (표기 규칙) | O | 없음 (표기 규칙, 그 줄을 고침) |
| 변경 | TI-STN-05-01-P 케이스 Case 6 | LID-STN-085 | 4–32 characters are allowed → 4–32 characters are allowed. (표기 규칙) | O | 없음 (표기 규칙, 그 줄을 고침) |
| 변경 | TI-STN-05-01-P 케이스 Case 6 | LID-STN-086 | Lowercase letters (a-z), numbers (0-9), and _, - are allowed → Lowercase letters (a-z), numbers (0-9), and _, - are allowed. (표기 규칙) | O | 없음 (표기 규칙, 그 줄을 고침) |
| 변경 | TI-STN-05-01-P 케이스 Case 6 | LID-STN-087 | Case-insensitive (Uppercase will be auto-converted) → Case-insensitive (Uppercase will be auto-converted). (표기 규칙) | O | 없음 (표기 규칙, 그 줄을 고침) |
| 변경 | TI-STN-05-03-P 화면 1 · 디스크립션 1 · 케이스 Case 1-1 · 3-1 | LID-STN-296 | Passwords are encrypted for security. → Passwords are encrypted for security (표기 규칙) | O | 없음 (표기 규칙, 그 줄을 고침) |
| DB 맞춤 (추가) | TI-STN-05-01-P 화면 6 · 디스크립션 6 (Placeholder) | LID-STN-491 | Please enter a valid email address | O | 없음 (마침표 있는 LID-CPW-009는 오류 문구로 같은 화면에 있어 고치지 않음) |
| DB 맞춤 (추가) | TI-STN-05-02-P 케이스 Case 1-3 (Popup 타이틀) | LID-STN-492 | Account Created (Email Delivery Failed) | O | 없음 (Q23 답: 다른 글자) |
| DB 맞춤 (추가) | TI-STN-05-03-P 케이스 Case 2 1-3 (Popup 타이틀) | LID-STN-493 | Password Updated (Email Delivery Failed) | O | 없음 (Q23 답: 다른 글자) |
| DB 맞춤 (CID 추가) | TI-STN-05 | LID-STN-006 | 1개 (Items, Q22 답: 화면 글자로 — 이 메뉴 파일의 삭제 줄을 다시 씀) | DB 그대로 | 있음 |
| DB 맞춤 (CID 추가) | TI-STN-05-01-P | LID-STN-011 | 1개 | DB 그대로 | 있음 |
| DB 맞춤 (CID 추가) | TI-STN-05-03-P | LID-STN-282 · LID-STN-093 · LID-STN-011 | 3개 | DB 그대로 | 있음 |
| DB 맞춤 (제거) | TI-STN-05 (DB 비고: 테이블 컬럼) | LID-STN-012 | Details | - (제거) | 있음 |
| DB 맞춤 (제거) | TI-STN-05 (DB 비고: 목록 개수, Q22 답) | LID-EVT-044 | {N} of {M} Items | - (제거) | 있음 |
| DB 맞춤 (제거) | TI-STN-05-02-P · TI-STN-05-03-P (DB 비고: 메일 전송 실패 소제목, Q23 답) | LID-STN-288 | Email Delivery Failed | - (제거) | 있음 |
| DB 맞춤 (제거) | TI-STN-05-02-P (DB 비고: 필드 레이블 · 완료 Popup 비밀번호 표시 · 복사 완료 표시 · 임시 비밀번호 메일 제목 · 본문 · 하단, 메일 프레임은 tobe에 옮기지 않음 — 1단계 Q9) | LID-LOG-003 · LID-STN-093 · LID-LOG-005 · LID-STN-103 · LID-STN-291 · LID-STN-292 · LID-STN-293 · LID-STN-294 · LID-STN-295 · LID-LOG-009 | 10개 | - (제거) | 있음 |
| DB 맞춤 (제거) | TI-STN-05-03-P (DB 비고: 복사 완료 표시) | LID-STN-103 | Copied! | - (제거) | 있음 |

- 화면 MD 표를 고친 것 (화면은 그대로): TI-STN-05 표에 빠진 목록 컬럼 `User ID`(LID-STN-073) 줄을 더함. TI-STN-05-02-P Case 1-3 본문 두 줄을 한 줄로 합침 — 화면은 한 글 상자(두 문단)이고 언어셋 DB LID-STN-289와 같은 글
- 요청자 확인 Q22 ~ Q24 답대로 정리함: `Items`는 화면 글자로(LID-STN-006), 메일 전송 실패 타이틀은 다른 글자(새 줄 2), TI-STN-05-03-P 표에 비밀번호 Tooltip 4줄(LID-LOG-015 ~ 018)을 더함

**새로 넣을 줄**

| English | Type | German | Portuguese | Spanish | Italian | French | 검증 상태 | 가장 긴 언어 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Service | txt | Service | Serviço | Servicio | Servizio | Service | AI 번역 | ES · IT |
| Please enter a valid email address | txt | Bitte geben Sie eine gültige E-Mail-Adresse ein | Insira um endereço de e-mail válido | Introduzca una dirección de correo electrónico válida | Inserisci un indirizzo e-mail valido | Veuillez saisir une adresse e-mail valide | AI 번역 | ES |
| Account Created (Email Delivery Failed) | title | Konto erstellt (E-Mail-Versand fehlgeschlagen) | Conta Criada (Falha no Envio do E-mail) | Cuenta Creada (Error en el Envío del Correo Electrónico) | Account Creato (Invio E-mail Non Riuscito) | Compte créé (Échec de l'envoi de l'e-mail) | AI 번역 | ES |
| Password Updated (Email Delivery Failed) | title | Passwort aktualisiert (E-Mail-Versand fehlgeschlagen) | Senha Atualizada (Falha no Envio do E-mail) | Contraseña Actualizada (Error en el Envío del Correo Electrónico) | Password Aggiornata (Invio E-mail Non Riuscito) | Mot de passe mis à jour (Échec de l'envoi de l'e-mail) | AI 번역 | ES |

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
| Q22 | 2026-12-08 | 4단계 · 절차 4 (글자를 서로 대어 고름) | 목록 개수 표기: 화면 `Items` + 개수 ↔ 언어셋 DB `{N} of {M} Items` (LID-EVT-044, 이 메뉴의 `Items` LID-STN-006은 삭제로 바뀜) | TI-STN-05 2 |  | 화면 글자로 (Items, Common UX COMM-5-g) (정다예, 2026-12-08) |
| Q23 | 2026-12-08 | 4단계 · 절차 4 (글자를 서로 대어 고름) | 메일 전송 실패 Popup 타이틀: 화면 `Account Created (Email Delivery Failed)` · `Password Updated (Email Delivery Failed)` ↔ 언어셋 DB 두 줄 (LID-STN-286 · LID-STN-299 + LID-STN-288 `Email Delivery Failed`) | TI-STN-05-02-P/Case 1-3, TI-STN-05-03-P/Case 2 1-3 |  | 다른 글자 (타이틀 한 줄로 새로 넣음) (정다예, 2026-12-08) |
| Q24 | 2026-12-08 | 4단계 · 절차 4 (변경 상태 가리기) | 비밀번호 규칙 Tooltip 4줄(LID-LOG-015 ~ 018)은 언어셋 DB CID에 TI-STN-05-03-P가 있으나 이 화면 표기 글자 표에 없음 (Case 1-3 (1-1)이 TI-STN-05-01-P Case 6을 가리킴) | TI-STN-05-03-P/Case 1-3 (1-1) |  | TI-STN-05-03-P 표에 더함 (정다예, 2026-12-08) |

## 이 작업의 논의 대상

| 논의 대상 | 상태 (논의 중 / 결정) | 내용 한 줄 | 5단계 반영 |
| --- | --- | --- | --- |
| DS-0052 | 종료 | 계정 만들기 User Type: Service는 Service · Admin · User, Admin은 Admin · User (POL-ACC-002 규칙 2 · 3) | 정책서 POL-ACC-002 규칙 2 · 3 고침 (2026-12-08) |
| DS-0053 | 종료 | [Generate] 난수 비밀번호에 특수문자를 넣지 않음 (POL-ACC-006 규칙 5) | 정책서 POL-ACC-006 규칙 5 고침 (2026-12-08) |
| DS-0054 | 종료 | 마지막 Service 계정의 User Type은 바꿀 수 없음 (POL-ACC-002 규칙 12 더함) | 정책서 POL-ACC-002 규칙 12 더함 (2026-12-08) · 후속 확인 필요 (CA-0003) |

## 이 작업이 남긴 것

- 다른 화면의 반영 대기 항목:
- 고친 카탈로그 줄:
