---
status: 끝남            # 진행 중 | 끝남 | 멈춤
requester: 서보경
menu: Event History (EVT)
cids: [LI-EVT-01-P, TI-EVT-01-P]
policies: []
cid_system:
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3577-18413 (Event History_tobe(완료))
test: false
basis_start: 2026-12-02 17:19 · history 138dad96f
basis: 2026-12-02 19:22 · history d26b6f284
basis_versions:
  rules: CURECA 작업규칙 @2026-12-02 19:20
  policy: 정책서 @2026-12-02 10:53
  glossary: 기준데이터 @2026-11-30 19:08
  screens: 화면 정의서 @2026-12-02 19:15
  common_ux: Common UX (common-ux/comm-index.md) @2026-12-02 19:18
started: 2026-12-02
---
# 작업 기록: Event Detail의 `Resolution Notes` (LID-EVT-047) 글자를 UI 확정 글자와 맞춤

## 단계

| 단계 | 끝낸 날 | 마침 점검 | 남긴 것 |
| --- | --- | --- | --- |
| 1. 시작 · 요건 정의 | 2026-12-02 | 요청자 확인 2026-12-02 | 겹치는 다른 작업: 없음 |
| 2. 근거 · 분석 | 2026-12-02 | 물을 것 없음 | |
| 3. 화면 설계 | 2026-12-02 | 기계 검사 통과 (2026-12-02) | 질문 대기 0 · 변경 확인 C1 (기계 검사로 확인) |
| 4. 수정 · 확인 | 2026-12-02 | 통과 (2026-12-02) | UX 확정 (2026-12-02) · 내부 검토 반영 (UI 확정 글자에 맞춤, 고객 검토 없음 - 요청자 확인 4) · UI 확정 해당 없음 (UI 작업 줄 대상 아님 - UI 확정 글자 `Notes`에 UX를 맞춤, 요청자 확인 5) |
| 5. 완료 | 2026-12-02 | 통과 (2026-12-02) | 반영 |

이어서 작업할 곳: 5단계 · 끝남 (2026-12-02)

## 요청
- Workbench 요청 R010 (서보경, 2026-12-02 17:09): 화면설계서 작업대기 · Event History · LI-EVT-01-P 외 1화면의 반영 대기 2항목(LI-EVT-01-P-R05 · TI-EVT-01-P-R05)을 반영하는 화면설계 작업. 출처: 반영 대기 목록 `pending/open.md` (점검 발견 R004 평가, 언어셋 DB 맞춤 점검, 2026-12-02)
- 2026-12-02 17:18 요청자 답: 작업 페이지를 Event History_tobe(완료)로 바꿈, 이어서 진행
- 2026-12-02 17:46 요청자 답 (1단계 확인): "Resolution Notes -> Notes 가 맞아. Notes로 변경해줘"
- 공유 파일 없음

## 요건 목록

### 요건 1. Event Detail의 `Resolution Notes` (LID-EVT-047) 화면 글자를 UI 확정 글자와 맞춤
- 요청 상태: 최초
- 경로 분기 기준 (근거) · 읽는 강도: 1 글자 · 표기만 (언어셋 줄 English와 화면 글자를 UI 확정 글자에 맞춤. 정책과 상관없음) · 가볍게
- 지나가는 단계: 1 → 2 → 3 → 4 → 5 (요청자 확인 1 · 2가 모두 「지금 글자가 맞음」이면 2 ~ 4단계 해당 없음)
- UI 작업: 대상 아님 (UI 확정 글자에 UX를 맞춤) · 확정 (요청자 확인 5, 2026-12-02)

| 대상 화면 | 케이스 | 작업 대상 | 근거 |
| --- | --- | --- | --- |
| Event Detail (LI-EVT-01-P) | 1 | O | |
| Event Detail (TI-EVT-01-P) | 1 | O | |

작업이 지나가는 단계: 1 → 2 → 3 → 4 → 5

### 찾았지만 대상 아님

| 찾은 화면 (CID) | 찾은 법 (말 · 번호 · CID) | 대상이 아닌 이유 |
| --- | --- | --- |
| Event History (LI-EVT-P) | 같은 글자 `Resolution Notes` | Export 파일 저장 항목(데이터 항목 이름) 목록이고 화면 표기 글자가 아님. 언어셋 LID-EVT-047의 사용 화면은 TI-EVT-01-P / LI-EVT-01-P뿐 |
| Event History (TI-EVT-P) | 같은 글자 `Resolution Notes` | 위와 같음 |

### 영향 화면
없음 — 같은 글자로 찾았으나 다른 메뉴에서 맞춰 고칠 화면이 없음

## 읽은 화면

| 화면 (CID) | 읽은 것 (화면 MD / 기획 프레임 / 케이스 프레임 / 호출 화면) | Figma 링크 |
| --- | --- | --- |
| Event Detail (LI-EVT-01-P) | 화면 MD (tobe), 기획 프레임 · 케이스 프레임의 Notes 글자 | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3706-1258 |
| Event Detail (TI-EVT-01-P) | 화면 MD (tobe), 기획 프레임의 Notes 글자 | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3706-1251 |

- 읽은 결과: 두 기획 프레임에 보이는 영역 이름은 `Notes` (LID-EVT-033). `Resolution Notes`는 LI-EVT-01-P 케이스 제목 `Case 1. Resolution Notes - Inline edit`에만 있고, TI-EVT-01-P 기획 프레임에는 없음(화면 MD "화면 표기 글자"에는 화면 3으로 적혀 있음)

## 뒤 단계용 확인 항목(claude)

| # | 무엇 (절차 4번 순서 3 "뒤 단계로 넘김"의 1 ~ 5) | 관련된 곳 (CID · 디스크립션 번호) | 넘기는 곳 (2단계 / 3단계) | 이어진 번호 (Q · C · 논의 대상 ID / 근거로 풀림) |
| --- | --- | --- | --- | --- |
| 1 | 5. 대상 화면에서 찾은 고칠 점: TI-EVT-01-P 화면 MD "화면 표기 글자"의 `Resolution Notes` (화면 3) 줄이 기획 프레임에 없는 글자 | TI-EVT-01-P #3 | 3단계 | C1 |

## 대상 화면의 반영 대기 항목

| 묶음 (근거) | 화면 (CID) | 항목 ID | 변경 전 | 변경 후 | 반영 / 이번엔 안 함 / 제외 (바꾸지 않음) |
| --- | --- | --- | --- | --- | --- |
| 1 언어셋 줄 확인 (점검 발견 R004 평가, 2026-12-02) | Event Detail (LI-EVT-01-P) | LI-EVT-01-P-R05 | 화면 글자 가운데 언어셋 줄을 UX 화면 글자로 만든 것 (검증 상태 AI 번역, UI 확정 글자와 대조 안 됨): `Resolution Notes` (LID-EVT-047) | UI 확정 글자 `Notes` (요청자 확인 1) | 반영 |
| 1 언어셋 줄 확인 (점검 발견 R004 평가, 2026-12-02) | Event Detail (TI-EVT-01-P) | TI-EVT-01-P-R05 | 화면 글자 가운데 언어셋 줄을 UX 화면 글자로 만든 것 (검증 상태 AI 번역, UI 확정 글자와 대조 안 됨): `Resolution Notes` (LID-EVT-047) | UI 확정 글자 `Notes` (요청자 확인 2) | 반영 |

## 근거

**읽은 자료 목록**

| 요건 | 종류 | 자료 (ID · 파일) | 연결 근거 (왜 이 요건과 관련 있나) | 설계에 씀 (O / -) | 쓰는 화면 · 요소 | 설계에 쓸 규칙 (번호 · 문장, `-`면 쓰지 않는 이유) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 용어집 | `glossary/terms.csv` · `glossary/glossary.md` | 경로 1 가볍게: 바뀌는 말이 표준어인지 | - | | (Notes · Resolution Notes 줄 없음, 쓰지 않는 표현 아님) |
| 1 | 언어셋 | `language-set/db/event-history.md` LID-EVT-033 | UI 확정 글자 `Notes`와 같은 English 줄 | O | Event Detail (LI-EVT-01-P · TI-EVT-01-P) Notes 영역 이름 | LID-EVT-033: English `Notes` · 한국어 `메모` · 법인 검토 완료 · Popup 영역 타이틀 · 사용 화면 TI-EVT-01-P / LI-EVT-01-P |
| 1 | 언어셋 | `language-set/db/event-history.md` LID-EVT-047 | 반영 대기 R05의 대상 줄 | O | 같은 화면 (언어셋 줄 정리는 4단계) | LID-EVT-047: English `Resolution Notes` · AI 번역 · Popup 영역 타이틀 · 사용 화면 TI-EVT-01-P / LI-EVT-01-P |
| 1 | 요청자 답 | 요청자 확인 1 · 2 (2026-12-02) | UI 확정 글자 | O | 같은 화면 | "Resolution Notes -> Notes 가 맞아. Notes로 변경해줘" |
| 1 | 논의 대상 | `discussions/` | 늘 하는 것 | - | | (Resolution Notes · LID-EVT-047이 걸린 논의 대상 없음) |

- basis 뒤 바뀐 것: 화면 basis 2026-11-26 20:00 뒤로 이 요건에 걸린 용어집 줄 · 논의 대상 없음

**관련 자료 없는 영역 · 요소**

| 화면 · 영역 · 요소 | 없는 것 (정책 / 기준데이터) | Common UX Type (COMM 번호 / 없음) | 2단계 처리 (C 번호 · Q 번호 / 3단계 요소 결정으로) |
| --- | --- | --- | --- |
| 없음 | | | |

**대조**

| 요건 · 화면 · 요소 | 결과 | 근거 | 다음 |
| --- | --- | --- | --- |
| 요건 1 · Event Detail (LI-EVT-01-P) 케이스 Case 1 제목 · 화면 표기 글자 `Resolution Notes` (LID-EVT-047) | 기존 화면이 정책과 다름 | UI 확정 글자 `Notes` (요청자 확인 1), 언어셋 LID-EVT-033 | 변경 확인 C1 |
| 요건 1 · Event Detail (TI-EVT-01-P) #3 화면 표기 글자 `Resolution Notes` (LID-EVT-047) | 기존 화면이 정책과 다름 | UI 확정 글자 `Notes` (요청자 확인 2), 언어셋 LID-EVT-033. 기획 프레임은 이미 `Notes` | 변경 확인 C1 |

**정책 수정 범위**

없음 (경로 1, 정책과 상관없음)

**용어 목록**

| 원래 표현 | 표준어 | 어디서 | 새 용어면 처리 | 찾은 때 (2단계 / 3단계) |
| --- | --- | --- | --- | --- |
| Resolution Notes | Notes | LI-EVT-01-P #3 정의 · #4 정의 · #5 · #6 · Alert · Confirm · Toast 표 (5 · 6) · 케이스 Case 1 제목 · 화면 예시 글자 3 · 화면 표기 글자, TI-EVT-01-P #3 정의 · 노출 항목 · #4 정의 · 화면 예시 글자 3 · 화면 표기 글자 (요청자 답: UI 확정 글자 Notes) | - (LID-EVT-033 있음) | 2단계 |

## 설계

### 화면별 작업
| T · L 한 쌍 | 따른 케이스 | 요건 번호 | 섹션 | 기획 프레임 | 상태 · 케이스 프레임 |
| --- | --- | --- | --- | --- | --- |
| Event Detail (TI-EVT-01-P / LI-EVT-01-P) | 1 | 1 | T https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3706-1251 · L https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3706-1258 | T https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3756-1924 · L https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3764-1390 (복제본 T 4848:1368 · L 4848:1470) | 고침 (패널 #3 · #4 (L은 #5 · #6도) 빨간 `Notes`, T #3 Notes 머리 칸 `Resolution Notes` → `Notes`, 화면 정보 Date 2026.12.02) · L 케이스 프레임 https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3764-1765 (Case 1 제목 · 조각 1-1 ~ 1-3 머리 칸 `Notes`), T 케이스 없음 |

### 컴포넌트 없이 그린 요소
| 요소 이름 (종류) | 하는 일 | 쓴 곳 (CID · 디스크립션 번호) | 어디서 (후보 ID / 신규로 만듦 / 기존 화면에서 따옴) | 원본 요약 (기존 화면에서 따옴만: 크기 · 모서리 · 줄 × 칸 · 도형 · 글자 · 인스턴스) | Figma 링크 |
| --- | --- | --- | --- | --- | --- |
| 없음 (요소를 더하지 않음, 글자만 바꿈) | | | | | |

### 근거로 풀린 것
| 질문 | 푼 근거 |
| --- | --- |

### 찾은 것
- 화면 MD 요약과 원본이 다른 곳: 1단계 "읽은 화면"에는 TI-EVT-01-P 기획 프레임에 `Resolution Notes`가 없다고 적었으나, Figma TI 기획 프레임 Notes 영역의 표 머리 칸(Table/Header Cell)이 `Resolution Notes`였음 (화면 MD "화면 표기 글자" 화면 3 줄과 맞음). C1 범위(TI #3)대로 `Notes`로 바꿈. L 기획 프레임 머리 칸은 이미 `Notes`, L 케이스 조각 1-1 ~ 1-3 머리 칸은 `Resolution Notes`였어 `Notes`로 바꿈
- 화면 MD 요약과 원본이 다른 곳: TI-EVT-01-P 기획 프레임 Notes 입력칸 안에 `FlexibleExtraction` 글 노드(3756:2014)가 남아 있음(칸 밖으로 잘려 화면에는 보이지 않음). 이번 요건 범위가 아니라 고치지 않음
- 규칙에 없어 판단한 곳: 반영 대기 R05의 "변경 후"는 1단계에서 요청자가 UI 확정 글자 `Notes`를 적어 값이 정해졌으므로 "바꿀 값이 그대로 적혀 있음"으로 보고 C1을 기계 검사로 확인함(사용자 확인 라벨 · 목록 두지 않음, `reference-rules/description.md` 5절 "변경 확인" 표)
- 규칙에 없어 판단한 곳: 화면 MD 머리 요약 줄(T/L 차이)의 `Resolution Notes`도 `Notes`로 맞춤(디스크립션이 아니라 바뀐 글 표시 없음). 케이스 제목 · Alert · Confirm · Toast 표 · 화면 예시 글자도 바뀐 글 표시 없이 고침(빨간 표시는 패널 디스크립션만). 화면 표기 글자 표의 `Resolution Notes` (LID-EVT-047) 줄은 없어진 글자라 지움(케이스 1 "공통 1의 9")
- 규칙에 없어 판단한 곳: 복제본 자리 - L은 원본 아래 200px가 케이스 프레임과 겹쳐 케이스 프레임 아래 200px에 둠, T는 기획 프레임 아래 200px. 섹션 높이를 늘림(T 3706:1251 2628 · L 3706:1258 4532), 메뉴 보드 · 차수 보드 높이를 L 줄 맨 아래 섹션 아래 끝에 맞춤(9740 → 10602). T 줄 아래 끝(3848)과 L-IOS 시스템 구분 표시(4850) 사이가 2000px보다 좁아졌으나 겹치지 않아 L 줄은 옮기지 않음(복제본은 4단계 끝에 지우고 섹션 · 보드 높이를 되돌림, 20261202-최고관리자-instrument-language와 같은 처리)
- 직전 버전의 빨간 표시: 두 원본 패널에 빨간 글씨 · 빨간 취소선 없음(되돌릴 것 없음). L 케이스 1-1 설명 글의 빨간 `Enter action details`는 패널이 아니라 그대로 둠
- 기획 진행 표시: T-IOS · L-IOS 모두 `작업 중` · `SB-Update : 2026.12.02 (작업 중)`으로 바꿈(전 `검토 완료` 2026.08.05 · 2026.08.07)
- 4단계 절차 3 (2026-12-02): UX 확정 (요청자 확인 4). 기계 검사 한 번 더는 묻지 않음 (절차 1번 기계 검사 뒤 고친 화면 없음). Ver 유지 2.1.14 (요청자 확인 6 - 화면 MD `version` · 패널 화면 정보 Ver 그대로). 업데이트 메모 만들지 않음 (C1 업데이트 메모 `-`). 화면 MD 두 개 · 머리말 `basis` 적음. 기획 진행 표시 T-IOS · L-IOS `검토 완료` · `SB-Update : 2026.12.02 (검토 완료)`
- 4단계 절차 6 (2026-12-02): 복제본 T 4848:1368 · L 4848:1470 지움, 섹션 높이를 내용 + 100으로 되돌림 (T 3706:1251 1314 · L 3706:1258 2820, 20261202-최고관리자-instrument-language와 같은 처리). 메뉴 보드 · 차수 보드 높이를 L 줄 맨 아래 섹션 아래 끝에 맞춤 (10602 → 8890, `flow/3-design.md` 공통 4 "메뉴 보드 · 차수 보드". 작업 전 9740은 L 줄 아래 끝과 맞지 않던 값)

## 질문 대기

| 번호 (Q) | 질문 | 관련된 곳 (CID · 디스크립션 번호) | 논의 대상 | T · L 같음 | 풀린 날 · 어떻게 |
| --- | --- | --- | --- | --- | --- |

## 변경 확인

| 번호 (C) | 기존 화면 | 바꿔 그린 것 | 화면 표기 글자 (기존 → 새) | 관련된 곳 (CID · 디스크립션 번호) | 근거 | T · L 같음 | 업데이트 메모 (O / -) | 확인한 날 · 답 (맞음 / 되돌림) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| C1 | 화면 표기 글자 `Resolution Notes` (LID-EVT-047): LI-EVT-01-P 케이스 Case 1 제목 · TI-EVT-01-P #3, 디스크립션 설명 글의 Resolution Notes | `Notes` (LID-EVT-033)로 맞춤, 디스크립션 설명 글도 Notes로 | Resolution Notes → Notes | LI-EVT-01-P 케이스 Case 1 · #3 · #4 · #5 · #6 · TI-EVT-01-P #3 · #4 | UI 확정 글자 (요청자 확인 1 · 2, 2026-12-02), 반영 대기 LI-EVT-01-P-R05 · TI-EVT-01-P-R05 | O | - | 맞음 (기계 검사, 2026-12-02) |

## 검토 질의

## 언어셋

<!-- 4단계 절차 4 (2026-12-02, Claude). 공통 글자 규칙으로 두 화면 표기 글자 표 모든 줄을 훑음: 규칙과 다른 글자 없음. 대조는 상태 `사용` 줄만 -->

| 변경 상태 | CID · 출처 | Language ID | English (변경은 변경 전 → 변경 후) | 번역 대상 (O / - 이유) | 언어셋 DB 대조 |
| --- | --- | --- | --- | --- | --- |
| 변경 | TI-EVT-01-P 화면 3 · LI-EVT-01-P 화면 3 · 케이스 Case 1 | LID-EVT-047 | Resolution Notes → Notes | O | 있음 (LID-EVT-033) |

- 바뀌지 않은 줄: 두 화면 표기 글자 표의 다른 줄은 모두 언어셋 DB 메뉴 파일 줄과 ID · English · CID가 맞음 (DB 맞춤 없음)
- 언어셋 DB에서 이 화면 CID인데 표에 없어도 두는 것(판단, 2026-12-02 Claude): Closed · Warning (LID-EVT-043 · LID-EVT-038) — 화면 1 Status · Level의 다른 값(디스크립션 `Open, Closed` · `Error, Warning`). 기획 프레임에 예시 값만 그려 표에 없을 뿐 화면에서 그대로 씀 (20261125-서보경-event-history의 Date Calendar 글자와 같은 처리)
- UI팀에 넘길 것: 만들지 않음 (UI 작업 줄 대상 아님)

**새로 넣을 줄**: 없음

## 요청자 확인

| # | 생긴 날 | 단계 · 절차 (질문 번호 또는 `예외`) | 물은 것 | 관련된 곳 (CID · 디스크립션 번호 · Language ID) | 답을 받을 때까지 둔 모습 (예외 질문만) | 답 (날짜) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 2026-12-02 | 1단계 · 절차 5 (6) | LI-EVT-01-P-R05: UI 확정 글자를 적어 주세요 / 지금 글자가 맞음 | LI-EVT-01-P 케이스 Case 1 · LID-EVT-047 `Resolution Notes` | | UI 글자 `Notes` (2026-12-02) |
| 2 | 2026-12-02 | 1단계 · 절차 5 (6) | TI-EVT-01-P-R05: UI 확정 글자를 적어 주세요 / 지금 글자가 맞음 | TI-EVT-01-P #3 · LID-EVT-047 `Resolution Notes` | | UI 글자 `Notes` (2026-12-02) |
| 3 | 2026-12-02 | 1단계 · 절차 5 (7) | 위 요건 목록과 흐름대로 진행하고 2단계로 넘어갈까요 | 요건 1 | | 이대로 진행 (2026-12-02, 답 "Notes로 변경해줘"로 진행 · Q3 줄은 따로 없음) |
| 4 | 2026-12-02 | 4단계 · 절차 3 ("언제") | 사용자 확인 목록과 질의가 모두 풀렸습니다. 최종으로 UX 확정을 하시겠습니까? (확정 / 아직) | 요건 1 · TI-EVT-01-P · LI-EVT-01-P | | 확정 (2026-12-02) |
| 5 | 2026-12-02 | 4단계 · 절차 3 순서 3 | UI 작업 줄: 대상 아님 (추천, UI 확정 글자 `Notes`에 UX를 맞춤) / 대상 (절차 3 표로는 화면 표기 글자 `Resolution Notes` → `Notes` 변경이라 대상) | 요건 1 · TI #3 · LI 케이스 Case 1 · LID-EVT-047 | | 대상 아님 (2026-12-02) |
| 6 | 2026-12-02 | 4단계 · 절차 3 순서 3 | 이번 작업의 Ver (지금 2.1.14) | TI-EVT-01-P · LI-EVT-01-P | | Ver 유지 2.1.14 — "기존에 반영되어야 했던 것을 안 해서 생긴 이슈" (2026-12-02) |

## 이 작업의 논의 대상

| 논의 대상 | 상태 (논의 중 / 결정) | 내용 한 줄 | 5단계 반영 |
| --- | --- | --- | --- |

## 이 작업이 남긴 것

- 다른 화면의 반영 대기 항목: 없음 (영향 화면 없음)
- 고친 카탈로그 줄: 없음

**5단계 (2026-12-02)**

| 절차 · 순서 | 결과 |
| --- | --- |
| 1-1 이 작업의 논의 대상 | 없음 (`work`에 이 작업 기록 이름이 적힌 논의 대상 없음) |
| 1-2 · 2-2 반영 대기 | LI-EVT-01-P-R05 · TI-EVT-01-P-R05 `반영 완료 (2026-12-02)`, `pending/closed.md`로 옮김. 영향 화면 없음 |
| 1-3 · 2-1 IA | 해당 없음 (새 CID · 바뀐 IA 내용 없음) |
| 1-4 · 2-3 User Type · L-IOS Client Mode | 해당 없음 (화면 MD `user_type` · `client_mode`와 `policy/permission-matrix.csv` · `client-mode-matrix.csv` Event History 줄이 같음) |
| 2-4 정책 | 해당 없음 (결정 없음) |
| 1-5 · 2-5 언어셋 | 변경 1줄: LID-EVT-047 `Resolution Notes` 상태 `삭제` (쓰는 화면이 남지 않음), LID-EVT-033 `Notes`에 `변경 (ID 변경)` 이력 (CID는 이미 있음). 화면 MD Language ID는 이미 LID-EVT-033. `db/event-history.md` 머리 개수 · 변경 이력, `db/history.md` 항목 이력 2줄. 반영 대기 "변경 후"의 "언어셋 줄 English를 UI 글자로 고침"은 같은 글자가 LID-EVT-033에 이미 있어 `language-set/README.md` "화면설계 흐름에서 반영하는 법"(`변경` — `있음`)대로 두 ID로 두지 않음 |
| 2-6 Common UX | 하지 않음 (규칙대로) |
| 2-7 화면 변경 이력 | 2.1.14 · 2026-12-02 · LI-EVT-01-P / TI-EVT-01-P 한 줄 |
| 2-8 Alert · Confirm 페이지 | 해당 없음 (고친 카탈로그 줄 없음) |
| 2-9 모아 둔 질문 | 없음 |
| 1-6 끝난 방식 | 반영 |
