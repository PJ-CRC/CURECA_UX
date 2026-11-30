---
status: 진행 중            # 진행 중 | 끝남 | 멈춤
requester: 서보경
menu: Setting · System Setting (STN)
cids: [TI-STN-02, LI-STN-02]
policies: []
cid_system:
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4195-35118 (UX AI TEST 「System Setting_tobe(작업중)」 페이지)
test: false
basis_start: 2026-11-30 15:07 · history b3a00cfc
basis:
basis_versions:
  rules:
  policy:
  glossary:
  screens:
  common_ux:
started: 2026-11-30
---
# 작업 기록: System Setting 화면을 System Setting_asis 기준으로 System Setting_tobe 페이지에 다시 그림

## 단계

| 단계 | 끝낸 날 | 마침 점검 | 남긴 것 |
| --- | --- | --- | --- |
| 1. 시작 · 요건 정의 | 2026-11-30 | 요청자 확인 (2026-11-30) | 겹치는 다른 작업: 없음 |
| 2. 근거 · 분석 | | | |
| 3. 화면 설계 | | | |
| 4. 수정 · 확인 | | | |
| 5. 완료 | | | |

이어서 작업할 곳: 2단계 · 근거 · 분석 시작 (`flow/2-evidence.md` 처음부터)

## 요청

- 요청 글: "System Setting메뉴 옮겨줘 / 이전 작업방: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-573471" (링크 = 같은 파일 「System Setting_asis(작업중)」 페이지)
- 출처: Workbench 요청 R003 (서보경, 2026-11-30 15:04). 요청 페이지 「System Setting_tobe(작업중)」
- 공유 파일 없음

## 요건 목록

### 요건 1. System Setting 화면을 「System Setting_asis(작업중)」 기준으로 「System Setting_tobe(작업중)」 페이지에 다시 그림
- 요청 상태: 최초
- 경로 분기 기준 (근거) · 읽는 강도: 8 옮겨 다시 그림 (케이스 3) (요청 글 "옮겨줘", 바꾸는 요건 없음) · 케이스 3 (다시 그리기)
- 지나가는 단계: 1 → 2 → 3 → 4 → 5
- UI 작업: 대상 아님 (케이스 3 기본값, 다시 그리며 바뀐 곳이 생기면 4단계 UX 확정 때 다시 정함)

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

없음 (위와 같음. 2단계에서 정책으로 다시 찾음)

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
| 1 | 1. 기능 정의가 안 된 요소: Log Date Range의 처음 들어올 때 기본 기간이 없음 (화면 예시 2026-03-11 ~ 2026-03-17) | TI-STN-02 · LI-STN-02 #6-1 | 3단계 질문 대기 | |
| 2 | 1. 기능 정의가 안 된 요소: Export / Import Location Path가 비어 있을 때 보이는 것 · 기본값이 없음 | LI-STN-02 #3 · #3-1 | 3단계 질문 대기 | |
| 3 | 2. Alert · Confirm 보완 필요 지점: Path에 Windows 경로 형식이 아닌 값을 직접 입력하고 [Save]할 때 안내가 없음 (#3-2 Validation은 폴더 선택 때만) | LI-STN-02 #3-1 · #7 | 2단계 | |
| 4 | 2. Alert · Confirm 보완 필요 지점: [Export] 실패(경로 없음 · USB 없음 등) 때 안내가 없음 | TI-STN-02 · LI-STN-02 #6-2 | 2단계 | |
| 5 | 5. 대상 화면에서 찾은 고칠 점: `경로를 직접 입력도 또는` → `경로를 직접 입력 또는` (오타) | LI-STN-02 #3-1 | 3단계 | |
| 6 | 5. 대상 화면에서 찾은 고칠 점: `Session Timeout설정` → `Session Timeout 설정` (띄어쓰기) | TI-STN-02 · LI-STN-02 #2-1 | 3단계 | |
| 7 | 5. 대상 화면에서 찾은 고칠 점: T-IOS #6-2에 T 동작(윈도우 탐색기)과 L 동작(경로 저장 · USB 저장 팝업)이 섞여 있음, L-IOS #6-2도 T-IOS 동작을 함께 적음. 요청자 답(요청자 확인 2): T-IOS는 웹 브라우저 다운로드로 바로 내려받음, L-IOS는 저장 공통 팝업(COMM-5-j(4/4))을 띄움 → L-IOS #6-2에서 T-IOS 동작을 지움 | TI-STN-02 · LI-STN-02 #6-2 | 3단계 | 요청자 답 (요청자 확인 2) |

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
| 1 | 2026-11-30 | 1단계 · 절차 5 (질문 6) | 반영 대기 묶음 1 오타 · 영어 표기 반영 여부 | TI-STN-02-R02 · R06, LI-STN-02-R02 · R05 | | 반영 (2026-11-30) |
| 2 | 2026-11-30 | 1단계 · 절차 5 (질문 6) | 반영 대기 묶음 2 디스크립션 정리 반영 여부 | TI-STN-02-R01 · R04 · R07, LI-STN-02-R01 | | 어떻게 반영하는지 물음: "L은 특정 저장되는 공통팝업을 띄워야 하고, T는 web 브라우저 환경이라 바로 브라우저 단위 다운로드 기능이 제공되면 됨" (2026-11-30) → TI-STN-02-R07은 이 답대로 반영, R01 · R04는 요청자 확인 6 · 7로 다시 물음 |
| 3 | 2026-11-30 | 1단계 · 절차 5 (질문 6) | 반영 대기 묶음 3 정책 반영 반영 여부 | TI-STN-02-R03 · R09, LI-STN-02-R03 · R09 | | 반영 (2026-11-30) |
| 4 | 2026-11-30 | 1단계 · 절차 5 (질문 6) | 반영 대기 묶음 4 Language 7개 언어 반영 여부 (TI-STN-02는 Language를 지운 화면) | TI-STN-02-R10, LI-STN-02-R10 | | L만 반영 · T 제외 (2026-11-30) |
| 5 | 2026-11-30 | 1단계 · 절차 5 (질문 7) | 요건 목록과 흐름대로 진행할지 · 2단계로 넘어갈지 | 요건 1 | | 이대로 진행 (2026-11-30) |
| 6 | 2026-11-30 | 1단계 · 절차 5 (질문 6, 다시 물음) | 반영 대기 TI-STN-02-R01 · LI-STN-02-R01 (0 메뉴 정의 "데이터 백업, 복구" 지움) 반영 여부 | TI-STN-02-R01, LI-STN-02-R01 | | 반영 (2026-11-30, "모두 추천대로 진행") |
| 7 | 2026-11-30 | 1단계 · 절차 5 (질문 6, 다시 물음) | 반영 대기 TI-STN-02-R04 (Session Timeout 안내 글을 로그아웃 뜻으로) 반영 여부 | TI-STN-02-R04, LID-STN-174 | | 무슨 문구로 고치는지 물음 (2026-11-30) → 요청자 확인 8로 문구 안을 드리고 다시 물음 |
| 8 | 2026-11-30 | 1단계 · 절차 5 (질문 6, 다시 물음) | TI-STN-02-R04 문구: 안 1 `*Automatically logs out after a period of inactivity.` / 안 2 `*Automatically logs you out after a period of inactivity.` / 바꾸지 않음 (LID-STN-174 법인 검토 완료 문구 그대로) / 이번엔 안 함. 요청자 확인 6(Q2-1)도 함께 다시 물음 | TI-STN-02 · LI-STN-02 #2 안내 글, LID-STN-174 | | 안 1 (2026-11-30, "모두 추천대로 진행") |

## 이 작업의 논의 대상

| 논의 대상 | 상태 (논의 중 / 결정) | 내용 한 줄 | 5단계 반영 |
| --- | --- | --- | --- |

## 이 작업이 남긴 것

- 다른 화면의 반영 대기 항목:
- 고친 카탈로그 줄:
