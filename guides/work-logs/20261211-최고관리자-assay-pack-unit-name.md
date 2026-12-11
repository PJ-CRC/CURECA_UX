---
status: 진행 중            # 진행 중 | 끝남 | 멈춤
requester: 최고관리자
menu: Setting · Assay Pack Setting (STN)
cids: [TI-STN-08-P, LI-STN-08-P]
policies: []
cid_system:
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-작업방?node-id=3851-72729 (UX AI 작업방 「Assay Pack_tobe(완료)」 페이지)
test: false
basis_start: 2026-12-11 11:40 · history 258ce244f3
basis:
basis_versions:
  rules:
  policy:
  glossary:
  screens:
  common_ux:
started: 2026-12-11
---
# 작업 기록: Assay Pack File Details 상세 패널 Storage Location Info 칸 이름 Unit Code를 Unit Name으로

## 단계

| 단계 | 끝낸 날 | 마침 점검 | 남긴 것 |
| --- | --- | --- | --- |
| 1. 시작 · 요건 정의 | 2026-12-11 | 요청자 확인 (2026-12-11) | 겹치는 다른 작업: 없음 |
| 2. 근거 · 분석 | | | |
| 3. 화면 설계 | | | |
| 4. 수정 · 확인 | | | |
| 5. 완료 | | | |

이어서 작업할 곳: 2단계 · 근거 · 분석 시작 (1단계 마침 점검 통과, Workbench R028 답 Q1 ~ Q4 반영 2026-12-11)

## 요청

- 요청 글: "기획 Part.2 Unit Name으로 해야해 / 그리고 내가 고른적이 없는데 왜 선택한거지?"
- 출처: Workbench 요청 R028 (최고관리자, 2026-12-11 11:33). 요청 페이지 「Assay Pack_tobe(완료)」. 앞 요청 R027(UX AI 작업방과 기획 Part.2 화면 문구 비교, 2026-12-11)의 결과에 대한 요청
- 공유 파일: 앞 요청 R027의 링크 - UX AI 작업방 「Assay Pack_tobe(완료)」 페이지, 1-2. CURECA_기획 디자인 작업방 Part.2 「Setting  Ⓛ / Ⓣ 」 페이지(https://www.figma.com/design/kI8nm6HBJsfBa4fbReZwgh/?node-id=7149-392344, 읽기만)

## 요건 목록

### 요건 1. Assay Pack File Details 상세 패널 Storage Location Info 칸 이름 「Unit Code」를 「Unit Name」으로
- 요청 상태: 최초
- 경로 분기 기준 (근거) · 읽는 강도: 5 공통 기준을 화면에 맞춤 (언어셋 DB LID-STN-422 English가 2026-12-10 「Unit Name」으로 바뀜 - 반영 대기 TI-STN-08-P-R03 · LI-STN-08-P-R02, J204 고객 수정 표기. 화면 글자만 맞춤) · 기준 문서
- 지나가는 단계: 1 → 2 → 3 → 4 → 5
- UI 작업: 대상 (화면 표기 글자가 바뀜)

| 대상 화면 | 케이스 | 작업 대상 | 근거 |
| --- | --- | --- | --- |
| Assay Pack File Details (TI-STN-08-P) | 1 | O | |
| Assay Pack File Details (LI-STN-08-P) | 1 | O | 짝 화면 · 함께 고침 (두 화면에 같은 기능 - 화면 3 PCR 패널 Storage Location Info 「Unit Code」) |

작업이 지나가는 단계: 1 → 2 → 3 → 4 → 5

### 찾았지만 대상 아님

| 찾은 화면 (CID) | 찾은 법 (말 · 번호 · CID) | 대상이 아닌 이유 |
| --- | --- | --- |
| Instrument Details (LI-INS-01-P) | 같은 글자 「Unit Name」 (2-2 Door Unit Name) | 이름만 비슷하고 하는 일이 다름 (Door Unit 이름 항목, 2-2) |

- 「Unit Code」가 나오는 화면 MD(`screens/tobe/`)는 TI-STN-08-P · LI-STN-08-P뿐

### 영향 화면

없음 - 같은 글자 「Unit Code」로 화면 MD를 찾았으나 다른 메뉴에서 맞춰 고칠 화면이 없음

## 읽은 화면

| 화면 (CID) | 읽은 것 (화면 MD / 기획 프레임 / 케이스 프레임 / 호출 화면) | Figma 링크 |
| --- | --- | --- |
| Assay Pack File Details (TI-STN-08-P) | 화면 MD (tobe) · 기획 프레임 Storage Location Info(Module Code PlateSealing · Unit Code ColdStorage) · 케이스 프레임 TI-STN-08-P/Case (Case 2-1 ~ 4-1 Module Name · Unit Name) | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/?node-id=3851-73471 |
| Assay Pack File Details (LI-STN-08-P) | 화면 MD (tobe) · 기획 프레임 Storage Location Info(Module Code PlateSealing · Unit Code ColdStorage) · 케이스 프레임 LI-STN-08-P/Case (Module Name · Unit Name) | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/?node-id=3851-74141 |
| (참고) 기획 Part.2 TI-STN-08-P · LI-STN-08-P | 요청 글이 가리킨 화면, 칸 이름만 (기획 프레임 Module Code · Unit Name, 케이스 · 유형별 정의 Module Name · Unit Name). 읽기만 | https://www.figma.com/design/kI8nm6HBJsfBa4fbReZwgh/?node-id=7149-392344 |

- 호출 화면: [TI-STN-08] · [LI-STN-08] 목록 [Details]에서 열림. 칸 이름과 상관없어 더 읽지 않음

## 뒤 단계용 확인 항목(claude)

| # | 무엇 (절차 4번 순서 3 "뒤 단계로 넘김"의 1 ~ 5) | 관련된 곳 (CID · 디스크립션 번호) | 넘기는 곳 (2단계 / 3단계) | 이어진 번호 (Q · C · 논의 대상 ID / 근거로 풀림) |
| --- | --- | --- | --- | --- |
| 1 | 5. 대상 화면에서 찾은 고칠 점: 화면 MD 「화면 표기 글자」 표 Module Code · Unit Code 출처가 「케이스 Case 2-1」인데, Figma는 기획 프레임(화면 3)에 Module Code · Unit Code, 케이스 프레임(Case 2-1 ~ 4-1)에 Module Name · Unit Name | TI-STN-08-P · LI-STN-08-P 화면 표기 글자 | 3단계 | |
| 2 | 5. 대상 화면에서 찾은 고칠 점: 화면 MD 머리말 `figma`가 없는 노드(3667-11462 · 3667-11469)를 가리킴 → 지금 기획 프레임 3851-73471 · 3851-74141 (「Assay Pack_tobe(완료)」 페이지) | TI-STN-08-P · LI-STN-08-P 머리말 | 3단계 | |
| 3 | 4. 요청과 기존 화면이 맞지 않는 곳: 칸 이름을 Name으로 바꾸면 값 예시(PlateSealing · ColdStorage, ConsumableStorage · Trolley)가 `glossary/module-units.csv`의 코드명이라 UI 표기(Plate Sealing · Cold Storage 등)로 바꿀지 | TI-STN-08-P · LI-STN-08-P #3 Storage Location Info | 2단계 | |

## 대상 화면의 반영 대기 항목

| 묶음 (근거) | 화면 (CID) | 항목 ID | 변경 전 | 변경 후 | 반영 / 이번엔 안 함 / 제외 (바꾸지 않음) |
| --- | --- | --- | --- | --- | --- |
| 1 언어셋 English 변경 (J204 · 고객 수정 표기 J199) | Assay Pack File Details (TI-STN-08-P) | TI-STN-08-P-R03 | 화면 글자 "Module Code" (LID-STN-421) · "Unit Code" (LID-STN-422) | 화면 글자 "Module Name" · "Unit Name"로 바꿈(언어셋 English를 바꿈, Language ID 그대로). 화면 MD가 있으면 「화면 표기 글자」 표 English도 같이 | 반영 (요청자 답 2026-12-11: 둘 다 바꿈) |
| 1 언어셋 English 변경 (J204 · 고객 수정 표기 J199) | Assay Pack File Details (LI-STN-08-P) | LI-STN-08-P-R02 | (TI-STN-08-P-R03과 같음) | (TI-STN-08-P-R03과 같음) | 반영 (요청자 답 2026-12-11: 둘 다 바꿈) |
| 2 언어셋 줄 확인 (점검 발견 R004 평가, 2026-12-02) | Assay Pack File Details (TI-STN-08-P) | TI-STN-08-P-R02 | 화면 글자 가운데 언어셋 줄을 UX 화면 글자로 만든 것 (검증 상태 AI 번역): `File Info` (LID-STN-438) · `Test Target Selectable` (LID-STN-439) | File Info · Test Target Selectable 그대로 (화면 글자가 맞음) | 반영 (요청자 답 2026-12-11: 두 글자 모두 화면 글자가 맞음 - 화면 그대로, 5단계에서 반영 완료 · UI와 같음) |
| 2 언어셋 줄 확인 (점검 발견 R004 평가, 2026-12-02) | Assay Pack File Details (LI-STN-08-P) | LI-STN-08-P-R01 | (TI-STN-08-P-R02와 같음) | (TI-STN-08-P-R02와 같음) | 반영 (요청자 답 2026-12-11: 두 글자 모두 화면 글자가 맞음 - 화면 그대로, 5단계에서 반영 완료 · UI와 같음) |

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
| 1 | 2026-12-11 | 1단계 · 절차 5 (질문 6) | 반영 대기 TI-STN-08-P-R03 · LI-STN-08-P-R02: Module Code도 Module Name으로 바꿀지 | TI-STN-08-P · LI-STN-08-P #3 · LID-STN-421 | | 둘 다 바꿈 (Module Code → Module Name, Unit Code → Unit Name) (2026-12-11) |
| 2 | 2026-12-11 | 1단계 · 절차 5 (질문 6) | 반영 대기 TI-STN-08-P-R02 · LI-STN-08-P-R01: File Info (LID-STN-438) 화면 글자 확인 | TI-STN-08-P · LI-STN-08-P #3 · LID-STN-438 | | 화면 글자가 맞음 - File Info 그대로 (2026-12-11) |
| 3 | 2026-12-11 | 1단계 · 절차 5 (질문 6) | 반영 대기 TI-STN-08-P-R02 · LI-STN-08-P-R01: Test Target Selectable (LID-STN-439) 화면 글자 확인 | TI-STN-08-P · LI-STN-08-P #3 Case 4-1 · LID-STN-439 | | 화면 글자가 맞음 - Test Target Selectable 그대로 (2026-12-11) |
| 4 | 2026-12-11 | 1단계 · 절차 5 (질문 7) | 위 요건 목록과 흐름대로 진행할지 (2단계로 넘어갈지 함께) | 요건 1 | | 이대로 진행 (2단계로) (2026-12-11) |

## 이 작업의 논의 대상

| 논의 대상 | 상태 (논의 중 / 결정) | 내용 한 줄 | 5단계 반영 |
| --- | --- | --- | --- |

## 이 작업이 남긴 것

- 다른 화면의 반영 대기 항목:
- 고친 카탈로그 줄:
