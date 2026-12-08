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
basis:
basis_versions:
  rules:
  policy:
  glossary:
  screens:
  common_ux:
started: 2026-12-08
---
# 작업 기록: Overview Tab Event Tooltip 표시 기준(Error 우선) 디스크립션 반영

## 단계

| 단계 | 끝낸 날 | 마침 점검 | 남긴 것 |
| --- | --- | --- | --- |
| 1. 시작 · 요건 정의 | | | 겹치는 다른 작업: 없음 |
| 2. 근거 · 분석 | | | |
| 3. 화면 설계 | | | |
| 4. 수정 · 확인 | | | |
| 5. 완료 | | | |

이어서 작업할 곳: 1단계 · 절차 5번 요건 목록 확인 답 기다림 (요청자 확인 #1). 답 받으면 "답을 받은 뒤" 1 ~ 3 → 2단계 (다시 읽을 곳: `flow/1-requirements.md` 절차 5번 "답을 받은 뒤" / 작업 기록 "요청자 확인")

## 요청
- Workbench 요청 R025 (2026-12-08, 최고관리자): 화면설계서 작업대기 · Instruments · LI-INS-01-T 외 1화면의 반영 대기 2항목(LI-INS-01-T-R06 · TI-INS-01-T-R07)을 반영하는 화면설계 작업
- 출처: 반영 대기 항목 LI-INS-01-T-R06 · TI-INS-01-T-R07 (근거 DS-0032 (원인 TI-DAS · LI-DAS), POL-EVT-001 규칙 6)
- 공유 파일 없음

## 요건 목록

### 요건 1. Overview Tab #4-1 Event Icon의 표시 기준을 "Error Level의 최신 1건 우선, Error가 없으면 Warning의 최신 1건, 아이콘도 그 Event의 Level로 표현"으로 디스크립션에 넣음
- 요청 상태: 최초
- 경로 분기 기준 (근거) · 읽는 강도: 3 동작 · 조건 · 값 · 순서가 바뀜 (정책 POL-EVT-001 규칙 6을 디스크립션에 반영) · 정책 전부
- 지나가는 단계: 1 → 2 → 3 → 4 → 5
- UI 작업: 대상 아님 (디스크립션만 바뀜, 아이콘은 이미 Level에 따라 차등 표현 #4)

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
| 1 | 2026-12-08 | 1단계 · 절차 5번 질문 7 | 위 요건 목록과 흐름대로 진행할까요? (2단계로 넘어갈지 함께) | 요건 1 · LI-INS-01-T #4-1 · TI-INS-01-T #4-1 | | |

## 이 작업의 논의 대상

| 논의 대상 | 상태 (논의 중 / 결정) | 내용 한 줄 | 5단계 반영 |
| --- | --- | --- | --- |

## 이 작업이 남긴 것

- 다른 화면의 반영 대기 항목:
- 고친 카탈로그 줄:
