---
status: 진행 중            # 진행 중 | 끝남 | 멈춤
requester: 최고관리자
menu: Inventory
cids: [TI-IVT-06-T]
policies: []
cid_system:
figma: 작업방 `Inventory_tobe(작업중) - 대조완료` 페이지 (https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3859-91018)
test: false
basis_start: 2026-12-14 10:54 · history bd18aa6d10
basis:
basis_versions:
  rules:
  policy:
  glossary:
  screens:
  common_ux:
started: 2026-12-14
---
# 작업 기록: Inventory Usage History(TI-IVT-06-T) 개수 표기 · 노출 개수 Dropdown을 Common UX COMM-5-g 모양으로

## 단계

| 단계 | 끝낸 날 | 마침 점검 | 남긴 것 |
| --- | --- | --- | --- |
| 1. 시작 · 요건 정의 | 2026-12-14 | 요청자 확인 (2026-12-14) | 겹치는 다른 작업: 없음 |
| 2. 근거 · 분석 | | | |
| 3. 화면 설계 | | | |
| 4. 수정 · 확인 | | | |
| 5. 완료 | | | |

이어서 작업할 곳: 1단계 · 절차 5번 요건 목록 확인 질문을 보냄, 답 기다림 (Q1 진행 여부). 답 받으면 "요청자 확인" 표에 답을 채우고 1단계 마침 점검 → 2단계 (다시 읽을 곳: 1단계 `flow/1-requirements.md` 절차 5번 "답을 받은 뒤" · 마침 점검 / 작업 기록 "요건 목록" · "요청자 확인")

## 요청
- Workbench 요청 R032 (최고관리자, 2026-12-14 10:51): 화면설계서 작업대기 · Inventory · TI-IVT-06-T Inventory Usage History의 반영 대기 1항목(TI-IVT-06-T-R01)을 반영하는 화면설계 작업. 요청 글에 이 항목을 「이번에 반영」으로 고르라고 적혀 있음.
- 공유 파일 없음

## 요건 목록

### 요건 1. 개수 표기와 노출 개수 Dropdown을 「노출 개수 Dropdown(숫자만) + {N} of {M} Items」 한 줄로 (반영 대기 TI-IVT-06-T-R01)
- 요청 상태: 최초
- 경로 분기 기준 (근거) · 읽는 강도: 5 공통 기준을 화면에 맞춤 (Common UX COMM-5-g Data Table 개수 표기 · 노출 개수 Dropdown 기준이 바뀌어 화면을 맞춤) · 기준 문서
- 지나가는 단계: 1 → 2 → 3 → 4 → 5
- UI 작업: 대상 (배치 · 화면 표기 글자가 바뀜)

| 대상 화면 | 케이스 | 작업 대상 | 근거 |
| --- | --- | --- | --- |
| Inventory Usage History (TI-IVT-06-T) | 1 | O | |
| Inventory Usage History (LI-IVT-06-T) | 1 | X | 짝 화면 · 고치지 않음 (COMM-5-g: `{N} of {M} Items` 표기와 노출 개수 드롭다운은 T-IOS만, L-IOS는 `Items {전체 개수}`) |

작업이 지나가는 단계: 1 → 2 → 3 → 4 → 5

### 찾았지만 대상 아님

| 찾은 화면 (CID) | 찾은 법 (말 · 번호 · CID) | 대상이 아닌 이유 |
| --- | --- | --- |
| Item Details (TI-IVT-03-T-P) | 같은 Common UX 번호 COMM-5-g | Items 개수 표기 · 노출 개수 Dropdown이 없음 (목록만 COMM-5-g) |
| Item Details (TI-IVT-04-T-P) | 같은 Common UX 번호 COMM-5-g | Items 개수 표기 · 노출 개수 Dropdown이 없음 (목록만 COMM-5-g) |

### 영향 화면

같은 Common UX 번호 COMM-5-g로 찾음. 다른 메뉴 화면이고 이 작업에 넣지 않음.

| 화면 (CID) | 작성자 | 영향 (화면 변경 / 디스크립션 변경 / 확인 필요) | 무엇 때문 (요건 번호 · 정책) | 찾은 곳 (1단계 글자 · Common UX 번호 · 호출 관계 / 2단계 정책) | 처리 (반영 대기 항목 ID) |
| --- | --- | --- | --- | --- | --- |
| Event History Popup (TI-EVT-P) | | 화면 변경 | 요건 1 (COMM-5-g 개수 표기) | 1단계 Common UX 번호 | 이미 있음 (TI-EVT-P-R01) |
| Run Report (TI-INF-03-01) | | 화면 변경 | 요건 1 | 1단계 Common UX 번호 | 이미 있음 (TI-INF-03-01-R01) |
| Assay Pack Setting (TI-STN-08) | | 화면 변경 | 요건 1 | 1단계 Common UX 번호 | 이미 있음 (TI-STN-08-R01) |
| Tube Setting (TI-SVS-01) | | 화면 변경 | 요건 1 | 1단계 Common UX 번호 | 이미 있음 (TI-SVS-01-R01) |
| Protocol Setting (TI-STN-03-01 · TI-STN-03-02) | | 확인 필요 | 요건 1 | 1단계 Common UX 번호 (화면 MD에 `10 items`) | 완료 때 확인 (진행 중 작업 20261214-하승현-protocol-setting-ui-match 메뉴) |

## 읽은 화면

| 화면 (CID) | 읽은 것 (화면 MD / 기획 프레임 / 케이스 프레임 / 호출 화면) | Figma 링크 |
| --- | --- | --- |
| Inventory Usage History (TI-IVT-06-T) | 화면 MD (tobe), 기획 프레임 (개수 표기 행: Items 486 · 노출 개수 Dropdown 10 items · [Export]) | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3903-7494 |
| Inventory Usage History (LI-IVT-06-T) | 화면 MD (tobe) | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4122-5553 |

## 뒤 단계용 확인 항목(claude)

| # | 무엇 (절차 4번 순서 3 "뒤 단계로 넘김"의 1 ~ 5) | 관련된 곳 (CID · 디스크립션 번호) | 넘기는 곳 (2단계 / 3단계) | 이어진 번호 (Q · C · 논의 대상 ID / 근거로 풀림) |
| --- | --- | --- | --- | --- |
| 1 | 5. 대상 화면에서 찾은 고칠 점: 화면 MD "화면 예시 글자" · "화면 표기 글자"의 `Items 486 / 10 items` · `{n} items (LID-IVT-151)`가 요건 1 반영 뒤 표기와 어긋남 → 요건 1과 함께 고침 | TI-IVT-06-T #4 · #6 | 3단계 | |

## 대상 화면의 반영 대기 항목

| 묶음 (근거) | 화면 (CID) | 항목 ID | 변경 전 | 변경 후 | 반영 / 이번엔 안 함 / 제외 (바꾸지 않음) |
| --- | --- | --- | --- | --- | --- |
| 1 Common UX COMM-5-g (2026-12-11 Test Order Tobe · UI 문구 대조로 수정) | Inventory Usage History (TI-IVT-06-T) | TI-IVT-06-T-R01 | 개수 표기 Items {N} + 노출 개수 Dropdown 「10 items」 (Items 오른쪽) | 노출 개수 Dropdown(숫자만, Default 10 · 10/30/50/100)을 왼쪽에 두고 「{N} of {M} Items」 한 줄. 디스크립션 · MD 표기 같이 | 반영 (2026-12-14, 요청 R032 글: 「이번에 반영」) |

- LI-IVT-06-T: 대상 화면에 `대기` 항목 없음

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
| 1 | 2026-12-14 | 1단계 · 절차 5번 (질문 6) | 이번 작업 화면의 반영 대기 항목 TI-IVT-06-T-R01을 반영할지 | TI-IVT-06-T #4 · #6 | | 반영 (2026-12-14, 요청 R032 글로 받음) |
| 2 | 2026-12-14 | 1단계 · 절차 5번 (질문 7) | 요건 목록과 흐름(1 → 2 → 3 → 4 → 5)대로 진행할지, 2단계로 넘어갈지 | TI-IVT-06-T | | 이대로 진행 (2026-12-14) |

## 이 작업의 논의 대상

| 논의 대상 | 상태 (논의 중 / 결정) | 내용 한 줄 | 5단계 반영 |
| --- | --- | --- | --- |

## 이 작업이 남긴 것

- 다른 화면의 반영 대기 항목:
- 고친 카탈로그 줄:
