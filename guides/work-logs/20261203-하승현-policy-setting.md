---
status: 진행 중            # 진행 중 | 끝남 | 멈춤
requester: 하승현
menu: Setting · Policy Setting (STN-01)
cids: [TI-STN-01, TI-STN-01-01, TI-STN-01-02, TI-STN-01-03, TI-STN-01-04, LI-STN-01, LI-STN-01-02, LI-STN-01-04]
policies: []
cid_system:
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3741-13057 (UX AI TEST 「Policy Setting_tobe(작업중)」 페이지)
test: false
basis_start: 2026-12-03 16:09 · history a1a159162
basis:
basis_versions:
  rules:
  policy:
  glossary:
  screens:
  common_ux:
started: 2026-12-03
---
# 작업 기록: Policy Setting 화면을 Policy Setting_asis 기준으로 Policy Setting_tobe 페이지에 다시 그림

## 단계

| 단계 | 끝낸 날 | 마침 점검 | 남긴 것 |
| --- | --- | --- | --- |
| 1. 시작 · 요건 정의 | 2026-12-03 | 요청자 확인 (2026-12-03) | 겹치는 다른 작업: 없음 |
| 2. 근거 · 분석 | | | |
| 3. 화면 설계 | | | |
| 4. 수정 · 확인 | | | |
| 5. 완료 | | | |

이어서 작업할 곳: 2단계 · 근거 · 분석 시작 (1단계 답 Q1 ~ Q20 받음, 2026-12-03)

## 요청

- 요청 글: "https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-522140 / 위 링크, 작업 페이지에 작업 진행해줘." (링크 = 같은 파일 「Policy Setting_asis」 페이지)
- 출처: Workbench 요청 R025 (하승현, 2026-12-03 16:06). 요청 페이지 「Policy Setting_tobe(작업중)」
- 공유 파일 없음

## 요건 목록

### 요건 1. Policy Setting 화면을 「Policy Setting_asis」 기준으로 「Policy Setting_tobe(작업중)」 페이지에 다시 그림
- 요청 상태: 최초
- 경로 분기 기준 (근거) · 읽는 강도: 8 옮겨 다시 그림 (케이스 3) (요청 글이 asis 페이지 링크와 "작업 페이지에 작업 진행", 바꾸는 요건 없음) · 케이스 3 (다시 그리기)
- 지나가는 단계: 1 → 2 → 3 → 4 → 5
- UI 작업: 대상 아님 (케이스 3 기본, 4단계 UX 확정 때 다시 정함)

| 대상 화면 | 케이스 | 작업 대상 | 근거 |
| --- | --- | --- | --- |
| Policy Setting (TI-STN-01) | 3 | O | 요청 글 링크 = asis 페이지 전체 (메뉴 전체) |
| Cost Setting (TI-STN-01-01) | 3 | O | 요청 글 링크 = asis 페이지 전체 · T-IOS 단독 화면 |
| Extraction Module Usage Setting (TI-STN-01-02) | 3 | O | 요청 글 링크 = asis 페이지 전체 |
| Comparison Simulation (TI-STN-01-03) | 3 | O | 요청 글 링크 = asis 페이지 전체 · T-IOS 단독 화면 |
| Analyze Breakpoint (TI-STN-01-04) | 3 | O | 요청 글 링크 = asis 페이지 전체 |
| Policy Setting (LI-STN-01) | 3 | O | 짝 화면 · 함께 고침 (요청 글이 메뉴 전체, 두 화면에 같은 정책 설정 영역 · L은 보기 화면) |
| Extraction Module Usage Setting (LI-STN-01-02) | 3 | O | 짝 화면 · 함께 고침 (요청 글이 메뉴 전체, 두 화면에 같은 추출 장치 표 · L은 보기 화면) |
| Analyze Breakpoint (LI-STN-01-04) | 3 | O | 짝 화면 · 함께 고침 (요청 글이 메뉴 전체, 두 화면에 같은 그래프 · 안내) |

- 케이스: `screens/tobe/setting/`에 8개 화면의 To-Be 화면 MD가 없어 케이스 3. 작업방 「Policy Setting_tobe(작업중)」 페이지는 비어 있음 (2026-12-03 Figma 확인, 프레임 0)

### 찾았지만 대상 아님

| 찾은 화면 (CID) | 찾은 법 (말 · 번호 · CID) | 대상이 아닌 이유 |
| --- | --- | --- |
| Dashboard (TI-DAS · LI-DAS) | 같은 글자 `Test Cut-off Time` · `Policy Setting` | Today's Orders 리셋 기준으로 Policy Setting 값을 가리킬 뿐, 옮겨 다시 그리는 요건으로 그 화면이 바뀌지 않음 |
| Run 준비 (LI-RUN-01 · LI-RUN-02-01), Quick Start (LI-QUK) | 같은 글자 `Allow Protocol Changes Before Test` | Check Test Protocol 단계 노출 조건으로 Policy Setting 값을 가리킬 뿐, 그 화면이 바뀌지 않음 |

- CID(`TI-STN-01…` · `LI-STN-01…`)가 본문에 나오는 다른 메뉴 화면 MD 없음. 옮겨 다시 그리는 요건이라 같은 글자 · Common UX 번호로 찾을 바뀌는 요소가 없음

### 영향 화면

| 화면 (CID) | 작성자 | 영향 (화면 변경 / 디스크립션 변경 / 확인 필요) | 무엇 때문 (요건 번호 · 정책) | 찾은 곳 (1단계 글자 · Common UX 번호 · 호출 관계 / 2단계 정책) | 처리 (반영 대기 항목 ID) |
| --- | --- | --- | --- | --- | --- |

- 1단계: 글자 · Common UX 번호 · 호출 관계로 찾은, 맞춰 고칠 다른 메뉴 화면 없음

작업이 지나가는 단계: 1 → 2 → 3 → 4 → 5

## 읽은 화면

| 화면 (CID) | 읽은 것 (화면 MD / 기획 프레임 / 케이스 프레임 / 호출 화면) | Figma 링크 |
| --- | --- | --- |
| Policy Setting (TI-STN-01) | 화면 MD (asis, 2026-11-25 추출, 케이스 절: `TI-STN-01 / 세부정의` Test Cut-off Time 입력 · 최대값 자동 조정) | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-522708 |
| Cost Setting (TI-STN-01-01) | 화면 MD (asis, 케이스 절: `TI-STN-01-01 / 세부정의` Reagents 탭 목록 · Cost · 버튼) | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-523070 |
| Extraction Module Usage Setting (TI-STN-01-02) | 화면 MD (asis, 케이스 절: `TI-STN-01-02 / 세부정의` 체크박스 모두 해제 · M9600 / STARlet 디폴트 정의, 디폴트 표는 글자로 추출되지 않음) | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-523611 |
| Comparison Simulation (TI-STN-01-03) | 화면 MD (asis, 케이스 없음) | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-522915 |
| Analyze Breakpoint (TI-STN-01-04) | 화면 MD (asis, 케이스 없음) | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-523014 |
| Policy Setting (LI-STN-01) | 화면 MD (asis, 케이스 없음) | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-522491 |
| Extraction Module Usage Setting (LI-STN-01-02) | 화면 MD (asis, 케이스 없음) | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-522358 |
| Analyze Breakpoint (LI-STN-01-04) | 화면 MD (asis, 케이스 없음) | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-522279 |

- 1단계 읽기는 asis 화면 MD로만 함(케이스 3 (이행 기간) 1). 호출하는 것은 Alert_046 · Confirm_010이라 화면 MD가 없음(카탈로그는 2단계). Calendar는 Common UX 5-d(3단계)
- Module · Unit 이름: High-throughput Extraction · Flexible Extraction은 `glossary/modules.csv`에 있음. 소모품 · 시약 이름은 `glossary/consumables.csv`에 대어 봄 → 아래 뒤 단계용 확인 항목 9 · 10
- asis 추출 빠짐: `TI-STN-01-02 / 세부정의` 아래쪽 「M9600 / STARlet에 따른 디폴트 시약 Setting 정의」 표가 글자로 추출되지 않음(화면 MD에 "글자 레이어로 읽히지 않음"). 디폴트 값은 `glossary/test-items.csv`의 M9600 · STARlet 칸에 있어 2단계에서 그것으로 봄 → 뒤 단계용 확인 항목 11
- To-Be 화면 MD 빈 틀: `screens/tobe/setting/`에 8개 CID의 화면 MD를 `templates/screen.md` 빈 틀로 만듦 (2026-12-03)

## 뒤 단계용 확인 항목(claude)

| # | 무엇 (절차 4번 순서 3 "뒤 단계로 넘김"의 1 ~ 5) | 관련된 곳 (CID · 디스크립션 번호) | 넘기는 곳 (2단계 / 3단계) | 이어진 번호 (Q · C · 논의 대상 ID / 근거로 풀림) |
| --- | --- | --- | --- | --- |
| 1 | 1. 기능 정의가 안 된 요소: 통화를 바꾸면 이미 입력한 Cost 값이 환산되는지 · 그대로인지 없음 | TI-STN-01-01 #1 | 2단계 (POL-TST-003), 못 풀면 3단계 질문 대기 | |
| 2 | 1. 기능 정의가 안 된 요소: 장비 상태가 Not Initialized · Ready가 아닐 때 비활성 범위가 ② ~ ⑦이라 ⑧ Sample Dispensing Options · ⑨ [Save]가 빠짐 | TI-STN-01 #1 · #8 · #9 | 2단계 (POL-TST-001) | |
| 3 | 1. 기능 정의가 안 된 요소: Comparison Simulation의 Simulation Type이 Order Date 하나뿐인데 선택 요소처럼 그려짐, 고른 날에 검사가 없을 때 무엇을 보여 주는지 없음 | TI-STN-01-03 #1 · #2 · #3 | 2단계 (POL-TST-004), 못 풀면 3단계 질문 대기 | |
| 4 | 2. Alert · Confirm 보완 필요 지점: 값을 바꾼 뒤 저장하지 않고 다른 메뉴로 나가거나 팝업을 [Close]로 닫을 때 다시 묻는 Confirm이 없음 | TI-STN-01 #9, TI-STN-01-01 #5, TI-STN-01-02 #2 | 2단계 (Alert 카탈로그 · 정책) | |
| 5 | 4. 요청과 기존 화면이 맞지 않는 곳: Allow Protocol Changes Before Test 디폴트가 디스크립션은 On, 화면은 Off | TI-STN-01 #6-2 (LI-STN-01 화면도 Off) | 2단계 (POL-TST-001 규칙 8) | |
| 6 | 4. 요청과 기존 화면이 맞지 않는 곳: Setting count 범위 1 ~ 94가 정책과 같은지 | TI-STN-01 #4-2 | 2단계 (POL-TST-003 · POL-TST-004) | |
| 7 | 5. 대상 화면에서 찾은 고칠 점: Prioritize TAT Reduction 설명이 Policy Setting은 `Minimize turnaround time by prioritizing High-throughput Extraction`, Comparison Simulation은 끝에 `for device allocation.`이 더 있음 | TI-STN-01 · LI-STN-01 #4, TI-STN-01-03 #3 | 3단계 (같은 글로 맞춤, 언어셋 대조는 4단계) | |
| 8 | 5. 대상 화면에서 찾은 고칠 점: 세부정의 체크박스 해제 Case 표 머리 순서가 `Flexible Extraction | High-throughput Extraction`(본 화면은 High-throughput 먼저), Analyze Breakpoint 안내 `as the number of samples increase` → `increases` (문법) | TI-STN-01-02 세부정의, TI-STN-01-04 · LI-STN-01-04 안내 | 3단계 | |
| 9 | 5. 대상 화면에서 찾은 고칠 점: MM Tube 수량 단위 `14 ea/rack` → `14 ea/socket` (`glossary/consumables.csv`) | TI-STN-01-01 #3 | 3단계 (반영 대기 TI-STN-01-01-R04 답과 함께) | |
| 10 | 5. 대상 화면에서 찾은 고칠 점: Reagents 예시 품목이 기준데이터와 다름 — `ASL Standard Tube`는 `glossary/consumables.csv`에 없고 `Prelyser Standard Tube`가 빠짐, 수량 단위 `PBS Tub 100 rxns/rack` · `Saline Tub 100 rxns/rack` · `LB Tub (Prep) 100 rxns/rack` → `/set`, `LB Tub 96 rxns/rack` → `96 rxns/tub` | TI-STN-01-01 세부정의 Reagents 목록 | 3단계 (화면 예시 글자를 기준데이터로) | |
| 11 | 1. 기능 정의가 안 된 요소: 추출 장치 디폴트(M9600 / STARlet) 표가 asis에서 추출되지 않음 → `glossary/test-items.csv` M9600 · STARlet 칸으로 디폴트를 정하고, High-throughput · Flexible Extraction과 M9600 · STARlet 짝은 기준데이터로 확인 | TI-STN-01-02 세부정의 · #1 | 2단계 (기준데이터) | |
| 12 | 5. 대상 화면에서 찾은 고칠 점: Analyze Breakpoint 버튼이 T [OK] · L [Close]로 다름 (닫기만 하는 같은 동작) | TI-STN-01-04 #1 · LI-STN-01-04 #2 | 3단계 (Common UX 팝업 버튼) | |
| 13 | 3. 반영 대기 TI-STN-01-04-R01이 `대기 (확인 필요)` (1단계 답 Q19 반영): Breakpoint 계산 방식 · 그래프 표시 항목 정의 | TI-STN-01-04 #1 · LI-STN-01-04 | 2단계 (POL-TST-004로 안), 못 풀면 3단계 질문 대기 | |

## 대상 화면의 반영 대기 항목

| 묶음 (근거) | 화면 (CID) | 항목 ID | 변경 전 | 변경 후 | 반영 / 이번엔 안 함 / 제외 (바꾸지 않음) |
| --- | --- | --- | --- | --- | --- |
| 1 IA CID · 화면 이름 맞춤 (IA) | Extraction Module Usage Setting (TI-STN-01-02) | TI-STN-01-02-R01 | 화면 이름 "Device Usage Setting" | 패널 화면 이름 `Extraction Module Usage Setting` (IA) | 반영 (안대로 · 답 Q1) |
| 1 | Policy Setting (LI-STN-01) | LI-STN-01-R01 | 3 Analyze Breakpoint → "LI-STN-01-03" | #3 Analyze Breakpoint 이동 `[LI-STN-01-04]` (IA) | 반영 (안대로 · 답 Q2) |
| 1 | Analyze Breakpoint (LI-STN-01-04) | LI-STN-01-04-R01 | 오른쪽 패널 CID 칸 "LI-STN-01" | 패널 CID `LI-STN-01-04` | 반영 (안대로 · 답 Q3) |
| 2 정책 반영 (8월 정책서 · POL-TST-001 · POL-TST-002 · POL-ACC-001) | Policy Setting (LI-STN-01) | LI-STN-01-R02 | Cost Setting 항목이 L-IOS 화면에도 보임 | Cost Setting은 T-IOS만 (POL-TST-001) | 반영 완료 (2026-12-03, 이미 없음 · 답 Q4) |
| 2 | Policy Setting (TI-STN-01) | TI-STN-01-R01 | 1 "장비 상태 ≠ Not Initialized or Ready" | #1 `장비 상태` → `장비 통합 상태` (POL-TST-001) | 반영 (안대로 · 답 Q5) |
| 2 | Policy Setting (TI-STN-01) | TI-STN-01-R02 | 6-1 Test Cut-off Time "세부정의 참고" (세부 정의가 화면에 없음) | 디스크립션에 넣음: #6-1 시 · 분 입력 범위 규칙을 풀어 쓰고 POL-TST-002 참고 | 반영 (안대로 · 답 Q6) |
| 2 | Policy Setting (TI-STN-01) | TI-STN-01-R03 | 5 PCR Protocol Setting 선택지가 디스크립션에 없음 (기본값만) | 디스크립션에 넣음: #5 선택지 Cyclic-CMTA, End Point-CMTA | 반영 (안대로 · 답 Q7) |
| 2 | Policy Setting (TI-STN-01) | TI-STN-01-R04 | 6-2 Allow Protocol Changes Before Test의 뜻이 디스크립션에 없음 | 디스크립션에 넣음: #6-2 Off면 Run 준비의 Check Test Protocol 단계를 건너뛰고 Protocol Setting에서 Apply한 Protocol 적용 | 반영 (안대로 · 답 Q8) |
| 2 | Policy Setting (TI-STN-01) | TI-STN-01-R05 | 7·8 "Service 계정" | #7 · #8 `User Type이 Service일 때` (POL-ACC-001) | 반영 (안대로 · 답 Q9) |
| 3 기준데이터 · Common UX 표기 (`glossary/` · COMM-4-b · `glossary/terms.csv`) | Cost Setting (TI-STN-01-01) | TI-STN-01-01-R01 | 300 ㎕ Tip, 1,000 ㎕ Tip | `300 μL Tip` · `1000 μL Tip` | 반영 (안대로 · 답 Q10) |
| 3 | Cost Setting (TI-STN-01-01) | TI-STN-01-01-R02 | Quantity "24 ea/rack" 등 | Quantity `{수량} ea ({n} {단위})` 모양 (예: `96 ea (1 rack)`) | 반영 (안대로 · 답 Q11) |
| 3 | Extraction Module Usage Setting (LI-STN-01-02) | LI-STN-01-02-R01 | 검사 항목 "RP1A", "Allplex_HPV28" | 검사 항목 `RP1` · `Allplex HPV28` | 반영 (안대로 · 답 Q14) |
| 3 | Comparison Simulation (TI-STN-01-03) | TI-STN-01-03-R01 | 검사 항목 "RB", "HPV28" | 검사 항목 `PB` · `Allplex HPV28` | 반영 (안대로 · 답 Q15) |
| 3 | Extraction Module Usage Setting (TI-STN-01-02) | TI-STN-01-02-R02 | 검사 항목 예시가 RP1~GI-P 일부 | 검사 항목 `glossary/test-items.csv` 30개 전체, 기본 체크는 그 파일의 M9600 · STARlet 칸대로 | 반영 (안대로 · 답 Q16) |
| 3 | Extraction Module Usage Setting (TI-STN-01-02) | TI-STN-01-02-R03 | "얼럿 배너" | #1 `Alert 배너` (문구 ID는 2단계 Alert 카탈로그에서 찾음) | 반영 (안대로 · 답 Q17) |
| 4 점검 발견 (Figma 버전 메모 · `archive/background/worklist.md`) | Cost Setting (TI-STN-01-01) | TI-STN-01-01-R03 | Reagents 탭 설명이 없음 (버전 메모 v2.1.14 "시약 목록 Assay pack에 따른 정렬") | 디스크립션에 넣음: Reagents 탭 정의 (세부정의 프레임의 목록 · Cost · 버튼 정의) | 반영 (안대로 · 답 Q12) |
| 4 | Cost Setting (TI-STN-01-01) | TI-STN-01-01-R04 | Consumable 품목은 씨젠 소모품·시약 새 버전 기준 | Consumables 품목을 `glossary/consumables.csv` 9개대로 (이름 같음), MM Tube `14 ea/rack` → `14 ea/socket` | 반영 (안대로 · 답 Q13) |
| 4 | Policy Setting (TI-STN-01) | TI-STN-01-R06 | 작성자 "BREX", Ver 2.0이나 버전 메모 v2.1.14 있음 | 화면 정보 Ver를 최신으로 | 제외 (2026-12-03, 바꾸지 않음 · 답 Q18) |
| 5 Claude가 안을 만든 항목 (`대기 (확인 필요)`) | Analyze Breakpoint (TI-STN-01-04) | TI-STN-01-04-R01 | [OK]만 설명. Breakpoint 계산 방식과 표시 항목 설명이 없음 | POL-TST-004 참조, 계산 방식 정의 필요 | 반영 (답 Q19) |

- 케이스 3 규칙과 부딪혀 뺀 항목 없음
- LI-STN-01-R02: asis 화면 MD(LI-STN-01) 화면 글자에 Cost Setting이 없음(T/L 차이 줄에도 "L에는 Cost Setting · Compare · [Save]가 없고") → 요청자 확인 4로 닫을지 물음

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
| 1 | 2026-12-03 | 1단계 · 절차 5 (6) | Extraction Module Usage Setting (TI-STN-01-02) 패널 화면 이름 `Device Usage Setting` → `Extraction Module Usage Setting`: 안대로 넣음 / 바꾸지 않음 / 이번엔 안 함 | TI-STN-01-02-R01 | | 안대로 넣음 (2026-12-03) |
| 2 | 2026-12-03 | 1단계 · 절차 5 (6) | Policy Setting (LI-STN-01) #3 Analyze Breakpoint 이동 `[LI-STN-01-03]` → `[LI-STN-01-04]`: 안대로 넣음 / 바꾸지 않음 / 이번엔 안 함 | LI-STN-01-R01 | | 안대로 넣음 (2026-12-03) |
| 3 | 2026-12-03 | 1단계 · 절차 5 (6) | Analyze Breakpoint (LI-STN-01-04) 패널 CID `LI-STN-01` → `LI-STN-01-04`: 안대로 넣음 / 바꾸지 않음 / 이번엔 안 함 | LI-STN-01-04-R01 | | 안대로 넣음 (2026-12-03) |
| 4 | 2026-12-03 | 1단계 · 절차 5 (6) | Policy Setting (LI-STN-01) Cost Setting은 T-IOS만: 이미 없음 · 반영 완료로 닫음 / 이번엔 안 함 | LI-STN-01-R02 | | 이미 없음 · 반영 완료로 닫음 (2026-12-03) |
| 5 | 2026-12-03 | 1단계 · 절차 5 (6) | Policy Setting (TI-STN-01) #1 `장비 상태` → `장비 통합 상태`: 안대로 넣음 / 바꾸지 않음 / 이번엔 안 함 | TI-STN-01-R01 | | 안대로 넣음 (2026-12-03) |
| 6 | 2026-12-03 | 1단계 · 절차 5 (6) | Policy Setting (TI-STN-01) #6-1 `세부정의 참고` → 시 · 분 입력 범위 규칙을 디스크립션에 풀어 쓰고 POL-TST-002 참고: 안대로 넣음 / 바꾸지 않음 / 이번엔 안 함 | TI-STN-01-R02 | | 안대로 넣음 (2026-12-03) |
| 7 | 2026-12-03 | 1단계 · 절차 5 (6) | Policy Setting (TI-STN-01) #5 선택지 Cyclic-CMTA · End Point-CMTA를 디스크립션에 넣음: 안대로 넣음 / 바꾸지 않음 / 이번엔 안 함 | TI-STN-01-R03 | | 안대로 넣음 (2026-12-03) |
| 8 | 2026-12-03 | 1단계 · 절차 5 (6) | Policy Setting (TI-STN-01) #6-2 뜻(Off면 Run 준비의 Check Test Protocol 단계를 건너뛰고 Protocol Setting에서 Apply한 Protocol 적용) 넣음: 안대로 넣음 / 바꾸지 않음 / 이번엔 안 함 | TI-STN-01-R04 | | 안대로 넣음 (2026-12-03) |
| 9 | 2026-12-03 | 1단계 · 절차 5 (6) | Policy Setting (TI-STN-01) #7 · #8 `Service 계정으로 로그인 시` → `User Type이 Service일 때`: 안대로 넣음 / 바꾸지 않음 / 이번엔 안 함 | TI-STN-01-R05 | | 안대로 넣음 (2026-12-03) |
| 10 | 2026-12-03 | 1단계 · 절차 5 (6) | Cost Setting (TI-STN-01-01) `300 ㎕ Tip` · `1,000 ㎕ Tip` → `300 μL Tip` · `1000 μL Tip`: 안대로 넣음 / 바꾸지 않음 / 이번엔 안 함 | TI-STN-01-01-R01 | | 안대로 넣음 (2026-12-03) |
| 11 | 2026-12-03 | 1단계 · 절차 5 (6) | Cost Setting (TI-STN-01-01) Quantity `96 ea/rack` → `96 ea (1 rack)` 모양: 안대로 넣음 / 바꾸지 않음 / 이번엔 안 함 | TI-STN-01-01-R02 | | 안대로 넣음 (2026-12-03) |
| 12 | 2026-12-03 | 1단계 · 절차 5 (6) | Cost Setting (TI-STN-01-01) Reagents 탭 정의(세부정의 프레임의 목록 · Cost · 버튼 정의)를 디스크립션에 넣음: 안대로 넣음 / 바꾸지 않음 / 이번엔 안 함 | TI-STN-01-01-R03 | | 안대로 넣음 (2026-12-03) |
| 13 | 2026-12-03 | 1단계 · 절차 5 (6) | Cost Setting (TI-STN-01-01) Consumables 품목을 기준데이터 9개대로(이름 같음, MM Tube `14 ea/rack` → `14 ea/socket`): 안대로 넣음 / 바꾸지 않음 / 이번엔 안 함 | TI-STN-01-01-R04 | | 안대로 넣음 (2026-12-03) |
| 14 | 2026-12-03 | 1단계 · 절차 5 (6) | Extraction Module Usage Setting (LI-STN-01-02) 검사 항목 `RP1A` · `Allplex_HPV28` → `RP1` · `Allplex HPV28`: 안대로 넣음 / 바꾸지 않음 / 이번엔 안 함 | LI-STN-01-02-R01 | | 안대로 넣음 (2026-12-03) |
| 15 | 2026-12-03 | 1단계 · 절차 5 (6) | Comparison Simulation (TI-STN-01-03) 검사 항목 `RB` · `HPV28` → `PB` · `Allplex HPV28`: 안대로 넣음 / 바꾸지 않음 / 이번엔 안 함 | TI-STN-01-03-R01 | | 안대로 넣음 (2026-12-03) |
| 16 | 2026-12-03 | 1단계 · 절차 5 (6) | Extraction Module Usage Setting (TI-STN-01-02) 검사 항목 30개 전체 · 기본 체크는 기준데이터의 M9600 · STARlet 칸대로: 안대로 넣음 / 바꾸지 않음 / 이번엔 안 함 | TI-STN-01-02-R02 | | 안대로 넣음 (2026-12-03) |
| 17 | 2026-12-03 | 1단계 · 절차 5 (6) | Extraction Module Usage Setting (TI-STN-01-02) #1 `얼럿 배너` → `Alert 배너`(문구 ID는 2단계 카탈로그에서 찾음): 안대로 넣음 / 바꾸지 않음 / 이번엔 안 함 | TI-STN-01-02-R03 | | 안대로 넣음 (2026-12-03) |
| 18 | 2026-12-03 | 1단계 · 절차 5 (6) | Policy Setting (TI-STN-01) 패널 Ver · 작성자(지금 Ver 2.0 · BREX): 3단계에서 asis 버전 메모를 보고 맞춤 / 바꾸지 않음 / 이번엔 안 함 | TI-STN-01-R06 | | 바꾸지 않음 (2026-12-03) |
| 19 | 2026-12-03 | 1단계 · 절차 5 (6) | Analyze Breakpoint (TI-STN-01-04) Breakpoint 계산 방식 · 그래프 표시 항목 정의: 반영(2단계 POL-TST-004로 안, 없으면 3단계 질문 대기) / 이번엔 안 함 | TI-STN-01-04-R01 | | 반영 (2026-12-03) |
| 20 | 2026-12-03 | 1단계 · 절차 5 (7) | 위 요건 목록과 흐름대로 진행할지 (2단계로 넘어갈지 함께) | 요건 1 | | 이대로 진행 (2026-12-03) |

## 이 작업의 논의 대상

| 논의 대상 | 상태 (논의 중 / 결정) | 내용 한 줄 | 5단계 반영 |
| --- | --- | --- | --- |

## 이 작업이 남긴 것

- 다른 화면의 반영 대기 항목:
- 고친 카탈로그 줄:
