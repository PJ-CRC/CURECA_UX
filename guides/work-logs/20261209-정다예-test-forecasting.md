---
status: 진행 중            # 진행 중 | 끝남 | 멈춤
requester: 정다예
menu: Statistical Analysis · Test Forecasting (STA-05)
cids: [TI-STA-05]
policies: []
cid_system:
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5543-49295 (작업방 UX-AI-TEST · SA_Test Forecasting_tobe(작업중) 페이지)
test: false
basis_start: 2026-12-09 09:35 · history 794036809
basis:
basis_versions:
  rules:
  policy:
  glossary:
  screens:
  common_ux:
started: 2026-12-09
---
# 작업 기록: Test Forecasting 메뉴를 tobe 페이지로 옮겨 다시 그리기

## 단계

| 단계 | 끝낸 날 | 마침 점검 | 남긴 것 |
| --- | --- | --- | --- |
| 1. 시작 · 요건 정의 | 2026-12-09 | 요청자 확인 (2026-12-09) | 겹치는 다른 작업: 없음 |
| 2. 근거 · 분석 | | | |
| 3. 화면 설계 | | | |
| 4. 수정 · 확인 | | | |
| 5. 완료 | | | |

이어서 작업할 곳: 2단계 · 시작 (근거 · 분석)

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
- UI 작업: 대상 아님 (케이스 3 기본값, 4단계 UX 확정 때 다시 정함)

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
| 1 | 1. 기능 정의가 안 된 요소: Forecast Range를 고르지 않았을 때(Default 미선택) [Apply]를 누를 수 있는지 · 활성 조건이 없음 | TI-STA-05 #1 · #1-2 | 3단계 | |
| 2 | 1. 기능 정의가 안 된 요소: 조회했는데 과거 데이터가 없을 때(예측할 데이터 없음) 요약 값 · 차트에 무엇을 보여 주는지 없음 (Case 2 로딩 · Case 3 조회 전만 있음) | TI-STA-05 #2-1 ~ #3-3 · Case 2 · Case 3 | 3단계 | |
| 3 | 1. 기능 정의가 안 된 요소: Predicted Change가 줄어들 때(음수) 표기 · 부호가 없음 | TI-STA-05 #2-3 | 2단계 (POL-STA-005) | |
| 4 | 5. 대상 화면에서 찾은 고칠 점: 2-3 제목이 2-2와 같음 "예측 데이터 요약 정보" (2-3은 Predicted Change 값) | TI-STA-05 #2-3 | 3단계 | |
| 5 | 5. 대상 화면에서 찾은 고칠 점: Case 4 설명 `예측 범례 선택에 따른` → `예측 기간 선택에 따른` (1-1 제목 "예측 기간 선택에 따른 데이터 표출 안내 툴팁"과 같은 툴팁) | TI-STA-05/Case 4 | 3단계 | |

## 대상 화면의 반영 대기 항목

| 묶음 (근거) | 화면 (CID) | 항목 ID | 변경 전 | 변경 후 | 반영 / 이번엔 안 함 / 제외 (바꾸지 않음) |
| --- | --- | --- | --- | --- | --- |
| 1 오타 | Test Forecasting (TI-STA-05) | TI-STA-05-R01 | 화면 "Forcasted Test" | Forecasted Test | 반영 (Q1) |
| 1 오타 | Test Forecasting (TI-STA-05) | TI-STA-05-R02 | 1 "오늘 포한" | 오늘 포함 | 반영 (Q2) |
| 2 정책 · IA 기준 자료 | Test Forecasting (TI-STA-05) | TI-STA-05-R03 | 2 Weeks 선택 시 "15일 미래 데이터 예측" (2주는 14일) | 디스크립션에 넣음: 2 Weeks는 15일 예측이 맞음 (툴팁 "15d" 유지) | 반영 (Q3) |
| 2 정책 · IA 기준 자료 | Test Forecasting (TI-STA-05) | TI-STA-05-R07 | 예측 계산 방식(모델)이 없음 | 디스크립션에 넣음: 예측 계산 방식은 개발에서 관리하므로 디스크립션에 식을 적지 않음 | 반영 (Q4) |
| 2 정책 · IA 기준 자료 | Test Forecasting (TI-STA-05) | TI-STA-05-R04 | IA에서 TI-STA-05는 Test Forecasting, TI-STA-05-01·05-02는 Instrument Run-time으로 CID 계층이 겹침 | IA 수정 후 Test Forecasting CID를 TI-STA-09로 바꿈 | 반영 (Q5, TI-STA-09로 바꿈) |
| 3 점검 발견 (예시 데이터) | Test Forecasting (TI-STA-05) | TI-STA-05-R06 | 2-3 Predicted Change 예시 5%가 2-1 Average 6,504 대비 2-2 Max 9,500 계산과 맞지 않음 | 예시 데이터 맞춤: Predicted Change 예시를 46%로 ((9,500 − 6,504) ÷ 6,504 ≈ 46%) | 반영 (Q6, 46%) |
| 4 Claude가 안을 만든 항목 (`대기 (확인 필요)`) | Test Forecasting (TI-STA-05) | TI-STA-05-R05 | 2 "{Product 선택 값} Tests Count Prediction", 화면 "All Tests Count Prediction" | 문구 확인 (Tests Count / Test Count). 안: 지금 글자 그대로 (언어셋 LID-STA-038 `All Tests Count Prediction` 법인 검토 완료 · LID-STA-054 `{Product} Tests Count Prediction` AI 번역) | 제외 (바꾸지 않음, Q7 지금 그대로) |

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
| Q1 | 2026-12-09 | 1단계 · 절차 5 (질문 6) | 요약 영역 예측 데이터 라벨 오타 | TI-STA-05 #2-2 (TI-STA-05-R01, LID-STA-043) | | 안대로 넣음 (정다예, 2026-12-09) |
| Q2 | 2026-12-09 | 1단계 · 절차 5 (질문 6) | 예측 기간 계산 방식 설명 오타 | TI-STA-05 #1 (TI-STA-05-R02) | | 안대로 넣음 (정다예, 2026-12-09) |
| Q3 | 2026-12-09 | 1단계 · 절차 5 (질문 6) | 2 Weeks 예측 일수(15일) 설명 | TI-STA-05 #1 · #1-1 (TI-STA-05-R03) | | 안대로 넣음 (정다예, 2026-12-09) |
| Q4 | 2026-12-09 | 1단계 · 절차 5 (질문 6) | 예측 계산 방식(모델) 설명 | TI-STA-05 #1 (TI-STA-05-R07) | | 안대로 넣음 (정다예, 2026-12-09) |
| Q5 | 2026-12-09 | 1단계 · 절차 5 (질문 6) | Test Forecasting CID (TI-STA-05 → TI-STA-09) | TI-STA-05 (TI-STA-05-R04, `ia/change-requests.md` 2) | | TI-STA-09로 바꿈 (정다예, 2026-12-09) |
| Q6 | 2026-12-09 | 1단계 · 절차 5 (질문 6) | Predicted Change 예시 값 | TI-STA-05 #2-3 (TI-STA-05-R06) | | 안대로 넣음 (정다예, 2026-12-09) |
| Q7 | 2026-12-09 | 1단계 · 절차 5 (질문 6) | 영역 타이틀 Tests Count / Test Count | TI-STA-05 #2 (TI-STA-05-R05, LID-STA-038 · LID-STA-054) | | 지금 그대로 (정다예, 2026-12-09) |
| Q8 | 2026-12-09 | 1단계 · 절차 5 (질문 7) | 요건 목록과 흐름대로 진행할지 | 요건 1 | | 이대로 진행 (정다예, 2026-12-09) |

## 이 작업의 논의 대상

| 논의 대상 | 상태 (논의 중 / 결정) | 내용 한 줄 | 5단계 반영 |
| --- | --- | --- | --- |

## 이 작업이 남긴 것

- 다른 화면의 반영 대기 항목:
- 고친 카탈로그 줄:
