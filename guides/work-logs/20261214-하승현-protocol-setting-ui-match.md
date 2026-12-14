---
status: 끝남            # 진행 중 | 끝남 | 멈춤
requester: 하승현
menu: Setting · Protocol Setting (STN-03)
cids: [TI-STN-03-01, TI-STN-03-02, TI-STN-03-01-01, TI-STN-03-02-01, TI-STN-03-01-02, TI-STN-03-01-02-01-V, TI-STN-03-01-02-01-M, TI-STN-03-02-02-V, TI-STN-03-02-02-M, LI-STN-03-01-02-01, LI-STN-03-02-02]
policies: [POL-TST-007]
cid_system:
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4397-17867 (Protocol Setting_tobe(완료))
test: false
basis_start: 2026-12-14 10:55 · history 69ad7783fc
basis: 2026-12-14 15:40 · history 0ea3bdef38
basis_versions:
  rules: CURECA 작업규칙 @2026-12-14 11:16
  policy: CURECA 정책서 @2026-12-14 15:07
  glossary: 기준데이터 @2026-12-14 15:02
  screens: 화면 정의서 @2026-12-14 15:14
  common_ux: Common UX (common-ux/comm-index.md) @2026-12-14 10:08
started: 2026-12-14
---
# 작업 기록: Protocol Setting Tobe 화면을 Tobe · UI 대조 확정(R034)에 맞게 고침

## 단계

| 단계 | 끝낸 날 | 마침 점검 | 남긴 것 |
| --- | --- | --- | --- |
| 1. 시작 · 요건 정의 | 2026-12-14 | 요청자 확인 (2026-12-14) | 겹치는 다른 작업: 없음 |
| 2. 근거 · 분석 | 2026-12-14 | 요청자 확인 (2026-12-14) | DS-0065 · DS-0066 결정 |
| 3. 화면 설계 | 2026-12-14 | 기계 검사 통과 (2026-12-14) | 화면 11개 (T 9 · L 2), 사용자 확인 목록 질문 대기 2 · 변경 확인 13. 용어 점검: 새로 바꾼 말 없음 |
| 4. 수정 · 확인 | 2026-12-14 | 통과 (2026-12-14) | UX 확정 (2026-12-14, C16 고친 뒤 다시 확정 2026-12-14 요청자 확인 12) · Ver 2.1.21 (Date 2026.12.15) · UI 확정 (2026-12-14, 고객 UI 검토에서 바뀐 것 없음 — 요청자 확인 14) · CID-복제본 11개 지움 |
| 5. 완료 | 2026-12-14 | 통과 (2026-12-14) | 바뀌어 반영 (요건 12: View Plate 7도 N/A, 요청자 확인 5 · DS-0066) |

이어서 작업할 곳: 5단계 · 끝남 (2026-12-14)

## 요청
Workbench R035 (하승현, 2026-12-14). 「화면 수정 진행해」 — 처음 글은 4단계부터였으나 답(2026-12-14 10:50)으로 「R034 요청 글로 1단계부터 진행」. 고칠 내용은 R034(Tobe · UI · 언어셋 문구 비교, 2026-12-14 하승현 확정 답 Q1 ~ Q49) 답변의 [요청 글] 11줄. 언어셋 DB는 R034에서 이미 반영함(`language-set/db/setting-protocol.md` · `db/history.md`).
공유 파일 없음 (R034 [대상]: Tobe = 작업방 Protocol Setting_tobe(완료) node 6048-45749, UI 파일 링크).

## 요건 목록

### 요건 1. Extraction Protocol 검색 영역의 [Reset] 버튼을 없앰
- 요청 상태: 최초
- 경로 분기 기준 (근거) · 읽는 강도: 2 화면 구성이 바뀜 (요소가 없어짐, 검색 동작은 그대로) · 그 요소만
- 지나가는 단계: 1 → 2 → 3 → 4 → 5
- UI 작업: 대상 (버튼이 없어짐) — 확정 (2026-12-14, 하승현, 요청자 확인 8)

| 대상 화면 | 케이스 | 작업 대상 | 근거 |
| --- | --- | --- | --- |
| Extraction Protocol (TI-STN-03-02) | 1 | O | |
| Extraction Protocol (LI-STN-03-02) | 1 | X | 짝 화면 · 고치지 않음 (L-IOS에는 [Reset]이 없음) |

### 요건 2. 목록 · 팝업 개수 표기를 Items {N} → {N} of {M} Items로
- 요청 상태: 최초
- 경로 분기 기준 (근거) · 읽는 강도: 5 공통 기준을 화면에 맞춤 (Common UX COMM-5-g에 `{N} of {M} Items` 표기가 이미 있음) · 기준 문서
- 지나가는 단계: 1 → 2 → 3 → 4 → 5
- UI 작업: 대상 (화면 표기 글자가 바뀜) — 확정 (2026-12-14, 하승현, 요청자 확인 8)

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
- UI 작업: 대상 (배치 · 화면 표기 글자가 바뀜) — 확정 (2026-12-14, 하승현, 요청자 확인 8)

| 대상 화면 | 케이스 | 작업 대상 | 근거 |
| --- | --- | --- | --- |
| Pre-Treatment Protocol (TI-STN-03-01) | 1 | O | |
| Extraction Protocol (TI-STN-03-02) | 1 | O | |
| Pre-Treatment Protocol (LI-STN-03-01) · Extraction Protocol (LI-STN-03-02) | 1 | X | 짝 화면 · 고치지 않음 (L-IOS에는 노출 개수 드롭다운이 없음) |

### 요건 4. 목록 표 머리 맨 오른쪽(상세 화면 이동 열)에 Details를 넣음
- 요청 상태: 최초
- 경로 분기 기준 (근거) · 읽는 강도: 2 화면 구성이 바뀜 (표 머리 글자가 생김, 이동 동작은 그대로) · 그 요소만
- 지나가는 단계: 1 → 2 → 3 → 4 → 5
- UI 작업: 대상 (화면 표기 글자가 생김) — 확정 (2026-12-14, 하승현, 요청자 확인 8)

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
- UI 작업: 대상 (화면 표기 글자가 바뀜) — 확정 (2026-12-14, 하승현, 요청자 확인 8)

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
- UI 작업: 대상 (요소가 없어짐) — 확정 (2026-12-14, 하승현, 요청자 확인 8)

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
- UI 작업: 대상 (요소가 없어짐) — 확정 (2026-12-14, 하승현, 요청자 확인 8)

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
- UI 작업: 대상 (요소가 없어짐) — 확정 (2026-12-14, 하승현, 요청자 확인 8)

| 대상 화면 | 케이스 | 작업 대상 | 근거 |
| --- | --- | --- | --- |
| Protocol Details (View) (TI-STN-03-01-02-01-V) | 1 | O | |
| Protocol Details (Modify) (TI-STN-03-01-02-01-M) | 1 | O | |
| Protocol Details (LI-STN-03-01-02-01) | 1 | X | 짝 화면 · 고치지 않음 (R034 언어셋 확정에서 `Information` LID-STN-481은 L 화면만 남김) |

### 요건 9. Process Guide 범위 뒤 단위 (sec) (RCF) (ºC)를 없앰 (예: 0 ~ 3,600 (sec) → 0 ~ 3,600)
- 요청 상태: 최초
- 경로 분기 기준 (근거) · 읽는 강도: 1 글자 · 표기만 (범위 표기만 바뀜, 항목 이름표의 단위는 그대로) · 가볍게
- 지나가는 단계: 1 → 2 → 3 → 4 → 5
- UI 작업: 대상 (화면 표기 글자가 바뀜) — 확정 (2026-12-14, 하승현, 요청자 확인 8)

| 대상 화면 | 케이스 | 작업 대상 | 근거 |
| --- | --- | --- | --- |
| Protocol Details (View) (TI-STN-03-01-02-01-V) | 1 | O | |
| Protocol Details (Modify) (TI-STN-03-01-02-01-M) | 1 | O | |
| Protocol Details (LI-STN-03-01-02-01) | 1 | O | 짝 화면 · 함께 고침 (요청자 답, 2026-12-14) |

### 요건 10. Process Setting 공정 이름표 글자를 바꿈 (View 공정 7 Time (min) → Time / Modify 공정 7 Incubation Time (sec) → Time, 공정 6 이름표는 Heating Temp. 한 줄만)
- 요청 상태: 최초
- 경로 분기 기준 (근거) · 읽는 강도: 1 글자 · 표기만 (이름표 글자만 바뀜) · 가볍게
- 지나가는 단계: 1 → 2 → 3 → 4 → 5
- UI 작업: 대상 (화면 표기 글자가 바뀜) — 확정 (2026-12-14, 하승현, 요청자 확인 8)

| 대상 화면 | 케이스 | 작업 대상 | 근거 |
| --- | --- | --- | --- |
| Protocol Details (View) (TI-STN-03-01-02-01-V) | 1 | O | |
| Protocol Details (Modify) (TI-STN-03-01-02-01-M) | 1 | O | |
| Protocol Details (LI-STN-03-01-02-01) | 1 | O | 짝 화면 · 함께 고침 (요청자 답, 2026-12-14). L 화면 공정 7 `Time (min)` → `Time` |

### 요건 11. Protocol Details (Modify) 공정 이름 칸을 Process 드롭다운 + 「Process 7 Room temp. & Incubation」으로
- 요청 상태: 최초
- 경로 분기 기준 (근거) · 읽는 강도: 3 동작 · 조건 · 값 · 순서가 바뀜 (공정을 드롭다운으로 고름, 목록 값은 Process 1 ~ 8 정의에서 옴) · 정책 전부
- 지나가는 단계: 1 → 2 → 3 → 4 → 5
- UI 작업: 대상 (요소 · 표현이 바뀜) — 확정 (2026-12-14, 하승현, 요청자 확인 8)

| 대상 화면 | 케이스 | 작업 대상 | 근거 |
| --- | --- | --- | --- |
| Protocol Details (Modify) (TI-STN-03-01-02-01-M) | 1 | O | |
| Protocol Details (LI-STN-03-01-02-01) | 1 | X | 짝 화면 · 고치지 않음 (L-IOS는 보기만 함, Modify 없음) |

### 요건 12. Extraction Protocol Setting (View · Modify) Plate 5 · 7 이름 Not Used → N/A (~~View의 Plate 7은 EB~~ 바뀜 (12-14, 하승현, R035 Q5 답: Plate 7도 N/A, View · Modify 같게))
- 요청 상태: 최초
- 경로 분기 기준 (근거) · 읽는 강도: 3 동작 · 조건 · 값 · 순서가 바뀜 (Plate 배치 · 이름은 POL-TST-007이 정함, 정책 값의 표기) · 정책 전부
- 지나가는 단계: 1 → 2 → 3 → 4 → 5
- UI 작업: 대상 (화면 표기 글자가 바뀜) — 확정 (2026-12-14, 하승현, 요청자 확인 8)

| 대상 화면 | 케이스 | 작업 대상 | 근거 |
| --- | --- | --- | --- |
| Extraction Protocol Setting (View) (TI-STN-03-02-02-V) | 1 | O | |
| Extraction Protocol Setting (Modify) (TI-STN-03-02-02-M) | 1 | O | |
| Extraction Protocol Setting (LI-STN-03-02-02) | 1 | O | 짝 화면 · 함께 고침 (요청자 답, 2026-12-14) |

작업이 지나가는 단계: 1 → 2 → 3 → 4 → 5

### 찾았지만 대상 아님

다른 화면 없음 (같은 글자 `Pre-Treatment Protocol Modify` · `Extraction Protocol Modify` · `Pre-Treatment Protocol Setting` · `Extraction Protocol Setting` · 호출 관계 TI-STN-03 CID로 화면 MD를 찾음. 나온 Sample Tracking 화면은 아래 영향 화면)

### 영향 화면

| 화면 (CID) | 작성자 | 영향 (화면 변경 / 디스크립션 변경 / 확인 필요) | 무엇 때문 (요건 번호 · 정책) | 찾은 곳 (1단계 글자 · Common UX 번호 · 호출 관계 / 2단계 정책) | 처리 (반영 대기 항목 ID) |
| --- | --- | --- | --- | --- | --- |
| Protocol Info - Pre-Treatment Protocol (TI-SPT-01-02) | 정다예 | 확인 필요 | 요건 5 (TI-STN-03-01-02 제목 Pre-Treatment Protocol Setting → Pre-Treatment Protocol) | 1단계 글자 · 디스크립션 #3 「Protocol Setting > Pre-Treatment Protocol Setting에서 설정한 정보 노출」 | 만들지 않음 (2026-12-14, 5단계: IA 화면 이름 Pre-Treatment Protocol Setting 그대로라 디스크립션 경로 글은 맞음) |
| Protocol Info - Extraction Protocol (TI-SPT-01-03) | 정다예 | 확인 필요 | 요건 6 (TI-STN-03-02-02 제목 Extraction Protocol Setting 없앰) | 1단계 글자 · 디스크립션 #3 「Protocol Setting > Extraction Protocol Setting에서 설정한 정보 노출」 | 만들지 않음 (2026-12-14, 5단계: IA 화면 이름 Extraction Protocol Setting 그대로라 디스크립션 경로 글은 맞음) |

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
| 1 | 4. 요청과 기존 화면이 맞지 않는 곳: 경로 표시(Breadcrumb)를 없애면 상위 화면(TI-STN-03-01 · TI-STN-03-02)으로 돌아가는 길이 디스크립션에 남지 않음 (COMM-5-b) | TI-STN-03-01-02 #7 · TI-STN-03-02-02-V #5 · TI-STN-03-02-02-M #5 | 2단계 | Q1 |
| 2 | 4. 요청과 기존 화면이 맞지 않는 곳: View의 Plate 7 이름을 EB로 하라는 요청이 POL-TST-007 Plate 배치(Plate 6 EB, Plate 7 Not Used)와 다름 | TI-STN-03-02-02-V #2 | 2단계 | DS-0066 (요청자 확인 5) |
| 3 | 1. 기능 정의가 안 된 요소: Process 드롭다운에서 공정을 바꾸면 값(Parameter)이 어떻게 되는지 디스크립션에 없음 (3-3 [Add]의 값 출력 규칙만 있음) | TI-STN-03-01-02-01-M #3 · #3-3 | 3단계 질문 대기 | Q2 |
| 4 | 5. 대상 화면에서 찾은 고칠 점: 화면 MD 「화면 표기 글자」 표가 R034 언어셋 확정과 다름 (`{n} items` LID-IVT-151 삭제됨, `Pre-Treatment Protocol Modify` LID-STN-464 · `Extraction Protocol Modify` LID-STN-473 삭제됨, `Items` → `{N} of {M} Items` LID-EVT-044) | TI-STN-03-01 · 03-02 · 03-01-01 · 03-02-01 · 03-01-02 | 3단계 | 3단계로 (근거: language-set/db/setting-protocol.md R034 줄) |
| 5 | 1. 기능 정의가 안 된 요소: 개수 표기 `{N} of {M} Items`의 N(지금 쪽에 보이는 개수)과 M(전체 개수)이 디스크립션 「Items 개수」 정의에 없음 (지금은 「모든 항목 개수 총합」만) | TI-STN-03-01 #3 · 03-02 #3 · 03-01-01 #1 · 03-02-01 #1 · 03-01-02 #6 | 3단계 | 근거로 풀림 (COMM-5-g Type 1 번호 1: `{노출 개수} of {전체 개수} Items`, 검색 조건 변경 시 즉시 업데이트) |

| 6 | 5. 대상 화면에서 찾은 고칠 점 (4단계 C16): 짝 화면 LI-STN-03-01 · LI-STN-03-02 · LI-STN-03-01-02(작업 대상 X)에도 `Modified By`가 남음. 요청자 확인 10의 답은 이번에 고친 화면 11개만이라 고치지 않음 | LI-STN-03-01 · LI-STN-03-02 · LI-STN-03-01-02 · LID-STN-009 | 5단계 (언어셋 표기 규칙 반영 때 반영 대기 항목으로) |

## 대상 화면의 반영 대기 항목

대상 화면에 `대기` 항목 없음 (`pending/open.md`에 TI-STN-03 · LI-STN-03 줄 없음)

## 근거

### 읽은 자료 목록

| 요건 | 종류 | 자료 (ID · 파일) | 연결 근거 (왜 이 요건과 관련 있나) | 설계에 씀 (O / -) | 쓰는 화면 · 요소 | 설계에 쓸 규칙 (번호 · 문장, `-`면 쓰지 않는 이유) |
| --- | --- | --- | --- | --- | --- | --- |
| 2 · 3 | Common UX | COMM-5-g Data Table Type 1 | 바뀐 기준이 정의된 곳 (요건 2 · 3, 경로 5) | O | TI-STN-03-01 · 03-02 개수 · 노출 개수 드롭다운, TI-STN-03-01-01 · 03-02-01 · 03-01-02 개수 | 번호 1 Items: 「T-IOS: `{노출 개수} of {전체 개수} Items` 한 줄 (예: 10 of 638 Items), 검색 조건 변경 시 즉시 업데이트」 / 번호 2 노출 개수 드롭다운(T-IOS만): 「Default 10 (10·30·50·100, 숫자만), 선택 시 해당 개수로 즉시 업데이트, 1페이지로 이동」 / 컴포넌트: 「드롭다운은 개수 글자(`of {전체 개수} Items`) 왼쪽, 같은 줄」 |
| 2 · 3 | 정책 | POL-TST-006 | 그 기준을 쓰는 정책 (화면 머리말 policies, 규칙 7 개수) | O | 개수 표기의 전체 개수 | 규칙 7: 「Extraction Protocol은 최소 1개, 최대 25개임. Pre-Treatment Protocol은 최대 개수를 두지 않음」 |
| 11 | Common UX (3단계에서 추가) | COMM-5-h Type 1 Basic Dropdown | 요건 11 Process 드롭다운을 그릴 Type | O | TI-STN-03-01-02-01-M #3-6 | 정의: 「목록을 열어 옵션 하나를 선택하고, 선택한 값만 필드에 보여 주는 드롭다운」 / 컴포넌트: Dropdown, Type=Basic · Size(L / M) · Label Position |
| 7 | Common UX | COMM-5-b Breadcrumb | 없애는 요소의 정의 | O | TI-STN-03-01-02 · 03-02-02-V · -M 경로 표시 | 정의: 「현재 위치를 안내하는 탐색 보조 도구로, 상위 계층으로 이동할 수 있는 경로 제공」, 조건: 「화면 Title 하단에 노출」 → 없애면 상위 이동 방법이 남지 않음 (Q1) |
| 7 · 11 · 12 | 정책 | POL-TST-006 | ① 정책 cids · ② 화면 policies | O | Protocol Setting 화면 전체 | 규칙 1: 「추가(복사)·변경·수정·삭제는 T-IOS에서만 함. L-IOS는 조회만 함」 / 규칙 10: 「Sample Type별 Process는 최소 1개이며, 최대 개수를 두지 않음」 |
| 12 | 정책 | POL-TST-007 | ① 정책 cids · ② 화면 policies | O | TI-STN-03-02-02-V · M, LI-STN-03-02-02 Standby 표 Plate 5 · 7 Name | 규칙 1: 「Plate 1 LB, Plate 2 WB1, Plate 3 WB2, Plate 4 MB, Plate 5 Not Used, Plate 6 EB, Plate 7 Not Used, Plate 8 Tip」 / 규칙 4: 「쓰지 않는 Plate 자리(5, 7)는 빈칸 대신 Not Used로 표시함」 → 요청과 다름 (DS-0065 · DS-0066) |
| 7 · 11 · 12 | 정책 | POL-COM-001 ~ 007 | 공통 정책 (정책 전부) | - | | (플랫폼 · 해상도 · Module · 언어 · 여러 대 · 내보내기 · 실시간 갱신 규칙이라 이 요건에 걸리지 않음) |
| 7 · 11 · 12 | 기준 자료 | policy/permission-matrix.csv Protocol Setting 줄 | ④ POL-TST-006 data | - | | (「T-IOS에서 추가·변경·삭제 / L-IOS는 View」 — 이번 요건으로 바뀌지 않음) |
| 12 | 장비 | policy/modules/ht-extraction.md | ⑤ 화면의 Module (M9600) | - | | (규칙 1 Plate 배치는 POL-TST-007을 가리킴, 정책 결정에 따라 5단계에서 맞춤) |
| 11 | 논의 대상 | DS-0028 (종료) | POL-TST-006 규칙 10의 출처 | - | | (Process 개수 결정, 드롭다운 동작은 정하지 않음) |
| 1 · 4 · 6 · 8 | 정책 | (바뀌는 요소 블록에 정책 ID 없음: TI-STN-03-02 #2-2, TI-STN-03-01 · 03-02 #5-6, TI-STN-03-01-02 #1 · #5, TI-STN-03-02-02-V/M #1 · #4, TI-STN-03-01-02-01-V #4 · -M #1) | ③ 화면 본문 | - | | (정책 ID 없음) |
| 5 · 9 · 10 | 기준데이터 | glossary/terms.csv · language-set/db/setting-protocol.md | 가볍게 (용어 · 언어셋) | O | 제목 · 범위 · 이름표 글자 | 쓰지 않는 표현 없음. 언어셋: Pre-Treatment Protocol LID-STN-002 · Extraction Protocol LID-STN-003 (팝업 · 화면 제목 재사용), Time LID-STN-261, Heating Temp. (R034 확정) |

### 관련 자료 없는 영역 · 요소

| 화면 · 영역 · 요소 | 없는 것 (정책 / 기준데이터) | Common UX Type (COMM 번호 / 없음) | 2단계 처리 (C 번호 · Q 번호 / 3단계 요소 결정으로) |
| --- | --- | --- | --- |
| Protocol Details (Modify) (TI-STN-03-01-02-01-M) Process 드롭다운으로 공정을 바꿀 때 값 | 정책 · 기준데이터 | COMM-5-g (드롭다운 칸 모양만) | Q2 |
| Pre-Treatment Protocol Setting · Extraction Protocol Setting 상위 화면으로 돌아가는 방법 (경로 표시를 없앤 뒤) | 정책 | COMM-5-b | Q1 |

### 대조

| 요건 · 화면 · 요소 | 결과 | 근거 | 다음 |
| --- | --- | --- | --- |
| 요건 2 · TI-STN-03-01 · 03-02 · 03-01-01 · 03-02-01 · 03-01-02 · 개수 표기 | 기존 화면이 정책과 다름 (Common UX) | COMM-5-g 번호 1 | C1 |
| 요건 3 · TI-STN-03-01 · 03-02 · 노출 개수 드롭다운 | 기존 화면이 정책과 다름 (Common UX) | COMM-5-g 번호 2 · 컴포넌트 | C2 |
| 요건 7 · TI-STN-03-01-02 · 03-02-02-V · -M · 경로 표시 | 정책에 없음 (상위 이동 방법) | COMM-5-b 정의 | Q1 |
| 요건 11 · TI-STN-03-01-02-01-M · Process 드롭다운 | 정책에 없음 (공정을 바꿀 때 값) | POL-TST-006 규칙 10 · 디스크립션 #3-3 | Q2 |
| 요건 12 · TI-STN-03-02-02-V · M, LI-STN-03-02-02 · Plate 5 · 7 Name | 정책을 바꿔야 함 | POL-TST-007 규칙 1 · 4 | 정책 수정 범위 1, DS-0065 |
| 요건 12 · TI-STN-03-02-02-V · Plate 7 EB | 정책을 바꿔야 함 → 바꾸지 않음 (DS-0066 결정: Plate 7도 N/A) | POL-TST-007 규칙 1 | 정책 수정 범위 2, DS-0066 |
| 요건 1 · 4 · 5 · 6 · 8 · 9 · 10 | 정책에 있음 (걸린 규칙 없음, 요청대로 그림) | 용어집 · 언어셋 R034 | 3단계 |

### 정책 수정 범위

| # | 바꿈 / 더함 | 정책 ID · 규칙 (또는 기준 자료) | 변경 전 | 변경 후 (안) | 논의 대상 |
| --- | --- | --- | --- | --- | --- |
| 1 | 바꿈 | POL-TST-007 규칙 1 · 4 | Plate 5 Not Used, Plate 7 Not Used / 「쓰지 않는 Plate 자리(5, 7)는 빈칸 대신 Not Used로 표시함」 | Plate 5 N/A, Plate 7 N/A / 「… N/A로 표시함」 | DS-0065 |
| 2 | ~~바꿈~~ 바꾸지 않음 (12-14, 하승현, R035 Q5 답) | POL-TST-007 규칙 1 | Plate 7 Not Used (쓰지 않음) | ~~Plate 7 EB (UI View 예시)~~ Plate 7은 쓰지 않음 그대로, 이름은 1번대로 N/A | DS-0066 |

### 용어 목록

| 원래 표현 | 표준어 | 어디서 | 새 용어면 처리 | 찾은 때 (2단계 / 3단계) |
| --- | --- | --- | --- | --- |
| 없음 | | 요건 1 ~ 12 글자 (Details · N/A · Time · Heating Temp. · Pre-Treatment Protocol · Extraction Protocol · Process) 모두 용어집 · 언어셋에 있음 | | 2단계 |

## 설계

### 화면별 작업
| T · L 한 쌍 | 따른 케이스 | 요건 번호 | 섹션 | 기획 프레임 | 상태 · 케이스 프레임 |
| --- | --- | --- | --- | --- | --- |
| TI-STN-03-01 (L 고치지 않음) | 1 | 2 · 3 · 4 | [4442:10](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4442-10) | [4673:6726](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4673-6726) | 그림 · [Case 4675:24916](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4675-24916) · 복제본 6502:32232 |
| TI-STN-03-02 (L 고치지 않음) | 1 | 1 · 2 · 3 · 4 | [4442:15](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4442-15) | [4673:6200](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4673-6200) | 그림 · [Case 4675:16677](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4675-16677) · 복제본 6502:38519 |
| TI-STN-03-01-01 (단독) | 1 | 2 · 5 | [4442:11](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4442-11) | [4754:7202](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4754-7202) | 그림 · [Case 4755:6581](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4755-6581) · 복제본 6502:32976 |
| TI-STN-03-02-01 (단독) | 1 | 2 · 5 | [4442:16](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4442-16) | [4675:29261](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4675-29261) | 그림 · 케이스 없음 · 복제본 6502:33064 |
| TI-STN-03-01-02 (L 고치지 않음) | 1 | 2 · 4 · 5 · 6 · 7 | [4442:12](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4442-12) | [4754:6709](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4754-6709) | 그림 · 케이스 없음 · 복제본 6502:33152 |
| TI-STN-03-01-02-01-V / LI-STN-03-01-02-01 | 1 | 8 · 9 · 10 (L은 9 · 10) | [4442:13](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4442-13) / [4442:21](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4442-21) | [4675:16018](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4675-16018) / [4675:24605](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4675-24605) | 그림 · 케이스 없음 · 복제본 6502:31980 / 6505:21983 |
| TI-STN-03-01-02-01-M (L은 위 줄) | 1 | 8 · 9 · 10 · 11 | [4442:14](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4442-14) | [4675:27481](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4675-27481) | 그림 · [Case 4754:5282](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4754-5282) · 복제본 6502:35424 |
| TI-STN-03-02-02-V / LI-STN-03-02-02 | 1 | 6 · 7 · 12 (L은 12) | [4442:17](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4442-17) / [4442:23](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4442-23) | [4675:2176](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4675-2176) / [4675:25356](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4675-25356) | 그림 · 케이스 없음 · 복제본 6502:31421 / 6502:37940 |
| TI-STN-03-02-02-M (L은 위 줄) | 1 | 6 · 7 · 12 | [4442:18](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4442-18) | [4675:27849](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4675-27849) | 그림 · [Case 4754:7462](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4754-7462) · 복제본 6502:34228 |

- 작업방 구성(4-5): T 줄 섹션이 길어져 L-IOS 줄(시스템 구분 · 기획 진행 표시 · L 섹션)을 1672px 아래로 옮겨 T · L 줄 사이 2000px, 메뉴 보드 · 차수 보드 높이를 L 줄 아래 끝(13165)까지, 기획 진행 표시 T · L을 `작업 중` · `SB-Update : 2026.12.14 (작업 중)`으로 (2026-12-14)

### 컴포넌트 없이 그린 요소
| 요소 이름 (종류) | 하는 일 | 쓴 곳 (CID · 디스크립션 번호) | 어디서 (후보 ID 또는 작업 기록 · CID / 신규로 만듦 / 기존 화면에서 따옴) | 원본 요약 (기존 화면에서 따옴만: 크기 · 모서리 · 줄 × 칸 · 도형 · 글자 · 인스턴스) | Figma 링크 |
| --- | --- | --- | --- | --- | --- |

### 근거로 풀린 것
| 질문 | 푼 근거 |
| --- | --- |
| 개수 표기 `{N} of {M} Items`의 N · M (뒤 단계용 확인 항목 5) | COMM-5-g Type 1 번호 1 `{노출 개수} of {전체 개수} Items`. 페이지가 없는 Popup · 상세 목록은 모두 불러오므로 N = M (14 of 14 · 25 of 25 · 1,000 of 1,000), 검색 결과 없음 케이스는 0 of 0 |

### 찾은 것
- 규칙에 없어 판단한 곳: 요건 10 「공정 6 이름표는 Heating Temp. 한 줄만」을 이름표 `Heating Temp. (ºC)` → `Heating Temp.`(단위는 입력 필드 안 `(ºC)`)로 읽음 — 언어셋 LID-STN-262 `Heating Temp.`(값 레이블 단위 별도) · LID-STN-502 `(ºC)`(값 뒤 단위)가 R034에서 확정된 것을 근거로 함. Process 6의 Incubation Time (sec) 줄은 그대로 둠
- 규칙에 없어 판단한 곳: 요건 11 Process(Dropdown)은 Process Setting의 모든 행에 둠(공정 이름 칸이 행마다 같은 요소라서), 값은 행의 기존 Process 번호 · 이름
- 규칙에 없어 판단한 곳: 제목처럼 번호가 없는 요소의 변경(C5 · C6)은 사용자 확인 목록 0번 블록에만 둠(라벨 없음)
- 규칙에 없어 판단한 곳 (그리기): `Details`가 상세 이동 열에 들어가지 않아 결정표 3-5 ②로 열을 80px로 넓히고 옆 열을 그만큼 줄임(목록 폭 그대로) — TI-STN-03-02(Copy 열 336 → 335, Case 1 함께) · TI-STN-03-01-02(Modified Date/Time 열 562 → 545)
- 규칙에 없어 판단한 곳 (그리기): 제목 · Breadcrumb를 떼어 빈 틀이 된 화면 머리 왼쪽 틀을 함께 지우고, 이름표를 뗀 Protocol Name 칸은 기존 너비 283 고정 — TI-STN-03-02-02-V · M
- 규칙에 없어 판단한 곳 (그리기): 사용자 확인 라벨을 번호 표시 오른쪽에 두면 글을 가리는 곳은 위 · 왼쪽에 둠(TI-STN-03-01 · 03-02 C1, TI-STN-03-01-01 · 03-02-01 · 03-01-02 C1, TI-STN-03-02-02-V · M C12 · C13). TI-STN-03-01-02-01-M 3-6의 Q2 · C11 라벨은 어느 쪽이든 글을 가려 오른쪽 그대로(드롭다운 글 일부가 라벨 아래)
- 케이스 함께 고침(케이스 1 4-4): C4 Details는 TI-STN-03-01 Case 1 · 3에도, C1 개수 표기는 TI-STN-03-01-01 Case 1 · 2와 TI-STN-03-01 · 03-02 Case 1에도, C10 · C11은 TI-STN-03-01-02-01-M Case 2 · 3에도, C9는 Case 1 e.g 줄에도 반영(사용자 확인 목록 문구에 케이스 적음). TI-STN-03-01 화면 MD 화면 예시 글자 Case 3 줄에 Details를 더함
- 직전 버전 빨간 표시 되돌림: 11개 패널 · TI-STN-03-02-02-M 케이스 프레임의 지난 작업 빨간 글을 검정으로(케이스 1 4-3의 2)
- 규칙에 없어 판단한 곳 (4단계 Q1 답): 뒤로 가기 버튼은 UI 참고 화면(T-IOS-Desgin `Button/Text Button` 왼쪽 화살표 + 글자)과 같게 Common UX COMM-5-c Text Button **Basic** M · Icon=Left · `Arrow/Chevron_Left`로 그림. 가르는 법은 다른 화면으로 가면 Underline이지만 요청자 답 「UI와 동일하게」를 따름. TI-STN-03-01-02는 제목 글자를 지우고 그 자리에 버튼, V · M은 화면 머리 왼쪽(x 249)에 버튼. C15 라벨은 왼쪽이 LNB 로고라 번호 표시 위에 둠
- 표기만 고침: TI-STN-03-01-02-01-M Case 1 설명 `Process number | Process name` → `Process Number | Process Name` (화면 MD대로)

## 질문 대기

| 번호 (Q) | 질문 | 관련된 곳 (CID · 디스크립션 번호) | 논의 대상 | T · L 같음 | 풀린 날 · 어떻게 |
| --- | --- | --- | --- | --- | --- |
| Q1 | 경로 표시(Breadcrumb)를 없앤 뒤 목록 화면(Pre-Treatment Protocol · Extraction Protocol)으로 돌아가는 방법 (COMM-5-b는 Breadcrumb로 상위 이동, 요청은 없앰. 먼저 그림: 요청대로 없애고 GNB · LNB Protocol Setting으로 이동) | TI-STN-03-01-02 #7 · TI-STN-03-02-02-V #5 · TI-STN-03-02-02-M #5 | | X (T만) | 2026-12-14 하승현: UI와 같게 화면 제목 자리에 `< Pre-Treatment Protocol` 뒤로 가기 버튼 → C14 · C15 |
| Q2 | Process 드롭다운으로 공정을 바꿀 때 Parameter 값 (디스크립션은 [Add] 때만 정함. 먼저 그림: [Add]와 같이 그 공정의 Sample별 Default Setting 값, 없으면 최소값) | TI-STN-03-01-02-01-M #3-6 (3단계에서 새 번호) | | X (T만) | 2026-12-14 하승현: 지금 그린 대로 (그 공정의 Sample별 Default Setting 값, 없으면 최소값) |

## 변경 확인

| 번호 (C) | 기존 화면 | 바꿔 그린 것 | 화면 표기 글자 (기존 → 새) | 관련된 곳 (CID · 디스크립션 번호) | 근거 | T · L 같음 | 업데이트 메모 (O / -) | 확인한 날 · 답 (맞음 / 되돌림) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| C1 | Items 1,000 (개수 글 오른쪽 숫자) | 개수 표기를 `{N} of {M} Items` 한 줄로 (COMM-5-g 번호 1) | Items → {N} of {M} Items | TI-STN-03-01 #3 (Case 1 포함) · TI-STN-03-02 #3 (Case 1 포함) · TI-STN-03-01-01 #1 (Case 1 · 2 포함) · TI-STN-03-02-01 #1 · TI-STN-03-01-02 #6 | COMM-5-g, 요건 2 | X (L은 Items 유지) | O | 맞음 (2026-12-14) |
| C2 | 노출 개수 10 items (오른쪽) | 노출 개수 드롭다운을 숫자만(10 · 30 · 50 · 100), 개수 글 왼쪽 같은 줄로 (COMM-5-g 번호 2) | 10 items → 10 | TI-STN-03-01 #3-1 · TI-STN-03-02 #3-1 | COMM-5-g, 요건 3 | X (L에 없음) | O | 맞음 (2026-12-14) |
| C3 | 검색 영역 [Reset] 버튼 | [Reset] 버튼 제거 (디스크립션 빨간 취소선, 화면에서 요소 · 번호 표시 뗌) | Reset → (없음) | TI-STN-03-02 #2-2 (Case 1 조각에 있으면 함께) | 요청 (요건 1) | X (L에 없음) | O | 맞음 (2026-12-14) |
| C4 | 목록 머리 맨 오른쪽(상세 화면 이동 열) 빈칸 | 머리 칸에 Details | (없음) → Details | TI-STN-03-01 #5-6 (Case 1 · 3 포함) · TI-STN-03-02 #5-6 (Case 1 포함) · TI-STN-03-01-02 #5 | 요청 (요건 4) | X (T만) | O | 맞음 (2026-12-14) |
| C5 | Popup · 화면 제목 | 제목 바꿈 | Pre-Treatment Protocol Modify → Pre-Treatment Protocol · Extraction Protocol Modify → Extraction Protocol · Pre-Treatment Protocol Setting → Pre-Treatment Protocol | TI-STN-03-01-01 #0 (제목) · TI-STN-03-02-01 #0 (제목) · TI-STN-03-01-02 #0 (제목) | 요청 (요건 5) | X (T만) | O | 맞음 (2026-12-14) |
| C6 | 화면 제목 Extraction Protocol Setting | 제목 제거 | Extraction Protocol Setting → (없음) | TI-STN-03-02-02-V #0 (제목) · TI-STN-03-02-02-M #0 (제목) | 요청 (요건 6) | X (T만) | O | 맞음 (2026-12-14) |
| C7 | 경로 표시(Breadcrumb) | 제거 (디스크립션 빨간 취소선, 화면에서 요소 · 번호 표시 뗌) | Protocol Setting (경로) → (없음) | TI-STN-03-01-02 #7 · TI-STN-03-02-02-V #5 · TI-STN-03-02-02-M #5 | 요청 (요건 7) | X (T만) | O | 맞음 (2026-12-14) |
| C8 | 영역 제목 Information | 제거 | Information → (없음) | TI-STN-03-01-02-01-V #4 · TI-STN-03-01-02-01-M #1 | 요청 (요건 8) | X (L은 그대로) | O | 맞음 (2026-12-14) |
| C9 | Process Guide 범위 뒤 단위 | 범위 뒤 단위를 뺌 | 0 ~ 3,600 (sec) → 0 ~ 3,600 · 0 ~ 20,000 (RCF) → 0 ~ 20,000 · 35 ~ 100 (ºC) → 35 ~ 100 | TI-STN-03-01-02-01-V #5 · TI-STN-03-01-02-01-M #2 (Case 1 포함) · LI-STN-03-01-02-01 #3 | 요청 (요건 9) | O | O | 맞음 (2026-12-14) |
| C10 | Process Setting 설정 항목 이름 | 이름표 글자 바꿈 | Time (min) → Time (V · L Process 7) · Incubation Time (sec) → Time (M Process 7) · Heating Temp. (ºC) → Heating Temp. (M Process 6) | TI-STN-03-01-02-01-V #6 · TI-STN-03-01-02-01-M #3 · LI-STN-03-01-02-01 #4 | 요청 (요건 10), 언어셋 LID-STN-261 · 262 | O (V · L Process 7 같음) | O | 맞음 (2026-12-14) |
| C11 | 공정 이름 칸 (Process 번호 상자 + 이름 글) | Process(Dropdown) 추가, 값 `Process 7 Room temp. & Incubation` 모양 | (없음) → Process {n} {이름} 한 칸 | TI-STN-03-01-02-01-M #3-6 | 요청 (요건 11), COMM-5-h | X (T만, L은 Modify 없음) | O | 맞음 (2026-12-14) |
| C12 | Plate 5 · 7 Name Not Used | N/A로 바꿈 | Not Used → N/A (Name 칸만, Action은 그대로) | TI-STN-03-02-02-V #2 · TI-STN-03-02-02-M #1 · LI-STN-03-02-02 #2 | 요청 (요건 12), DS-0065 · DS-0066 결정 | O | O | 맞음 (2026-12-14) |
| C13 | 상위 Protocol 정보 Protocol Name 이름표 | 이름표 제거, Protocol명만 노출 | Protocol Name → (없음) | TI-STN-03-01-02 #1 · TI-STN-03-02-02-V #1 · TI-STN-03-02-02-M #4 | 요청 (요건 6) | X (T만) | O | 맞음 (2026-12-14) |
| C14 | 화면 제목 Pre-Treatment Protocol (글자) | 제목 자리를 뒤로 가기 버튼(왼쪽 화살표 + Pre-Treatment Protocol, Text Button Basic M)으로, 선택 시 목록 [TI-STN-03-01]로 이동 | Pre-Treatment Protocol (제목) → < Pre-Treatment Protocol (뒤로 가기 버튼) | TI-STN-03-01-02 #8 | Q1의 답 | X (T만) | O | 맞음 (2026-12-14) |
| C15 | (제목 · 경로 표시 없음, C6 · C7) | 화면 머리 왼쪽에 뒤로 가기 버튼(왼쪽 화살표 + Extraction Protocol), 선택 시 목록 [TI-STN-03-02]로 이동. UI 참고 화면 글자는 `Pre-Treatment Protocol`이지만 돌아가는 화면이 Extraction Protocol이라 그 이름으로 씀 | (없음) → < Extraction Protocol | TI-STN-03-02-02-V #6 · TI-STN-03-02-02-M #6 | Q1의 답, 호출 관계 (TI-STN-03-02 #5-6 → V, V #4 → M) | X (T만) | O | 맞음 (2026-12-14) |
| C16 | 항목명 Modified By (검색 항목 · 목록 머리 · 정보 노출 항목) | 전치사 소문자로 표기 고침 (UX 확정 뒤 수정) | Modified By → Modified by | TI-STN-03-01 #2-1 · 5-3 (Case 1 포함) · TI-STN-03-02 #2-1 · 5-3 (Case 1 포함) · TI-STN-03-01-01 #3 · TI-STN-03-02-01 #3 · TI-STN-03-01-02 #1 · 4 · TI-STN-03-01-02-01-V #4 · TI-STN-03-01-02-01-M #1 · TI-STN-03-02-02-V #1 · TI-STN-03-02-02-M #4 · LI-STN-03-01-02-01 #2 · LI-STN-03-02-02 #1 | 요청자 확인 10의 답, Common UX 가이드 4장 공통 글자 규칙 | O | O | 맞음 (2026-12-14) |

## 검토 질의

## 언어셋

4단계 절차 4 (2026-12-14). 언어셋 DB는 R034에서 이미 화면에 맞춰 둔 줄이 많아 대조가 대부분 `있음`(5단계에서 이미 반영된 줄은 할 일 없음).

| 변경 상태 | CID · 출처 | Language ID | English (변경은 변경 전 → 변경 후) | 번역 대상 (O / - 이유) | 언어셋 DB 대조 |
| --- | --- | --- | --- | --- | --- |
| 변경 | TI-STN-03-01 화면 3 · TI-STN-03-02 화면 3 (Case 1-1 포함) · TI-STN-03-01-01 화면 1 · TI-STN-03-02-01 화면 1 · TI-STN-03-01-02 화면 6 | LID-STN-006 | Items → {N} of {M} Items | O | 있음 (LID-EVT-044) |
| 변경 | TI-STN-03-01-01 화면 제목 | LID-STN-464 | Pre-Treatment Protocol Modify → Pre-Treatment Protocol | O | 있음 (LID-STN-002) |
| 변경 | TI-STN-03-02-01 화면 제목 | LID-STN-473 | Extraction Protocol Modify → Extraction Protocol | O | 있음 (LID-STN-003) |
| 변경 | TI-STN-03-01-02 화면 8 (뒤로 가기 버튼, C5 · C14) | LID-STN-462 | Pre-Treatment Protocol Setting → Pre-Treatment Protocol | O | 있음 (LID-STN-002) |
| 신규 | TI-STN-03-01 화면 5-6 · TI-STN-03-02 화면 5-6 (Case 1-1 포함) · TI-STN-03-01-02 화면 5 | LID-STN-012 | Details | O | 있음 |
| 신규 | TI-STN-03-02-02-V 화면 6 · TI-STN-03-02-02-M 화면 6 (뒤로 가기 버튼, C15) | LID-STN-003 | Extraction Protocol | O | 있음 |
| 신규 | TI-STN-03-01-02-01-V 화면 6 · LI-STN-03-01-02-01 화면 4 (Process 7, 바뀌기 전 `Time (min)`은 메뉴 파일에 없음) · TI-STN-03-01-02-01-M 화면 3 (Process 7, 바뀌기 전 `Incubation Time (sec)`이 화면 2 · 3에 남음) | LID-STN-261 | Time | O | 있음 |
| 신규 | TI-STN-03-01-02-01-M 화면 3 (Process 6, 바뀌기 전 `Heating Temp. (ºC)`이 화면 2에 남음) | LID-STN-262 | Heating Temp. | O | 있음 |
| 신규 | TI-STN-03-02-02-V 화면 2 · TI-STN-03-02-02-M 화면 1 · LI-STN-03-02-02 화면 2 (Plate 5 · 7 Name, 바뀌기 전 `Not Used`가 Action에 남음) | LID-STN-061 | N/A | - (메뉴 파일 줄에 번역 없음, 영어 그대로) | 있음 |
| 제거 | TI-STN-03-01 · TI-STN-03-02 (DB 비고: 노출 개수 Dropdown) | ref: LID-IVT-151 | {n} items | - (제거) | 없음 (R034에서 이미 `삭제`) |
| 제거 | TI-STN-03-02 (DB 비고: 초기화 버튼) | LID-EVT-022 | Reset | - (제거) | 있음 |
| 제거 | TI-STN-03-02-02-V · TI-STN-03-02-02-M (DB 비고: 화면 제목) | LID-STN-463 | Extraction Protocol Setting | - (제거) | 있음 |
| 제거 | TI-STN-03-01-02 · TI-STN-03-02-02-V · TI-STN-03-02-02-M (DB 비고: LNB 서브메뉴 — 이 화면들은 경로 표시 글자, C7) | LID-STN-001 | Protocol Setting | - (제거) | 있음 |
| 제거 | TI-STN-03-01-02-01-V · TI-STN-03-01-02-01-M (DB 비고: 화면 2 / 화면 1 / 화면 4) | LID-STN-481 | Information | - (제거) | 있음 |
| 제거 | TI-STN-03-01-02 · TI-STN-03-02-02-V · TI-STN-03-02-02-M (DB 비고: 테이블 컬럼 값) | LID-STN-007 | Protocol Name | - (제거) | 있음 |
| 제거 | TI-STN-03-01-02-01-V 화면 5 · TI-STN-03-01-02-01-M 화면 2 (Case 1 포함) · LI-STN-03-01-02-01 화면 3 (asis 화면 글자: Process Guide 범위 뒤 단위) | | (sec) · (RCF) | - (제거) | 없음 |
| 제거 | LI-STN-03-01-02-01 화면 3 (asis 화면 글자: Process Guide 범위 뒤 단위. T V · M은 Process Setting에 `(ºC)`가 남아 제거 아님) | LID-STN-502 | (ºC) | - (제거) | 있음 (CID에 이 화면 없음) |
| 변경 | 고친 화면 11개 (TI-STN-03-01 화면 2-1 · 5-3 · TI-STN-03-02 화면 2-1 · 5-3 · TI-STN-03-01-01 · TI-STN-03-02-01 화면 3 · TI-STN-03-01-02 화면 1 · 목록 머리 · TI-STN-03-01-02-01-V 화면 4 · TI-STN-03-01-02-01-M 화면 1 · TI-STN-03-02-02-V 화면 1 · TI-STN-03-02-02-M 화면 4 · LI-STN-03-01-02-01 화면 2 · LI-STN-03-02-02 화면 1, C16) | LID-STN-009 | Modified By → Modified by (표기 규칙) | O | 있음 (LID-STN-009) |
| DB 맞춤 (CID 추가) | LI-STN-03-01-02-01 화면 4 | LID-STN-471 | 1개 (sec) | DB 그대로 | 있음 |
| DB 맞춤 (제거) | TI-STN-03-01-02-01-V · LI-STN-03-01-02-01 (DB 비고: Process setting 값 레이블 단위 별도. V · L Process 6 이름표는 `Heating Temp. (ºC)` 그대로) | LID-STN-262 | Heating Temp. | - (제거) | 있음 |
| DB 맞춤 (제거) | TI-STN-03-01-02-01-V · TI-STN-03-01-02-01-M · LI-STN-03-01-02-01 (같은 비고. 화면 이름표는 `Incubation Time (sec)` 그대로) | LID-STN-263 | Incubation Time | - (제거) | 있음 |

- 바뀌지 않아 ID만 채운 줄: TI-STN-03-01-02-01-V `sec` (LID-STN-471) · `(ºC)` (LID-STN-502), TI-STN-03-01-02-01-M `(ºC)` (LID-STN-502). 화면 MD에 채운 ID: Details (LID-STN-012, T 셋) · M `Heating Temp.` (LID-STN-262) · `Time` (LID-STN-261) · L `sec` (LID-STN-471)
- 줄로 옮기지 않은 것: C11 Process 드롭다운 값 `Process 7 Room temp. & Incubation`은 언어셋 줄 `Process {n}`(LID-STN-026)과 `Room temp. & Incubation`(LID-STN-038)을 띄어쓰기 하나로 이은 글이라 화면 MD 표에 이미 두 줄로 있음(화면 그대로). C14 뒤로 가기 버튼 글자는 제목과 같은 `Pre-Treatment Protocol`(위 변경 줄)
- 공통 글자 규칙(Common UX 가이드 4장, 전치사 소문자 2026-12-14)과 다른 화면 글자: 테이블 항목명 `Modified By` (LID-STN-009, 고친 화면 11개 모두) → 요청자 확인 10 답 「규칙대로 고침」으로 화면을 고침(C16), 위 `변경 (표기 규칙)` 줄. LID-STN-009는 Run · Sample Tracking `ref` 줄과 이번에 고치지 않은 Protocol Setting 화면(LI-STN-03-01 · LI-STN-03-02 · LI-STN-03-01-02)도 써서 5단계에서 그 화면들은 반영 대기로 남김(`language-set/README.md` 표기 규칙 줄). 그 밖 줄은 규칙대로이거나 규칙을 적용하지 않는 글자(검체 타입 · 공정 이름 · 단위)로 화면 = DB
- 확인만 함(이번 작업 밖): LID-STN-262 `Heating Temp.` 번역이 IT만 있고 DE · PT · ES · FR은 영어 그대로(AI 번역)

**새로 넣을 줄**: 없음 (대조 `없음`인 줄은 모두 `제거`)

## 요청자 확인

| # | 생긴 날 | 단계 · 절차 (질문 번호 또는 `예외`) | 물은 것 | 관련된 곳 (CID · 디스크립션 번호 · Language ID) | 답을 받을 때까지 둔 모습 (예외 질문만) | 답 (날짜) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 2026-12-14 | 1단계 · 절차 5 (질문 4) | 짝 화면 Protocol Details (LI-STN-03-01-02-01)도 Process Guide 범위 단위 제거(요건 9) · 공정 7 이름표 Time (min) → Time(요건 10)을 같게 고칠지 | LI-STN-03-01-02-01 #3 · #4 | | 함께 고침 (2026-12-14) |
| 2 | 2026-12-14 | 1단계 · 절차 5 (질문 4) | 짝 화면 Extraction Protocol Setting (LI-STN-03-02-02)도 Plate 5 · 7 이름 Not Used → N/A(요건 12)로 같게 고칠지 | LI-STN-03-02-02 #2 | | 함께 고침 (2026-12-14) |
| 3 | 2026-12-14 | 1단계 · 절차 5 (질문 7) | 요건 목록(요건 1 ~ 12)과 흐름(1 → 2 → 3 → 4 → 5)대로 진행하고 2단계로 넘어갈지 | | | 이대로 진행 (2단계로) (2026-12-14) |
| 4 | 2026-12-14 | 2단계 · 절차 6 (질문 1) | POL-TST-007 규칙 1 · 4 쓰지 않는 Plate 5 · 7 이름 Not Used → N/A (이대로 결정 / 논의 중으로 둠) | DS-0065 · TI-STN-03-02-02-V · M · LI-STN-03-02-02 #2 | | 이대로 결정 (N/A로) (2026-12-14) |
| 5 | 2026-12-14 | 2단계 · 절차 6 (질문 1) | POL-TST-007 규칙 1 View Plate 7 이름 (N/A / EB로 배치 바꿈 / 논의 중으로 둠) | DS-0066 · TI-STN-03-02-02-V #2 | | Plate 7도 N/A (View · Modify 같게) (2026-12-14) |
| 6 | 2026-12-14 | 2단계 · 절차 6 (3단계로 넘어갈지) | 근거대로 3단계로 넘어갈지 | | | 넘어감 (2026-12-14) |
| 7 | 2026-12-14 | 4단계 · 절차 3 (언제) | 최종으로 UX 확정을 할지 (확정함 / 아직), 고객 UX 검토 질의가 있으면 함께 | | | 확정함 (2026-12-14) |
| 8 | 2026-12-14 | 4단계 · 절차 3 순서 3 | UI 작업 줄: 요건 1 ~ 12 모두 대상으로 둘지 (Q7 확정일 때) | 요건 1 ~ 12 | | 모두 대상 (2026-12-14) |
| 9 | 2026-12-14 | 4단계 · 절차 3 순서 3 | 이번 작업의 Ver (Q7 확정일 때) | 고친 화면 11개 | | Ver 2.1.21 · 일자 26/12/15 (2026-12-14) |
| 10 | 2026-12-14 | 4단계 · 절차 4 (예외) | 테이블 항목명 `Modified By`가 공통 글자 규칙(전치사 소문자, Common UX 가이드 4장 2026-12-14)과 다름: 규칙대로 `Modified by`로 고칠지 / 지금 그대로 둘지 | 고친 화면 11개 (TI-STN-03-01 #2-1 · 5-3 등) · LID-STN-009 | 화면 · 언어셋 모두 `Modified By` 그대로 | Modified by (규칙대로 고침) (2026-12-14) → C16 |
| 11 | 2026-12-14 | 4단계 · 절차 4 (UI팀에 넘길 것을 보여 줌) | UI팀에 넘길 것 (templates/ui-handover.md) | 고친 화면 11개 | | 보여 줌 (2026-12-14) |
| 12 | 2026-12-14 | 4단계 · 절차 3 "UX 확정 뒤에 고칠 때" | C16을 고친 뒤 최종으로 UX 확정을 다시 할지 (확정함 / 아직) | 고친 화면 11개 | | 확정함 (2026-12-14) |
| 13 | 2026-12-14 | 4단계 · 절차 3 "UX 확정 뒤에 고칠 때" (UI팀에 넘길 것, 바뀐 화면만) | UX 다시 확정 뒤 바뀐 화면만 UI팀에 넘길 것 (templates/ui-handover.md, C16 · LID-STN-009) | 고친 화면 11개 | | 보여 줌 (2026-12-14) |
| 14 | 2026-12-14 | 4단계 · 절차 5 (UI 확정 알림 기다림) | UI팀 작업 · 고객 UI 검토 뒤 UI 확정 알림 · 고객 UI 검토에서 바뀐 것 | 고친 화면 11개 | | UI 확정됨 (고객 UI 검토에서 바뀐 것 없음) (2026-12-14) |

## 이 작업의 논의 대상

| 논의 대상 | 상태 (논의 중 / 결정) | 내용 한 줄 | 5단계 반영 |
| --- | --- | --- | --- |
| DS-0065 | 결정 | M9600 쓰지 않는 Plate 5 · 7 이름 Not Used → N/A (POL-TST-007 규칙 1 · 4) (2026-12-14 하승현) | 정책서 POL-TST-007 규칙 1 · 4 고침, 종료 (2026-12-14) |
| DS-0066 | 결정 | View Plate 7 이름이 EB인지 → EB 아님, Plate 7도 N/A, 배치 그대로 (POL-TST-007 규칙 1) (2026-12-14 하승현) | 정책 문장 그대로 (화면만), 종료 (2026-12-14) |

## 이 작업이 남긴 것

- 다른 화면의 반영 대기 항목: LI-STN-03-01-R02 · LI-STN-03-02-R01 · LI-STN-03-01-02-R02 · LI-RUN-02-01-R10 · TI-SPT-01-02-R07 · LI-SPT-01-02-R06 · TI-SPT-01-03-R06 · LI-SPT-01-03-R05 (점검 발견: Modified By → Modified by, 언어셋 LID-STN-009 표기 규칙 변경의 다른 사용 화면)
- 고친 카탈로그 줄: 없음
