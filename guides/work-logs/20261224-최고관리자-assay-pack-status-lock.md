---undefined 둘 다 반영 (「Assay Pack」 · 「Assay Pack  Setting_asis(완료)」) (2026-12-24) 이번엔 Assay Pack만 (LIS는 반영 대기) (2026-12-24) 이번엔 Assay Pack만 (Tube는 반영 대기) (2026-12-24) 목록 [Import] · [Delete] + 패널 [Active] · [Inactive] · [Save] · [Delete] 모두 Disabled (2026-12-24) 관련 없는 참고만 빼고, 맞는 정책 참고는 둠 (2026-12-24) 바꾸지 않음 (2026-12-24) 안대로 넣음 (2026-12-24) 이대로 진행 (2단계로) (2026-12-24) ||||||||
status: 진행 중            # 진행 중 | 끝남 | 멈춤
requester: 최고관리자
menu: Assay Pack Setting (Setting)
cids: [TI-STN-08, TI-STN-08-P]
policies: [POL-TST-008]
cid_system:
figma: UX AI 작업방 「Assay Pack」 페이지(To-Be 기획 프레임)와 「Assay Pack  Setting_asis(완료)」 페이지 둘 다 (요청자 답 Q1, 2026-12-24)
test: false
basis_start: 2026-12-24 15:10 · history 20374b9a1c
basis:
basis_versions:
  rules:
  policy:
  glossary:
  screens:
  common_ux:
started: 2026-12-24
---
# 작업 기록: 장비 통합 상태가 Not Initialized · Ready일 때만 설정 저장 허용 (디스크립션 보완)

## 단계

| 단계 | 끝낸 날 | 마침 점검 | 남긴 것 |
| --- | --- | --- | --- |
| 1. 시작 · 요건 정의 | 2026-12-24 | 요청자 확인 (2026-12-24) | 겹치는 다른 작업: 없음 |
| 2. 근거 · 분석 | 2026-12-24 | 물을 것 없음 (2026-12-24) | 정책 수정 범위 1은 이미 결정된 DS-0069를 반영하는 것이라 질문 1을 묻지 않음 |
| 3. 화면 설계 | | | |
| 4. 수정 · 확인 | | | |
| 5. 완료 | | | |

멈춤 (2026-12-24 · 최고관리자): 처리함. 반영 대기의 `작업 중` 항목은 모두 `대기`로 되돌림. 다시 하려면 일정/작업 「작업 기록」에서 [다시 시작]

(멈추기 전) 이어서 작업할 곳: 3단계 · [Save]만 막는 조건을 「Assay Pack  Setting_asis(완료)」(3763:95612 · 3763:96123)와 「Assay Pack」(3851:73471) 두 페이지 · 화면 MD(tobe, 요청자 요청으로 asis도)에 넣음. 「Assay Pack」은 요청자가 채팅으로 링크를 주고 시켜 작업 페이지를 바꾸지 않고 고침. 복제본 3개는 요청자 말대로 지움 (2026-12-24). 남은 것: C3 File Name · File Type 글자를 Figma에 넣기 (화면 MD만 고쳐 둠) (다시 읽을 곳: 작업 기록 "변경 확인"). POL-TST-008 규칙 8은 요청자가 먼저 넣으라고 해 정책서에 넣음 (2026-12-24)

## 요청

- Workbench R037 (최고관리자, 2026-12-24 14:48, 페이지 「Assay Pack  Setting_asis(완료)」)
- 요청 글: 저장 정책 - 장비 통합 상태에 따른 설정 변경 정책에 따른 디스크립션 보완
  1) Protocol Setting · Policy Setting · LIS Setting · Tube Setting · Assay Setting은 장비 통합 상태가 Not Initialized 또는 Ready일 때만 설정 변경을 허용(그 밖의 설정 기능은 상태와 관계없이 허용)
  2) 위 설정 기능은 변경이 허용되지 않는 상태에서 UI 입력 컨트롤을 비활성화해 변경을 막음
  - 반영 내역: Not Initialized 또는 Ready일 때만 저장 가능 디스크립션 추가 / 그 밖의 상태에서 설정 저장 버튼 비활성화(Disabled) 디스크립션 추가
  - 디스크립션에 「공통 UX 참고 : COMM-5-m(1/4), 정책 참고 : POL-SMP-007, POL-EQP-003」 같은 것이 들어가지 않게 체크
- 공유 파일 없음

## 요건 목록

### 요건 1. 장비 통합 상태가 Not Initialized 또는 Ready일 때만 설정을 저장(변경)할 수 있음을 디스크립션에 적음
- 요청 상태: 최초
- 경로 분기 기준 (근거) · 읽는 강도: 4 장비 · Alert · 권한 · 상태값에 닿음 (장비 통합 상태값에 따라 저장 허용이 갈림) · 정책 전부 + 장비 · Alert · 권한
- 지나가는 단계: 1 → 2 → 3 → 4 → 5
- UI 작업: 대상 아님 (디스크립션만 더함)

| 대상 화면 | 케이스 | 작업 대상 | 근거 |
| --- | --- | --- | --- |
| Assay Pack Setting (TI-STN-08) | 1 | X | 제외 ([Save]가 없는 화면, 요청자 답 Q10, 2026-12-24) |
| Assay Pack File Details (TI-STN-08-P) | 1 | O | 찾음 · 대상 (#4 [Save]로 Active · Inactive 저장, #4 [Delete]) |
| Import file (TI-STN-08-01) | 1 | X | [TI-STN-08] [Import]가 막히면 열리지 않음. Popup 안은 바뀌지 않음 |
| Assay Pack Setting (LI-STN-08) | 1 | X | 짝 화면 · 고치지 않음 (L-IOS는 조회만, 저장 · 등록 · 삭제 없음) |
| Assay Pack File Details (LI-STN-08-P) | 1 | X | 짝 화면 · 고치지 않음 (L-IOS는 보기만) |
| Policy Setting (TI-STN-01) | 1 | X | 제거 (이미 반영됨: #1 배너 「Not Initialized 또는 Ready일 때 미노출」, 그 밖의 상태에서 (2) ~ (9) 기능 버튼 비활성화) |
| Pre-Treatment Protocol (TI-STN-03-01) · Extraction Protocol (TI-STN-03-02) · Protocol Details (View) (TI-STN-03-01-02-01-V) · Extraction Protocol Setting (View) (TI-STN-03-02-02-V) | 1 | X | 제거 (이미 반영됨: 버튼마다 「Not Initialized 또는 Ready일 때 활성화 / Running · Partial Running · Stopping · Paused · Error · Initializing일 때 비활성화」) |
| Interface Configuration (TI-STN-04-01-T) · Code Mapping (TI-STN-04-02-T) | 1 | X | 이번엔 Assay Pack만, 영향 화면으로 (요청자 답 Q2, 2026-12-24) |
| Tube Setting (TI-SVS-01) · Tube Setting Details (TI-SVS-01-P) | 1 | X | 이번엔 Assay Pack만, 영향 화면으로 (요청자 답 Q3, 2026-12-24) |

### 요건 2. 그 밖의 상태에서는 설정 입력 컨트롤 · 저장 버튼을 비활성화(Disabled)함을 디스크립션에 적음
- 요청 상태: 최초
- 경로 분기 기준 (근거) · 읽는 강도: 4 장비 · Alert · 권한 · 상태값에 닿음 (장비 통합 상태값에 따라 버튼 활성 조건이 바뀜) · 정책 전부 + 장비 · Alert · 권한
- 지나가는 단계: 1 → 2 → 3 → 4 → 5
- UI 작업: 대상 아님 (디스크립션만 더함. Disabled 모양 케이스를 그리게 되면 4단계에서 다시 정함)

| 대상 화면 | 케이스 | 작업 대상 | 근거 |
| --- | --- | --- | --- |
| Assay Pack Setting (TI-STN-08) | 1 | X | 제외 ([Import] · [Delete]는 상태와 관계없이 사용, 요청자 답 Q10으로 Q4를 바꿈, 2026-12-24) |
| Assay Pack File Details (TI-STN-08-P) | 1 | O | 패널 [Save]만 Disabled (요청자 답 Q10으로 Q4를 바꿈, 2026-12-24) |
| Assay Pack Setting (LI-STN-08) · Assay Pack File Details (LI-STN-08-P) | 1 | X | 짝 화면 · 고치지 않음 (L-IOS는 조회만) |
| Policy Setting (TI-STN-01) · Protocol Setting 화면 (TI-STN-03-01 · TI-STN-03-02 · TI-STN-03-01-02-01-V · TI-STN-03-02-02-V) | 1 | X | 제거 (이미 반영됨, 요건 1 표와 같음) |
| Interface Configuration (TI-STN-04-01-T) · Code Mapping (TI-STN-04-02-T) | 1 | X | 이번엔 Assay Pack만, 영향 화면으로 (요청자 답 Q2, 2026-12-24) |
| Tube Setting (TI-SVS-01) · Tube Setting Details (TI-SVS-01-P) | 1 | X | 이번엔 Assay Pack만, 영향 화면으로 (요청자 답 Q3, 2026-12-24) |

작업이 지나가는 단계: 1 → 2 → 3 → 4 → 5

### 찾았지만 대상 아님

다른 화면 없음 (요청 글에 적힌 설정 기능의 화면만 IA로 짚음. 같은 글자 「Not Initialized 또는 Ready」로 찾은 System Setting (TI-STN-02 · LI-STN-02)은 요청 글이 「그 밖의 설정 기능」으로 둔 화면이라 넣지 않음)

### 영향 화면

| 화면 (CID) | 작성자 | 영향 (화면 변경 / 디스크립션 변경 / 확인 필요) | 무엇 때문 (요건 번호 · 정책) | 찾은 곳 (1단계 글자 · Common UX 번호 · 호출 관계 / 2단계 정책) | 처리 (반영 대기 항목 ID) |
| --- | --- | --- | --- | --- | --- |
| Interface Configuration (TI-STN-04-01-T) · Code Mapping (TI-STN-04-02-T) | (화면 MD author) | 디스크립션 변경 | 요건 1 · 2 (요청 글 LIS Setting, 요청자 답 Q2) | 1단계 요청 글 | 완료 때 만듦 |
| Tube Setting (TI-SVS-01) · Tube Setting Details (TI-SVS-01-P) | (화면 MD author) | 디스크립션 변경 | 요건 1 · 2 (요청 글 Tube Setting, 요청자 답 Q3) | 1단계 요청 글 | 완료 때 만듦 |

## 읽은 화면

| 화면 (CID) | 읽은 것 (화면 MD / 기획 프레임 / 케이스 프레임 / 호출 화면) | Figma 링크 |
| --- | --- | --- |
| Assay Pack Setting (TI-STN-08) | 화면 MD (tobe) · 기획 프레임 | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3851-73200 |
| Assay Pack File Details (TI-STN-08-P) | 화면 MD (tobe) · 기획 프레임 | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3851-73470 |
| Import file (TI-STN-08-01) | 화면 MD (tobe, 호출 화면) · 기획 프레임 | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3851-73857 |
| Assay Pack Setting (LI-STN-08) | 화면 MD (tobe, 짝 화면) | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3851-73964 |

## 뒤 단계용 확인 항목(claude)

| # | 무엇 (절차 4번 순서 3 "뒤 단계로 넘김"의 1 ~ 5) | 관련된 곳 (CID · 디스크립션 번호) | 넘기는 곳 (2단계 / 3단계) | 이어진 번호 (Q · C · 논의 대상 ID / 근거로 풀림) |
| --- | --- | --- | --- | --- |
| 1 | 4. 요청과 기존 화면이 맞지 않는 곳: 요청 글의 정책(설정 기능 다섯 곳 저장 제한)이 정책서 어디에 있는지 찾음. Policy · Protocol은 POL-TST-001 · POL-TST-006 규칙 3에 있고, Assay Pack(POL-TST-008) · LIS · Tube에는 있는지 확인 | TI-STN-08 #3 · TI-STN-08-P #4 | 2단계 | 근거로 풀림 (DS-0069 결정, POL-TST-008엔 없어 정책 수정 범위 1) |
| 2 | 5. 대상 화면에서 찾은 고칠 점: 화면 MD 머리말 `figma`가 지금 없는 노드를 가리킴 (TI-STN-08 `3667-11461` → 작업방 「Assay Pack」 페이지 `3851-73200`, TI-STN-08-01 `3667-11463` → `3851-73857`, LI-STN-08 `3667-11468` → `3851-73964`) | TI-STN-08 · TI-STN-08-01 · LI-STN-08 머리말 | 3단계 | |

## 대상 화면의 반영 대기 항목

| 묶음 (근거) | 화면 (CID) | 항목 ID | 변경 전 | 변경 후 | 반영 / 이번엔 안 함 / 제외 (바꾸지 않음) |
| --- | --- | --- | --- | --- | --- |
| 1 Common UX 공통 글자 · 개수 표기 (Common UX 4장 · COMM-5-g) | Assay Pack Setting (TI-STN-08) | TI-STN-08-R01 | 개수 표기 Items {N} + 노출 개수 Dropdown 「10 items」 (Items 오른쪽) | 노출 개수 Dropdown(숫자만, Default 10 · 10/30/50/100)을 왼쪽에 두고 「{N} of {M} Items」 한 줄. 디스크립션 · MD 표기 같이 | 제외 (2026-12-24, 바꾸지 않음) |
| 1 Common UX 공통 글자 · 개수 표기 (Common UX 4장 · COMM-5-g) | Assay Pack Setting (TI-STN-08) | TI-STN-08-R03 | 검색 레이블 · 컬럼명 「File name」 · 「File type」, 기간 Placeholder 「Select Date Range」 | 「File Name」 · 「File Type」 · 「Select date range」 (Language ID 그대로). 화면 MD 「화면 표기 글자」 표와 디스크립션 글자도 같이 | 반영 |

## 근거

**읽은 자료 목록**

| 요건 | 종류 | 자료 (ID · 파일) | 연결 근거 (왜 이 요건과 관련 있나) | 설계에 씀 (O / -) | 쓰는 화면 · 요소 | 설계에 쓸 규칙 (번호 · 문장, `-`면 쓰지 않는 이유) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 · 2 | 논의 대상 | DS-0069 (결정 2026-12-24, 회의록 m20261224-019de6) | 제목 · 결정이 이 요청과 같음 (Assay Setting 포함) | O | Assay Pack Setting (TI-STN-08) #0 · #3, Assay Pack File Details (TI-STN-08-P) #4 | 결정: 「Protocol Setting, Policy Setting, LIS Setting, Tube Setting, Assay Setting은 장비 통합 상태가 Not Initialized 또는 Ready일 때만 설정 변경을 허용하고, 그 밖의 상태에서는 UI 입력 컨트롤(토글 · 버튼 등)을 비활성화해 변경을 막는다. 그 밖의 Setting 메뉴는 장비 통합 상태와 관계없이 설정 변경을 허용한다.」 |
| 1 · 2 | 정책 | POL-TST-008 Assay Pack 관리 | ① 정책 cids · ② 화면 머리말 (TI-STN-08 · TI-STN-08-P) | O | TI-STN-08 #3 [Import] · [Delete], TI-STN-08-P #3 Active · #4 [Delete] · [Save] | 규칙 2 등록([Import]) · 규칙 6 Active · Inactive를 [Save]로 저장 · 규칙 7 삭제. 장비 통합 상태 조건은 없음 → 정책 수정 범위 1 |
| 1 · 2 | 정책 | POL-TST-010 검사 항목과 조합 검사 | ① 정책 cids (TI-STN-08-P) | - | | (검사 항목 값 규칙이라 이 요건에 쓰이지 않음) |
| 1 · 2 | 정책 | POL-TST-001 · POL-TST-006 규칙 3 | DS-0069가 가리킴 (같은 조건의 다른 설정 메뉴) | O | TI-STN-08 · TI-STN-08-P 디스크립션 문장 모양 | POL-TST-006 규칙 3: 「장비 통합 상태가 Not Initialized 또는 Ready일 때만 … 할 수 있음. Running, Partial Running, Stopping, Paused, Error, Initializing일 때는 바꿀 수 없음」 (Protocol 화면 디스크립션 「Not Initialized 또는 Ready일 때 활성화 / Running, Partial Running, Stopping, Paused, Error, Initializing일 때 비활성화」와 같은 모양으로 씀) |
| 1 · 2 | 기준데이터 | `policy/equipment-states.md` 1 · 7절, POL-EQP-001 · 002 | 장비 통합 상태값 | O | 활성화 조건 문장 | 장비 통합 상태: Not Initialized / Initializing / Ready / Running / Partial Running / Stopping / Paused / Error |
| 1 · 2 | 권한 | `policy/permission-matrix.csv` · `client-mode-matrix.csv` Assay Pack Setting | 강도 4 | - | | (Service만 · Main Mode 조회, 이번 요건과 상관없음. 바뀌는 것 없음) |
| 1 · 2 | Alert 카탈로그 | Alert_039 ~ 042 · Confirm_026 · 028 · 029 · 030 · 035 | 강도 4 | - | | (비활성화로 막으므로 새 Alert 없음. DS-0069가 Alert을 정하지 않음) |
| 1 · 2 | 공통 정책 | POL-COM-001 ~ 007 | 강도 4 (공통 정책 전부) | - | | (장비 구성 · 해상도 · 언어 · 파일 형식 등, 이 요건에 걸리는 규칙 없음) |
| 1 · 2 | 논의 대상 | DS-0070 (논의 중) · DS-0071 (결정) | 같은 회의의 설정 저장 이슈 | - | | (대상 cids가 Policy · Protocol Setting뿐이라 Assay Pack에 쓰지 않음) |

**관련 자료 없는 영역 · 요소**

없음

**대조**

| 요건 · 화면 · 요소 | 결과 | 근거 | 다음 |
| --- | --- | --- | --- |
| 요건 1 · 2 · TI-STN-08 #3 [Import] · [Delete] | 정책에 없음 (결정은 있음) | DS-0069 결정, POL-TST-008에 상태 조건 없음 | 정책 수정 범위 1 (DS-0069). 3단계: 활성화 조건에 상태 조건 더함, 정책 참고 POL-TST-008 |
| 요건 1 · 2 · TI-STN-08-P #3 [Active] · [Inactive], #4 [Save] · [Delete] | 정책에 없음 (결정은 있음) | DS-0069 결정 | 정책 수정 범위 1 (DS-0069). 3단계: 활성화 조건에 상태 조건 더함 |

**정책 수정 범위**

| # | 바꿈 / 더함 | 정책 ID · 규칙 (또는 기준 자료) | 변경 전 | 변경 후 (안) | 논의 대상 |
| --- | --- | --- | --- | --- | --- |
| 1 | 더함 | POL-TST-008 규칙 8 | (없음) | 8. Active · Inactive 변경의 저장([Save])은 장비 통합 상태가 Not Initialized 또는 Ready일 때만 할 수 있음. 그 밖의 상태(Initializing, Running, Partial Running, Stopping, Paused, Error)에서는 [Save]를 비활성화함. 등록([Import]) · 삭제([Delete]) · [Active] · [Inactive] 선택은 장비 통합 상태와 관계없음 (DS-0069, 요청자 답 Q10) | DS-0069 (결정 2026-12-24) · 정책서에 넣음 (2026-12-24) |

**용어 목록**

| 원래 표현 | 표준어 | 어디서 | 새 용어면 처리 | 찾은 때 (2단계 / 3단계) |
| --- | --- | --- | --- | --- |
| 없음 (요청 글의 「장비 통합 상태」 · 상태값 이름은 POL-EQP-001 · `equipment-states.md`와 같음) | | 요청 글 | | 2단계 |

## 설계

### 화면별 작업
| T · L 한 쌍 | 따른 케이스 | 요건 번호 | 섹션 | 기획 프레임 | 상태 · 케이스 프레임 |
| --- | --- | --- | --- | --- | --- |
| Assay Pack Setting (TI-STN-08) / L 짝 화면 고치지 않음 | 1 | 1 · 2 | | | Q10으로 제외, 화면 MD · Figma 상태 조건 뺌 (2026-12-24) |
| Assay Pack File Details (TI-STN-08-P) / L 짝 화면 고치지 않음 | 1 | 1 · 2 | | | 화면 MD · Figma(_asis(완료) · Assay Pack 페이지) [Save]만 고침 (2026-12-24) |

### 컴포넌트 없이 그린 요소
| 요소 이름 (종류) | 하는 일 | 쓴 곳 (CID · 디스크립션 번호) | 어디서 (후보 ID 또는 작업 기록 · CID / 신규로 만듦 / 기존 화면에서 따옴) | 원본 요약 (기존 화면에서 따옴만: 크기 · 모서리 · 줄 × 칸 · 도형 · 글자 · 인스턴스) | Figma 링크 |
| --- | --- | --- | --- | --- | --- |

### 근거로 풀린 것
| 질문 | 푼 근거 |
| --- | --- |
| 막을 컨트롤과 상태값 | DS-0069 결정 · 요청자 답 Q4 · `policy/equipment-states.md` 상태값 (문장 모양은 Protocol 화면 디스크립션과 같게) |

### 찾은 것
- 화면 MD를 고치기 전에 직전 버전 빨간 표시를 검정으로 되돌림 (TI-STN-08 3곳 · TI-STN-08-P 7곳)
- 그릴 곳: 작업규칙 4-5는 `{메뉴}_tobe`(이 메뉴는 「Assay Pack」 페이지) 하나에 그리게 하고, 요청자는 「Assay Pack」과 「Assay Pack  Setting_asis(완료)」 둘 다 반영하라고 답함(Q1). Workbench 작업 페이지는 지금 _asis(완료) 하나라 「Assay Pack」을 고치려면 작업 페이지를 바꿔야 함 → 요청자 확인 Q9

## 질문 대기

| 번호 (Q) | 질문 | 관련된 곳 (CID · 디스크립션 번호) | 논의 대상 | T · L 같음 | 풀린 날 · 어떻게 |
| --- | --- | --- | --- | --- | --- |

## 변경 확인

| 번호 (C) | 기존 화면 | 바꿔 그린 것 | 화면 표기 글자 (기존 → 새) | 관련된 곳 (CID · 디스크립션 번호) | 근거 | T · L 같음 | 업데이트 메모 (O / -) | 확인한 날 · 답 (맞음 / 되돌림) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| C1 | [Import]는 늘 활성, [Delete]는 1개 이상 선택 시 활성 | [Import] · [Delete]를 장비 통합 상태가 Not Initialized 또는 Ready일 때만 활성, 그 밖(Initializing, Running, Partial Running, Stopping, Paused, Error)에는 비활성화 | | Assay Pack Setting (TI-STN-08) #0 · #3 | DS-0069 결정 · 요청자 답 Q4 | T만 (L은 조회만) | O | 되돌림 (2026-12-24, Q10) |
| C2 | [Save]는 Active · Inactive를 바꾸면 활성 | 패널 [Save]를 장비 통합 상태가 Not Initialized 또는 Ready일 때만 저장 가능하게 하고, 그 밖의 상태에서는 비활성화(Disabled). 다른 버튼에 더했던 조건은 되돌림 | | Assay Pack File Details (TI-STN-08-P) #4 | 요청자 답 Q10 · DS-0069 | T만 (L은 보기만) | O | 맞음 (2026-12-24, Q10) |
| C3 | File name · File type | 공통 글자 규칙(대소문자 · 마침표) 적용 (반영 대기 TI-STN-08-R03) | File name → File Name · File type → File Type | Assay Pack Setting (TI-STN-08) #1-1 · #4 | Common UX 4장 공통 글자 규칙 | T만 | - | 맞음 (Common UX, 2026-12-24) |

## 검토 질의

## 언어셋

## 요청자 확인

| # | 생긴 날 | 단계 · 절차 (질문 번호 또는 `예외`) | 물은 것 | 관련된 곳 (CID · 디스크립션 번호 · Language ID) | 답을 받을 때까지 둔 모습 (예외 질문만) | 답 (날짜) |
| --- | --- | --- | --- | --- | --- | --- |
| Q1 | 2026-12-24 | 1단계 · 3 (그릴 곳) | 그릴 페이지: Workbench 작업 페이지는 「Assay Pack  Setting_asis(완료)」인데 화면 MD의 To-Be 기획 프레임은 「Assay Pack」 페이지에 있음 | TI-STN-08 · TI-STN-08-P | | 둘 다 반영 (「Assay Pack」 · 「Assay Pack  Setting_asis(완료)」) (2026-12-24) |
| Q2 | 2026-12-24 | 1단계 · 5 | LIS Setting 화면 (Interface Configuration TI-STN-04-01-T · Code Mapping TI-STN-04-02-T)도 이번 작업에 넣을지 | TI-STN-04-01-T · TI-STN-04-02-T | | 이번엔 Assay Pack만 (LIS는 반영 대기) (2026-12-24) |
| Q3 | 2026-12-24 | 1단계 · 5 | Tube Setting 화면 (TI-SVS-01 · TI-SVS-01-P)도 이번 작업에 넣을지 | TI-SVS-01 · TI-SVS-01-P | | 이번엔 Assay Pack만 (Tube는 반영 대기) (2026-12-24) |
| Q4 | 2026-12-24 | 1단계 · 예외 (요청자만 알 수 있음) | Assay Pack Setting에서 막을 컨트롤 범위 | TI-STN-08 #3 · TI-STN-08-P #4 | | 목록 [Import] · [Delete] + 패널 [Active] · [Inactive] · [Save] · [Delete] 모두 Disabled (2026-12-24) |
| Q5 | 2026-12-24 | 1단계 · 예외 (요청자만 알 수 있음) | 「공통 UX 참고 · 정책 참고」 줄을 어떻게 둘지 | 더하는 디스크립션 | | 관련 없는 참고만 빼고, 맞는 정책 참고는 둠 (2026-12-24) |
| Q6 | 2026-12-24 | 1단계 · 6 | 반영 대기 TI-STN-08-R01 (개수 표기) | TI-STN-08 #2 | | 바꾸지 않음 (2026-12-24) |
| Q7 | 2026-12-24 | 1단계 · 6 | 반영 대기 TI-STN-08-R03 (File Name · File Type 대소문자) | TI-STN-08 #1-1 · #1-2 · #4 | | 안대로 넣음 (2026-12-24) |
| Q9 | 2026-12-24 | 3단계 · 예외 | Workbench 작업 페이지를 「Assay Pack」으로 바꿔 To-Be 기획 프레임을 먼저 고치고, 이어서 _asis(완료) 페이지로 바꿔 같은 내용을 반영해도 되는지 | TI-STN-08 · TI-STN-08-P | 화면 MD만 고치고 Figma는 그리지 않음 | _asis(완료) 페이지 그대로 - 먼저 이 페이지부터 (2026-12-24) |
| Q8 | 2026-12-24 | 1단계 · 7 | 요건 목록과 흐름대로 진행할지 (2단계로 넘어갈지 함께) | - | | 이대로 진행 (2단계로) (2026-12-24) |
| Q10 | 2026-12-24 | 3단계 · 요청자가 바꿈 (채팅) | 장비 통합 상태로 막을 버튼 범위 (Q4 답을 바꿈) | TI-STN-08 #3 · TI-STN-08-P #1 · #3 · #4 | | [Save]만 막기. [Import] · [Delete] · [Active] · [Inactive]는 상태와 관계없이 사용 (2026-12-24) |

## 이 작업의 논의 대상

| 논의 대상 | 상태 (논의 중 / 결정) | 내용 한 줄 | 5단계 반영 |
| --- | --- | --- | --- |
| DS-0069 | 결정 | 설정 메뉴 다섯 곳은 장비 통합 상태가 Not Initialized · Ready일 때만 변경, 그 밖에는 컨트롤 비활성화 (이 작업은 Assay Pack Setting · POL-TST-008 규칙 8, LIS · Tube는 영향 화면) | |

## 이 작업이 남긴 것

- 다른 화면의 반영 대기 항목:
- 고친 카탈로그 줄:
