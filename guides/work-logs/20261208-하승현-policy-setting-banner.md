---
status: 진행 중            # 진행 중 | 끝남 | 멈춤
requester: 하승현
menu: Setting · Policy Setting (STN-01)
cids: [TI-STN-01]
policies: []
cid_system:
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3741-13057 (UX AI TEST 「Policy Setting_tobe(작업중)」 페이지, Figma에서 지금 이름은 「Policy Setting_tobe(완료)」 · 같은 페이지 3741:13057)
test: false
basis_start: 2026-12-08 13:35 · history c44c57551
basis:
basis_versions:
  rules:
  policy:
  glossary:
  screens:
  common_ux:
started: 2026-12-08
---
# 작업 기록: Policy Setting (TI-STN-01) #1 검사 정책 설정 배너의 겹친 노출 조건 하나 삭제

## 단계

| 단계 | 끝낸 날 | 마침 점검 | 남긴 것 |
| --- | --- | --- | --- |
| 1. 시작 · 요건 정의 | 2026-12-08 | 요청자 확인 (2026-12-08) | 겹치는 다른 작업: 없음 |
| 2. 근거 · 분석 | 2026-12-08 | 물을 것 없음 | |
| 3. 화면 설계 | 2026-12-08 | 기계 검사 통과 (2026-12-08) | |
| 4. 수정 · 확인 | | | |
| 5. 완료 | | | |

이어서 작업할 곳: 3단계 · 시작 (2단계 마침, 물을 것 없음 — 정책에 있음 POL-TST-001 규칙 3)

## 요청

- 요청 글: "WBAH-R027 > TI-STN-01 > 1번 디스크립션에 노출조건 2개가 동일해. 하나 삭제해줘."
- 출처: Workbench 요청 R028 (WBAH-R028, 하승현, 2026-12-08 13:30). 요청 페이지 「Policy Setting_tobe(작업중)」. WBAH-R027은 끝난 작업 `20261203-하승현-policy-setting`을 확인한 요청(질문, 화면 변경 없음)
- 공유 파일 없음

## 요건 목록

### 요건 1. Policy Setting (TI-STN-01) #1 검사 정책 설정 배너의 노출 조건 두 줄 가운데 하나를 지움
- 요청 상태: 최초
- 남길 줄: 미노출 쪽 「장비 통합 상태가 Not Initialized 또는 Ready일 때 미노출」 (요청자 확인 #1, 2026-12-08). 지울 줄: 「장비 통합 상태가 Not Initialized 또는 Ready가 아닐 때 노출」
- 경로 분기 기준 (근거) · 읽는 강도: 4 장비 · Alert · 권한 · 상태값에 닿음 (디스크립션 글만 정리하고 뜻은 그대로이나, 배너가 장비 통합 상태(Not Initialized · Ready)에 따라 노출되는 요소라 "겉모습보다 이어진 것을 봄" 규칙으로 무거운 쪽을 고름. 가볍게(1 글자 · 표기만)로 바꾸는 것은 요청자가 정함) · 정책 전부 + 장비 · Alert · 권한
- 지나가는 단계: 1 → 2 → 3 → 4 → 5
- UI 작업: 대상 아님 (디스크립션만 바뀜)

| 대상 화면 | 케이스 | 작업 대상 | 근거 |
| --- | --- | --- | --- |
| Policy Setting (TI-STN-01) | 1 | O | |
| Policy Setting (LI-STN-01) | 1 | X | 짝 화면 · 고치지 않음 (LI-STN-01 #1에는 노출 조건이 없음 — 그 기능이 T-IOS에만 있음) |

작업이 지나가는 단계: 1 → 2 → 3 → 4 → 5

### 찾았지만 대상 아님

| 찾은 화면 (CID) | 찾은 법 (말 · 번호 · CID) | 대상이 아닌 이유 |
| --- | --- | --- |
| Protocol Setting 화면들 (TI-STN-03-01 · TI-STN-03-02 · TI-STN-03-01-02-01-V · TI-STN-03-02-02-V) | 같은 글자 「장비 통합 상태가 Not Initialized 또는 Ready일 때」 | 버튼 활성화 조건이고, 노출 조건이 겹쳐 적힌 곳이 없음 (디스크립션 확인) |

### 영향 화면

없음 — 같은 글자 · Common UX 번호(COMM-5-i) · 호출 관계로 찾았으나 다른 메뉴에서 맞춰 고칠 화면이 없음

## 읽은 화면

| 화면 (CID) | 읽은 것 (화면 MD / 기획 프레임 / 케이스 프레임 / 호출 화면) | Figma 링크 |
| --- | --- | --- |
| Policy Setting (TI-STN-01) | 화면 MD (tobe), 기획 프레임 #1 디스크립션 (Description 1 `5186:21261`) | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5180-27747 |
| Policy Setting (LI-STN-01) | 화면 MD (tobe, 짝 화면 판단) | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5082-15 |

- TI-STN-01 #1 지금 글(화면 MD · Figma 같음): `Default : 항상 노출`(빨간 취소선) / 노출 조건 「장비 통합 상태가 Not Initialized 또는 Ready가 아닐 때 노출」 · 「장비 통합 상태가 Not Initialized 또는 Ready일 때 미노출」 (두 줄 모두 빨간 글씨, 앞 작업 `20261203-하승현-policy-setting`에서 더함) / 동작 「… 아닐 때 (2) ~ (9) 기능 버튼 모두 비활성화」
- 두 줄은 같은 조건을 노출 쪽 · 미노출 쪽에서 적은 것이라 뜻이 겹침

## 뒤 단계용 확인 항목(claude)

없음

## 대상 화면의 반영 대기 항목

대상 화면에 `대기` 항목 없음 (`pending/open.md`에 TI-STN-01 · LI-STN-01 줄 없음)

## 근거

**읽은 자료 목록**

| 요건 | 종류 | 자료 (ID · 파일) | 연결 근거 (왜 이 요건과 관련 있나) | 설계에 씀 (O / -) | 쓰는 화면 · 요소 | 설계에 쓸 규칙 (번호 · 문장, `-`면 쓰지 않는 이유) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 정책 | POL-TST-001 | 정책 `cids` · 화면 머리말 `policies` · #1 정책 참고 | O | Policy Setting (TI-STN-01) #1 검사 정책 설정 배너 | 규칙 3: "장비 통합 상태가 Not Initialized 또는 Ready일 때만 Policy Setting의 기능 버튼이 활성화됨. 그 밖의 상태에서는 화면 위 안내 배너를 보여 주고 기능 버튼을 비활성화함." |
| 1 | 정책 | POL-TST-002 · 003 · 004 · 005 | 정책 `cids` · 화면 머리말 `policies` | - | | (Cut-off Time · Cost Setting · 추출 장치 할당 · 추출 Module 규칙이라 #1 배너에 쓰이지 않음) |
| 1 | 정책 | POL-ACC-001 | 화면 머리말 `policies` | - | | (User Type별 노출 규칙이라 #1에 쓰이지 않음) |
| 1 | 정책 | POL-SMP-011 | 정책 `cids` | - | | (DWP 배치 규칙이라 #1에 쓰이지 않음) |
| 1 | 정책 | POL-COM-001 ~ 007 | 공통 정책 전부 | - | | (#1 배너 노출 조건에 걸리는 규칙 없음) |
| 1 | 정책 | POL-EQP-001 · 002 | 장비 통합 상태에 닿는 요건 | O | Policy Setting (TI-STN-01) #1 상태값 표기 | POL-EQP-001 규칙 2: "상태값을 화면이나 문서에 쓸 때는 어느 단계의 상태인지 함께 밝힘" (남는 줄이 「장비 통합 상태가 …」로 단계를 밝힘). POL-EQP-002는 전환 조건이라 쓰이지 않음 |
| 1 | 기준 자료 | `policy/equipment-states.md` 2절 · 7절 | 장비 통합 상태에 닿는 요건 | O | Policy Setting (TI-STN-01) #1 | 7절: "검사 정책 설정 배너의 기능 버튼 — Not Initialized, Ready가 아니면 비활성" (2절 Not Initialized 줄: Run · Quick Start만 막고 그 밖은 사용 가능 — DS-0026와 같아 배너 조건과 부딪치지 않음) |
| 1 | 기준 자료 | `glossary/status-values.csv` | 상태값 표기 | O | Policy Setting (TI-STN-01) #1 | 장비 통합 상태 UI 표기 `Not Initialized` · `Ready` |
| 1 | 기준 자료 | Alert 카탈로그 Alert_046 · Confirm_010 · Confirm_016, Toast 카탈로그 | 화면 MD Alert · Confirm 표 | - | | (#1 배너는 Alert을 띄우지 않음) |
| 1 | 기준 자료 | `policy/permission-matrix.csv` · `client-mode-matrix.csv` Policy Setting 줄 | 권한 · 모드 | - | | (#1 노출 조건은 User Type · L-IOS Client Mode와 상관없음) |
| 1 | 논의 대상 | DS-0001 · DS-0024 · DS-0026 | Policy Setting · POL-TST-001 · Not Initialized가 걸림 | - | | (모두 `종료`, #1 배너 노출 조건을 바꾸지 않음) |

- basis(2026-12-08 12:50) 뒤 바뀐 정책 · 기준데이터 · 반영 대기: POL-ACC-002 · POL-ACC-006, DS-0052 ~ 0054, `pending/` 다른 화면 줄 — 이 요건에 걸린 것 없음

**관련 자료 없는 영역 · 요소**

없음

**대조**

| 요건 · 화면 · 요소 | 결과 | 근거 | 다음 |
| --- | --- | --- | --- |
| 요건 1 · Policy Setting (TI-STN-01) #1 노출 조건 (미노출 쪽만 남김) | 정책에 있음 | POL-TST-001 규칙 3 · `equipment-states.md` 7절. 남는 줄 「장비 통합 상태가 Not Initialized 또는 Ready일 때 미노출」은 규칙 3과 뜻이 같음 | 3단계에서 노출 쪽 줄을 지움. 디스크립션 끝 정책 참고 POL-TST-001 그대로 |

**정책 수정 범위**

없음

**용어 목록**

| 원래 표현 | 표준어 | 어디서 | 새 용어면 처리 | 찾은 때 (2단계 / 3단계) |
| --- | --- | --- | --- | --- |
| 없음 (「장비 통합 상태」 · 「미노출」 · `Not Initialized` · `Ready` 모두 표준어) | | TI-STN-01 #1 | | 2단계 |

## 설계

### 화면별 작업
| T · L 한 쌍 | 따른 케이스 | 요건 번호 | 섹션 | 기획 프레임 | 상태 · 케이스 프레임 |
| --- | --- | --- | --- | --- | --- |
| Policy Setting (TI-STN-01) / (LI-STN-01 작업 대상 X) | 1 | 1 | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5082-6 | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5180-27747 | 고침 (#1 패널만). 케이스 프레임 `5182:1013` 고칠 것 없음 (#1 케이스 없음). 복제본 `TI-STN-01-복제본` https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5506-2069 |

### 컴포넌트 없이 그린 요소
| 요소 이름 (종류) | 하는 일 | 쓴 곳 (CID · 디스크립션 번호) | 어디서 (후보 ID 또는 작업 기록 · CID / 신규로 만듦 / 기존 화면에서 따옴) | 원본 요약 (기존 화면에서 따옴만: 크기 · 모서리 · 줄 × 칸 · 도형 · 글자 · 인스턴스) | Figma 링크 |
| --- | --- | --- | --- | --- | --- |
| 없음 | | | | | |

### 근거로 풀린 것
| 질문 | 푼 근거 |
| --- | --- |
| 없음 | |

### 찾은 것
- 직전 버전(작업 `20261203-하승현-policy-setting`)의 빨간 표시를 화면 MD · 패널에서 검정으로 되돌림(빨간 취소선은 검은 취소선, 코드는 파란색). 패널 7개 디스크립션 글 상자(#1 · 5 · 6-1 · 6-2 · 7 · 8 · 9)
- 복제본이 섹션을 늘려 T-IOS 줄과 L-IOS 줄 사이가 106px가 되어, L-IOS 줄(시스템 구분 표시 · 기획 진행 표시 · LI-STN-01 · 01-02 · 01-04 섹션)을 1894px 내리고 메뉴 보드 · 차수 보드 높이를 11434로 맞춤(`flow/3-design.md` 4-5)
- 사용자 확인 라벨 C1: #1 번호 표시 오른쪽 · 왼쪽 · 위는 글자(배너 문구 · LNB · 화면 제목)를 가려 아래에 둠
- 규칙에 없어 판단한 곳: 패널 화면 정보 Date · 작성자(2026.06.15 · BREX)는 바꾸지 않음. 케이스 1은 Date = 작성일 · 작성자 = 요청자이나, 같은 화면의 화면 정보를 바꾸지 않기로 한 요청자 답(작업 `20261203-하승현-policy-setting` 요청자 확인 #18, TI-STN-01-R06 제외)을 따름

## 질문 대기

| 번호 (Q) | 질문 | 관련된 곳 (CID · 디스크립션 번호) | 논의 대상 | T · L 같음 | 풀린 날 · 어떻게 |
| --- | --- | --- | --- | --- | --- |

## 변경 확인

| 번호 (C) | 기존 화면 | 바꿔 그린 것 | 화면 표기 글자 (기존 → 새) | 관련된 곳 (CID · 디스크립션 번호) | 근거 | T · L 같음 | 업데이트 메모 (O / -) | 확인한 날 · 답 (맞음 / 되돌림) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| C1 | 노출 조건 두 줄: 「장비 통합 상태가 Not Initialized 또는 Ready가 아닐 때 노출」 · 「장비 통합 상태가 Not Initialized 또는 Ready일 때 미노출」 | 노출 쪽 줄을 빨간 취소선으로 지우고 미노출 줄만 남김 (같은 조건을 두 번 적음) | | TI-STN-01 #1 | 요청 R028 · 요청자 확인 #1 (미노출 쪽만 남김), POL-TST-001 규칙 3 | - (T 단독, LI-STN-01 #1에는 노출 조건 없음) | - (문서 정리, 뜻 그대로) | |

## 검토 질의

## 언어셋

## 요청자 확인

| # | 생긴 날 | 단계 · 절차 (질문 번호 또는 `예외`) | 물은 것 | 관련된 곳 (CID · 디스크립션 번호 · Language ID) | 답을 받을 때까지 둔 모습 (예외 질문만) | 답 (날짜) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 2026-12-08 | 1단계 · 절차 5 (`예외`, 요청자만 알 수 있음: 어느 줄을 지울지 적혀 있지 않음) | TI-STN-01 #1 노출 조건 두 줄 가운데 남길 줄 | TI-STN-01 #1 | 두 줄 그대로 둠 | 미노출 쪽만 남김 — 「장비 통합 상태가 Not Initialized 또는 Ready일 때 미노출」만 두고 노출 쪽 줄을 지움 (2026-12-08) |
| 2 | 2026-12-08 | 1단계 · 절차 5 (질문 7) | 위 요건 목록과 흐름대로 진행할지 (경로 4 · 1 → 5단계, 가볍게 바꿀지 포함) | TI-STN-01 #1 | | 이대로 진행 (2026-12-08) |

## 이 작업의 논의 대상

| 논의 대상 | 상태 (논의 중 / 결정) | 내용 한 줄 | 5단계 반영 |
| --- | --- | --- | --- |

## 이 작업이 남긴 것

- 다른 화면의 반영 대기 항목:
- 고친 카탈로그 줄:
