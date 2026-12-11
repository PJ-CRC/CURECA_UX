---
status: 끝남            # 진행 중 | 끝남 | 멈춤
requester: 최고관리자
menu: Setting · Assay Pack Setting (STN)
cids: [TI-STN-08-P, LI-STN-08-P]
policies: []
cid_system:
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-작업방?node-id=3851-72729 (UX AI 작업방 「Assay Pack_tobe(완료)」 페이지)
test: false
basis_start: 2026-12-11 11:40 · history 258ce244f3
basis: 2026-12-11 13:18 · history c749a218a4
basis_versions:
  rules: CURECA 작업규칙 @2026-12-11 10:43
  policy: CURECA 정책서 @2026-12-11 13:11
  glossary: 기준데이터 @2026-12-11 13:10
  screens: 화면 정의서 @2026-12-11 13:14
  common_ux: Common UX (common-ux/comm-index.md) @2026-12-09 14:23
started: 2026-12-11
---
# 작업 기록: Assay Pack File Details 상세 패널 Storage Location Info 칸 이름 Unit Code를 Unit Name으로

## 단계

| 단계 | 끝낸 날 | 마침 점검 | 남긴 것 |
| --- | --- | --- | --- |
| 1. 시작 · 요건 정의 | 2026-12-11 | 요청자 확인 (2026-12-11) | 겹치는 다른 작업: 없음 |
| 2. 근거 · 분석 | 2026-12-11 | 물을 것 없음 | |
| 3. 화면 설계 | 2026-12-11 | 기계 검사 통과 (2026-12-11) | |
| 4. 수정 · 확인 | 2026-12-11 | 통과 (2026-12-11) | UX 확정 (2026-12-11) · 내부 검토 반영 (요청자 확인 5 - 고객 검토 없이 요청자가 확정, 언어셋 표기 맞춤 작업) · UI 확정 해당 없음 (요건 1 UI 작업 대상 아님 - 요청자 확인 6. C3 대소문자 정리도 언어셋 English로 반영) |
| 5. 완료 | 2026-12-11 | 통과 (2026-12-11) | 반영 |

이어서 작업할 곳: 5단계 · 끝남 (2026-12-11)

## 요청

- 요청 글: "기획 Part.2 Unit Name으로 해야해 / 그리고 내가 고른적이 없는데 왜 선택한거지?"
- 출처: Workbench 요청 R028 (최고관리자, 2026-12-11 11:33). 요청 페이지 「Assay Pack_tobe(완료)」. 앞 요청 R027(UX AI 작업방과 기획 Part.2 화면 문구 비교, 2026-12-11)의 결과에 대한 요청
- 공유 파일: 앞 요청 R027의 링크 - UX AI 작업방 「Assay Pack_tobe(완료)」 페이지, 1-2. CURECA_기획 디자인 작업방 Part.2 「Setting  Ⓛ / Ⓣ 」 페이지(https://www.figma.com/design/kI8nm6HBJsfBa4fbReZwgh/?node-id=7149-392344, 읽기만)

## 요건 목록

### 요건 1. Assay Pack File Details 상세 패널 Storage Location Info 칸 이름 「Unit Code」를 「Unit Name」으로
- 요청 상태: 최초
- 경로 분기 기준 (근거) · 읽는 강도: 5 공통 기준을 화면에 맞춤 (언어셋 DB LID-STN-422 English가 2026-12-10 「Unit Name」으로 바뀜 - 반영 대기 TI-STN-08-P-R03 · LI-STN-08-P-R02, J204 고객 수정 표기. 화면 글자만 맞춤) · 기준 문서
- 지나가는 단계: 1 → 2 → 3 → 4 → 5
- UI 작업: ~~대상 (화면 표기 글자가 바뀜)~~ 대상 아님 `바뀜 (12-11, 최고관리자, 4단계 UX 확정 때 요청자 답 Q6)`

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

| 영향 화면 (CID) | 바뀌는 곳 (변경 전 → 변경 후) | 처리 |
| --- | --- | --- |
| Assay Pack Setting (TI-STN-08) · (LI-STN-08) | 4단계 C3 (요청자 확인 8)로 언어셋 English가 바뀜: File name → File Name · File type → File Type · Select Date Range → Select date range (LID-STN-361 · 363 · 370) | 반영 대기 (TI-STN-08-R03 · LI-STN-08-R02) |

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
| 1 | 5. 대상 화면에서 찾은 고칠 점: 화면 MD 「화면 표기 글자」 표 Module Code · Unit Code 출처가 「케이스 Case 2-1」인데, Figma는 기획 프레임(화면 3)에 Module Code · Unit Code, 케이스 프레임(Case 2-1 ~ 4-1)에 Module Name · Unit Name | TI-STN-08-P · LI-STN-08-P 화면 표기 글자 | 3단계 | 근거로 풀림 (Figma 기획 · 케이스 프레임 대조: 칸 이름이 화면 3 · Case 2-1 ~ 4-1에 있음 → 화면 MD 출처를 「화면 3 · 케이스 Case 2-1 ~ 4-1」로 고침, 2026-12-11) |
| 2 | 5. 대상 화면에서 찾은 고칠 점: 화면 MD 머리말 `figma`가 없는 노드(3667-11462 · 3667-11469)를 가리킴 → 지금 기획 프레임 3851-73471 · 3851-74141 (「Assay Pack_tobe(완료)」 페이지) | TI-STN-08-P · LI-STN-08-P 머리말 | 3단계 | 근거로 풀림 (화면 MD 머리말 `figma`를 섹션 3851-73470 · 3851-74140으로 고침, 2026-12-11) |
| 3 | 4. 요청과 기존 화면이 맞지 않는 곳: 칸 이름을 Name으로 바꾸면 값 예시(PlateSealing · ColdStorage, ConsumableStorage · Trolley)가 `glossary/module-units.csv`의 코드명이라 UI 표기(Plate Sealing · Cold Storage 등)로 바꿀지 | TI-STN-08-P · LI-STN-08-P #3 Storage Location Info | 2단계 | C1 |

## 대상 화면의 반영 대기 항목

| 묶음 (근거) | 화면 (CID) | 항목 ID | 변경 전 | 변경 후 | 반영 / 이번엔 안 함 / 제외 (바꾸지 않음) |
| --- | --- | --- | --- | --- | --- |
| 1 언어셋 English 변경 (J204 · 고객 수정 표기 J199) | Assay Pack File Details (TI-STN-08-P) | TI-STN-08-P-R03 | 화면 글자 "Module Code" (LID-STN-421) · "Unit Code" (LID-STN-422) | 화면 글자 "Module Name" · "Unit Name"로 바꿈(언어셋 English를 바꿈, Language ID 그대로). 화면 MD가 있으면 「화면 표기 글자」 표 English도 같이 | 반영 (요청자 답 2026-12-11: 둘 다 바꿈) |
| 1 언어셋 English 변경 (J204 · 고객 수정 표기 J199) | Assay Pack File Details (LI-STN-08-P) | LI-STN-08-P-R02 | (TI-STN-08-P-R03과 같음) | (TI-STN-08-P-R03과 같음) | 반영 (요청자 답 2026-12-11: 둘 다 바꿈) |
| 2 언어셋 줄 확인 (점검 발견 R004 평가, 2026-12-02) | Assay Pack File Details (TI-STN-08-P) | TI-STN-08-P-R02 | 화면 글자 가운데 언어셋 줄을 UX 화면 글자로 만든 것 (검증 상태 AI 번역): `File Info` (LID-STN-438) · `Test Target Selectable` (LID-STN-439) | File Info · Test Target Selectable 그대로 (화면 글자가 맞음) | 반영 (요청자 답 2026-12-11: 두 글자 모두 화면 글자가 맞음 - 화면 그대로, 5단계에서 반영 완료 · UI와 같음) |
| 2 언어셋 줄 확인 (점검 발견 R004 평가, 2026-12-02) | Assay Pack File Details (LI-STN-08-P) | LI-STN-08-P-R01 | (TI-STN-08-P-R02와 같음) | (TI-STN-08-P-R02와 같음) | 반영 (요청자 답 2026-12-11: 두 글자 모두 화면 글자가 맞음 - 화면 그대로, 5단계에서 반영 완료 · UI와 같음) |

## 근거

**읽은 자료 목록**

| 요건 | 종류 | 자료 (ID · 파일) | 연결 근거 (왜 이 요건과 관련 있나) | 설계에 씀 (O / -) | 쓰는 화면 · 요소 | 설계에 쓸 규칙 (번호 · 문장, `-`면 쓰지 않는 이유) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 기준데이터 (언어셋) | `language-set/db/setting-assay-pack.md` LID-STN-421 · LID-STN-422 | 바뀐 기준(경로 분기 기준 5): 2026-12-10 English 변경 (`language-set/db/history.md` J204 · J199 6 · 7행) | O | Assay Pack File Details (TI-STN-08-P · LI-STN-08-P) #3 Storage Location Info 칸 이름 | LID-STN-421 English 「Module Name」, LID-STN-422 English 「Unit Name」 (Language ID 그대로, 다섯 언어 번역 그대로 - J204 Q6-1) |
| 1 | 기준데이터 | `glossary/modules.csv` PlateSealing · ConsumableStorage | 칸 이름이 Name이 되어 값 예시를 이름으로 맞춤 (뒤 단계용 3) | O | 같은 화면 #3 Storage Location Info Module Name 값 (기획 프레임 · Case 2-1 ~ 4-1) | 코드명 PlateSealing → UI 표기 「Plate Sealing」, ConsumableStorage → 「Consumable Storage」 |
| 1 | 기준데이터 | `glossary/module-units.csv` PlateSealing > ColdStorage · ConsumableStorage > Trolley | 위와 같음 | O | 같은 화면 #3 Storage Location Info Unit Name 값 | Unit 코드명 ColdStorage → UI 표기 「Cold Storage」, Trolley → 「Trolley」 (같음) |
| 1 | 기준데이터 | `glossary/glossary.md` 표기 규칙 「위치는 `Module (Index) > Storage Unit`」 | 저장 위치를 화면에 쓰는 모양 | O | 같은 화면 #3 Storage Location Info | 「위치는 `{Module 이름} ({번호}) > {Storage Unit 이름}`」 - 위치는 이름(UI 표기)으로 씀 |
| 1 | 기준데이터 | `glossary/terms.csv` · `glossary/glossary.md` | 경로 분기 기준 5 · 용어 대조 | - | | (Module Name · Unit Name · Module Code · Unit Code가 쓰지 않는 표현 · 표기 규칙에 없음) |
| 1 | 정책 | 그 기준을 쓰는 정책 (`policy/` 전체에서 Storage Location · Module/Unit Code · Name 글자로 찾음) | 경로 분기 기준 5 「그 기준을 쓰는 정책」 | - | | (걸린 정책 없음 - 화면 MD 머리말 POL-TST-008 · POL-TST-010에도 칸 이름 · 값 규칙 없음) |
| 1 | 논의 대상 | DS-0012 (`cids`에 TI-STN-08-P) | 대상 화면에 걸린 논의 대상 | - | | (종료 · Confirm_029 · Confirm_030 발생 조건이라 이 요건과 상관없음) |

**관련 자료 없는 영역 · 요소**

없음

**대조**

| 요건 · 화면 · 요소 | 결과 | 근거 | 다음 |
| --- | --- | --- | --- |
| 요건 1 · TI-STN-08-P · LI-STN-08-P #3 Storage Location Info 칸 이름 Module Code · Unit Code (기획 프레임) | 정책에 있음 (기준데이터) | 언어셋 LID-STN-421 · 422 English Module Name · Unit Name, 반영 대기 TI-STN-08-P-R03 · LI-STN-08-P-R02 (요청자 답 2026-12-11 둘 다 바꿈) | 3단계에서 기획 프레임 칸 이름을 Module Name · Unit Name으로 (케이스 프레임 Case 2-1 ~ 4-1은 이미 Module Name · Unit Name). 요청 · 반영 대기 값 그대로라 변경 확인 없음 |
| 요건 1 · TI-STN-08-P · LI-STN-08-P #3 Storage Location Info 값 예시 (PlateSealing · ColdStorage, ConsumableStorage · Trolley) | 기존 화면이 정책과 다름 | `glossary/modules.csv` · `module-units.csv` UI 표기, `glossary/glossary.md` 위치 표기 규칙 | C1 |

**정책 수정 범위**

없음 - 정책 · 기준 자료를 바꿀 것 없음 (언어셋 English는 2026-12-10 J204에서 이미 바뀜)

**용어 목록**

| 원래 표현 | 표준어 | 어디서 | 새 용어면 처리 | 찾은 때 (2단계 / 3단계) |
| --- | --- | --- | --- | --- |
| Module Code (칸 이름) | Module Name | TI-STN-08-P · LI-STN-08-P #3 기획 프레임 Storage Location Info, 화면 MD 「화면 표기 글자」 | - (언어셋 LID-STN-421) | 2단계 |
| Unit Code (칸 이름) | Unit Name | TI-STN-08-P · LI-STN-08-P #3 기획 프레임 Storage Location Info, 화면 MD 「화면 표기 글자」 | - (언어셋 LID-STN-422) | 2단계 |
| PlateSealing (값) | Plate Sealing | TI-STN-08-P · LI-STN-08-P #3 기획 프레임 · Case 4-1 | - (modules.csv) | 2단계 |
| ColdStorage (값) | Cold Storage | TI-STN-08-P · LI-STN-08-P #3 기획 프레임 · Case 4-1 | - (module-units.csv) | 2단계 |
| ConsumableStorage (값) | Consumable Storage | TI-STN-08-P · LI-STN-08-P Case 2-1 · 3-1 | - (modules.csv) | 2단계 |

## 설계

### 화면별 작업
| T · L 한 쌍 | 따른 케이스 | 요건 번호 | 섹션 | 기획 프레임 | 상태 · 케이스 프레임 |
| --- | --- | --- | --- | --- | --- |
| Assay Pack File Details (TI-STN-08-P / LI-STN-08-P) | 1 | 1 | [TI](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3851-73470) · [LI](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3851-74140) | [TI](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3851-73471) · [LI](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3851-74141) | 그림 (2026-12-11) · 케이스 [TI](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3851-73691) · [LI](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3851-74328) · 복제본 TI-STN-08-P-복제본 5991:24331 · LI-STN-08-P-복제본 5991:25366 |

### 컴포넌트 없이 그린 요소
| 요소 이름 (종류) | 하는 일 | 쓴 곳 (CID · 디스크립션 번호) | 어디서 (후보 ID 또는 작업 기록 · CID / 신규로 만듦 / 기존 화면에서 따옴) | 원본 요약 (기존 화면에서 따옴만: 크기 · 모서리 · 줄 × 칸 · 도형 · 글자 · 인스턴스) | Figma 링크 |
| --- | --- | --- | --- | --- | --- |
| 없음 (이번 작업은 기존 Card/List 인스턴스의 글자만 고침) | | | | | |

### 근거로 풀린 것
| 질문 | 푼 근거 |
| --- | --- |
| 뒤 단계용 3: 칸 이름이 Name이 되면 값 예시를 UI 표기로 바꿀지 | `glossary/modules.csv` · `module-units.csv` UI 표기, `glossary/glossary.md` 위치 표기 규칙 → C1 (4단계에서 맞음 / 되돌림) |

### 찾은 것
- 직전 버전 빨간 표시 되돌림(케이스 1 4-2 · 4-3): 화면 MD TI-STN-08-P #2-1 · #3 · #3-1 · #4 · Alert 표 Confirm_029, Figma 패널 TI 화면 정보(화면 이름 · 경로) · #3 「미노출」, LI 화면 정보(화면 이름 · 경로)를 검정으로 (TI 화면 MD의 #2-1 · #3-1 · #4 빨간 글은 Figma 패널에서는 이미 검정이었음)
- 기획 프레임의 Storage Location Info(PCR 구성품)는 패널 스크롤 영역 아래쪽이라 기획 프레임 화면에는 보이지 않음(글자만 고침). Case 4-1에서 보임
- 사용자 확인 라벨 자리: TI #3은 오른쪽 · 왼쪽이 글자(File details · Import)를 가려 번호 표시 위에, LI #3은 왼쪽에 둠. 케이스 조각에는 번호 표시가 없어 노란 띠 조건 글 오른쪽 5px
- 작업방: T 섹션이 복제본으로 길어져 L 줄(시스템 구분 · 기획 진행 표시 · LI 섹션)을 1866px 아래로 옮기고 메뉴 보드 · 차수 보드 높이를 L 줄 끝까지 늘림. 기획 진행 표시 날짜 `SB-Update : 2026.12.11 (작업 중)`

## 질문 대기

| 번호 (Q) | 질문 | 관련된 곳 (CID · 디스크립션 번호) | 논의 대상 | T · L 같음 | 풀린 날 · 어떻게 |
| --- | --- | --- | --- | --- | --- |

## 변경 확인

| 번호 (C) | 기존 화면 | 바꿔 그린 것 | 화면 표기 글자 (기존 → 새) | 관련된 곳 (CID · 디스크립션 번호) | 근거 | T · L 같음 | 업데이트 메모 (O / -) | 확인한 날 · 답 (맞음 / 되돌림) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| C1 | Storage Location Info 값을 코드명으로 노출: Module PlateSealing · Unit ColdStorage (기획 프레임 · Case 4-1), Module ConsumableStorage · Unit Trolley (Case 2-1 · 3-1) | 값을 UI 표기로: Plate Sealing · Cold Storage, Consumable Storage · Trolley | - (값 예시, 언어셋 아님) | TI-STN-08-P · LI-STN-08-P #3 Storage Location Info (기획 프레임 · Case 2-1 ~ 4-1) | `glossary/modules.csv` · `module-units.csv` UI 표기, `glossary/glossary.md` 위치 표기 규칙 (칸 이름이 Module Name · Unit Name이 됨) | 같음 | O | 맞음 (2026-12-11) |
| C2 | Storage Location Info 칸 이름 Module Code · Unit Code (기획 프레임) | 칸 이름 Module Name · Unit Name (반영 대기 TI-STN-08-P-R03 · LI-STN-08-P-R02 값 그대로, 요건 1) | Module Code → Module Name · Unit Code → Unit Name | TI-STN-08-P · LI-STN-08-P #3 Storage Location Info · LID-STN-421 · LID-STN-422 | 반영 대기 TI-STN-08-P-R03 · LI-STN-08-P-R02, 언어셋 J204 | 같음 | O | 맞음 (기계 검사, 2026-12-11) |
| C3 | 패널 타이틀 File details, File Info 항목명 File name · File type (기획 프레임 · Case 1-1 ~ 4-1, 케이스 이름 「File type : …」 포함), 배경 목록 기간 Placeholder Select Date Range (기획 프레임) | 공통 글자 규칙대로 File Details · File Name · File Type · Select date range (디스크립션 3 노출 항목 글자도 함께) | File details → File Details · File name → File Name · File type → File Type · Select Date Range → Select date range | TI-STN-08-P · LI-STN-08-P #3 (기획 프레임 · Case 1-1 ~ 4-1) · 배경 목록 · LID-STN-384 · 361 · 363 · 370 | 요청자 확인 8의 답 (UX가이드 4장 공통 글자 규칙) | 같음 | O | 맞음 (2026-12-11) |

## 검토 질의

## 언어셋

| 변경 상태 | CID · 출처 | Language ID | English (변경은 변경 전 → 변경 후) | 번역 대상 (O / - 이유) | 언어셋 DB 대조 |
| --- | --- | --- | --- | --- | --- |
| 변경 | TI-STN-08-P · LI-STN-08-P 화면 3 · 케이스 Case 2-1 ~ 4-1 | LID-STN-421 | Module Code → Module Name | O | 있음 (LID-STN-421 - 2026-12-10 J204로 English가 이미 Module Name, 5단계 할 일 없음) |
| 변경 | TI-STN-08-P · LI-STN-08-P 화면 3 · 케이스 Case 2-1 ~ 4-1 | LID-STN-422 | Unit Code → Unit Name | O | 있음 (LID-STN-422 - 2026-12-10 J204로 English가 이미 Unit Name, 5단계 할 일 없음) |
| 변경 | TI-STN-08-P · LI-STN-08-P 화면 3 · 케이스 Case 1-1 ~ 4-1 | LID-STN-384 | File details → File Details (표기 규칙) | O | 있음 (LID-STN-384 · 표기만 다름) |
| 변경 | TI-STN-08-P · LI-STN-08-P 화면 3 · 케이스 Case 1-1 | LID-STN-361 | File name → File Name (표기 규칙) | O | 있음 (LID-STN-361 · 표기만 다름. CID에 LI-STN-08-P 없음 - 5단계에서 함께 더함) |
| 변경 | TI-STN-08-P · LI-STN-08-P 화면 3 · 케이스 Case 1-1 | LID-STN-363 | File type → File Type (표기 규칙) | O | 있음 (LID-STN-363 · 표기만 다름. CID에 LI-STN-08-P 없음 - 5단계에서 함께 더함) |
| 변경 | TI-STN-08-P · LI-STN-08-P 화면 배경 목록 (TI-STN-08 · LI-STN-08) | LID-STN-370 | Select Date Range → Select date range (표기 규칙) | O | 있음 (LID-STN-370 · 표기만 다름. CID에 TI · LI-STN-08-P 없음 - 5단계에서 함께 더함) |

- 표기 규칙 줄(384 · 361 · 363 · 370)은 그 ID를 같이 쓰는 목록 화면 TI-STN-08 · LI-STN-08이 옛 표기로 남으므로 5단계에서 반영 대기(점검 발견)를 남김 (요청자 확인 8).
- 새로 넣을 줄: 없음.
- UI팀에 넘길 것: 만들지 않음 (요건 1 UI 작업 대상 아님 - 요청자 확인 6).

## 요청자 확인

| # | 생긴 날 | 단계 · 절차 (질문 번호 또는 `예외`) | 물은 것 | 관련된 곳 (CID · 디스크립션 번호 · Language ID) | 답을 받을 때까지 둔 모습 (예외 질문만) | 답 (날짜) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 2026-12-11 | 1단계 · 절차 5 (질문 6) | 반영 대기 TI-STN-08-P-R03 · LI-STN-08-P-R02: Module Code도 Module Name으로 바꿀지 | TI-STN-08-P · LI-STN-08-P #3 · LID-STN-421 | | 둘 다 바꿈 (Module Code → Module Name, Unit Code → Unit Name) (2026-12-11) |
| 2 | 2026-12-11 | 1단계 · 절차 5 (질문 6) | 반영 대기 TI-STN-08-P-R02 · LI-STN-08-P-R01: File Info (LID-STN-438) 화면 글자 확인 | TI-STN-08-P · LI-STN-08-P #3 · LID-STN-438 | | 화면 글자가 맞음 - File Info 그대로 (2026-12-11) |
| 3 | 2026-12-11 | 1단계 · 절차 5 (질문 6) | 반영 대기 TI-STN-08-P-R02 · LI-STN-08-P-R01: Test Target Selectable (LID-STN-439) 화면 글자 확인 | TI-STN-08-P · LI-STN-08-P #3 Case 4-1 · LID-STN-439 | | 화면 글자가 맞음 - Test Target Selectable 그대로 (2026-12-11) |
| 4 | 2026-12-11 | 1단계 · 절차 5 (질문 7) | 위 요건 목록과 흐름대로 진행할지 (2단계로 넘어갈지 함께) | 요건 1 | | 이대로 진행 (2단계로) (2026-12-11) |
| 5 | 2026-12-11 | 4단계 · 절차 3 (언제) | 최종으로 UX 확정을 할지 | 요건 1 | | 확정 (2026-12-11) |
| 6 | 2026-12-11 | 4단계 · 절차 3 순서 3 | UI 작업 줄 (추천 대상: 화면 표기 글자 · 값이 바뀜) | 요건 1 · TI-STN-08-P · LI-STN-08-P #3 · LID-STN-421 · 422 | | 대상 아님 (2026-12-11) |
| 7 | 2026-12-11 | 4단계 · 절차 3 순서 3 | 이번 작업의 Ver | TI-STN-08-P · LI-STN-08-P | | 현재 버전 유지 - TI 0.4.0 · LI 0.1.0 그대로 (2026-12-11) |
| 8 | 2026-12-11 | 4단계 · 절차 4 순서 1 (Q8, 화면이 규칙과 다름) | 공통 글자 규칙과 다른 화면 글자 4개를 규칙대로 고칠지: 패널 타이틀 File details → File Details, File Info 항목명 File name → File Name · File type → File Type, 배경 목록 기간 Placeholder Select Date Range → Select date range | TI-STN-08-P · LI-STN-08-P #3 · 배경 목록 · LID-STN-384 · 361 · 363 · 370 | | 규칙대로 고침 (2026-12-11) → C3. 같은 글자를 쓰는 목록 화면 TI-STN-08 · LI-STN-08은 반영 대기 |

## 이 작업의 논의 대상

| 논의 대상 | 상태 (논의 중 / 결정) | 내용 한 줄 | 5단계 반영 |
| --- | --- | --- | --- |

## 이 작업이 남긴 것

- 다른 화면의 반영 대기 항목: TI-STN-08-R03 · LI-STN-08-R02 (공통 글자 규칙 표기, 대기)
- 고친 카탈로그 줄: 없음
