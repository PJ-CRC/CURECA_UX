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
basis:
basis_versions:
  rules:
  policy:
  glossary:
  screens:
  common_ux:
started: 2026-12-02
---
# 작업 기록: SMTP Setting 화면을 SMTP Setting_asis 기준으로 SMTP Setting_tobe 페이지에 다시 그림

## 단계

| 단계 | 끝낸 날 | 마침 점검 | 남긴 것 |
| --- | --- | --- | --- |
| 1. 시작 · 요건 정의 | 2026-12-02 | 요청자 확인 (2026-12-02) | 겹치는 다른 작업: 없음 |
| 2. 근거 · 분석 | | | |
| 3. 화면 설계 | | | |
| 4. 수정 · 확인 | | | |
| 5. 완료 | | | |

이어서 작업할 곳: 2단계 · 처음부터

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
- UI 작업: 대상 아님 (케이스 3 기본값, 4단계 UX 확정 때 다시 정함)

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
| 1 | 1. 기능 정의가 안 된 요소: Password 칸의 눈 아이콘(Interface/Eye_Slash_Outlined) 동작(보이기 · 숨기기)이 디스크립션에 없음 | TI-STN-06 #3 | 3단계 질문 대기 | |
| 2 | 1. 기능 정의가 안 된 요소: [Verify] 성공 문구(`User ID and Password verified successfully.`)가 User ID · Password를 다시 바꾸면 사라지는지, 처음 들어왔을 때 보이는지가 없음 | TI-STN-06 #3-1 | 3단계 질문 대기 | |
| 3 | 1. 기능 정의가 안 된 요소: Authentication Status가 Disable일 때 User ID · Password 칸이 비활성인지 없음 (케이스는 Use SMTP Feature Disable일 때 Password · Verify만 `Disabled 상태`) | TI-STN-06 #3 · Case 1 (Disable) | 3단계 질문 대기 | |
| 4 | 2. Alert · Confirm 보완 필요 지점: 값을 바꾼 뒤 [Save] 없이 다른 메뉴로 나갈 때 묻는지 없음 | TI-STN-06 #5 | 2단계 | |
| 7 | 3. 이번에 넣기로 한 `대기 (확인 필요)` 항목: TI-STN-06-R03 Port Number 입력 조건 (요청자 확인 3 "반영") | TI-STN-06 #2 | 2단계 | |
| 8 | 3. 이번에 넣기로 한 항목: TI-STN-06-R02 Use SMTP Feature를 Disable로 바꿨을 때 저장 방식 (PD-0002 팀 논의, 요청자 확인 2 "3단계 질문 대기") | TI-STN-06 #1 · #5 | 3단계 질문 대기 | |
| 5 | 5. 대상 화면에서 찾은 고칠 점: 케이스 프레임 맨 위 항목 이름 `Use SMTP Settings` → `Use SMTP Feature` (기획 화면 · 디스크립션 1과 다름) | TI-STN-06/Case Case 1 (Disable) | 3단계 | |
| 9 | 3. 이번에 넣기로 한 항목: TI-STN-06-R01 SMTP Server 예시 값을 무엇으로 바꿀지 (요청자 확인 1 "3단계에서 질문할 수 있게", 안: `smtp.example.com` / `192.168.0.100` / 바꾸지 않음) | TI-STN-06 #2 | 3단계 질문 대기 | |
| 6 | 5. 대상 화면에서 찾은 고칠 점: 원본 케이스 프레임에 `Case 1.`이 두 번 있음 (SMTP 계정 불일치 · SMTP 사용 여부 Disable). 번호를 어떻게 둘지는 3단계 케이스 3 규칙대로 | TI-STN-06/Case | 3단계 | |

## 대상 화면의 반영 대기 항목

| 묶음 (근거) | 화면 (CID) | 항목 ID | 변경 전 | 변경 후 | 반영 / 이번엔 안 함 / 제외 (바꾸지 않음) |
| --- | --- | --- | --- | --- | --- |
| 1 화면 예시 값 (화면) | SMTP Setting (TI-STN-06) | TI-STN-06-R01 | SMTP Server 예시 값이 파일 경로("\\192.168.0.100\data\csv") | 서버 주소 예시로 (예: smtp.example.com) | 반영 (2026-12-02, 요청자 확인 1: 3단계 질문 대기로 그림) |
| 2 Disable 저장 방식 (PD-0002, POL-SYS-003 규칙 4) | SMTP Setting (TI-STN-06) | TI-STN-06-R02 | 5 Use SMTP Feature를 Enable에서 Disable로 바꿔 저장하는 경우 [Save]가 비활성화되어 끌 수 없음 | 팀 논의 후 정함 | 반영 (2026-12-02, 요청자 확인 2: 3단계 질문 대기로 그림) |
| 3 무엇으로 바꿀지 아직 정해지지 않은 항목 (헌법 8조) | SMTP Setting (TI-STN-06) | TI-STN-06-R03 | 2 "입력 조건 없음" (Port Number 형식) | 숫자만 등 조건 확인 | 반영 (2026-12-02, 요청자 확인 3) |

- 묶음 1 · 2는 "변경 후"에 바뀔 글 · 동작이 정해져 있지 않아 항목으로 꺼내 안을 붙여 물음(요청자 확인 1 · 2)
- 묶음 3(`대기 (확인 필요)`)은 정책 · 기준데이터로 풀릴 수 있어, "반영"이면 2단계로 넘김(요청자 확인 3)

## 근거
<!-- 2단계. 틀은 flow/2-evidence.md "작업 기록에 쓰는 것"의 "근거 틀" -->

## 설계
<!-- 3단계. 틀은 flow/3-design.md "남는 것". 질문 대기 · 변경 확인은 이 절이 아니라 아래 표에 적음 -->

## 질문 대기

| 번호 (Q) | 질문 | 관련된 곳 (CID · 디스크립션 번호) | 논의 대상 | T · L 같음 | 풀린 날 · 어떻게 |
| --- | --- | --- | --- | --- | --- |

## 변경 확인

| 번호 (C) | 기존 화면 | 바꿔 그린 것 | 화면 표기 글자 (기존 → 새) | 관련된 곳 (CID · 디스크립션 번호) | 근거 | T · L 같음 | 업데이트 메모 (O / -) | 확인한 날 · 답 (맞음 / 되돌림) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |

## 검토 질의
<!-- 4단계 절차 2번. 틀은 flow/4-revise-verify.md "검토 질의 틀" -->

## 언어셋
<!-- 4단계 절차 4번. 틀은 flow/4-revise-verify.md "언어셋 틀" -->

## 요청자 확인

| # | 생긴 날 | 단계 · 절차 (질문 번호 또는 `예외`) | 물은 것 | 관련된 곳 (CID · 디스크립션 번호 · Language ID) | 답을 받을 때까지 둔 모습 (예외 질문만) | 답 (날짜) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 2026-12-02 | 1단계 · 절차 5 (질문 6) | 반영 대기 TI-STN-06-R01: SMTP Server 예시 값을 무엇으로 바꿀지 (안 1 `smtp.example.com` / 안 2 `192.168.0.100` / 바꾸지 않음 / 이번엔 안 함) | TI-STN-06 #2 | | 2026-12-02 서보경: 값 대신 추천 이유를 물음 → 이유(파일 경로 모양이라 오해 소지, `smtp.example.com`은 R01 "변경 후"의 예 · 문서 예시용 도메인)를 알리고 다시 물음 → 2026-12-02 서보경: 반영 (3단계 질문 대기로 그림, "3단계에서 질문할 수 있게") |
| 2 | 2026-12-02 | 1단계 · 절차 5 (질문 6) | 반영 대기 TI-STN-06-R02 (PD-0002): Use SMTP Feature를 Disable로 바꿨을 때 저장 방식 ((나) Disable도 변경으로 보고 [Save] 활성화 / (가) Disable로 바꾸는 순간 자동 저장 / 반영 (3단계 질문 대기로 그림) / 이번엔 안 함) | TI-STN-06 #1 · #5 | | 3단계 질문 대기 (2026-12-02) |
| 3 | 2026-12-02 | 1단계 · 절차 5 (질문 6) | 반영 대기 TI-STN-06-R03 (`대기 (확인 필요)`): Port Number 입력 조건을 이번에 정할지 (반영 / 이번엔 안 함) | TI-STN-06 #2 | | 반영 (2026-12-02) |
| 4 | 2026-12-02 | 1단계 · 절차 5 (질문 7) | 위 요건 목록과 흐름대로 진행하고 2단계로 넘어갈지 (이대로 진행 / 고칠 곳 있음) | | | 이대로 진행 (2026-12-02) |

## 이 작업의 논의 대상

| 논의 대상 | 상태 (논의 중 / 결정) | 내용 한 줄 | 5단계 반영 |
| --- | --- | --- | --- |

## 이 작업이 남긴 것

- 다른 화면의 반영 대기 항목:
- 고친 카탈로그 줄:
