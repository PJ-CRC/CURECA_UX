---
status: 끝남
requester: 서보경
menu: LIS Setting (Setting)
cids: [TI-STN-04-01-T, TI-STN-04-02-T]
policies: []
cid_system:
figma: UX AI 작업방 「LIS Setting」 페이지 (https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3879-1596)
test: false
basis_start: 2026-12-24 17:30 · history e04195c7f7
basis: 2026-12-24 18:05 · history 59da6bc52c
basis_versions:
  rules: CURECA 작업규칙 @2026-12-15 14:18
  policy: 정책서 @2026-12-24 16:46
  glossary: 기준데이터 @2026-12-24 17:45
  screens: 화면 정의서 @2026-12-24 17:57
  common_ux: Common UX (common-ux/comm-index.md) @2026-12-14 10:08
started: 2026-12-24
---
# 작업 기록: LIS Setting 두 탭에 장비 통합 상태 조건(Not Initialized · Ready일 때만 변경 · 저장) 넣기

## 단계

| 단계 | 끝낸 날 | 마침 점검 | 남긴 것 |
| --- | --- | --- | --- |
| 1. 시작 · 요건 정의 | 2026-12-24 | 요청자 확인 (2026-12-24) | 겹치는 다른 작업: 없음 |
| 2. 근거 · 분석 | 2026-12-24 | 물을 것 없음 (2026-12-24) | 두 정책(POL-SYS-001 규칙 9 · POL-SYS-002 규칙 7)에 이미 결정(DS-0069)이 들어 있어 정책 수정 범위 없음 |
| 3. 화면 설계 | 2026-12-24 | 기계 검사 통과 (2026-12-24) | 두 화면 디스크립션에 장비 통합 상태 조건(빨간 글씨) 넣음, `CID-복제본` 둘 만듦 |
| 4. 수정 · 확인 | 2026-12-24 | 통과 (2026-12-24) | UX 확정 (2026-12-24) · 내부 검토 반영 (요청자 답: 고객 검토 없이 내부 검토 반영, 요청자 확인 2). Ver 2.1.22, 업데이트 메모 두 화면(v0.5 색), 기획 진행 표시 검토 완료 2026.12.24. UI 확정 해당 없음 (UI 작업 줄 대상 아님 — 디스크립션만 바뀜, 화면 표기 글자 바뀜 없음). `CID-복제본` 둘 지움 |
| 5. 완료 | 2026-12-24 | 통과 (2026-12-24) | 반영 |

이어서 작업할 곳: 5단계 · 끝남 (2026-12-24)

## 요청

- Workbench R030 (서보경, 2026-12-24 17:28, 페이지 「LIS Setting」, 화면설계서 작업대기에서 만든 요청)
- 요청 글: 화면설계서 작업대기 · Setting · TI-STN-04-01-T 외 1화면의 반영 대기 2항목(TI-STN-04-01-T-R05 · TI-STN-04-02-T-R04)을 반영하는 화면설계 작업. 두 항목 모두 [논의 결정] DS-0069(설정 기능은 장비 통합 상태가 Not Initialized 또는 Ready일 때만 변경 허용, 그 밖의 상태에서는 입력 컨트롤 · 저장 버튼 비활성화)
- 공유 파일 없음

## 요건 목록

### 요건 1. 장비 통합 상태가 Not Initialized 또는 Ready일 때만 설정 변경 · 저장이 되고, 그 밖의 상태에서는 입력 컨트롤 · 버튼을 비활성화(Disabled)함을 디스크립션에 적음
- 요청 상태: 최초
- 경로 분기 기준 (근거) · 읽는 강도: 4 장비 · Alert · 권한 · 상태값에 닿음 (장비 통합 상태값에 따라 입력 · 버튼 활성 조건이 갈림) · 정책 전부 + 장비 · Alert · 권한
- 지나가는 단계: 1 → 2 → 3 → 4 → 5
- UI 작업: 대상 아님 (디스크립션만 더함) — 확정 (2026-12-24, 서보경, 4단계 절차 3)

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
| 2 | 5. 대상 화면에서 찾은 고칠 점: 화면 MD 「화면 표기 글자」 표 출처에 없는 케이스 `Case 1-3`이 있음 (케이스는 1-1 · 1-2뿐) → `Case 1-1 · 1-2` | TI-STN-04-01-T 화면 MD 「화면 표기 글자」 Order Reception Mode · Query Mode · T-IOS Network · Push Mode Only · Port 줄 | 3단계 | C3 |

## 대상 화면의 반영 대기 항목

| 묶음 (근거) | 화면 (CID) | 항목 ID | 변경 전 | 변경 후 | 반영 / 이번엔 안 함 / 제외 (바꾸지 않음) |
| --- | --- | --- | --- | --- | --- |
| 1 논의 결정 (DS-0069, 기준 TI-STN-08-P 6) | Interface Configuration (TI-STN-04-01-T) | TI-STN-04-01-T-R05 | 2 Transport Protocol · 3 Order Reception Mode · 4 T-IOS Network · 6 LIS Network 입력 컨트롤과 5 [Save] (장비 통합 상태 조건 없음) | 디스크립션에 넣음: 2 · 3 · 4 · 6 입력 컨트롤과 5 [Save] 활성화 조건에 두 줄씩 「장비 통합 상태가 Not Initialized 또는 Ready일 때만 설정 변경 · 저장 가능」 · 「그 밖의 상태(Initializing, Running, Partial Running, Stopping, Paused, Error)에서는 그 입력 컨트롤 · [Save] 버튼 비활성화 (Disabled)」 (4 Port의 Push Mode 조건 · 5의 수정 내역 조건은 그대로 두고 더함) (POL-SYS-001) | 반영 (화면설계서 작업대기에서 고른 항목, 요청 R030) |
| 1 논의 결정 (DS-0069, 기준 TI-STN-08-P 6) | Code Mapping (TI-STN-04-02-T) | TI-STN-04-02-T-R04 | 4 [Edit] · 5 [Save] (장비 통합 상태 조건 없음) | 디스크립션에 넣음: 4 [Edit] · 5 [Save] 활성화 조건에 두 줄씩 「장비 통합 상태가 Not Initialized 또는 Ready일 때만 수정 · 저장 가능」 · 「그 밖의 상태(Initializing, Running, Partial Running, Stopping, Paused, Error)에서는 [Edit] · [Save] 버튼 비활성화 (Disabled)」 (5의 수정 내역 조건은 그대로 두고 더함) (POL-SYS-002) | 반영 (화면설계서 작업대기에서 고른 항목, 요청 R030) |

## 근거

요건 1 읽는 강도: 정책 전부 + 장비 · Alert · 권한 (경로 분기 기준 4 그대로). 화면 `basis`(2026-11-27 14:45) 뒤로 바뀐 걸린 정책은 POL-SYS-001 규칙 9 · POL-SYS-002 규칙 7뿐(이 요건 자체, DS-0069)이라 요건 추가 없음.

**읽은 자료 목록**

| 요건 | 종류 | 자료 (ID · 파일) | 연결 근거 (왜 이 요건과 관련 있나) | 설계에 씀 (O / -) | 쓰는 화면 · 요소 | 설계에 쓸 규칙 (번호 · 문장, `-`면 쓰지 않는 이유) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 정책 | POL-SYS-001 | 정책 `cids`에 TI-STN-04-01-T, 화면 머리말 `policies` | O | Interface Configuration (TI-STN-04-01-T) #2 · #3 · #4 · #5 · #6 | 규칙 9: "Interface Configuration은 장비 통합 상태가 Not Initialized 또는 Ready일 때만 바꿀 수 있음. 그 밖의 상태(Initializing, Running, Partial Running, Stopping, Paused, Error)에서는 Transport Protocol(Radio) · Order Reception Mode(Dropdown) · T-IOS Network · LIS Network 입력칸과 [Save]를 비활성화함 (DS-0069)". 규칙 5(Push Mode일 때만 Port)는 그대로 |
| 1 | 정책 | POL-SYS-002 | 정책 `cids`에 TI-STN-04-02-T, 화면 머리말 `policies` | O | Code Mapping (TI-STN-04-02-T) #4 [Edit] · #5 [Save] | 규칙 7: "Code Mapping은 장비 통합 상태가 Not Initialized 또는 Ready일 때만 고칠 수 있음. 그 밖의 상태(Initializing, Running, Partial Running, Stopping, Paused, Error)에서는 [Edit] · [Save]를 비활성화함 (DS-0069)" |
| 1 | 논의 대상 | DS-0069 (종료) | 반영 대기 항목 근거 | O | 두 화면 | 결정: 설정 변경은 Not Initialized 또는 Ready일 때만, 그 밖에는 UI 입력 컨트롤 비활성화. 표기 모양은 기준 화면 Assay Pack File Details (TI-STN-08-P) #4 [Save] 활성화 조건 두 줄과 같게. Tube · LIS에는 안내 배너 넣지 않음 |
| 1 | 화면 (기준) | TI-STN-08-P #4 [Save] | DS-0069가 기준 모양으로 정함 | O | 두 화면의 활성화 조건 줄 | 「장비 통합 상태가 Not Initialized 또는 Ready일 때만 저장 가능」 · 「그 밖의 상태(Initializing, Running, Partial Running, Stopping, Paused, Error)에서는 [Save] 버튼 비활성화 (Disabled)」 |
| 1 | 정책 | POL-COM-005 | 화면 머리말 `policies` | - | | (CURECA마다 설정을 따로 둠. 이번 조건과 상관없음 — 상태는 상단에서 고른 CURECA의 장비 통합 상태) |
| 1 | 정책 | POL-TST-010 | TI-STN-04-02-T 머리말 `policies` | - | | (검사 항목 목록 규칙이라 이 요건에 쓰이지 않음) |
| 1 | 정책 | POL-COM-001 ~ 007 | 공통 정책 전부 | - | | (상태 조건과 이어지는 규칙 없음. POL-COM-007 실시간 갱신은 상태 바뀜 반영의 일반 규칙으로만 참고) |
| 1 | 정책 | POL-EQP-001 · POL-EQP-002 | 장비 통합 상태값 정의 | O | 두 화면 조건 줄의 상태 이름 | 장비 통합 상태: Not Initialized / Initializing / Ready / Running / Partial Running / Stopping / Paused / Error. 규칙 2: 어느 단계의 상태인지 함께 밝힘 (「장비 통합 상태가 …」) |
| 1 | 정책 | `policy/equipment-states.md` 2 · 7절 | 장비 상태 | - | | (2절 상태별 동작과 어긋남 없음. 7절 「상태별 제한」 모음 표에 LIS Setting 줄이 없으나 모음 표라 정의는 POL-SYS-001 · 002에 있음, 화면에 영향 없음) |
| 1 | 기준데이터 | `glossary/status-values.csv` · `glossary/terms.csv` | 상태값 표기 | O | 조건 줄 상태 이름 | UI 표기: Not Initialized, Initializing, Ready, Running, Partial Running, Stopping, Paused, Error |
| 1 | Alert | `alert/alert-catalog.csv` Confirm_010 · Confirm_016 · Alert_017 · Alert_052 | 화면 Alert 표의 코드 | - | | (버튼이 비활성화되면 열리지 않을 뿐 문구 · 사용처는 바뀌지 않음) |
| 1 | 권한 | `policy/permission-matrix.csv` Setting > LIS Setting | User Type | - | | (Service · Admin, 이번 조건과 따로 둠. client-mode-matrix는 T-IOS 전용이라 해당 없음) |

**관련 자료 없는 영역 · 요소**

없음

**대조**

| 요건 · 화면 · 요소 | 결과 | 근거 | 다음 |
| --- | --- | --- | --- |
| 요건 1 · Interface Configuration (TI-STN-04-01-T) #2 · #3 · #4 · #6 입력 컨트롤, #5 [Save] | 정책에 있음 | POL-SYS-001 규칙 9 | 3단계에서 반영 대기 TI-STN-04-01-T-R05 값대로 넣고 정책 참고 POL-SYS-001 |
| 요건 1 · Code Mapping (TI-STN-04-02-T) #4 [Edit] · #5 [Save] | 정책에 있음 | POL-SYS-002 규칙 7 | 3단계에서 반영 대기 TI-STN-04-02-T-R04 값대로 넣고 정책 참고 POL-SYS-002 |

**정책 수정 범위**

없음 (두 정책에 DS-0069 결정이 이미 들어 있음)

**용어 목록**

| 원래 표현 | 표준어 | 어디서 | 새 용어면 처리 | 찾은 때 (2단계 / 3단계) |
| --- | --- | --- | --- | --- |
| 없음 (요건 · 반영 대기 문구의 「장비 통합 상태」 · 상태값 이름 · 「비활성화 (Disabled)」 모두 표준어) | | TI-STN-04-01-T-R05 · TI-STN-04-02-T-R04 | | 2단계 |

## 설계

### 화면별 작업
| T · L 한 쌍 | 따른 케이스 | 요건 번호 | 섹션 | 기획 프레임 | 상태 · 케이스 프레임 |
| --- | --- | --- | --- | --- | --- |
| Interface Configuration (TI-STN-04-01-T) / L 없음 | 1 | 1 | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3893-18 | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3893-19 | 그림 (2026-12-24) · 케이스 https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3896-359 (고치지 않음) · 복제본 https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=7205-1390 |
| Code Mapping (TI-STN-04-02-T) / L 없음 | 1 | 1 | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3893-20 | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3893-21 | 그림 (2026-12-24) · 케이스 https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3911-1145 (고치지 않음) · 복제본 https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=7205-1731 |

### 컴포넌트 없이 그린 요소
| 요소 이름 (종류) | 하는 일 | 쓴 곳 (CID · 디스크립션 번호) | 어디서 (후보 ID 또는 작업 기록 · CID / 신규로 만듦 / 기존 화면에서 따옴) | 원본 요약 (기존 화면에서 따옴만: 크기 · 모서리 · 줄 × 칸 · 도형 · 글자 · 인스턴스) | Figma 링크 |
| --- | --- | --- | --- | --- | --- |
| 없음 (패널 디스크립션 글만 고침) | | | | | |

### 근거로 풀린 것
| 질문 | 푼 근거 |
| --- | --- |
| 정책서에 장비 통합 상태 조건이 있는지 (뒤 단계용 확인 항목 1) | POL-SYS-001 규칙 9 · POL-SYS-002 규칙 7 |

### 찾은 것
- 규칙에 없어 판단한 곳: 반영 대기 값의 둘째 줄 「그 입력 컨트롤 · [Save] 버튼 비활성화 (Disabled)」(TI-STN-04-01-T-R05) · 「[Edit] · [Save] 버튼 비활성화 (Disabled)」(TI-STN-04-02-T-R04)를 블록마다 그 블록의 요소로 나눠 씀(입력 컨트롤 블록 #2 · #3 · #4 · #6 「입력 컨트롤 비활성화 (Disabled)」, #5 「[Save] 버튼 비활성화 (Disabled)」, Code Mapping #4 「[Edit] 버튼 …」 · #5 「[Save] 버튼 …」). 기준 화면 TI-STN-08-P #4 [Save]가 블록마다 그 버튼 이름만 적은 모양
- 규칙에 없어 판단한 곳: #2 · #3 · #6에는 활성화 조건 칸이 없어 「활성화 조건」 머리를 새로 둠(공통 UX 참고 줄 앞). TI-STN-04-01-T #5에는 정책 참고 줄이 없어 「정책 참고 : POL-SYS-001」을 더함
- 원본과 다른 곳: TI-STN-04-02-T 패널 높이(1658)가 기획 프레임 높이(1634)보다 길었음(이번에 프레임을 패널 높이 1790에 맞춤)
- 작업방: 메뉴 보드 너비 5500(4-5는 4000)과 보드 간격은 앞 작업(20261127-서보경-lis-setting) 그대로 둠(타이틀 「LIS Setting」 700px가 4000 보드 안쪽 폭보다 넓음). 보드 아래 끝만 가장 아래 섹션(TI-STN-04-02-T) 아래 끝 8344에 맞춤

## 질문 대기

| 번호 (Q) | 질문 | 관련된 곳 (CID · 디스크립션 번호) | 논의 대상 | T · L 같음 | 풀린 날 · 어떻게 |
| --- | --- | --- | --- | --- | --- |

## 변경 확인

| 번호 (C) | 기존 화면 | 바꿔 그린 것 | 화면 표기 글자 (기존 → 새) | 관련된 곳 (CID · 디스크립션 번호) | 근거 | T · L 같음 | 업데이트 메모 (O / -) | 확인한 날 · 답 (맞음 / 되돌림) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| C1 | 입력 컨트롤 · [Save] 활성화에 장비 통합 상태 조건 없음 | #2 · #3 · #4 · #6 입력 컨트롤과 #5 [Save] 활성화 조건에 「장비 통합 상태가 Not Initialized 또는 Ready일 때만 설정 변경 · 저장 가능」 · 「그 밖의 상태(Initializing, Running, Partial Running, Stopping, Paused, Error)에서는 … 비활성화 (Disabled)」 추가, #5 정책 참고 POL-SYS-001 추가 | | TI-STN-04-01-T #2 · #3 · #4 · #5 · #6 | 반영 대기 TI-STN-04-01-T-R05 (DS-0069, POL-SYS-001 규칙 9) | T-IOS 단독 | O | 맞음 (기계 검사, 2026-12-24) |
| C2 | [Edit] · [Save] 활성화에 장비 통합 상태 조건 없음 | #4 [Edit] · #5 [Save] 활성화 조건에 「장비 통합 상태가 Not Initialized 또는 Ready일 때만 수정 · 저장 가능」 · 「그 밖의 상태(…)에서는 [Edit] / [Save] 버튼 비활성화 (Disabled)」 추가 | | TI-STN-04-02-T #4 · #5 | 반영 대기 TI-STN-04-02-T-R04 (DS-0069, POL-SYS-002 규칙 7) | T-IOS 단독 | O | 맞음 (기계 검사, 2026-12-24) |
| C3 | 화면 MD 「화면 표기 글자」 출처에 없는 케이스 Case 1-3 | Case 1-3 → 빼고 Case 1-1 · 1-2로 (화면 MD만, Figma 글자 아님) | | TI-STN-04-01-T 화면 MD 「화면 표기 글자」 | 뒤 단계용 확인 항목 2 (케이스는 1-1 · 1-2뿐) | T-IOS 단독 | - | 맞음 (오타, 2026-12-24) |

## 검토 질의

## 언어셋

해당 없음 (화면 표기 글자가 바뀌지 않음). 두 화면 MD 「화면 표기 글자」 표의 Language ID를 언어셋 DB(`setting-lis.md`)와 대어 봄: 모두 `사용` · 같은 영어 · CID 있음(`{n} targets` = DB `{N} targets`, 값 자리 이름만 다른 같은 글자), DB에만 있는 줄 없음 → DB 맞춤 없음 (2026-12-24)

## 요청자 확인

| # | 생긴 날 | 단계 · 절차 (질문 번호 또는 `예외`) | 물은 것 | 관련된 곳 (CID · 디스크립션 번호 · Language ID) | 답을 받을 때까지 둔 모습 (예외 질문만) | 답 (날짜) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 2026-12-24 | 1단계 · 절차 5 (물을 것 7) | 요건 목록과 흐름대로 진행할지 | 요건 1 (TI-STN-04-01-T · TI-STN-04-02-T) | | 이대로 진행 (2026-12-24) |
| 2 | 2026-12-24 | 4단계 · 절차 3 (언제: UX 확정) | 최종으로 UX 확정을 할지 (고객 검토 없이 확정하면 내부 검토 반영으로 적음) | TI-STN-04-01-T · TI-STN-04-02-T | | UX 확정 (고객 검토 없이, 내부 검토 반영) (2026-12-24) |
| 3 | 2026-12-24 | 4단계 · 절차 3 순서 3 (UI 작업 줄) | 요건 1 UI 작업 줄: 대상 아님 (디스크립션만 바뀜, 화면 표기 글자 바뀜 없음) | 요건 1 · TI-STN-04-01-T #2 ~ #6 · TI-STN-04-02-T #4 · #5 | | 넘기지 않음 (디스크립션만 바뀜) (2026-12-24) |
| 4 | 2026-12-24 | 4단계 · 절차 3 순서 3 (Ver) | 이번 작업의 Ver (두 화면 같은 Ver) | TI-STN-04-01-T (지금 2.1.01) · TI-STN-04-02-T (지금 2.1.12) | | 2.1.22 (2026-12-24) |

## 이 작업의 논의 대상

| 논의 대상 | 상태 (논의 중 / 결정) | 내용 한 줄 | 5단계 반영 |
| --- | --- | --- | --- |

## 이 작업이 남긴 것

- 다른 화면의 반영 대기 항목: 없음 (영향 화면 없음)
- 고친 카탈로그 줄: 없음
- 5단계 정보 업데이트 (2026-12-24): IA 해당 없음 (새 CID · IA 변경 없음) / 반영 대기 TI-STN-04-01-T-R05 · TI-STN-04-02-T-R04 → 반영 완료 (2026-12-24), `pending/closed.md`로 옮김 / User Type · L-IOS Client Mode 해당 없음 (permission-matrix Setting > LIS Setting 줄과 화면 MD 머리말 같음, T-IOS만) / 정책 해당 없음 (이 작업의 논의 대상 없음, DS-0069는 이미 종료 · 정책 반영됨) / 언어셋 해당 없음 / Common UX 하지 않음 / 화면 변경 이력 2.1.22 두 줄 / Alert · Confirm 페이지 해당 없음
