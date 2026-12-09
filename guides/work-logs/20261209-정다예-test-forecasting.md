---
status: 진행 중            # 진행 중 | 끝남 | 멈춤
requester: 정다예
menu: Statistical Analysis · Test Forecasting (STA-05)
cids: [TI-STA-05]
policies: [POL-STA-001, POL-STA-003, POL-STA-005]
cid_system:
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5543-49295 (작업방 UX-AI-TEST · SA_Test Forecasting_tobe(작업중) 페이지)
test: false
basis_start: 2026-12-09 09:35 · history 794036809
basis: 2026-12-09 15:01 · history 0a6950901
basis_versions:
  rules: CURECA 작업규칙 @2026-12-07 13:28
  policy: CURECA 정책서 @2026-12-09 14:29
  glossary: 기준데이터 @2026-12-09 14:28
  screens: 화면 정의서 @2026-12-09 14:54
  common_ux: Common UX (common-ux/comm-index.md) @2026-12-09 14:23
started: 2026-12-09
---
# 작업 기록: Test Forecasting 메뉴를 tobe 페이지로 옮겨 다시 그리기

## 단계

| 단계 | 끝낸 날 | 마침 점검 | 남긴 것 |
| --- | --- | --- | --- |
| 1. 시작 · 요건 정의 | 2026-12-09 | 요청자 확인 (2026-12-09) | 겹치는 다른 작업: 없음 |
| 2. 근거 · 분석 | 2026-12-09 | 요청자 확인 (2026-12-09) | 논의 대상 DS-0055 (종료) · DS-0056 (결정) |
| 3. 화면 설계 | 2026-12-09 | 기계 검사 통과 (2026-12-09) | 화면 MD 1 · Figma 섹션 1 (TI-STA-05), 질문 대기 6 · 변경 확인 9 (라벨 · 목록은 Q1 ~ Q6 · C1 · C2) |
| 4. 수정 · 확인 | | | UX 확정 (2026-12-09) · 내부 검토 반영 (고객 검토 없음, 정다예 「고객 검토없이 내부 확정」) · UI 확정 해당 없음 (UI 작업 대상 아님, 정다예 「UI 미대상」) |
| 5. 완료 | | | |

이어서 작업할 곳: 4단계 · 언어셋 정리함, UI팀에 넘길 것 없음(UI 작업 대상 아님), 4단계 닫을 차례 (다시 읽을 곳: 4단계 절차 6 · 마침 점검)

## 요청

- 요청 글: 「SA_Test Forecasting_tobe 작업 진행해줘」
- 출처: 채팅 요청 (정다예, 2026-12-09). Workbench 요청(R) 없음
- 공유 파일: 이전 작업페이지 [SA_Test Forecasting_asis](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-478879), 그릴 곳 [SA_Test Forecasting_tobe(작업중)](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5543-49295) (작업방 UX-AI-TEST, 2026-12-09 비어 있음)
- 진행 범위: 요청 글에 범위가 없어 흐름대로 1 → 5단계

## 요건 목록

### 요건 1. Test Forecasting 메뉴(TI-STA-05)를 SA_Test Forecasting_asis에서 SA_Test Forecasting_tobe로 옮겨 다시 그림
- 요청 상태: 최초
- 경로 분기 기준 (근거) · 읽는 강도: 8 옮겨 다시 그림 (케이스 3, 바꾸는 요건 없이 asis 화면을 tobe에 다시 그림) · 케이스 3 (다시 그리기)
- 지나가는 단계: 1 → 2 → 3 → 4 → 5
- UI 작업: 대상 아님 (확정 2026-12-09, 정다예 「UI 미대상」. Claude 안은 대상 — C2 Case 2 Spinner 요소, C3 · C11 화면 표기 글자 — 이었고 요청자가 대상 아님으로 정함)

| 대상 화면 | 케이스 | 작업 대상 | 근거 |
| --- | --- | --- | --- |
| Test Forecasting (TI-STA-05) | 3 | O | |

- 짝 화면: IA에 짝 CID 없음 (T-IOS 단독)
- 케이스 3 근거: IA에 있고 `screens/tobe/`에 화면 MD가 없었음 (2026-12-09 빈 틀로 만듦)

작업이 지나가는 단계: 1 → 2 → 3 → 4 → 5

### 찾았지만 대상 아님

| 찾은 화면 (CID) | 찾은 법 (말 · 번호 · CID) | 대상이 아닌 이유 |
| --- | --- | --- |
| Statistical Analysis 다른 화면 (TI-STA-01-01 ~ TI-STA-08-02) | 같은 글자 "Test Forecasting" | LNB 메뉴 이름으로만 나옴. 옮겨 다시 그리는 요건이라 메뉴 이름 · 위치가 바뀌지 않음 |
| Instrument Run-time - Chart (TI-STA-05-01) | 호출 관계 (#0 "참고 : TI-STA-05_Skeleton") | Instrument Run-time 화면의 로딩 스켈레톤을 가리킴. CID 앞부분이 같을 뿐 Test Forecasting 화면을 부르지 않음 (CID 계층 겹침은 반영 대기 TI-STA-05-R04) |

### 영향 화면

없음 — 같은 글자 · Common UX 번호 · 호출 관계로 찾았으나 다른 메뉴에서 맞춰 고칠 화면이 없음 (2단계에서 정책으로 다시 찾음)

## 읽은 화면

| 화면 (CID) | 읽은 것 (화면 MD / 기획 프레임 / 케이스 프레임 / 호출 화면) | Figma 링크 |
| --- | --- | --- |
| Test Forecasting (TI-STA-05) | 화면 MD (asis, 케이스 Case 1 ~ 5 · 참조 섹션 줄 포함) | [3543:478882](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-478882) |

- 호출하는 화면 없음(툴팁 · 케이스만), 호출되는 곳은 LNB > Statistical Analysis > Test Forecasting
- 기획 프레임 밖 섹션 `통계 예측 관련 정책`([3543:479674](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-479674))은 디스크립션이 가리키지 않아 asis 화면 MD에 옮기지 않음. 정책은 2단계에서 POL-STA-001 · POL-STA-005로 읽음
- To-Be 화면 MD(`screens/tobe/statistical-analysis/TI-STA-05.md`)를 `templates/screen.md` 빈 틀로 만듦 (2026-12-09)
- Module · Unit 이름 대조(`glossary/modules.csv` · `module-units.csv`): 화면에 Module · Unit 이름 없음 (Product 항목은 검사 항목)

## 뒤 단계용 확인 항목(claude)

| # | 무엇 (절차 4번 순서 3 "뒤 단계로 넘김"의 1 ~ 5) | 관련된 곳 (CID · 디스크립션 번호) | 넘기는 곳 (2단계 / 3단계) | 이어진 번호 (Q · C · 논의 대상 ID / 근거로 풀림) |
| --- | --- | --- | --- | --- |
| 1 | 1. 기능 정의가 안 된 요소: Forecast Range를 고르지 않았을 때(Default 미선택) [Apply]를 누를 수 있는지 · 활성 조건이 없음 | TI-STA-05 #1 · #1-2 | 3단계 | 질문 대기 Q3 (POL-STA-005 규칙 1 · 2에 [Apply] 상태 없음) |
| 2 | 1. 기능 정의가 안 된 요소: 조회했는데 과거 데이터가 없을 때(예측할 데이터 없음) 요약 값 · 차트에 무엇을 보여 주는지 없음 (Case 2 로딩 · Case 3 조회 전만 있음) | TI-STA-05 #2-1 ~ #3-3 · Case 2 · Case 3 | 3단계 | 질문 대기 Q2 (정책 · Common UX에 차트 빈 데이터 없음) |
| 3 | 1. 기능 정의가 안 된 요소: Predicted Change가 줄어들 때(음수) 표기 · 부호가 없음 | TI-STA-05 #2-3 | 2단계 (POL-STA-005) | 질문 대기 Q1 (POL-STA-005 규칙 4에 부호 · 표기 없음) |
| 4 | 5. 대상 화면에서 찾은 고칠 점: 2-3 제목이 2-2와 같음 "예측 데이터 요약 정보" (2-3은 Predicted Change 값) | TI-STA-05 #2-3 | 3단계 | C8 |
| 5 | 5. 대상 화면에서 찾은 고칠 점: Case 4 설명 `예측 범례 선택에 따른` → `예측 기간 선택에 따른` (1-1 제목 "예측 기간 선택에 따른 데이터 표출 안내 툴팁"과 같은 툴팁) | TI-STA-05/Case 4 | 3단계 | C9 |

## 대상 화면의 반영 대기 항목

| 묶음 (근거) | 화면 (CID) | 항목 ID | 변경 전 | 변경 후 | 반영 / 이번엔 안 함 / 제외 (바꾸지 않음) |
| --- | --- | --- | --- | --- | --- |
| 1 오타 | Test Forecasting (TI-STA-05) | TI-STA-05-R01 | 화면 "Forcasted Test" | Forecasted Test | 반영 (Q1) |
| 1 오타 | Test Forecasting (TI-STA-05) | TI-STA-05-R02 | 1 "오늘 포한" | 오늘 포함 | 반영 (Q2) |
| 2 정책 · IA 기준 자료 | Test Forecasting (TI-STA-05) | TI-STA-05-R03 | 2 Weeks 선택 시 "15일 미래 데이터 예측" (2주는 14일) | 디스크립션에 넣음: 2 Weeks는 15일 예측이 맞음 (툴팁 "15d" 유지) | 반영 (Q3) |
| 2 정책 · IA 기준 자료 | Test Forecasting (TI-STA-05) | TI-STA-05-R07 | 예측 계산 방식(모델)이 없음 | 디스크립션에 넣음: 예측 계산 방식은 개발에서 관리하므로 디스크립션에 식을 적지 않음 | 반영 (Q4) |
| 2 정책 · IA 기준 자료 | Test Forecasting (TI-STA-05) | TI-STA-05-R04 | IA에서 TI-STA-05는 Test Forecasting, TI-STA-05-01·05-02는 Instrument Run-time으로 CID 계층이 겹침 | IA 수정 후 Test Forecasting CID를 TI-STA-09로 바꿈 | ~~반영 (Q5, TI-STA-09로 바꿈)~~ 이번엔 안 함 `바뀜 (2026-12-09, 정다예, Q9 · Q12)` |
| 3 점검 발견 (예시 데이터) | Test Forecasting (TI-STA-05) | TI-STA-05-R06 | 2-3 Predicted Change 예시 5%가 2-1 Average 6,504 대비 2-2 Max 9,500 계산과 맞지 않음 | 예시 데이터 맞춤: Predicted Change 예시를 46%로 ((9,500 − 6,504) ÷ 6,504 ≈ 46%) | 반영 (Q6, 46%) |
| 4 Claude가 안을 만든 항목 (`대기 (확인 필요)`) | Test Forecasting (TI-STA-05) | TI-STA-05-R05 | 2 "{Product 선택 값} Tests Count Prediction", 화면 "All Tests Count Prediction" | 문구 확인 (Tests Count / Test Count). 안: 지금 글자 그대로 (언어셋 LID-STA-038 `All Tests Count Prediction` 법인 검토 완료 · LID-STA-054 `{Product} Tests Count Prediction` AI 번역) | 제외 (바꾸지 않음, Q7 지금 그대로) |

## 근거

**읽은 자료 목록**

| 요건 | 종류 | 자료 (ID · 파일) | 연결 근거 (왜 이 요건과 관련 있나) | 설계에 씀 (O / -) | 쓰는 화면 · 요소 | 설계에 쓸 규칙 (번호 · 문장, `-`면 쓰지 않는 이유) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 정책 | POL-STA-005 Test Forecasting | ① 정책 `cids`에 TI-STA-05, ③ 반영 대기 R03 · R07 | O | Test Forecasting (TI-STA-05) #1 · #1-1 · #1-2 · #2 ~ #2-4 · #3-2 · #3-3 · Case 3 · Case 4 | 정의 표: 1 Week 최근 30일 → 7일 / 2 Weeks 최근 60일 → 15일 / 1 Month 최근 90일 → 30일 (과거는 어제 기준, 예측은 오늘 포함), Tooltip `7d Forecast based on 30d past data` · `15d Forecast based on 60d past data` · `30d Forecast based on 90d past data`. 규칙 1 「Forecast Range는 처음에 선택되어 있지 않으며, 하나를 골라야 함. Product는 All 또는 검사 항목 하나를 고르며 기본값은 All임.」 규칙 2 「[Apply]를 누르면 고른 조건을 모두 적용해 결과를 보여 줌. 조건을 고르기 전에는 예측 대상과 기간을 고르라는 안내 문구를 보여 줌.」 규칙 3 「과거 데이터와 예측 데이터마다 Average(일 평균 검사 건수), Max(검사 건수가 가장 많은 날의 건수), Min(가장 적은 날의 건수)을 보여 줌.」 규칙 4 「Predicted Change는 과거 데이터 Average 대비 예측 데이터 Max를 %로 비교한 값임.」 규칙 5 「차트는 최종 예측일 기준 최대 60일을 먼저 보여 주고, 그보다 앞선 과거 일자는 가로 스크롤로 봄. 오늘 날짜 라벨 아래에 (Today)를 표시함.」 규칙 6 「과거 실제 검사 건수(Actual)는 실선 꺾은선과 세로 막대로, 예측 검사 건수(Forecast)는 점선 꺾은선과 세로 막대로 보여 줌.」 규칙 7 「2 Weeks의 예측 기간은 15일임 (14일이 아님).」 규칙 8 「Product 목록은 Assay Pack으로 등록된 검사 항목 기준임 (POL-STA-003 규칙 9).」 규칙 9 「예측 계산 방식(모델)은 UX 정책서에서 정의하지 않고 개발에서 관리함.」 |
| 1 | 정책 | POL-STA-001 Statistical Analysis 화면 구성과 접근 | ① 정책 `cids`에 TI-STA-05 | O | Test Forecasting (TI-STA-05) #0 · 화면 ID | 정의 표: Test Forecasting은 지표 하나, View는 Chart. 규칙 2 「Statistical Analysis는 T-IOS에서만 보이며, Service, Admin, User 모두 볼 수 있음.」 예외 「Test Forecasting의 CID는 IA 수정 후 TI-STA-05에서 TI-STA-09로 바뀜. 그때까지 정책과 화면 MD는 TI-STA-05를 씀」 → 정책 수정 범위 1 (DS-0055). 규칙 3 ~ 6은 다른 화면 묶음(Error Rate Trend · Key Metrics · Chart/Table · Skeleton) 규칙이라 쓰지 않음 |
| 1 | 정책 | POL-STA-003 통계 필터, Legend, Table, Export 공통 | ④ POL-STA-005 규칙 8이 가리킴 (`cids`에 TI-STA-05 없음 → 정책 수정 범위 2, DS-0056) | O | Test Forecasting (TI-STA-05) #1 Product · #3-1 Y축 · Case 1 Chart Tooltip | 규칙 8 「Chart에서 마우스를 올리면 그 시점의 상세 데이터를 Tooltip으로 보여 줌. Y축 최솟값은 0으로 고정함.」 규칙 9 「Test Analytics Legend의 Product 항목과 Test Forecasting의 Product 목록은 Assay Pack으로 등록된 검사 항목 기준이며, 그 사이트가 검사하는 항목이 모두 나옴 (등록된 30개가 모두 나올 수도 있음).」 규칙 1 ~ 7 · 10은 Legend · Table · Export 규칙이라 쓰지 않음 |
| 1 | 권한 표 | `policy/permission-matrix.csv` Statistical Analysis · All | ④ POL-STA-001 `data`, IA Lv.1 Statistical Analysis | O | Test Forecasting (TI-STA-05) #0 User Type | Statistical Analysis · All: Service O · Admin O · User O, 제품 제한 T-IOS만 (2026-10-30 결정). asis 머리말 `user_type: [Service, Admin, User]`와 같음. L-IOS Client Mode는 T-IOS 화면이라 해당 없음 |
| 1 | 기준데이터 | `glossary/test-items.csv` | ④ POL-STA-005 `data` | O | Test Forecasting (TI-STA-05) #1 Product 예시 글자 | 검사 항목명 (UI 표기): asis 예시 RP1, RP2, RP3, PB, GI-V, GI-B1, GI-B2, GI-P, Allplex HPV28, STI-12는 모두 UI 표기와 같음 |
| 1 | Common UX | COMM-5-k Loading Type 1 Spinner (조건 줄만) | 정책 · 기준데이터 없는 요소: Case 2 데이터 로딩 중 | O | Test Forecasting (TI-STA-05)/Case 2 | 조건 「화면 가운데 노출」 「필요 시 BG Dim 처리」 「필요 시 Spinner 하단에 안내 문구 노출」 「로딩 중 해당 영역 값은 '-' 표시, 관련 버튼 비활성」. Type 2 Skeleton은 POL-STA-001 규칙 6에서 Instrument · Inventory · Event만 써서 쓰지 않음 → C2 |
| 1 | Common UX | COMM-5-v Tool Tip Type 2 Info Tooltip (조건 줄만) | 정책 · 기준데이터 없는 요소: #1-1 · #2-4 안내 아이콘 Tooltip (문구는 POL-STA-005 · 언어셋에 있음, 여는 법은 없음) | O | Test Forecasting (TI-STA-05) #1-1 · #2-4 · Case 4 · Case 5 | 조건 「아이콘 하단을 기준으로 정렬하여 노출」 「마우스 아웃(Roll-out) 시 즉시 제거」. 기존 화면과 다르지 않음 |
| 1 | Common UX | COMM-5-v Tool Tip Type 4 Table Tooltip (조건 줄만) | 정책 · 기준데이터 없는 요소: Case 1 Chart 상세 데이터 Tooltip의 닫히는 조건 (POL-STA-003 규칙 8은 여는 것만) | O | Test Forecasting (TI-STA-05)/Case 1 | 조건 「마우스 아웃(Roll-out) 시 즉시 제거」 「항목 앞 아이콘은 필요할 때만 표시」. 기존 화면과 다르지 않음 |
| 1 | Common UX | COMM-5-c Button (조건 줄) | 뒤 단계용 확인 항목 1: [Apply] 활성 조건 | - | | (Reset · Floating Button 조건만 있고 조회 버튼 활성 조건은 없음 → 질문 대기 Q3) |
| 1 | Common UX | COMM-5-g Data Table No Data | 뒤 단계용 확인 항목 2: 데이터 없을 때 | - | | (Data Table 목록의 빈 상태라 차트 · 요약 값에는 쓰지 않음 → 질문 대기 Q2) |
| 1 | 정책 | POL-COM-006 · POL-STA-002 · POL-STA-004 · POL-STA-006 · POL-EQP-005 | 글자로 찾은 TI-STA-05는 TI-STA-05-01 · 05-02(Instrument Run-time)였음 | - | | (Test Forecasting에 [Export] · Date Range · Test Analytics 지표 · 장비 통계가 없어 쓰지 않음) |
| 1 | 논의 대상 | `discussions/` | POL-STA-001 · 003 · 005, TI-STA-05, Forecast로 찾음 | - | | (걸린 논의 대상 없음) |
| 1 | Alert 카탈로그 | `alert/alert-catalog.csv` · `toast-catalog.csv` | 디스크립션에 Alert · Confirm · Toast ID 없음 | - | | (읽을 줄 없음) |

**관련 자료 없는 영역 · 요소**

| 화면 · 영역 · 요소 | 없는 것 (정책 / 기준데이터) | Common UX Type (COMM 번호 / 없음) | 2단계 처리 (C 번호 · Q 번호 / 3단계 요소 결정으로) |
| --- | --- | --- | --- |
| Test Forecasting (TI-STA-05) #1-2 [Apply] 활성 조건 | 정책 (POL-STA-005 규칙 1 · 2는 고르는 것 · 누른 뒤만) | 없음 (COMM-5-c에 조회 버튼 활성 조건 없음) | Q3 |
| Test Forecasting (TI-STA-05) #2-1 ~ #3-3 예측할 과거 데이터가 없을 때 | 정책 · 기준데이터 | 없음 (COMM-5-g No Data는 Data Table용) | Q2 |
| Test Forecasting (TI-STA-05) #2-3 Predicted Change가 줄어들 때 표기 | 정책 (POL-STA-005 규칙 4는 계산만) | 없음 | Q1 |
| Test Forecasting (TI-STA-05)/Case 2 데이터 로딩 중 | 정책 · 기준데이터 | COMM-5-k Type 1 Spinner | C2 |
| Test Forecasting (TI-STA-05) #1-1 · #2-4 안내 Tooltip 여는 법 | 정책 (문구만 있음) | COMM-5-v Type 2 Info Tooltip | 3단계 요소 결정으로 |
| Test Forecasting (TI-STA-05) #3-1 Y축 최댓값 · #3-2 X축 라벨 줄임 | 정책 (POL-STA-003 규칙 8은 최솟값 0만, POL-STA-005 규칙 5는 (Today)만) | 없음 | 3단계 요소 결정으로 |
| Test Forecasting (TI-STA-05) #4 차트 범례 | 정책 (POL-STA-005 규칙 6은 선 · 막대 모양만) | 없음 | 3단계 요소 결정으로 |

**대조**

| 요건 · 화면 · 요소 | 결과 | 근거 | 다음 |
| --- | --- | --- | --- |
| 요건 1 · TI-STA-05 #1 Forecast Range · #1-1 Tooltip | 정책에 있음 | POL-STA-005 정의 · 규칙 1 · 7 | 3단계에서 정책 ID로 이음 (반영 대기 R02 · R03 함께) |
| 요건 1 · TI-STA-05 #1 Product 선택 옵션 | 기존 화면이 정책과 다름 (10개 고정 목록) | POL-STA-005 규칙 8, POL-STA-003 규칙 9 | C1 |
| 요건 1 · TI-STA-05 #1 예측 계산 방식 | 정책에 있음 | POL-STA-005 규칙 9 | 3단계 (반영 대기 R07) |
| 요건 1 · TI-STA-05 #1-2 [Apply] · #3-3 · Case 3 조회 전 안내 | 정책에 있음 | POL-STA-005 규칙 1 · 2 | 3단계에서 정책 ID로 이음. [Apply] 활성 조건은 Q3 |
| 요건 1 · TI-STA-05 #2-1 · #2-2 요약 값 | 정책에 있음 | POL-STA-005 규칙 3 | 3단계에서 정책 ID로 이음 |
| 요건 1 · TI-STA-05 #2-3 · #2-4 Predicted Change | 정책에 있음 (계산), 부호 표기는 정책에 없음 | POL-STA-005 규칙 4 | 3단계에서 정책 ID로 이음 (예시 값 반영 대기 R06), 부호는 Q1 |
| 요건 1 · TI-STA-05 #3-1 Y축 최솟값 0 · Case 1 Chart Tooltip | 정책에 있음 (정책 `cids`에 화면 빠짐) | POL-STA-003 규칙 8 | 3단계에서 정책 ID로 이음, `cids`는 정책 수정 범위 2 |
| 요건 1 · TI-STA-05 #3-2 (Today) · #3-3 60일 · 스크롤 · Actual · Forecast 모양 | 정책에 있음 | POL-STA-005 규칙 5 · 6 | 3단계에서 정책 ID로 이음 |
| 요건 1 · TI-STA-05/Case 2 로딩 | 기존 화면이 정책과 다름 (Common UX 동작: Spinner, 버튼 비활성) | COMM-5-k Type 1 Spinner | C2 |
| 요건 1 · TI-STA-05 #0 User Type | 정책에 있음 (asis `user_type`과 같음) | POL-STA-001 규칙 2, `permission-matrix.csv` | 3단계에서 0번 User Type에 적음 |
| 요건 1 · TI-STA-05 화면 ID | 정책을 바꿔야 함 (1단계 Q5 TI-STA-09 ↔ POL-STA-001 예외 「IA 수정 전까지 TI-STA-05」) | POL-STA-001 예외, 반영 대기 R04 | 정책 수정 범위 1 (DS-0055) → 화면 ID 바꾸지 않음 (Q9 · Q12): 정책 예외대로 TI-STA-05로 그림 |

**정책 수정 범위**

| # | 바꿈 / 더함 | 정책 ID · 규칙 (또는 기준 자료) | 변경 전 | 변경 후 (안) | 논의 대상 |
| --- | --- | --- | --- | --- | --- |
| 1 | 바꿈 | POL-STA-001 예외 · `cids`, POL-STA-005 `cids` | 예외 「Test Forecasting의 CID는 IA 수정 후 TI-STA-05에서 TI-STA-09로 바뀜. 그때까지 정책과 화면 MD는 TI-STA-05를 씀」, `cids` TI-STA-05 | 예외 「Test Forecasting의 CID는 TI-STA-09임 (예전 TI-STA-05, `ia/change-requests.md` 2)」, `cids` TI-STA-09 | DS-0055 (종료: 정책 그대로, Q9 · Q12) |
| 2 | 바꿈 | POL-STA-003 `cids` | Test Forecasting 화면 없음 | Test Forecasting 화면 ID를 더함 (규칙 문장은 그대로) | DS-0056 |

**용어 목록**

| 원래 표현 | 표준어 | 어디서 | 새 용어면 처리 | 찾은 때 (2단계 / 3단계) |
| --- | --- | --- | --- | --- |
| 표출 | 노출 | TI-STA-05 #1-1 제목 · 표출 항목, #2 · #2-4 · #3-1 · #3-2 · #3-3 · #4 표출 항목, #3-2 「(Today) 고정 문구 표출」, Case 1 #1-1 · #1-2 | | 2단계 |
| 툴팁 | Tooltip | TI-STA-05 #1-1 · #2-4 제목, #3-3 「상세 데이터 툴팁 팝업」 | | 2단계 |
| 팝업 | Popup (Tooltip 노출을 말할 때는 Tooltip) | TI-STA-05 #3-3 「툴팁 팝업 노출」, Case 1 #1 「팝업 노출」 | | 2단계 |

## 설계

**화면별 작업**

| 화면 (T · L) | 케이스 | 요건 | 화면 MD | 섹션 | 기획 프레임 | 상태 | 케이스 프레임 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Test Forecasting (TI-STA-05) · L 없음 | 3 | 1 | `screens/tobe/statistical-analysis/TI-STA-05.md` (2026-12-09 씀) | [5594:2](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5594-2) | [5594:3](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5594-3) | 그림 (2026-12-09), 용어 점검 · 마침 점검 전 | [5596:492](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5596-492) |

**컴포넌트 없이 그린 요소**

| 요소 이름 (종류) | 하는 일 | 쓴 곳 (CID · 디스크립션 번호) | 어디서 (후보 ID 또는 작업 기록 · CID / 신규로 만듦 / 기존 화면에서 따옴) | 원본 요약 (기존 화면에서 따옴만: 크기 · 모서리 · 줄 × 칸 · 도형 · 글자 · 인스턴스) | Figma 링크 |
| --- | --- | --- | --- | --- | --- |
| 콘텐츠 영역 바탕 (바탕 도형, 데이터 없는 틀) | 화면 콘텐츠 영역 바탕 | TI-STA-05 | 기존 화면에서 따옴 (asis 3543:478887) | Rectangle 1701×983, #E9EDF4, 모서리 0 | [5594:8](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5594-8) |
| 조회 조건 영역 바탕 (바탕 도형, 데이터 없는 틀) | 예측 기간 · 검사 항목 선택 영역 바탕 | TI-STA-05 1 | 기존 화면에서 따옴 (asis 3543:478888) | Rectangle 1647×75, #FFFFFF, 모서리 0 | [5594:9](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5594-9) |
| 정보 · 통계 영역 바탕 (바탕 도형, 데이터 없는 틀) | 요약 정보 · 차트 영역 바탕 | TI-STA-05 2 · 3 | 기존 화면에서 따옴 (asis 3543:478975) | Rectangle 1647×770, #FFFFFF, 모서리 0 | [5594:96](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5594-96) |
| 화면 제목 Test Forecasting (글자, Common UX에 없음 (화면 제목)) | 화면 제목 | TI-STA-05 | 기존 화면에서 따옴 (asis 3543:478910) | TEXT 1개, 24 #000000 (Pretendard → Inter) | [5594:31](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5594-31) |
| Forecast Range 라벨 · 안내 아이콘 (글자 · 아이콘, Common UX에 없음 (버튼 묶음 라벨)) | Forecast Range 이름, Tooltip 여는 아이콘 | TI-STA-05 1 · 1-1 | 기존 화면에서 따옴 (asis Frame 2095590748) | 125×20: TEXT 1개 + Interface/Info_Circle_Outlined 16 (같은 파일 Group/Icon 원본으로 바꿈) | [5594:79](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5594-79) |
| 영역 타이틀 All Tests Count Prediction (글자, Common UX에 없음 (영역 제목)) | 과거 및 예측 정보 영역 타이틀 | TI-STA-05 2 | 기존 화면에서 따옴 (asis 3543:479074) | Group 196×22, TEXT 1개 | [5594:195](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5594-195) |
| Predicted Change 카드 (카드, 맞는 Variant 없음, Card/List는 제목 안 Info 아이콘 · 항목명 없는 값 · ▲ 표시를 담지 못함) | 예측 변화율 값 노출 | TI-STA-05 2-3 · 2-4, Case 5 | 기존 화면에서 따옴 (asis 3543:479116) · Card/List로 바꿀 여지: 제목 · 값 | 195×128: FRAME 8 · TEXT 2 · INSTANCE 1(Info 아이콘) · VECTOR 1 · POLYGON 1 | [5594:237](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5594-237) |
| 요약 카드 Historical Test · Forecasted Test (카드, 고객 요청으로 그린 요소: 요청자 답 Q5 「기존 요소를 그대로 옮겨줘」) | 과거 · 예측 요약 값 노출 | TI-STA-05 2-1 · 2-2, Case 1 · 2 · 3 | 기존 화면에서 따옴 (asis 3543:479076 · 3543:479096, 케이스 조각은 각 조각의 Frame 2095590756 · 2095590757) | 300×127, 모서리 0: FRAME 10 · TEXT 7 · RECTANGLE 2 (Pretendard → Inter, Forcasted 오타는 빨간 글자로 고침). 케이스 조각은 171×73 | [5642:2059](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5642-2059) · [5642:2079](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5642-2079) |
| 차트 Y축 눈금 (차트, Common UX에 없음 (차트)) | 검사 건수 눈금 · 가로 선 | TI-STA-05 3-1 | 기존 화면에서 따옴 (asis 3543:478976) | 1570×437: FRAME 6 · TEXT 6 · RECTANGLE 6 | [5594:97](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5594-97) |
| 차트 단위 · X축 날짜 글 (글자, Common UX에 없음 (차트)) | (Unit : count), 날짜 19개 · (Today) | TI-STA-05 3-1 · 3-2 | 기존 화면에서 따옴 (asis 3543:478995 ~ 3543:479014) | TEXT 20개: 단위 10 #5F666E, 날짜 10 #1D232D | [5594:116](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5594-116) |
| 차트 막대 · 꺾은선 (차트, Common UX에 없음 (차트)) | 실제 · 예측 검사 건수 막대와 선 | TI-STA-05 3-3 | 기존 화면에서 따옴 (asis 3543:479028 · 3543:479029 · 3543:479148 · 3543:479129) | 빈 틀 1485×420 / 1455×337: RECTANGLE 36 · VECTOR 1 · ELLIPSE 7 / 실선 Group 1166×260: VECTOR 1 · ELLIPSE 30 / 예측 점선 VECTOR 281×187 #2B82F6 2 | [5594:150](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5594-150) |
| 차트 범례 (차트 범례, Common UX에 없음 (차트)) | Actual · Forecast 컬러칩 · 이름 | TI-STA-05 4 | 기존 화면에서 따옴 (asis 3543:479015) | 249×35, 모서리 5, #F2F4FA, 테두리 #E6E8F3 1: FRAME 2 · RECTANGLE 2 · GROUP 2 · VECTOR 2 · ELLIPSE 2 · TEXT 2 | [5594:136](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5594-136) |
| 기획 표시 점선 박스 (기획 표시 도형, 데이터 없는 틀) | 번호가 가리키는 범위 표시 | TI-STA-05 1-1 · 2-4 · 3-1 · 3-2 · 3-3 | 기존 화면에서 따옴 (asis 3543:479138 · 479139 · 479140 · 479141 · 479143) | RECTANGLE 5개, 테두리 #3242FF 1 점선: 26×32 · 26×32 · 484×56 · 432×1498 · 37×1498 | [5594:259](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5594-259) |
| 케이스 축소 화면 조각 (화면 조각, 기존 케이스 원본) | Case 1 · 2 · 3 화면 | TI-STA-05/Case 1-1 · 2-1 · 3-1 | 기존 화면에서 따옴 (asis 3543:479383 · 3543:479182 · 3543:479301 외) | 각 972×589 바탕 + 요소(asis와 같은 구성). 안의 인스턴스는 같은 파일 원본으로 바꾸고 같은 비율(약 0.57)로 줄임: GNB · Square · Dropdown · Info 아이콘 · Card/List · Tooltip/Table · 로딩 | [5596:502](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5596-502) |
| Case 1 확대 표시 박스 (기획 표시 도형, 데이터 없는 틀) | 차트 Tooltip 확대본 범위 표시 | TI-STA-05/Case 1-1 | 기존 화면에서 따옴 (asis 3543:479670) | RECTANGLE 263×138 | [5596:502](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5596-502) |
| Case 3 안내 문구 상자 (글자 상자, Common UX에 없음 (차트 안내)) | 예측 대상 · 기간 선택 안내 | TI-STA-05/Case 3-1 | 기존 화면에서 따옴 (asis 3543:479380) | 253×27 #F2F4FA: FRAME 1 · TEXT 1 | [5596:844](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5596-844) |
| Case 2 로딩 덮개 (바탕 도형, 데이터 없는 틀) | 로딩 중 차트 자리 | TI-STA-05/Case 2-1 | 기존 화면에서 따옴 (asis 3543:479298) | RECTANGLE 908×285 (안의 ⛔️ Item_Loading은 Common UX Basic Circular Indicator로 바꿈) | [5596:759](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5596-759) |
| Case 4 · 5 커서 (기획 표시 도형) | 호버 위치 표시 | TI-STA-05/Case 4-1 · 5-1 | 기존 화면에서 따옴 (asis 3543:479274 · 3543:479296) | 33×39: VECTOR 1 | [5596:933](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5596-933) |

**찾은 것 (규칙에 없어 판단한 곳)**

- 용어 점검 (4-7, 2026-12-09): 새로 고친 말 없음. terms.csv 「최초 진입」(Default를 뜻할 때)은 Case 3 제목의 상황 이름이라 그대로, 「공통 UX 참고」는 디스크립션 참고 줄 모양이라 그대로
- 마침 점검 (2026-12-09): 번호 표시 1-1(기획 프레임)이 1 Week 글자를, Case 1의 1-1 · 1-2가 Tooltip 글자를 덮어(C18) 가리키는 요소 옆 빈칸으로 옮김. Card/List 제목에 덮어쓴 빨간색(C3 오타)은 C7(인스턴스 색 덮어쓰기 금지)로 되돌림

- Tooltip 문구 마침표: UX가이드 4장 공통 글자 규칙은 Tooltip 문구에 마침표를 찍지만, POL-STA-005 정의 표의 Tooltip 값(`7d Forecast based on 30d past data` 등)에 마침표가 없어 정책 표기를 따름 (결정표 3-3, 우리 기준 자료 > Common UX)
- 디스크립션 1 Forecast Range는 asis에서 Square 버튼 3개(Outlined), [Apply]는 Square Filled L, Product는 Form/Dropdown Box로 그려져 있어 `공통 UX 참고`에 COMM-5-c · COMM-5-h를 적음 (Figma에서 다시 확인)
- Case 2 블록 설명은 C2(Spinner · [Apply] 비활성)대로 씀
- asis 기획 · 케이스 프레임의 인스턴스가 모두 다른 파일 라이브러리 사본(remote)이라, 같은 파일 Common UX · SB-Components 원본으로 바꿈 (LNB · GNB · Square · Dropdown · Info 아이콘 · 번호 표시). 케이스의 축소 조각은 바꾼 인스턴스를 같은 비율로 줄임
- Product는 asis에서 글자 「Product」 + Form/Dropdown Box였음 → Common UX Dropdown (Label Position=Left, Size=M, State=Complete) 하나로 그림, 너비는 asis 묶음 213
- [Apply]는 Square Filled L, 너비는 asis 122 그대로 (기본 너비 76)
- 2-1 · 2-2 요약 카드는 처음에 Common UX List Card(Card/List Item=3)로 그렸으나, Q5 답(고객 요청으로 그린 요소)으로 asis 카드를 그대로 옮김 (2026-12-09)
- 1 Week 선택 모양: asis는 Outlined에 어두운 칠을 덮어씀. 인스턴스 색은 바꾸지 않으므로 Square Filled M으로 그림 → Q6
- Case 1 차트 Tooltip은 Common UX Tooltip/Table Items=1 (COMM-5-v Type 4, 데이터 위 값 표). Subtitle 레이어 숨김, Icon 끔 (asis는 History 아이콘, 컴포넌트 Icon은 점이라 다름)
- Case 4 · 5 Tooltip은 Common UX Tooltip Type=Info, Title 끔 (asis tooltipbox 프레임)
- Case 2 로딩 아이콘(⛔️ Item_Loading)은 Common UX Basic Type=Circular Indicator(Text 끔)로 바꾸고 조각 비율로 줄임
- 케이스 설명: Case 1은 asis 케이스 패널의 번호마다 `번호. 내용`으로 옮김. Case 3 · 5는 asis에 설명 글이 없어 Case/Description을 두지 않음 (화면 MD 케이스 블록도 비움)
- Case 1의 번호 표시(1 · 1-1 · 1-2)는 asis 케이스 패널이 있어 둠. 다른 케이스는 asis 조각에 번호 표시 없음
- 작업방 값: 기획 진행 표시는 asis 「✅ SB-Update : 2026.06.05 (컨펌 완료)」 → 날짜 그대로, `검토 완료`. 메뉴 보드 타이틀 「Statistical Analysis」, 차수 보드 「2.1 2차」는 asis 보드에서 옮김. 시스템 구분 `T-IOS - 2.1`
- 업데이트 메모: asis 화면에 메모 없음 → 두지 않음
- 4단계 Q3 · Q4 반영 (2026-12-09): 패널이 길어져(1872) 기획 프레임 높이를 1836 → 1872로 늘리고 케이스 프레임 · 섹션 · 보드 아래 끝을 36 내림. Q5로 옮긴 asis 요약 카드의 숫자 칸(폭 72 고정)은 asis에서도 글(74)이 넘쳤고 Inter로 더 넘쳐 칸을 글 너비에 맞춤(hug)

## 질문 대기

| 번호 (Q) | 질문 | 관련된 곳 (CID · 디스크립션 번호) | 논의 대상 | T · L 같음 | 풀린 날 · 어떻게 |
| --- | --- | --- | --- | --- | --- |
| Q1 | Predicted Change가 줄어들 때(과거 평균보다 예측 최댓값이 작을 때) 표기 (POL-STA-005 규칙 4는 계산만, 부호 · 색 정의 없음) | TI-STA-05 #2-3 | | T 단독 | 2026-12-09 · 정하지 않음, UI에서 정함 (정다예 「UI 쪽에서 고민해서 나와야 하는 문제라서 패스」) |
| Q2 | 조회했는데 예측에 쓸 과거 데이터가 없을 때 요약 값 · 차트 표시 (Case 2 로딩 · Case 3 조회 전만 있음, 정책 · Common UX에 차트 빈 데이터 없음) | TI-STA-05 #2-1 ~ #3-3 | | T 단독 | 2026-12-09 · 추천안대로: 요약 값 '-' (POL-STA-003 규칙 6), 차트 가운데 No results found. (COMM-5-g Case 2 No Results 문구를 빌려 씀) (정다예 「추천안으로 진행해줘」) → C11 |
| Q3 | Forecast Range를 고르지 않았을 때 [Apply] 상태 (POL-STA-005 규칙 1 「하나를 골라야 함」, 비활성 여부 정의 없음, COMM-5-c에 조회 버튼 활성 조건 없음) | TI-STA-05 #1 · #1-2 | DS-0057 | 2026-12-09 · [Apply] 늘 활성 (정다예 「Q4가 저 의미면 이건 항상 활성화 되어있겠지?」, Q4 답과 함께 「그렇게 해줘」) → C10 |
| Q4 | Case 3 최초 진입(Forecast Range 미선택) 조각에 1 Week가 선택 모양으로 그려져 있음 (기존 원본 그대로 그림, 디스크립션 Default 미선택과 다름) | TI-STA-05/Case 3 · #1 | DS-0057 | 2026-12-09 · 「미선택」은 [Apply] 전이라는 뜻이고 Forecast Range는 골라져 있음 (정다예 「미선택이라는게 Apply가 적용이 안됬다는 말이지 Forecast Range 자체가 미선택은 된 상태를 말하는 건 아니야」, 정책 규칙 1 바꿈 「그렇게 해줘」) → C10 |
| Q5 | 요약 카드(2-1 · 2-2)에 Card/List를 써도 되는지 (항목명 · 값 카드라 List Card로 그림, 색 띠 · 큰 숫자 배치에 맞는 Variant 없음) | TI-STA-05 #2-1 · #2-2, Case 1 · 2 · 3 | | T 단독 | 2026-12-09 · 기존 요소 그대로 옮김 (정다예 「고객의 요청에 의해 그린 거라 기존 요소를 그대로 옮겨줘」). Card/List를 asis 카드 복제로 바꿈, 화면이 asis와 같아 변경 확인 없음 |
| Q6 | Forecast Range 선택 상태를 Square Filled로 그려도 되는지 (Square에 선택 Variant 없음, 기존은 Outlined에 색을 덮어씀) | TI-STA-05 #1, Case 1 · 2 · 3 | | T 단독 | 2026-12-09 · 지금 그린 대로 (정다예 「그렇게 해도 상관 없어」) |

## 변경 확인

| 번호 (C) | 기존 화면 | 바꿔 그린 것 | 화면 표기 글자 (기존 → 새) | 관련된 곳 (CID · 디스크립션 번호) | 근거 | T · L 같음 | 업데이트 메모 (O / -) | 확인한 날 · 답 (맞음 / 되돌림) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| C1 | Product 선택 옵션 All, RP1, RP2, RP3, PB, GI-V, GI-B1, GI-B2, GI-P, Allplex HPV28, STI-12 (고정 목록) | Product 목록은 All과 Assay Pack으로 등록된 검사 항목(그 사이트가 검사하는 항목 모두, 30개가 모두 나올 수도 있음) | | TI-STA-05 #1 | POL-STA-005 규칙 8, POL-STA-003 규칙 9 | T 단독 | O | 맞음 (2026-12-09) |
| C2 | 데이터 로딩 중 요약 값 '-', 차트 비움 (Case 2) | 로딩 중 화면 가운데 Spinner, 요약 값 '-', [Apply] 비활성 | | TI-STA-05/Case 2 | COMM-5-k Type 1 Spinner | T 단독 | O | 맞음 (2026-12-09) |
| C3 | 요약 라벨 Forcasted Test | Forecasted Test | Forcasted Test → Forecasted Test | TI-STA-05 #2-2 | 반영 대기 TI-STA-05-R01 (오타) | T 단독 | - | 맞음 (오타, 2026-12-09) |
| C4 | #1 계산 방식 「오늘 포한」 | 「오늘 포함」 | | TI-STA-05 #1 | 반영 대기 TI-STA-05-R02 (오타) | T 단독 | - | 맞음 (오타, 2026-12-09) |
| C5 | #1 2 Weeks 「15일 미래 데이터 예측」만 | 「2 Weeks의 예측 기간은 14일이 아닌 15일」 줄을 더함 | | TI-STA-05 #1 | 반영 대기 TI-STA-05-R03, POL-STA-005 규칙 7 | T 단독 | - | 맞음 (기계 검사, 2026-12-09) |
| C6 | #1 예측 계산 방식(모델) 설명 없음 | 「예측 계산 방식(모델)은 개발에서 관리하므로 디스크립션에 계산식을 적지 않음」 줄을 더함 | | TI-STA-05 #1 | 반영 대기 TI-STA-05-R07, POL-STA-005 규칙 9 | T 단독 | - | 맞음 (기계 검사, 2026-12-09) |
| C7 | Predicted Change 예시 5% | 46% (과거 Average 6,504 · 예측 Max 9,500), #2-3에 산출 예시 줄을 더함 | | TI-STA-05 #2-3 | 반영 대기 TI-STA-05-R06 | T 단독 | O | 맞음 (기계 검사, 2026-12-09) |
| C8 | #2-3 제목 「예측 데이터 요약 정보」(#2-2와 같음) | 「예측 변화율 정보 (Predicted Change)」 | | TI-STA-05 #2-3 | 1단계 뒤 단계용 확인 항목 4, 언어셋 LID-STA-044 Predicted Change(예측 변화율) | T 단독 | - | 맞음 (오타, 2026-12-09) |
| C9 | Case 4 설명 「예측 범례 선택에 따른」 | 「예측 기간 선택에 따른」 | | TI-STA-05/Case 4 | 1단계 뒤 단계용 확인 항목 5, #1-1 제목 | T 단독 | - | 맞음 (오타, 2026-12-09) |
| C10 | Forecast Range Default 미선택 상태, [Apply] 활성 조건 없음 | Default 1 Week 선택(조회는 [Apply]를 눌러야 함), [Apply] 늘 활성, Case 3 3-1 제목 「최초 진입 ([Apply] 전)」 | | TI-STA-05 #1 · #1-2, TI-STA-05/Case 3 | Q3 · Q4의 답, DS-0057 | T 단독 | O | 맞음 (2026-12-09) |
| C11 | 조회 결과 데이터가 없을 때 정의 없음 | 요약 값(2-1 · 2-2 · 2-3) '-', 차트 축은 그대로 두고 차트 가운데 안내 문구 No results found. | - → No results found. | TI-STA-05 #2-1 · #2-2 · #2-3 · #3-3 | Q2의 답 | T 단독 | O | 맞음 (2026-12-09) |

## 검토 질의

## 언어셋

| 변경 상태 | CID · 출처 | Language ID | English (변경은 변경 전 → 변경 후) | 번역 대상 (O / - 이유) | 언어셋 DB 대조 |
| --- | --- | --- | --- | --- | --- |
| 신규 | TI-STA-05 화면 2-2 | LID-STA-043 | Forecasted Test | O | 있음 |
| 신규 | TI-STA-05 디스크립션 3-3 | LID-STN-015 | No results found. | O | 있음 |
| DB 맞춤 (제거) | TI-STA-05 (DB 비고: 달력 요일 / X축 요일) | LID-STA-010 | Tue | DB 그대로 | 있음 |
| DB 맞춤 (제거) | TI-STA-05 (DB 비고: 스켈레톤 로딩 문구, CID TI-STA-05_Skeleton) | LID-STA-050 | Loading data... | DB 그대로 | 있음 |
| DB 맞춤 (제거) | TI-STA-05 (DB 비고: 스켈레톤 로딩 안내, CID TI-STA-05_Skeleton) | LID-STA-051 | Please wait a moment while we load your content. | DB 그대로 | 있음 |

- Forecasted Test: 변경 확인 C3 `Forcasted Test → Forecasted Test`. 바뀌기 전 글자가 언어셋 DB에 없어(DB는 이미 Forecasted Test) `신규`, 대조 `있음`
- No results found.: 변경 확인 C11 `- → No results found.`. 이 메뉴 파일에는 없고 setting-protocol 파일의 LID-STN-015(법인 검토 완료)가 있음. 5단계에서 statistical-analysis 파일에 ref 줄을 만듦
- DB 맞춤 (제거): 지금 화면 표 · Figma에 없는 글자. Tue는 X축이 날짜(MM-DD)라 요일이 없음, 로딩 문구 두 줄은 tobe · asis 화면 모두에 없음(Case 2는 Spinner만). 5단계에서 그 줄의 CID에서 TI-STA-05(_Skeleton)를 뺌
- 화면 MD 표 정리: Forecast Range Tooltip 세 줄을 화면에 보이는 그대로(`1 Week : 7d Forecast based on 30d past data` 등) 고쳐 적고 Language ID(LID-STA-033 ~ 035)를 채움. 1 Week · 2 Weeks · 1 Month는 숫자 + 언어셋 Week · Weeks · Month 줄(값 자리 꼴)로 보아 ID를 채움. 나머지 줄은 바뀌지 않음, 기준 줄의 ID를 채움
- 새로 넣을 줄: 없음
- 공통 글자 규칙: 표의 모든 줄이 규칙과 맞음 (3단계 C15와 같음)

## 요청자 확인

| # | 생긴 날 | 단계 · 절차 (질문 번호 또는 `예외`) | 물은 것 | 관련된 곳 (CID · 디스크립션 번호 · Language ID) | 답을 받을 때까지 둔 모습 (예외 질문만) | 답 (날짜) |
| --- | --- | --- | --- | --- | --- | --- |
| Q1 | 2026-12-09 | 1단계 · 절차 5 (질문 6) | 요약 영역 예측 데이터 라벨 오타 | TI-STA-05 #2-2 (TI-STA-05-R01, LID-STA-043) | | 안대로 넣음 (정다예, 2026-12-09) |
| Q2 | 2026-12-09 | 1단계 · 절차 5 (질문 6) | 예측 기간 계산 방식 설명 오타 | TI-STA-05 #1 (TI-STA-05-R02) | | 안대로 넣음 (정다예, 2026-12-09) |
| Q3 | 2026-12-09 | 1단계 · 절차 5 (질문 6) | 2 Weeks 예측 일수(15일) 설명 | TI-STA-05 #1 · #1-1 (TI-STA-05-R03) | | 안대로 넣음 (정다예, 2026-12-09) |
| Q4 | 2026-12-09 | 1단계 · 절차 5 (질문 6) | 예측 계산 방식(모델) 설명 | TI-STA-05 #1 (TI-STA-05-R07) | | 안대로 넣음 (정다예, 2026-12-09) |
| Q5 | 2026-12-09 | 1단계 · 절차 5 (질문 6) | Test Forecasting CID (TI-STA-05 → TI-STA-09) | TI-STA-05 (TI-STA-05-R04, `ia/change-requests.md` 2) | | ~~TI-STA-09로 바꿈 (정다예, 2026-12-09)~~ 바꾸지 않음 `바뀜 (2026-12-09, 정다예, 2단계 Q9 답 「CID 는 바꾸지 않을꺼야」)` — 반영 대기 · IA 변경 요청을 닫을지는 Q12 |
| Q6 | 2026-12-09 | 1단계 · 절차 5 (질문 6) | Predicted Change 예시 값 | TI-STA-05 #2-3 (TI-STA-05-R06) | | 안대로 넣음 (정다예, 2026-12-09) |
| Q7 | 2026-12-09 | 1단계 · 절차 5 (질문 6) | 영역 타이틀 Tests Count / Test Count | TI-STA-05 #2 (TI-STA-05-R05, LID-STA-038 · LID-STA-054) | | 지금 그대로 (정다예, 2026-12-09) |
| Q8 | 2026-12-09 | 1단계 · 절차 5 (질문 7) | 요건 목록과 흐름대로 진행할지 | 요건 1 | | 이대로 진행 (정다예, 2026-12-09) |
| Q9 | 2026-12-09 | 2단계 · 절차 6 (질문 1) | Test Forecasting 화면 ID를 TI-STA-09로 바꾸는 정책 문장 (POL-STA-001 예외 · cids, POL-STA-005 cids) | TI-STA-05 (DS-0055) | | 「CID 는 바꾸지 않을꺼야」 (정다예, 2026-12-09) — 이 작업은 TI-STA-05로 그림, DS-0055 처리는 Q12 답 뒤 |
| Q10 | 2026-12-09 | 2단계 · 절차 6 (질문 1) | POL-STA-003 cids에 Test Forecasting 화면을 더함 | TI-STA-05 (DS-0056) | | 이대로 결정 (정다예, 2026-12-09) |
| Q11 | 2026-12-09 | 2단계 · 절차 6 (단계 전환) | 3단계로 넘어갈지 | 요건 1 | | 넘어감 (정다예, 2026-12-09) |
| Q12 | 2026-12-09 | 2단계 · 절차 6 (예외) | 화면 ID를 이번에만 두는지, 앞으로도 바꾸지 않는지 (반영 대기 TI-STA-05-R04 · `ia/change-requests.md` 2 · POL-STA-001 예외) | TI-STA-05 (DS-0055) | 이 작업은 TI-STA-05로 그림. R04는 「작업 중」 그대로 둠 | 이번엔 안 함 (정다예, 2026-12-09) — R04 「대기」로 되돌림, DS-0055 종료 (정책 그대로) |

## 이 작업의 논의 대상

| 논의 대상 | 상태 (논의 중 / 결정) | 내용 한 줄 | 5단계 반영 |
| --- | --- | --- | --- |
| DS-0055 | 결정 (종료) | 화면 ID는 이번 작업에서 바꾸지 않음. POL-STA-001 예외 그대로 (IA 수정 뒤 TI-STA-09) | 해당 없음 (정책 그대로) |
| DS-0056 | 결정 | POL-STA-003 cids에 Test Forecasting (TI-STA-05)을 더함 (규칙 문장 그대로) | |
| DS-0057 | 결정 | POL-STA-005 규칙 1 · 2: Forecast Range 처음 값 1 Week 선택, [Apply] 늘 활성, 안내 문구는 [Apply] 전 | |

## 이 작업이 남긴 것

- 다른 화면의 반영 대기 항목:
- 고친 카탈로그 줄:
