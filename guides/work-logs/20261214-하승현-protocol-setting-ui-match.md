---
status: 진행 중            # 진행 중 | 끝남 | 멈춤
requester: 하승현
menu: Setting · Protocol Setting (STN-03)
cids: [TI-STN-03-01, TI-STN-03-02, TI-STN-03-01-01, TI-STN-03-02-01, TI-STN-03-01-02, TI-STN-03-01-02-01-V, TI-STN-03-01-02-01-M, TI-STN-03-02-02-V, TI-STN-03-02-02-M]
policies: []
cid_system:
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4397-17867 (Protocol Setting_tobe(완료))
test: false
basis_start: 2026-12-14 10:55 · history 69ad7783fc
basis:
basis_versions:
  rules:
  policy:
  glossary:
  screens:
  common_ux:
started: 2026-12-14
---
# 작업 기록: Protocol Setting Tobe 화면을 Tobe · UI 대조 확정(R034)에 맞게 고침

## 단계

| 단계 | 끝낸 날 | 마침 점검 | 남긴 것 |
| --- | --- | --- | --- |
| 1. 시작 · 요건 정의 | | | 겹치는 다른 작업: 없음 |
| 2. 근거 · 분석 | | | |
| 3. 화면 설계 | | | |
| 4. 수정 · 확인 | | | |
| 5. 완료 | | | |

이어서 작업할 곳: 1단계 · 절차 5번 요건 목록 확인 질문 보냄(Workbench R035 「보류」, 요청자 확인 1 ~ 3), 답 받으면 "답을 받은 뒤"부터 (다시 읽을 곳: `flow/1-requirements.md` 절차 5번 "답을 받은 뒤" / 작업 기록 "요건 목록" 요건 9 · 10 · 12 · "요청자 확인")

## 요청
Workbench R035 (하승현, 2026-12-14). 「화면 수정 진행해」 — 처음 글은 4단계부터였으나 답(2026-12-14 10:50)으로 「R034 요청 글로 1단계부터 진행」. 고칠 내용은 R034(Tobe · UI · 언어셋 문구 비교, 2026-12-14 하승현 확정 답 Q1 ~ Q49) 답변의 [요청 글] 11줄. 언어셋 DB는 R034에서 이미 반영함(`language-set/db/setting-protocol.md` · `db/history.md`).
공유 파일 없음 (R034 [대상]: Tobe = 작업방 Protocol Setting_tobe(완료) node 6048-45749, UI 파일 링크).

## 요건 목록

### 요건 1. Extraction Protocol 검색 영역의 [Reset] 버튼을 없앰
- 요청 상태: 최초
- 경로 분기 기준 (근거) · 읽는 강도: 2 화면 구성이 바뀜 (요소가 없어짐, 검색 동작은 그대로) · 그 요소만
- 지나가는 단계: 1 → 2 → 3 → 4 → 5
- UI 작업: 대상 (버튼이 없어짐)

| 대상 화면 | 케이스 | 작업 대상 | 근거 |
| --- | --- | --- | --- |
| Extraction Protocol (TI-STN-03-02) | 1 | O | |
| Extraction Protocol (LI-STN-03-02) | 1 | X | 짝 화면 · 고치지 않음 (L-IOS에는 [Reset]이 없음) |

### 요건 2. 목록 · 팝업 개수 표기를 Items {N} → {N} of {M} Items로
- 요청 상태: 최초
- 경로 분기 기준 (근거) · 읽는 강도: 5 공통 기준을 화면에 맞춤 (Common UX COMM-5-g에 `{N} of {M} Items` 표기가 이미 있음) · 기준 문서
- 지나가는 단계: 1 → 2 → 3 → 4 → 5
- UI 작업: 대상 (화면 표기 글자가 바뀜)

| 대상 화면 | 케이스 | 작업 대상 | 근거 |
| --- | --- | --- | --- |
| Pre-Treatment Protocol (TI-STN-03-01) | 1 | O | |
| Extraction Protocol (TI-STN-03-02) | 1 | O | |
| Pre-Treatment Protocol Modify (TI-STN-03-01-01) | 1 | O | |
| Extraction Protocol Modify (TI-STN-03-02-01) | 1 | O | |
| Pre-Treatment Protocol Setting (TI-STN-03-01-02) | 1 | O | |
| Pre-Treatment Protocol (LI-STN-03-01) | 1 | X | 짝 화면 · 고치지 않음 (R034 언어셋 확정에서 `Items` LID-STN-006은 L 화면만, `{N} of {M} Items` LID-EVT-044는 T 화면만 남김) |
| Extraction Protocol (LI-STN-03-02) | 1 | X | 짝 화면 · 고치지 않음 (같은 까닭) |
| Pre-Treatment Protocol Setting (LI-STN-03-01-02) | 1 | X | 짝 화면 · 고치지 않음 (같은 까닭) |

### 요건 3. 노출 개수 드롭다운을 10 items(오른쪽) → 숫자만 10, 개수 글 앞으로
- 요청 상태: 최초
- 경로 분기 기준 (근거) · 읽는 강도: 5 공통 기준을 화면에 맞춤 (COMM-5-g: 드롭다운은 `of {전체 개수} Items` 왼쪽 같은 줄) · 기준 문서
- 지나가는 단계: 1 → 2 → 3 → 4 → 5
- UI 작업: 대상 (배치 · 화면 표기 글자가 바뀜)

| 대상 화면 | 케이스 | 작업 대상 | 근거 |
| --- | --- | --- | --- |
| Pre-Treatment Protocol (TI-STN-03-01) | 1 | O | |
| Extraction Protocol (TI-STN-03-02) | 1 | O | |
| Pre-Treatment Protocol (LI-STN-03-01) · Extraction Protocol (LI-STN-03-02) | 1 | X | 짝 화면 · 고치지 않음 (L-IOS에는 노출 개수 드롭다운이 없음) |

### 요건 4. 목록 표 머리 맨 오른쪽(상세 화면 이동 열)에 Details를 넣음
- 요청 상태: 최초
- 경로 분기 기준 (근거) · 읽는 강도: 2 화면 구성이 바뀜 (표 머리 글자가 생김, 이동 동작은 그대로) · 그 요소만
- 지나가는 단계: 1 → 2 → 3 → 4 → 5
- UI 작업: 대상 (화면 표기 글자가 생김)

| 대상 화면 | 케이스 | 작업 대상 | 근거 |
| --- | --- | --- | --- |
| Pre-Treatment Protocol (TI-STN-03-01) | 1 | O | |
| Extraction Protocol (TI-STN-03-02) | 1 | O | |
| Pre-Treatment Protocol Setting (TI-STN-03-01-02) | 1 | O | |
| Pre-Treatment Protocol (LI-STN-03-01) · Extraction Protocol (LI-STN-03-02) · Pre-Treatment Protocol Setting (LI-STN-03-01-02) | 1 | X | 짝 화면 · 고치지 않음 (R034 언어셋 확정에서 `Details` LID-STN-012는 T 화면만) |

### 요건 5. 화면 · 팝업 제목 글자를 바꿈 (Pre-Treatment Protocol Modify → Pre-Treatment Protocol, Extraction Protocol Modify → Extraction Protocol, Pre-Treatment Protocol Setting → Pre-Treatment Protocol)
- 요청 상태: 최초
- 경로 분기 기준 (근거) · 읽는 강도: 1 글자 · 표기만 (제목 글자만 바뀜) · 가볍게
- 지나가는 단계: 1 → 2 → 3 → 4 → 5
- UI 작업: 대상 (화면 표기 글자가 바뀜)

| 대상 화면 | 케이스 | 작업 대상 | 근거 |
| --- | --- | --- | --- |
| Pre-Treatment Protocol Modify (TI-STN-03-01-01) | 1 | O | |
| Extraction Protocol Modify (TI-STN-03-02-01) | 1 | O | |
| Pre-Treatment Protocol Setting (TI-STN-03-01-02) | 1 | O | |
| Pre-Treatment Protocol Setting (LI-STN-03-01-02) | 1 | X | 짝 화면 · 고치지 않음 (R034 언어셋 확정에서 `Pre-Treatment Protocol Setting` LID-STN-462는 L 화면만 남김) |

### 요건 6. 상세 화면의 제목 · Protocol Name 이름표를 없앰 (Pre-Treatment Protocol Setting: Protocol Name 이름표 / Extraction Protocol Setting View · Modify: 제목 Extraction Protocol Setting · Protocol Name 이름표)
- 요청 상태: 최초
- 경로 분기 기준 (근거) · 읽는 강도: 2 화면 구성이 바뀜 (요소가 없어짐, Protocol 이름 값은 그대로) · 그 요소만
- 지나가는 단계: 1 → 2 → 3 → 4 → 5
- UI 작업: 대상 (요소가 없어짐)

| 대상 화면 | 케이스 | 작업 대상 | 근거 |
| --- | --- | --- | --- |
| Pre-Treatment Protocol Setting (TI-STN-03-01-02) | 1 | O | |
| Extraction Protocol Setting (View) (TI-STN-03-02-02-V) | 1 | O | |
| Extraction Protocol Setting (Modify) (TI-STN-03-02-02-M) | 1 | O | |
| Pre-Treatment Protocol Setting (LI-STN-03-01-02) · Extraction Protocol Setting (LI-STN-03-02-02) | 1 | X | 짝 화면 · 고치지 않음 (R034 언어셋 확정에서 LID-STN-462 · 463 · 007은 L 화면 CID를 그대로 둠) |

### 요건 7. 상세 화면의 경로 표시(Breadcrumb)를 없앰
- 요청 상태: 최초
- 경로 분기 기준 (근거) · 읽는 강도: 3 동작 · 조건 · 값 · 순서가 바뀜 (Breadcrumb는 상위 화면으로 돌아가는 길이라 화면 이동과 이어짐, 애매해서 무거운 쪽) · 정책 전부
- 지나가는 단계: 1 → 2 → 3 → 4 → 5
- UI 작업: 대상 (요소가 없어짐)

| 대상 화면 | 케이스 | 작업 대상 | 근거 |
| --- | --- | --- | --- |
| Pre-Treatment Protocol Setting (TI-STN-03-01-02) | 1 | O | |
| Extraction Protocol Setting (View) (TI-STN-03-02-02-V) | 1 | O | |
| Extraction Protocol Setting (Modify) (TI-STN-03-02-02-M) | 1 | O | |
| Pre-Treatment Protocol Setting (LI-STN-03-01-02) · Extraction Protocol Setting (LI-STN-03-02-02) | 1 | X | 짝 화면 · 고치지 않음 (R034 비교 · 언어셋 확정이 T 화면만 다룸, L 화면 제목 글자는 그대로 둠) |

### 요건 8. Protocol Details (View · Modify)의 Information 제목을 없앰
- 요청 상태: 최초
- 경로 분기 기준 (근거) · 읽는 강도: 2 화면 구성이 바뀜 (영역 제목이 없어짐) · 그 요소만
- 지나가는 단계: 1 → 2 → 3 → 4 → 5
- UI 작업: 대상 (요소가 없어짐)

| 대상 화면 | 케이스 | 작업 대상 | 근거 |
| --- | --- | --- | --- |
| Protocol Details (View) (TI-STN-03-01-02-01-V) | 1 | O | |
| Protocol Details (Modify) (TI-STN-03-01-02-01-M) | 1 | O | |
| Protocol Details (LI-STN-03-01-02-01) | 1 | X | 짝 화면 · 고치지 않음 (R034 언어셋 확정에서 `Information` LID-STN-481은 L 화면만 남김) |

### 요건 9. Process Guide 범위 뒤 단위 (sec) (RCF) (ºC)를 없앰 (예: 0 ~ 3,600 (sec) → 0 ~ 3,600)
- 요청 상태: 최초
- 경로 분기 기준 (근거) · 읽는 강도: 1 글자 · 표기만 (범위 표기만 바뀜, 항목 이름표의 단위는 그대로) · 가볍게
- 지나가는 단계: 1 → 2 → 3 → 4 → 5
- UI 작업: 대상 (화면 표기 글자가 바뀜)

| 대상 화면 | 케이스 | 작업 대상 | 근거 |
| --- | --- | --- | --- |
| Protocol Details (View) (TI-STN-03-01-02-01-V) | 1 | O | |
| Protocol Details (Modify) (TI-STN-03-01-02-01-M) | 1 | O | |
| **Protocol Details (LI-STN-03-01-02-01)** | 1 | 미정 | → 요청자 확인 1 |

### 요건 10. Process Setting 공정 이름표 글자를 바꿈 (View 공정 7 Time (min) → Time / Modify 공정 7 Incubation Time (sec) → Time, 공정 6 이름표는 Heating Temp. 한 줄만)
- 요청 상태: 최초
- 경로 분기 기준 (근거) · 읽는 강도: 1 글자 · 표기만 (이름표 글자만 바뀜) · 가볍게
- 지나가는 단계: 1 → 2 → 3 → 4 → 5
- UI 작업: 대상 (화면 표기 글자가 바뀜)

| 대상 화면 | 케이스 | 작업 대상 | 근거 |
| --- | --- | --- | --- |
| Protocol Details (View) (TI-STN-03-01-02-01-V) | 1 | O | |
| Protocol Details (Modify) (TI-STN-03-01-02-01-M) | 1 | O | |
| **Protocol Details (LI-STN-03-01-02-01)** | 1 | 미정 | → 요청자 확인 1 (L 화면 공정 7도 `Time (min)`) |

### 요건 11. Protocol Details (Modify) 공정 이름 칸을 Process 드롭다운 + 「Process 7 Room temp. & Incubation」으로
- 요청 상태: 최초
- 경로 분기 기준 (근거) · 읽는 강도: 3 동작 · 조건 · 값 · 순서가 바뀜 (공정을 드롭다운으로 고름, 목록 값은 Process 1 ~ 8 정의에서 옴) · 정책 전부
- 지나가는 단계: 1 → 2 → 3 → 4 → 5
- UI 작업: 대상 (요소 · 표현이 바뀜)

| 대상 화면 | 케이스 | 작업 대상 | 근거 |
| --- | --- | --- | --- |
| Protocol Details (Modify) (TI-STN-03-01-02-01-M) | 1 | O | |
| Protocol Details (LI-STN-03-01-02-01) | 1 | X | 짝 화면 · 고치지 않음 (L-IOS는 보기만 함, Modify 없음) |

### 요건 12. Extraction Protocol Setting (View · Modify) Plate 5 · 7 이름 Not Used → N/A (View의 Plate 7은 EB)
- 요청 상태: 최초
- 경로 분기 기준 (근거) · 읽는 강도: 3 동작 · 조건 · 값 · 순서가 바뀜 (Plate 배치 · 이름은 POL-TST-007이 정함, 정책 값의 표기) · 정책 전부
- 지나가는 단계: 1 → 2 → 3 → 4 → 5
- UI 작업: 대상 (화면 표기 글자가 바뀜)

| 대상 화면 | 케이스 | 작업 대상 | 근거 |
| --- | --- | --- | --- |
| Extraction Protocol Setting (View) (TI-STN-03-02-02-V) | 1 | O | |
| Extraction Protocol Setting (Modify) (TI-STN-03-02-02-M) | 1 | O | |
| **Extraction Protocol Setting (LI-STN-03-02-02)** | 1 | 미정 | → 요청자 확인 2 |

작업이 지나가는 단계: 1 → 2 → 3 → 4 → 5

### 찾았지만 대상 아님

다른 화면 없음 (같은 글자 `Pre-Treatment Protocol Modify` · `Extraction Protocol Modify` · `Pre-Treatment Protocol Setting` · `Extraction Protocol Setting` · 호출 관계 TI-STN-03 CID로 화면 MD를 찾음. 나온 Sample Tracking 화면은 아래 영향 화면)

### 영향 화면

| 화면 (CID) | 작성자 | 영향 (화면 변경 / 디스크립션 변경 / 확인 필요) | 무엇 때문 (요건 번호 · 정책) | 찾은 곳 (1단계 글자 · Common UX 번호 · 호출 관계 / 2단계 정책) | 처리 (반영 대기 항목 ID) |
| --- | --- | --- | --- | --- | --- |
| Protocol Info - Pre-Treatment Protocol (TI-SPT-01-02) | 정다예 | 확인 필요 | 요건 5 (TI-STN-03-01-02 제목 Pre-Treatment Protocol Setting → Pre-Treatment Protocol) | 1단계 글자 · 디스크립션 #3 「Protocol Setting > Pre-Treatment Protocol Setting에서 설정한 정보 노출」 | 완료 때 만듦 |
| Protocol Info - Extraction Protocol (TI-SPT-01-03) | 정다예 | 확인 필요 | 요건 6 (TI-STN-03-02-02 제목 Extraction Protocol Setting 없앰) | 1단계 글자 · 디스크립션 #3 「Protocol Setting > Extraction Protocol Setting에서 설정한 정보 노출」 | 완료 때 만듦 |

## 읽은 화면

| 화면 (CID) | 읽은 것 (화면 MD / 기획 프레임 / 케이스 프레임 / 호출 화면) | Figma 링크 |
| --- | --- | --- |
| Pre-Treatment Protocol (TI-STN-03-01) | 화면 MD · 기획 프레임 · 케이스 프레임 | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4673-6726 |
| Extraction Protocol (TI-STN-03-02) | 화면 MD · 기획 프레임 · 케이스 프레임 | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4673-6200 |
| Pre-Treatment Protocol Modify (TI-STN-03-01-01) | 화면 MD · 기획 프레임 · 케이스 프레임 | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4754-7202 |
| Extraction Protocol Modify (TI-STN-03-02-01) | 화면 MD · 기획 프레임 | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4675-29261 |
| Pre-Treatment Protocol Setting (TI-STN-03-01-02) | 화면 MD · 기획 프레임 | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4754-6709 |
| Protocol Details (View) (TI-STN-03-01-02-01-V) | 화면 MD · 기획 프레임 | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4675-16018 |
| Protocol Details (Modify) (TI-STN-03-01-02-01-M) | 화면 MD · 기획 프레임 · 케이스 프레임 | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4675-27481 |
| Extraction Protocol Setting (View) (TI-STN-03-02-02-V) | 화면 MD · 기획 프레임 | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4675-2176 |
| Extraction Protocol Setting (Modify) (TI-STN-03-02-02-M) | 화면 MD · 기획 프레임 · 케이스 프레임 | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4675-27849 |
| Pre-Treatment Protocol (LI-STN-03-01) | 화면 MD · 기획 프레임 (짝 화면) | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4675-26493 |
| Extraction Protocol (LI-STN-03-02) | 화면 MD · 기획 프레임 (짝 화면) | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4675-23337 |
| Pre-Treatment Protocol Setting (LI-STN-03-01-02) | 화면 MD · 기획 프레임 (짝 화면) | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4755-7502 |
| Protocol Details (LI-STN-03-01-02-01) | 화면 MD · 기획 프레임 (짝 화면) | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4675-24605 |
| Extraction Protocol Setting (LI-STN-03-02-02) | 화면 MD · 기획 프레임 (짝 화면) | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4675-25356 |
| Protocol Info - Pre-Treatment Protocol (TI-SPT-01-02) · Protocol Info - Extraction Protocol (TI-SPT-01-03) | 화면 MD 디스크립션 #3만 (호출 관계 · 같은 글자) | |

## 뒤 단계용 확인 항목(claude)

| # | 무엇 (절차 4번 순서 3 "뒤 단계로 넘김"의 1 ~ 5) | 관련된 곳 (CID · 디스크립션 번호) | 넘기는 곳 (2단계 / 3단계) | 이어진 번호 (Q · C · 논의 대상 ID / 근거로 풀림) |
| --- | --- | --- | --- | --- |
| 1 | 4. 요청과 기존 화면이 맞지 않는 곳: 경로 표시(Breadcrumb)를 없애면 상위 화면(TI-STN-03-01 · TI-STN-03-02)으로 돌아가는 길이 디스크립션에 남지 않음 (COMM-5-b) | TI-STN-03-01-02 #7 · TI-STN-03-02-02-V #5 · TI-STN-03-02-02-M #5 | 2단계 | |
| 2 | 4. 요청과 기존 화면이 맞지 않는 곳: View의 Plate 7 이름을 EB로 하라는 요청이 POL-TST-007 Plate 배치(Plate 6 EB, Plate 7 Not Used)와 다름 | TI-STN-03-02-02-V #2 | 2단계 | |
| 3 | 1. 기능 정의가 안 된 요소: Process 드롭다운에서 공정을 바꾸면 값(Parameter)이 어떻게 되는지 디스크립션에 없음 (3-3 [Add]의 값 출력 규칙만 있음) | TI-STN-03-01-02-01-M #3 · #3-3 | 3단계 질문 대기 | |
| 4 | 5. 대상 화면에서 찾은 고칠 점: 화면 MD 「화면 표기 글자」 표가 R034 언어셋 확정과 다름 (`{n} items` LID-IVT-151 삭제됨, `Pre-Treatment Protocol Modify` LID-STN-464 · `Extraction Protocol Modify` LID-STN-473 삭제됨, `Items` → `{N} of {M} Items` LID-EVT-044) | TI-STN-03-01 · 03-02 · 03-01-01 · 03-02-01 · 03-01-02 | 3단계 | |
| 5 | 1. 기능 정의가 안 된 요소: 개수 표기 `{N} of {M} Items`의 N(지금 쪽에 보이는 개수)과 M(전체 개수)이 디스크립션 「Items 개수」 정의에 없음 (지금은 「모든 항목 개수 총합」만) | TI-STN-03-01 #3 · 03-02 #3 · 03-01-01 #1 · 03-02-01 #1 · 03-01-02 #6 | 3단계 | |

## 대상 화면의 반영 대기 항목

대상 화면에 `대기` 항목 없음 (`pending/open.md`에 TI-STN-03 · LI-STN-03 줄 없음)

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
| 1 | 2026-12-14 | 1단계 · 절차 5 (질문 4) | 짝 화면 Protocol Details (LI-STN-03-01-02-01)도 Process Guide 범위 단위 제거(요건 9) · 공정 7 이름표 Time (min) → Time(요건 10)을 같게 고칠지 | LI-STN-03-01-02-01 #3 · #4 | | |
| 2 | 2026-12-14 | 1단계 · 절차 5 (질문 4) | 짝 화면 Extraction Protocol Setting (LI-STN-03-02-02)도 Plate 5 · 7 이름 Not Used → N/A(요건 12)로 같게 고칠지 | LI-STN-03-02-02 #2 | | |
| 3 | 2026-12-14 | 1단계 · 절차 5 (질문 7) | 요건 목록(요건 1 ~ 12)과 흐름(1 → 2 → 3 → 4 → 5)대로 진행하고 2단계로 넘어갈지 | | | |

## 이 작업의 논의 대상

| 논의 대상 | 상태 (논의 중 / 결정) | 내용 한 줄 | 5단계 반영 |
| --- | --- | --- | --- |

## 이 작업이 남긴 것

- 다른 화면의 반영 대기 항목:
- 고친 카탈로그 줄:
