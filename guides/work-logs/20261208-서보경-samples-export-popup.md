---
status: 멈춤
requester: 서보경
menu: Samples (Sample Tracking)
cids: [LI-SPT-01]
policies: []
cid_system:
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5244-6082 (UX AI TEST 「Samples_tobe(완료)」 페이지)
test: false
basis_start: 2026-12-08 18:51 · history e95c6c4a4
basis:
basis_versions:
  rules:
  policy:
  glossary:
  screens:
  common_ux:
started: 2026-12-08
---
# 작업 기록: Samples(LI-SPT-01) Export Popup 서브 문구 끝에 마침표

## 단계

| 단계 | 끝낸 날 | 마침 점검 | 남긴 것 |
| --- | --- | --- | --- |
| 1. 시작 · 요건 정의 | | | 겹치는 다른 작업: 없음 (같은 Sample Tracking의 20261202-서보경-pcr-plate는 PCR Plate(TI · LI-SPT-03)만 다뤄 `menu` · `cids`가 겹치지 않음) |
| 2. 근거 · 분석 | | | |
| 3. 화면 설계 | | | |
| 4. 수정 · 확인 | | | |
| 5. 완료 | | | |

멈춤 (2026-12-24 · 서보경): 다시 반영대기에 넣어주고 이 작업은 종료해줘. 반영 대기의 `작업 중` 항목은 모두 `대기`로 되돌림. 다시 하려면 일정/작업 「작업 기록」에서 [다시 시작]

(멈추기 전) 이어서 작업할 곳: 1단계 · 절차 5 요청자 확인 2 답 받음(이대로 진행), 요청자 확인 1은 되물음이라 요청자 확인 3으로 다시 물음(Workbench R024 Q1), 답 기다림. 「넣지 않고 닫음」이면 R08을 `제외`로 `pending/closed.md`에 옮기고 요건 1을 `제거`로, 2 ~ 4단계 해당 없음 · 5단계에서 닫음. 「넣음」이면 2단계로. 답을 받으면 1단계 절차 5 "답을 받은 뒤"부터 (다시 읽을 곳: `flow/1-requirements.md` 절차 5 · "대상 화면의 반영 대기 항목 틀" · 마침 점검 / 작업 기록 "요건 목록" · "요청자 확인")

## 요청

- Workbench R024 (2026-12-08, 서보경, 화면설계서 작업대기에서 만든 요청): 「화면설계서 작업대기 · Sample Tracking · LI-SPT-01 Samples의 반영 대기 1항목을 반영하는 화면설계 작업입니다. 1단계에서 이 항목들을 「이번에 반영」으로 골라 주세요.」 - LI-SPT-01-R08
- 공유 파일 없음

## 요건 목록

### 요건 1. Samples(LI-SPT-01) Export Popup 서브 문구 끝에 마침표를 찍음 (반영 대기 LI-SPT-01-R08)
- 요청 상태: 최초
- 경로 분기 기준 (근거) · 읽는 강도: 5 공통 기준을 화면에 맞춤 (Common UX 4장 공통 글자 규칙 「Popup 서브 문구는 마침표를 찍음」에 화면 글자를 맞춤) · 기준 문서
- 지나가는 단계: 1 → 2 → 3 → 4 → 5
- UI 작업: 대상 아님 (Export Popup은 Common UX COMM-5-m(2/4)로 부르고 이 화면 기획 프레임에 그려져 있지 않음. 언어셋 LID-TMG-019는 2026-12-07에 이미 고침. 4단계에서 확정)

| 대상 화면 | 케이스 | 작업 대상 | 근거 |
| --- | --- | --- | --- |
| Samples (LI-SPT-01) | 1 | O | |
| Samples (TI-SPT-01) | 1 | X | 짝 화면 · 고치지 않음 (T-IOS [Export]는 웹 브라우저 다운로드라 Export Popup이 없음, 화면 MD T/L 차이) |

작업이 지나가는 단계: 1 → 2 → 3 → 4 → 5

### 찾았지만 대상 아님

| 찾은 화면 (CID) | 찾은 법 (말 · 번호 · CID) | 대상이 아닌 이유 |
| --- | --- | --- |
| PCR Plate (LI-SPT-03) | 같은 글자 「Choose where you want to save your file」 | 화면 MD 화면 표기 글자에 이미 마침표가 있음 (반영 대기 LI-SPT-03-R07, 진행 중 작업 20261202-서보경-pcr-plate) |
| Test Order (LI-TMG-01) | 같은 글자 | 화면 MD에 이미 마침표가 있음 (원인 작업 20261201-서보경-test-order) |

- 96-DWP (LI-SPT-02)도 #3 [Export]가 같은 Popup(COMM-5-m(2/4))을 부르고 같은 반영 대기(LI-SPT-02-R06, `대기`)가 있으나, 화면 MD에 그 글자가 없어 같은 글자로 찾히지 않음. 이 작업은 원인 작업(test-order)이 화면마다 만든 반영 대기 항목 가운데 LI-SPT-01-R08만 고른 요청이라 Common UX 번호로 다시 찾지 않음(공통 글자 규칙은 이 작업에서 바뀌지 않음)

### 영향 화면

없음 — 같은 글자로 찾았으나 다른 메뉴에서 맞춰 고칠 화면이 없음

## 읽은 화면

| 화면 (CID) | 읽은 것 (화면 MD / 기획 프레임 / 케이스 프레임 / 호출 화면) | Figma 링크 |
| --- | --- | --- |
| Samples (LI-SPT-01) | 화면 MD (tobe, 전부), 기획 프레임 (#3 [Export] 디스크립션, Export Popup은 그려져 있지 않음), 케이스 프레임 `LI-SPT-01/Case` (있음 확인) | [5505-5720](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5505-5720) |
| Export Popup COMM-5-m(2/4) (호출 화면) | `common-ux/comm-index.md` 줄 (Import · Export 기능 선택 시 노출되는 팝업, Basic Popup Case 3) | [1282-7666](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=1282-7666) |

## 뒤 단계용 확인 항목(claude)

| # | 무엇 (절차 4번 순서 3 "뒤 단계로 넘김"의 1 ~ 5) | 관련된 곳 (CID · 디스크립션 번호) | 넘기는 곳 (2단계 / 3단계) | 이어진 번호 (Q · C · 논의 대상 ID / 근거로 풀림) |
| --- | --- | --- | --- | --- |
| 1 | 4. 요청과 기존 화면이 맞지 않는 곳: 반영 대기 LI-SPT-01-R08의 「Export Popup 서브 문구」가 이 화면 MD · 기획 프레임에 없음(Popup은 COMM-5-m(2/4)로 부름). 반영하는 곳(화면 MD 화면 표기 글자에 줄을 넣는지)은 요청자 확인 2로 물음 | LI-SPT-01 #3 | 2단계 | |

## 대상 화면의 반영 대기 항목

| 묶음 (근거) | 화면 (CID) | 항목 ID | 변경 전 | 변경 후 | 반영 / 이번엔 안 함 / 제외 (바꾸지 않음) |
| --- | --- | --- | --- | --- | --- |
| 1 표기 (Common UX 4장 공통 글자 규칙) | Samples (LI-SPT-01) | LI-SPT-01-R08 | Export Popup 서브 문구 "Choose where you want to save your file" (LID-TMG-019, 마침표 없음) | Choose where you want to save your file. | 반영 (요청 글: 화면설계서 작업대기에서 고름, 2026-12-08, 서보경) |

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
| 1 | 2026-12-08 | 1단계 · 절차 5 (요건이 가리키는 요소가 기존 화면에 없음, Workbench Q1) | Export Popup 서브 문구가 이 화면 MD · 기획 프레임에 없음 — 화면 MD 「화면 표기 글자」에 `Choose where you want to save your file.` 줄을 넣어 반영할지(PCR Plate LI-SPT-03과 같은 방식, Figma는 그대로), 넣지 않고 항목을 닫을지 | LI-SPT-01 #3 · LI-SPT-01-R08 · LID-TMG-019 | | 값을 고르지 않고 되물음: 「공통 UX 팝업이니 여기서 관리하는 것이 아니지 않아? PCR일 때는 어떻게 답변 받았어?」 (2026-12-08, 서보경) → 요청자 확인 3으로 다시 물음 |
| 2 | 2026-12-08 | 1단계 · 절차 5 (질문 7, Workbench Q2) | 위 요건 목록과 흐름대로 진행할지 | LI-SPT-01 | | 이대로 진행 (2026-12-08, 서보경) |
| 3 | 2026-12-08 | 1단계 · 절차 5 (요건이 가리키는 요소가 기존 화면에 없음, 요청자 확인 1 다시 물음, Workbench Q1) | 되물음 답: 화면 MD 틀(`templates/screen.md` "화면 표기 글자")은 지금 화면(기획 프레임 · 디스크립션 · 케이스)에 있는 글자만 둠. PCR Plate(R015 Q17)는 마침표를 넣을지만 물었고(정다예 「안대로 넣음」), 화면 MD 글자 표에 넣은 것은 Claude가 정함(20261202-서보경-pcr-plate C13). 물은 것: 넣지 않고 닫음(추천, R08 제외 · 작업 1단계 종료) / 화면 MD 글자 표에 넣음 | LI-SPT-01 #3 · LI-SPT-01-R08 · LID-TMG-019 | | |

## 이 작업의 논의 대상

| 논의 대상 | 상태 (논의 중 / 결정) | 내용 한 줄 | 5단계 반영 |
| --- | --- | --- | --- |

## 이 작업이 남긴 것

- 다른 화면의 반영 대기 항목:
- 고친 카탈로그 줄:
