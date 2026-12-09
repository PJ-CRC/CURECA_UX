---
status: 진행 중            # 진행 중 | 끝남 | 멈춤
requester: 서보경
menu: Setting · SMTP Setting (STN)
cids: [TI-STN-06]
policies: []
cid_system:
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4773-305017 (UX AI TEST 「SMTP Setting_tobe(작업중)」 페이지)
test: false
basis_start: 2026-12-02 16:59 · history b13382f63
basis: 2026-12-09 17:47 · history 5980ec30f
basis_versions:
  rules: CURECA 작업규칙 @2026-12-07 13:28
  policy: CURECA 정책서 @2026-12-09 16:59
  glossary: 기준데이터 @2026-12-09 16:59
  screens: 화면 정의서 @2026-12-09 17:42
  common_ux: Common UX (common-ux/comm-index.md) @2026-12-09 14:23
started: 2026-12-02
---
# 작업 기록: SMTP Setting 화면을 SMTP Setting_asis 기준으로 SMTP Setting_tobe 페이지에 다시 그림

## 단계

| 단계 | 끝낸 날 | 마침 점검 | 남긴 것 |
| --- | --- | --- | --- |
| 1. 시작 · 요건 정의 | 2026-12-02 | 요청자 확인 (2026-12-02) | 겹치는 다른 작업: 없음 |
| 2. 근거 · 분석 | 2026-12-02 | 물을 것 없음 | 질문 대기 Q1 ~ Q4, 변경 확인 C1, 정책 수정 범위 없음 |
| 3. 화면 설계 | 2026-12-07 | 기계 검사 통과 (2026-12-07) | 화면 MD `screens/tobe/setting/TI-STN-06.md`, Figma 섹션 TI-STN-06, 질문 대기 Q1 ~ Q10 · 변경 확인 C1 · C2 (C3은 기계 검사로 확인) |
| 4. 수정 · 확인 | 2026-12-09 | 통과 (2026-12-09) | UX 확정 (2026-12-09) · 내부 검토 반영 (2026-12-09 정다예 확정, Workbench 요청 R018, 고객 UX 검토 기록 없음) · UI 확정 해당 없음 (UI 작업 대상 아님, 2026-12-09 정다예) |
| 5. 완료 | | | |

이어서 작업할 곳: 4단계 · 절차 1 마침 — 사용자 확인 목록 Q1 ~ Q10 · C1 ~ C7 모두 반영함, 기계 검사 통과 (2026-12-09), 기획 진행 표시는 케이스 3이라 바꾸지 않음. 절차 3 「최종으로 UX 확정을 하시겠습니까?」(요청자 확인 5)와 UI 작업 줄(요청자 확인 6)을 물음, 답 기다림(Workbench 요청 R018 「보류」). 확정이면 기계 검사 다시 묻지 않음(그 뒤 고친 화면 없음) → 순서 4 ~ 8 (다시 읽을 곳: flow/4-revise-verify.md 절차 3 순서 4 ~ 8 · 절차 4 / reference-rules/description.md 5절 "업데이트 메모" 케이스 3 / 작업 기록 "변경 확인" · "요건 목록" 요건 1 · "요청자 확인" 5 · 6)

## 요청

- 요청 글: "SMTP setting 메뉴 옮겨주되, 2단계까지하고 멈춰줘 / 이전 작업페이지: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-595084" (링크 = 같은 파일 「SMTP Setting_asis(작업중)」 페이지)
- 출처: Workbench 요청 R009 (서보경, 2026-12-02 16:57). 요청 페이지 「SMTP Setting_tobe(작업중)」
- 진행 범위: 요청 글대로 2단계(근거 · 분석)까지 하고 멈춤
- 공유 파일 없음

## 요건 목록

### 요건 1. SMTP Setting 화면을 「SMTP Setting_asis(작업중)」 기준으로 「SMTP Setting_tobe(작업중)」 페이지에 다시 그림
- 요청 상태: 최초
- 경로 분기 기준 (근거) · 읽는 강도: 8 옮겨 다시 그림 (케이스 3) (요청 글 "옮겨주되", 바꾸는 요건 없음) · 케이스 3 (다시 그리기)
- 지나가는 단계: 1 → 2 → 3 → 4 → 5
- UI 작업: 대상 아님 (2026-12-09 확정, 정다예. 처음 값과 같음)

| 대상 화면 | 케이스 | 작업 대상 | 근거 |
| --- | --- | --- | --- |
| SMTP Setting (TI-STN-06) | 3 | O | |

- 짝 화면: IA 짝 CID 없음, asis 화면 MD `tl_relation: 단독` (디스크립션 0 "T-IOS 시스템 전용 메뉴")
- 케이스: `screens/tobe/setting/`에 To-Be 화면 MD가 없어 케이스 3. 작업방 「SMTP Setting_tobe(작업중)」 페이지는 비어 있음(catalog)

### 찾았지만 대상 아님

| 찾은 화면 (CID) | 찾은 법 (말 · 번호 · CID) | 대상이 아닌 이유 |
| --- | --- | --- |
| Create New User (TI-STN-05-01-P) | 호출 관계 (asis 화면 MD "호출되는 곳"), 같은 글자 SMTP | SMTP 설정 여부로 안내 문구 케이스를 나눌 뿐(Case 2), 옮겨 다시 그려도 그 조건 · 문구는 바뀌지 않음 |
| Account Created (TI-STN-05-02-P) | 호출 관계, 같은 글자 SMTP | SMTP 연동 · 메일 전송 결과로 팝업 케이스를 나눌 뿐(Case 1), 옮겨 다시 그려도 바뀌지 않음 |
| User Details (TI-STN-05-03-P) | 같은 글자 SMTP | SMTP 미설정 안내 문구를 쓸 뿐, 옮겨 다시 그려도 바뀌지 않음 |

### 영향 화면

| 화면 (CID) | 작성자 | 영향 (화면 변경 / 디스크립션 변경 / 확인 필요) | 무엇 때문 (요건 번호 · 정책) | 찾은 곳 (1단계 글자 · Common UX 번호 · 호출 관계 / 2단계 정책) | 처리 (반영 대기 항목 ID) |
| --- | --- | --- | --- | --- | --- |

- 1단계: 글자 · Common UX 번호 · 호출 관계로 찾은 다른 메뉴 화면 없음

작업이 지나가는 단계: 1 → 2 → 3 → 4 → 5 (이번 요청은 2단계까지)

## 읽은 화면

| 화면 (CID) | 읽은 것 (화면 MD / 기획 프레임 / 케이스 프레임 / 호출 화면) | Figma 링크 |
| --- | --- | --- |
| SMTP Setting (TI-STN-06) | 화면 MD (asis, 2026-11-26 추출, 케이스 절: `TI-STN-06/Case` Case 1 두 개 (SMTP 계정 불일치 · SMTP 사용 여부 Disable), 참조 섹션 없음) | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-595093 |

- 1단계 읽기는 asis 화면 MD로만 함(케이스 3 (이행 기간) 1). 호출하는 것은 Confirm_010(5 [Save])이라 화면 MD가 없음. 카탈로그 · Common UX는 2 · 3단계에서 읽음
- Module · Unit 이름: 화면에 Module · Unit 이름 · 구성이 없음 (`glossary/modules.csv` 대조 해당 없음)
- To-Be 화면 MD 빈 틀: `screens/tobe/setting/TI-STN-06.md`를 `templates/screen.md` 빈 틀로 만듦 (2026-12-02)

## 뒤 단계용 확인 항목(claude)

| # | 무엇 (절차 4번 순서 3 "뒤 단계로 넘김"의 1 ~ 5) | 관련된 곳 (CID · 디스크립션 번호) | 넘기는 곳 (2단계 / 3단계) | 이어진 번호 (Q · C · 논의 대상 ID / 근거로 풀림) |
| --- | --- | --- | --- | --- |
| 1 | 1. 기능 정의가 안 된 요소: Password 칸의 눈 아이콘(Interface/Eye_Slash_Outlined) 동작(보이기 · 숨기기)이 디스크립션에 없음 | TI-STN-06 #3 | 3단계 질문 대기 | 근거로 풀림 (COMM-5-t Password Input: 보기 버튼 상시 노출, 선택 시 표시 · 다시 선택 시 마스킹) |
| 2 | 1. 기능 정의가 안 된 요소: [Verify] 성공 문구(`User ID and Password verified successfully.`)가 User ID · Password를 다시 바꾸면 사라지는지, 처음 들어왔을 때 보이는지가 없음 | TI-STN-06 #3-1 | 3단계 질문 대기 | Q5 |
| 3 | 1. 기능 정의가 안 된 요소: Authentication Status가 Disable일 때 User ID · Password 칸이 비활성인지 없음 (케이스는 Use SMTP Feature Disable일 때 Password · Verify만 `Disabled 상태`) | TI-STN-06 #3 · Case 1 (Disable) | 3단계 질문 대기 | Q6 |
| 4 | 2. Alert · Confirm 보완 필요 지점: 값을 바꾼 뒤 [Save] 없이 다른 메뉴로 나갈 때 묻는지 없음 | TI-STN-06 #5 | 2단계 | Q2 |
| 7 | 3. 이번에 넣기로 한 `대기 (확인 필요)` 항목: TI-STN-06-R03 Port Number 입력 조건 (요청자 확인 3 "반영") | TI-STN-06 #2 | 2단계 | Q4 |
| 8 | 3. 이번에 넣기로 한 항목: TI-STN-06-R02 Use SMTP Feature를 Disable로 바꿨을 때 저장 방식 (PD-0002 팀 논의, 요청자 확인 2 "3단계 질문 대기") | TI-STN-06 #1 · #5 | 3단계 질문 대기 | Q1 |
| 5 | 5. 대상 화면에서 찾은 고칠 점: 케이스 프레임 맨 위 항목 이름 `Use SMTP Settings` → `Use SMTP Feature` (기획 화면 · 디스크립션 1과 다름) | TI-STN-06/Case Case 1 (Disable) | 3단계 | C3 |
| 9 | 3. 이번에 넣기로 한 항목: TI-STN-06-R01 SMTP Server 예시 값을 무엇으로 바꿀지 (요청자 확인 1 "3단계에서 질문할 수 있게", 안: `smtp.example.com` / `192.168.0.100` / 바꾸지 않음) | TI-STN-06 #2 | 3단계 질문 대기 | Q7 |
| 6 | 5. 대상 화면에서 찾은 고칠 점: 원본 케이스 프레임에 `Case 1.`이 두 번 있음 (SMTP 계정 불일치 · SMTP 사용 여부 Disable). 번호를 어떻게 둘지는 3단계 케이스 3 규칙대로 | TI-STN-06/Case | 3단계 | C2 |

## 대상 화면의 반영 대기 항목

| 묶음 (근거) | 화면 (CID) | 항목 ID | 변경 전 | 변경 후 | 반영 / 이번엔 안 함 / 제외 (바꾸지 않음) |
| --- | --- | --- | --- | --- | --- |
| 1 화면 예시 값 (화면) | SMTP Setting (TI-STN-06) | TI-STN-06-R01 | SMTP Server 예시 값이 파일 경로("\\192.168.0.100\data\csv") | 서버 주소 예시로 (예: smtp.example.com) | 제외 (2026-12-09, 바꾸지 않음 — Q7 답: 개발 쪽에서 확인 후 대응) |
| 2 Disable 저장 방식 (PD-0002, POL-SYS-003 규칙 4) | SMTP Setting (TI-STN-06) | TI-STN-06-R02 | 5 Use SMTP Feature를 Enable에서 Disable로 바꿔 저장하는 경우 [Save]가 비활성화되어 끌 수 없음 | 팀 논의 후 정함 | 반영 (2026-12-02, 요청자 확인 2: 3단계 질문 대기로 그림) |
| 3 무엇으로 바꿀지 아직 정해지지 않은 항목 (헌법 8조) | SMTP Setting (TI-STN-06) | TI-STN-06-R03 | 2 "입력 조건 없음" (Port Number 형식) | 숫자만 등 조건 확인 | 제외 (2026-12-09, 바꾸지 않음 — Q4 답: 개발 쪽에서 확인 후 대응) |

- 묶음 1 · 2는 "변경 후"에 바뀔 글 · 동작이 정해져 있지 않아 항목으로 꺼내 안을 붙여 물음(요청자 확인 1 · 2)
- 묶음 3(`대기 (확인 필요)`)은 정책 · 기준데이터로 풀릴 수 있어, "반영"이면 2단계로 넘김(요청자 확인 3)

## 근거
<!-- 2단계. 틀은 flow/2-evidence.md "작업 기록에 쓰는 것"의 "근거 틀" -->

- 요건 1 읽는 강도: 케이스 3 (다시 그리기). 정책 찾는 길 ① ~ ⑤: ① 정책 `cids`에 TI-STN-06 → POL-SYS-003 / ② asis 머리말 `policies` 비어 있음 / ③ 본문 · 반영 대기 줄 → POL-SYS-003 · POL-ACC-002 · PD-0002 / ④ POL-SYS-003이 가리킴 → POL-ACC-002, `policy/permission-matrix.csv` / ⑤ 화면에 Module 없음
- 논의 대상: `discussions/`에 POL-SYS-003 · POL-ACC-002 · TI-STN-06이 걸린 항목 없음. 옛 협의 대기 `old-pending/PD-0002.md`(상태 대기, 결과 없음)만 걸림(정해지지 않았는지 확인용으로 읽음)
- asis 화면 MD에 `basis` 없음 → basis 뒤 바뀐 정책 확인 해당 없음
- L-IOS Client Mode: T-IOS 단독 화면이라 `client-mode-matrix.csv` 해당 없음

**읽은 자료 목록**

| 요건 | 종류 | 자료 (ID · 파일) | 연결 근거 (왜 이 요건과 관련 있나) | 설계에 씀 (O / -) | 쓰는 화면 · 요소 | 설계에 쓸 규칙 (번호 · 문장, `-`면 쓰지 않는 이유) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 정책 | POL-SYS-003 SMTP 연동 | 정책 `cids`에 TI-STN-06이 있음 | O | SMTP Setting (TI-STN-06) 0 · 1 · 3 · 3-1 · 4 · 5 | 정의: "계정 생성·정보 수정 때 안내 메일을 보내기 위한 메일 서버 연동 설정 (T-IOS 전용)" / 규칙 1: "Use SMTP Feature의 기본값은 Disable임. Disable이면 안내 메일을 보내지 않음" / 규칙 2: "Authentication Status의 기본값은 Disable이며, Enable일 때 User ID와 Password를 [Verify]로 확인함" / 규칙 3: "Security Method는 None, STARTTLS, SSL/TLS 중 하나이며 기본값은 None임" / 규칙 4: "Use SMTP Feature가 Enable이고 바뀐 값이 있을 때 [Save]가 활성화됨. 인증이 맞지 않으면 저장할 수 없음. Disable로 바꿨을 때의 저장 방식은 팀 논의 중 (PD-0002)" / 규칙 5: "설정은 User Type이 Service 또는 Admin일 때 바꿀 수 있음" |
| 1 | 정책 | POL-ACC-002 계정 생성 | POL-SYS-003 규칙 1이 가리킴, asis 화면 MD "관련 정책" | O | SMTP Setting (TI-STN-06) 0 정의 | 규칙 7: "SMTP가 연동되어 있고 Email을 입력했으면 임시 비밀번호를 그 이메일로 보냄. SMTP가 연동되지 않았거나 Email이 없거나 메일 전송에 실패하면 다른 안내를 보여 줌" |
| 1 | 정책 | POL-SYS-002 | Alert 카탈로그 Confirm_016을 쓰는 같은 Setting 메뉴 정책 (뒤 단계용 확인 항목 4를 찾다 읽음) | - | | (TI-STN-06에 걸린 정책이 아님. Q2 질문의 참고로만 씀: 규칙 5 "고친 내용은 [Save]를 눌러야 반영되며, 저장하지 않고 화면을 떠나면 Confirm_016을 보여 줌") |
| 1 | 기준데이터 | `policy/permission-matrix.csv` Setting · SMTP Setting · All 줄 | POL-SYS-003 `data`, IA Lv.2 SMTP Setting | O | SMTP Setting (TI-STN-06) 0 User Type | Service O · Admin O · User X, 제품 제한 "T-IOS만" (2026-10-30 결정, 확정). asis `user_type: [Service, Admin]`과 같음 |
| 1 | Alert | Confirm_010 (`alert/alert-catalog.csv`) | 디스크립션 5 · POL-SYS-003 `alerts`, 사용 화면에 TI-STN-06 있음 | O | SMTP Setting (TI-STN-06) 5 [Save] | Confirm · Progress, "Would you like to save?", OK / Close. "OK 선택 시 → 데이터 저장 & Alert_017 노출 / Close 선택 시 → 해당 Alert 닫힘" |
| 1 | Alert | Alert_017 (`alert/alert-catalog.csv`) | Confirm_010 버튼 동작이 가리킴 | O | SMTP Setting (TI-STN-06) 5 [Save] → Confirm_010 OK 뒤 | Alert · Done, "The save is complete.", OK. "OK 선택 시 → 해당 Alert 닫힘" (사용 화면 칸에 TI-STN-06이 없음 → 5단계 카탈로그 정리 때 더함) |
| 1 | Alert | Confirm_016 (`alert/alert-catalog.csv`) | 뒤 단계용 확인 항목 4 (저장하지 않고 메뉴 이탈) | O | SMTP Setting (TI-STN-06) Q2 답이 "넣음"이면 | Confirm · Warning, 발생 조건 "수정한 내역을 저장하지 않고 메뉴를 이탈할 경우", "Leave without saving?" / "If you leave this page, your changes will be lost.", Leave / Cancel. "Leave 선택 시 → 클릭한 메뉴로 이동 / Cancel 선택 시 → 해당 Alert 닫힘" |
| 1 | 논의 대상 | PD-0002 (`old-pending/PD-0002.md`, 대기) | 반영 대기 TI-STN-06-R02 · POL-SYS-003 규칙 4 | O | SMTP Setting (TI-STN-06) 1 · 5 | 정해지지 않음 → Q1. 안 (가) "Disable로 바꾸는 순간 자동 저장해 SMTP를 끔" / (나) "Disable로 바꾼 것도 변경으로 보고 [Save]를 활성화해 저장" |
| 1 | Common UX | COMM-5-t Type 1 Box Input | 정책 · 기준데이터가 없는 입력 칸 (SMTP Server · Port Number · User ID) | O | SMTP Setting (TI-STN-06) 2 · 3 | 조건: "필요 시 글자 수 제한 표기(byte)와 함께 사용, Max 값은 SB 정의" · "오류 메시지는 SB 정의" · "검증이 필요한 필드는 검증 완료 후 다시 선택 시 입력값 초기화 가능(화면별 SB 정의)" / 동작: 입력 필드 "선택 시 Focused, 입력 시 Typing, 입력 후 다른 곳 선택 시 Complete", 지우기 버튼 "선택 시 입력값 삭제" |
| 1 | Common UX | COMM-5-t Password Input | 정책 · 기준데이터가 없는 Password 칸 (뒤 단계용 확인 항목 1) | O | SMTP Setting (TI-STN-06) 3 Password | 조건: "입력값은 마스킹(●) 처리, 보기 버튼과 함께 사용" · "보기 버튼은 상시 노출" · "글자 수 Max 값은 SB 정의" / 동작: 보기 버튼 "선택 시 입력값 표시 · 다시 선택 시 마스킹" |
| 1 | Common UX | COMM-5-w Type 1 Input Validation | Port Number 입력 조건 (반영 대기 R03) | O | SMTP Setting (TI-STN-06) 2 Port Number | 조건: "검사 항목: 미입력, 숫자/문자 구분, 입력 형식" · "오류 시 Error 상태 표시(필수) + 오류 메시지 노출(선택)" |
| 1 | Common UX | COMM-5-w Type 2 API Validation | [Verify] 결과 안내 (정책에 표시 방식 없음) | O | SMTP Setting (TI-STN-06) 3-1 [Verify] | 조건: "결과 성공: 완료 토스트 메시지 노출 (COMM-5-u Toast)" · "결과 오류: Alert, Confirm 등 오류에 따른 결과 메시지 노출 (COMM-5-m Popup)" → 기존과 달라 Q3 |
| 1 | 기준데이터 | `glossary/terms.csv` · `glossary/glossary.md` 표기 규칙 | 용어 대조 (절차 5번 순서 3) | O | 아래 "용어 목록" | 아래 "용어 목록" |
| 1 | 기준데이터 | `glossary/status-values.csv` · `module-units.csv` | 용어 대조 | - | | (화면에 상태값 · Module · Unit 이름 없음) |
| 1 | Common UX | COMM-5-q Type 2 Radio Button (3단계에서 추가) | 하나만 고르는 선택지 (Use SMTP Feature · Authentication Status · Encryption) | O | SMTP Setting (TI-STN-06) 1 · 3 · 4 | 정의: "선택지를 모두 펼쳐 보여 주고, 두 개 이상의 항목 중 하나만 선택할 때 사용" |
| 1 | Common UX | COMM-5-i Type 1 Info Box (3단계에서 추가) | [Verify] 결과 안내 문구 상자 (화면 안 안내 문구 + 상태 아이콘) | O | SMTP Setting (TI-STN-06) 3 · Case 1 | 정의: "화면 안에 안내 문구를 표시할 때 사용하는 박스" / 조건: "필요 시 문구 앞에 상태 아이콘 표시(상황에 맞는 아이콘 선택)". Variant는 Type=Default 하나 → Q9 |
| 1 | Common UX | COMM-5-c Type 1 Square Button (3단계에서 추가) | [Verify] · [Save] 버튼 | O | SMTP Setting (TI-STN-06) 3-1 · 5 | Filled = 화면의 주요 작업(Save), Outlined = 보조 작업. 화면 하단 버튼 줄 L |

**관련 자료 없는 영역 · 요소**

| 화면 · 영역 · 요소 | 없는 것 (정책 / 기준데이터) | Common UX Type (COMM 번호 / 없음) | 2단계 처리 (C 번호 · Q 번호 / 3단계 요소 결정으로) |
| --- | --- | --- | --- |
| SMTP Setting (TI-STN-06) #2 SMTP Server 입력 칸 | 정책 · 기준데이터 (입력 조건 · 예시 값) | COMM-5-t Type 1 Box Input | 3단계 요소 결정으로 (예시 값은 뒤 단계용 확인 항목 9 → 3단계 질문 대기) |
| SMTP Setting (TI-STN-06) #2 Port Number 입력 칸 | 정책 · 기준데이터 (입력 조건) | COMM-5-t Type 1 Box Input, COMM-5-w Type 1 Input Validation | Q4 |
| SMTP Setting (TI-STN-06) #3 User ID 입력 칸 | 정책 · 기준데이터 (입력 조건) | COMM-5-t Type 1 Box Input | 3단계 요소 결정으로 |
| SMTP Setting (TI-STN-06) #3 Password 입력 칸 · 보기 버튼 | 정책 · 기준데이터 | COMM-5-t Password Input | 3단계 요소 결정으로 (보기 버튼 동작은 Common UX 조건대로, 뒤 단계용 확인 항목 1 근거로 풀림) |
| SMTP Setting (TI-STN-06) #3-1 [Verify] 결과 안내 | 정책 (POL-SYS-003 규칙 2는 [Verify]로 확인함만 정함, 결과 표시 방식 없음) | COMM-5-w Type 2 API Validation | Q3 |
| SMTP Setting (TI-STN-06) #5 저장하지 않고 화면을 떠날 때 | 정책 (POL-SYS-003에 없음, Alert 카탈로그에 Confirm_016은 있음) | 없음 | Q2 |

**대조**

| 요건 · 화면 · 요소 | 결과 | 근거 | 다음 |
| --- | --- | --- | --- |
| 요건 1 · TI-STN-06 #0 정의 · User Type | 정책에 있음 | POL-SYS-003 정의 · 규칙 5, POL-ACC-002 규칙 7, permission-matrix SMTP Setting 줄 (asis `user_type` 같음) | 3단계에서 정책 ID로 이음 |
| 요건 1 · TI-STN-06 #1 Use SMTP Feature (기본 Disable, 단일 선택) | 정책에 있음 | POL-SYS-003 규칙 1 | 3단계에서 정책 ID로 이음 |
| 요건 1 · TI-STN-06 #1 · #5 Disable로 바꿨을 때 저장 방식 | 논의 대상에 이미 있음 | PD-0002 (대기, 결정 없음), POL-SYS-003 규칙 4, 반영 대기 TI-STN-06-R02 | Q1 |
| 요건 1 · TI-STN-06 #2 Port Number 입력 조건 | 정책에 없음 (이 화면만 바뀜, 논의 대상 만들지 않고 질문 대기로) | 반영 대기 TI-STN-06-R03, COMM-5-w Type 1 | Q4 |
| 요건 1 · TI-STN-06 #3 Authentication Status (기본 Disable) · [Verify] 활성 조건 | 정책에 있음 | POL-SYS-003 규칙 2 | 3단계에서 정책 ID로 이음 |
| 요건 1 · TI-STN-06 #3-1 [Verify] 결과를 화면 안 문구로 보임 | 기존 화면이 Common UX와 다름 (사용자가 받는 응답이 바뀜) | COMM-5-w Type 2 (성공 Toast, 오류 Alert · Confirm) | Q3 (먼저 그림: 기존) |
| 요건 1 · TI-STN-06 #3 Password 보기 버튼 | 같음 (기존 Eye_Slash 아이콘 · Common UX 보기 버튼 상시 노출) | COMM-5-t Password Input | 줄 없음, 위 "설계에 쓸 규칙" |
| 요건 1 · TI-STN-06 #4 Security Method (None · STARTTLS · SSL/TLS, 기본 None) | 정책에 있음 | POL-SYS-003 규칙 3 | 3단계에서 정책 ID로 이음 |
| 요건 1 · TI-STN-06 #5 [Save] 활성 조건 · Confirm_010 | 정책에 있음 | POL-SYS-003 규칙 4, Confirm_010 | 3단계에서 정책 ID로 이음 |
| 요건 1 · TI-STN-06 #5 Confirm_010 OK 뒤 Alert_017 | 기존 화면이 정책과 다름 (디스크립션에 저장 완료 Alert이 없음) | Alert 카탈로그 Confirm_010 버튼 동작 "데이터 저장 & Alert_017 노출" | C1 |
| 요건 1 · TI-STN-06 #5 저장하지 않고 화면을 떠날 때 | 정책에 없음 (이 화면만 바뀜, 질문 대기로) | Alert 카탈로그 Confirm_016, 같은 Setting 메뉴 POL-SYS-002 규칙 5 | Q2 (먼저 그림: 기존, Confirm 없음) |

**정책 수정 범위**

| # | 바꿈 / 더함 | 정책 ID · 규칙 (또는 기준 자료) | 변경 전 | 변경 후 (안) | 논의 대상 |
| --- | --- | --- | --- | --- | --- |
| 없음 | | | | | |

- Q2 · Q4는 TI-STN-06 한 화면만 바뀌는 것이라 논의 대상을 만들지 않고 질문 대기로 둠(`reference-rules/discussions.md` 4절). 답에 따라 POL-SYS-003에 규칙을 더해야 하면 그때 논의 대상으로 올림
- Alert_017 사용 화면 칸에 TI-STN-06을 더하는 것은 기준 자료 정리라 5단계에서 함

**용어 목록**

| 원래 표현 | 표준어 | 어디서 | 새 용어면 처리 | 찾은 때 (2단계 / 3단계) |
| --- | --- | --- | --- | --- |
| 팝업 (노출) | Confirm 노출 (Popup 줄: 뜨는 것은 컴포넌트 이름으로) | TI-STN-06 #5 "선택 시 팝업 노출 : Confirm_010" | | 2단계 |
| TIOS | T-IOS | TI-STN-06 화면 글자 (LNB 위 제품 이름) | LNB는 공통 영역이라 이 화면 디스크립션 · 표기 대상 아님. 3단계에서 LNB를 공통 컴포넌트로 그리면 그대로 따름 | 2단계 |

## 설계
<!-- 3단계. 틀은 flow/3-design.md "남는 것". 질문 대기 · 변경 확인은 이 절이 아니라 아래 표에 적음 -->

### 화면별 작업
| T · L 한 쌍 | 따른 케이스 | 요건 번호 | 섹션 | 기획 프레임 | 상태 · 케이스 프레임 |
| --- | --- | --- | --- | --- | --- |
| TI-STN-06 (T-IOS 단독, L 없음) | 3 | 1 | [TI-STN-06](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5341-613) | [TI-STN-06](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5341-614) | 그림 (2026-12-07) · [TI-STN-06/Case](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5342-436) |

### 컴포넌트 없이 그린 요소
| 요소 이름 (종류) | 하는 일 | 쓴 곳 (CID · 디스크립션 번호) | 어디서 (후보 ID 또는 작업 기록 · CID / 신규로 만듦 / 기존 화면에서 따옴) | 원본 요약 (기존 화면에서 따옴만: 크기 · 모서리 · 줄 × 칸 · 도형 · 글자 · 인스턴스) | Figma 링크 |
| --- | --- | --- | --- | --- | --- |
| 콘텐츠 영역 바탕 (바탕 도형) | 데이터 없는 틀 | TI-STN-06 화면 전체 · Case 1-1 · 2-1 | 기존 화면에서 따옴 | 사각형 1개 1701×983, 모서리 0, `#E9EDF4`, 글자 0, 인스턴스 0 (`3543:595094`) | [5341:614](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5341-614) |
| 영역 바탕 4개 (바탕 도형) | 데이터 없는 틀 (Use SMTP Feature · Server · SMTP Authentication · Security Method 영역) | TI-STN-06 1 · 2 · 3 · 4 | 기존 화면에서 따옴 | 사각형 4개 1647×81 · 1647×158 · 1647×325 · 1647×136, 모서리 3, `#FFFFFF`, 글자 0, 인스턴스 0 (`3543:595151` · `595115` · `595124` · `595159`). Case 2-1은 원본 케이스처럼 SMTP Authentication 바탕을 메시지 높이만큼 줄임 | [5341:614](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5341-614) |
| 화면 제목 · 영역 제목 · 항목 이름 글 (글자) | Common UX에 없음 (화면 제목 · 영역 제목 · 라벨 글, COMM-5-t는 Label 칸이 있으나 아래 "찾은 것" 2) | TI-STN-06 화면 제목 · 1 · 2 · 3 · 4 | 기존 화면에서 따옴 | 글자 1개씩: 화면 제목 Inter Bold 24 `#000000`, 영역 제목 Inter Bold 16 `#1A1F23`, 항목 이름 Inter Regular 14 `#1A1F23` 너비 155 (`3543:595113` · `595126` · `595160` · `595118` 등) | [5341:614](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5341-614) |
| 선택지 이름 글 (글자) | Common UX 부품 옆 글 (Circle Radio Button은 원만 있어 옆에 글을 따로 둠, COMM-5-q 예시와 같은 Inter Regular 14 · 간격 8) | TI-STN-06 1 · 3 · 4 | 신규로 만듦 | | [5341:614](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5341-614) |

### 근거로 풀린 것
| 질문 | 푼 근거 |
| --- | --- |
| Password 칸 눈 아이콘(보기 버튼) 동작 (뒤 단계용 확인 항목 1) | COMM-5-t Password Input: 보기 버튼 상시 노출, 선택 시 표시 · 다시 선택 시 마스킹. 디스크립션 3에 `공통 UX 참고 : COMM-5-t`로 둠 |

### 찾은 것
- 원본 기획 프레임 LNB에서 `Account Setting`이 선택돼 있고 2 Depth 이름이 지금 IA와 다름(공통 영역). `Navigation/LNB` T-IOS (Single) · 열린 메뉴 = Setting으로 그리고 `SMTP Setting`만 Selected = On (`flow/3-design.md` 4-4의 5)
- 규칙에 없어 판단한 곳 1: 입력 칸은 `Text Input` Label Position = Left · Size M · Label 끔으로 그리고 항목 이름을 따로 둠. 인스턴스에서 Label 칸 너비를 바꿀 수 없어(Label Wrap HUG) 원본 배치(라벨 155 · 입력 칸 x 185 · 너비 400)를 지킬 수 없음. LIS Setting_tobe(완료)와 같은 방법. Password=On Variant는 Label 속성을 꺼도 Label 칸이 보여 그 레이어를 숨김
- 규칙에 없어 판단한 곳 2: [Verify]는 원본과 같은 `Square` Outlined · L(140 너비)로 그림. comm-index 가르는 법의 놓인 곳 줄(검색 · Popup · 화면 하단 · 영역 머리 · 표 칸)에 들지 않아 원본 Variant 그대로 둠
- 아이콘: Info Box 아이콘은 원본이 컴포넌트가 아닌 그림이라 이름으로 고름 — 성공 `Interface/Check_Circle_Outlined`, 실패(Case 1) `Interface/Exclamation_Circle_Outlined`
- 원본 Case 2(Disable)에는 [Verify] 결과 메시지가 없고 아래 영역이 올라가 있어 원본대로 메시지를 빼고 그림. 원본 Case 2는 SMTP Server · Port Number · Authentication Status · User ID · Password · Encryption까지 모두 비활성으로 그려져 있으나 디스크립션은 [Verify] · [Save]만 적음 (그림은 원본대로, 관련 질문 Q6)
- 케이스 그림: 원본 케이스는 화면 전체를 줄여 그렸고, 1:1 크기 화면 전체로 옮김(달라지는 곳이 화면 여러 곳)

## 질문 대기

| 번호 (Q) | 질문 | 관련된 곳 (CID · 디스크립션 번호) | 논의 대상 | T · L 같음 | 풀린 날 · 어떻게 |
| --- | --- | --- | --- | --- | --- |
| Q1 | Use SMTP Feature를 Enable에서 Disable로 바꿨을 때 저장 방식 (기존: Disable이면 [Save] 비활성이라 끌 수 없음 / 안 (가) Disable로 바꾸는 순간 자동 저장 / 안 (나) Disable도 변경으로 보고 [Save] 활성화, PD-0002 · POL-SYS-003 규칙 4 · 반영 대기 TI-STN-06-R02). 먼저 그림: 기존 | TI-STN-06 #1 · #5 | DS-0060 (결정, PD-0002에서 옮김) | 해당 없음 (T-IOS 단독) | 2026-12-09 정다예: Disable도 [Save]로 저장 (안 (나)) → C7, DS-0060 결정 |
| Q2 | 값을 바꾼 뒤 [Save] 없이 다른 메뉴로 떠날 때 Confirm_016(Leave without saving?) 노출 여부 (기존: 디스크립션에 없음 / 같은 Setting 메뉴 POL-SYS-002 규칙 5는 Confirm_016을 보여 줌). 먼저 그림: 기존 | TI-STN-06 #5 | | 해당 없음 (T-IOS 단독) | 2026-12-09 정다예: 노출 → C4 |
| Q3 | [Verify] 결과 안내 방식 (기존: SMTP Authentication 아래 문구로 성공 "User ID and Password verified successfully." · 실패 "Invalid User ID or Password. Please check and try again." / Common UX COMM-5-w Type 2: 성공은 완료 Toast, 오류는 Alert · Confirm). 먼저 그림: 기존 | TI-STN-06 #3-1 · Case 1 (계정 불일치) | | 해당 없음 (T-IOS 단독) | 2026-12-09 정다예: 지금 그대로 (Q9의 영역 안 문구 상자로 안내) |
| Q4 | Port Number 입력 조건 (기존: "입력 조건 없음" / 안: 숫자만, 1 ~ 65535, 어긋나면 Error 상태 (COMM-5-w Type 1), 반영 대기 TI-STN-06-R03). 먼저 그림: 기존 | TI-STN-06 #2 | | 해당 없음 (T-IOS 단독) | 2026-12-09 정다예: 지금 그대로 (개발 쪽에서 확인 후 대응), 반영 대기 TI-STN-06-R03 제외 |
| Q5 | [Verify] 성공 문구를 숨기는 때 (User ID · Password를 다시 바꿀 때, 화면에 처음 들어왔을 때. 기존 원본 · 정책 · Common UX에 없음). 먼저 그림: 기존 (문구 보임) | TI-STN-06 #3-1 | | 해당 없음 (T-IOS 단독) | 2026-12-09 정다예: 두 경우(User ID · Password를 다시 바꿀 때, 화면에 들어왔을 때) → C5 |
| Q6 | Authentication Status가 Disable일 때 User ID · Password 칸 비활성 여부 (디스크립션에 없음, 원본 Case 2는 Use SMTP Feature Disable일 때만 모두 비활성). 먼저 그림: 기존 (정의 없음) | TI-STN-06 #3 | | 해당 없음 (T-IOS 단독) | 2026-12-09 정다예: 비활성 → C6 |
| Q7 | SMTP Server 예시 값 (기존: 파일 경로 모양 `\\192.168.0.100\data\csv` / 안: `smtp.example.com` · `192.168.0.100`, 반영 대기 TI-STN-06-R01). 먼저 그림: 기존 | TI-STN-06 #2 | | 해당 없음 (T-IOS 단독) | 2026-12-09 정다예: 지금 그대로 (개발 쪽에서 확인 후 대응), 반영 대기 TI-STN-06-R01 제외 |
| Q8 | SMTP Server · User ID · Password 글자 수 제한 (기존 원본 · 정책서 · 같은 메뉴에 없음, COMM-5-t가 화면에 맡김) | TI-STN-06 #2 · #3 | | 해당 없음 (T-IOS 단독) | 2026-12-09 정다예: 지금 그대로 (개발 쪽에서 확인 후 대응) |
| Q9 | Info Box에 맞는 Variant가 없어 Type=Default(회색)로 그림 (기존: 성공 초록 `#E6FFF0` · 실패 주황, COMM-5-i) | TI-STN-06 #3 · Case 1 | | 해당 없음 (T-IOS 단독) | 2026-12-09 정다예: 기존 화면대로 (성공 초록 · 실패 주황, 기존 원본 색으로 덮어씀) |
| Q10 | Password Input에 Disabled Variant가 없어 Text Input Disabled(Password=Off, 보기 버튼 없음)로 그림 (Case 2, COMM-5-t) | TI-STN-06/Case Case 2 | | 해당 없음 (T-IOS 단독) | 2026-12-09 정다예: 지금 그대로 (확인 완료) |

## 변경 확인

| 번호 (C) | 기존 화면 | 바꿔 그린 것 | 화면 표기 글자 (기존 → 새) | 관련된 곳 (CID · 디스크립션 번호) | 근거 | T · L 같음 | 업데이트 메모 (O / -) | 확인한 날 · 답 (맞음 / 되돌림) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| C1 | [Save] → Confirm_010만 적힘 | Confirm_010 OK 뒤 Alert_017(The save is complete.) 노출을 디스크립션에 적음 | | TI-STN-06 #5 | (Alert 카탈로그 Confirm_010 버튼 동작) | 해당 없음 (T-IOS 단독) | O | 맞음 (2026-12-09) |
| C2 | 케이스 프레임에 `Case 1.`이 두 번 (계정 불일치 · Disable) | 두 번째 케이스를 Case 2로 (`케이스 참고` 줄도 Case 2로 가리킴) | | TI-STN-06/Case Case 2 · #3-1 · #5 | (원본 번호가 겹침, 뒤 단계용 확인 항목 6, `flow/3-design-case3.md` 4-3의 2) | 해당 없음 (T-IOS 단독) | - | 맞음 (2026-12-09) |
| C3 | Case 2 화면 맨 위 항목 이름 `Use SMTP Settings` | `Use SMTP Feature` (기획 화면 · 디스크립션 1과 같게) | Use SMTP Settings → Use SMTP Feature | TI-STN-06/Case Case 2 | (뒤 단계용 확인 항목 5) | 해당 없음 (T-IOS 단독) | O | 맞음 (기계 검사, 2026-12-07) |
| C4 | 저장하지 않고 다른 메뉴로 떠날 때 정의 없음 | 변경 사항을 저장하지 않고 다른 메뉴로 이동 시 Confirm_016(Leave without saving?) 노출 | | TI-STN-06 #5 | Q2의 답 | 해당 없음 (T-IOS 단독) | O | 맞음 (2026-12-09) |
| C5 | [Verify] 안내 메시지를 숨기는 때 정의 없음 | 화면 진입 시 · User ID 또는 Password 변경 시 안내 메시지 미노출 | | TI-STN-06 #3-1 | Q5의 답 | 해당 없음 (T-IOS 단독) | O | 맞음 (2026-12-09) |
| C6 | Authentication Status가 Disable일 때 정의 없음 | Authentication Status가 Disable이면 User ID · Password 비활성, 케이스 Case 3 (Authentication Status Disable) 추가 | | TI-STN-06 #3 · #3-1 · TI-STN-06/Case Case 3 | Q6의 답 | 해당 없음 (T-IOS 단독) | O | 맞음 (2026-12-09) |
| C7 | Use SMTP Feature 설정 값이 Disable인 경우 [Save] 비활성화 (Enable에서 Disable로 바꿔도 저장할 수 없음) | Use SMTP Feature를 Enable에서 Disable로 바꾼 경우도 변경으로 보고 [Save] 활성화 (기존 「Disable인 경우 비활성화」 줄은 빨간 취소선) | | TI-STN-06 #5 | Q1의 답 · DS-0060 | 해당 없음 (T-IOS 단독) | O | 맞음 (2026-12-09) |

## 검토 질의
<!-- 4단계 절차 2번. 틀은 flow/4-revise-verify.md "검토 질의 틀" -->

## 언어셋
<!-- 4단계 절차 4번. 틀은 flow/4-revise-verify.md "언어셋 틀" -->

| 변경 상태 | CID · 출처 | Language ID | English (변경은 변경 전 → 변경 후) | 번역 대상 (O / - 이유) | 언어셋 DB 대조 |
| --- | --- | --- | --- | --- | --- |
| 신규 | TI-STN-06/Case 케이스 Case 2-1 (C3, 기존 Use SMTP Settings는 언어셋 DB에 없음) | LID-STN-304 | Use SMTP Feature | O | 있음 |
| DB 맞춤 (제거) | TI-STN-06 (DB 비고 없음, asis 영역 제목 Server) | LID-STN-306 | Server | - (제거) | 있음 |

- 새로 넣을 줄: 없음 (모든 줄이 언어셋 DB에 있음)
- 화면 MD "화면 표기 글자" 표 19줄 모두 언어셋 DB(setting-smtp)에 같은 글자 · 이 CID가 있어 Language ID를 채움 (2026-12-09)
- 공통 글자 규칙(UX가이드 4장 앞머리)과 다른 화면 글자: 없음
- 5단계 반영 (2026-12-09): LID-STN-304는 CID 칸에 TI-STN-06 · TI-STN-06/Case가 이미 있어 고칠 것 없음, LID-STN-306은 CID 칸에서 TI-STN-06을 빼고 남는 화면이 없어 상태 `삭제` (항목 이력 한 줄)

## 요청자 확인

| # | 생긴 날 | 단계 · 절차 (질문 번호 또는 `예외`) | 물은 것 | 관련된 곳 (CID · 디스크립션 번호 · Language ID) | 답을 받을 때까지 둔 모습 (예외 질문만) | 답 (날짜) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 2026-12-02 | 1단계 · 절차 5 (질문 6) | 반영 대기 TI-STN-06-R01: SMTP Server 예시 값을 무엇으로 바꿀지 (안 1 `smtp.example.com` / 안 2 `192.168.0.100` / 바꾸지 않음 / 이번엔 안 함) | TI-STN-06 #2 | | 2026-12-02 서보경: 값 대신 추천 이유를 물음 → 이유(파일 경로 모양이라 오해 소지, `smtp.example.com`은 R01 "변경 후"의 예 · 문서 예시용 도메인)를 알리고 다시 물음 → 2026-12-02 서보경: 반영 (3단계 질문 대기로 그림, "3단계에서 질문할 수 있게") |
| 2 | 2026-12-02 | 1단계 · 절차 5 (질문 6) | 반영 대기 TI-STN-06-R02 (PD-0002): Use SMTP Feature를 Disable로 바꿨을 때 저장 방식 ((나) Disable도 변경으로 보고 [Save] 활성화 / (가) Disable로 바꾸는 순간 자동 저장 / 반영 (3단계 질문 대기로 그림) / 이번엔 안 함) | TI-STN-06 #1 · #5 | | 3단계 질문 대기 (2026-12-02) |
| 3 | 2026-12-02 | 1단계 · 절차 5 (질문 6) | 반영 대기 TI-STN-06-R03 (`대기 (확인 필요)`): Port Number 입력 조건을 이번에 정할지 (반영 / 이번엔 안 함) | TI-STN-06 #2 | | 반영 (2026-12-02) |
| 4 | 2026-12-02 | 1단계 · 절차 5 (질문 7) | 위 요건 목록과 흐름대로 진행하고 2단계로 넘어갈지 (이대로 진행 / 고칠 곳 있음) | | | 이대로 진행 (2026-12-02) |
| 5 | 2026-12-09 | 4단계 · 절차 3 (UX 확정) | 사용자 확인 목록과 질의가 모두 풀렸습니다. 최종으로 UX 확정을 하시겠습니까? (확정 / 아직) | TI-STN-06 | | 확정 (2026-12-09 정다예) |
| 6 | 2026-12-09 | 4단계 · 절차 3 순서 3 (UI 작업 줄) | 요건 1 UI 작업 줄: 대상 (Case 2 맨 위 항목 이름 Use SMTP Settings → Use SMTP Feature (C3), Authentication Status Disable 상태 Case 3 추가 (C6)) / 대상 아님. 앞에서 「아직」이면 답하지 않아도 됨. 디자인 화면은 읽지 않아 디자인에서 이 글자를 쓰는 곳은 보지 못함 | TI-STN-06 #3 · TI-STN-06/Case Case 2 · Case 3 | | 대상 아님 (2026-12-09 정다예) |

## 이 작업의 논의 대상

| 논의 대상 | 상태 (논의 중 / 결정) | 내용 한 줄 | 5단계 반영 |
| --- | --- | --- | --- |
| DS-0060 (PD-0002에서 옮김) | 결정 (2026-12-09, 정다예) | Use SMTP Feature를 Enable에서 Disable로 바꾼 것도 변경으로 보고 [Save]로 저장 (Q1의 답) | POL-SYS-003 규칙 4 고침 (2026-12-09) |

## 이 작업이 남긴 것

- 다른 화면의 반영 대기 항목: 없음 (영향 화면 없음)
- 고친 카탈로그 줄: Alert_017 — 사용 화면에 TI-STN-06 더함 (`alert/alert-catalog.csv`, 2026-12-07 3단계). Confirm_010은 이미 TI-STN-06이 있음 / Confirm_016 — 사용 화면에 TI-STN-06 더함 (2026-12-09 4단계, Q2의 답)
