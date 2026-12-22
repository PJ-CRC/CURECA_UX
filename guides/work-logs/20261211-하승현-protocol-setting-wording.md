---
status: 끝남            # 진행 중 | 끝남 | 멈춤
requester: 하승현
menu: Setting · Protocol Setting (STN-03)
cids: [TI-STN-03-01, TI-STN-03-02, TI-STN-03-01-01, TI-STN-03-02-01, TI-STN-03-01-02, TI-STN-03-01-02-01-V, TI-STN-03-01-02-01-M, TI-STN-03-02-02-V, TI-STN-03-02-02-M, LI-STN-03-01, LI-STN-03-02, LI-STN-03-01-02, LI-STN-03-01-02-01, LI-STN-03-02-02]
policies: [POL-TST-007]
cid_system:
figma: 작업방 UX AI 작업방 (etCQFF3CTf1EA6C79d4BBf) · 페이지 Protocol Setting_tobe(완료)
test: false
basis_start: 2026-12-11 16:06 · history 29e27e25ed
basis:
basis_versions:
  rules:
  policy:
  glossary:
  screens:
  common_ux:
started: 2026-12-11
---
# 작업 기록: Protocol Setting Tobe 화면 문구 · 구성을 UI 화면에 맞춤 (Tobe · UI 문구 대조 확정분)

## 단계

| 단계 | 끝낸 날 | 마침 점검 | 남긴 것 |
| --- | --- | --- | --- |
| 1. 시작 · 요건 정의 | 2026-12-11 | 요청자 확인 (2026-12-11) | 겹치는 다른 작업: 없음 |
| 2. 근거 · 분석 | 2026-12-11 | 요청자 확인 (2026-12-11) | ~~DS-0065 결정 (Not used)~~ 되돌림 (2026-12-14, R033: DS-0065 지움) · C2 |
| 3. 화면 설계 | 2026-12-14 | 해당 없음 (요청 철회로 그리던 중 멈춤, R033) | 그린 화면은 4단계 절차 6에서 되돌림 |
| 4. 수정 · 확인 | 2026-12-14 | 통과 (2026-12-14) — 요청을 반영하지 않기로 함: 원본을 복제본대로 되돌리고 복제본 지움, 이유는 "요청자 확인" 5 | UX 확정 해당 없음 · UI 확정 해당 없음 (요청 철회) |
| 5. 완료 | 2026-12-14 | 통과 (2026-12-14) | 반영 안 함 (요청자가 요청 철회, Workbench R033) |

이어서 작업할 곳: 5단계 · 끝남 (2026-12-14) — 요청 철회(R033)로 반영하지 않고 닫음

## 요청
- Workbench R032 (하승현, 2026-12-11): Protocol Setting Tobe · UI · 언어셋 화면 문구 대조. 2026-12-11 답(Q1 ~ Q64)에서 Tobe 화면을 UI처럼 고치기로 한 줄(앞 Q12 · Q13 · Q15 · Q21 · Q30 · Q33 ~ Q36 · Q45 · Q50 · Q51, 다시 물은 Q53 ~ Q64)을 이 작업으로 함. UI 파일은 고치지 않음.
- 공유 파일: UI 화면 https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/?node-id=6035-14309 (T-IOS-Desgin, Complete 화면), Tobe 화면 https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/?node-id=6048-45749
- 같은 요청에서 언어셋 DB(`setting-protocol.md`)는 2026-12-11에 쓰는 화면만 맞춤(LID-STN-012 Details CID 더함, LID-STN-006 Items T 화면 뺌, LID-EVT-022 Reset TI-STN-03-02 뺌). `Not used` 표기(Q62)는 이 작업 4 · 5단계 언어셋에서 반영.
- **철회 (2026-12-14, Workbench R033, 하승현)**: 요청자가 R032 요청을 철회하고 관련 항목을 이전 버전으로 되돌려 달라고 함. Figma 기획 프레임 12개는 복제본대로 되돌리고 복제본 · 사용자 확인 목록 · 라벨을 지움, 케이스 프레임 6개에서 R032가 고친 곳(Details 머리, TI-STN-03-02 Case 1의 Reset · 개수 줄, M Case 2 · 3 Process 이름표)을 되돌림. 화면 MD 14개와 `setting-protocol.md`는 R032 바로 앞 수정본으로, `history.md`는 R032가 넣은 LID-STN-012 줄을 뺌. DS-0065는 지움(`_trash/20261214-R033_DS-0065.md`).

## 요건 목록

### 요건 1. Extraction Protocol 목록의 [Reset] 버튼을 지움 (UI처럼, 앞 Q12 · Q53)
- 요청 상태: 최초
- 경로 분기 기준 (근거) · 읽는 강도: 2 화면 구성이 바뀜 (버튼이 없어짐, 검색 동작은 [Search] 그대로) · 그 요소만
- 지나가는 단계: 1 → 2 → 3 → 4 → 5
- UI 작업: 대상 아님 (UI 화면에 이미 없음)

| 대상 화면 | 케이스 | 작업 대상 | 근거 |
| --- | --- | --- | --- |
| Extraction Protocol (TI-STN-03-02) | 1 | O | |
| Extraction Protocol (LI-STN-03-02) | 1 | X | 짝 화면 · 고치지 않음 (L-IOS에는 [Reset]이 없음) |

### 요건 2. 목록 · 편집 Popup의 개수 줄을 「[10▾] of {전체} Items」 한 줄로 바꿈 (UI처럼, 앞 Q13 · Q21 · Q54)
- 요청 상태: 최초
- 경로 분기 기준 (근거) · 읽는 강도: 5 공통 기준을 화면에 맞춤 (Common UX COMM-5-g 목록 개수 · 노출 개수 표기. 화면 구성만 바뀌는 2일 수도 있으나 공통 컴포넌트라 무거운 쪽) · 기준 문서
- 지나가는 단계: 1 → 2 → 3 → 4 → 5
- UI 작업: 대상 아님 (UI 화면에 이미 이 모양)

| 대상 화면 | 케이스 | 작업 대상 | 근거 |
| --- | --- | --- | --- |
| Pre-Treatment Protocol (TI-STN-03-01) | 1 | O | |
| Extraction Protocol (TI-STN-03-02) | 1 | O | |
| Pre-Treatment Protocol Modify (TI-STN-03-01-01) | 1 | O | |
| Extraction Protocol Modify (TI-STN-03-02-01) | 1 | O | |
| Pre-Treatment Protocol Setting (TI-STN-03-01-02) | 1 | O | |
| Pre-Treatment Protocol (LI-STN-03-01) | 1 | X | 짝 화면 · 고치지 않음 (노출 개수(Dropdown)가 T-IOS에만 있음) |
| Extraction Protocol (LI-STN-03-02) | 1 | X | 짝 화면 · 고치지 않음 (노출 개수(Dropdown)가 T-IOS에만 있음) |
| Pre-Treatment Protocol Setting (LI-STN-03-01-02) | 1 | X | 짝 화면 · 고치지 않음 (T-IOS 화면에 맞춘 UI 요청, L-IOS는 개수만 노출) |

### 요건 3. 목록 맨 끝 상세 이동 열에 머리 「Details」를 넣음 (UI처럼, 앞 Q15 · Q55)
- 요청 상태: 최초
- 경로 분기 기준 (근거) · 읽는 강도: 2 화면 구성이 바뀜 (열 머리 글이 생김, 상세 이동 동작은 그대로) · 그 요소만
- 지나가는 단계: 1 → 2 → 3 → 4 → 5
- UI 작업: 대상 아님 (UI 화면에 이미 있음)

| 대상 화면 | 케이스 | 작업 대상 | 근거 |
| --- | --- | --- | --- |
| Pre-Treatment Protocol (TI-STN-03-01) | 1 | O | |
| Extraction Protocol (TI-STN-03-02) | 1 | O | |
| Pre-Treatment Protocol Setting (TI-STN-03-01-02) | 1 | O | |
| Pre-Treatment Protocol (LI-STN-03-01) | 1 | O | 짝 화면 · 함께 고침 (두 화면에 같은 상세 이동 버튼 #4-5) |
| Extraction Protocol (LI-STN-03-02) | 1 | O | 짝 화면 · 함께 고침 (두 화면에 같은 상세 이동 버튼 #4-5) |
| Pre-Treatment Protocol Setting (LI-STN-03-01-02) | 1 | O | 짝 화면 · 함께 고침 (두 화면에 같은 상세 이동 버튼 #5) |

### 요건 4. Process Guide 범위 값 뒤 단위 「(sec)」 · 「(RCF)」 · 「(ºC)」를 뺌 (UI처럼, 앞 Q30 · Q56)
- 요청 상태: 최초
- 경로 분기 기준 (근거) · 읽는 강도: 1 글자 · 표기만 (값 뒤 단위 표기만, 항목 이름에 단위가 있음) · 가볍게
- 지나가는 단계: 1 → 2 → 3 → 4 → 5
- UI 작업: 대상 아님 (UI 화면에 이미 이 모양)

| 대상 화면 | 케이스 | 작업 대상 | 근거 |
| --- | --- | --- | --- |
| Protocol Details (View) (TI-STN-03-01-02-01-V) | 1 | O | |
| Protocol Details (Modify) (TI-STN-03-01-02-01-M) | 1 | O | |
| Protocol Details (LI-STN-03-01-02-01) | 1 | O | 짝 화면 · 함께 고침 (두 화면에 같은 Process Guide #3) |

### 요건 5. Process Setting 값 이름 「Time (min)」을 「Time (sec)」로 바꿈 (앞 Q33 · Q57: Tobe는 Time (sec), 언어셋은 UI 기준)
- 요청 상태: 최초
- 경로 분기 기준 (근거) · 읽는 강도: 1 글자 · 표기만 (값 단위가 sec인데 이름이 (min)) · 가볍게
- 지나가는 단계: 1 → 2 → 3 → 4 → 5
- UI 작업: 대상 아님 (요청자 답: 언어셋은 UI 기준 「Time」으로 관리)

| 대상 화면 | 케이스 | 작업 대상 | 근거 |
| --- | --- | --- | --- |
| Protocol Details (View) (TI-STN-03-01-02-01-V) | 1 | O | |
| Protocol Details (LI-STN-03-01-02-01) | 1 | O | 짝 화면 · 함께 고침 (두 화면에 같은 Process Setting #4, 같은 Time (min)) |

### 요건 6. Process Setting 온도 값 「50 (ºC)」를 「50 ºC」로 바꿈 (UI처럼, 앞 Q34 · Q58)
- 요청 상태: 최초
- 경로 분기 기준 (근거) · 읽는 강도: 1 글자 · 표기만 (값 단위 괄호만) · 가볍게
- 지나가는 단계: 1 → 2 → 3 → 4 → 5
- UI 작업: 대상 아님 (UI 화면에 이미 이 모양)

| 대상 화면 | 케이스 | 작업 대상 | 근거 |
| --- | --- | --- | --- |
| Protocol Details (View) (TI-STN-03-01-02-01-V) | 1 | O | |
| Protocol Details (LI-STN-03-01-02-01) | 1 | O | 짝 화면 · 함께 고침 (두 화면에 같은 Process Setting #4, 같은 50 (ºC)) |

### 요건 7. Process Setting No. 4에 값 이름 「Heating Temp.」 · 「Incubation Time」을 넣음 (UI처럼, 앞 Q35 · Q59)
- 요청 상태: 최초
- 경로 분기 기준 (근거) · 읽는 강도: 2 화면 구성이 바뀜 (값 이름이 생김) · 그 요소만
- 지나가는 단계: 1 → 2 → 3 → 4 → 5
- UI 작업: 대상 아님 (UI 화면에 이미 있음)

| 대상 화면 | 케이스 | 작업 대상 | 근거 |
| --- | --- | --- | --- |
| Protocol Details (View) (TI-STN-03-01-02-01-V) | 1 | O | |
| Protocol Details (LI-STN-03-01-02-01) | 1 | O | 짝 화면 · 함께 고침 (두 화면에 같은 Process Setting #4) |

### 요건 8. Protocol Details (Modify) 입력 줄 위에 이름표 「Process」 · 「Time」 · 「Heating Temp.」를 넣음 (UI처럼, 앞 Q36 · Q60)
- 요청 상태: 최초
- 경로 분기 기준 (근거) · 읽는 강도: 2 화면 구성이 바뀜 (입력 칸 이름표가 생김) · 그 요소만
- 지나가는 단계: 1 → 2 → 3 → 4 → 5
- UI 작업: 대상 아님 (UI 화면에 이미 있음)

| 대상 화면 | 케이스 | 작업 대상 | 근거 |
| --- | --- | --- | --- |
| Protocol Details (Modify) (TI-STN-03-01-02-01-M) | 1 | O | |
| Protocol Details (LI-STN-03-01-02-01) | 1 | X | 짝 화면 · 고치지 않음 (Modify는 T-IOS에만 있음) |

### 요건 9. Standby State Setting Conditions 표 첫 열 머리에 「Plate」를 넣음 (UI처럼, 앞 Q45 · Q61)
- 요청 상태: 최초
- 경로 분기 기준 (근거) · 읽는 강도: 2 화면 구성이 바뀜 (열 머리 글이 생김) · 그 요소만
- 지나가는 단계: 1 → 2 → 3 → 4 → 5
- UI 작업: 대상 아님 (UI 화면에 이미 있음)

| 대상 화면 | 케이스 | 작업 대상 | 근거 |
| --- | --- | --- | --- |
| Extraction Protocol Setting (View) (TI-STN-03-02-02-V) | 1 | O | |
| Extraction Protocol Setting (Modify) (TI-STN-03-02-02-M) | 1 | O | |
| Extraction Protocol Setting (LI-STN-03-02-02) | 1 | O | 짝 화면 · 함께 고침 (두 화면에 같은 Standby 표 #2) |

### 요건 10. Action 「사용 안 함」 값 「Not Used」를 「Not used」로 바꿈 (앞 Q51 · Q62: 언어셋은 Not used로 관리)
- 요청 상태: 최초
- 경로 분기 기준 (근거) · 읽는 강도: 5 공통 기준을 화면에 맞춤 (언어셋 공통 글자 LID-MAS-472 표기를 Not used로 정함, 다른 메뉴 화면도 같은 글자) · 기준 문서
- 지나가는 단계: 1 → 2 → 3 → 4 → 5
- UI 작업: 대상 (UI 화면은 Not use)

| 대상 화면 | 케이스 | 작업 대상 | 근거 |
| --- | --- | --- | --- |
| Extraction Protocol Setting (Modify) (TI-STN-03-02-02-M) | 1 | O | |
| Extraction Protocol Setting (View) (TI-STN-03-02-02-V) | 1 | O | 찾음 · 대상 (같은 Action 값 Not Used, #2 Plate 7 Action · 언어셋 LID-MAS-472) |
| Extraction Protocol Setting (LI-STN-03-02-02) | 1 | O | 짝 화면 · 함께 고침 (두 화면에 같은 Action 값) |

### 요건 11. Plate 5 이름 「Not Used」를 「Not used」로 바꿈 (DS-0065 결정 · 요청자 확인 2: N/A 대신 Not used. 처음 요청은 UI처럼 N/A, 앞 Q50 · Q64)
- 요청 상태: 바뀜 (요청자 확인 2, 2026-12-11 — Plate 5 · 7 모두 Not used, N/A로 바꾸지 않음. UI 화면과 다름)
- 경로 분기 기준 (근거) · 읽는 강도: 3 동작 · 조건 · 값 · 순서가 바뀜 (Plate 5 · 7 · 8 표기는 POL-TST-007에서 옴. 정책만일 수 있음) · 정책 전부
- 지나가는 단계: 1 → 2 → 3 → 4 → 5
- UI 작업: 대상 아님 (UI 파일은 고치지 않음 — 요청. UI 화면은 N/A로 남음)

| 대상 화면 | 케이스 | 작업 대상 | 근거 |
| --- | --- | --- | --- |
| Extraction Protocol Setting (View) (TI-STN-03-02-02-V) | 1 | O | |
| Extraction Protocol Setting (Modify) (TI-STN-03-02-02-M) | 1 | O | |
| Extraction Protocol Setting (LI-STN-03-02-02) | 1 | O | 짝 화면 · 함께 고침 (두 화면에 같은 Plate 배치 #2) |

작업이 지나가는 단계: 1 → 2 → 3 → 4 → 5

### 찾았지만 대상 아님

다른 화면 없음 (같은 글자 Reset · Items · Details · Time (min) · (ºC) · Not Used, 호출 관계로 STN-03 화면 MD를 찾음. Not Used는 아래 영향 화면)

### 영향 화면

| 화면 (CID) | 작성자 | 영향 (화면 변경 / 디스크립션 변경 / 확인 필요) | 무엇 때문 (요건 번호 · 정책) | 찾은 곳 (1단계 글자 · Common UX 번호 · 호출 관계 / 2단계 정책) | 처리 (반영 대기 항목 ID) |
| --- | --- | --- | --- | --- | --- |
| Sample Tracking Extraction 조건 (TI-SPT-01-03) | | 화면 변경 | 요건 10 (Not Used → Not used, LID-MAS-472) · 요건 11 (POL-TST-007 Plate 이름) | 1단계 글자 · 화면 표기 글자 표 / 2단계 정책 (POL-TST-007) | 완료 때 만듦 |
| Sample Tracking Extraction 조건 (LI-SPT-01-03) | | 화면 변경 | 요건 10 (Not Used → Not used, LID-MAS-472) · 요건 11 (POL-TST-007 Plate 이름) | 1단계 글자 · 화면 표기 글자 표 / 2단계 정책 (POL-TST-007) | 완료 때 만듦 |

## 읽은 화면

| 화면 (CID) | 읽은 것 (화면 MD / 기획 프레임 / 케이스 프레임 / 호출 화면) | Figma 링크 |
| --- | --- | --- |
| Pre-Treatment Protocol (TI-STN-03-01) | 화면 MD · 기획 프레임 | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/?node-id=4442-10 |
| Pre-Treatment Protocol Modify (TI-STN-03-01-01) | 화면 MD · 기획 프레임 | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/?node-id=4442-11 |
| Pre-Treatment Protocol Setting (TI-STN-03-01-02) | 화면 MD · 기획 프레임 | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/?node-id=4442-12 |
| Protocol Details (View) (TI-STN-03-01-02-01-V) | 화면 MD · 기획 프레임 | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/?node-id=4442-13 |
| Protocol Details (Modify) (TI-STN-03-01-02-01-M) | 화면 MD · 기획 프레임 | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/?node-id=4442-14 |
| Extraction Protocol (TI-STN-03-02) | 화면 MD · 기획 프레임 | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/?node-id=4442-15 |
| Extraction Protocol Modify (TI-STN-03-02-01) | 화면 MD · 기획 프레임 | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/?node-id=4442-16 |
| Extraction Protocol Setting (View) (TI-STN-03-02-02-V) | 화면 MD · 기획 프레임 | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/?node-id=4442-17 |
| Extraction Protocol Setting (Modify) (TI-STN-03-02-02-M) | 화면 MD · 기획 프레임 | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/?node-id=4442-18 |
| Pre-Treatment Protocol (LI-STN-03-01) | 화면 MD · 기획 프레임 | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/?node-id=4442-19 |
| Pre-Treatment Protocol Setting (LI-STN-03-01-02) | 화면 MD · 기획 프레임 | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/?node-id=4442-20 |
| Protocol Details (LI-STN-03-01-02-01) | 화면 MD · 기획 프레임 | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/?node-id=4442-21 |
| Extraction Protocol (LI-STN-03-02) | 화면 MD · 기획 프레임 | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/?node-id=4442-22 |
| Extraction Protocol Setting (LI-STN-03-02-02) | 화면 MD · 기획 프레임 | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/?node-id=4442-23 |

## 뒤 단계용 확인 항목(claude)

| # | 무엇 (절차 4번 순서 3 "뒤 단계로 넘김"의 1 ~ 5) | 관련된 곳 (CID · 디스크립션 번호) | 넘기는 곳 (2단계 / 3단계) | 이어진 번호 (Q · C · 논의 대상 ID / 근거로 풀림) |
| --- | --- | --- | --- | --- |
| 1 | 4. 요청과 기존 화면이 맞지 않는 곳: 요건 2를 Popup 두 화면과 Sample Type 14행 화면에 넣으면 노출 개수(10)보다 행이 많아 Pagination이 필요해짐(지금 두 Popup · TI-STN-03-01-02에는 Pagination이 없음). Common UX COMM-5-g와 대조 | TI-STN-03-01-01 #1 · TI-STN-03-02-01 #1 · TI-STN-03-01-02 #6 | 2단계 | 요청자 확인 3 |
| 2 | 4. 요청과 기존 화면이 맞지 않는 곳: 요건 11 Plate 5 이름은 POL-TST-007이 정함(Plate 5 · 7 Not Used). UI 화면은 Plate 7 이름이 EB로 Tobe(Not Used)와 다름(요청 대상 아님). 정책과 대조 | TI-STN-03-02-02-V #2 · M #1 · LI-STN-03-02-02 #2 | 2단계 | DS-0065 · 요청자 확인 2 |
| 3 | 4. 요청과 기존 화면이 맞지 않는 곳: 요건 10 Not used가 POL-TST-007 · 디스크립션 Action 드롭다운 목록(Case 1-2)에도 있는지 대조 | TI-STN-03-02-02-M #1 · Case 1-2 | 2단계 | C1 · DS-0065 |
| 4 | 4. 요청과 기존 화면이 맞지 않는 곳: 요건 7 · 8 이름표 글자를 UI(단위 없이 Heating Temp. · Time)로 넣으면 같은 화면 Process Guide 이름(Heating Temp. (ºC) · Time (sec))과 표기가 다름. 요건 5는 요청자 답대로 Time (sec) | TI-STN-03-01-02-01-V #6 · M #3 · LI-STN-03-01-02-01 #4 | 3단계 | 3단계로 |

## 대상 화면의 반영 대기 항목

대상 화면에 `대기` 항목 없음 (`pending/open.md`에서 STN-03 CID로 찾음)

## 근거

**읽은 자료 목록**

| 요건 | 종류 | 자료 (ID · 파일) | 연결 근거 (왜 이 요건과 관련 있나) | 설계에 씀 (O / -) | 쓰는 화면 · 요소 | 설계에 쓸 규칙 (번호 · 문장, `-`면 쓰지 않는 이유) |
| --- | --- | --- | --- | --- | --- | --- |
| 9 · 10 · 11 | 정책 | POL-TST-007 | 정책 `cids`에 TI-STN-03-02-02-V · M · LI-STN-03-02-02, 화면 #2 · #1 블록 | O | Extraction Protocol Setting Standby 표 Plate 이름 · Action | 규칙 1 「Plate 1 LB, Plate 2 WB1, Plate 3 WB2, Plate 4 MB, Plate 5 Not Used, Plate 6 EB, Plate 7 Not Used, Plate 8 Tip.」 · 규칙 4 「쓰지 않는 Plate 자리(5, 7)는 빈칸 대신 Not Used로 표시함.」 (DS-0065로 바뀔 수 있음) |
| 11 | 정책 | POL-TST-006 | 화면 머리말 `policies` | - | | (복사 · 수정 권한 · 개수 규칙이라 Plate 이름에 쓰이지 않음) |
| 11 | 정책 | POL-COM-001 ~ 007 | 정책 전부 강도의 공통 정책 | - | | (플랫폼 · 해상도 · Module 구성 · 언어 · 여러 대 · 내보내기 · 실시간 갱신. Plate 이름에 쓰이지 않음) |
| 11 | 기준 자료 | policy/modules/ht-extraction.md | ⑤ 장비 (M9600) | O | Standby 표 Plate 배치 | 28행 「M9600 Plate 배치 고정: 1 LB, 2 WB1, 3 WB2, 4 MB, 5 Not Used, 6 EB, 7 Not Used, 8 Spin Tip」 (POL-TST-007과 같음, DS-0065 결정대로 함께 고침) |
| 2 | Common UX | COMM-5-g Data Table Type 1 | 경로 분기 기준 5 (목록 개수 · 노출 개수) | O | 목록 · Popup 개수 줄 | 조건 「노출 개수 10개」 「T-IOS(웹형): 노출 개수 선택 가능」 「노출 개수 초과 시 페이지네이션 제공 (COMM-5-l)」, 번호 1 Items 「현재 리스트에 로드된 데이터 개수 표기」, 번호 2 노출 개수 드롭다운 「Default 10 items (10·30·50·100 items)」, 컴포넌트 「노출 개수 드롭다운(T-IOS)은 Items 바로 오른쪽, 같은 줄에 둠」 (요청자 확인 3 답대로) |
| 2 · 10 · 4 · 5 · 6 · 7 · 8 | 언어셋 | language-set/db/setting-protocol.md · event-history.md | 문구가 바뀜 | O | 개수 줄 · 값 이름 · Action 값 | LID-EVT-044 `{N} of {M} Items` (Event History 원본 줄은 `삭제`, Protocol Setting ref 줄 `사용`) · LID-MAS-472 `Not Used` (요청자 답 Q62: Not used로 관리) · LID-STN-261 `Time` · 262 `Heating Temp.` · 263 `Incubation Time` · LID-STN-026 `Process` · LID-STN-045 `Plate` · LID-STN-012 `Details` · LID-STN-029 `Time (sec)` |
| 1 · 3 · 4 · 5 · 6 · 7 · 8 | 용어집 | glossary/terms.csv · glossary.md | 가볍게 · 그 요소만 | - | | (Reset · Details · Plate · Time · Heating Temp. · Incubation Time · 단위 괄호에 걸린 표준어 · 표기 규칙 없음) |
| 전체 | 논의 대상 | DS-0027 · 0028 · 0029 · 0045 | POL-TST-006 · 007에 걸림 | - | | (모두 종료, Plate 이름 · 문구와 상관없음) |

- basis(2026-12-03) 뒤 POL-TST-006 · 007은 2026-12-08에 `cids`만 바뀜(규칙 그대로) → 요건에 더할 것 없음.

**관련 자료 없는 영역 · 요소**

| 화면 · 영역 · 요소 | 없는 것 (정책 / 기준데이터) | Common UX Type (COMM 번호 / 없음) | 2단계 처리 (C 번호 · Q 번호 / 3단계 요소 결정으로) |
| --- | --- | --- | --- |
| Extraction Protocol (TI-STN-03-02) #2-2 [Reset] | 정책 · 기준데이터 | COMM-5-p | 3단계 요소 결정으로 (요청대로 지움) |
| 목록 상세 이동 열 머리 Details (TI-STN-03-01 #5-6 · 03-02 #5-6 · 03-01-02 #5 · LI 짝) | 정책 · 기준데이터 | COMM-5-g | 3단계 요소 결정으로 |
| Process Guide 범위 값 · Process Setting 값 이름 · 온도 값 표기 · 입력 줄 이름표 (TI-STN-03-01-02-01-V #5 · #6 · M #2 · #3 · LI-STN-03-01-02-01 #3 · #4) | 정책 · 기준데이터 | 없음 | 3단계 요소 결정으로 (요청대로) |

**대조**

| 요건 · 화면 · 요소 | 결과 | 근거 | 다음 |
| --- | --- | --- | --- |
| 요건 11 · TI-STN-03-02-02-V · M · LI-STN-03-02-02 · Plate 5 이름 N/A | 정책을 바꿔야 함 | POL-TST-007 규칙 1 · 4 (Plate 5 · 7 Not Used) | 정책 수정 범위 1 · 요청자 확인 2 → 답: Plate 5 · 7 Not used (DS-0065 결정, 요건 11을 Not used로 바꿈 → C1과 같은 표기 정리) |
| 요건 10 · 같은 화면 · Action 값 · Plate 7 이름 Not Used → Not used | 기존 화면이 정책과 다름 (언어셋 기준 표기, 요청자 답 Q62) | LID-MAS-472 · POL-TST-007 규칙 1 · 4 문장 표기 | 변경 확인 C1 · 정책 수정 범위 1 |
| 요건 2 · TI-STN-03-01 · 03-02 · 03-01-01 · 03-02-01 · 03-01-02 · 개수 줄 | Common UX와 다름 (요청이 Common UX 모양과 다름) | COMM-5-g Type 1 | 요청자 확인 3 |
| 요건 9 · Standby 표 첫 열 머리 Plate | 정책에 있음 (Plate 번호 표시) | POL-TST-007 규칙 1 | 3단계 |
| 요건 1 · 3 · 4 · 5 · 6 · 7 · 8 | 관련 자료 없음 | 위 표 | 3단계 요소 결정으로 |

**정책 수정 범위**

| # | 바꿈 / 더함 | 정책 ID · 규칙 (또는 기준 자료) | 변경 전 | 변경 후 (안) | 논의 대상 |
| --- | --- | --- | --- | --- | --- |
| 1 | 바꿈 | POL-TST-007 규칙 1 · 4 (· summary), policy/modules/ht-extraction.md 28행 | Plate 5 Not Used · Plate 7 Not Used, 「쓰지 않는 Plate 자리(5, 7)는 빈칸 대신 Not Used로 표시함」 | 결정 (2026-12-11): 규칙 1 「… Plate 5 Not used, … Plate 7 Not used …」 · 규칙 4 「쓰지 않는 Plate 자리(5, 7)는 빈칸 대신 Not used로 표시함.」 (기준 자료 같은 배치) | DS-0065 |

**용어 목록**

| 원래 표현 | 표준어 | 어디서 | 새 용어면 처리 | 찾은 때 (2단계 / 3단계) |
| --- | --- | --- | --- | --- |
| Not Used | Not used (언어셋 LID-MAS-472, 요청자 답 Q62) | TI-STN-03-02-02-V #2 · M #1 · Case 1-2 · LI-STN-03-02-02 #2 | - | 2단계 |

## 설계

### 화면별 작업
| T · L 한 쌍 | 따른 케이스 | 요건 번호 | 섹션 | 기획 프레임 | 상태 · 케이스 프레임 |
| --- | --- | --- | --- | --- | --- |
| TI-STN-03-01 / LI-STN-03-01 | 1 | 2 · 3 (L은 3) | [T](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/?node-id=4442-10) · [L](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/?node-id=4442-19) | [T](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/?node-id=4673-6726) · [L](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/?node-id=4675-26493) | 그림 · [T/Case](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/?node-id=4675-24916) · [L/Case](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/?node-id=4675-26658) |
| TI-STN-03-01-01 / - | 1 | 2 | [T](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/?node-id=4442-11) | [T](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/?node-id=4754-7202) | 그림 · [T/Case](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/?node-id=4755-6581) |
| TI-STN-03-01-02 / LI-STN-03-01-02 | 1 | 2 · 3 (L은 3) | | | |
| TI-STN-03-01-02-01-V / LI-STN-03-01-02-01 | 1 | 4 · 5 · 6 · 7 | [T](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/?node-id=4442-13) · [L](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/?node-id=4442-21) | [T](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/?node-id=4675-16018) · [L](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/?node-id=4675-24605) | 그림 · 케이스 프레임 없음 |
| TI-STN-03-01-02-01-M / - | 1 | 4 · 8 | [T](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/?node-id=4442-14) | [T](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/?node-id=4675-27481) | 그림 · [T/Case](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/?node-id=4754-5282) |
| TI-STN-03-02 / LI-STN-03-02 | 1 | 1 · 2 · 3 (L은 3) | [T](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/?node-id=4442-15) · [L](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/?node-id=4442-22) | [T](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/?node-id=4673-6200) · [L](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/?node-id=4675-23337) | 그림 · [T/Case](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/?node-id=4675-16677) · [L/Case](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/?node-id=4675-23506) |
| TI-STN-03-02-01 / - | 1 | 2 | [T](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/?node-id=4442-16) | [T](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/?node-id=4675-29261) | 그림 · 케이스 프레임 없음 |
| TI-STN-03-02-02-V / LI-STN-03-02-02 | 1 | 9 · 10 · 11 | | | |
| TI-STN-03-02-02-M / - | 1 | 9 · 10 · 11 | | | |

### 컴포넌트 없이 그린 요소
| 요소 이름 (종류) | 하는 일 | 쓴 곳 (CID · 디스크립션 번호) | 어디서 (후보 ID 또는 작업 기록 · CID / 신규로 만듦 / 기존 화면에서 따옴) | 원본 요약 (기존 화면에서 따옴만: 크기 · 모서리 · 줄 × 칸 · 도형 · 글자 · 인스턴스) | Figma 링크 |
| --- | --- | --- | --- | --- | --- |
| Process 이름표 (글 + 자동 배치 틀, Common UX에 없음 (Dropdown 인스턴스가 Label Position=Left 변형이라 위 이름표 칸이 없음, 같은 줄 다른 입력 이름표도 일반 글)) | Process(Dropdown) 위 이름 표시 | TI-STN-03-01-02-01-M #3 (기획 프레임 5개 · Case 조각 12개) | 신규로 만듦 | | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/?node-id=6113-21267 |
| Pagination 영역 (자동 배치 틀, 데이터 없는 틀) | Popup 목록 아래 Pagination 인스턴스를 가운데 두고 위 24 띄움 | TI-STN-03-02-01 #5 | 신규로 만듦 | | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/?node-id=6113-22805 |

### 근거로 풀린 것
| 질문 | 푼 근거 |
| --- | --- |
| 뒤 단계용 확인 항목 4 (요건 7 · 8 이름표 표기) | Figma를 읽어 보니 Tobe V · L No. 4와 M 입력 줄에는 값 이름 「Heating Temp. (ºC)」 · 「Incubation Time (sec)」이 이미 있음(앞 비교 Q35 · Q36의 「(없음)」은 맞지 않음). 요건 7은 고칠 것이 없고, 요건 8은 Process(Dropdown) 이름표 「Process」만 더함. 단위를 뺄지는 질문 대기 Q1 |

### 찾은 것
- 규칙에 없어 판단한 곳: 요건 2 Popup 두 화면은 목록 5행(기존 원본) 그대로 두고 아래에 Pagination을 더함 / TI-STN-03-01-02는 노출 개수 10에 맞춰 목록을 10행(1페이지)으로 줄이고 Pagination 2페이지 / 요건 9 Standby 표는 Plate마다 카드 모양이라, 카드 첫 칸(Plate n)에도 다른 칸처럼 이름표 「Plate」를 둠
- 규칙에 없어 판단한 곳(3단계 그리기): 노출 개수 Dropdown 너비 130 → 80(값이 10으로 짧아짐, 너비는 배치가 정하지 않은 요소라 판단) / 라벨을 오른쪽에 두면 제목 · 행 화살표 · Pagination 버튼을 가리는 곳(TI-STN-03-01-01 #5 · TI-STN-03-01-02-01-V · M · LI-STN-03-01-02-01 · TI-STN-03-02 #5-6 · LI-STN-03-02 #4-5 · TI-STN-03-02-01 #5)은 번호 표시 왼쪽에 둠 / 케이스 조각에도 같은 요소가 있는 곳(TI-STN-03-02 · LI-STN-03-02 Case 1, TI-STN-03-01-02-01-M Case 2 · 3)은 함께 고치고 목록 문구 끝에 「… Case n에도 반영」
- 원본과 다른 곳(고치지 않음, 요건 밖): TI-STN-03-01-02-01-M No. 5 rpm 입력 칸 단위가 (ºC) · No. 4 Heating Temp. 입력 칸 단위 (ºC) 괄호 표기 · Case 1 설명 e.g) 줄이 빨간 글 · Case 1 설명 머리 줄 대소문자(Process number | Process name)가 화면 MD와 다름 / LI-STN-03-01 LNB가 Sub menu로 보이고 Protocol Setting이 선택되지 않음

## 질문 대기

| 번호 (Q) | 질문 | 관련된 곳 (CID · 디스크립션 번호) | 논의 대상 | T · L 같음 | 풀린 날 · 어떻게 |
| --- | --- | --- | --- | --- | --- |
| Q1 | Process Setting 값 이름 · 입력 이름표의 단위 괄호를 뺄지 (지금 Heating Temp. (ºC) · Incubation Time (sec), UI는 Heating Temp. · Incubation Time · Time) | TI-STN-03-01-02-01-V #6 · M #3 · LI-STN-03-01-02-01 #4 | - | O | |

## 변경 확인

| 번호 (C) | 기존 화면 | 바꿔 그린 것 | 화면 표기 글자 (기존 → 새) | 관련된 곳 (CID · 디스크립션 번호) | 근거 | T · L 같음 | 업데이트 메모 (O / -) | 확인한 날 · 답 (맞음 / 되돌림) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| C1 | Action · Plate 5 · 7 이름 Not Used | 「사용 안 함」 글자를 Not used로 (언어셋 LID-MAS-472, 요청자 답 Q62 · DS-0065) | Not Used → Not used | TI-STN-03-02-02-V #2 · M #1 · Case 1-2 · LI-STN-03-02-02 #2 | 언어셋 LID-MAS-472 · 요청자 답 (R032 Q62, 2026-12-11) · DS-0065 결정 (Plate 5 이름도 Not used) | O | O | |
| C2 | 개수 줄 「Items 1,000」 + 오른쪽 노출 개수 「10 items」 (Common UX COMM-5-g 모양) | 「[10▾] of {전체} Items」 한 줄 (UI 모양, 이 화면들만. 노출 개수를 넘으면 Pagination) | Items {N} · {n} items → {n} of {N} Items | TI-STN-03-01 #3 · TI-STN-03-02 #3 · TI-STN-03-01-01 #1 · TI-STN-03-02-01 #1 · TI-STN-03-01-02 #6 | 요청자 확인 3 답 (2026-12-11, 이 화면들만 UI 모양) · LID-EVT-044. Popup 두 화면 · TI-STN-03-01-02는 노출 개수 Dropdown(1-1 · 6-1)과 Pagination(5 · 8) 추가, TI-STN-03-01-02 목록 14행 → 10행(1페이지) | X (T-IOS만) | O | |
| C3 | 검색 영역 [Reset] 버튼 | 화면에서 제거, 확정 시 취소선 처리 예정 (요청 R032 Q53) | Reset → (없음) | TI-STN-03-02 #2-2 | 요청자 답 (R032 Q53) | X (T-IOS만) | O | |
| C4 | 목록 상세 이동 열 머리 없음 | 머리 「Details」 추가 (요청 R032 Q55) | (없음) → Details | TI-STN-03-01 #5-6 · TI-STN-03-02 #5-6 · TI-STN-03-01-02 #5 · LI-STN-03-01 #4-5 · LI-STN-03-02 #4-5 · LI-STN-03-01-02 #5 | 요청자 답 (R032 Q55) | O | O | |
| C5 | Process Guide 범위 값 뒤 단위 (sec) · (RCF) · (ºC) | 범위 값 숫자만 (요청 R032 Q56) | 0 ~ 3,600 (sec) → 0 ~ 3,600 · 0 ~ 20,000 (RCF) → 0 ~ 20,000 · 35 ~ 100 (ºC) → 35 ~ 100 | TI-STN-03-01-02-01-V #5 · M #2 · LI-STN-03-01-02-01 #3 | 요청자 답 (R032 Q56) | O | O | |
| C6 | Process Setting No. 1 값 이름 Time (min) | Time (sec) (요청 R032 Q57) | Time (min) → Time (sec) | TI-STN-03-01-02-01-V #6 · LI-STN-03-01-02-01 #4 | 요청자 답 (R032 Q57) | O | O | |
| C7 | Process Setting No. 4 온도 값 50 (ºC) | 50 ºC (요청 R032 Q58) | 50 (ºC) → 50 ºC | TI-STN-03-01-02-01-V #6 · LI-STN-03-01-02-01 #4 | 요청자 답 (R032 Q58) | O | O | |
| C8 | Process(Dropdown) 이름표 없음 | No.마다 이름표 「Process」 추가 (요청 R032 Q60) | (없음) → Process | TI-STN-03-01-02-01-M #3 | 요청자 답 (R032 Q60) | X (T-IOS만) | O | |
| C9 | Standby 표 Plate 칸 이름표 없음 | Plate 칸 이름표 「Plate」 추가 (요청 R032 Q61) | (없음) → Plate | TI-STN-03-02-02-V #2 · M #1 · LI-STN-03-02-02 #2 | 요청자 답 (R032 Q61) | O | O | |

## 검토 질의

## 언어셋

## 요청자 확인

| # | 생긴 날 | 단계 · 절차 (질문 번호 또는 `예외`) | 물은 것 | 관련된 곳 (CID · 디스크립션 번호 · Language ID) | 답을 받을 때까지 둔 모습 (예외 질문만) | 답 (날짜) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 2026-12-11 | 1단계 · 절차 5 (7) | 위 요건 목록과 흐름대로 진행할까요? (2단계로 넘어갈지 함께) | 요건 1 ~ 11 | | 이대로 진행 (2단계로) (2026-12-11) |
| 2 | 2026-12-11 | 2단계 · 절차 6 (1) | POL-TST-007 규칙 1 · 4 쓰지 않는 Plate 이름: Plate 5만 N/A / Plate 5 · 7 모두 N/A / 논의 중으로 둠 | TI-STN-03-02-02-V · M · LI-STN-03-02-02 · DS-0065 | | 「이거 'Not used'로 확정해줘」 — Plate 5 · 7 모두 Not used (DS-0065 결정, 요건 11 바뀜) (2026-12-11) |
| 3 | 2026-12-11 | 2단계 · 절차 6 (예외) | 목록 · Popup 개수 줄: 이 화면들만 UI 모양 / Common UX를 UI 모양으로 바꿈 / 지금 그대로 | 요건 2 · COMM-5-g · LID-EVT-044 | 정하지 않음 (3단계 전) | 이 화면들만 UI 모양 (Common UX는 그대로, 변경 확인 C2) (2026-12-11) |
| 4 | 2026-12-11 | 2단계 · 절차 6 (넘어갈지) | 3단계로 넘어갈까요? | | | 넘어감 (2026-12-11) |
| 5 | 2026-12-14 | 4단계 · 절차 6 (요청 철회) | (요청자가 먼저 알림) Workbench R033 「요청 철회, 관련 항목 이전 버전으로」 | 요건 1 ~ 11 | | 요청 전체를 반영하지 않음 — 원본을 되돌리고 닫음 (2026-12-14) |

## 이 작업의 논의 대상

| 논의 대상 | 상태 (논의 중 / 결정) | 내용 한 줄 | 5단계 반영 |
| --- | --- | --- | --- |
| DS-0065 | 결정 | M9600 쓰지 않는 Plate(5, 7) 이름 표기 (POL-TST-007 규칙 1 · 4) → Plate 5 · 7 모두 Not used (2026-12-11 요청자 확인 2) | |

## 이 작업이 남긴 것

- 다른 화면의 반영 대기 항목:
- 고친 카탈로그 줄:
