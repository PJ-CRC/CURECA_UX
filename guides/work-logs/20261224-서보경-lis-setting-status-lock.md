---
status: 진행 중
requester: 서보경
menu: LIS Setting (Setting)
cids: [TI-STN-04-01-T, TI-STN-04-02-T]
policies: []
cid_system:
figma: UX AI 작업방 「LIS Setting」 페이지 (https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3879-1596)
test: false
basis_start: 2026-12-24 17:30 · history e04195c7f7
basis:
basis_versions:
  rules:
  policy:
  glossary:
  screens:
  common_ux:
started: 2026-12-24
---
# 작업 기록: LIS Setting 두 탭에 장비 통합 상태 조건(Not Initialized · Ready일 때만 변경 · 저장) 넣기

## 단계

| 단계 | 끝낸 날 | 마침 점검 | 남긴 것 |
| --- | --- | --- | --- |
| 1. 시작 · 요건 정의 | 2026-12-24 | 요청자 확인 (2026-12-24) | 겹치는 다른 작업: 없음 |
| 2. 근거 · 분석 | 2026-12-24 | 물을 것 없음 (2026-12-24) | 두 정책(POL-SYS-001 규칙 9 · POL-SYS-002 규칙 7)에 이미 결정(DS-0069)이 들어 있어 정책 수정 범위 없음 |
| 3. 화면 설계 | | | |
| 4. 수정 · 확인 | | | |
| 5. 완료 | | | |

이어서 작업할 곳: 1단계 · 절차 5번 요건 목록 확인(물을 것 7) 답 기다림. 답 받으면 "요청자 확인" 표 답을 채우고 1단계 마침 점검 → 2단계 (다시 읽을 곳: `flow/1-requirements.md` 절차 5번 "답을 받은 뒤" / 작업 기록 "요건 목록" · "대상 화면의 반영 대기 항목" · "요청자 확인")

## 요청

- Workbench R030 (서보경, 2026-12-24 17:28, 페이지 「LIS Setting」, 화면설계서 작업대기에서 만든 요청)
- 요청 글: 화면설계서 작업대기 · Setting · TI-STN-04-01-T 외 1화면의 반영 대기 2항목(TI-STN-04-01-T-R05 · TI-STN-04-02-T-R04)을 반영하는 화면설계 작업. 두 항목 모두 [논의 결정] DS-0069(설정 기능은 장비 통합 상태가 Not Initialized 또는 Ready일 때만 변경 허용, 그 밖의 상태에서는 입력 컨트롤 · 저장 버튼 비활성화)
- 공유 파일 없음

## 요건 목록

### 요건 1. 장비 통합 상태가 Not Initialized 또는 Ready일 때만 설정 변경 · 저장이 되고, 그 밖의 상태에서는 입력 컨트롤 · 버튼을 비활성화(Disabled)함을 디스크립션에 적음
- 요청 상태: 최초
- 경로 분기 기준 (근거) · 읽는 강도: 4 장비 · Alert · 권한 · 상태값에 닿음 (장비 통합 상태값에 따라 입력 · 버튼 활성 조건이 갈림) · 정책 전부 + 장비 · Alert · 권한
- 지나가는 단계: 1 → 2 → 3 → 4 → 5
- UI 작업: 대상 아님 (디스크립션만 더함)

| 대상 화면 | 케이스 | 작업 대상 | 근거 |
| --- | --- | --- | --- |
| Interface Configuration (TI-STN-04-01-T) | 1 | O | |
| Code Mapping (TI-STN-04-02-T) | 1 | O | |

작업이 지나가는 단계: 1 → 2 → 3 → 4 → 5

### 찾았지만 대상 아님

다른 화면 없음 (호출 관계로 찾음: 두 화면은 탭으로 서로 부르고 둘 다 대상. Confirm_010 · Confirm_016 · Alert_052는 바뀌지 않음. IA에 L-IOS 짝 CID 없음. 같은 결정(DS-0069)을 따르는 다른 설정 화면은 각자 반영 대기 항목이 따로 있음)

### 영향 화면

없음 — 호출 관계로 찾았으나 다른 메뉴에서 맞춰 고칠 화면이 없음 (2단계에서 정책으로 찾은 것을 더함)

## 읽은 화면

| 화면 (CID) | 읽은 것 (화면 MD / 기획 프레임 / 케이스 프레임 / 호출 화면) | Figma 링크 |
| --- | --- | --- |
| Interface Configuration (TI-STN-04-01-T) | 화면 MD (tobe) · 기획 프레임 · 케이스 프레임 | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3893-18 |
| Code Mapping (TI-STN-04-02-T) | 화면 MD (tobe) · 기획 프레임 (호출 화면이기도 함) | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3893-20 |

## 뒤 단계용 확인 항목(claude)

| # | 무엇 (절차 4번 순서 3 "뒤 단계로 넘김"의 1 ~ 5) | 관련된 곳 (CID · 디스크립션 번호) | 넘기는 곳 (2단계 / 3단계) | 이어진 번호 (Q · C · 논의 대상 ID / 근거로 풀림) |
| --- | --- | --- | --- | --- |
| 1 | 4. 요청과 기존 화면이 맞지 않는 곳: 정책서 POL-SYS-001 · POL-SYS-002에 장비 통합 상태 조건(DS-0069)이 들어 있는지 확인 | TI-STN-04-01-T #2 ~ #6 · TI-STN-04-02-T #4 · #5 | 2단계 | 근거로 풀림 (POL-SYS-001 규칙 9 · POL-SYS-002 규칙 7, DS-0069 반영 2026-12-24) |
| 2 | 5. 대상 화면에서 찾은 고칠 점: 화면 MD 「화면 표기 글자」 표 출처에 없는 케이스 `Case 1-3`이 있음 (케이스는 1-1 · 1-2뿐) → `Case 1-1 · 1-2` | TI-STN-04-01-T 화면 MD 「화면 표기 글자」 Order Reception Mode · Query Mode · T-IOS Network · Push Mode Only · Port 줄 | 3단계 | |

## 대상 화면의 반영 대기 항목

| 묶음 (근거) | 화면 (CID) | 항목 ID | 변경 전 | 변경 후 | 반영 / 이번엔 안 함 / 제외 (바꾸지 않음) |
| --- | --- | --- | --- | --- | --- |
| 1 논의 결정 (DS-0069, 기준 TI-STN-08-P 6) | Interface Configuration (TI-STN-04-01-T) | TI-STN-04-01-T-R05 | 2 Transport Protocol · 3 Order Reception Mode · 4 T-IOS Network · 6 LIS Network 입력 컨트롤과 5 [Save] (장비 통합 상태 조건 없음) | 디스크립션에 넣음: 2 · 3 · 4 · 6 입력 컨트롤과 5 [Save] 활성화 조건에 두 줄씩 「장비 통합 상태가 Not Initialized 또는 Ready일 때만 설정 변경 · 저장 가능」 · 「그 밖의 상태(Initializing, Running, Partial Running, Stopping, Paused, Error)에서는 그 입력 컨트롤 · [Save] 버튼 비활성화 (Disabled)」 (4 Port의 Push Mode 조건 · 5의 수정 내역 조건은 그대로 두고 더함) (POL-SYS-001) | 반영 (화면설계서 작업대기에서 고른 항목, 요청 R030) |
| 1 논의 결정 (DS-0069, 기준 TI-STN-08-P 6) | Code Mapping (TI-STN-04-02-T) | TI-STN-04-02-T-R04 | 4 [Edit] · 5 [Save] (장비 통합 상태 조건 없음) | 디스크립션에 넣음: 4 [Edit] · 5 [Save] 활성화 조건에 두 줄씩 「장비 통합 상태가 Not Initialized 또는 Ready일 때만 수정 · 저장 가능」 · 「그 밖의 상태(Initializing, Running, Partial Running, Stopping, Paused, Error)에서는 [Edit] · [Save] 버튼 비활성화 (Disabled)」 (5의 수정 내역 조건은 그대로 두고 더함) (POL-SYS-002) | 반영 (화면설계서 작업대기에서 고른 항목, 요청 R030) |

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
| 1 | 2026-12-24 | 1단계 · 절차 5 (물을 것 7) | 요건 목록과 흐름대로 진행할지 | 요건 1 (TI-STN-04-01-T · TI-STN-04-02-T) | | 이대로 진행 (2026-12-24) |

## 이 작업의 논의 대상

| 논의 대상 | 상태 (논의 중 / 결정) | 내용 한 줄 | 5단계 반영 |
| --- | --- | --- | --- |

## 이 작업이 남긴 것

- 다른 화면의 반영 대기 항목:
- 고친 카탈로그 줄:
