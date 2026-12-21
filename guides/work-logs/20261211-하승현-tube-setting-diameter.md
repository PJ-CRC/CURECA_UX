---
status: 멈춤
requester: 하승현
menu: Setting · Tube Setting (SVS)
cids: [TI-SVS-01-P]
policies: []
cid_system:
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3741-13057 (작업방 Policy Setting_tobe(완료) 페이지)
test: false
basis_start: 2026-12-11 13:10 · history 10e65524c
basis:
basis_versions:
  rules:
  policy:
  glossary:
  screens:
  common_ux:
started: 2026-12-11
---
# 작업 기록: Tube Setting Details Modify Cap · Body 입력 안내를 공용 「Enter Diameter」로

## 단계

| 단계 | 끝낸 날 | 마침 점검 | 남긴 것 |
| --- | --- | --- | --- |
| 1. 시작 · 요건 정의 | | | 겹치는 다른 작업: 없음 (Tube Setting 작업 20261208-서보경-tube-setting은 끝남) |
| 2. 근거 · 분석 | | | |
| 3. 화면 설계 | | | |
| 4. 수정 · 확인 | | | |
| 5. 완료 | | | |

멈춤 (2026-12-17 · 서보경): 완료. 반영 대기의 `작업 중` 항목은 모두 `대기`로 되돌림. 다시 하려면 일정/작업 「작업 기록」에서 [다시 시작]

(멈추기 전) 이어서 작업할 곳: 1단계 · 절차 5번 요건 목록 확인 질문 보냄(Workbench R031 「보류」), 답 받으면 "답을 받은 뒤"부터 (다시 읽을 곳: `flow/1-requirements.md` 절차 5번 "답을 받은 뒤" · "대상 화면의 반영 대기 항목 틀" / 작업 기록 "요청자 확인" · "대상 화면의 반영 대기 항목")

## 요청
- Workbench 요청 R031 (2026-12-11 13:05, 하승현): 「기준데이터 반영」 — 기준데이터 수정(언어셋 이력 `language-set/db/history.md` · 원본 `language-set/db/setting-tube.md`, J210, 수정본 20261211-113358_brex-gram-2)에 맞게 화면을 고침. 화면 Modify 2의 Cap · Body 입력 안내 두 칸(지금 Enter cap · body 글자, LID-STN-495 · 496)을 모두 공용 「Enter Diameter」(LID-STN-350)로 바꾸고, 화면 MD 「화면 표기 글자」 두 줄도 English · Language ID를 같이 고침(반영 대기 TI-SVS-01-P-R03).
- 대상 프레임: Policy Setting_tobe(완료) 페이지 TI-SVS-01-P 섹션 (`5567:364`)
- 공유 파일 없음

## 요건 목록

### 요건 1. Tube Setting Details (TI-SVS-01-P) Modify 2의 Cap Size · Body Size 입력 안내 두 칸을 공용 「Enter Diameter」(LID-STN-350)로 바꿈
- 요청 상태: 최초
- 경로 분기 기준 (근거) · 읽는 강도: 1 글자 · 표기만 (입력 안내 글자만 바뀜, 언어셋 원본은 이미 고침(J210). 입력 조건 · 동작은 그대로) · 가볍게
- 지나가는 단계: 1 → 2 → 3 → 4 → 5
- UI 작업: 대상 (화면 표기 글자가 바뀜)

| 대상 화면 | 케이스 | 작업 대상 | 근거 |
| --- | --- | --- | --- |
| Tube Setting Details (TI-SVS-01-P) | 1 | O | |
| Tube Setting Details (LI-SVS-01-P) | 1 | X | 짝 화면 · 고치지 않음 (L-IOS에만 없는 기능: Modify 화면 · 입력 안내는 T-IOS에만 있음) |

작업이 지나가는 단계: 1 → 2 → 3 → 4 → 5

### 찾았지만 대상 아님

다른 화면 없음 (같은 글자 「Enter cap size」 · 「Enter body size」 · 「Enter Diameter」 · LID-STN-350 · 495 · 496으로 `screens/tobe/` · `screens/asis/`를 찾음 — TI-SVS-01-P에만 있음)

### 영향 화면

없음 — 같은 글자 · 호출 관계로 찾았으나 다른 메뉴에서 맞춰 고칠 화면이 없음

## 읽은 화면

| 화면 (CID) | 읽은 것 (화면 MD / 기획 프레임 / 케이스 프레임 / 호출 화면) | Figma 링크 |
| --- | --- | --- |
| Tube Setting Details (TI-SVS-01-P) | 화면 MD (tobe) · 기획 프레임 보기 · Modify (Modify 2 입력 안내 「Enter cap size」 · 「Enter body size」 확인) | 보기 [5574:1704](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5574-1704) · Modify [5574:2898](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5574-2898) |
| Tube Setting Details (LI-SVS-01-P) | 화면 MD (tobe, 보기만 · 입력 안내 없음) | [5578:4144](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5578-4144) |

## 뒤 단계용 확인 항목(claude)

| # | 무엇 (절차 4번 순서 3 "뒤 단계로 넘김"의 1 ~ 5) | 관련된 곳 (CID · 디스크립션 번호) | 넘기는 곳 (2단계 / 3단계) | 이어진 번호 (Q · C · 논의 대상 ID / 근거로 풀림) |
| --- | --- | --- | --- | --- |
| 1 | 4. 요청과 기존 화면이 맞지 않는 곳: 화면 MD 「화면 표기 글자」 Cap Size (mm) · Body Size (mm) (LID-STN-328 · 329)가 언어셋 원본 English(Cap Diameter (mm) · Body Diameter (mm), J204)와 다름 — 반영 대기 TI-SVS-01-P-R02의 답에 따라 다룸 | TI-SVS-01-P 보기 3 · Modify 2 · 목록 | 2단계 | |

## 대상 화면의 반영 대기 항목

| 묶음 (근거) | 화면 (CID) | 항목 ID | 변경 전 | 변경 후 | 반영 / 이번엔 안 함 / 제외 (바꾸지 않음) |
| --- | --- | --- | --- | --- | --- |
| 1 기준데이터 언어셋 English 변경 (J204 · J210) | Tube Setting Details (TI-SVS-01-P) | TI-SVS-01-P-R03 | 화면 Modify 2 Cap · Body 입력 안내 "Enter cap diameter" (LID-STN-495) · "Enter body diameter" (LID-STN-496) (R02에서 바꾸기로 한 글자) | 두 칸 모두 "Enter Diameter" (LID-STN-350, 공용)로 바꿈. LID-STN-495 · 496은 언어셋에서 삭제. 화면 MD 「화면 표기 글자」 표의 두 줄도 English · Language ID를 같이 | |
| 1 기준데이터 언어셋 English 변경 (J204 · J210) | Tube Setting Details (TI-SVS-01-P) | TI-SVS-01-P-R02 | 화면 글자 "Cap Size (mm)" (LID-STN-328) · "Body Size (mm)" (LID-STN-329) · "Enter cap size" (LID-STN-495) · "Enter body size" (LID-STN-496) | 화면 글자 "Cap Diameter (mm)" · "Body Diameter (mm)" · "Enter cap diameter" · "Enter body diameter"로 바꿈(언어셋 English를 바꿈, Language ID 그대로). 화면 MD가 있으면 「화면 표기 글자」 표 English도 같이 | |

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
| 1 | 2026-12-11 | 1단계 · 절차 5 (질문 6) | 반영 대기 TI-SVS-01-P-R03: Modify 2 Cap · Body 입력 안내를 「Enter Diameter」(LID-STN-350)로 | TI-SVS-01-P Modify 2 · LID-STN-350 · 495 · 496 | | |
| 2 | 2026-12-11 | 1단계 · 절차 5 (질문 6) | 반영 대기 TI-SVS-01-P-R02: 칸 이름 Cap Size (mm) · Body Size (mm) → Cap Diameter (mm) · Body Diameter (mm) (입력 안내 부분은 R03으로 바뀜) | TI-SVS-01-P 보기 3 · Modify 2 · 목록 · LID-STN-328 · 329 | | |
| 3 | 2026-12-11 | 1단계 · 절차 5 (질문 7) | 위 요건 목록과 흐름대로 진행할지 (2단계로 넘어갈지) | 요건 1 | | |

## 이 작업의 논의 대상

| 논의 대상 | 상태 (논의 중 / 결정) | 내용 한 줄 | 5단계 반영 |
| --- | --- | --- | --- |

## 이 작업이 남긴 것

- 다른 화면의 반영 대기 항목:
- 고친 카탈로그 줄:
