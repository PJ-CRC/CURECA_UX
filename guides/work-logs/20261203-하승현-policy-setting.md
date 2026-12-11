---
status: 끝남            # 진행 중 | 끝남 | 멈춤
requester: 하승현
menu: Setting · Policy Setting (STN-01)
cids: [TI-STN-01, TI-STN-01-01, TI-STN-01-02, TI-STN-01-03, TI-STN-01-04, LI-STN-01, LI-STN-01-02, LI-STN-01-04]
policies: []
cid_system:
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3741-13057 (UX AI TEST 「Policy Setting_tobe(작업중)」 페이지)
test: false
basis_start: 2026-12-03 16:09 · history a1a159162
basis: 2026-12-08 12:50 · history 50aa4f4e5
basis_versions:
  rules: CURECA 작업규칙 @2026-12-07 13:28
  policy: 없음 (적용한 정책서 없음, 규칙 저장소 policy/ @2026-12-08 10:37)
  glossary: 없음 (적용한 기준데이터 없음, 규칙 저장소 glossary/ @2026-12-08 10:36)
  screens: 없음 (적용한 화면 정의서 없음, 규칙 저장소 screens/ @2026-12-08 11:33)
  common_ux: Common UX (common-ux/comm-index.md) @2026-12-07 16:09
started: 2026-12-03
---
# 작업 기록: Policy Setting 화면을 Policy Setting_asis 기준으로 Policy Setting_tobe 페이지에 다시 그림

## 단계

| 단계 | 끝낸 날 | 마침 점검 | 남긴 것 |
| --- | --- | --- | --- |
| 1. 시작 · 요건 정의 | 2026-12-03 | 요청자 확인 (2026-12-03) | 겹치는 다른 작업: 없음 |
| 2. 근거 · 분석 | 2026-12-03 | 요청자 확인 (2026-12-03) | |
| 3. 화면 설계 | 2026-12-04 | 기계 검사 통과 (2026-12-04) | 질문 대기 11 · 변경 확인 36 (사용자 확인 목록: 질문 대기 11 · 변경 확인 13) |
| 4. 수정 · 확인 | 2026-12-08 | 통과 (2026-12-08) | UX 확정 (2026-12-08) · UI 확정 (2026-12-08) |
| 5. 완료 | 2026-12-08 | 통과 (2026-12-08) | 반영 |

이어서 작업할 곳: 5단계 · 끝남 (2026-12-08)

## 요청

- 요청 글: "https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-522140 / 위 링크, 작업 페이지에 작업 진행해줘." (링크 = 같은 파일 「Policy Setting_asis」 페이지)
- 출처: Workbench 요청 R025 (하승현, 2026-12-03 16:06). 요청 페이지 「Policy Setting_tobe(작업중)」
- 이어 감: Workbench 요청 R004 (하승현, 2026-12-08 11:23) "다시 진행해줘. 질문 물어봐." → 4단계 절차 1 사용자 확인 목록을 다시 물음
- 공유 파일 없음

## 요건 목록

### 요건 1. Policy Setting 화면을 「Policy Setting_asis」 기준으로 「Policy Setting_tobe(작업중)」 페이지에 다시 그림
- 요청 상태: 최초
- 경로 분기 기준 (근거) · 읽는 강도: 8 옮겨 다시 그림 (케이스 3) (요청 글이 asis 페이지 링크와 "작업 페이지에 작업 진행", 바꾸는 요건 없음) · 케이스 3 (다시 그리기)
- 지나가는 단계: 1 → 2 → 3 → 4 → 5
- UI 작업: ~~대상 아님 (케이스 3 기본, 4단계 UX 확정 때 다시 정함)~~ 대상 바뀜 (2026-12-08, 하승현, UX 확정 때 확인 — 배치 · 요소 C31 ~ C36 · C43 · C44, 화면 표기 글자 C4 · C6 ~ C10 · C22 · C40 ~ C42 · C45(2026-12-08 요청자 확인 26 답으로 더함))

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
| 1 | 1. 기능 정의가 안 된 요소: 통화를 바꾸면 이미 입력한 Cost 값이 환산되는지 · 그대로인지 없음 | TI-STN-01-01 #1 | 2단계 (POL-TST-003), 못 풀면 3단계 질문 대기 | Q1 |
| 2 | 1. 기능 정의가 안 된 요소: 장비 상태가 Not Initialized · Ready가 아닐 때 비활성 범위가 ② ~ ⑦이라 ⑧ Sample Dispensing Options · ⑨ [Save]가 빠짐 | TI-STN-01 #1 · #8 · #9 | 2단계 (POL-TST-001) | C2 · C1 (근거로 풀림: POL-TST-001 규칙 3 기능 버튼 모두) |
| 3 | 1. 기능 정의가 안 된 요소: Comparison Simulation의 Simulation Type이 Order Date 하나뿐인데 선택 요소처럼 그려짐, 고른 날에 검사가 없을 때 무엇을 보여 주는지 없음 | TI-STN-01-03 #1 · #2 · #3 | 2단계 (POL-TST-004), 못 풀면 3단계 질문 대기 | Q2 (빈 날) · Simulation Type 표시는 3단계로 |
| 4 | 2. Alert · Confirm 보완 필요 지점: 값을 바꾼 뒤 저장하지 않고 다른 메뉴로 나가거나 팝업을 [Close]로 닫을 때 다시 묻는 Confirm이 없음 | TI-STN-01 #9, TI-STN-01-01 #5, TI-STN-01-02 #2 | 2단계 (Alert 카탈로그 · 정책) | C5 (Confirm_016) · Q3 (팝업 [Close]) |
| 5 | 4. 요청과 기존 화면이 맞지 않는 곳: Allow Protocol Changes Before Test 디폴트가 디스크립션은 On, 화면은 Off | TI-STN-01 #6-2 (LI-STN-01 화면도 Off) | 2단계 (POL-TST-001 규칙 8) | C3 (근거로 풀림: POL-TST-001 규칙 8 기본 On) |
| 6 | 4. 요청과 기존 화면이 맞지 않는 곳: Setting count 범위 1 ~ 94가 정책과 같은지 | TI-STN-01 #4-2 | 2단계 (POL-TST-003 · POL-TST-004) | 근거로 풀림 (POL-TST-004 규칙 2: 1~94) |
| 7 | 5. 대상 화면에서 찾은 고칠 점: Prioritize TAT Reduction 설명이 Policy Setting은 `Minimize turnaround time by prioritizing High-throughput Extraction`, Comparison Simulation은 끝에 `for device allocation.`이 더 있음 | TI-STN-01 · LI-STN-01 #4, TI-STN-01-03 #3 | 3단계 (같은 글로 맞춤, 언어셋 대조는 4단계) | 3단계로 |
| 8 | 5. 대상 화면에서 찾은 고칠 점: 세부정의 체크박스 해제 Case 표 머리 순서가 `Flexible Extraction | High-throughput Extraction`(본 화면은 High-throughput 먼저), Analyze Breakpoint 안내 `as the number of samples increase` → `increases` (문법) | TI-STN-01-02 세부정의, TI-STN-01-04 · LI-STN-01-04 안내 | 3단계 | 3단계로 |
| 9 | 5. 대상 화면에서 찾은 고칠 점: MM Tube 수량 단위 `14 ea/rack` → `14 ea/socket` (`glossary/consumables.csv`) | TI-STN-01-01 #3 | 3단계 (반영 대기 TI-STN-01-01-R04 답과 함께) | 근거로 풀림 (`glossary/consumables.csv` 14 ea/socket, 답 Q13) · C9 |
| 10 | 5. 대상 화면에서 찾은 고칠 점: Reagents 예시 품목이 기준데이터와 다름 — `ASL Standard Tube`는 `glossary/consumables.csv`에 없고 `Prelyser Standard Tube`가 빠짐, 수량 단위 `PBS Tub 100 rxns/rack` · `Saline Tub 100 rxns/rack` · `LB Tub (Prep) 100 rxns/rack` → `/set`, `LB Tub 96 rxns/rack` → `96 rxns/tub` | TI-STN-01-01 세부정의 Reagents 목록 | 3단계 (화면 예시 글자를 기준데이터로) | 3단계로 |
| 11 | 1. 기능 정의가 안 된 요소: 추출 장치 디폴트(M9600 / STARlet) 표가 asis에서 추출되지 않음 → `glossary/test-items.csv` M9600 · STARlet 칸으로 디폴트를 정하고, High-throughput · Flexible Extraction과 M9600 · STARlet 짝은 기준데이터로 확인 | TI-STN-01-02 세부정의 · #1 | 2단계 (기준데이터) | 근거로 풀림 (`glossary/test-items.csv` M9600 · STARlet 칸, POL-TST-005 정의: High-throughput Extraction = M9600 · Flexible Extraction = STARlet) |
| 12 | 5. 대상 화면에서 찾은 고칠 점: Analyze Breakpoint 버튼이 T [OK] · L [Close]로 다름 (닫기만 하는 같은 동작) | TI-STN-01-04 #1 · LI-STN-01-04 #2 | 3단계 (Common UX 팝업 버튼) | 3단계로 |
| 13 | 3. 반영 대기 TI-STN-01-04-R01이 `대기 (확인 필요)` (1단계 답 Q19 반영): Breakpoint 계산 방식 · 그래프 표시 항목 정의 | TI-STN-01-04 #1 · LI-STN-01-04 | 2단계 (POL-TST-004로 안), 못 풀면 3단계 질문 대기 | Q4 |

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
| 5 Claude가 안을 만든 항목 (`대기 (확인 필요)`) | Analyze Breakpoint (TI-STN-01-04) | TI-STN-01-04-R01 | [OK]만 설명. Breakpoint 계산 방식과 표시 항목 설명이 없음 | POL-TST-004 참조, 계산 방식 정의 필요 | 제외 (2026-12-08, 바꾸지 않음 — Q4의 답) |

- 케이스 3 규칙과 부딪혀 뺀 항목 없음
- LI-STN-01-R02: asis 화면 MD(LI-STN-01) 화면 글자에 Cost Setting이 없음(T/L 차이 줄에도 "L에는 Cost Setting · Compare · [Save]가 없고") → 요청자 확인 4로 닫을지 물음

## 근거

- 요건 1 읽는 강도: 케이스 3 (다시 그리기), 경로 분기 기준 8 그대로 (2026-12-03, 정책 찾는 길 ① ~ ⑤로 읽음. 더 무거운 기준으로 바뀐 것 없음)
- 고칠 화면에 `basis` 없음(To-Be 화면 MD가 빈 틀) → basis 뒤 바뀐 정책 확인은 하지 않음
- 걸린 논의 대상: DS-0024 (종료, POL-TST-001 규칙 8을 Policy Setting · Run Preparation Step 2로 고침 — 정책서에 반영됨), DS-0026 (종료, Not Initialized일 때 [Run] · [Quick Start]만 비활성 — POL-TST-001 규칙 3과 부딪히지 않음), DS-0001 (종료, L-IOS Client Mode 표). `논의 중` · `보류` 없음

**읽은 자료 목록**

| 요건 | 종류 | 자료 (ID · 파일) | 연결 근거 (왜 이 요건과 관련 있나) | 설계에 씀 (O / -) | 쓰는 화면 · 요소 | 설계에 쓸 규칙 (번호 · 문장, `-`면 쓰지 않는 이유) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 정책 | POL-TST-001 Policy Setting 공통 | ① 정책 `cids`에 8개 화면 모두 있음 | O | Policy Setting (TI-STN-01 · LI-STN-01) 배너 · 기능 버튼 · #5 · #6-2 · #7 · #8 · [Save], Cost Setting 노출 | 규칙 1 "Policy Setting은 T-IOS에서만 설정·변경함. L-IOS는 같은 항목을 조회만 함." / 규칙 2 "Cost Setting은 T-IOS에만 보임." / 규칙 3 "장비 통합 상태가 Not Initialized 또는 Ready일 때만 Policy Setting의 기능 버튼이 활성화됨. 그 밖의 상태에서는 화면 위 안내 배너를 보여 주고 기능 버튼을 비활성화함." / 규칙 4 "User Type이 Service일 때만 NC/PC Dispensing Order와 Sample Dispensing Options 영역을 보여 줌. Admin은 그 두 영역을 뺀 모든 항목을 봄" / 규칙 5 "NC/PC Dispensing Order 기본값은 NC-PC, Sample Dispensing Options 기본값은 96-DWP" / 규칙 6 "바꾼 값은 [Save]를 눌러 Confirm_010을 거쳐 저장함." / 규칙 7 "PCR Protocol … Cyclic-CMTA(High-Purity Magnetic Bead Extraction)와 End Point-CMTA(Target-Specific Magnetic Bead Extraction) 중에서 고르며, 기본값은 Cyclic-CMTA" / 규칙 8 "Allow Protocol Changes Before Test(기본 On) … Off이면 Protocol Setting에서 Apply한 Protocol을 그대로 쓰고 그 단계(Run Preparation Step 2)를 건너뜀" |
| 1 | 정책 | POL-TST-002 Test Cut-off Time | ① `cids`에 TI-STN-01 · LI-STN-01 | O | Policy Setting #6-1 Test Cut-off Time | 규칙 1 "기본값은 06:00이며 Policy Setting > General Setting에서 바꿈." / 규칙 2 "Test Cut-off Time이 되면 전날 오더 집계를 마감하고, Dashboard의 Today's Orders를 새 주기로 바꿈." (입력 범위는 정책에 없음 → 답 Q6대로 기존 세부정의의 시 · 분 범위를 풀어 씀) |
| 1 | 정책 | POL-TST-003 Cost Setting | ① `cids`에 TI-STN-01 · TI-STN-01-01 · TI-STN-01-03 · TI-STN-01-04 | O | Cost Setting (TI-STN-01-01) #1 ~ #5 · Reagents 탭, Policy Setting #4-3 | 규칙 1 "통화는 KRW, USD, EUR, GBP 중 하나이며 기본값은 USD임. 통화를 바꾸면 모든 단가 표시에 반영함." / 규칙 2 "품목마다 Usage를 켜야 단가를 입력할 수 있음. 단가는 0 이상의 숫자이며 소수점을 허용함." / 규칙 3 "Usage를 켠 품목이 1개 이상이고 단가가 비어 있지 않을 때 [Apply]로 저장함." / 규칙 4 "입력한 단가는 Analyze Breakpoint, Comparison Simulation, Statistical Analysis의 Test Cost 계산에 씀." / 규칙 5 "Cost Setting을 하지 않은 상태에서 Analyze Breakpoint를 누르면 Alert_046을 보여 줌." |
| 1 | 정책 | POL-TST-004 추출 장치 할당 정책 | ① `cids`에 TI-STN-01 · LI-STN-01 · TI-STN-01-03 · TI-STN-01-04 · LI-STN-01-04 | O | Policy Setting #4 · #4-2, Comparison Simulation (TI-STN-01-03), Analyze Breakpoint (TI-STN-01-04 · LI-STN-01-04) | 정의: Prioritize Cost Reduction "Sample 수가 입력한 기준(Setting count) 이상이면 High-throughput Extraction, 미만이면 Flexible Extraction을 먼저 씀", Prioritize TAT Reduction "High-throughput Extraction을 먼저 써서 TAT를 줄임" / 규칙 1 "기본값은 Prioritize Cost Reduction" / 규칙 2 "Setting count는 1~94 사이 정수이며, 1보다 작게 넣으면 1, 94보다 크게 넣으면 94로 바꿈." / 규칙 3 "Analyze Breakpoint는 Cost Setting의 단가로 계산한 최적 Sample 수(Breakpoint)를 보여 줌." / 규칙 4 "Comparison Simulation은 오늘부터 최대 3개월 전까지의 날짜 하나를 골라, 그날 진행한 검사로 두 정책의 Total Cost와 Total TAT를 비교해 보여 줌. 오늘을 고르면 조회한 시점까지의 검사로 계산함." / 예외 "Breakpoint 계산 방식은 화면에 정의가 없음" → Q4 |
| 1 | 정책 | POL-TST-005 Extraction Module Usage Setting | ① `cids`에 TI-STN-01 · TI-STN-01-02 · LI-STN-01-02 | O | Extraction Module Usage Setting (TI-STN-01-02 · LI-STN-01-02) | 정의 "High-throughput Extraction(M9600)과 Flexible Extraction(STARlet)", "검사 항목 목록과 기본값은 `glossary/test-items.csv`의 M9600·STARlet 칸이 기준" / 규칙 1 "Assay Pack에 있는 모든 검사 항목을 보여 줌." / 규칙 3 "검사 항목마다 최소 1개의 추출 Module은 사용으로 둬야 함. 마지막 하나를 끄려고 하면 끄지 않고 안내 배너를 보여 줌." / 규칙 4 "T-IOS에서만 바꾸며, L-IOS는 조회만 함." |
| 1 | 정책 | POL-TST-010 검사 항목과 조합 검사 | ① `cids`에 TI-STN-01-02 | O | Extraction Module Usage Setting · Comparison Simulation 검사 항목 예시 | 규칙 1 "화면설계서의 예시 값도 이 실제 값(`glossary/test-items.csv` …)을 씀." / 규칙 5 "검사 항목별 추출 장치 사용 가능 여부는 POL-TST-005를 따름." |
| 1 | 정책 | POL-ACC-001 User Type과 권한 | ④ POL-TST-001 규칙 4가 가리킴 | O | Policy Setting #7 · #8 (TI-STN-01 · LI-STN-01) | 규칙 5 "User Type이 Service일 때만 쓸 수 있는 기능: … Policy Setting의 NC/PC Dispensing Order·Sample Dispensing Options 영역" |
| 1 | 기준 자료 | `policy/permission-matrix.csv` Setting > Policy Setting 줄 | ④ POL-TST-001 · POL-ACC-001 `data`, 0번 User Type 확인 | O | 8개 화면 0번 User Type | All: Service O · Admin O · User X (T-IOS에서 설정·변경 / L-IOS는 View) / NC/PC Dispensing Order 영역 · Sample Dispensing Options 영역: Service만 / Cost Setting: Service O · Admin O · User X, T-IOS만. asis `user_type` [Service, Admin]과 같음 |
| 1 | 기준 자료 | `policy/client-mode-matrix.csv` Setting > Policy Setting 줄 | ④ POL-ACC-001 `data`, 0번 L-IOS Client Mode 확인 (L-IOS 화면만) | O | LI-STN-01 · LI-STN-01-02 · LI-STN-01-04 0번 | All: Main Mode O · Console Mode O · MS Mode O. asis `client_mode`와 같음 |
| 1 | 기준 자료 | `glossary/test-items.csv` | ④ POL-TST-005 · POL-TST-010 `data` | O | Extraction Module Usage Setting 목록 · 기본 체크, Comparison Simulation 검사 항목 | 검사 항목 30개 UI 표기 순서대로. M9600(High-throughput Extraction) X인 항목: PB · Allplex HPV28 · Allplex HPV HR · Anyplex II HPV HR · STI-12 · STI-EA · GU · VS · CGMT · BV plus · STI-EAQ · STI-7e (STARlet은 30개 모두 O) |
| 1 | 기준 자료 | `glossary/consumables.csv` | ③ 반영 대기 TI-STN-01-01-R04 · 답 Q13 | O | Cost Setting Consumables · Reagents 예시 | Consumable 9개: Wide Bore Tip 96 ea/rack · 1000 μL Tip 96 ea/rack · 300 μL Tip 96 ea/rack · Empty Standard Tube 48 ea/rack · MM Tube 14 ea/socket · PCR Plate 1 ea · Sealing Film 기본값 100 ea · 96-DWP 1 ea · Stool Swab 24 ea/rack. Reagent(전처리) PBS · Saline · Prelyser Standard Tube 48 rxns/rack, PBS · Saline · LB Tub (Prep) 100 rxns/set, STARMag M96 Kit 96 rxns/DWP, STARMag Universal Cartridge Kit LB Tub 96 rxns/tub |
| 1 | 기준 자료 | `glossary/glossary.md` 표기 규칙 | ③ 반영 대기 TI-STN-01-01-R01 · R02 | O | Cost Setting Quantity · Tip 이름 | "Consumable 수량: `{수량} ea ({n} {단위})`. 낱개 입고는 `{수량} ea`" / "Reagent 수량: `{quantity} {baseUnit} ({n} {packagingUnit})`" / "μL이 들어간 모든 이름은 숫자와 μL 사이를 띄어 씀" / "단위는 1개면 단수, 2개 이상이면 뒤에 s" |
| 1 | 기준 자료 | `glossary/status-values.csv` 장비 통합 상태 | ③ 반영 대기 TI-STN-01-R01 | O | Policy Setting #1 배너 · 비활성 조건 | 장비 통합 상태 UI 표기: Not Initialized · Initializing · Ready · Running · Partial Running · Stopping · Paused · Error |
| 1 | Alert | `alert/alert-catalog.csv` Alert_046 | 디스크립션 #4-3에 나옴 | O | Policy Setting (TI-STN-01) #4-3 | Alert · Error. "Cost setting is required to analyze the breakpoint." / "Enter the prices of consumables and reagents in [Cost setting]." / OK 선택 시 → 닫힘, 데이터 반영 없음. 사용 화면 TI-STN-01 |
| 1 | Alert | `alert/alert-catalog.csv` Confirm_010 · Alert_017 | 디스크립션 #9 · TI-STN-01-01 #5 · TI-STN-01-02 #2에 나옴 | O | Policy Setting [Save], Cost Setting · Extraction Module Usage Setting [Apply] | Confirm_010 Confirm · Progress "Would you like to save?" OK · Close, "OK 선택 시 → 데이터 저장 & Alert_017 노출 / Close 선택 시 → 해당 Alert 닫힘" (사용 화면에 TI-STN-01 · TI-STN-01-01 · TI-STN-01-02 있음). Alert_017 Done "The save is complete." OK — 사용 화면에 이 세 화면이 없음 → 5단계에서 카탈로그 사용 화면에 더함 |
| 1 | Alert | `alert/alert-catalog.csv` Confirm_016 | 뒤 단계용 확인 항목 4 (저장하지 않고 나갈 때) | O | Policy Setting (TI-STN-01) 메뉴 이탈 | Confirm_016 "수정한 내역을 저장하지 않고 메뉴를 이탈할 경우" "Leave without saving?" (사용 화면 LI-STN-02 · TI-STN-02 · TI-STN-04-01-T · TI-STN-04-02-T 등 같은 Setting 메뉴) → C5 |
| 1 | Alert | `alert/toast-catalog.csv` | 디스크립션에 Toast 없음 | - | | (Policy Setting은 Confirm_010 → Alert_017. System Setting의 Toast_003은 다른 화면) |
| 1 | 장비 | `policy/modules/ht-extraction.md` · `flexible-extraction.md` | ⑤ 화면에 High-throughput Extraction · Flexible Extraction이 나옴 | O | Extraction Module Usage Setting 머리, Analyze Breakpoint 범례, Policy Setting #4 | High-throughput Extraction = M9600 (96-DWP 단위, Sample이 많을 때), Flexible Extraction = STARlet (Cartridge 방식, Sample이 적을 때). 관련 정책 POL-TST-004 · 005 |
| 1 | 논의 대상 | DS-0024 | ③ POL-TST-001 규칙 8 | O | Policy Setting #6-2 안내 글 | 종료. Check Test Protocol 단계는 Run Preparation Step 2, 설정 위치는 Policy Setting (→ C4) |
| 1 | 논의 대상 | DS-0026 · DS-0001 | POL-TST-001 규칙 3 · client-mode 표 | - | | (종료. 규칙 3 · 화면과 부딪히지 않음) |
| 1 | Common UX | COMM-5-m Popup Type 1 · 3 | 정책 · 기준데이터가 없는 팝업 닫기 동작 | O | Cost Setting · Extraction Module Usage Setting [Close], Comparison Simulation · Analyze Breakpoint 버튼 | Basic Popup "케이스 1 단순 정보 전달: 우측 상단 X + 하단 닫기 1개(Filled)" / "케이스 2 입력 · 선택 후 저장: 하단 취소(Outlined) + 저장(Filled)" / Confirm "결과 안내가 필요할 경우 OK 선택 후 Alert 노출" |
| 1 | Common UX | COMM-5-w Validation Check | 정책에 없는 입력 검사 (Cost · Setting count · Test Cut-off Time) | - | | (입력 범위는 정책 · 답 Q6로 정해짐. Error 상태 표시는 3단계 컴포넌트 몫) |
| 1 | Common UX | COMM-5-c Button | [Save] 활성 조건 | - | | (Button Type 정의에 활성 조건이 없음) |
| 1 | Common UX | COMM-5-d Calendar | Comparison Simulation #1-1 | - | | (날짜 범위는 POL-TST-004 규칙 4. Common UX Date Calendar는 기간 선택만 있어 단일 날짜 컴포넌트는 3단계에서 고름) |

**관련 자료 없는 영역 · 요소**

| 화면 · 영역 · 요소 | 없는 것 (정책 / 기준데이터) | Common UX Type (COMM 번호 / 없음) | 2단계 처리 (C 번호 · Q 번호 / 3단계 요소 결정으로) |
| --- | --- | --- | --- |
| Policy Setting (TI-STN-01) #9 [Save] 활성 조건 | 정책 (규칙 6은 저장 경로만) | 없음 (COMM-5-c에 활성 조건 없음) | 3단계 요소 결정으로 |
| Policy Setting (TI-STN-01) 저장하지 않고 다른 메뉴로 나감 | 정책 (Alert 카탈로그에는 Confirm_016 있음) | 없음 | C5 |
| Cost Setting (TI-STN-01-01) · Extraction Module Usage Setting (TI-STN-01-02) 값을 바꾼 뒤 [Close] | 정책 · Alert 카탈로그 (팝업 닫기용 Confirm 없음) | COMM-5-m Type 1 | Q3 |
| Cost Setting (TI-STN-01-01) #2 Consumables / Reagents 탭 | 정책 | COMM-5-s Tab | 3단계 요소 결정으로 |
| Comparison Simulation (TI-STN-01-03) #1 Simulation Type 표시 | 정책 (Order Date 하나뿐) | 없음 | 3단계 요소 결정으로 |
| Comparison Simulation (TI-STN-01-03) 고른 날에 진행한 검사가 없을 때 | 정책 | 없음 | Q2 |
| Analyze Breakpoint (TI-STN-01-04 · LI-STN-01-04) 그래프 계산 방식 · 표시 항목 | 정책 (POL-TST-004 예외) | 없음 | Q4 |
| Policy Setting (LI-STN-01) #3 Analyze Breakpoint, Cost Setting을 하지 않았을 때 | 정책 · Alert 카탈로그 (Alert_046 사용 화면은 TI-STN-01만) | 없음 | Q5 |
| Extraction Module Usage Setting (TI-STN-01-02) #1-1 Alert 배너 문구 ID | Alert 카탈로그 (배너 줄이 없음) | 없음 | 3단계 요소 결정으로 (문구는 기존 화면 글자) |

**대조**

| 요건 · 화면 · 요소 | 결과 | 근거 | 다음 |
| --- | --- | --- | --- |
| Policy Setting (TI-STN-01) #1 배너 노출 "디폴트 : 항상 노출" | 기존 화면이 정책과 다름 | POL-TST-001 규칙 3 (그 밖의 상태에서 배너) | C1 |
| Policy Setting (TI-STN-01) #1 비활성 범위 ② ~ ⑦ (⑧ · ⑨ 빠짐) | 기존 화면이 정책과 다름 | POL-TST-001 규칙 3 (기능 버튼 모두) | C2 |
| Policy Setting (TI-STN-01) #1 "장비 상태" | 정책에 있음 | POL-TST-001 규칙 3, 반영 대기 TI-STN-01-R01 (답 Q5) | 3단계 디스크립션에 POL-TST-001 |
| Policy Setting (TI-STN-01 · LI-STN-01) #6-2 기본값: 디스크립션 On · 화면 Off | 기존 화면이 정책과 다름 | POL-TST-001 규칙 8 (기본 On) | C3 |
| Policy Setting (TI-STN-01 · LI-STN-01) #6-2 안내 글 'Run Preparation Step. 4' | 기존 화면이 정책과 다름 | POL-TST-001 규칙 8 (Run Preparation Step 2), DS-0024 | C4 |
| Policy Setting (TI-STN-01) 저장하지 않고 메뉴 이탈 | 기존 화면이 정책과 다름 (Alert 카탈로그) | Confirm_016 (같은 Setting 메뉴 System Setting · LIS Setting) | C5 |
| Policy Setting (TI-STN-01) #4-2 Setting count 1 ~ 94 | 정책에 있음 | POL-TST-004 규칙 2 | 3단계 디스크립션에 POL-TST-004 |
| Policy Setting (TI-STN-01) #4-3 Cost Setting 미설정 → Alert_046 | 정책에 있음 | POL-TST-003 규칙 5, Alert_046 | 3단계 그대로 |
| Policy Setting (TI-STN-01) #5 · #7 · #8 · #9 | 정책에 있음 | POL-TST-001 규칙 4 ~ 7, POL-ACC-001 규칙 5, Confirm_010 | 3단계 디스크립션에 정책 ID |
| Policy Setting (TI-STN-01) #6-1 Test Cut-off Time 기본값 · 입력 범위 | 정책에 있음 (기본값) · 입력 범위는 답 Q6 | POL-TST-002 규칙 1 | 3단계 디스크립션에 POL-TST-002 |
| Cost Setting (TI-STN-01-01) #1 통화를 바꿀 때 입력한 Cost 값 | 정책에 없음 (환산 여부) | POL-TST-003 규칙 1 ("모든 단가 표시에 반영"만) | Q1 |
| Cost Setting (TI-STN-01-01) #4 · #5 Usage · Cost · [Apply] | 정책에 있음 | POL-TST-003 규칙 2 · 3 | 3단계 디스크립션에 POL-TST-003 |
| Cost Setting (TI-STN-01-01) Tip 이름 · Quantity 표기 · MM Tube | 기존 화면이 정책과 다름 (기준데이터) | `glossary/glossary.md` 표기 규칙, `glossary/consumables.csv`, 반영 대기 R01 · R02 · R04 | C8 · C9 |
| Extraction Module Usage Setting (TI-STN-01-02) 기본 체크 (asis 표 추출 빠짐) | 정책에 있음 | POL-TST-005 정의 · 규칙 2, `glossary/test-items.csv` M9600 · STARlet 칸 | 3단계 그 칸대로 |
| Extraction Module Usage Setting (TI-STN-01-02) #1 마지막 체크 해제 | 정책에 있음 | POL-TST-005 규칙 3 | 3단계 디스크립션에 POL-TST-005 |
| Extraction Module Usage Setting (LI-STN-01-02) 검사 항목 `RP1A` · `Allplex_HPV28` | 기존 화면이 정책과 다름 (기준데이터) | `glossary/test-items.csv`, 반영 대기 LI-STN-01-02-R01 (답 Q14) | C6 |
| Comparison Simulation (TI-STN-01-03) 날짜 범위 · 계산 | 정책에 있음 | POL-TST-004 규칙 4 | 3단계 디스크립션에 POL-TST-004 |
| Comparison Simulation (TI-STN-01-03) 검사 항목 `RB` · `HPV28` | 기존 화면이 정책과 다름 (기준데이터) | `glossary/test-items.csv`, 반영 대기 TI-STN-01-03-R01 (답 Q15) | C7 |
| Comparison Simulation (TI-STN-01-03) 빈 날 | 정책에 없음 | POL-TST-004 규칙 4 | Q2 |
| Analyze Breakpoint (TI-STN-01-04 · LI-STN-01-04) 계산 방식 · 표시 항목 | 정책에 없음 | POL-TST-004 규칙 3 · 예외, 반영 대기 TI-STN-01-04-R01 (답 Q19) | Q4 |
| 8개 화면 0번 User Type · L-IOS Client Mode | 정책에 있음 (asis 값과 같음) | `policy/permission-matrix.csv`, `policy/client-mode-matrix.csv` | 3단계 0번 그대로 |

**정책 수정 범위**

| # | 바꿈 / 더함 | 정책 ID · 규칙 (또는 기준 자료) | 변경 전 | 변경 후 (안) | 논의 대상 |
| --- | --- | --- | --- | --- | --- |
| 없음 | | | | | |

- 정책을 바꾸거나 더할 곳 없음. Breakpoint 계산 방식(Q4) · 통화 환산(Q1) · 빈 날(Q2)은 화면에서 물을 것이라 질문 대기로 둠. 답이 정책을 바꾸면 4단계에서 논의 대상으로 올림
- 기준 자료 고칠 것 (5단계): Alert 카탈로그 Alert_017 사용 화면에 TI-STN-01 · TI-STN-01-01 · TI-STN-01-02 더함, Confirm_016 사용 화면에 TI-STN-01 더함 (C5 답이 맞음이면)

**용어 목록**

| 원래 표현 | 표준어 | 어디서 | 새 용어면 처리 | 찾은 때 (2단계 / 3단계) |
| --- | --- | --- | --- | --- |
| Service 계정으로 로그인 시 · 그 외 계정 | User Type이 Service일 때 · 그 밖의 User Type | TI-STN-01 #7 · #8, LI-STN-01 #4 · #5 | | 2단계 |
| 장비 상태 | 장비 통합 상태 | TI-STN-01 #1 | | 2단계 |
| 핵산 추출 장비 · 추출 장비 | 추출 Module (High-throughput Extraction · Flexible Extraction) | TI-STN-01-02 세부정의 (디폴트 Setting 정의 · 체크박스 해제 Case 제목) | | 2단계 |
| 핵산 추출 | Nucleic Acid Extraction | TI-STN-01-02 세부정의 | | 2단계 |
| 시약 · 전처리, 추출, PCR 시약 | Reagent · Sample Preparation, Nucleic Acid Extraction, PCR Reagent | TI-STN-01-01 세부정의 #1, TI-STN-01-02 세부정의 | | 2단계 |
| 변경 이벤트 | 값 변경 (Event는 장비 Event를 뜻해 쓰지 않음) | TI-STN-01 #9, TI-STN-01-02 #2 | | 2단계 |
| 팝업 | Popup | TI-STN-01 #2 · #3 · #4-1 · #4-3, TI-STN-01-01 #5 · 세부정의 #3, TI-STN-01-02 #1 · #2, TI-STN-01-03 #4, TI-STN-01-04 #1, LI-STN-01 #2 · #3, LI-STN-01-02 #2, LI-STN-01-04 #2 | | 2단계 |
| 디폴트 · 기본값 | Default | TI-STN-01 #1 · #4 · #5 · #6-1 · #6-2 · #7 · #8 · #9, TI-STN-01-01 #1 · #2 · #4 · 세부정의 #2, TI-STN-01-02 #1 · #2 · 세부정의, TI-STN-01-03 #1, LI-STN-01 #4 · #5 | | 2단계 |
| 체크박스 | Checkbox | TI-STN-01-02 #1 · 세부정의, LI-STN-01-02 | | 2단계 |
| 얼럿 배너 | Alert 배너 | TI-STN-01-02 #1 (1-1) | | 2단계 |
| 공통 UX | Common UX | TI-STN-01-03 #1-1 | | 2단계 |
| 300 ㎕ Tip · 1,000 ㎕ Tip | 300 μL Tip · 1000 μL Tip | TI-STN-01-01 #3 화면 글자 | | 2단계 |
| RP1A · Allplex_HPV28 | RP1 · Allplex HPV28 | LI-STN-01-02 화면 글자, TI-STN-01-02 세부정의 | | 2단계 |
| RB · HPV28 | PB · Allplex HPV28 | TI-STN-01-03 #2 화면 글자 | | 2단계 |
| Device Usage Setting | Extraction Module Usage Setting | TI-STN-01-02 패널 화면 이름 · path | | 2단계 |
| TIOS · LIOS | T-IOS · L-IOS | 8개 화면 LNB 머리 (Navigation/LNB 컴포넌트 글자라 3단계에서 고치지 않음) | | 2단계 |

## 설계

### 화면별 작업
<!-- 절차 1번 순서 2에서 그릴 T · L 한 쌍마다 줄을 만들어 따른 케이스 · 요건 번호를 채우고, 그 쌍을 다 그리면 공통 3-10에서 섹션 · 기획 프레임 · 상태 · 케이스 프레임 링크를 채웁니다. -->
| T · L 한 쌍 | 따른 케이스 | 요건 번호 | 섹션 | 기획 프레임 | 상태 · 케이스 프레임 |
| --- | --- | --- | --- | --- | --- |
| TI-STN-01 / LI-STN-01 | 3 | 1 | T [`5082:6`](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5082-6) · L [`5082:15`](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5082-15) | T [`5180:27747`](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5180-27747) · L [`5183:1068`](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5183-1068) | 그림 · Case T [`5182:1013`](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5182-1013) · L [`5183:1850`](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5183-1850) |
| TI-STN-01-01 / (짝 없음) | 3 | 1 | T [`5082:7`](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5082-7) | T [`5180:28196`](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5180-28196) | 그림 · Case [`5180:28453`](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5180-28453) |
| TI-STN-01-02 / LI-STN-01-02 | 3 | 1 | T [`5082:8`](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5082-8) · L [`5082:16`](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5082-16) | T [`5180:27056`](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5180-27056) · L [`5185:4272`](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5185-4272) | 그림 · Case T [`5180:28680`](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5180-28680) (L 케이스 없음) |
| TI-STN-01-03 / (짝 없음) | 3 | 1 | T [`5082:9`](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5082-9) | T [`5180:27276`](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5180-27276) | 그림 · 케이스 없음 |
| TI-STN-01-04 / LI-STN-01-04 | 3 | 1 | T [`5082:10`](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5082-10) · L [`5082:17`](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5082-17) | T [`5182:886`](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5182-886) · L [`5182:1209`](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5182-1209) | 그림 · 케이스 없음 |

### 컴포넌트 없이 그린 요소
<!-- 5단계 완료 때 Common UX 후보 목록으로 올라가는 표(지금은 올리지 않음, flow/5-done.md 절차 2번 순서 6). 요소 이름 뒤 괄호에 종류를 적습니다(예: 새로고침 (아이콘 버튼)). -->
| 요소 이름 (종류) | 하는 일 | 쓴 곳 (CID · 디스크립션 번호) | 어디서 (후보 ID / 신규로 만듦 / 기존 화면에서 따옴) | 원본 요약 (기존 화면에서 따옴만: 크기 · 모서리 · 줄 × 칸 · 도형 · 글자 · 인스턴스) | Figma 링크 |
| --- | --- | --- | --- | --- | --- |
| Dim (데이터 없는 틀) | Popup 뒤 화면 가림 | TI-STN-01-01 화면 | 기존 화면에서 따옴 | 원본 scrim 1702×1026 · 검정 · 레이어 불투명도 0.7 · 도형 1 → 1920×1026로 그림 (LNB를 빼서 화면 전체, C33) | [링크](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5180-28197) |
| Popup 틀 (Common UX에 없음, COMM-5-m Basic Popup은 PC 컴포넌트 없음) | Cost Setting Popup 바탕 | TI-STN-01-01 화면 · Case 1 | 기존 화면에서 따옴 | 1096×699 · 모서리 20 · 흰색 · 잘라냄 · Popup{Type=Header} 인스턴스 1(24, Contents · Title 끔) + containter(좌우 40 · 아래 40) · 글자 0 | [링크](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5180-28198) |
| 화면 제목 Cost Setting (Common UX에 없음, 그냥 글자) | Popup 제목 | TI-STN-01-01 화면 · Case 1 | 기존 화면에서 따옴 | 글자 1 · Inter Bold 24 · #0E1012 · 줄 높이 34 | [링크](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5180-28198) |
| Usage 칸 (Table/Cell은 글자만 — Toggle Switch 칸) | 행 사용 여부 Switch를 담는 표 칸 | TI-STN-01-01 #4 | 기존 화면에서 따옴 | 원본 Table 칸 140×40 · 안쪽 8,10 · 칠 없음(선은 행에 #DDDDDD) · 인스턴스 1(Switch/On,Off) → 152×48, 아래 선 1 #E1E6EC(옆 Table/Cell 선에 맞춤), 안은 Common UX Toggle Switch Basic M | [링크](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5180-28198) |
| Cost per Package 칸 · 입력란 (Text Input은 단위 글자 자리 없음 — 값 0 + USD) | 단가 입력란 | TI-STN-01-01 #4-1 · Case 1 (2) | 기존 화면에서 따옴 | Form/Input Text Box 192×26 · 모서리 2.67 · 선 0.67 · 1줄 × 2칸(값 · USD) · 도형 0 · 글자 2(Inter Regular 14, 줄 높이 20) · 인스턴스 0 · 켜짐 #FFFFFF/#C6CDDA/글 #0E1012, 꺼짐 #F0F1F3/#DEE2E7/글 #C5CCD5. Text Input으로 바꿀 여지: 값 입력란 | [링크](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5180-28198) |
| 케이스 조각 바탕 (데이터 없는 틀) | Case 1-1 조각 바탕 | TI-STN-01-01/Case > Case 1 | 기존 화면에서 따옴 | 원본 1531×820 · #E9EDF4 · 모서리 0 (케이스 패널까지 품음) → 1144×839 (케이스 패널을 옮기지 않아 Popup + 여백 24 · 28) | [링크](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5180-28459) |
| Popup 틀 (팝업 틀) | Popup 바탕(흰색, 모서리 20, 안쪽 여백 24·40·40·40) | TI-STN-01-02 0 (LI-STN-01-02 같음) | 기존 화면에서 따옴 | 804 폭, 흰색, r20, 세로 자동 배치(원본: Popup 머리 띠 인스턴스 24 + containter 804, 안쪽 0·40·40·40), 이유: Common UX에 PC Popup 틀 컴포넌트 없음 (COMM-5-m Basic Popup) | [링크](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5180-27058) |
| Dim (바탕 도형) | Popup 뒤 화면 가림 | TI-STN-01-02 0 (LI-STN-01-02 같음) | 기존 화면에서 따옴 | #000000 70%, 원본 scrim 1702×1026(LNB 오른쪽) → 1920×1026 (공통 3-9 Dim만 깔기), 데이터 없는 틀 | [링크](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5180-27056) |
| Product 머리 칸 (표 머리) | Product 열 제목(두 줄 높이) | TI-STN-01-02 1, Case 1 (LI-STN-01-02 같음) | 기존 화면에서 따옴 | 원본 120×70 #F3F3F3, 오른쪽 선 #DDDDDD 1, 글 Product 12 Bold 가운데 → 150×72(열 폭 넓힘), 이유: Table/Header Cell 높이 36 고정이라 두 줄 머리 칸(72) 못 담음 | [링크](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5180-27060) |
| Checkbox 칸 (표 칸) | 검사 항목별 추출 Module 선택 칸 | TI-STN-01-02 1, Case 1 (LI-STN-01-02 같음) | 기존 화면에서 따옴 | 원본 302×40, 아래 선 #DDDDDD 1(오른쪽 열은 왼쪽 선도), 가운데 Circle Checkbox 24 → 287×48(Table/Cell 행 높이 48 · Product 열 150에 맞춤), 이유: Table/Cell은 글자만 담음(Checkbox 못 담음). Checkbox는 Common UX Checkbox Type=Circle Checkbox | [링크](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5180-27060) |
| 스크롤 막대 (바탕 도형) | 목록 스크롤 표시 | TI-STN-01-02 1 (LI-STN-01-02 같음) | 기존 화면에서 따옴 | 4×300 #838C96 r9999, 표 오른쪽 7px · 머리 아래, 데이터 없는 틀 | [링크](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5180-27269) |
| 케이스 조각 바탕 · Popup 조각 · 화살표 (바탕 도형) | Case 1 조각 바탕(#E9EDF4 1819 폭), 잘린 Popup 조각 2개, 화살표 선 | TI-STN-01-02 Case 1 (LI-STN-01-02 같음) | 기존 화면에서 따옴 | 원본 1819×518 #E9EDF4, Popup 조각 804×390(잘림) 2개, Line 50 화살표(원본 복제) → 행 48 · 버튼 L로 조각 높이 늘어 1819×539, 데이터 없는 틀 | [링크](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5180-28686) |
| Default 표 이미지 2장 (케이스 조각의 이미지) | M9600 / STARlet Default 표 | TI-STN-01-02 Case 2 (LI-STN-01-02 같음) | 기존 화면에서 따옴 | 이미지 624×700 · 616×700, 바탕 #E9EDF4 1819 폭(원본 복제), 데이터 없는 틀(이미지) | [링크](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5180-28923) |
| Popup 틀 (데이터 없는 틀) | Popup 바탕(흰색, 모서리 20) | TI-STN-01-03 0 | 기존 화면에서 따옴 | 1220×824 r20, 머리 72 + containter(패딩 0/40/40/40) > contents 세로 간격 24, 흰 바탕 (그린 것 1220×851: 버튼 높이 48 · 글꼴 차이) | [링크](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5180-27278) |
| Dim (데이터 없는 틀) | Popup 뒤 화면 가림 | TI-STN-01-03 0 | 기존 화면에서 따옴 | 원본 scrim 1702×1026 #000000 70% (그린 것 1920×1026, LNB 빼고 화면 전체) | [링크](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5180-27276) |
| 화면 제목 Comparison Simulation (Common UX에 없음 (제목 글자, COMM 없음)) | Popup 제목 | TI-STN-01-03 0 | 기존 화면에서 따옴 | 글 1개, Inter Bold 24, #0E1012, 274×34 | [링크](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5180-27287) |
| 전체 Test/Sample 개수 카드 (Total 줄 · 검사 항목 칩 10개, List Card는 큰 숫자 · 칩 줄을 담지 못함) | 고른 날의 전체 Test/Sample 개수와 검사 항목 코드 | TI-STN-01-03 2 | 기존 화면에서 따옴 | 1140×168 r6, 테두리 #999999 50%, 패딩 20 · 간격 24, 프레임 6 · 글 15(숨김 1: Total product count 묶음) · 인스턴스 10 (Tag Status{Style=Active}, asis 라이브러리 컴포넌트 그대로 불러옴). Card/List로 바꿀 여지: Total 줄 | [링크](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5180-27309) |
| Cost · TAT 우선순위 카드 2개 (정책 제목 · 지표 상자 2 · 설명 글, Card/List는 큰 숫자 지표 상자를 담지 못함) | 우선순위별 Total Cost · Total TAT 비교 | TI-STN-01-03 3 | 기존 화면에서 따옴 | 1140×330(그린 것 1140×355, Inter 설명 글이 한 줄 늘어 두 카드 높이를 맞춤), 카드 563×330 r6 테두리 #000000 50%, 지표 상자 523×92 r6 테두리 #999999 50%, 프레임 14 · 글 12 · 인스턴스 0. Card/List로 바꿀 여지: Total Cost · Total TAT 줄 | [링크](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5180-27351) |
| Popup 틀 (데이터 없는 틀) | Popup 바탕 | TI-STN-01-04 0 | 기존 화면에서 따옴 | 828×852 r20, 머리 72 + containter(패딩 0/40/40/40) > contents 세로 간격 36 (그린 것 828×856) | [링크](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5182-888) |
| Dim (데이터 없는 틀) | Popup 뒤 화면 가림 | TI-STN-01-04 0 | 기존 화면에서 따옴 | 원본 scrim 1702×1026 #000000 70% (그린 것 1920×1026) | [링크](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5182-886) |
| 화면 제목 Analyze Breakpoint (Common UX에 없음 (제목 글자, COMM 없음)) | Popup 제목 | TI-STN-01-04 0 | 기존 화면에서 따옴 | 글 1개 Inter Bold 24, 229×34 | [링크](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5182-897) |
| Optimal samples count 상자 (라벨 · 큰 숫자, Card/List는 큰 숫자를 담지 못함) | 최적 Sample 수 표시 | TI-STN-01-04 2 | 기존 화면에서 따옴 | 748×92 r6 테두리 #999999 50%, 패딩 20, 프레임 1 · 글 2(14 Regular / 28 Bold) | [링크](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5182-898) |
| Breakpoint 그래프 (Common UX에 없음 (차트, COMM 없음)) | Sample 수별 Test당 비용 곡선과 Breakpoint | TI-STN-01-04 3 | 기존 화면에서 따옴 | 그룹 539×276, 선 · 벡터 7(빨강 #FF0000 · 파랑 #0051FF 곡선, 축 2, 범례 선 2, 점선 1) · 원 1 · 글 5 (그린 것 545×276, Inter 글 폭 차이) | [링크](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5182-902) |
| 안내 문구 (Info Box는 글머리 목록 · 굵게 · 각주 크기 다른 여러 단락을 담지 못함) | Breakpoint 뜻 · 추출 Module 특징 · 계산 기준 | TI-STN-01-04 4 | 기존 화면에서 따옴 | 글 1개 748×150, 16 Bold 제목 줄 + 12 글머리(UNORDERED, 들여쓰기 1) 4줄 + 10 Bold 회색 각주, 줄 높이 20/25. Info Box로 바꿀 여지: 안내 문구 전체 | [링크](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5182-917) |
| TI-STN-01-04와 같음 (Popup 틀 · Dim · 제목 · Optimal samples count 상자 · Breakpoint 그래프 · 안내 문구) | T 복제 | LI-STN-01-04 0 · 1 · 3 · 4 · 5 | 기존 화면에서 따옴 | T와 같음. 원본 LI 3543:522326 팝업 828×852도 같은 구성 | [링크](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5182-1211) |
| 콘텐츠 영역 바탕 (데이터 없는 틀) | 화면 콘텐츠 바탕 | TI-STN-01 · LI-STN-01 0 | 기존 화면에서 따옴 | 사각형 1701×986 · #E9EDF4 · 모서리 0 | [링크](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5180-27747) |
| 화면 제목 Policy Setting (Common UX에 없음 (제목 글자, COMM 없음)) | 화면 제목 | TI-STN-01 · LI-STN-01 0 | 기존 화면에서 따옴 | 글 1 · 163×34 · #000000 | [링크](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5180-27747) |
| 설정 카드 줄 (제목 · 설명 · [Setting]/[View] 버튼, Card/List는 오른쪽 버튼 칸을 담지 못함) | Cost Setting · Extraction Module Usage Setting Popup 열기 | TI-STN-01 #2 · #3, LI-STN-01 #2 | 기존 화면에서 따옴 | 원본 1652×100 · 프레임 10 · 글 6 · 인스턴스 4(Circle Radio Button, Square) (L 원본 프레임 9 · 글 5). 그린 것 T 프레임 10 · 글 6 · 인스턴스 2(Square), L 821×100 Extraction 카드 하나(Cost Setting은 T-IOS만, 요청자 확인 4) | [링크](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5180-27747) |
| 추출 장치 할당 정책 영역 (정책 제목 · 설명 · Radio 카드 2 · Setting count · [Analyze Breakpoint] · [Compare], Radio Card 컴포넌트 없음) | 우선순위 정책 고르기 | TI-STN-01 #4 ~ #4-3, LI-STN-01 #6 | 기존 화면에서 따옴 | 원본 1653×229 r6 · 프레임 17 · 글 10 · 도형 3 · 인스턴스 6(Square, Circle Radio Button, Text Field_48). 그린 것 1653×224 · 입력란은 Common UX Text Input(C 없음, 높이 차이). Card/List로 바꿀 여지: 없음 | [링크](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5180-27747) |
| PCR Protocol Setting · General Setting 영역 (영역 제목 · 설명 · 선택 카드 2, Radio Card · Setting 카드 컴포넌트 없음) | PCR Protocol 고르기 · Test Cut-off Time · Allow Protocol Changes | TI-STN-01 #5 ~ #6-2, LI-STN-01 #7 ~ #8-2 | 기존 화면에서 따옴 | 원본 1653×278 · 프레임 20 · 글 14 · 도형 4 · 인스턴스 6(Circle Radio Button, Checkbox, Form/Input Text Box, Toggle Switch). 그린 것 프레임 23 · 글 13 · 인스턴스 4(Circle Radio Button, Text Input, Toggle Switch = C32) | [링크](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5180-27747) |
| NC/PC Dispensing Order · Sample Dispensing Options 영역 (영역 제목 · 설명 · 선택 카드 2, Radio Card 컴포넌트 없음) | 분주 순서 · 분주 방법 고르기 | TI-STN-01 #7 · #8, LI-STN-01 #4 · #5 | 기존 화면에서 따옴 | 원본 1650×156 · 프레임 20 · 글 12 · 도형 6 · 인스턴스 4(Circle Radio Button) — 그린 것 같음 | [링크](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5180-27747) |

### 근거로 풀린 것
| 질문 | 푼 근거 |
| --- | --- |
| 추출 장치 Default (asis 표가 이미지라 글자로 읽히지 않음) | `glossary/test-items.csv` M9600 · STARlet 칸 (POL-TST-005 정의) |

### 찾은 것
- 기존 원본의 `세부정의` 프레임(TI-STN-01 · TI-STN-01-01 · TI-STN-01-02)에는 Case 번호가 없어 원본 순서대로 Case 1부터 매김. TI-STN-01-02 세부정의는 위쪽(체크박스 해제) = Case 1, 아래쪽(M9600 / STARlet Default 표, 이미지 2장) = Case 2
- TI-STN-01-01 세부정의 프레임의 패널 번호 1 ~ 3 내용은 Case 1 노란 띠 설명으로 옮김(케이스 3 공통 5 "패널 · 버전"). 반영 대기 TI-STN-01-01-R03(Reagents 탭 정의를 디스크립션에)은 새 번호를 만들지 않고 (2) 탭 블록 아래에 씀(Reagents 목록은 케이스에만 보임)
- 사용자 확인 라벨이 붙을 번호가 없던 곳: LI-STN-01은 기존 디스크립션이 1 ~ 5뿐이라 화면에 보이는 영역에 6 ~ 8-2를 더함(C23), Analyze Breakpoint는 [OK] / [Close]와 제목만 번호가 있어 Optimal samples count · 그래프 · 안내 문구에 번호를 더함(C24). Q4 라벨은 그래프 번호(TI-STN-01-04 (3) · LI-STN-01-04 (4))에 둠
- Comparison Simulation (1) Simulation Type은 선택지가 Order Date 하나뿐이지만 기존 원본대로 Dropdown으로 그림(뒤 단계용 확인 항목 3, 3단계 요소 결정)
- 검사 항목 목록(Extraction Module Usage Setting)은 30개 중 보이는 10행 + 스크롤로 그림(기존 원본도 10행 + 스크롤 막대)
- 차수 보드 타이틀은 기존 asis 보드 값 `2.1 2차`로 둠 → 요청자 확인 23
- 화면 나눠 그리기: 서브에이전트 4개(2026-12-04 오전 차례)가 8개 화면을 나눠 그림. 이어 받은 차례(2026-12-04 14시)에서 TI-STN-01-03 패널 · 라벨 · 사용자 확인 목록을 직접 그림(채우기 작업 J174 · J199가 플러그인에서 끝나지 않음), 임시 번호 CXA1 · CXA2 · CXB1 · CXC1 · CXC2 · CXD1 · QXA1 · QXA2를 C31 · C32 · C33 · C34 · C35 · C36 · Q10 · Q11로 바꿈
- Popup 화면은 원본처럼 LNB를 두지 않고 Dim만 화면 전체에 깖(공통 3-9). 모든 Popup 화면에 같은 변경이라 C33 한 줄로 묶고 각 화면 사용자 확인 목록 0번 블록에 둠(라벨 없음)
- LI-STN-01-04에 LI-STN-01-02의 업데이트 메모(asis `3543:523728`, LI-STN-01-02 원본 오른쪽)가 잘못 복제돼 있어 지움(LI-STN-01-04 원본에는 메모 없음)
- TI-STN-01-04 · LI-STN-01-04 패널 제목 행의 Date · 작성자 칸에 값이 잘못 들어가 있어(J175 · J176) 바로잡음
- TI-STN-01 · LI-STN-01 화면 안내 글 `Run Preparation Step. 4` · PCR 설명 글 마침표가 화면 MD(C4 · C27 · C28)와 달라 Figma를 화면 MD대로 고침. 따온 글 상자(영역 제목 · 설명)가 칸보다 넓어 칸 너비에 맞춤(공통 3-10)
- TI-STN-01 패널이 길어 기획 프레임이 1694가 되어 케이스 프레임을 그 아래 100으로 옮기고 섹션 높이 · L-IOS 줄(2000 간격) · 메뉴 보드 · 차수 보드 높이를 다시 맞춤

## 질문 대기

| 번호 (Q) | 질문 | 관련된 곳 (CID · 디스크립션 번호) | 논의 대상 | T · L 같음 | 풀린 날 · 어떻게 |
| --- | --- | --- | --- | --- | --- |
| Q1 | 통화를 바꿀 때 이미 입력한 Cost 값의 처리 (환산 / 숫자 그대로 두고 통화 표시만 바꿈) (POL-TST-003 규칙 1은 "모든 단가 표시에 반영"만). 먼저 그림: 기존 (원문 "선택 값으로 출력 변경 & 통화 모두 반영") | TI-STN-01-01 #1 | | - (T 단독) | 2026-12-08 답: 숫자 그대로 (통화 표시만 바뀜, 환산 안 함) → C37 |
| Q2 | 고른 날에 진행한 검사가 없을 때 Comparison Simulation에 보여 줄 것 (POL-TST-004 규칙 4 · 기존 원본에 없음). 먼저 그림: 기존 (빈 날 케이스 없음) | TI-STN-01-03 #2 · #3 | | - (T 단독) | 2026-12-08 답: 하이픈(-) 표기 → C38 |
| Q3 | Cost Setting · Extraction Module Usage Setting에서 값을 바꾼 뒤 [Apply] 없이 [Close]로 닫을 때 다시 물을지 (Alert 카탈로그에 팝업 닫기용 Confirm 없음, 메뉴 이탈용 Confirm_016은 있음). 먼저 그림: 기존 (바로 닫힘) | TI-STN-01-01 #5, TI-STN-01-02 #2 | | - (T만 설정) | 2026-12-08 답: 지금 그대로 (바로 닫힘) |
| Q4 | Analyze Breakpoint의 Breakpoint 계산 방식과 그래프 표시 항목(축 · 범례 · Breakpoint 표시) 정의 (POL-TST-004 규칙 3 · 예외 "계산 방식은 화면에 정의가 없음", 반영 대기 TI-STN-01-04-R01). 먼저 그림: 기존 그래프 + 규칙 3 문장 | TI-STN-01-04 #3 · LI-STN-01-04 #4 (3단계에서 그래프 번호를 더해 옮김) | | O | 2026-12-08 답: 지금 그대로. 계산 방식은 현업 내부 산출식이라 공유받은 것 없음. 반영 대기 TI-STN-01-04-R01 제외 (바꾸지 않음) |
| Q5 | L-IOS Policy Setting에서 Cost Setting을 하지 않았을 때 Analyze Breakpoint를 누르면 보여 줄 것 (POL-TST-003 규칙 5 · Alert_046 사용 화면은 TI-STN-01만). 먼저 그림: 기존 (바로 팝업) | LI-STN-01 #3 | | - (T는 Alert_046) | 2026-12-08 답: T-IOS와 같은 Alert (Alert_046) → C39 |
| Q6 | Prioritize TAT Reduction 설명 글을 하나로 맞출지 (Policy Setting은 `… prioritizing High-throughput Extraction`, Comparison Simulation은 끝에 `for device allocation.`이 더 있음, 뒤 단계용 확인 항목 7). 먼저 그림: 기존 각각 | TI-STN-01 #4, LI-STN-01 #6, TI-STN-01-03 #3 | | O | 2026-12-08 답: Policy Setting 글로 → C40 |
| Q7 | Checkbox 해제 Case 그림의 열 순서 (Case는 Flexible Extraction 먼저, 본 화면은 High-throughput Extraction 먼저, 뒤 단계용 확인 항목 8). 먼저 그림: 기존 원본 순서 | TI-STN-01-02 Case 1 | | - (T 단독) | 2026-12-08 답: 바꾸지 않음. 요청자 「Case는 두 개를 모두 해제할 수 없도록 배너를 노출하는 케이스, 본 화면과 동일」 — 확인해 보니 Case 1 그림에는 열 제목이 없고 본 화면과 같은 구성이라 질문 전제가 맞지 않았음 |
| Q8 | Analyze Breakpoint 닫기 버튼 글자를 하나로 맞출지 (T [OK] · L [Close], 같은 닫기 동작, 뒤 단계용 확인 항목 12). 먼저 그림: 기존 각각 | TI-STN-01-04 #1, LI-STN-01-04 #2 | | O | 2026-12-08 답: 둘 다 [OK] → C41 |
| Q9 | Reagents 목록 예시 9 · 10행 표기 (`STARMag Universal Cartridge Kit 96 rxns/set`은 기준데이터에 구성품만 `96 rxns/tub`으로 있음, `Allplex_GI-B1_Assay`는 코드명이고 UI 표기는 `Allplex™ GI-Bacteria(I) Assay`). 먼저 그림: 기존 | TI-STN-01-01 Case 1 | | - (T 단독) | 2026-12-08 답: 10행만 UI 표기로 → C42 |
| Q10 | Setting count 입력란 라벨을 어디에 둘지 (Common UX COMM-5-t 가르는 법은 라벨 왼쪽, 기존 화면은 입력란 위). 먼저 그림: 기존 (위) | TI-STN-01 #4-2, LI-STN-01 #6 | | O | 2026-12-08 답: 입력란 왼쪽 → C43 |
| Q11 | L-IOS LNB Setting 하위 메뉴에 Policy Setting이 없음 (Common UX Navigation/LNB L-IOS 변형의 Setting 하위 첫 항목이 `Sub menu`라 선택 표시를 할 수 없음). IA대로 LNB 변형을 고칠지. 먼저 그림: 지금 LNB 변형 그대로 | LI-STN-01 0 | | - (L만) | 2026-12-08 답: IA대로 넣음 (이 화면 LNB 인스턴스 글만 바꿈, Common UX 부품 원본은 그대로) → C44 |

## 변경 확인

| 번호 (C) | 기존 화면 | 바꿔 그린 것 | 화면 표기 글자 (기존 → 새) | 관련된 곳 (CID · 디스크립션 번호) | 근거 | T · L 같음 | 업데이트 메모 (O / -) | 확인한 날 · 답 (맞음 / 되돌림) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| C1 | 검사 정책 설정 배너 Default 항상 노출 | 장비 통합 상태가 Not Initialized · Ready가 아닐 때만 배너 노출 | | TI-STN-01 #1 | POL-TST-001 규칙 3 | - (L 배너는 T-IOS 안내) | O | 맞음 (2026-12-08) |
| C2 | 비활성 범위 ② ~ ⑦ 기능 버튼 | ② ~ ⑨ 모든 기능 버튼 · 입력 비활성 (⑧ · ⑨ 더함) | | TI-STN-01 #1 | POL-TST-001 규칙 3 | - (T만 설정) | O | 맞음 (2026-12-08) |
| C3 | Allow Protocol Changes Before Test 화면 예시 Off (디스크립션은 On) | 화면 예시 토글 On (기본 On) | | TI-STN-01 #6-2, LI-STN-01 #6-2 | POL-TST-001 규칙 8 | O | O | 맞음 (2026-12-08) |
| C4 | 안내 글 Run Preparation Step 4를 건너뜀 | Run Preparation Step 2(Check Test Protocol)를 건너뜀 | ‘Run Preparation Step. 4’ will be skipped. → ‘Run Preparation Step. 2’ will be skipped. | TI-STN-01 #6-2, LI-STN-01 #6-2 | POL-TST-001 규칙 8, DS-0024 | O | O | 맞음 (2026-12-08) |
| C5 | 저장하지 않고 다른 메뉴로 나갈 때 정의 없음 | 값을 바꾼 뒤 [Save] 없이 다른 메뉴로 나가면 Confirm_016 노출 | | TI-STN-01 #9 | Alert 카탈로그 Confirm_016 (System Setting · LIS Setting과 같게) | - (T만 설정) | O | 맞음 (2026-12-08) |
| C6 | 검사 항목 예시 RP1A · Allplex_HPV28 | 검사 항목 UI 표기 | RP1A → RP1 · Allplex_HPV28 → Allplex HPV28 | LI-STN-01-02 #1, TI-STN-01-02 Case 1 | `glossary/test-items.csv`, 반영 대기 LI-STN-01-02-R01 | O | - | 맞음 (기계 검사, 2026-12-04) |
| C7 | 검사 항목 예시 RB · HPV28 | 검사 항목 UI 표기 | RB → PB · HPV28 → Allplex HPV28 | TI-STN-01-03 #2 | `glossary/test-items.csv`, 반영 대기 TI-STN-01-03-R01 | - (T 단독) | - | 맞음 (기계 검사, 2026-12-04) |
| C8 | Tip 이름 300 ㎕ Tip · 1,000 ㎕ Tip | μL 표기 | 300 ㎕ Tip → 300 μL Tip · 1,000 ㎕ Tip → 1000 μL Tip | TI-STN-01-01 #3 | `glossary/glossary.md` 표기 규칙, 반영 대기 TI-STN-01-01-R01 | - (T 단독) | - | 맞음 (기계 검사, 2026-12-04) |
| C9 | Quantity `{수량} ea/{단위}`, MM Tube 14 ea/rack | Consumable 수량 표기 `{수량} ea ({n} {단위})`, MM Tube 단위 socket | 24 ea/rack → 24 ea (1 rack) · 48 ea/rack → 48 ea (1 rack) · 14 ea/rack → 14 ea (1 socket) · 96 ea/rack → 96 ea (1 rack) | TI-STN-01-01 #3 | `glossary/glossary.md` 표기 규칙, `glossary/consumables.csv`, 반영 대기 TI-STN-01-01-R02 · R04 | - (T 단독) | - | 맞음 (기계 검사, 2026-12-04) |
| C10 | 검사 항목 예시 10개(RP1 ~ STI-12 일부), Default 표는 이미지 | 검사 항목 30개 전체(보이는 10행 + 스크롤), Default를 디스크립션에 씀: Flexible Extraction 모두 선택 · High-throughput Extraction은 M9600 X 12개 미선택 | RP1A → RP1 · … 목록 10행: RP1 / RP2 / RP3 / PB / SARS2 / SC2FabR / RVM / GI-V / GI-B1 / GI-B2 | TI-STN-01-02 #1, LI-STN-01-02 #1 | `glossary/test-items.csv` M9600 · STARlet 칸, 반영 대기 TI-STN-01-02-R02 (방향 + 자료로 값 정해짐) | O | O | 맞음 (2026-12-08) |
| C11 | 패널 화면 이름 Device Usage Setting | Extraction Module Usage Setting | | TI-STN-01-02 0 (패널) | 반영 대기 TI-STN-01-02-R01 | - (T만) | - | 맞음 (기계 검사, 2026-12-04) |
| C12 | #3 이동 `[LI-STN-01-03]` | `LI-STN-01-04` | | LI-STN-01 #3 | 반영 대기 LI-STN-01-R01 | - (L만) | - | 맞음 (기계 검사, 2026-12-04) |
| C13 | 패널 CID `LI-STN-01` | `LI-STN-01-04` | | LI-STN-01-04 0 (패널) | 반영 대기 LI-STN-01-04-R01 | - (L만) | - | 맞음 (기계 검사, 2026-12-04) |
| C14 | #1 `장비 상태` | `장비 통합 상태` | | TI-STN-01 #1 | 반영 대기 TI-STN-01-R01, POL-TST-001 | - (T만) | - | 맞음 (기계 검사, 2026-12-04) |
| C15 | #6-1 `세부정의 참고` | 시 · 분 Min/Max 값과 자동 조정을 디스크립션에 풀어 씀 | | TI-STN-01 #6-1 | 반영 대기 TI-STN-01-R02, 기존 원본 TI-STN-01 / 세부정의 | - (T만) | - | 맞음 (기계 검사, 2026-12-04) |
| C16 | #5 선택지 없음 | 노출 항목 Cyclic-CMTA · End Point-CMTA (설명 함께) | | TI-STN-01 #5 | 반영 대기 TI-STN-01-R03, 기존 화면 글자 | - (T만) | - | 맞음 (기계 검사, 2026-12-04) |
| C17 | #6-2 Off일 때 뜻 없음 | Off이면 Check Test Protocol 단계(Run Preparation Step 2)를 건너뛰고 Apply한 Protocol 적용 | | TI-STN-01 #6-2, LI-STN-01 #8-2 | 반영 대기 TI-STN-01-R04, POL-TST-001 규칙 8 | O | - | 맞음 (기계 검사, 2026-12-04) |
| C18 | `Service 계정으로 로그인 시` · `그 외 계정` | `User Type이 Service일 때` · `그 밖의 User Type일 때` | | TI-STN-01 #7 · #8, LI-STN-01 #4 · #5 | 반영 대기 TI-STN-01-R05, POL-ACC-001 | O | - | 맞음 (기계 검사, 2026-12-04) |
| C19 | Reagents 탭 설명 없음 | (2) 탭 블록 아래에 Reagents 목록 노출 · 출력 · 정렬 · Cost · [Apply] 조건을 씀 | | TI-STN-01-01 #2 | 반영 대기 TI-STN-01-01-R03, 기존 원본 TI-STN-01-01 / 세부정의 패널 | - (T 단독) | - | 맞음 (기계 검사, 2026-12-04) |
| C20 | `얼럿 배너` | `Alert 배너` | | TI-STN-01-02 #1 · #1-1, Case 1 | 반영 대기 TI-STN-01-02-R03, 용어 목록 | - (T만) | - | 맞음 (기계 검사, 2026-12-04) |
| C21 | 안내 문구 `as the number of samples increase` | `increases` (문법) | as the number of samples increase → as the number of samples increases | TI-STN-01-04 #4, LI-STN-01-04 #5 | 뒤 단계용 확인 항목 8 (오타) | O | O | 맞음 (오타, 2026-12-04) |
| C22 | Reagents 예시 ASL Standard Tube · `100 rxns/rack` · LB Tub `96 rxns/rack` | 기준데이터 품목 · 수량 단위 | ASL Standard Tube → Prelyser Standard Tube · PBS Tub / Saline Tub / LB Tub (Prep) 100 rxns/rack → 100 rxns/set · LB Tub 96 rxns/rack → 96 rxns/tub | TI-STN-01-01 Case 1 | `glossary/consumables.csv`, 뒤 단계용 확인 항목 10 (방향 + 자료로 값 정해짐) | - (T 단독) | O | 맞음 (2026-12-08) |
| C23 | LI-STN-01 디스크립션 1 ~ 5만 (추출 장치 할당 정책 · PCR Protocol · General Setting 영역에 번호 없음) | 번호 6 · 7 · 8 · 8-1 · 8-2와 설명을 더함 | | LI-STN-01 #6 ~ #8-2 | 기존 화면에 보이는 영역 (description.md 4절 빠짐없이) | - (L만) | - | 맞음 (기계 검사, 2026-12-04) |
| C24 | Analyze Breakpoint 번호가 [OK] / [Close] · 제목뿐 | Optimal samples count · Breakpoint 그래프 · 안내 문구에 번호와 설명을 더함 | | TI-STN-01-04 #2 ~ #4, LI-STN-01-04 #3 ~ #5 | 기존 화면에 보이는 요소, POL-TST-004 규칙 3 | O | - | 맞음 (기계 검사, 2026-12-04) |
| C25 | `노출, 출력, 정렬 정의 T-IOS와 동일` | 노출 · 출력 · 정렬 · Default를 L 디스크립션에 풀어 씀 | | LI-STN-01-02 #1 | description.md 4절 화면마다 완결, POL-TST-005 | - (L만) | - | 맞음 (기계 검사, 2026-12-04) |
| C26 | Consumables 목록 컬럼 설명 없음 | 컬럼 항목(No. · Product Name · Quantity · Usage · Cost per Package)을 씀 | | TI-STN-01-01 #3 | description.md 3절 "Common UX가 화면에 맡긴 것", 기존 화면 글자 | - (T 단독) | - | 맞음 (기계 검사, 2026-12-04) |
| C27 | `… "Not Initialized" or "Ready"` · `… HPV products` | 공통 글자 규칙(대소문자 · 마침표) 적용 | Policy settings are only available when the instrument status is "Not Initialized" or "Ready" → Policy settings are only available when the instrument status is "Not Initialized" or "Ready". · Select the PCR protocol type to be applied to Anyplex II STI, HPV products → Select the PCR protocol type to be applied to Anyplex II STI, HPV products. | TI-STN-01 #1 · #5 | Common UX 4장 공통 글자 규칙 | - (T만) | O | 맞음 (Common UX, 2026-12-04) |
| C28 | `… in the T-IOS` · `… HPV products` | 공통 글자 규칙(대소문자 · 마침표) 적용 | You can configure the following settings in the T-IOS → You can configure the following settings in the T-IOS. · Select the PCR protocol type to be applied to Anyplex II STI, HPV products → Select the PCR protocol type to be applied to Anyplex II STI, HPV products. | LI-STN-01 #1 · #7 | Common UX 4장 공통 글자 규칙 | - (L만) | O | 맞음 (Common UX, 2026-12-04) |
| C29 | `Extraction module availability` | 공통 글자 규칙(대소문자 · 마침표) 적용 | Extraction module availability → Extraction Module Availability | TI-STN-01-02 #1, Case 1 | Common UX 4장 공통 글자 규칙 | - (T만) | O | 맞음 (Common UX, 2026-12-04) |
| C30 | `Extraction module availability` | 공통 글자 규칙(대소문자 · 마침표) 적용 | Extraction module availability → Extraction Module Availability | LI-STN-01-02 #1 | Common UX 4장 공통 글자 규칙 | - (L만) | O | 맞음 (Common UX, 2026-12-04) |
| C31 | 주황 배너 · 알림 아이콘 (Popup/Notice) | Info Box (배경 · 아이콘 바뀜) | | TI-STN-01 #1, LI-STN-01 #1 | COMM-5-i Info Box | O | O | 맞음 (2026-12-08) |
| C32 | Switch (Basic+Label · L) | Toggle Switch Basic · M | | TI-STN-01 #6-2, LI-STN-01 #8-2 | Common UX Switch (COMM-5-q) | O | O | 맞음 (2026-12-08) |
| C33 | Popup 뒤에 LNB를 두고 콘텐츠 영역만 Dim(1702×1026) | LNB 없이 화면 전체 Dim(1920×1026) | | TI-STN-01-01 0, TI-STN-01-02 0, TI-STN-01-03 0, TI-STN-01-04 0, LI-STN-01-02 0, LI-STN-01-04 0 | 3단계 공통 3-9 (Popup은 Dim만 깖) | O | O | 맞음 (2026-12-08) |
| C34 | 검사 항목 표 행 높이 40 · 머리 칸 흰 바탕 · Product 열 120 | Common UX 표 칸: 행 높이 48 · 회색 머리 칸 Bold · Product 열 150 | | TI-STN-01-02 #1 · Case 1, LI-STN-01-02 #1 | COMM-5-g Table/Header Cell · Table/Cell (공통 3-2 칸 · 항목 부품) | O | O | 맞음 (2026-12-08) |
| C35 | 노란 안내 띠(주황 Notice 아이콘, 11px) | Info Box (배경 · 아이콘 · 글자 13px, 긴 문구 2줄) | | TI-STN-01-02 #1-1 · Case 1, LI-STN-01-02 #1 | COMM-5-i Info Box | O | O | 맞음 (2026-12-08) |
| C36 | Simulation Type 회색 글자 `Order Date` | Basic Dropdown (Order Date) | | TI-STN-01-03 #1 | COMM-5-h Type 1 Basic Dropdown, 기존 디스크립션 `Simulation Type(Dropdown)` | - (T 단독) | O | 맞음 (2026-12-08) |
| C37 | 통화를 바꿀 때 Cost 숫자 처리 정의 없음 | 이미 입력한 Cost 숫자는 그대로 두고 통화 표시만 바뀜 (환산하지 않음) | | TI-STN-01-01 #1 | Q1의 답 | - (T 단독) | O | 맞음 (2026-12-08) |
| C38 | 고른 날에 진행한 검사가 없을 때 정의 없음 | 개수 · 검사 항목 코드 · Total Cost · Total TAT 자리에 `-` 노출 | | TI-STN-01-03 #2 · #3 | Q2의 답 | - (T 단독) | O | 맞음 (2026-12-08) |
| C39 | Cost Setting 미설정일 때 정의 없음 (바로 팝업) | Cost Setting(T-IOS) 미설정 상태에서 Analyze Breakpoint 선택 시 Alert_046 노출 | | LI-STN-01 #3 | Q5의 답, Alert 카탈로그 Alert_046 | - (L만, T는 이미 Alert_046) | O | 맞음 (2026-12-08) |
| C40 | Prioritize TAT Reduction 설명 끝에 `for device allocation.` | Policy Setting 화면 글과 같게 | Minimize turnaround time by prioritizing High-throughput Extraction for device allocation. → Minimize turnaround time by prioritizing High-throughput Extraction | TI-STN-01-03 #3 | Q6의 답 | - (T 단독) | O | 맞음 (2026-12-08) |
| C41 | L Analyze Breakpoint 닫기 버튼 [Close] | [OK] (T와 같게) | Close → OK | LI-STN-01-04 #2 | Q8의 답 | O (T는 이미 [OK]) | O | 맞음 (2026-12-08) |
| C42 | Reagents 예시 10행 `Allplex_GI-B1_Assay` | UI 표기 | Allplex_GI-B1_Assay → Allplex™ GI-Bacteria(I) Assay | TI-STN-01-01 Case 1 | Q9의 답 | - (T 단독) | O | 맞음 (2026-12-08) |
| C43 | Setting count 라벨이 입력란 위 | 라벨을 입력란 왼쪽 (Text Input Label Position=Left) | | TI-STN-01 #4-2, LI-STN-01 #6 | Q10의 답, COMM-5-t | O | O | 맞음 (2026-12-08) |
| C44 | L-IOS LNB Setting 하위 첫 항목 `Sub menu` | `Policy Setting` (선택 표시) | Sub menu → Policy Setting | LI-STN-01 0 (LNB) | Q11의 답, IA | - (L만) | O | 맞음 (2026-12-08) |
| C45 | 개수 뒤 글자 소문자 `675 tests / 225 samples` | 언어셋 DB 글자대로 첫 글자 대문자 (UX 확정 뒤 고침) | tests → Tests · samples → Samples | TI-STN-01-03 #2 | 요청자 확인 26의 답 (DB 글자로) | - (T 단독) | O | 맞음 (2026-12-08) |

## 검토 질의

## 언어셋

4단계 절차 4 (2026-12-08 R004). 기준: 언어셋 DB `language-set/db/setting-policy.md` 외 메뉴 파일 · `common.md` (사용 줄). 화면 MD 8개의 "화면 표기 글자" 표 Language ID를 채움(`변경` · 대조 `없음`인 `신규` 줄은 비움. 요청자 확인 26의 `Tests` · `Samples`는 2026-12-08 답 뒤 채움).

| 변경 상태 | CID · 출처 | Language ID | English (변경은 변경 전 → 변경 후) | 번역 대상 (O / - 이유) | 언어셋 DB 대조 |
| --- | --- | --- | --- | --- | --- |
| 변경 | TI-STN-01 화면 5 · LI-STN-01 화면 7 | LID-STN-120 | Select the PCR protocol type to be applied to Anyplex II STI, HPV products → Select the PCR protocol type to be applied to Anyplex II STI, HPV products. (표기 규칙) | O | 없음 (그 줄 끝 마침표만 고침, 번역도 끝 마침표 더함. 그 줄 CID에 TI-STN-01 함께 더함) |
| 변경 | TI-STN-01 화면 6-2 · LI-STN-01 화면 8-2 | LID-STN-131 | * If set to ‘OFF’, the protocol specified as ‘Apply’ in ‘Protocol Setting’ will be applied, and ‘Run Preparation Step. 4’ will be skipped. → * If set to ‘OFF’, the protocol specified as ‘Apply’ in ‘Protocol Setting’ will be applied, and ‘Run Preparation Step. 2’ will be skipped. | O | 없음 |
| 신규 | TI-STN-01-02 화면 1 · 케이스 Case 1-1 · LI-STN-01-02 화면 1 | | Extraction Module Availability | O | 없음 (옛 글자 `Extraction module availability` LID-STN-150은 `삭제` 줄) |
| 변경 | TI-STN-01-03 화면 3 | LID-STN-157 | Minimize turnaround time by prioritizing High-throughput Extraction for device allocation.(*TAT : Turnaround Time) → Minimize turnaround time by prioritizing High-throughput Extraction | O | 있음 (LID-STN-118) |
| 변경 | TI-STN-01-04 화면 4 · LI-STN-01-04 화면 5 | LID-STN-166 | Suitable for few samples with lower cost. However, TAT may increase as the number of samples increase. → Suitable for few samples with lower cost. However, TAT may increase as the number of samples increases. | O | 없음 |
| 변경 | LI-STN-01-04 화면 2 | LID-EVT-039 (기준 밖, event-history) | Close → OK | O | 있음 (LID-RUN-011) |
| 신규 | TI-STN-01-03 화면 2 (C45, 요청자 확인 26) | LID-STN-155 | Tests (화면 `{n} tests` → `{n} Tests`, 옛 소문자 글자는 언어셋 DB에 없음) | O | 있음 (LID-STN-155, CID에 TI-STN-01-03 있음) |
| 신규 | TI-STN-01-03 화면 2 (C45, 요청자 확인 26) | LID-SPT-001 | Samples (화면 `{n} samples` → `{n} Samples`, 옛 소문자 글자는 언어셋 DB에 없음) | O | 있음 (LID-SPT-001 ref, setting-policy 줄 CID에 TI-STN-01-03 있음) |
| DB 맞춤 (CID 추가) | TI-STN-01 화면 8 · LI-STN-01 화면 5 | | 96-DWP | - (미번역, 모듈명 · 소모품) | 공통에 있음 (LID-COM-TRM-082) |
| DB 맞춤 (CID 추가) | LI-STN-01 화면 6 | LID-STN-115 | 1개 (Setting count) | DB 그대로 | 있음 |
| DB 맞춤 (CID 추가) | TI-STN-01-01 화면 5 · TI-STN-01-02 화면 2 · LI-STN-01-02 화면 2 | LID-EVT-039 | 1개 (Close, 다른 메뉴 event-history) | DB 그대로 | 있음 |
| DB 맞춤 (CID 추가) | TI-STN-01-02 · LI-STN-01-02 화면 1, TI-STN-01-04 · LI-STN-01-04 화면 3 · 4 | LID-EVT-051 · LID-EVT-052 | 2개 (High-throughput Extraction · Flexible Extraction, 다른 메뉴 event-history) | DB 그대로 | 있음 |
| DB 맞춤 (CID 추가) | TI-STN-01-03 화면 3 | LID-INF-031 · LID-STN-114 | 2개 | DB 그대로 | 있음 |
| DB 맞춤 (CID 추가) | LI-STN-01-04 | LID-STN-144 · LID-STN-160 · LID-STN-161 · LID-STN-162 · LID-STN-163 · LID-STN-164 · LID-STN-165 · LID-STN-167 | 8개 (언어셋 DB CID 칸이 옛 CID `LI-STN-01-03`) | DB 그대로 | 있음 |
| DB 맞춤 (추가) | TI-STN-01-01 화면 1 · 화면 4-1 · 케이스 Case 1-1 | | USD | - (통화 코드) | 없음 |
| DB 맞춤 (추가) | TI-STN-01-01 디스크립션 1 | | KRW | - (통화 코드) | 없음 |
| DB 맞춤 (추가) | TI-STN-01-01 디스크립션 1 | | EUR | - (통화 코드) | 없음 |
| DB 맞춤 (추가) | TI-STN-01-01 디스크립션 1 | | GBP | - (통화 코드) | 없음 |
| DB 맞춤 (제거) | TI-STN-01 (DB 비고: 설정 시간 · 프로토콜 설정 · 토글) | LID-STN-219 · LID-STN-221 · LID-STN-070 | Setting time · Protocol setting · On | - (제거) | 있음 |
| DB 맞춤 (제거) | LI-STN-01 (DB 비고: 필드 레이블 · 토글) | LID-STN-116 · LID-STN-261 · LID-STN-222 · LID-STN-070 | Count · Time · Allow · On | - (제거) | 있음 |
| DB 맞춤 (제거) | TI-STN-01-01 · TI-STN-01-02 (기존 원본 버튼은 [Close] · [Apply]) | LID-STN-071 · LID-STN-021 | Off · Cancel | - (제거) | 있음 |
| DB 맞춤 (제거) | TI-STN-01-03 | LID-STN-156 · LID-STN-159 · LID-TMG-028 | Comparison · Total TAT · 00h 00m | - (제거) | 있음 |
| DB 맞춤 (제거) | LI-STN-01-02 | LID-RUN-011 | OK | - (제거) | 있음 |

- 화면 표기 글자 표에서 `라벨: 설명`으로 한 줄에 적힌 4줄(NC-PC · PC-NC · 96-DWP · Standard Tube)은 언어셋 DB 줄 둘을 이은 글과 같아 TI-STN-01 · LI-STN-01 표에서 두 줄로 나누고 ID를 채움 (화면은 바뀌지 않음)
- 공통 글자 규칙으로 표기를 화면에 맞춘 DB 줄: LID-STN-120 1줄 (위 `변경 (표기 규칙)`)
- 화면 표기 글자 표에 없는 값(검사 항목 · 소모품 · 시약 이름, 수량, C6 ~ C10 · C22 · C42)은 기준데이터 값이라 대조하지 않음. LNB 글자(C44)는 공통 영역이라 보지 않음
- 요청자 확인 26 (Comparison Simulation 개수 뒤 글자 tests · samples 대소문자): 답 `DB 글자로` (2026-12-08) → 화면 · 화면 MD를 `Tests` · `Samples`로 고침(C45, UX 확정 뒤 고침 · 업데이트 메모에 더함), 위 `신규` 두 줄. 언어셋 DB는 이미 같은 글자라 고칠 것 없음

**새로 넣을 줄** (언어셋 DB 대조가 `없음`이고 `제거`가 아닌 줄만)

| English | Type | German | Portuguese | Spanish | Italian | French | 검증 상태 | 가장 긴 언어 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Select the PCR protocol type to be applied to Anyplex II STI, HPV products. | txt | PCR-Protokolltyp auswählen, der auf Anyplex II STI, HPV-Produkte angewendet werden soll. | Selecione o tipo de protocolo PCR a ser aplicado aos produtos Anyplex II STI, HPV. | Seleccione el tipo de protocolo PCR que se aplicará a los productos Anyplex II STI, HPV. | Seleziona il tipo di protocollo PCR da applicare ai prodotti Anyplex II STI, HPV. | Sélectionnez le type de protocole PCR à appliquer aux produits Anyplex II STI, HPV. | 표기 규칙 (LID-STN-120 줄을 고침, 번역은 끝 마침표만 더함) | DE |
| * If set to ‘OFF’, the protocol specified as ‘Apply’ in ‘Protocol Setting’ will be applied, and ‘Run Preparation Step. 2’ will be skipped. | txt | * Bei der Einstellung „AUS“ wird das unter „Protokolleinstellung“ als „Anwenden“ angegebene Protokoll angewendet und „Vorbereitungsschritt 2 ausführen“ wird übersprungen. | *Se definido como "OFF", o protocolo especificado como "Apply" em "Protocol Setting" será aplicado, e "Run Preparation Step. 2" será ignorado. | *Si se establece en "OFF", se aplicará el protocolo especificado como "Apply" en "Protocol Setting", y se omitirá "Run Preparation Step. 2". | *Se impostato su "OFF", verrà applicato il protocollo specificato come "Apply" in "Protocol Setting" e "Run Preparation Step. 2" verrà saltato. | *Si réglé sur « OFF », le protocole spécifié comme « Apply » dans « Protocol Setting » sera appliqué, et « Run Preparation Step. 2 » sera ignoré. | AI 번역 (LID-STN-131 번역에서 4 → 2만 바꿈) | DE |
| Extraction Module Availability | title | Verfügbarkeit des Extraktionsmoduls | Disponibilidade do Módulo de Extração | Disponibilidad del Módulo de Extracción | Disponibilità Modulo Estrazione | Disponibilité du module d'extraction | AI 번역 | ES |
| Suitable for few samples with lower cost. However, TAT may increase as the number of samples increases. | txt | Geeignet für wenige Proben mit geringeren Kosten. Der TAT kann jedoch mit zunehmender Probenanzahl steigen. | Adequado para poucas amostras com custo menor. No entanto, o TAT pode aumentar conforme o número de amostras aumenta. | Adecuado para pocas muestras con menor costo. Sin embargo, el TAT puede aumentar a medida que aumenta el número de muestras. | Adatto per pochi campioni con costi inferiori. Tuttavia, il TAT può aumentare con l'aumentare del numero di campioni. | Convient pour peu d'échantillons à moindre coût. Cependant, le TAT peut augmenter avec le nombre d'échantillons. | AI 번역 (LID-STN-166 번역 그대로, 영어 문법만 고침) | ES |
| USD | txt | - | - | - | - | - | AI 번역 | - |
| KRW | txt | - | - | - | - | - | AI 번역 | - |
| EUR | txt | - | - | - | - | - | AI 번역 | - |
| GBP | txt | - | - | - | - | - | AI 번역 | - |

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
| 21 | 2026-12-03 | 2단계 · 절차 6 (4) | Policy Setting (TI-STN-01 #7 · #8, LI-STN-01 #4 · #5)은 User Type에 따라 화면이 달라짐(Service만 NC/PC Dispensing Order · Sample Dispensing Options 영역이 보임). Admin이 볼 때 화면을 케이스 화면으로 따로 그릴지: 그림 / 그리지 않음 | TI-STN-01 #7 · #8, LI-STN-01 #4 · #5 | | 그림 (2026-12-03) |
| 22 | 2026-12-03 | 2단계 · 절차 6 (단계 전환) | 2단계를 마치고 3단계(화면 설계)로 넘어갈지 | 요건 1 | | 이대로 진행 (2026-12-03) |
| 23 | 2026-12-03 | 3단계 · 예외 (Q23, 4단계 절차 1에서 물음 2026-12-08) | 차수 보드 타이틀(릴리즈 차수). 작업규칙 공통 4는 요청자가 알려 주는 값인데 받은 값이 없음 | Policy Setting_tobe 차수 보드 | 기존 asis 보드 값 `2.1 2차`로 그림 | 오늘 날짜로 (2026.12.08) (2026-12-08) |
| 24 | 2026-12-08 | 4단계 · 절차 3 (Q24) | 최종으로 UX 확정을 할지: 확정함 / 아직 | 요건 1 | | 확정함 (2026-12-08). 기계 검사 다시 하기는 묻지 않음 (절차 1 기계 검사 뒤 고친 화면 없음) |
| 25 | 2026-12-08 | 4단계 · 절차 3 순서 3 (Q25) | UI 작업 줄: UI 작업 대상 / 대상 아님 (추천 대상 — 배치 · 요소 C31 ~ C36 · C43 · C44, 화면 표기 글자 C4 · C40 · C41 · C6 ~ C10 · C22 · C42) | 요건 1 | | UI 작업 대상 (2026-12-08) |
| 26 | 2026-12-08 | 4단계 · 절차 4 (예외, 순서 5에서 물음 Q26) | Comparison Simulation (TI-STN-01-03) (2) 개수 뒤 글자: 화면 `675 tests` · `225 samples` (소문자) ↔ 언어셋 DB `Tests` (LID-STN-155) · `Samples` (LID-SPT-001 ref). 대소문자만 다르고 Sample · Test가 용어집 표준어라 어느 쪽이 맞는지 규칙으로 정할 수 없음: 화면 글자로 / DB 글자로 / 다른 글자 / 직접 적음 | TI-STN-01-03 (2) · LID-STN-155 · LID-SPT-001 | 화면 그대로 (소문자), Language ID 비움 | DB 글자로 (2026-12-08) → C45 |
| 27 | 2026-12-08 | 4단계 · 절차 4 (UI팀에 넘길 것을 보여 줌) | UI팀에 넘길 것(templates/ui-handover.md, 케이스 3이라 작업 범위 `다시 그리기 (글자만)` 7화면 · 언어셋 신규 3 · 변경 5줄)을 보여 줌. UI팀 작업 · 고객 UI 검토 뒤 "UI 확정됐어" 또는 고객 UI 검토에서 바뀐 것을 알려 주기를 기다림 | 요건 1 | | UI 확정됨, 바뀐 것 없음 (2026-12-08) |

## 이 작업의 논의 대상

| 논의 대상 | 상태 (논의 중 / 결정) | 내용 한 줄 | 5단계 반영 |
| --- | --- | --- | --- |

## 이 작업이 남긴 것

- 다른 화면의 반영 대기 항목: 없음 (영향 화면 없음)
- 고친 카탈로그 줄: Alert 카탈로그 Alert_046 사용 화면에 LI-STN-01 더함 (2026-12-08, Q5의 답) · Figma 반영 (2026-12-08)
- 5단계 정보 업데이트 (2026-12-08): IA 해당 없음 (CID · 화면 이름이 이미 IA와 같음) · 반영 대기 17개 반영 완료 · 1개 제외로 `pending/closed.md` · User Type · L-IOS Client Mode 해당 없음 (표와 화면 MD 머리말 같음) · 정책 해당 없음 (이 작업의 논의 대상 없음) · 언어셋 반영 (변경 4 · 추가 6 · 재사용 추가 15 · 삭제 12줄, `language-set/db/history.md`) · 화면 변경 이력 5줄 · Alert / Confirm 페이지 Alert_046 사용 화면 (이미 TI-STN-01, LI-STN-01)
