---
status: 끝남            # 진행 중 | 끝남 | 멈춤
requester: 서보경
menu: Setting · System Setting (STN)
cids: [TI-STN-02, LI-STN-02]
policies: [POL-SYS-004, POL-COM-004, POL-COM-006]
cid_system:
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4195-35118 (UX AI TEST 「System Setting_tobe(작업중)」 페이지)
test: false
basis_start: 2026-11-30 15:07 · history b3a00cfc
basis: 2026-11-30 17:05 · history 7f2c0456f
basis_versions:
  rules: CURECA 작업규칙 @2026-11-30 16:57
  policy: 정책서 @2026-11-30 16:37
  glossary: 기준데이터 @2026-11-30 14:36
  screens: 화면 정의서 @2026-11-30 16:54
  common_ux: Common UX (common-ux/comm-index.md) @2026-11-30 13:19
started: 2026-11-30
---
# 작업 기록: System Setting 화면을 System Setting_asis 기준으로 System Setting_tobe 페이지에 다시 그림

## 단계

| 단계 | 끝낸 날 | 마침 점검 | 남긴 것 |
| --- | --- | --- | --- |
| 1. 시작 · 요건 정의 | 2026-11-30 | 요청자 확인 (2026-11-30) | 겹치는 다른 작업: 없음 |
| 2. 근거 · 분석 | 2026-11-30 | 요청자 확인 (2026-11-30) | 논의 대상 DS-0019 · DS-0020 · DS-0021 만듦, Q1 ~ Q8 · C1 ~ C8 |
| 3. 화면 설계 | 2026-11-30 | 기계 검사 통과 (2026-11-30) | 질문 대기 Q1 ~ Q4 · Q8, 변경 확인 C1 ~ C7 · C9 (C8 · C10 · C11은 3단계에서 맞음) |
| 4. 수정 · 확인 | 2026-11-30 | 통과 (2026-11-30) | UX 확정 (2026-11-30) · 내부 검토 반영 (요청자 서보경 R003 답, 고객 UX 검토 없이 확정) · UI 확정 해당 없음 (UI 작업 대상 아님, 케이스 3) |
| 5. 완료 | 2026-11-30 | 통과 (2026-11-30) | 반영 |

이어서 작업할 곳: 5단계 · 끝남 (2026-11-30)

## 요청

- 요청 글: "System Setting메뉴 옮겨줘 / 이전 작업방: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-573471" (링크 = 같은 파일 「System Setting_asis(작업중)」 페이지)
- 출처: Workbench 요청 R003 (서보경, 2026-11-30 15:04). 요청 페이지 「System Setting_tobe(작업중)」
- 공유 파일 없음

## 요건 목록

### 요건 1. System Setting 화면을 「System Setting_asis(작업중)」 기준으로 「System Setting_tobe(작업중)」 페이지에 다시 그림
- 요청 상태: 최초
- 경로 분기 기준 (근거) · 읽는 강도: 8 옮겨 다시 그림 (케이스 3) (요청 글 "옮겨줘", 바꾸는 요건 없음) · 케이스 3 (다시 그리기)
- 지나가는 단계: 1 → 2 → 3 → 4 → 5
- UI 작업: 대상 아님 (확정 2026-11-30, 서보경: UX 확정 때 Q2 "대상 아님". 화면 표기 글자는 바뀌었으나 요청자가 대상 아님으로 정함)

| 대상 화면 | 케이스 | 작업 대상 | 근거 |
| --- | --- | --- | --- |
| System Setting (TI-STN-02) | 3 | O | 요청 글 "System Setting메뉴" (asis 페이지의 T-IOS 기획 프레임) |
| System Setting (LI-STN-02) | 3 | O | 짝 화면 · 함께 고침 (요청 글이 메뉴 전체, 두 화면에 같은 Session Timeout · Log Management 기능, L-IOS에 Language · Export / Import Location 더 있음) |

- 케이스: `screens/tobe/setting/`에 두 화면의 To-Be 화면 MD가 없어 케이스 3. 작업방 「System Setting_tobe(작업중)」 페이지는 비어 있음(catalog)

### 찾았지만 대상 아님

| 찾은 화면 (CID) | 찾은 법 (말 · 번호 · CID) | 대상이 아닌 이유 |
| --- | --- | --- |
| Information (LI-INF) | CID `LI-STN-02` | 그 화면 패널의 CID 칸 오기(원문 `LI-STN-02`)일 뿐 System Setting 기능과 상관없음. 그 화면 반영 대기 LI-INF-R01에 이미 있음 |

- 옮겨 다시 그리는 요건이라 같은 글자 · Common UX 번호로 찾을 바뀌는 요소가 없음. 화면 MD에서 `STN-02`가 나오는 다른 곳은 Language ID(`LID-STN-02x`)뿐

### 영향 화면

| 화면 (CID) | 작성자 | 영향 (화면 변경 / 디스크립션 변경 / 확인 필요) | 무엇 때문 (요건 번호 · 정책) | 찾은 곳 (1단계 글자 · Common UX 번호 · 호출 관계 / 2단계 정책) | 처리 (반영 대기 항목 ID) |
| --- | --- | --- | --- | --- | --- |
| POL-COM-006 `cids`의 T-IOS 화면 (TI-EVT-P · TI-TMG-01 · TI-SPT-01 ~ 03 · TI-IVT-06-T · TI-STA-01-01 ~ 08-02 · TI-INF-03-01) | 각 화면 작성자 | 디스크립션 변경 (DS-0019 결정: 제안 나) | 요건 1 · DS-0019 | 2단계 정책 (POL-COM-006 규칙 3) | 반영 대기 (TI-EVT-P-R08, TI-TMG-01-R09, TI-SPT-01-R10, TI-SPT-02-R08, TI-SPT-03-R07, TI-IVT-06-T-R11, TI-STA-01-01-R07, TI-STA-01-02-R06, TI-STA-02-01-R08, TI-STA-02-02-R05, TI-STA-03-01-R08, TI-STA-03-02-R07, TI-STA-04-01-R10, TI-STA-04-02-R06, TI-STA-05-01-R10, TI-STA-05-02-R06, TI-STA-06-01-R11, TI-STA-06-02-R08, TI-STA-07-01-R13, TI-STA-07-02-R07, TI-STA-08-01-R09, TI-STA-08-02-R06, TI-INF-03-01-R09) |

- 1단계: 글자 · Common UX 번호 · 호출 관계로 찾은 다른 메뉴 화면 없음

작업이 지나가는 단계: 1 → 2 → 3 → 4 → 5

## 읽은 화면

| 화면 (CID) | 읽은 것 (화면 MD / 기획 프레임 / 케이스 프레임 / 호출 화면) | Figma 링크 |
| --- | --- | --- |
| System Setting (TI-STN-02) | 화면 MD (asis, 2026-11-26 추출, 케이스 절: 케이스 프레임 없음, 참조 섹션 없음) | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-573493 |
| System Setting (LI-STN-02) | 화면 MD (asis, 2026-11-26 추출, 케이스 절: `LI-STN-02/Case` Case 1 (1-1 Language 저장 · 1-2 저장 불가)) | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-573554 |

- 1단계 읽기는 asis 화면 MD로만 함(케이스 3 (이행 기간) 1). 호출하는 것은 Alert_016 · Confirm_009 · Confirm_016 · Confirm_032 · Alert_049 · Save Toast · 경로 저장/USB 저장 팝업(COMM-5-j(4/4))이라 화면 MD가 없음. 카탈로그 · Common UX는 2 · 3단계에서 읽음
- Module · Unit 이름: 두 화면에 Module · Unit 이름 · 구성이 없음 (`glossary/modules.csv` 대조 해당 없음)
- To-Be 화면 MD 빈 틀: `screens/tobe/setting/TI-STN-02.md` · `LI-STN-02.md`를 `templates/screen.md` 빈 틀로 만듦 (2026-11-30)

## 뒤 단계용 확인 항목(claude)

| # | 무엇 (절차 4번 순서 3 "뒤 단계로 넘김"의 1 ~ 5) | 관련된 곳 (CID · 디스크립션 번호) | 넘기는 곳 (2단계 / 3단계) | 이어진 번호 (Q · C · 논의 대상 ID / 근거로 풀림) |
| --- | --- | --- | --- | --- |
| 1 | 1. 기능 정의가 안 된 요소: Log Date Range의 처음 들어올 때 기본 기간이 없음 (화면 예시 2026-03-11 ~ 2026-03-17) | TI-STN-02 · LI-STN-02 #6-1 | 3단계 질문 대기 | Q1 |
| 2 | 1. 기능 정의가 안 된 요소: Export / Import Location Path가 비어 있을 때 보이는 것 · 기본값이 없음 | LI-STN-02 #3 · #3-1 | 3단계 질문 대기 | Q2 |
| 3 | 2. Alert · Confirm 보완 필요 지점: Path에 Windows 경로 형식이 아닌 값을 직접 입력하고 [Save]할 때 안내가 없음 (#3-2 Validation은 폴더 선택 때만) | LI-STN-02 #3-1 · #7 | 2단계 | Q3 |
| 4 | 2. Alert · Confirm 보완 필요 지점: [Export] 실패(경로 없음 · USB 없음 등) 때 안내가 없음 | TI-STN-02 · LI-STN-02 #6-2 | 2단계 | Q4 |
| 5 | 5. 대상 화면에서 찾은 고칠 점: `경로를 직접 입력도 또는` → `경로를 직접 입력 또는` (오타) | LI-STN-02 #3-1 | 3단계 | C11 |
| 6 | 5. 대상 화면에서 찾은 고칠 점: `Session Timeout설정` → `Session Timeout 설정` (띄어쓰기) | TI-STN-02 · LI-STN-02 #2-1 | 3단계 | C11 |
| 7 | 5. 대상 화면에서 찾은 고칠 점: T-IOS #6-2에 T 동작(윈도우 탐색기)과 L 동작(경로 저장 · USB 저장 팝업)이 섞여 있음, L-IOS #6-2도 T-IOS 동작을 함께 적음. 요청자 답(요청자 확인 2): T-IOS는 웹 브라우저 다운로드로 바로 내려받음, L-IOS는 저장 공통 팝업(COMM-5-j(4/4))을 띄움 → L-IOS #6-2에서 T-IOS 동작을 지움 | TI-STN-02 · LI-STN-02 #6-2 | 3단계 | 요청자 답 (요청자 확인 2), C3 · C4 |
| 8 | 5. 대상 화면에서 찾은 고칠 점: Alert 카탈로그 Confirm_009 사용 화면에 TI-STN-02가 있으나 T-IOS에는 Export / Import Location이 없음 (2단계에서 찾음) | TI-STN-02, `alert/alert-catalog.csv` Confirm_009 | 3단계 | 근거로 풀림 (카탈로그 사용 화면에서 TI-STN-02 뺌, 3단계) |

## 대상 화면의 반영 대기 항목

| 묶음 (근거) | 화면 (CID) | 항목 ID | 변경 전 | 변경 후 | 반영 / 이번엔 안 함 / 제외 (바꾸지 않음) |
| --- | --- | --- | --- | --- | --- |
| 1 오타 · 영어 표기 (오타, `glossary/terms.csv`, `old-rules/language-set.md`) | System Setting (TI-STN-02) | TI-STN-02-R02 | Languge, Seting, Cureca, Patial Running | Language, Setting, CURECA, Partial Running | 반영 (2026-11-30, 요청자 확인 1) |
| 1 | System Setting (LI-STN-02) | LI-STN-02-R02 | Languge, Cureca, Patial Running | Language, CURECA, Partial Running | 반영 (2026-11-30, 요청자 확인 1) |
| 1 | System Setting (TI-STN-02) | TI-STN-02-R06 | 단위 "분" (한국어) | min 등 영어 표기 | 반영 (2026-11-30, 요청자 확인 1) |
| 1 | System Setting (LI-STN-02) | LI-STN-02-R05 | 단위 "분" (한국어) | 영어 표기 | 반영 (2026-11-30, 요청자 확인 1) |
| 2 디스크립션 정리 (Figma 취소선 · 버전 메모 v2.1.03, 디스크립션) | System Setting (TI-STN-02) | TI-STN-02-R01 | 0 "데이터 백업, 복구"와 3~5-1 설명이 남아 있음 | 3~5(또는 4~5)는 취소선으로 이미 제거됨. 0의 "데이터 백업, 복구" 문구만 정리 | 반영 (2026-11-30, 요청자 확인 6) |
| 2 | System Setting (LI-STN-02) | LI-STN-02-R01 | 0 "데이터 백업, 복구"와 4~5-1 설명이 남아 있음 | 3~5(또는 4~5)는 취소선으로 이미 제거됨. 0의 "데이터 백업, 복구" 문구만 정리 | 반영 (2026-11-30, 요청자 확인 6) |
| 2 | System Setting (TI-STN-02) | TI-STN-02-R04 | "Automatically locks the system after a period of inactivity." (디스크립션은 자동 로그아웃) | 로그아웃 뜻으로 문구 정리 | 반영 (2026-11-30, 요청자 확인 8: 안 1 `*Automatically logs out after a period of inactivity.`, LI-STN-02 같은 안내 글(LID-STN-174)도 함께 맞춤) |
| 2 | System Setting (TI-STN-02) | TI-STN-02-R07 | 6-2 "L only ... USB 저장 팝업" (T-IOS 화면에 L-IOS 동작) | T-IOS 동작만 남김 | 반영 (2026-11-30, 요청자 확인 2: T-IOS는 웹 브라우저 다운로드로 바로 내려받음) |
| 3 정책 반영 (POL-ACC-008, POL-SYS-004 규칙 2) | System Setting (TI-STN-02) | TI-STN-02-R03 | Session Timeout 기본 On/Off가 없음, Ready·Not Initialized일 때만 적용한다는 조건이 없음 | 기본 Off, 장비 통합 상태가 Ready·Not Initialized일 때만 적용 | 반영 (2026-11-30, 요청자 확인 3) |
| 3 | System Setting (LI-STN-02) | LI-STN-02-R03 | Session Timeout 기본 On/Off, 적용 장비 상태 조건이 없음 | 기본 Off, 장비 통합 상태가 Ready·Not Initialized일 때만 적용 | 반영 (2026-11-30, 요청자 확인 3) |
| 3 | System Setting (TI-STN-02) | TI-STN-02-R09 | 6-2 [Export] "전체 로그를 하나의 파일로 Packaging 하여 지정된 폴더 경로에 저장" | 디스크립션에는 고른 기간의 Log를 내려받는다고만 적음. 파일 형식·구성은 정하지 않음 (Service User Type이 장비 파악에 쓰는 자료, 개발에서 묶어 내보냄) | 반영 (2026-11-30, 요청자 확인 3) |
| 3 | System Setting (LI-STN-02) | LI-STN-02-R09 | 6-2 [Export] "전체 로그를 하나의 파일로 Packaging 하여 지정된 폴더 경로에 저장" | 디스크립션에는 고른 기간의 Log를 내려받는다고만 적음. 파일 형식·구성은 정하지 않음 (Service User Type이 장비 파악에 쓰는 자료, 개발에서 묶어 내보냄) | 반영 (2026-11-30, 요청자 확인 3) |
| 4 Language 7개 언어 (POL-COM-004, 2026-11-04 7개 언어 정정) | System Setting (TI-STN-02) | TI-STN-02-R10 | 1 Language "현재 기준, English만 제공" | 디스크립션에 넣음: 7개 언어(영어, 한국어, 독일어, 포르투갈어, 스페인어, 이탈리아어, 프랑스어) 중 선택, 기본 English. 화면 예시 글자도 Language 목록에 7개 언어 | 제외 (2026-11-30, 요청자 확인 4: T-IOS에 Language 없음) |
| 4 | System Setting (LI-STN-02) | LI-STN-02-R10 | 1 Language "현재 기준, English만 제공" | 디스크립션에 넣음: 7개 언어(영어, 한국어, 독일어, 포르투갈어, 스페인어, 이탈리아어, 프랑스어) 중 선택, 기본 English. 화면 예시 글자도 Language 목록에 7개 언어 | 반영 (2026-11-30, 요청자 확인 4) |

- 대상 화면에 `대기 (확인 필요)` 항목 없음
- 묶음 4 참고: TI-STN-02는 asis v2.1.17에서 Language(1)를 취소선으로 지움(Profile 팝업으로 옮김). LI-STN-02 asis는 이미 7개 언어 · 기본 English이고 "현재 기준, English만 제공"은 취소선

## 근거

- 요건 1 읽는 강도: 케이스 3 (다시 그리기). 정책 찾는 길 ① ~ ⑤ (① cids: POL-ACC-008 · POL-SYS-004 · POL-COM-004 · `policy/equipment-states.md`, ② 머리말 policies 비어 있음, ③ 디스크립션 · 반영 대기: POL-ACC-008 · POL-SYS-004 · POL-COM-004, ④ POL-COM-006(POL-SYS-004가 가리킴) · `policy/permission-matrix.csv` · `client-mode-matrix.csv` · `language-set/`, ⑤ 화면에 Module 없음). `basis` 없는 화면(케이스 3)이라 basis 뒤 바뀐 것 보기는 하지 않음
- 논의 대상: 걸린 열린 항목 없음(DS-0001 · DS-0003은 `종료`, System Setting 용어 · L-IOS Client Mode 표를 정함 — 근거에 씀). 이번에 DS-0019 · DS-0020 · DS-0021을 만듦

**읽은 자료 목록**

| 요건 | 종류 | 자료 (ID · 파일) | 연결 근거 (왜 이 요건과 관련 있나) | 설계에 씀 (O / -) | 쓰는 화면 · 요소 | 설계에 쓸 규칙 (번호 · 문장, `-`면 쓰지 않는 이유) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 정책 | POL-ACC-008 | 정책 `cids`에 TI-STN-02 · LI-STN-02 | O | TI-STN-02 · LI-STN-02 #2 Session Timeout · #2-1 시간 설정 | 규칙 1 "기본값은 Off" · 2 "On일 때 5분 단위로 5~120분, 기본 60분. Off이면 시간 선택 비활성화" · 3 "장비 통합 상태가 Ready 또는 Not Initialized일 때만 적용" · 4 "세션이 끝난 뒤 조작하면 Alert_016, 로그인 화면으로 이동" · 5 "이미 로그인한 세션은 기존 값, 바꾼 뒤 새로 로그인한 세션부터 새 값" · 6 "Service 또는 Admin, L-IOS는 모든 L-IOS Client Mode" |
| 1 | 정책 | POL-SYS-004 | 정책 `cids`에 TI-STN-02 · LI-STN-02 | O | #0 메뉴 정의 · #3 Export / Import Location (L) · #6 Log Management · #6-1 · #6-2 | 정의 "시스템 Log · 오류 Log" · 규칙 1 "1일 이상 최대 30일, 오늘 이후 날짜는 고를 수 없음" · 2 "고른 기간의 Log를 내려받음. 파일 형식과 구성은 개발에서 묶어 내보냄. T-IOS는 저장 경로를 고르고(→ DS-0019), L-IOS는 경로 저장 또는 USB 저장을 고름 (COMM-5-m(2/4))" · 3 "L-IOS는 Export·Import 기본 경로 설정. 로컬 드라이브면 Confirm_009, 저장은 막지 않음. 저장 뒤 새 작업부터 적용" · 4 "Data Backup과 Restore from Backup은 UI로 제공하지 않음" |
| 1 | 정책 | POL-COM-004 | 정책 `cids`에 TI-STN-02 · LI-STN-02 | O | LI-STN-02 #1 Language | 규칙 1 "7개 언어로 운영" · 2 "System Setting의 Language에서 고르며 기본값은 English" (설정 범위 · 적용 시점은 DS-0020) |
| 1 | 정책 | POL-COM-006 | POL-SYS-004가 가리킴 | O | TI-STN-02 #6-2 (DS-0019 답 전까지) | 규칙 3 "T-IOS는 [Export]를 누르면 OS 파일 탐색기에서 저장 경로와 파일 이름을 정함" (Log Export는 형식 규칙에서 뺌) |
| 1 | 정책 | `policy/equipment-states.md` | `cids`에 TI/LI-STN-02 (Restore from Backup 줄) | - | | (Restore from Backup 제거만 적혀 있어 POL-SYS-004 규칙 4와 같음) |
| 1 | 기준 자료 | `policy/permission-matrix.csv` | POL-ACC-008 · POL-SYS-004 data, IA Setting > System Setting | O | TI-STN-02 · LI-STN-02 #0 User Type | Setting · System Setting · All: Service O, Admin O, User X (확정) — asis `user_type [Service, Admin]`과 같음 |
| 1 | 기준 자료 | `policy/client-mode-matrix.csv` | POL-SYS-004 data | O | LI-STN-02 #0 L-IOS Client Mode | Setting · System Setting · All: Main Mode O, Console Mode O, MS Mode O — asis `client_mode`와 같음 |
| 1 | Alert | Alert_016 (`alert/alert-catalog.csv`) | 디스크립션 #2 | O | #2 | "Session expired. Please sign in again." [OK] → 로그인 페이지(LI-LOG). 사용 화면 LI-STN-02, TI-STN-02 |
| 1 | Alert | Confirm_009 | 디스크립션 LI #3-2 | O | LI-STN-02 #3-2 | "Local storage detected." / "We recommend using a network location. Continue?" [Confirm] [Cancel]. 사용 화면에 TI-STN-02가 있으나 T-IOS에는 Export / Import Location이 없음 (뒤 단계용 8) |
| 1 | Alert | Confirm_016 | 디스크립션 #7-1 | O | #7-1 | "Leave without saving?" / "If you leave this page, your changes will be lost." [Leave] [Cancel] |
| 1 | Alert | Confirm_032 | 디스크립션 LI #7-2 | O | LI-STN-02 #7-2 | "Restart to apply the language?" / "The new language will be applied after L-IOS restarts. You can restart now or later." [Restart Now] [Later] |
| 1 | Alert | Alert_049 | 디스크립션 LI #7-3 | O | LI-STN-02 #7 · #7-3 | "Settings cannot be saved now." / "Settings can be saved only when CURECA Status is Ready or Not Initialized." [OK] (정책 근거는 DS-0021) |
| 1 | Alert | Alert_053 | 뒤 단계용 4 (Export 실패) | - | | (Inventory Export 실패 Alert. 쓸지는 Q4) |
| 1 | Toast | `alert/toast-catalog.csv` | 디스크립션 #7 "Settings have been saved." | - | | (카탈로그에 이 Toast가 없음 → 대조) |
| 1 | Common UX | COMM-5-m(2/4) (`common-ux/comm-index.md` 줄만) | POL-SYS-004 규칙 2가 가리킴, asis LI #6-2는 예전 번호 COMM-5-j(4/4) | O | LI-STN-02 #6-2 | "페이지 내 Import 또는 Export 기능 선택 시 노출되는 팝업 (Basic Popup Case 3 형태)", 예전 번호 COMM-5-j(4/4). Type 정의는 3단계에서 읽음 |
| 1 | 언어셋 | `language-set/db/setting-system.md` LID-STN-174 | 반영 대기 TI-STN-02-R04 | O | #2 안내 글 | `* Automatically locks the system after a period of inactivity.` (법인 검토 완료, 7개 언어) → 요청자 답 안 1로 바꿈 (4단계 언어셋에서 새 번역) |
| 1 | 용어 | `glossary/terms.csv` | 케이스 3 용어 대조 | O | 아래 용어 목록 | 아래 용어 목록 |

**관련 자료 없는 영역 · 요소**

| 화면 · 영역 · 요소 | 근거로 삼는 것 |
| --- | --- |
| #6-1 Log Date Range 처음 들어올 때 기본 기간 | 기존 UX 화면설계서만 근거 (기본값 없음) → Q1 |
| LI #3 · #3-1 Path가 비어 있을 때 · 기본값 | 기존 UX 화면설계서만 근거 → Q2 |
| LI #3-1 직접 입력한 Path 형식 오류 안내 | 기존 UX 화면설계서만 근거 (카탈로그에 해당 Alert 없음) → Q3 |
| #6-2 [Export] 실패 안내 | 기존 UX 화면설계서만 근거 → Q4 |
| #7 Save Toast "Settings have been saved." | 기존 UX 화면설계서만 근거 (Toast 카탈로그에 없음) → 3단계에서 Toast 카탈로그 줄을 더함 |

**대조**

| 요건 · 화면 · 요소 | 결과 | 근거 | 다음 |
| --- | --- | --- | --- |
| TI · LI #0 User Type · LI L-IOS Client Mode | 정책에 있음 | permission-matrix · client-mode-matrix System Setting All 줄 | 3단계 0번에 정책 ID |
| TI · LI #0 "데이터 백업, 복구" | 기존 화면이 정책과 다름 | POL-SYS-004 규칙 4, 반영 대기 R01 (요청자 확인 6) | C5 |
| TI · LI #2 · #2-1 Session Timeout 기본값 · 적용 상태 | 기존 화면이 정책과 다름 | POL-ACC-008 규칙 1 · 3, 반영 대기 R03 | C1 |
| TI · LI #2 안내 글 "locks the system" | 기존 화면이 정책과 다름 | POL-ACC-008 정의 · 규칙 4 (자동 로그아웃), 반영 대기 TI-STN-02-R04 (요청자 확인 8 안 1) | C6 |
| TI · LI #2-1 단위 "분" | 기존 화면이 정책과 다름 | 반영 대기 TI-STN-02-R06 · LI-STN-02-R05 (영어 표기) | C7 |
| LI #1 Language 7개 언어 · 기본 English | 정책에 있음 | POL-COM-004 규칙 1 · 2, 반영 대기 LI-STN-02-R10 (asis에 이미 7개, "English만"은 취소선) | 3단계 정책 ID로 이음 |
| LI #1 설정 범위 · 적용 시점, #7-2 Confirm_032 | 정책에 없음 | asis v2.1.17 · 카탈로그만 | 정책 수정 범위 2 (DS-0020), Q6 |
| LI #7 · #7-3 저장 조건 (Alert_049), TI #7 | 정책에 없음 | asis v2.1.17 · 카탈로그만, TI asis에는 없음 | 정책 수정 범위 3 (DS-0021), Q7 |
| LI #1 "Languge" 화면 글자 · 디스크립션, TI · LI "Cureca" | 기존 화면이 정책과 다름 | 반영 대기 R02 (오타, terms.csv CURECA) | C8 (화면 글자), 디스크립션 오타는 3단계 |
| TI · LI #6-2 "하나의 파일로 Packaging" | 기존 화면이 정책과 다름 | POL-SYS-004 규칙 2, 반영 대기 R09 | C2 |
| TI #6-2 T-IOS 동작 | 정책을 바꿔야 함 | 요청자 답(브라우저 다운로드, 요청자 확인 2) ≠ POL-SYS-004 규칙 2 · POL-COM-006 규칙 3, 반영 대기 TI-STN-02-R07 | 정책 수정 범위 1 (DS-0019), C3 |
| LI #6-2 T-IOS 동작 섞임 · Common UX 번호 COMM-5-j(4/4) | 기존 화면이 정책과 다름 | POL-SYS-004 규칙 2 (L-IOS는 경로 저장 · USB 저장, COMM-5-m(2/4)), comm-index | C4 |
| TI · LI #6 · #6-1 Log 정의 · 기간 | 정책에 있음 | POL-SYS-004 정의 · 규칙 1 | 3단계 정책 ID로 이음 |
| LI #3 Export / Import Location · Confirm_009 | 정책에 있음 | POL-SYS-004 규칙 3 | 3단계 정책 ID로 이음 |
| #7 Save Toast | 정책에 없음 | Toast 카탈로그에 없음 | 3단계 Toast 카탈로그 줄 더함 ("이 작업이 남긴 것") |

**정책 수정 범위**

| # | 바꿈 / 더함 | 정책 ID · 규칙 (또는 기준 자료) | 변경 전 | 변경 후 (안) | 논의 대상 |
| --- | --- | --- | --- | --- | --- |
| 1 | 바꿈 | POL-SYS-004 규칙 2 (제안 나면 POL-COM-006 규칙 3도) | T-IOS는 저장 경로를 고름 / OS 파일 탐색기에서 저장 경로와 파일 이름을 정함 | T-IOS는 [Export]를 누르면 웹 브라우저 다운로드로 바로 내려받음 (저장 경로를 고르지 않음) | DS-0019 |
| 2 | 더함 | POL-COM-004 규칙 5 | (없음) | L-IOS Language는 그 PC의 L-IOS 프로그램에만 적용, [Save] 뒤 다시 시작해야 적용, 저장하면 Confirm_032 | DS-0020 |
| 3 | 더함 | POL-SYS-004 규칙 6 | (없음) | L-IOS(제안 나면 T-IOS도) General 영역은 CURECA Status가 Ready 또는 Not Initialized일 때만 저장, 그 밖에는 Alert_049 · 모두 저장하지 않음 | DS-0021 |

**용어 목록**

| 원래 표현 | 표준어 | 어디서 | 새 용어면 처리 | 찾은 때 (2단계 / 3단계) |
| --- | --- | --- | --- | --- |
| Cureca | CURECA | TI-STN-02 · LI-STN-02 #0 | | 2단계 |
| Languge | Language | LI-STN-02 화면 글자 General · #1 제목, TI-STN-02 #1(취소선) | | 2단계 |
| 검체 | Sample | TI-STN-02 · LI-STN-02 #6 (시스템 로그 예) | | 2단계 |
| 소모품 | Consumable | TI-STN-02 · LI-STN-02 #6 (시스템 로그 예) | | 2단계 |
| 이벤트 | Event | TI-STN-02 · LI-STN-02 #6 (시스템 로그 예) | | 2단계 |
| 팝업 | Popup | TI-STN-02 #2 · #6-2 · #7-1, LI-STN-02 #2 · #6-2 · #7-1 | | 2단계 |
| Text Field | Text Input | LI-STN-02 #3-1 제목 "Path Text Field" | | 2단계 |
| 분 | min | TI-STN-02 · LI-STN-02 화면 글자 "60 분" · #2-1 | | 2단계 |

- 화면 글자 LNB 로고 "TIOS" · "LIOS"는 화면 로고라 바꾸지 않음(terms.csv는 문서 표기로 쓸 때만 쓰지 않음). "장비 상태"는 terms.csv에 쓰지 않는 표현으로 없음

## 설계

### 화면별 작업
| T · L 한 쌍 | 따른 케이스 | 요건 번호 | 섹션 | 기획 프레임 | 상태 · 케이스 프레임 |
| --- | --- | --- | --- | --- | --- |
| System Setting (TI-STN-02 / LI-STN-02) | 3 | 1 | [TI-STN-02](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4253-6) · [LI-STN-02](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4253-11) | [TI-STN-02](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4253-16) · [LI-STN-02](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4264-782) | 그림 (2026-11-30) · T 케이스 없음 · [LI-STN-02/Case](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4268-1369) Case 1 |

### 컴포넌트 없이 그린 요소
| 요소 이름 (종류) | 하는 일 | 쓴 곳 (CID · 디스크립션 번호) | 어디서 (후보 ID / 신규로 만듦 / 기존 화면에서 따옴) | 원본 요약 (기존 화면에서 따옴만: 크기 · 모서리 · 줄 × 칸 · 도형 · 글자 · 인스턴스) | Figma 링크 |
| --- | --- | --- | --- | --- | --- |
| 콘텐츠 영역 바탕 (사각형) | 화면 콘텐츠 영역 바탕 | TI-STN-02 · LI-STN-02 전체 | 기존 화면에서 따옴 | 1701×983 · 모서리 0 · 도형 1 · 글자 0 · 인스턴스 0 | [T](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4253-360) |
| General 영역 바탕 (사각형) | General 영역 틀 | TI-STN-02 (1657×183) · LI-STN-02 (1657×412) | 기존 화면에서 따옴 | T 1657×183 · L 1657×412 · 모서리 0 · 도형 1 | [T](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4253-361) |
| Log Management 영역 바탕 (사각형) | Log Management 영역 틀 | TI-STN-02 · LI-STN-02 6 | 기존 화면에서 따옴 | 1657×156 · 모서리 0 · 도형 1 | [T](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4253-362) |
| 폴더 아이콘 (아이콘) | [폴더 경로 선택] 버튼 아이콘 | LI-STN-02 3-2 | 기존 화면에서 따옴 (Common UX 페이지에 아이콘 컴포넌트 없음) | 24×24 · 흰색 · 인스턴스 1 `File&Folder/Folder_Open_Outlined` (원본과 같은 컴포넌트) | [L](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4264-1782) |
| 케이스 초록 띠 · 노란 띠 · 화살표 (띠 · 글자) | 케이스 제목 · 조건 · 흐름 표시 | LI-STN-02/Case Case 1 | 기존 화면에서 따옴 | 초록 띠 60 높이 #C3F286 글자 1 (너비 1920 → 케이스 프레임 2252) · 노란 띠 2개 1647×54 #F2E786 인스턴스 `Type=Text, State=Default` (원본과 같은 컴포넌트) · 화살표 글자 3 (32) | [Case](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4268-1369) |
| 케이스 장면 조각 (자른 화면) | Case 1-1 Language · [Save] 장면 | LI-STN-02/Case Case 1-1 | 기존 화면에서 따옴 (원본처럼 새 LI-STN-02 화면을 같은 자리로 잘라 넣음) | Scene 1 540×62 · Scene 2 165×70, 잘린 화면 1개씩 | [Case](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4268-1369) |

### 근거로 풀린 것
| 질문 | 푼 근거 |
| --- | --- |
| Save Toast 코드 (기존 디스크립션에 문구만) | Toast 카탈로그에 없어 Toast_003 새 줄 (`flow/3-design-case3.md` 3-2 "없음") |

### 찾은 것
- 화면 MD: 2026-11-30 TI-STN-02 · LI-STN-02 To-Be 화면 MD를 asis에서 새로 씀(3-2). 번호는 asis 그대로(TI 0 · 2 · 2-1 · 6 · 6-1 · 6-2 · 7 · 7-1, LI 0 ~ 3-2 · 6 ~ 7-3), TI 1 Language(제거된 요소)는 지움(C9)
- 규칙에 없어 판단한 곳: asis 화면 MD가 하위 줄 들여쓰기를 잃고 추출돼 있어(모두 1단), 라벨 · 내용 줄로 2단 · 3단을 나눔(내용은 그대로)
- Figma (2026-11-30): T · L 화면 영역은 Common UX(LNB · GNB · Radio · Dropdown · Calendar · Text Input · Square)로 그림. 6-1 Log Date Range는 원본 크기(221)에서 기간 글자가 말줄임돼 231로 넓히고 6-2 [Export] · 번호 표시를 10 옮김(`공통 3-3` 케이스 3 표 ①). 케이스 Case 1의 Toast · Confirm_032 · Alert_049는 원본의 직접 그린 조각 대신 Common UX `Toast`(Single) · `Popup/Alert`(Confirm · Progress / Alert · Error, 카탈로그 Property)로 그리고 Popup 안 버튼은 Size L, 원본처럼 Dim 없이 조각으로 둠. L-IOS Path 라벨은 원본 글자 `Path:` 그대로(화면 표기 글자 표도 `Path:`)
- 사용자 확인 라벨: TI · LI 2(C1, C6), LI 3-1(Q2, Q3)은 네 방향 모두 5px 안에서 글자를 가려 번호 표시 오른쪽에 둠(`reference-rules/description.md` 5절)
- 검토 질의 1 (2026-11-30): 바뀐 글 표시(`reference-rules/description.md` 7절)를 지우고 TI 번호를 다시 매긴 것(`flow/3-design-case3.md` 3-2 "번호 그대로")은 작업규칙과 다르나 요청자 결정으로 따름. "밑에 케이스도 제거"는 7-3과 이어진 Case 1-2로 보고 Case 1-1은 남김
- 채우기 작업: 패널 · 라벨 · 목록은 플러그인 채우기(J113 TI, J114 LI). 첫 작업 J111은 글꼴 바꾸기(refont)에서 플러그인 오류로 실패하고 남은 노드를 지움(글꼴은 이미 모두 Inter)

## 질문 대기

| 번호 (Q) | 질문 | 관련된 곳 (CID · 디스크립션 번호) | 논의 대상 | T · L 같음 | 풀린 날 · 어떻게 |
| --- | --- | --- | --- | --- | --- |
| Q1 | Log Date Range 처음 들어올 때 기본 기간 (기존 화면에 없음, 화면 예시 7일) | TI-STN-02 · LI-STN-02 #6-1 | | O | 2026-11-30 · 최근 7일 → C12 |
| Q2 | Export / Import Location Path가 비어 있을 때 보이는 것 · 처음 값 (기존 화면에 없음) | LI-STN-02 #3 · #3-1 | | - (L-IOS만) | 2026-11-30 · Placeholder → C13 (문구는 Q9) |
| Q3 | Path에 Windows 경로 형식이 아닌 값을 직접 입력하고 [Save]할 때 안내 (기존 화면은 폴더 선택 때만 Validation, 카탈로그에 Alert 없음) | LI-STN-02 #3-1 · #7 | | - (L-IOS만) | 2026-11-30 · 새 Alert → C14 → Q10 답으로 제외 (안내 없음, 저장 막지 않음) |
| Q4 | [Export] 실패(경로 없음 · USB 없음 등) 안내 (기존 화면에 없음. L-IOS는 Alert_053 "Export failed." 후보). T-IOS는 2026-11-30 답 "따로 실패 Alert 주지 않음"(브라우저 다운로드 목록에서 확인) → C15, L-IOS만 남음 | LI-STN-02 #6-2 (TI-STN-02 #6-2는 풀림) | | - (L-IOS만 남음) | 2026-11-30 · L-IOS Alert_053 → C17 (T-IOS는 안내 없음 → C15) |
| Q5 | T-IOS [Export] 내려받기 방식: 웹 브라우저 다운로드 (요청자 답, POL-SYS-004 규칙 2 · POL-COM-006 규칙 3과 다름) | TI-STN-02 #6-2 | DS-0019 | - (T-IOS만) | 2026-11-30 · DS-0019 결정 (제안 나: T-IOS 모든 Export를 웹 브라우저 다운로드로) |
| Q6 | L-IOS Language 설정 범위(이 PC만) · 적용 시점(다시 시작, Confirm_032) (정책서에 없음) | LI-STN-02 #1 · #7-2 | DS-0020 | - (L-IOS만) | 2026-11-30 · DS-0020 결정 (제안 가, 7개 언어 설정도 정책에 반영) |
| Q7 | General 영역 저장 조건(CURECA Status Ready · Not Initialized, Alert_049)과 T-IOS에도 두는지 (정책서에 없음) | LI-STN-02 #7 · #7-3, TI-STN-02 #7 | DS-0021 | O | 2026-11-30 · DS-0021 결정 (제안 가: L-IOS만, TI-STN-02 #7에는 두지 않음) |
| Q9 | LI-STN-02 3-1 Path Placeholder 문구 (Q2 답으로 생김, 기존 화면 · 정책서 · Common UX에 없음. 안: Enter or select a folder path) | LI-STN-02 #3-1 | | - (L-IOS만) | 2026-11-30 · 안대로 (Enter or select a folder path) → C13 |
| Q10 | 새 Alert(직접 입력 Path 형식 오류) 문구 · 코드 (Q3 답으로 생김. 안: Invalid path. / Enter the path in Windows format (e.g., D:\Backup\Config). / [OK] → 닫힘 · 저장하지 않음) | LI-STN-02 #3-1 · #7 | | - (L-IOS만) | 2026-11-30 · 제외 ("반드시 그럴 필요 없어, 제외", 다른 경로도 저장할 수 있어야 함) → C14 되돌림 |
| Q8 | 0 메뉴 정의에 "백업 · 복원은 서버에서 관리함"을 알릴지 (POL-SYS-004 질문 3) | TI-STN-02 · LI-STN-02 #0 | | O | 2026-11-30 · 알림 → C16 |

## 변경 확인

| 번호 (C) | 기존 화면 | 바꿔 그린 것 | 화면 표기 글자 (기존 → 새) | 관련된 곳 (CID · 디스크립션 번호) | 근거 | T · L 같음 | 업데이트 메모 (O / -) | 확인한 날 · 답 (맞음 / 되돌림) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| C1 | Session Timeout 기본값 · 적용 상태가 없음 | 기본 Off, CURECA Status가 Ready 또는 Not Initialized일 때만 적용 (POL-ACC-008 규칙 1 · 3) | | TI-STN-02 · LI-STN-02 #2 · #2-1 | POL-ACC-008, TI-STN-02-R03 · LI-STN-02-R03 | O | O | 맞음 (2026-11-30) |
| C2 | [Export] "전체 로그를 하나의 파일로 Packaging 하여 지정된 폴더 경로에 저장" | 고른 기간의 Log를 내려받음, 파일 형식 · 구성은 적지 않음 (POL-SYS-004 규칙 2) | | TI-STN-02 · LI-STN-02 #6-2 | POL-SYS-004, R09 | O | O | 맞음 (2026-11-30) |
| C3 | T-IOS [Export]에 L-IOS 팝업 동작과 윈도우 탐색기 경로 지정이 함께 있음 | T-IOS 동작만: 웹 브라우저 다운로드로 바로 내려받음 (요청자 답, DS-0019 답 전 Q5) | | TI-STN-02 #6-2 | 요청자 확인 2, TI-STN-02-R07, DS-0019 | - (T-IOS만) | O | 맞음 (2026-11-30) |
| C4 | L-IOS [Export]에 T-IOS 동작이 함께 있음, Common UX 참조 COMM-5-j(4/4) | L-IOS 동작만(경로 저장 또는 USB 저장 Popup), Common UX 참조 COMM-5-m(2/4) (POL-SYS-004 규칙 2) | | LI-STN-02 #6-2 | POL-SYS-004 규칙 2, comm-index COMM-5-m(2/4) | - (L-IOS만) | - | 맞음 (2026-11-30) |
| C5 | 메뉴 정의 "시스템 설정 및 데이터 백업, 복구, 로그 추출" | "데이터 백업, 복구"를 지움 (POL-SYS-004 규칙 4) | | TI-STN-02 · LI-STN-02 #0 | POL-SYS-004 규칙 4, R01 (요청자 확인 6) | O | - | 맞음 (2026-11-30) |
| C6 | Session Timeout 안내 글이 잠금(lock) 뜻 | 자동 로그아웃 뜻으로 (POL-ACC-008 정의 · 규칙 4) | `*Automatically locks the system after a period of inactivity. → *Automatically logs out after a period of inactivity.` | TI-STN-02 · LI-STN-02 #2 (LID-STN-174) | TI-STN-02-R04 (요청자 확인 8 안 1) | O | O | 맞음 (2026-11-30) |
| C7 | 시간 단위 한국어 "분" | 영어 표기 min | `60 분 → 60 min` | TI-STN-02 · LI-STN-02 #2-1 | TI-STN-02-R06 · LI-STN-02-R05 | O | O | 맞음 (2026-11-30) |
| C8 | 오타 "Languge" | Language | `Languge → Language` | LI-STN-02 #1 (화면 글자 · 제목) | LI-STN-02-R02 (오타) | - (T-IOS는 Language 없음) | - | 맞음 (오타, 2026-11-30) |
| C9 | TI-STN-02 1 Language (번호 블록 전체에 취소선, v2.1.17 Profile 팝업으로 옮김) | 제거된 요소 1개 지움 (기존 디스크립션에서 이미 지운 기능) | `Languge → 없음` (기존 원본도 취소선) | TI-STN-02 #0 (사용자 확인 목록 0번 블록, 라벨 없음) | `flow/3-design-case3.md` 3-2 번호 | - (T-IOS만) | - | 맞음 (2026-11-30) |
| C10 | 영역 · 요소 블록에 Common UX 참고 줄이 없음 | 공통 UX 참고 줄 더함 (COMM-5-q · 5-h(1/2) · 5-d · 5-c · 5-u · 5-m(4/4) · 5-t · 5-m(2/4)) | | TI-STN-02 · LI-STN-02 전체 | `flow/3-design.md` 공통 3-3 "공통 UX 참고", description.md 5절 | O | - | 맞음 (Common UX, 2026-11-30) |
| C12 | Log Date Range 처음 기간이 없음 | Default : 최근 7일 (오늘 포함) | | TI-STN-02 · LI-STN-02 #6-1 | Q1의 답 | O | O | 맞음 (2026-11-30) |
| C13 | Path가 비어 있을 때 정의 없음 | 값이 없을 때 Placeholder 노출 : Enter or select a folder path (Q9) | `없음 → Enter or select a folder path` | LI-STN-02 #3-1 | Q2의 답 | - (L-IOS만) | O | 맞음 (2026-11-30) |
| C14 | 직접 입력한 Path 형식 오류 안내 없음 | [Save] 때 Windows 경로 형식이 아니면 Alert 노출 · 저장하지 않음 (문구 · 코드는 Q10) | | LI-STN-02 #3-1 · #7 | Q3의 답 | - (L-IOS만) | O | 되돌림 (2026-11-30, Q10 답: 제외) |
| C15 | T-IOS [Export] 실패 안내 없음 | 별도 Alert 없음, 다운로드 실패는 웹 브라우저 다운로드 목록에서 확인 | | TI-STN-02 #6-2 | Q4의 답 (T-IOS) | - (T-IOS만) | - | 맞음 (2026-11-30) |
| C16 | 백업 · 복원 안내 없음 | 0 정의에 "데이터 백업 · 복원은 서버에서 관리하며 이 화면에서 제공하지 않음" 더함 | | TI-STN-02 · LI-STN-02 #0 | Q8의 답 | O | - | 맞음 (2026-11-30) |
| C17 | L-IOS [Export] 실패 안내 없음 | 파일을 저장하지 못한 경우 Alert 노출 : Alert_053 | | LI-STN-02 #6-2 | Q4의 답 | - (L-IOS만) | O | 맞음 (2026-11-30) |
| C18 | TI 디스크립션 번호 0 · 2 · 2-1 · 6 · 6-1 · 6-2 · 7 · 7-1 (제거된 요소로 빈 번호 많음) | 1번부터 다시 매김: 2 → 1, 2-1 → 1-1, 6 → 2, 6-1 → 2-1, 6-2 → 2-2, 7 → 3, 7-1 → 3-1 | | TI-STN-02 전체 (화면 번호 표시 · 패널 · 화면 MD 표) | 검토 질의 1 | - (T-IOS만) | - | 맞음 (2026-11-30) |
| C19 | LI 3-2 Validation에 「(예, C:\, D:\ 기타 Local Disk 경로)」 | 그 줄 지움 | | LI-STN-02 #3-2 | 검토 질의 1 | - (L-IOS만) | - | 맞음 (2026-11-30) |
| C20 | LI 7-3 Alert_049 (저장 불가) 블록, LI-STN-02/Case Case 1-2 | 7-3 블록 지움(내용은 7 저장 조건에 있음), 7의 「(7-3)」 지움, Case 1-2 조각(노란 띠 · 설명 · Alert_049 · 번호 7-3) 지움 | | LI-STN-02 #7 · #7-3, LI-STN-02/Case | 검토 질의 1 | - (L-IOS만) | - | 맞음 (2026-11-30) |
| C21 | 디스크립션 · 케이스의 바뀐 글 표시(빨간 글씨 · 빨간 / 검은 취소선) | 취소선 글은 지우고 빨간 글씨는 검정으로 | | TI-STN-02 · LI-STN-02 전체 | 검토 질의 1 | O | - | 맞음 (2026-11-30) |
| C11 | 오타 · 띄어쓰기 | `Cureca → CURECA` · `Session Timeout설정 → Session Timeout 설정` · `직접 입력도 또는 → 직접 입력 또는` | | TI-STN-02 · LI-STN-02 #0 · #2-1, LI-STN-02 #3-1 | 오타 (R02, 뒤 단계용 5 · 6) | O | - | 맞음 (오타, 2026-11-30) |

## 검토 질의

| 번호 | 받은 날 | 출처 (요청자 · 고객 UX 검토 · 고객 UI 검토) | 질의 | 관련된 곳 (CID · 디스크립션 번호) | 처리 | 처리한 날 |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 2026-11-30 | 요청자 (Workbench R003 답) | "취소선들은 삭제해주고, 빨간 글씨도 제거해줘. L-IOS는 3-2에서 「(예, C:\, D:\ 기타 Local Disk 경로)」 이 내역은 제거해도 될거 같아. 7-3내용은 7번에 포함되어 있는 것 같은데, 제거해주면 되고, 밑에 케이스도 제거해줘 / T-IOS는 우선 번호 1번부터 다시 매겨줄래? … 최종적으로 빨간 글씨도 제거해주면 될거 같아" | TI-STN-02 전체 · LI-STN-02 #3-2 · #7 · #7-3 · Case 1-2 | 고침 (C18 · C19 · C20 · C21) | 2026-11-30 |

## 언어셋

| 변경 상태 | CID · 출처 | Language ID | English (변경은 변경 전 → 변경 후) | 번역 대상 (O / - 이유) | 언어셋 DB 대조 |
| --- | --- | --- | --- | --- | --- |
| 변경 | TI-STN-02 화면 1 · LI-STN-02 화면 2 안내 문구 | LID-STN-174 | * Automatically locks the system after a period of inactivity. → *Automatically logs out after a period of inactivity. | O | 없음 |
| 변경 | TI-STN-02 화면 1-1 · LI-STN-02 화면 2-1 ({n} min) | LID-STN-173 | minutes → min | - (단위) | 없음 |
| 신규 | LI-STN-02 화면 1 · 케이스 Case 1-1 | LID-STN-170 | Language (기존 화면 Languge) | O | 있음 (LID-STN-170) |
| 제거 | TI-STN-02 (DB 비고: 필드 레이블) | LID-STN-170 | Language | - (제거) | 있음 |
| 신규 | LI-STN-02 디스크립션 3-1 (Placeholder) | | Enter or select a folder path | O | 없음 |
| DB 맞춤 (제거) | TI-STN-02 (DB 비고: Language 옵션 값) | LID-STN-171 | English | - (제거) | 있음 |
| DB 맞춤 (표기) | LI-STN-02 화면 3 안내 문구 | LID-STN-177 | * Please configure a network location … → *Please configure a network location … (표기 규칙) | O | 있음 |
| DB 맞춤 (표기) | TI-STN-02 화면 2 · LI-STN-02 화면 6 안내 문구 | LID-STN-187 | * Export system activity … → *Export system activity … (표기 규칙) | O | 있음 |
| DB 맞춤 (추가) | LI-STN-02 디스크립션 1 (Language 목록) | | Deutsch · Español · Français · Italiano · Português · 한국어 | - (언어 이름은 그 언어 표기 그대로) | 없음 |
| DB 맞춤 (추가) | LI-STN-02 케이스 Case 1-1 (Confirm_032) | | Restart to apply the language? | O | 없음 |
| DB 맞춤 (추가) | LI-STN-02 케이스 Case 1-1 (Confirm_032) | | The new language will be applied after L-IOS restarts. You can restart now or later. | O | 없음 |
| DB 맞춤 (추가) | LI-STN-02 케이스 Case 1-1 (Confirm_032) | | Later | O | 없음 |
| DB 맞춤 (추가) | LI-STN-02 케이스 Case 1-1 (Confirm_032) | | Restart Now | O | 없음 |

**새로 넣을 줄**

| English | Type | German | Portuguese | Spanish | Italian | French | 검증 상태 | 가장 긴 언어 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| *Automatically logs out after a period of inactivity. | txt | *Automatische Abmeldung nach einer Zeit der Inaktivität. | *Termina a sessão automaticamente após um período de inatividade. | *Cierra la sesión automáticamente tras un período de inactividad. | *Disconnette automaticamente dopo un periodo di inattività. | *Déconnexion automatique après une période d'inactivité. | AI 번역 | PT |
| min | txt | - | - | - | - | - | AI 번역 | - |
| Enter or select a folder path | txt | Ordnerpfad eingeben oder auswählen | Introduza ou selecione o caminho da pasta | Introduzca o seleccione la ruta de la carpeta | Inserisci o seleziona il percorso della cartella | Saisissez ou sélectionnez le chemin du dossier | AI 번역 | IT |
| Deutsch · Español · Français · Italiano · Português · 한국어 | txt | - | - | - | - | - | AI 번역 | - |
| Restart to apply the language? | txt | Neu starten, um die Sprache anzuwenden? | Reiniciar para aplicar o idioma? | ¿Reiniciar para aplicar el idioma? | Riavviare per applicare la lingua? | Redémarrer pour appliquer la langue ? | AI 번역 | DE |
| The new language will be applied after L-IOS restarts. You can restart now or later. | txt | Die neue Sprache wird nach dem Neustart von L-IOS übernommen. Sie können jetzt oder später neu starten. | O novo idioma será aplicado após o reinício do L-IOS. Pode reiniciar agora ou mais tarde. | El nuevo idioma se aplicará después de reiniciar L-IOS. Puede reiniciar ahora o más tarde. | La nuova lingua verrà applicata dopo il riavvio di L-IOS. Puoi riavviare ora o più tardi. | La nouvelle langue sera appliquée après le redémarrage de L-IOS. Vous pouvez redémarrer maintenant ou plus tard. | AI 번역 | FR |
| Later | btn | Später | Mais tarde | Más tarde | Più tardi | Plus tard | AI 번역 | PT |
| Restart Now | btn | Jetzt neu starten | Reiniciar agora | Reiniciar ahora | Riavvia ora | Redémarrer maintenant | AI 번역 | FR |

- UI팀에 넘길 것: 만들지 않음 (요건 1 UI 작업 대상 아님, 케이스 3). 언어셋 DB는 5단계에서 고침

## 요청자 확인

| # | 생긴 날 | 단계 · 절차 (질문 번호 또는 `예외`) | 물은 것 | 관련된 곳 (CID · 디스크립션 번호 · Language ID) | 답을 받을 때까지 둔 모습 (예외 질문만) | 답 (날짜) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 2026-11-30 | 1단계 · 절차 5 (질문 6) | 반영 대기 묶음 1 오타 · 영어 표기 반영 여부 | TI-STN-02-R02 · R06, LI-STN-02-R02 · R05 | | 반영 (2026-11-30) |
| 2 | 2026-11-30 | 1단계 · 절차 5 (질문 6) | 반영 대기 묶음 2 디스크립션 정리 반영 여부 | TI-STN-02-R01 · R04 · R07, LI-STN-02-R01 | | 어떻게 반영하는지 물음: "L은 특정 저장되는 공통팝업을 띄워야 하고, T는 web 브라우저 환경이라 바로 브라우저 단위 다운로드 기능이 제공되면 됨" (2026-11-30) → TI-STN-02-R07은 이 답대로 반영, R01 · R04는 요청자 확인 6 · 7로 다시 물음 |
| 3 | 2026-11-30 | 1단계 · 절차 5 (질문 6) | 반영 대기 묶음 3 정책 반영 반영 여부 | TI-STN-02-R03 · R09, LI-STN-02-R03 · R09 | | 반영 (2026-11-30) |
| 4 | 2026-11-30 | 1단계 · 절차 5 (질문 6) | 반영 대기 묶음 4 Language 7개 언어 반영 여부 (TI-STN-02는 Language를 지운 화면) | TI-STN-02-R10, LI-STN-02-R10 | | L만 반영 · T 제외 (2026-11-30) |
| 5 | 2026-11-30 | 1단계 · 절차 5 (질문 7) | 요건 목록과 흐름대로 진행할지 · 2단계로 넘어갈지 | 요건 1 | | 이대로 진행 (2026-11-30) |
| 6 | 2026-11-30 | 1단계 · 절차 5 (질문 6, 다시 물음) | 반영 대기 TI-STN-02-R01 · LI-STN-02-R01 (0 메뉴 정의 "데이터 백업, 복구" 지움) 반영 여부 | TI-STN-02-R01, LI-STN-02-R01 | | 반영 (2026-11-30, "모두 추천대로 진행") |
| 7 | 2026-11-30 | 1단계 · 절차 5 (질문 6, 다시 물음) | 반영 대기 TI-STN-02-R04 (Session Timeout 안내 글을 로그아웃 뜻으로) 반영 여부 | TI-STN-02-R04, LID-STN-174 | | 무슨 문구로 고치는지 물음 (2026-11-30) → 요청자 확인 8로 문구 안을 드리고 다시 물음 |
| 8 | 2026-11-30 | 1단계 · 절차 5 (질문 6, 다시 물음) | TI-STN-02-R04 문구: 안 1 `*Automatically logs out after a period of inactivity.` / 안 2 `*Automatically logs you out after a period of inactivity.` / 바꾸지 않음 (LID-STN-174 법인 검토 완료 문구 그대로) / 이번엔 안 함. 요청자 확인 6(Q2-1)도 함께 다시 물음 | TI-STN-02 · LI-STN-02 #2 안내 글, LID-STN-174 | | 안 1 (2026-11-30, "모두 추천대로 진행") |
| 9 | 2026-11-30 | 2단계 · 절차 6 (질문 1) | 정책 수정 범위 1 ~ 3 (DS-0019 T-IOS 브라우저 다운로드 범위 가 / 나, DS-0020 Language 범위 · 적용 시점, DS-0021 General 저장 조건 가 / 나)과 3단계로 넘어갈지 | DS-0019 · DS-0020 · DS-0021 | | Q1 나 · Q2 반영("이번에 7개 국어 설정 들어간 것 정책에도 반영되어 업데이트되어야 해") · Q3 가 · Q4 넘어감 (2026-11-30) |

## 이 작업의 논의 대상

| 논의 대상 | 상태 (논의 중 / 결정) | 내용 한 줄 | 5단계 반영 |
| --- | --- | --- | --- |
| DS-0019 | 종료 | T-IOS Log [Export]는 웹 브라우저 다운로드 (POL-SYS-004 규칙 2, 범위에 따라 POL-COM-006 규칙 3) | 정책서 POL-SYS-004 규칙 2 · POL-COM-006 규칙 3 고침, 영향 화면 반영 대기 23개 (2026-11-30) |
| DS-0020 | 종료 | L-IOS Language 설정 범위 · 적용 시점 (POL-COM-004 규칙 더함) | 정책서 POL-COM-004 규칙 2 고침 · 규칙 5 추가 (2026-11-30) |
| DS-0021 | 종료 | System Setting General 저장 조건 (POL-SYS-004 규칙 더함) | 정책서 POL-SYS-004 규칙 6 추가 (2026-11-30) |
## 이 작업이 남긴 것

- 5단계 (2026-11-30): IA 해당 없음 (새 CID · IA 변경 없음) / 반영 대기: 이 작업 항목 13개 `반영 완료 (2026-11-30)` → `pending/closed.md`, 영향 화면 항목 23개 (DS-0019) / User Type · L-IOS Client Mode 해당 없음 (권한 · 모드 표와 같음) / 정책: POL-SYS-004 규칙 2 · 6, POL-COM-006 규칙 3, POL-COM-004 규칙 2 · 5, DS-0019 · 0020 · 0021 종료 / 언어셋: 변경 2 · 신규 2 (그중 1줄은 원본에 이미 있음) · 제거 1 · DB 맞춤 8 (표기 2 · 제거 1 · 추가 5묶음 = 새 줄 11), 새 ID LID-STN-442 ~ 452 / 화면 변경 이력 1줄 / Alert / Confirm 페이지 Alert_053 Menu (CID) 고침. 이 PC에 `node/ds-list.js`가 없어 `discussions/list.md`는 같은 모양으로 직접 고침

- 다른 화면의 반영 대기 항목: TI-EVT-P-R08, TI-TMG-01-R09, TI-SPT-01-R10, TI-SPT-02-R08, TI-SPT-03-R07, TI-IVT-06-T-R11, TI-STA-01-01-R07, TI-STA-01-02-R06, TI-STA-02-01-R08, TI-STA-02-02-R05, TI-STA-03-01-R08, TI-STA-03-02-R07, TI-STA-04-01-R10, TI-STA-04-02-R06, TI-STA-05-01-R10, TI-STA-05-02-R06, TI-STA-06-01-R11, TI-STA-06-02-R08, TI-STA-07-01-R13, TI-STA-07-02-R07, TI-STA-08-01-R09, TI-STA-08-02-R06, TI-INF-03-01-R09 (DS-0019, 2026-11-30)
- 고친 카탈로그 줄: Toast_003 — 새 줄 (`alert/toast-catalog.csv`, TI-STN-02 · LI-STN-02 [Save] 저장 완료) / Confirm_009 — 사용 화면에서 TI-STN-02 뺌 (T-IOS에 Export / Import Location 없음) · Figma 반영 (2026-11-30, Confirm 표 Menu (CID)에 TI-STN-02가 없어 고칠 것 없음) / Alert_053 — 사용 화면에 LI-STN-02 더함 (Q4 답, 2026-11-30) · Figma 반영 (2026-11-30, Alert / Confirm 페이지 Alert 표 Menu (CID)에 Setting (LI-STN-02))
