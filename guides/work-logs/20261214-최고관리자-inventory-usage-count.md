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
basis: 2026-12-14 11:11 · history 8eb755283d
basis_versions:
  rules: CURECA 작업규칙 @2026-12-11 10:43
  policy: CURECA 정책서 @2026-12-14 10:34
  glossary: 기준데이터 @2026-12-14 10:36
  screens: 화면 정의서 @2026-12-14 11:02
  common_ux: Common UX (common-ux/comm-index.md) @2026-12-14 10:08
started: 2026-12-14
---
# 작업 기록: Inventory Usage History(TI-IVT-06-T) 개수 표기 · 노출 개수 Dropdown을 Common UX COMM-5-g 모양으로

## 단계

| 단계 | 끝낸 날 | 마침 점검 | 남긴 것 |
| --- | --- | --- | --- |
| 1. 시작 · 요건 정의 | 2026-12-14 | 요청자 확인 (2026-12-14) | 겹치는 다른 작업: 없음 |
| 2. 근거 · 분석 | 2026-12-14 | 물을 것 없음 | |
| 3. 화면 설계 | 2026-12-14 | 기계 검사 통과 (2026-12-14) | |
| 4. 수정 · 확인 | 2026-12-14 | 통과 (2026-12-14) | UX 확정 (2026-12-14, 요청자 답 「UX 확정함」 R032 · C2 · C3 뒤 다시 확정 요청자 확인 9) · UI 확정 해당 없음 (UI 작업 대상 아님 - 요청자 답 요청자 확인 5, UI는 이미 라벨 없음) · 기계 검사 통과 (2026-12-14, 요청자 확인 10) · 복제본 6462:6976 지움 · 섹션 높이 1340 · Ver 2.1.18 그대로 (요청자 답 「버전 표기 안 함」) · 업데이트 메모 만들지 않음 · 기획 진행 표시 T-IOS `검토 완료` 2026.12.14 |
| 5. 완료 | | | |

이어서 작업할 곳: 5단계 · 완료 (4단계 닫음 2026-12-14). 5단계 절차 1부터 (다시 읽을 곳: flow/5-done.md / 작업 기록 "변경 확인" · "언어셋" · "대상 화면의 반영 대기 항목" · "영향 화면")

## 요청
- Workbench 요청 R032 (최고관리자, 2026-12-14 10:51): 화면설계서 작업대기 · Inventory · TI-IVT-06-T Inventory Usage History의 반영 대기 1항목(TI-IVT-06-T-R01)을 반영하는 화면설계 작업. 요청 글에 이 항목을 「이번에 반영」으로 고르라고 적혀 있음.
- 공유 파일 없음

## 요건 목록

### 요건 1. 개수 표기와 노출 개수 Dropdown을 「노출 개수 Dropdown(숫자만) + {N} of {M} Items」 한 줄로 (반영 대기 TI-IVT-06-T-R01)
- 요청 상태: 최초
- 경로 분기 기준 (근거) · 읽는 강도: 5 공통 기준을 화면에 맞춤 (Common UX COMM-5-g Data Table 개수 표기 · 노출 개수 Dropdown 기준이 바뀌어 화면을 맞춤) · 기준 문서
- 지나가는 단계: 1 → 2 → 3 → 4 → 5
- UI 작업: ~~대상 (배치 · 화면 표기 글자가 바뀜)~~ 대상 아님 · 바뀜 (2026-12-14, 최고관리자, 4단계 절차 3 요청자 확인 5 답)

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
| Protocol Setting (TI-STN-03-01 · TI-STN-03-02) | 하승현 | 확인 필요 | 요건 1 | 1단계 Common UX 번호 (화면 MD에 `10 items`) | 해당 없음 (진행 중 작업 20261214-하승현-protocol-setting-ui-match 요건 2 · 3에서 반영, 화면 MD 이미 `{N} of {M} Items`, 2026-12-14 5단계 확인) |
| Inventory Usage History (LI-IVT-06-T) | 최고관리자 | 화면 변경 | C3 (Alert 마침표, 요청자 확인 8) | 4단계 언어셋 대조 (LID-IVT-152 · 154 T/L 같은 줄) | 반영 대기 (LI-IVT-06-T-R08) |
| Inventory Usage History (LI-IVT-06-T) | 최고관리자 | 화면 변경 | C2 (Module-Unit 라벨, 요청자 확인 7) | 4단계 언어셋 대조 (LID-IVT-150 T/L 삭제) | 반영 대기 (LI-IVT-06-T-R09) |

## 읽은 화면

| 화면 (CID) | 읽은 것 (화면 MD / 기획 프레임 / 케이스 프레임 / 호출 화면) | Figma 링크 |
| --- | --- | --- |
| Inventory Usage History (TI-IVT-06-T) | 화면 MD (tobe), 기획 프레임 (개수 표기 행: Items 486 · 노출 개수 Dropdown 10 items · [Export]) | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3903-7494 |
| Inventory Usage History (LI-IVT-06-T) | 화면 MD (tobe) | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4122-5553 |

## 뒤 단계용 확인 항목(claude)

| # | 무엇 (절차 4번 순서 3 "뒤 단계로 넘김"의 1 ~ 5) | 관련된 곳 (CID · 디스크립션 번호) | 넘기는 곳 (2단계 / 3단계) | 이어진 번호 (Q · C · 논의 대상 ID / 근거로 풀림) |
| --- | --- | --- | --- | --- |
| 1 | 5. 대상 화면에서 찾은 고칠 점: 화면 MD "화면 예시 글자" · "화면 표기 글자"의 `Items 486 / 10 items` · `{n} items (LID-IVT-151)`가 요건 1 반영 뒤 표기와 어긋남 → 요건 1과 함께 고침 | TI-IVT-06-T #4 · #6 | 3단계 | C1 (화면 MD 화면 예시 글자 · 화면 표기 글자를 C1과 함께 고침) |

## 대상 화면의 반영 대기 항목

| 묶음 (근거) | 화면 (CID) | 항목 ID | 변경 전 | 변경 후 | 반영 / 이번엔 안 함 / 제외 (바꾸지 않음) |
| --- | --- | --- | --- | --- | --- |
| 1 Common UX COMM-5-g (2026-12-11 Test Order Tobe · UI 문구 대조로 수정) | Inventory Usage History (TI-IVT-06-T) | TI-IVT-06-T-R01 | 개수 표기 Items {N} + 노출 개수 Dropdown 「10 items」 (Items 오른쪽) | 노출 개수 Dropdown(숫자만, Default 10 · 10/30/50/100)을 왼쪽에 두고 「{N} of {M} Items」 한 줄. 디스크립션 · MD 표기 같이 | 반영 (2026-12-14, 요청 R032 글: 「이번에 반영」) |

- LI-IVT-06-T: 대상 화면에 `대기` 항목 없음

## 근거

**읽은 자료 목록**

| 요건 | 종류 | 자료 (ID · 파일) | 연결 근거 (왜 이 요건과 관련 있나) | 설계에 씀 (O / -) | 쓰는 화면 · 요소 | 설계에 쓸 규칙 (번호 · 문장, `-`면 쓰지 않는 이유) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Common UX | COMM-5-g Type 1 Basic Table (`common-ux/comm-index.md`) | 바뀐 기준이 정의된 곳 (반영 대기 TI-IVT-06-T-R01 근거) | O | Inventory Usage History (TI-IVT-06-T) #4 노출 개수 · #6 Items | 번호 1 Items: "T-IOS: `{노출 개수} of {전체 개수} Items` 한 줄 (예: 10 of 638 Items)", "검색 조건 변경 시 즉시 업데이트" / 번호 2 노출 개수 드롭다운 (T-IOS만): "Default 10 (10·30·50·100, 숫자만)", "선택 시 해당 개수로 즉시 업데이트, 1페이지로 이동" / 컴포넌트: "노출 개수 드롭다운(T-IOS)은 개수 글자(`of {전체 개수} Items`) 왼쪽, 같은 줄에 둠", "노출 개수는 Basic Dropdown" / 언어셋: "`{N} of {M} Items`는 Items(LID-STN-006) 한 줄로 적고 「of」는 따로 줄을 두지 않음" |
| 1 | 정책 | 정책서 전체에서 COMM-5-g · 노출 개수를 쓰는 정책 (`policy/`) | 그 기준을 쓰는 정책 | - | | (COMM-5-g · 노출 개수를 가리키는 정책 없음) |
| 1 | 기준데이터 | `glossary/terms.csv` | 바뀌는 말(Items) 표준어 확인 | - | | (Items · of는 쓰지 않는 표현에 없음) |
| 1 | 논의 대상 | `discussions/` | 요건에 걸린 논의 대상 | - | | (COMM-5-g · 노출 개수 · Items 개수 표기 논의 대상 없음) |
| 1 | 화면 MD (참고) | Test Order (TI-TMG-01) #2-2 | 같은 COMM-5-g 모양을 먼저 반영한 화면 | O | TI-IVT-06-T #4 디스크립션 표기 | "표기 : 노출 개수 뒤에 of {전체 개수} Items 한 줄로 노출 (예 : 10 of 638 Items)", 화면 표기 글자 `{N} of {M} Items` (LID-STN-006) |
| 1 | 언어셋 | LID-STN-006 Items (`language-set/db/event-history.md`, 법인 검토 완료) | 바뀐 개수 글자의 Language ID | O | TI-IVT-06-T #6 | `{N} of {M} Items` → LID-STN-006 한 줄. `{n} items` (LID-IVT-151)는 이 화면에서 쓰지 않게 됨 (4단계 언어셋에서 대조) |

- basis(2026-12-02 16:40) 뒤 이 요건에 걸린 정책 · 기준데이터 변경: Common UX COMM-5-g(2026-12-11)뿐이고 이 요건 자체임. 더할 요건 없음

**관련 자료 없는 영역 · 요소**

없음 (바뀌는 요소 #4 · #6은 Common UX COMM-5-g에 정의됨)

**대조**

| 요건 · 화면 · 요소 | 결과 | 근거 | 다음 |
| --- | --- | --- | --- |
| 요건 1 · TI-IVT-06-T #4 노출 개수 Dropdown (`10 items`, Items 오른쪽) · #6 Items (`Items 486`) | 기존 화면이 정책과 다름 (Common UX와 다름) | COMM-5-g 번호 1 · 2 · 컴포넌트 | 변경 확인 C1 (반영 대기 TI-IVT-06-T-R01 값 그대로) |
| 참고 · LI-IVT-06-T #4 노출 개수 Dropdown | 짝 화면에 노출 개수 Dropdown이 있음. COMM-5-g는 L-IOS 노출 개수 고정 · `Items {전체 개수}` | COMM-5-g 조건 · 번호 1 · 2 | 이 작업 대상 아님(요건 목록 X). 요청자 확인 3 (예외)로 4단계 첫 확인에서 물음 |

**정책 수정 범위**

없음 (정책을 바꾸거나 더할 것 없음)

**용어 목록**

| 원래 표현 | 표준어 | 어디서 | 새 용어면 처리 | 찾은 때 (2단계 / 3단계) |
| --- | --- | --- | --- | --- |
| 없음 | | 요건 1 · TI-IVT-06-T #4 · #6 · 반영 대기 TI-IVT-06-T-R01 (바꿀 말 없음) | | 2단계 |

## 설계

### 화면별 작업
| T · L 한 쌍 | 따른 케이스 | 요건 번호 | 섹션 | 기획 프레임 | 상태 · 케이스 프레임 |
| --- | --- | --- | --- | --- | --- |
| Inventory Usage History (TI-IVT-06-T) / (LI-IVT-06-T, 작업 대상 X · 그리지 않음) | 1 | 1 | [TI-IVT-06-T](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3903-7494) | [TI-IVT-06-T](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3934-2) | 그림 (2026-12-14). 케이스 프레임 없음. 복제본 [TI-IVT-06-T-복제본](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6462-6976) |

### 컴포넌트 없이 그린 요소
| 요소 이름 (종류) | 하는 일 | 쓴 곳 (CID · 디스크립션 번호) | 어디서 (후보 ID 또는 작업 기록 · CID / 신규로 만듦 / 기존 화면에서 따옴) | 원본 요약 (기존 화면에서 따옴만: 크기 · 모서리 · 줄 × 칸 · 도형 · 글자 · 인스턴스) | Figma 링크 |
| --- | --- | --- | --- | --- | --- |
| 없음 (이번에 고친 요소: 노출 개수 = Common UX Dropdown 인스턴스, `of 486 Items` = 기존 개수 글자 틀에 글자만 고침) | | | | | |

### 근거로 풀린 것
| 질문 | 푼 근거 |
| --- | --- |
| 노출 개수 Dropdown 모양 · 너비 | Common UX COMM-5-g Figma 예시(1350:8241)와 같은 Dropdown 변형 `Label Position=Top, Size=M, Type=Basic, State=Complete`(Label 끔), 너비 80 |

### 찾은 것
- 규칙에 없어 판단한 곳: Dropdown 변형을 `Label Position=Left` → `Top`(Label 끔)으로 바꿈. Left 변형은 안쪽 Box 너비가 240 고정이라 너비 80으로 줄일 수 없어, COMM-5-g 예시와 같은 변형을 씀(데이터 · 문구 · 동작은 같음, 결정표 3-2 "그리는 재료만 바뀜").
- 번호 표시 6은 `of 486 Items` 글자 바로 왼쪽(Dropdown 펼침 아이콘 위, 글자는 덮지 않음)에 둠. 글자와 Dropdown 사이 10px뿐이라 다른 자리 없음.
- 기획 프레임 높이 1079 → 1116 (패널이 4 · 6번 줄로 길어짐), 복제본 · 섹션 높이를 맞춤.
- 기획 진행 표시(T-IOS)를 `작업 중 · SB-Update : 2026.12.14`로 바꿈 (`flow/3-design.md` 4-5).
- 화면 MD 머리말 "T/L 차이" 줄에 T-IOS만 `{N} of {M} Items` 표기인 것을 더함.

## 질문 대기

| 번호 (Q) | 질문 | 관련된 곳 (CID · 디스크립션 번호) | 논의 대상 | T · L 같음 | 풀린 날 · 어떻게 |
| --- | --- | --- | --- | --- | --- |

## 변경 확인

| 번호 (C) | 기존 화면 | 바꿔 그린 것 | 화면 표기 글자 (기존 → 새) | 관련된 곳 (CID · 디스크립션 번호) | 근거 | T · L 같음 | 업데이트 메모 (O / -) | 확인한 날 · 답 (맞음 / 되돌림) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| C1 | 개수 표기 `Items 486` + 노출 개수 Dropdown `10 items` (Items 오른쪽) | 노출 개수 Dropdown(숫자만, Default 10 · 10/30/50/100)을 왼쪽에 두고 `{N} of {M} Items` 한 줄 (COMM-5-g 번호 1 · 2, 반영 대기 TI-IVT-06-T-R01) | `Items 486 → 10 of 486 Items` · `10 items → 10` · `30 items → 30` · `50 items → 50` · `100 items → 100` | TI-IVT-06-T #4 · #6 | Common UX COMM-5-g (2026-12-11), 반영 대기 TI-IVT-06-T-R01 | X (T-IOS만, L-IOS는 COMM-5-g대로 `Items {전체 개수}`) | O | 맞음 (기계 검사, 2026-12-14) |
| C2 | 검색 영역 Module-Unit 조합형 Dropdown 앞에 라벨 `Module-Unit` | 라벨 없이 Select a module 칸만 (UI와 같게) | `Module-Unit → 없음` | TI-IVT-06-T #1 | 요청자 확인 7의 답 (UX 확정 뒤 고침) | X (L-IOS는 이번 작업 대상 아님 - 요청자 확인 3 「그대로 둠」과 같게 고치지 않음) | O | 맞음 (2026-12-14) |
| C3 | Alert_054 · Alert_053 메인 문구 마침표 없음 | 공통 글자 규칙대로 마침표 찍음 (Alert 카탈로그 글자와 같게) | `No data to export → No data to export.` · `Export failed → Export failed.` | TI-IVT-06-T #3 (Alert_054 · Alert_053) | 요청자 확인 8의 답 (UX 확정 뒤 고침) | X (L-IOS는 이번 작업 대상 아님) | O | 맞음 (2026-12-14) |

## 검토 질의

## 언어셋

| 변경 상태 | CID · 출처 | Language ID | English (변경은 변경 전 → 변경 후) | 번역 대상 (O / - 이유) | 언어셋 DB 대조 |
| --- | --- | --- | --- | --- | --- |
| 제거 | TI-IVT-06-T (DB 비고: 노출 개수 Dropdown) | LID-IVT-151 | {n} items | - (제거) | 있음 (LI-IVT-06-T는 계속 씀 - 5단계에서 CID 칸에서 TI-IVT-06-T만 뺌) |
| 제거 | TI-IVT-06-T 화면 1 (DB 비고: 검색 조건 라벨, C2) | LID-IVT-150 | Module-Unit | - (제거) | 있음 (상태 이미 `삭제` 2026-12-14 - 5단계에서 할 일 없음) |
| 변경 | TI-IVT-06-T Alert_054 (디스크립션 3, C3) | LID-IVT-152 | No data to export → No data to export. (표기 규칙) | O | 있음 (LI-IVT-06-T도 같은 줄 - 표기만 고침) |
| 변경 | TI-IVT-06-T Alert_053 (디스크립션 3, C3) | LID-IVT-154 | Export failed → Export failed. (표기 규칙) | O | 있음 (LI-IVT-06-T도 같은 줄 - 표기만 고침) |

- 같은 글자로 본 것: `10 of 486 Items` (`{N} of {M} Items`)는 Common UX COMM-5-g 「언어셋: Items(LID-STN-006) 한 줄로 적고 of는 따로 줄을 두지 않음」대로 Items(LID-STN-006)와 같은 글자. 이 줄 CID에 TI-IVT-06-T가 이미 있어 바뀌지 않음(옮기지 않음). 변경 확인 C1 `Items 486 → 10 of 486 Items`는 문구로 대어 보면 Items 그대로라 `변경`으로 두지 않음(규칙에 없어 판단, Common UX 언어셋 줄을 따름). 참고: Sample Tracking · Account Setting은 2026-12-13 UI 대조에서 `{N} of {M} Items`(LID-EVT-044)로 바꿈 - Common UX와 다름
- 노출 개수 값 `10 · 30 · 50 · 100`은 숫자만이라 언어셋 대상 아님
- 바뀌지 않은 줄 대조: 화면 MD 표의 다른 Language ID는 모두 언어셋 DB `사용` 줄에 이 CID가 있음. 예외 Module-Unit(LID-IVT-150, 2026-12-14 삭제) → 요청자 확인 7
- 공통 글자 규칙: Alert 메인 `No data to export` · `Export failed`가 마침표 규칙과 다름(언어셋 DB도 같은 표기, Alert 카탈로그는 마침표 있음) → 요청자 확인 8. 다른 줄은 규칙대로
- 새로 넣을 줄: 없음
- 화면 MD 표 Language ID: 모두 채워져 있음(이번에 채울 칸 없음)

## 요청자 확인

| # | 생긴 날 | 단계 · 절차 (질문 번호 또는 `예외`) | 물은 것 | 관련된 곳 (CID · 디스크립션 번호 · Language ID) | 답을 받을 때까지 둔 모습 (예외 질문만) | 답 (날짜) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 2026-12-14 | 1단계 · 절차 5번 (질문 6) | 이번 작업 화면의 반영 대기 항목 TI-IVT-06-T-R01을 반영할지 | TI-IVT-06-T #4 · #6 | | 반영 (2026-12-14, 요청 R032 글로 받음) |
| 2 | 2026-12-14 | 1단계 · 절차 5번 (질문 7) | 요건 목록과 흐름(1 → 2 → 3 → 4 → 5)대로 진행할지, 2단계로 넘어갈지 | TI-IVT-06-T | | 이대로 진행 (2026-12-14) |
| 3 | 2026-12-14 | 2단계 · 절차 3 (`예외`) | 짝 화면 Inventory Usage History (LI-IVT-06-T)에 노출 개수 Dropdown(`10 items`)이 있는데, Common UX COMM-5-g는 L-IOS 노출 개수 고정 · `Items {전체 개수}`임. L-IOS 화면을 어떻게 할지 | LI-IVT-06-T #4 · #6 | LI-IVT-06-T는 고치지 않고 그대로 둠 | 그대로 둠 (2026-12-14, 「Q3은 1단계대로 그대로 둠」 R032) → 반영 대기 항목 만들지 않음 |
| 4 | 2026-12-14 | 4단계 · 절차 3 (UX 확정) | 사용자 확인 목록과 질의가 모두 풀림. 최종으로 UX 확정을 할지 | TI-IVT-06-T | | UX 확정함 (2026-12-14) |
| 5 | 2026-12-14 | 4단계 · 절차 3 순서 3 (UI 작업 줄) | 요건 1 UI 작업 줄: `대상` (노출 개수 Dropdown 자리 · 모양이 바뀌고, 화면 글자 `Items 486 → 10 of 486 Items`) | TI-IVT-06-T #4 · #6 | | 대상 아님 (2026-12-14) |
| 6 | 2026-12-14 | 4단계 · 절차 3 순서 3 (Ver) | 이번 작업의 Ver (지금 2.1.18) | TI-IVT-06-T | | 버전 표기 안 함 (2026-12-14, 다시 물어 받음) → Ver 2.1.18 그대로(화면 MD `version` · 패널 Ver 안 고침), 새 Ver 업데이트 메모 만들지 않음 (20261208 instrument-overview 「버전 추가하지 않음」과 같게) |
| 7 | 2026-12-14 | 4단계 · 절차 4 순서 1 (`예외`, 화면 글자 ↔ 언어셋 DB) | 화면 #1 검색 영역 Module-Unit 라벨(LID-IVT-150)이 언어셋 DB에서 오늘 삭제됨(Tobe · UI 대조 확정 2026-12-14 「Usage History 검색 줄 라벨 없음, UI 기준」). 화면 그대로(DB 줄 다시 살림) / 라벨 뺌(UI와 같게) | TI-IVT-06-T #1 · LID-IVT-150 | 화면 · 화면 MD 표 그대로 (Module-Unit · LID-IVT-150) | 라벨 뺌 (UI와 같게) (2026-12-14) → C2 |
| 8 | 2026-12-14 | 4단계 · 절차 4 순서 1 (`예외`, 화면이 규칙과 다름) | Alert 메인 문구 마침표: 화면 · 언어셋 `No data to export` · `Export failed` ↔ 공통 글자 규칙 · Alert 카탈로그 `No data to export.` · `Export failed.` (추천 규칙대로) | TI-IVT-06-T #3 Alert_054 · Alert_053 · LID-IVT-152 · LID-IVT-154 | 화면 MD 표 그대로 (마침표 없음) | 규칙대로 (마침표 찍음) (2026-12-14, 다시 물어 받음) → C3 |
| 9 | 2026-12-14 | 4단계 · 절차 3 (UX 확정 뒤에 고칠 때) | C2(UX 확정 뒤 고침) 뒤 최종으로 UX 확정을 다시 할지 | TI-IVT-06-T | | UX 확정함 (2026-12-14, Q8 답과 함께 받음 - C3 포함으로 봄) |
| 10 | 2026-12-14 | 4단계 · 절차 3 순서 2 (기계 검사) | 기계 검사를 한 번 더 할지 (9가 확정일 때만) | TI-IVT-06-T #1 | | 검사함 (2026-12-14) → 통과 (C2 · C3 고친 곳: C3 · C6 · C7 · C11 · C12 · C15 · C16 · C18 · C1-1) |

## 이 작업의 논의 대상

| 논의 대상 | 상태 (논의 중 / 결정) | 내용 한 줄 | 5단계 반영 |
| --- | --- | --- | --- |

## 이 작업이 남긴 것

- 다른 화면의 반영 대기 항목: LI-IVT-06-T-R08 (Alert_054 · Alert_053 메인 마침표) · LI-IVT-06-T-R09 (Module-Unit 라벨 뺌)
- 고친 카탈로그 줄: 없음 (Alert 카탈로그 글자는 이미 마침표 있음 - 화면 · 언어셋만 맞춤)

**5단계 최종 확인 · 정보 업데이트 (2026-12-14)**

| 항목 | 결과 |
| --- | --- |
| 이 작업의 논의 대상 | 없음 (`work`에 이 작업 기록 이름이 적힌 논의 대상 없음) |
| CID · IA | 해당 없음 (새 CID · 바뀐 IA 내용 없음) |
| User Type · L-IOS Client Mode | 해당 없음 (TI-IVT-06-T `user_type` Service · Admin · User = permission-matrix Inventory All O O O, T-IOS라 client_mode 없음) |
| 반영 대기 | TI-IVT-06-T-R01 `반영 완료 (2026-12-14)` → closed.md / 새로 만듦 LI-IVT-06-T-R08 · R09 (영향 화면) |
| 정책 | 해당 없음 (결정된 논의 대상 없음) |
| 언어셋 | 변경 2 (LID-IVT-152 · 154 마침표) · 제거 2 (LID-IVT-151 CID에서 TI-IVT-06-T 뺌, LID-IVT-150 이미 삭제) → language-set/db/inventory.md · history.md 반영 |
| 화면 변경 이력 | screen-history.md 2.1.18 · TI-IVT-06-T 한 줄 (C1 · C2 · C3) |
| Alert / Confirm 페이지 | 해당 없음 (고친 카탈로그 줄 없음) |
| 끝난 방식 | 반영 |
