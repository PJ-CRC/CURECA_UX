---
status: 끝남            # 진행 중 | 끝남 | 멈춤
requester: 최고관리자
menu: Instrument (INS)
cids: [TI-INS-02-T, LI-INS-02-T]
policies: [POL-EQP-005]
cid_system:
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST (Instrument_tobe(완료) 페이지)
test: false
basis_start: 2026-12-09 15:34 · history 0a1469679
basis: 2026-12-09 15:55 · history cb5f5b1e4
basis_versions:
  rules: CURECA 작업규칙 @2026-12-07 13:28
  policy: CURECA 정책서 @2026-12-09 15:12
  glossary: 기준데이터 @2026-12-09 15:12
  screens: 화면 정의서 @2026-12-09 15:48
  common_ux: Common UX (common-ux/comm-index.md) @2026-12-09 14:23
started: 2026-12-09
---
# 작업 기록: Instrument All Tab Module 목록에서 Run-time(h) 컬럼 제거

## 단계

| 단계 | 끝낸 날 | 마침 점검 | 남긴 것 |
| --- | --- | --- | --- |
| 1. 시작 · 요건 정의 | 2026-12-09 | 요청자 확인 (2026-12-09) | 겹치는 다른 작업: 없음 |
| 2. 근거 · 분석 | 2026-12-09 | 요청자 확인 (2026-12-09) | DS-0058 결정 |
| 3. 화면 설계 | 2026-12-09 | 기계 검사 통과 (2026-12-09) | 질문 대기 0 · 변경 확인 1 (C1) |
| 4. 수정 · 확인 | 2026-12-09 | 통과 (2026-12-09) | UX 확정 (2026-12-09) · 내부 검토 반영 (요청자 답 Q9, 고객 검토 없이 확정) · UI 확정 해당 없음 (UI 작업 대상 아님, 요청자 답 Q10) · Ver 2.1.18 · 업데이트 메모 T `5689:6406` · L `5689:6408` · 복제본 지움 |
| 5. 완료 | 2026-12-09 | 통과 (2026-12-09) | 반영 |

이어서 작업할 곳: 5단계 · 끝남 (2026-12-09)
~~4단계 · 사용자 확인 목록 반영함(C1 맞음, Figma의 사용자 확인 목록 T · L 지움) · 기계 검사는 고친 화면 없어 3단계 결과 그대로 · 기획 진행 표시 `검토 중 (2026.12.09)`. UX 확정 · UI 작업 줄 · Ver 물음(Workbench R026 보류, 요청자 확인 4 ~ 6 = Q9 ~ Q11). 답 받으면 확정이면 절차 3 순서 4 ~ 8(UI 작업 줄 · Ver 기입 → 업데이트 메모 C1 → UX 확정 · basis → `검토 완료`) 뒤 절차 4, 아직이면 고객 UX 검토 기다림 (다시 읽을 곳: `flow/4-revise-verify.md` 절차 3 · 4 / 작업 기록 "요건 목록" · "변경 확인" · "요청자 확인")

## 요청
- 「여기서 run time 부분 컬럼 제거해줘」 - Workbench 요청 R026 (최고관리자, 2026-12-09 15:33, 페이지 Instrument_tobe(완료), 프레임 지정 없음)
- 공유 파일: 첨부 이미지 1장(`workbench/req_images/R026_1.png`, Module List (34) 표의 Run-time(h) 열에 빨간 상자 표시)

## 요건 목록

### 요건 1. All Tab 1 Module 목록에서 Run-time(h) 열을 없앰
- 요청 상태: 최초
- 경로 분기 기준 (근거) · 읽는 강도: 3 동작 · 조건 · 값 · 순서가 바뀜 (보이는 것은 열 하나가 없어지는 화면 구성 변경이지만, Run-time 표기는 정책 POL-EQP-005(cids에 이 화면)와 디스크립션 1 Run-time 집계 정의로 이어져 있어 더 무거운 쪽으로 가름) · 정책 전부
- 지나가는 단계: 1 → 2 → 3 → 4 → 5
- UI 작업: ~~대상 (목록 열이 없어지고 화면 표기 글자 Run-time(h)가 빠짐)~~ 대상 아님 - 바뀜 (2026-12-09, 최고관리자, 4단계 UX 확정 때 요청자가 대상 아님으로 정함)

| 대상 화면 | 케이스 | 작업 대상 | 근거 |
| --- | --- | --- | --- |
| All Tab (TI-INS-02-T) | 1 | O | 요청 이미지의 Module List 표 (열 Module · Connected · Status · Door · Enabled · Run-time(h) · Event) |
| All Tab (LI-INS-02-T) | 1 | O | 짝 화면 · 함께 고침 (두 화면에 같은 기능: 디스크립션 1 열 구성 · Run-time 정의가 같음) |
| Management Popup (TI-INS-02-01-P) | 1 | X | 찾은 화면 · 넣지 않음 (요청자 답, 2026-12-09) |
| Management Popup (LI-INS-02-01-P) | 1 | X | 찾은 화면 · 넣지 않음 (요청자 답, 2026-12-09) |

작업이 지나가는 단계: 1 → 2 → 3 → 4 → 5

### 찾았지만 대상 아님

| 찾은 화면 (CID) | 찾은 법 (말 · 번호 · CID) | 대상이 아닌 이유 |
| --- | --- | --- |
| Run Report Detail (TI-INF-03-02) | 같은 글자 Run-time(h) | 한 Run의 Module / Unit 가동 시간 요약(디스크립션 4)이라 장비 목록의 누적 Run-time 열과 하는 일이 다름 |
| Instrument _ Run-time Trend (TI-STA-05-01) · Run-time Trend Table (TI-STA-05-02) | 같은 글자 Run-time (asis 화면 MD, To-Be 화면 MD 없음) | 통계 메뉴의 Run-time 추이 화면이라 장비 목록의 열과 하는 일이 다름 |

### 영향 화면

없음 - 같은 글자 · Common UX 번호(COMM-5-g · COMM-5-l) · 호출 관계로 찾았으나 다른 메뉴에서 맞춰 고칠 화면이 없음 (정책으로 찾는 화면은 2단계에서 더함)

## 읽은 화면

| 화면 (CID) | 읽은 것 (화면 MD / 기획 프레임 / 케이스 프레임 / 호출 화면) | Figma 링크 |
| --- | --- | --- |
| All Tab (TI-INS-02-T) | 화면 MD (tobe) 전부, 기획 프레임 Module Table 머리 줄 | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4231-5715 |
| All Tab (LI-INS-02-T) | 화면 MD (tobe) 전부, 기획 프레임 Module Table 머리 줄 | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4235-16516 |
| Management Popup (TI-INS-02-01-P) | 호출 화면 · 화면 MD (tobe)의 Run-time 열 · 정의 | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4228-8 |
| Management Popup (LI-INS-02-01-P) | 호출 화면 · 화면 MD (tobe)의 Run-time 열 · 정의 | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4228-16 |

## 뒤 단계용 확인 항목(claude)

| # | 무엇 (절차 4번 순서 3 "뒤 단계로 넘김"의 1 ~ 5) | 관련된 곳 (CID · 디스크립션 번호) | 넘기는 곳 (2단계 / 3단계) | 이어진 번호 (Q · C · 논의 대상 ID / 근거로 풀림) |
| --- | --- | --- | --- | --- |
| 1 | 4. 요청과 기존 화면이 맞지 않는 곳: 열을 없애면 디스크립션 1의 Run-time 표기 · 집계 정의(작업 배정 균등화 포함)를 이 화면에서 지울지, Management Popup · 정책 POL-EQP-005로만 둘지 | TI-INS-02-T · LI-INS-02-T #1 | 2단계 | 근거로 풀림 (Run-time 정의 · 규칙은 POL-EQP-005와 Management Popup #1에 남음. 헌법 3조대로 All Tab #1은 보이는 것만 쓰므로 Run-time 항목 · 집계 정의를 열과 함께 지움, 3단계) |

## 대상 화면의 반영 대기 항목

대상 화면에 `대기` 항목 없음 (`pending/open.md`에서 TI-INS-02-T · LI-INS-02-T · TI-INS-02-01-P · LI-INS-02-01-P로 찾음)

## 근거

**읽은 자료 목록**

| 요건 | 종류 | 자료 (ID · 파일) | 연결 근거 (왜 이 요건과 관련 있나) | 설계에 씀 (O / -) | 쓰는 화면 · 요소 | 설계에 쓸 규칙 (번호 · 문장, `-`면 쓰지 않는 이유) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 정책 | POL-EQP-005 Run-time | ① cids · ② 화면 머리말 · ③ 디스크립션 1 | O | All Tab (TI-INS-02-T · LI-INS-02-T) #1 Run-time(h) 열 · Run-time 항목 | 규칙 3: 「저장 시점에 Run-time 데이터를 L-IOS로 보내 사용자에게 보여 주고 유지보수 정보로 씀」 - 보여 주는 곳은 Management Popup에 남아 규칙과 어긋나지 않음. cids · 근거에서 All Tab을 뺄지 정책 수정 범위 1 |
| 1 | 정책 | POL-EQP-001 Hardware Status 구조 | ① · ② · ③ 디스크립션 1 · 1-4 | - | | (상태 · Door 표기 규칙이라 Run-time 열과 상관없음) |
| 1 | 정책 | POL-EQP-002 장비 통합 상태 전환 | ① cids | - | | (상태 전환 규칙이라 상관없음) |
| 1 | 정책 | POL-EQP-004 · POL-EQP-008 Door | ① · ② | - | | (Door 잠금 규칙이라 상관없음) |
| 1 | 정책 | POL-EQP-009 Management (Enabled 설정) | ① · ② | - | | (Enabled 설정 규칙이라 상관없음. 정의의 「Management Popup: Run-time, Error Rate, Enabled를 보여 줌」은 Popup을 고치지 않으므로 그대로) |
| 1 | 정책 | POL-EQP-010 Error Rate | ① cids | - | | (Error Rate는 All Tab 목록에 없음) |
| 1 | 정책 | POL-EVT-001 Event | ① · ② · ③ 디스크립션 1-3 | - | | (Event 개수 규칙이라 상관없음) |
| 1 | 정책 | POL-COM-001 ~ 007 | 공통 정책 전부 | - | | (구성 · 해상도 · 언어 · 도메인 · 파일 · 실시간 규칙이라 열 하나 없애는 것과 상관없음) |
| 1 | 정책 | POL-COM-003 · `policy/modules/README.md` · `universal-pcr.md` | ⑤ 장비 (Run-time이 나오는 곳만 걸림) | - | | (「일은 Run-time 기준으로 고르게 나눔」 - 작업 배정 규칙이라 화면 열과 상관없고 그대로) |
| 1 | 기준데이터 | `glossary/modules.csv` · `module-units.csv` | ④ POL-EQP-005 `data` | - | | (Module 이름은 바뀌지 않음) |
| 1 | 논의 대상 | DS-0048 (종료) | POL-EQP-005 | - | | (Run Report Detail 표기 예외를 두지 않기로 한 것이라 상관없음) |

- basis(2026-12-02) 뒤로 POL-EQP-005 · 걸린 기준데이터 바뀐 것 없음

**관련 자료 없는 영역 · 요소**

없음

**대조**

| 요건 · 화면 · 요소 | 결과 | 근거 | 다음 |
| --- | --- | --- | --- |
| 요건 1 · All Tab (TI-INS-02-T · LI-INS-02-T) #1 Run-time(h) 열 | 정책을 바꿔야 함 | POL-EQP-005 cids · 근거에 All Tab이 있음. 규칙 1 ~ 5는 Management Popup에 그대로 쓰여 바뀌지 않음 | 정책 수정 범위 1 |

**정책 수정 범위**

| # | 바꿈 / 더함 | 정책 ID · 규칙 (또는 기준 자료) | 변경 전 | 변경 후 (안) | 논의 대상 |
| --- | --- | --- | --- | --- | --- |
| 1 | 바꿈 | POL-EQP-005 머리말 `cids` · 근거 | `cids`에 TI-INS-02-T · LI-INS-02-T 있음, 근거에 All Tab 디스크립션 | `cids`에서 TI-INS-02-T · LI-INS-02-T 뺌, 근거에 「All Tab Module 목록의 Run-time(h) 열은 2026-12-09 없앰 (DS-0058)」 | DS-0058 |

**용어 목록**

| 원래 표현 | 표준어 | 어디서 | 새 용어면 처리 | 찾은 때 (2단계 / 3단계) |
| --- | --- | --- | --- | --- |
| 없음 | | 요건 1 · 요청 글 「run time 부분 컬럼」 → 화면 글자 Run-time(h) (용어집 표준어 그대로) | | 2단계 |

## 설계

### 화면별 작업
| T · L 한 쌍 | 따른 케이스 | 요건 번호 | 섹션 | 기획 프레임 | 상태 · 케이스 프레임 |
| --- | --- | --- | --- | --- | --- |
| TI-INS-02-T / LI-INS-02-T | 1 | 1 | [TI-INS-02-T](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4228-7) · [LI-INS-02-T](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4228-15) | [TI](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4231-5715) · [LI](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4235-16516) | 그림 끝 (2026-12-09). 케이스 프레임 [TI/Case](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4235-11800) · [LI/Case](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4237-5330) 고칠 것 없음(Case 1은 Door · Waste). 복제본 TI `5680:4995` · LI `5680:6098` |

### 컴포넌트 없이 그린 요소
| 요소 이름 (종류) | 하는 일 | 쓴 곳 (CID · 디스크립션 번호) | 어디서 (후보 ID 또는 작업 기록 · CID / 신규로 만듦 / 기존 화면에서 따옴) | 원본 요약 (기존 화면에서 따옴만: 크기 · 모서리 · 줄 × 칸 · 도형 · 글자 · 인스턴스) | Figma 링크 |
| --- | --- | --- | --- | --- | --- |
| 없음 (열을 지우기만 함) | | | | | |

### 근거로 풀린 것
| 질문 | 푼 근거 |
| --- | --- |
| 열을 없앤 뒤 디스크립션 1 Run-time 항목 · 집계 정의를 어떻게 둘지 | 케이스 1 결정표 3-2 "제거": 빨간 취소선으로 남김. 정의 · 규칙은 POL-EQP-005 · Management Popup에 남음 (DS-0058) |

### 찾은 것
- 직전 버전 빨간 표시(5 Storage Current Temp.)를 검정으로 되돌림 (케이스 1 결정표 3-4)
- 규칙에 없어 판단한 곳: 열을 뺀 116px은 표 너비(937)를 그대로 두고 마지막 Event 열을 넓혀 채움(1-1 검색 필터 · 오른쪽 영역 배치가 그대로). 1-3 번호 표시를 Event 배지에 맞춰 116px 왼쪽으로 옮김
- 작업방: 기획 진행 표시(T · L)를 `작업 중` · `SB-Update : 2026.12.09 (작업 중)`으로 바꿈. 복제본으로 섹션이 길어졌으나 T · L 줄 간격(2000) · 보드 아래 끝은 그대로

## 질문 대기

| 번호 (Q) | 질문 | 관련된 곳 (CID · 디스크립션 번호) | 논의 대상 | T · L 같음 | 풀린 날 · 어떻게 |
| --- | --- | --- | --- | --- | --- |

## 변경 확인

| 번호 (C) | 기존 화면 | 바꿔 그린 것 | 화면 표기 글자 (기존 → 새) | 관련된 곳 (CID · 디스크립션 번호) | 근거 | T · L 같음 | 업데이트 메모 (O / -) | 확인한 날 · 답 (맞음 / 되돌림) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| C1 | Module 목록 열 Module · Connected · Status · Door · Enabled · Run-time(h) · Event | Run-time(h) 열 제거, 디스크립션 Run-time 항목 · 집계 정의 · 정책 참고 POL-EQP-005 빨간 취소선 | Run-time(h) → 없음 | TI-INS-02-T · LI-INS-02-T #1 | 요청 R026 (최고관리자, 2026-12-09), DS-0058 | O | O | 맞음 (2026-12-09) |

## 검토 질의

## 언어셋

| 변경 상태 | CID · 출처 | Language ID | English (변경은 변경 전 → 변경 후) | 번역 대상 (O / - 이유) | 언어셋 DB 대조 |
| --- | --- | --- | --- | --- | --- |
| 제거 | TI-INS-02-T · LI-INS-02-T (DB 비고: 테이블 컬럼 값) | LID-INS-017 | Run-time(h) | - (제거) | 있음 |

- 새로 넣을 줄: 없음
- 바뀌지 않은 줄: 두 화면 표 모두 공통 글자 규칙과 맞고 Language ID가 다 있음. 언어셋 DB에서 CID 칸에 두 화면이 있는 `사용` 줄 가운데 표에 없는 것은 LID-INS-017뿐(위 `제거` 줄). LID-INS-017은 Management Popup (TI-INS-02-01-P · LI-INS-02-01-P) · Run Report Detail에서 계속 쓰므로 5단계는 CID 칸에서 두 화면만 뺌

## 요청자 확인

| # | 생긴 날 | 단계 · 절차 (질문 번호 또는 `예외`) | 물은 것 | 관련된 곳 (CID · 디스크립션 번호 · Language ID) | 답을 받을 때까지 둔 모습 (예외 질문만) | 답 (날짜) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 2026-12-09 | 1단계 · 절차 5 (질문 5) | Management Popup의 Run-time(h) 열도 함께 없앨지 | TI-INS-02-01-P · LI-INS-02-01-P #1 · LID-INS-017 | | All Tab 목록만 (2026-12-09) |
| 2 | 2026-12-09 | 1단계 · 절차 5 (질문 7) | 위 요건 목록과 흐름대로 진행할지 (2단계로 넘어갈지) | TI-INS-02-T · LI-INS-02-T | | 이대로 진행 (2026-12-09) |
| 3 | 2026-12-09 | 2단계 · 절차 6 (질문 1, Workbench Q8) | POL-EQP-005 cids · 근거에서 All Tab을 뺄지 (DS-0058) | POL-EQP-005 · TI-INS-02-T · LI-INS-02-T | | 이대로 결정 (2026-12-09) |
| 4 | 2026-12-09 | 4단계 · 절차 3 언제 (Workbench Q9) | 최종으로 UX 확정을 할지 | TI-INS-02-T · LI-INS-02-T | | 확정 (고객 검토 없이 내부 검토로 확정) (2026-12-09) |
| 5 | 2026-12-09 | 4단계 · 절차 3 순서 3 (Workbench Q10) | UI 작업 줄 `대상`이 맞는지 | 요건 1 · TI-INS-02-T · LI-INS-02-T #1 | | 대상 아님 (2026-12-09) |
| 6 | 2026-12-09 | 4단계 · 절차 3 순서 3 (Workbench Q11) | 이번 작업의 Ver | TI-INS-02-T · LI-INS-02-T | | 2.1.18 (지금 Ver 그대로) (2026-12-09) |

## 이 작업의 논의 대상

| 논의 대상 | 상태 (논의 중 / 결정) | 내용 한 줄 | 5단계 반영 |
| --- | --- | --- | --- |
| DS-0058 | 종료 | POL-EQP-005 cids · 근거에서 All Tab (TI-INS-02-T · LI-INS-02-T)을 뺌 | POL-EQP-005 cids · 근거 · 변경 이력 고침 (2026-12-09) |

## 이 작업이 남긴 것

- 다른 화면의 반영 대기 항목: 없음
- 5단계 정보 업데이트: IA 해당 없음 (새 CID · IA 변경 없음) · 반영 대기 해당 없음 (대상 화면 항목 없음, 영향 화면 없음) · User Type / L-IOS Client Mode 해당 없음 (화면 머리말 값 바뀌지 않음) · 정책 POL-EQP-005 (DS-0058 종료) · 언어셋 LID-INS-017 CID 칸에서 TI-INS-02-T · LI-INS-02-T 뺌 (Management Popup이 계속 씀, 삭제 아님) · 화면 변경 이력 2.1.18 줄 · Alert / Confirm 해당 없음
- 고친 카탈로그 줄: 없음
