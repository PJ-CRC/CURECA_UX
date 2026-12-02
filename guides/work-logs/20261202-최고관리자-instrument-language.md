---
status: 끝남              # 진행 중 | 끝남 | 멈춤
requester: 최고관리자
menu: Instrument (INS)
cids: [LI-INS-01-P, LI-INS-01-T, TI-INS-01-T, LI-INS-02-T, TI-INS-02-T]
policies: []
cid_system:
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4138-20732 (작업방 `Instrument_tobe(완료)` 페이지)
test: false
basis_start: 2026-12-02 17:49 · history 38066258c
basis: 2026-12-02 18:18 · history fcfac953d
basis_versions:
  rules: CURECA 작업규칙 @2026-12-02 13:23
  policy: CURECA 정책서 @2026-12-02 10:53
  glossary: 기준데이터 @2026-11-30 19:08
  screens: 화면 정의서 @2026-12-02 18:08
  common_ux: Common UX (common-ux/comm-index.md) @2026-12-02 09:09
started: 2026-12-02
---
# 작업 기록: Instruments 화면 글자 가운데 AI 번역 언어셋 줄을 UI 확정 글자와 맞춤 (반영 대기 5항목)

## 단계

| 단계 | 끝낸 날 | 마침 점검 | 남긴 것 |
| --- | --- | --- | --- |
| 1. 시작 · 요건 정의 | 2026-12-02 | 요청자 확인 2026-12-02 | 겹치는 다른 작업: 없음 |
| 2. 근거 · 분석 | 2026-12-02 | 물을 것 없음 | |
| 3. 화면 설계 | 2026-12-02 | 기계 검사 통과 (2026-12-02) | |
| 4. 수정 · 확인 | 2026-12-02 | 통과 (2026-12-02) | UX 확정 (2026-12-02) · 내부 검토 반영 (요청자 확인 14 - 고객 UX 검토 없이 요청자가 확정) · UI 확정 (2026-12-02, 요청자 확인 18 - 고객 UI 검토에서 바뀐 것 없음) |
| 5. 완료 | 2026-12-02 | 통과 (2026-12-02) | 반영 |

이어서 작업할 곳: 5단계 · 끝남 (2026-12-02)

## 요청

- Workbench 요청 R021 (2026-12-02, 최고관리자): 화면설계서 작업대기 · Instruments · LI-INS-01-P 외 4화면의 반영 대기 5항목(LI-INS-01-P-R11 · LI-INS-01-T-R07 · LI-INS-02-T-R10 · TI-INS-01-T-R08 · TI-INS-02-T-R11)을 반영하는 화면설계 작업. 1단계에서 이 항목들을 「이번에 반영」으로 고름.
- 출처: 반영 대기 항목 근거 = 점검 발견 R004 평가 (언어셋 DB 맞춤 점검, 2026-12-02), 생긴 작업 20261130-최고관리자-instrument · 20261127-최고관리자-inventory
- 공유 파일 없음

## 요건 목록

### 요건 1. 화면 글자 가운데 AI 번역 언어셋 줄(Door (Left) · Door (Right) · Sample Preparation (Prep) System · View All · Waste Bin (Upper) · Waste Bin (Lower) · Lock Status · Current Temp)을 UI 확정 글자와 맞춤
- 요청 상태: 최초
- 경로 분기 기준 (근거) · 읽는 강도: 1 글자 · 표기만 (UI 확정 글자와 같으면 그대로, 다르면 화면 글자와 언어셋 줄 English만 바뀜. 정책과 상관없음) · 가볍게
- 지나가는 단계: 1 → 2 → 3 → 4 → 5
- UI 작업: ~~대상 아님 (UI 확정 글자에 UX 화면을 맞춤)~~ 대상 바뀜 (2026-12-02, 최고관리자, 요청자 확인 15 - All Tab #5 화면 표기 글자 `Current Temp` → `Current Temp.`가 바뀜)

| 대상 화면 | 케이스 | 작업 대상 | 근거 |
| --- | --- | --- | --- |
| Door Control Popup (LI-INS-01-P) | 1 | O | |
| Overview Tab (LI-INS-01-T) | 1 | O | |
| Overview Tab (TI-INS-01-T) | 1 | O | |
| All Tab (LI-INS-02-T) | 1 | O | |
| All Tab (TI-INS-02-T) | 1 | O | |

- 1단계 답 (2026-12-02, 요청자 확인 1 · 2 · 6 ~ 11): Door (Left) · Door (Right) 화면 글자 그대로, 언어셋은 공통 용어 줄로 더함(5단계) / Sample Preparation (Prep) System · View All · Waste Bin (Upper) · Waste Bin (Lower) · Lock Status 현재 유지 (UI와 같음) / All Tab (LI-INS-02-T · TI-INS-02-T) #5 `Current Temp` → `Current Temp.` (화면 글자 바뀜, LID-INS-064 English는 5단계)

### 요건 2. Alert_048 문구(Please close the door. · The door is open. · Close the door, then press Lock again.)를 UI 확정 글자와 맞춤
- 요청 상태: 최초
- 경로 분기 기준 (근거) · 읽는 강도: 4 장비 · Alert · 권한 · 상태값에 닿음 (글자만 바뀌지만 Alert_048 문구라 `alert/alert-catalog.csv`와 이어짐, 애매하면 무거운 쪽) · 정책 전부 + 장비 · Alert · 권한
- 지나가는 단계: ~~1 → 2 → 3 → 4 → 5~~ 1 → 5 (2 ~ 4 해당 없음) 바뀜 (2026-12-02, 최고관리자, 요청자 확인 3 ~ 5 현재 유지 - UI와 같아 화면 · Alert 카탈로그 글자가 바뀌지 않음. 5단계에서 반영 완료 (UI와 같음))
- UI 작업: 대상 아님 (UI 확정 글자에 UX 화면을 맞춤)

| 대상 화면 | 케이스 | 작업 대상 | 근거 |
| --- | --- | --- | --- |
| Door Control Popup (LI-INS-01-P) | 1 | O | |

작업이 지나가는 단계: 1 → 2 → 3 → 4 → 5

### 찾았지만 대상 아님

| 찾은 화면 (CID) | 찾은 법 (말 · 번호 · CID) | 대상이 아닌 이유 |
| --- | --- | --- |
| All Tab (LI-INS-02-T) | 호출 관계 Alert_048 (#3-1) | 디스크립션 3-1 · Alert 표에 코드 Alert_048만 적혀 있고 Alert 문구는 그리지 않음 (요건 2의 글자가 화면에 없음). 요건 1로는 대상 |

### 영향 화면
<!-- 처리: 완료 때 만듦. UI 확정 글자가 지금 글자와 다를 때만 맞춰 고칠 화면 -->

| 화면 (CID) | 작성자 | 영향 (화면 변경 / 디스크립션 변경 / 확인 필요) | 무엇 때문 (요건 번호 · 정책) | 찾은 곳 (1단계 글자 · Common UX 번호 · 호출 관계 / 2단계 정책) | 처리 (반영 대기 항목 ID) |
| --- | --- | --- | --- | --- | --- |
| Waste Bin/Bottle (TI-IVT-05-T) | | ~~확인 필요 (Waste Bin (Upper) · (Lower) UI 글자가 다를 때만 화면 변경)~~ 없음 바뀜 (2026-12-02, 최고관리자, 요청자 확인 8 · 9 현재 유지) | 요건 1 (LID-IVT-147 · 148) | 1단계 글자 · 화면 예시 글자 3 · 화면 표기 글자 3-2 | 해당 없음 (UI 글자와 같아 바뀌지 않음, 반영 대기 항목 만들지 않음) |
| Waste Bin/Bottle (LI-IVT-05-T) | | ~~확인 필요 (같음)~~ 없음 바뀜 (2026-12-02, 최고관리자, 요청자 확인 8 · 9 현재 유지) | 요건 1 (LID-IVT-147 · 148) | 1단계 글자 · 디스크립션 3-2 · 화면 예시 글자 3 | 해당 없음 (UI 글자와 같아 바뀌지 않음, 반영 대기 항목 만들지 않음) |
| Check waste bin/bottle (LI-RUN-04) | | ~~확인 필요 (디스크립션 Unit 이름 목록, UI 글자가 다를 때만)~~ 없음 바뀜 (2026-12-02, 최고관리자, 요청자 확인 8 · 9 현재 유지) | 요건 1 (Waste Bin (Upper) · (Lower)) | 1단계 글자 · 디스크립션 (단디메카 Unit 목록) | 해당 없음 (UI 글자와 같아 바뀌지 않음, 반영 대기 항목 만들지 않음) |

## 읽은 화면

| 화면 (CID) | 읽은 것 (화면 MD / 기획 프레임 / 케이스 프레임 / 호출 화면) | Figma 링크 |
| --- | --- | --- |
| Door Control Popup (LI-INS-01-P) | 화면 MD (tobe), 기획 프레임 · 케이스 프레임 `LI-INS-01-P/Case` 글자 (Door (Left) · Door (Right) · Please close the door. 있음. The door is open. · Close the door, then press Lock again.은 같은 글자로 된 텍스트 없음 - Alert_048 부제 한 줄로 들어 있는지 3단계에서 봄) | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4228-14 |
| Overview Tab (LI-INS-01-T) | 화면 MD (tobe), 기획 프레임 글자 | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4228-13 |
| Overview Tab (TI-INS-01-T) | 화면 MD (tobe), 기획 프레임 글자 | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4228-6 |
| All Tab (LI-INS-02-T) | 화면 MD (tobe), 기획 프레임 · 케이스 프레임 `LI-INS-02-T/Case` 글자 | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4228-15 |
| All Tab (TI-INS-02-T) | 화면 MD (tobe), 기획 프레임 · 케이스 프레임 `TI-INS-02-T/Case` 글자 | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4228-7 |
| Alert_048 (호출 화면) | `alert/alert-catalog.csv` 줄 (제목 Please close the door. / 부제 The door is open. Close the door, then press Lock again. / 사용 화면 LI-INS-01-P, LI-INS-02-T) | |

## 뒤 단계용 확인 항목(claude)

| # | 무엇 (절차 4번 순서 3 "뒤 단계로 넘김"의 1 ~ 5) | 관련된 곳 (CID · 디스크립션 번호) | 넘기는 곳 (2단계 / 3단계) | 이어진 번호 (Q · C · 논의 대상 ID / 근거로 풀림) |
| --- | --- | --- | --- | --- |
| 1 | 4. 요청과 기존 화면이 맞지 않는 곳: 언어셋 DB는 LID-INS-065 · 066 · 067을 따로 둔 줄인데 Alert 카탈로그는 Alert_048 부제를 `The door is open. Close the door, then press Lock again.` 한 문장으로 둠. UI 글자가 다르면 카탈로그 · Alert 페이지와 함께 맞출지 | LI-INS-01-P Case 7-1, Alert_048 | 2단계 | 근거로 풀림 (요청자 확인 3 ~ 5 현재 유지 - Alert_048 글자를 바꾸지 않아 카탈로그 · Alert 페이지를 맞출 일 없음) |
| 2 | 5. 대상 화면에서 찾은 고칠 점: UI 글자가 지금 글자와 다르면 디스크립션 안 같은 말(Lock Status: LI-INS-01-P #2-4 · #2-5, LI-INS-02-T · TI-INS-02-T #3 · #3-1 / Current Temp: LI-INS-02-T · TI-INS-02-T #5 / Prep System: #2)도 함께 맞춤 | LI-INS-01-P · LI-INS-02-T · TI-INS-02-T · LI-INS-01-T · TI-INS-01-T | 3단계 | 3단계로 (바뀌는 글자는 Current Temp 하나 - LI-INS-02-T · TI-INS-02-T 디스크립션 5 설명 글, C1) |

## 대상 화면의 반영 대기 항목

| 묶음 (근거) | 화면 (CID) | 항목 ID | 변경 전 | 변경 후 | 반영 / 이번엔 안 함 / 제외 (바꾸지 않음) |
| --- | --- | --- | --- | --- | --- |
| 1 언어셋 줄 확인 (점검 발견 R004 평가, 2026-12-02) | Door Control Popup (LI-INS-01-P) | LI-INS-01-P-R11 | `Door (Left)` (LID-INS-061) · `Door (Right)` (LID-INS-062) · `Please close the door.` (LID-INS-065) · `The door is open.` (LID-INS-066) · `Close the door, then press Lock again.` (LID-INS-067) | Door (Left) · Door (Right): 화면 글자 그대로, 언어셋은 공통 용어 줄(Door (Upper) · (Lower) · (Rear) LID-COM-TRM-016 ~ 018 옆)로 더하고 LID-INS-061 · 062는 ref로 (요청자 확인 1 · 2) / 나머지 셋: 현재 유지 (UI와 같음, 요청자 확인 3 ~ 5) | 반영 (2026-12-02) |
| 1 언어셋 줄 확인 (같음) | Overview Tab (LI-INS-01-T) | LI-INS-01-T-R07 | `Sample Preparation (Prep) System` (LID-INS-001) · `View All` (LID-INS-060) | 둘 다 현재 유지 (UI와 같음, 요청자 확인 6 · 7) - 5단계에서 반영 완료 (UI와 같음) | 반영 (2026-12-02) |
| 1 언어셋 줄 확인 (같음) | Overview Tab (TI-INS-01-T) | TI-INS-01-T-R08 | `Sample Preparation (Prep) System` (LID-INS-001) · `View All` (LID-INS-060) | 둘 다 현재 유지 (UI와 같음, 요청자 확인 6 · 7) - 5단계에서 반영 완료 (UI와 같음) | 반영 (2026-12-02) |
| 1 언어셋 줄 확인 (같음) | All Tab (LI-INS-02-T) | LI-INS-02-T-R10 | `Waste Bin (Upper)` (LID-IVT-147) · `Waste Bin (Lower)` (LID-IVT-148) · `Lock Status` (LID-INS-063) · `Current Temp` (LID-INS-064) | Waste Bin (Upper) · Waste Bin (Lower) · Lock Status: 현재 유지 (UI와 같음, 요청자 확인 8 ~ 10) / #5 Storage 표 머리 `Current Temp` → `Current Temp.` (화면 글자 · LID-INS-064 English, 요청자 확인 11) | 반영 (2026-12-02) |
| 1 언어셋 줄 확인 (같음) | All Tab (TI-INS-02-T) | TI-INS-02-T-R11 | `Waste Bin (Upper)` (LID-IVT-147) · `Waste Bin (Lower)` (LID-IVT-148) · `Lock Status` (LID-INS-063) · `Current Temp` (LID-INS-064) | Waste Bin (Upper) · Waste Bin (Lower) · Lock Status: 현재 유지 (UI와 같음, 요청자 확인 8 ~ 10) / #5 Storage 표 머리 `Current Temp` → `Current Temp.` (화면 글자 · LID-INS-064 English, 요청자 확인 11) | 반영 (2026-12-02) |
| 2 논의 결정 DS-0032 (POL-EVT-001 규칙 6) | Overview Tab (LI-INS-01-T) | LI-INS-01-T-R06 | 4-1 Event Tooltip "표시 기준 : Open 상태 Event 중 최신 1건 노출" | 디스크립션에 넣음: 표시 기준 : Open 상태 Event 중 Error Level의 최신 1건을 우선 노출(Error가 없으면 Warning의 최신 1건), 아이콘도 그 Event의 Level로 표현 | 이번엔 안 함 (2026-12-02, 요청자 확인 12) |
| 2 논의 결정 DS-0032 (같음) | Overview Tab (TI-INS-01-T) | TI-INS-01-T-R07 | (같음) | (같음) | 이번엔 안 함 (2026-12-02, 요청자 확인 12) |

## 근거

- 2단계를 지나가는 요건: 요건 1 (가볍게, 경로 분기 기준 1). 요건 2는 지나가는 단계가 1 → 5로 바뀌어 읽지 않음.
- 화면 `basis` 2026-11-30 16:28 (history 8efc5dad3) 뒤로 바뀐 정책 · 기준데이터: POL-EQP-001 · 008 · `equipment-states.md` 자동 잠금 문장 (DS-0017, 20261130 작업이 반영) · glossary.md 등 - 화면 글자(Unit 이름 · 표 머리)에 걸린 것 없음

**읽은 자료 목록**

| 요건 | 종류 | 자료 (ID · 파일) | 연결 근거 (왜 이 요건과 관련 있나) | 설계에 씀 (O / -) | 쓰는 화면 · 요소 | 설계에 쓸 규칙 (번호 · 문장, `-`면 쓰지 않는 이유) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 언어셋 | `language-set/db/instruments.md` LID-INS-064 · `language-set/db/` 법인 검토 완료 줄 LID-STN-064 · 054 · 036 | 바뀌는 글자 Current Temp의 언어셋 줄과 같은 말 표기 | O | All Tab (LI-INS-02-T · TI-INS-02-T) #5 Storage 표 머리 | LID-STN-064 `Temp.(˚C)` · LID-STN-054 `Keep Temp.(˚C)` · LID-STN-036 `Heating Temp. (ºC)` → Temp는 마침표로 줄임. 요청자 확인 11로 `Current Temp.` |
| 1 | 기준데이터 | `glossary/module-units.csv` SampleStorage LeftDoor · RightDoor, SamplePretreatment UpperWasteBin · LowerWasteBin | Door (Left) · (Right) · Waste Bin (Upper) · (Lower) UI 표기 | O | LI-INS-01-P #2-2 · Case 5-1, LI-INS-02-T · TI-INS-02-T Case 1-2 | UI 표기 `Door (Left)` · `Door (Right)` · `Waste Bin (Upper)` · `Waste Bin (Lower)` - 화면 글자와 같음, 바꾸지 않음 |
| 1 | 용어집 | `glossary/terms.csv` · `glossary/glossary.md` | 바뀌는 말이 표준어인지 | - | | (Temp · Lock Status · View All을 정한 줄 없음 - 표준어 대상 아님) |
| 1 | 논의 대상 | DS-0018 (종료) | Door (Left) · (Right)가 나옴 | - | | (Door 구성 · 열림 상태 표시 규칙이라 글자 표기와 상관없음) |
| 1 | 정책 | POL-EQP-008 · POL-EQP-001 · `policy/equipment-states.md` (basis 뒤 바뀜) | LI-INS-01-P Door 동작 | - | | (자동 잠금 동작 문장이 바뀐 것이라 화면 글자 표기와 상관없음) |

**관련 자료 없는 영역 · 요소**

| 화면 · 영역 · 요소 | 없는 것 (정책 / 기준데이터) | Common UX Type (COMM 번호 / 없음) | 2단계 처리 (C 번호 · Q 번호 / 3단계 요소 결정으로) |
| --- | --- | --- | --- |
| 없음 - 바뀌는 요소(#5 Storage 표 머리)는 언어셋 DB로, 바꾸지 않는 글자는 요청자 확인 1 ~ 10으로 정함 | | | |

**대조**

| 요건 · 화면 · 요소 | 결과 | 근거 | 다음 |
| --- | --- | --- | --- |
| 요건 1 · All Tab (LI-INS-02-T · TI-INS-02-T) #5 Storage 표 머리 `Current Temp` | 기존 화면이 정책과 다름 | 언어셋 DB 법인 검토 완료 줄의 `Temp.` 표기, 요청자 확인 11 | 변경 확인 C1 → 3단계에서 `Current Temp.`로 그림 |
| 요건 1 · Door Control Popup (LI-INS-01-P) Door (Left) · Door (Right) | 정책에 있음 | `glossary/module-units.csv` UI 표기와 같음 | 화면 그대로. 언어셋 공통 용어 줄 추가는 5단계 (요청자 확인 1 · 2) |
| 요건 1 · 나머지 글자 (Sample Preparation (Prep) System · View All · Waste Bin (Upper) · (Lower) · Lock Status) | 정책에 있음 (바꾸지 않음) | 요청자 확인 6 ~ 10 현재 유지 (UI와 같음), Waste Bin은 module-units.csv UI 표기와 같음 | 화면 그대로, 5단계에서 반영 완료 (UI와 같음) |

**정책 수정 범위**

| # | 바꿈 / 더함 | 정책 ID · 규칙 (또는 기준 자료) | 변경 전 | 변경 후 (안) | 논의 대상 |
| --- | --- | --- | --- | --- | --- |
| 없음 - 글자 표기만 바뀌고 정책 규칙은 바뀌지 않음 (언어셋은 기준 자료라 5단계에서 고침) | | | | | |

**용어 목록**

| 원래 표현 | 표준어 | 어디서 | 새 용어면 처리 | 찾은 때 (2단계 / 3단계) |
| --- | --- | --- | --- | --- |
| Current Temp | Current Temp. | LI-INS-02-T · TI-INS-02-T #5 Storage 표 머리 · 디스크립션 5 설명 글 `Current Temp :` | 새 용어 아님 (언어셋 표기, 요청자 확인 11) | 2단계 |

## 설계

### 화면별 작업
| T · L 한 쌍 | 따른 케이스 | 요건 번호 | 섹션 | 기획 프레임 | 상태 · 케이스 프레임 |
| --- | --- | --- | --- | --- | --- |
| All Tab (TI-INS-02-T / LI-INS-02-T) | 1 | 1 | T https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4228-7 · L https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4228-15 | T https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4231-5715 · L https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4235-16516 (복제본 T 4831-5371 · L 4831-4993) | 케이스 프레임 고치지 않음 (Case 1-2 Waste Bin 글자 현재 유지) |
| Overview Tab (TI-INS-01-T / LI-INS-01-T) | 1 | 1 | T https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4228-6 · L https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4228-13 | 고치지 않음 - 바뀌는 글자 없음 (요청자 확인 6 · 7 현재 유지) | - |
| Door Control Popup (- / LI-INS-01-P) | 1 | 1 · 2 | L https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4228-14 | 고치지 않음 - 바뀌는 글자 없음 (요청자 확인 1 ~ 5, Door (Left) · (Right)는 언어셋만 5단계) | - |

### 컴포넌트 없이 그린 요소
| 요소 이름 (종류) | 하는 일 | 쓴 곳 (CID · 디스크립션 번호) | 어디서 (후보 ID / 신규로 만듦 / 기존 화면에서 따옴) | 원본 요약 (기존 화면에서 따옴만: 크기 · 모서리 · 줄 × 칸 · 도형 · 글자 · 인스턴스) | Figma 링크 |
| --- | --- | --- | --- | --- | --- |
| 없음 (글자만 고침) | | | | | |

### 근거로 풀린 것
| 질문 | 푼 근거 |
| --- | --- |
| 없음 | |

### 찾은 것
- 규칙에 없어 판단한 곳: 복제본 자리 - 원본 아래 200px는 케이스 프레임과 겹쳐, 케이스 프레임 아래 200px에 두고 섹션 높이를 늘림 (T 섹션 아래 끝 6253, L-IOS 시스템 구분 표시 y 9060과 겹치지 않음). 4단계 끝에 지울 때 섹션 높이를 되돌림
- 화면 MD에 남아 있던 직전 빨간 표시(LI 17 · TI 12곳)를 검정으로 되돌림. Figma 패널에는 빨간 글이 없었음(화면 Error 글자만 빨강)
- 기획 진행 표시(T · L)를 `작업 중` 2026.12.02로, 패널 화면 정보 Date 2026.12.02 · 작성자 최고관리자 (Ver은 UX 확정 때)
- 4단계 UX 확정 (2026-12-02): 업데이트 메모 T 4834:6428 · L 4834:6430 (`v2.1.18 update` / `(5) Storage 표 머리 Current Temp → Current Temp.로 변경`). 규칙에 없어 판단한 곳: Ver이 그대로(2.1.18)라 같은 제목의 메모(asis에서 옮긴 v2.1.18 메모)가 이미 있음 - 옮겨 온 메모는 고쳐 쓰지 않는 규칙이라 새 메모를 따로 만들고, 같은 버전이라 같은 색(`ver` v0.6, 분홍)으로 `재설계 후 변경 내역` 메모 아래에 둠. 기획 진행 표시(T 4228:4 · L 4228:11) `검토 완료` 2026.12.02
- 4단계 절차 6 (2026-12-02): 복제본 T 4831:5371 · L 4831:4993 지움, 섹션 높이를 내용 + 100으로 되돌림 (T 4228:7 2937 · L 4228:15 3095). 5단계: 반영 대기 5항목 반영 완료 · closed.md로 옮김, 언어셋 LID-INS-064 English `Current Temp.` · 공통 LID-COM-TRM-229 Door (Left) · 230 Door (Right) 더하고 LID-INS-061 · 062 참조 시트로 이음, 화면 변경 이력 한 줄. IA · User Type · 정책 · Alert / Confirm 페이지 해당 없음 (새 CID · 권한 · 정책 · Alert 글자 바뀌지 않음)

## 질문 대기

| 번호 (Q) | 질문 | 관련된 곳 (CID · 디스크립션 번호) | 논의 대상 | T · L 같음 | 풀린 날 · 어떻게 |
| --- | --- | --- | --- | --- | --- |

## 변경 확인

| 번호 (C) | 기존 화면 | 바꿔 그린 것 | 화면 표기 글자 (기존 → 새) | 관련된 곳 (CID · 디스크립션 번호) | 근거 | T · L 같음 | 업데이트 메모 (O / -) | 확인한 날 · 답 (맞음 / 되돌림) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| C1 | #5 Storage 표 머리 `Current Temp` | `Current Temp.` | Current Temp → Current Temp. | LI-INS-02-T · TI-INS-02-T #5 | 요청자 확인 11 (2026-12-02), 언어셋 DB 법인 검토 완료 줄 `Temp.` 표기 (LID-STN-064 · 054 · 036), 반영 대기 LI-INS-02-T-R10 · TI-INS-02-T-R11 | 같음 | O | 맞음 (기계 검사, 2026-12-02) |

## 검토 질의

## 언어셋

| 변경 상태 | CID · 출처 | Language ID | English (변경은 변경 전 → 변경 후) | 번역 대상 (O / - 이유) | 언어셋 DB 대조 |
| --- | --- | --- | --- | --- | --- |
| 변경 | TI-INS-02-T · LI-INS-02-T 화면 5 | LID-INS-064 | Current Temp → Current Temp. | O | 없음 (LID-INS-064는 이 두 화면만 씀 - 5단계에서 그 줄 English를 고침) |

- 대조 (2026-12-02): 두 화면 MD "화면 표기 글자" 표의 나머지 줄은 Language ID · English · CID(메뉴 파일 `ref` 줄 포함)가 언어셋 DB와 같아 바뀌지 않음, `DB 맞춤` 없음. 공통 글자 규칙과 다른 글자 없음.
- `Current Temp.`의 마침표는 줄임 표기(Temp.)라 `(표기 규칙)` 줄이 아님(문장 끝 마침표 아님, 요청자 확인 11).

**새로 넣을 줄**

| English | Type | German | Portuguese | Spanish | Italian | French | 검증 상태 | 가장 긴 언어 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Current Temp. | txt | Aktuelle Temp. | Temp. Atual | Temp. Actual | Temp. Attuale | Temp. actuelle | AI 번역 | DE (FR과 같은 14자) |

- 번역은 LID-INS-064의 지금 번역 그대로(이미 `Temp.` 표기). 5단계에서 LID-INS-064 줄의 English만 바뀜.

## 요청자 확인

| # | 생긴 날 | 단계 · 절차 (질문 번호 또는 `예외`) | 물은 것 | 관련된 곳 (CID · 디스크립션 번호 · Language ID) | 답을 받을 때까지 둔 모습 (예외 질문만) | 답 (날짜) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 2026-12-02 | 1단계 · 절차 5 (질문 6) | Door (Left)의 UI 확정 글자 | LI-INS-01-P #2-2 · Case 5-1 · LID-INS-061 | | 공통 용어로 추가 (2026-12-02) - 5단계에서 공통 용어 줄(Door (Upper) · (Lower) · (Rear) LID-COM-TRM-016 ~ 018 옆)에 더하고 LID-INS-061는 ref로, 화면 글자 그대로 |
| 2 | 2026-12-02 | 1단계 · 절차 5 (질문 6) | Door (Right)의 UI 확정 글자 | LI-INS-01-P #2-2 · Case 5-1 · LID-INS-062 | | 공통 용어로 추가 (2026-12-02) - 5단계에서 공통 용어 줄(Door (Upper) · (Lower) · (Rear) LID-COM-TRM-016 ~ 018 옆)에 더하고 LID-INS-062는 ref로, 화면 글자 그대로 |
| 3 | 2026-12-02 | 1단계 · 절차 5 (질문 6) | Please close the door.의 UI 확정 글자 (Alert_048 제목) | LI-INS-01-P Case 7-1 · LID-INS-065 | | 현재 유지 (2026-12-02, 앞 답 「UI 글자 적음」은 글자 없이 와 다시 물음) |
| 4 | 2026-12-02 | 1단계 · 절차 5 (질문 6) | The door is open.의 UI 확정 글자 (Alert_048 부제 앞) | LI-INS-01-P Case 7-1 · LID-INS-066 | | 현재 유지 (2026-12-02) |
| 5 | 2026-12-02 | 1단계 · 절차 5 (질문 6) | Close the door, then press Lock again.의 UI 확정 글자 (Alert_048 부제 뒤) | LI-INS-01-P Case 7-1 · LID-INS-067 | | 현재 유지 (2026-12-02) |
| 6 | 2026-12-02 | 1단계 · 절차 5 (질문 6) | Sample Preparation (Prep) System의 UI 확정 글자 | LI-INS-01-T · TI-INS-01-T #2 · LID-INS-001 | | 현재 유지 (2026-12-02) |
| 7 | 2026-12-02 | 1단계 · 절차 5 (질문 6) | View All의 UI 확정 글자 | LI-INS-01-T · TI-INS-01-T #3-4 · LID-INS-060 | | 현재 유지 (2026-12-02) |
| 8 | 2026-12-02 | 1단계 · 절차 5 (질문 6) | Waste Bin (Upper)의 UI 확정 글자 | LI-INS-02-T · TI-INS-02-T Case 1-2 · LID-IVT-147 | | 현재 유지 (2026-12-02) |
| 9 | 2026-12-02 | 1단계 · 절차 5 (질문 6) | Waste Bin (Lower)의 UI 확정 글자 | LI-INS-02-T · TI-INS-02-T Case 1-2 · LID-IVT-148 | | 현재 유지 (2026-12-02) |
| 10 | 2026-12-02 | 1단계 · 절차 5 (질문 6) | Lock Status의 UI 확정 글자 | LI-INS-02-T · TI-INS-02-T #3 · LID-INS-063 | | 현재 유지 (2026-12-02) |
| 11 | 2026-12-02 | 1단계 · 절차 5 (질문 6) | Current Temp의 UI 확정 글자 | LI-INS-02-T · TI-INS-02-T #5 · LID-INS-064 | | 수정안 `Current Temp.` (2026-12-02, 언어셋 DB 법인 검토 완료 줄 `Temp.` 표기 LID-STN-064 등) |
| 12 | 2026-12-02 | 1단계 · 절차 5 (질문 6) | 묶음 2 (DS-0032 Event Tooltip 표시 기준, LI-INS-01-T-R06 · TI-INS-01-T-R07) 반영 / 이번엔 안 함 | LI-INS-01-T · TI-INS-01-T #4-1 | | 이번엔 안 함 (2026-12-02) |
| 13 | 2026-12-02 | 1단계 · 절차 5 (질문 7) | 요건 목록과 흐름대로 진행하고 2단계로 넘어갈지 | | | 이대로 진행 (2026-12-02) |
| 14 | 2026-12-02 | 4단계 · 절차 3 (Q1) | 최종으로 UX 확정을 할지 (사용자 확인 목록 미해결 없음, 3단계 기계 검사 뒤 고친 화면 없어 기계 검사 다시 묻지 않음) | | | UX 확정 (2026-12-02) |
| 15 | 2026-12-02 | 4단계 · 절차 3 (Q2) | UI 작업 줄: 요건 1 대상 (All Tab #5 Current Temp → Current Temp.) · 요건 2 대상 아님 | 요건 1 · 2 | | 요건 1 대상 · 요건 2 대상 아님 (2026-12-02) |
| 16 | 2026-12-02 | 4단계 · 절차 3 (Q3) | 이번 작업의 Ver (TI-INS-02-T · LI-INS-02-T, 지금 2.1.18) | TI-INS-02-T · LI-INS-02-T | | 버전 변경 없음 - 2.1.18 그대로 (2026-12-02) |
| 17 | 2026-12-02 | 4단계 · 절차 4 (UI팀에 넘길 것을 보여 줌) | UI팀에 넘길 것 (요청자가 복사해 UI팀에 넘김) | TI-INS-02-T · LI-INS-02-T #5 · LID-INS-064 | | 보여 줌 (2026-12-02, Workbench R021 note) |
| 18 | 2026-12-02 | 4단계 · 절차 5 | UI 확정 여부와 고객 UI 검토에서 바뀐 것 | | | UI 확정됨 - 바뀐 것 없음 (2026-12-02) |

## 이 작업의 논의 대상

| 논의 대상 | 상태 (논의 중 / 결정) | 내용 한 줄 | 5단계 반영 |
| --- | --- | --- | --- |

## 이 작업이 남긴 것

- 다른 화면의 반영 대기 항목: 없음 (영향 화면 3개 모두 바뀌지 않음)
- 고친 카탈로그 줄: 없음 (Alert_048 글자 그대로)
