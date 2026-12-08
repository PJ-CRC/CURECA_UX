---
status: 진행 중            # 진행 중 | 끝남 | 멈춤
requester: 최고관리자
menu: Instrument (INS)
cids: [LI-INS-01-T, TI-INS-01-T]
policies: []
cid_system:
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4138-20732 (Instrument_tobe(완료))
test: false
basis_start: 2026-12-08 14:24 · history 4e2fa74f9
basis: 2026-12-08 14:34 · history a17f532ed
basis_versions:
  rules: CURECA 작업규칙 @2026-12-07 13:28
  policy: CURECA 정책서 @2026-12-08 10:34
  glossary: 기준데이터 @2026-12-08 13:05
  screens: 화면 정의서 @2026-12-08 14:28
  common_ux: Common UX (common-ux/comm-index.md) @2026-12-07 16:09
started: 2026-12-08
---
# 작업 기록: Overview Tab Event Tooltip 표시 기준(Error 우선) 디스크립션 반영

## 단계

| 단계 | 끝낸 날 | 마침 점검 | 남긴 것 |
| --- | --- | --- | --- |
| 1. 시작 · 요건 정의 | 2026-12-08 | 요청자 확인 (2026-12-08) | 겹치는 다른 작업: 없음 |
| 2. 근거 · 분석 | 2026-12-08 | 물을 것 없음 | |
| 3. 화면 설계 | 2026-12-08 | 기계 검사 통과 (2026-12-08) | |
| 4. 수정 · 확인 | 2026-12-08 | 통과 (2026-12-08) | UX 확정 (2026-12-08) · UI 확정 해당 없음 (UI 작업 대상 아님 - 디스크립션 #4-1만 바뀜) |
| 5. 완료 | 2026-12-08 | 통과 (2026-12-08) | 반영 |

이어서 작업할 곳: 5단계 · 끝남 (2026-12-08)

## 요청
- Workbench 요청 R025 (2026-12-08, 최고관리자): 화면설계서 작업대기 · Instruments · LI-INS-01-T 외 1화면의 반영 대기 2항목(LI-INS-01-T-R06 · TI-INS-01-T-R07)을 반영하는 화면설계 작업
- 출처: 반영 대기 항목 LI-INS-01-T-R06 · TI-INS-01-T-R07 (근거 DS-0032 (원인 TI-DAS · LI-DAS), POL-EVT-001 규칙 6)
- 공유 파일 없음

## 요건 목록

### 요건 1. Overview Tab #4-1 Event Icon의 표시 기준을 "Error Level의 최신 1건 우선, Error가 없으면 Warning의 최신 1건, 아이콘도 그 Event의 Level로 표현"으로 디스크립션에 넣음
- 요청 상태: 최초
- 경로 분기 기준 (근거) · 읽는 강도: 3 동작 · 조건 · 값 · 순서가 바뀜 (정책 POL-EVT-001 규칙 6을 디스크립션에 반영) · 정책 전부
- 지나가는 단계: 1 → 2 → 3 → 4 → 5
- UI 작업: 대상 아님 (디스크립션만 바뀜, 아이콘은 이미 Level에 따라 차등 표현 #4) · 확정 (2026-12-08, 최고관리자, 4단계 절차 3번 요청자 확인 #3)

| 대상 화면 | 케이스 | 작업 대상 | 근거 |
| --- | --- | --- | --- |
| Overview Tab (LI-INS-01-T) | 1 | O | |
| Overview Tab (TI-INS-01-T) | 1 | O | 짝 화면 · 함께 고침 (요청 글: 두 화면 반영 대기 항목) |

작업이 지나가는 단계: 1 → 2 → 3 → 4 → 5

### 찾았지만 대상 아님

| 찾은 화면 (CID) | 찾은 법 (말 · 번호 · CID) | 대상이 아닌 이유 |
| --- | --- | --- |
| Dashboard (TI-DAS) | 같은 글자 "Open 상태 Event 중 최신 1건" (asis), Common UX COMM-5-v | 같은 요소지만 이미 같은 기준으로 반영됨 (tobe 화면 MD #5-2 "Error Level의 최신 1건을 우선 표시", DS-0032 원인 화면) |
| Dashboard (LI-DAS) | 같은 글자 "Open 상태 Event 중 최신 1건" (asis), Common UX COMM-5-v | 같은 요소지만 이미 같은 기준으로 반영됨 (tobe 화면 MD #5-3, DS-0032 원인 화면) |

- COMM-5-v를 쓰는 다른 화면(Inventory · Run · Sample Tracking · Login · Profile · Setting · Event History)은 말줄임 · Tooltip 공통 규칙만 참고하고 Event 표시 기준이 없어 후보에서 뺌

### 영향 화면

없음 — 같은 글자 · Common UX 번호 · 호출 관계로 찾았으나 다른 메뉴에서 맞춰 고칠 화면이 없음

## 읽은 화면

| 화면 (CID) | 읽은 것 (화면 MD / 기획 프레임 / 케이스 프레임 / 호출 화면) | Figma 링크 |
| --- | --- | --- |
| Overview Tab (LI-INS-01-T) | 화면 MD (tobe, 전부) · 기획 프레임 #4-1 디스크립션 · 업데이트 메모 | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4232-5604 |
| Overview Tab (TI-INS-01-T) | 화면 MD (tobe, 전부) · 기획 프레임 #4-1 디스크립션 · 업데이트 메모 | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4231-4119 |

- 호출 화면(All Tab TI/LI-INS-02-T, Door Control Popup LI-INS-01-P, Alert_004)은 이번 요건(#4-1 Tooltip 표시 기준)과 이어지지 않아 읽지 않음

## 뒤 단계용 확인 항목(claude)

없음

## 대상 화면의 반영 대기 항목

| 묶음 (근거) | 화면 (CID) | 항목 ID | 변경 전 | 변경 후 | 반영 / 이번엔 안 함 / 제외 (바꾸지 않음) |
| --- | --- | --- | --- | --- | --- |
| 1 논의 결정 (DS-0032, POL-EVT-001 규칙 6) | Overview Tab (LI-INS-01-T) | LI-INS-01-T-R06 | 4-1 Event Tooltip "표시 기준 : Open 상태 Event 중 최신 1건 노출" | 디스크립션에 넣음: 표시 기준 : Open 상태 Event 중 Error Level의 최신 1건을 우선 노출(Error가 없으면 Warning의 최신 1건), 아이콘도 그 Event의 Level로 표현 | 반영 (2026-12-08, 요청 R025 화면설계서 작업대기에서 고름) |
| 1 논의 결정 (DS-0032, POL-EVT-001 규칙 6) | Overview Tab (TI-INS-01-T) | TI-INS-01-T-R07 | 4-1 Event Tooltip "표시 기준 : Open 상태 Event 중 최신 1건 노출" | 디스크립션에 넣음: 표시 기준 : Open 상태 Event 중 Error Level의 최신 1건을 우선 노출(Error가 없으면 Warning의 최신 1건), 아이콘도 그 Event의 Level로 표현 | 반영 (2026-12-08, 요청 R025 화면설계서 작업대기에서 고름) |

## 근거

**읽은 자료 목록**

| 요건 | 종류 | 자료 (ID · 파일) | 연결 근거 (왜 이 요건과 관련 있나) | 설계에 씀 (O / -) | 쓰는 화면 · 요소 | 설계에 쓸 규칙 (번호 · 문장, `-`면 쓰지 않는 이유) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 정책 | POL-EVT-001 | ① 정책 `cids` · ② 화면 머리말 · ③ #4-1 정책 참고, 반영 대기 근거 | O | Overview Tab (LI-INS-01-T · TI-INS-01-T) #4-1 Event Icon | 규칙 6: "Event를 한 건만 보여 주는 영역(Instruments의 Event Tooltip, Dashboard의 Event 등)은 Status가 Open인 Event 중 Level이 Error인 가장 최근 것을 보여 주고, Error가 없으면 Warning인 가장 최근 것을 보여 줌. 아이콘도 보여 주는 Event의 Level로 표현함." (2026-12-02 고침, basis 뒤 바뀐 것이 이 요건 자체) |
| 1 | 논의 대상 | DS-0032 (종료) | 반영 대기 근거, `cids`에 두 화면 | O | 같은 곳 | 결정 (2026-12-01, 서보경): Open인 Event를 한 건만 보여 줄 때 Error Level의 최신 1건을 우선하고, Error가 없으면 Warning의 최신 1건을 보여 줌. 아이콘도 그 Event의 Level로 표현 (안 A). 후속 확인 없음 |
| 1 | 기준데이터 | `glossary/status-values.csv` 이벤트 등급 · 이벤트 상태 | POL-EVT-001 `data` | O | 같은 곳 | Event Level: Warning · Error, Event Status: Open · Closed (표기 그대로) |
| 1 | 화면 | Dashboard (TI-DAS #5-2 · LI-DAS #5-3) tobe 화면 MD | 같은 결정을 먼저 반영한 화면 | O | 같은 곳 (문장 모양 맞춤) | "표시 기준 : Open 상태 Event 중 Error Level의 최신 1건을 우선 표시, Error가 없으면 Warning의 최신 1건 표시" (이 화면은 디스크립션 표현 표준어 「노출」로 씀, `glossary/terms.csv`) |
| 1 | 정책 | POL-EQP-001 · 002 · 004 · 008 · 009 | ① 정책 `cids` · ② 화면 머리말 | - | | (상태값 · Door · Enabled 규칙이라 #4-1 Tooltip 표시 기준과 상관없음) |
| 1 | 정책 | POL-COM-001 ~ 007 | 공통 정책 전부 | - | | (플랫폼 · 해상도 · 언어 · 내보내기 · 실시간 갱신 규칙. 이 요건은 화면 글자가 바뀌지 않고 표시 기준만 바뀌어 걸리지 않음) |
| 1 | 장비 | `policy/modules/` 8종 | ⑤ 화면에 나오는 Module | - | | (Module 구성 · 품목 규칙이라 Event 표시 기준과 상관없음) |
| 1 | 정책 | POL-EVT-002 | basis(2026-11-30) 뒤 바뀐 정책 | - | | (이 요건에 걸리지 않음) |

**관련 자료 없는 영역 · 요소**

| 화면 · 영역 · 요소 | 없는 것 (정책 / 기준데이터) | Common UX Type (COMM 번호 / 없음) | 2단계 처리 (C 번호 · Q 번호 / 3단계 요소 결정으로) |
| --- | --- | --- | --- |
| 없음 | | | |

**대조**

| 요건 · 화면 · 요소 | 결과 | 근거 | 다음 |
| --- | --- | --- | --- |
| 요건 1 · Overview Tab (LI-INS-01-T · TI-INS-01-T) #4-1 표시 기준 | 정책에 있음 | POL-EVT-001 규칙 6, DS-0032 | 3단계에서 반영 대기 항목 값대로 디스크립션을 고치고 정책 참고 POL-EVT-001 유지 |

**정책 수정 범위**

없음 (POL-EVT-001 규칙 6은 DS-0032로 2026-12-02에 이미 고쳐짐)

**용어 목록**

| 원래 표현 | 표준어 | 어디서 | 새 용어면 처리 | 찾은 때 (2단계 / 3단계) |
| --- | --- | --- | --- | --- |
| 없음 | | 요건 1 · 반영 대기 변경 후 문장 (「노출」 · 「Error Level」 · 「Warning」 · 「Open」 모두 표준어) | | 2단계 |

## 설계

### 화면별 작업
| T · L 한 쌍 | 따른 케이스 | 요건 번호 | 섹션 | 기획 프레임 | 상태 · 케이스 프레임 |
| --- | --- | --- | --- | --- | --- |
| Overview Tab (TI-INS-01-T / LI-INS-01-T) | 1 | 1 | [TI-INS-01-T](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4228-6) · [LI-INS-01-T](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4228-13) | [TI-INS-01-T](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4231-4119) · [LI-INS-01-T](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4232-5604) | 그림 (2026-12-08). 케이스 프레임 [LI-INS-01-T/Case](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4232-16276)(#4-1과 상관없어 고치지 않음, 프레임 높이가 늘어 100px 아래로 옮김). 복제본 TI-INS-01-T-복제본 · LI-INS-01-T-복제본은 4단계 절차 6에서 지우고 섹션 높이를 맞춤 (2026-12-08). 기획 진행 표시 검토 완료 (2026.12.08) |

### 컴포넌트 없이 그린 요소
없음 (디스크립션 글만 고침)

### 근거로 풀린 것
| 질문 | 푼 근거 |
| --- | --- |

### 찾은 것
- 직전 버전(2.1.18)의 화면 MD 빨간 표시(TI 8곳 · LI 11곳)를 검정으로 되돌림. Figma 패널에는 빨간 글이 남아 있지 않아 되돌릴 것 없음
- 두 기획 프레임의 Common UX `Tag Status` 인스턴스 숫자 글 16개씩이 Pretendard SemiBold였어 Inter Semi Bold로 바꿈(케이스 1 결정표 3-5 글꼴)
- LI-INS-01-T 패널이 #4-1 글이 길어져 프레임 높이(1380)를 넘어, 프레임 아래 자식 세로 고정을 위로 둔 뒤 프레임 높이를 1404로 늘림

## 질문 대기

| 번호 (Q) | 질문 | 관련된 곳 (CID · 디스크립션 번호) | 논의 대상 | T · L 같음 | 풀린 날 · 어떻게 |
| --- | --- | --- | --- | --- | --- |

## 변경 확인

| 번호 (C) | 기존 화면 | 바꿔 그린 것 | 화면 표기 글자 (기존 → 새) | 관련된 곳 (CID · 디스크립션 번호) | 근거 | T · L 같음 | 업데이트 메모 (O / -) | 확인한 날 · 답 (맞음 / 되돌림) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| C1 | #4-1 표시 기준 : Open 상태 Event 중 최신 1건 노출 | 표시 기준을 Error Level 최신 1건 우선(없으면 Warning 최신 1건), 아이콘도 그 Event의 Level로 | | TI-INS-01-T #4-1 · LI-INS-01-T #4-1 | 반영 대기 TI-INS-01-T-R07 · LI-INS-01-T-R06 (DS-0032, POL-EVT-001) | 같음 | O | 맞음 (기계 검사, 2026-12-08) |

## 검토 질의

## 언어셋

해당 없음 (화면 표기 글자가 바뀌지 않음). 두 화면 "화면 표기 글자" 표(TI 28줄 · LI 29줄)를 언어셋 DB(`instruments.md`)와 대어 봄: 모두 ID · English 같음 · 상태 `사용` · CID 칸에 이 화면 있음, DB에만 있는 줄 없음 → `DB 맞춤` 없음. 공통 글자 규칙과 다른 글자 없음 (2026-12-08)

## 요청자 확인

| # | 생긴 날 | 단계 · 절차 (질문 번호 또는 `예외`) | 물은 것 | 관련된 곳 (CID · 디스크립션 번호 · Language ID) | 답을 받을 때까지 둔 모습 (예외 질문만) | 답 (날짜) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 2026-12-08 | 1단계 · 절차 5번 질문 7 | 위 요건 목록과 흐름대로 진행할까요? (2단계로 넘어갈지 함께) | 요건 1 · LI-INS-01-T #4-1 · TI-INS-01-T #4-1 | | 이대로 진행 (2단계로) (2026-12-08) |
| 2 | 2026-12-08 | 4단계 · 절차 3번 (언제) | 사용자 확인 목록과 질의가 모두 풀렸습니다. 최종으로 UX 확정을 하시겠습니까? | TI-INS-01-T · LI-INS-01-T | | UX 확정 (2026-12-08) |
| 3 | 2026-12-08 | 4단계 · 절차 3번 순서 3 (UI 작업 줄) | 요건 1 UI 작업 줄: 대상 아님 (디스크립션 #4-1만 바뀜, 화면 표기 글자 · 배치 그대로) | 요건 1 · TI-INS-01-T #4-1 · LI-INS-01-T #4-1 | | 대상 아님 (2026-12-08) |
| 4 | 2026-12-08 | 4단계 · 절차 3번 순서 3 (Ver) | 이번 작업의 Ver (지금 두 화면 2.1.18) | TI-INS-01-T · LI-INS-01-T | | 버전 추가하지 않음 (2026-12-08, 다시 물어 받음) → Ver 2.1.18 그대로(화면 MD `version` · 패널 Ver 안 고침), 새 Ver 업데이트 메모 만들지 않음, 화면 변경 이력 버전 칸 2.1.18 |

## 이 작업의 논의 대상

| 논의 대상 | 상태 (논의 중 / 결정) | 내용 한 줄 | 5단계 반영 |
| --- | --- | --- | --- |

## 이 작업이 남긴 것

- 다른 화면의 반영 대기 항목: 없음 (영향 화면 없음)
- 고친 카탈로그 줄: 없음
- 반영 완료: LI-INS-01-T-R06 · TI-INS-01-T-R07 → `pending/closed.md` (2026-12-08)
- 화면 변경 이력: `screen-history.md` 2.1.18 · 2026-12-08 Instrument / Overview 한 줄 (LI-INS-01-T · TI-INS-01-T)
- 업데이트 메모: 만들지 않음 (요청자 확인 #4 「버전 추가하지 않음」, C1은 업데이트 메모 `O`였음)
