---
status: 진행 중            # 진행 중 | 끝남 | 멈춤
requester: 정다예
menu: Statistical Analysis · Test Analytics (STA-01 ~ STA-04)
cids: [TI-STA-01-01, TI-STA-01-02, TI-STA-02-01, TI-STA-02-02, TI-STA-03-01, TI-STA-03-02, TI-STA-04-01, TI-STA-04-02]
policies: []
cid_system:
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6001-31133 (작업방 UX-AI-TEST · SA_Test Analytics_tobe(작업중) 페이지)
test: false
basis_start: 2026-12-11 13:12 · history 9975cfb23c
basis:
basis_versions:
  rules:
  policy:
  glossary:
  screens:
  common_ux:
started: 2026-12-11
---
# 작업 기록: Statistical Analysis > Test Analytics 메뉴를 tobe 페이지로 옮겨 다시 그리기

## 단계

| 단계 | 끝낸 날 | 마침 점검 | 남긴 것 |
| --- | --- | --- | --- |
| 1. 시작 · 요건 정의 | 2026-12-11 | 요청자 확인 (2026-12-11) | 겹치는 다른 작업: 없음 |
| 2. 근거 · 분석 | | | |
| 3. 화면 설계 | | | |
| 4. 수정 · 확인 | | | |
| 5. 완료 | | | |

이어서 작업할 곳: 2단계 · 절차 1 작업 기록을 보고 요건마다 읽는 강도를 정함

## 요청

- 요청 글: 「작업 진행해줘」 (요청 페이지 SA_Test Analytics_tobe(작업중) — Statistical Analysis ㄴ Test Analytics 메뉴 옮기기)
- 출처: Workbench 요청 R024 (HVT8-R024, 정다예, 2026-12-11)
- 공유 파일: 없음 (원본은 같은 파일의 SA_Test Analytics_asis 페이지, 기획 프레임 링크는 asis 화면 MD 머리말 `figma`)

## 요건 목록

### 요건 1. Test Analytics 메뉴(TI-STA-01-01 ~ TI-STA-04-02, 8화면)를 SA_Test Analytics_asis에서 SA_Test Analytics_tobe(작업중)로 옮겨 다시 그림
- 요청 상태: 최초
- 경로 분기 기준 (근거) · 읽는 강도: 8 옮겨 다시 그림 (케이스 3, 바꾸는 요건 없이 asis 화면을 tobe에 다시 그림) · 케이스 3 (다시 그리기)
- 지나가는 단계: 1 → 2 → 3 → 4 → 5
- UI 작업: 대상 아님 (케이스 3 기본값, 다시 그리며 바뀐 곳이 생기면 4단계 UX 확정 때 다시 정함)

| 대상 화면 | 케이스 | 작업 대상 | 근거 |
| --- | --- | --- | --- |
| Test Count - Chart (TI-STA-01-01) | 3 | O | IA Statistical Analysis > Test Analytics 아래 화면 (`ia/ia-screens.csv`) |
| Test Count - Table (TI-STA-01-02) | 3 | O | IA Statistical Analysis > Test Analytics 아래 화면 (`ia/ia-screens.csv`) |
| Test Ratio (%) - Chart (TI-STA-02-01) | 3 | O | IA Statistical Analysis > Test Analytics 아래 화면 (`ia/ia-screens.csv`) |
| Test Ratio (%) - Table (TI-STA-02-02) | 3 | O | IA Statistical Analysis > Test Analytics 아래 화면 (`ia/ia-screens.csv`) |
| Test TAT - Chart (TI-STA-03-01) | 3 | O | IA Statistical Analysis > Test Analytics 아래 화면 (`ia/ia-screens.csv`) |
| Test TAT - Table (TI-STA-03-02) | 3 | O | IA Statistical Analysis > Test Analytics 아래 화면 (`ia/ia-screens.csv`) |
| Avg. Test Cost - Chart (TI-STA-04-01) | 3 | O | IA Statistical Analysis > Test Analytics 아래 화면 (`ia/ia-screens.csv`) |
| Avg. Test Cost - Table (TI-STA-04-02) | 3 | O | IA Statistical Analysis > Test Analytics 아래 화면 (`ia/ia-screens.csv`) |

- 짝 화면: 여덟 화면 모두 IA에 짝 CID 없음 (T-IOS 단독)
- 케이스 3 근거: 여덟 화면 모두 `screens/tobe/`에 화면 MD가 없었음 (2026-12-11 빈 틀로 만듦)

작업이 지나가는 단계: 1 → 2 → 3 → 4 → 5

### 찾았지만 대상 아님

다른 화면 없음 (옮겨 다시 그리는 요건이라 바뀌는 글자 · Common UX 요소가 없음. 호출 관계는 여덟 화면이 서로 부르는 것(Key Metrics · View Chart / Table)뿐이고 모두 대상 화면. 다른 화면 MD(`screens/tobe/` · `screens/asis/`)에 여덟 CID가 나오는 곳 없음)

### 영향 화면

1단계: 같은 글자 · Common UX 번호 · 호출 관계로 찾았으나 다른 메뉴에서 맞춰 고칠 화면이 없음

| 화면 (CID) | 작성자 | 영향 (화면 변경 / 디스크립션 변경 / 확인 필요) | 무엇 때문 (요건 번호 · 정책) | 찾은 곳 (1단계 글자 · Common UX 번호 · 호출 관계 / 2단계 정책) | 처리 (반영 대기 항목 ID) |
| --- | --- | --- | --- | --- | --- |

## 읽은 화면

| 화면 (CID) | 읽은 것 (화면 MD / 기획 프레임 / 케이스 프레임 / 호출 화면) | Figma 링크 |
| --- | --- | --- |
| Test Count - Chart (TI-STA-01-01) | 화면 MD (asis, 케이스 `TI-STA-01/Case` Case 1 ~ 4 포함, 참조 섹션 없음) | [3543:412518](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-412518) · Case [3543:414512](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-414512) |
| Test Count - Table (TI-STA-01-02) | 화면 MD (asis, 이 화면만의 케이스 없음 — `TI-STA-01/Case` Case 3 · 3-2를 가리킴) | [3543:412863](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-412863) |
| Test Ratio (%) - Chart (TI-STA-02-01) | 화면 MD (asis, 케이스 `TI-STA-02/Case` Case 1 · 2 포함, #4 · #6 · #6-2는 `TI-STA-01/Case` Case 2 · 3 · 4를 가리킴) | [3543:413135](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-413135) · Case [3543:415366](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-415366) |
| Test Ratio (%) - Table (TI-STA-02-02) | 화면 MD (asis, 이 화면만의 케이스 없음 — `TI-STA-01/Case` Case 3을 가리킴) | [3543:414235](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-414235) |
| Test TAT - Chart (TI-STA-03-01) | 화면 MD (asis, 케이스 `TI-STA-03/Case` Case 1 포함, #6은 `TI-STA-01/Case` Case 2를 가리킴) | [3543:413894](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-413894) · Case [3543:415927](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-415927) |
| Test TAT - Table (TI-STA-03-02) | 화면 MD (asis, 이 화면만의 케이스 없음) | [3543:414089](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-414089) |
| Avg. Test Cost - Chart (TI-STA-04-01) | 화면 MD (asis, 케이스 `TI-STA-04/Case` Case 1 포함, #3-3 · #4 · #6 · #6-2는 `TI-STA-01/Case` Case 1 · 2 · 3을 가리킴) | [3543:413432](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-413432) · Case [3543:416159](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-416159) |
| Avg. Test Cost - Table (TI-STA-04-02) | 화면 MD (asis, 이 화면만의 케이스 없음 — `TI-STA-01/Case` Case 3을 가리킴) | [3543:413693](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-413693) |
| Cost Setting (TI-STN-01-01) | 디스크립션이 가리키는 화면 (TI-STA-04-01 #0 「Policy Setting > Cost Setting 메뉴에 등록된 단가 정보」): tobe 화면 MD 머리말 — Policy Setting 안의 Popup (메뉴가 아님) | |

- Module · Unit 이름: 여덟 화면에 Module · Unit 이름 · 구성이 나오지 않아 `glossary/modules.csv` · `module-units.csv`에 대어 볼 것 없음

## 뒤 단계용 확인 항목(claude)

| # | 무엇 (절차 4번 순서 3 "뒤 단계로 넘김"의 1 ~ 5) | 관련된 곳 (CID · 디스크립션 번호) | 넘기는 곳 (2단계 / 3단계) | 이어진 번호 (Q · C · 논의 대상 ID / 근거로 풀림) |
| --- | --- | --- | --- | --- |
| 1 | 1. 기능 정의가 안 된 요소: 조회 기간에 데이터가 하나도 없을 때 차트 · 합계 영역에 무엇을 보여 주는지 없음 (Table은 TI-STA-01-02 #2-2 「0」 · #2-3 「-」, 반영 대기 TI-STA-01-02-R01) | TI-STA-01-01 #2 · #3, TI-STA-02-01 #2 · #3, TI-STA-03-01 #2 · #3, TI-STA-04-01 #2 · #3 | 3단계 | |
| 2 | 5. 대상 화면에서 찾은 고칠 점: Test TAT Chart 케이스 화면(Case 1)에는 오른쪽 조회 영역에 Legend(Select All · RP1 ~ STI-12)가 있는데, 기본 화면 · 디스크립션에는 Legend가 없음 | TI-STA-03-01 Case 1 · #6 | 3단계 | |
| 3 | 5. 대상 화면에서 찾은 고칠 점: #3-3 Tooltip 참고 「TI-STA-01/Case > Case 1」 → 「TI-STA-04/Case > Case 1」 (이 화면의 Tooltip은 `TI-STA-04/Case` Case 1에 따로 있음) | TI-STA-04-01 #3-3 | 3단계 | |
| 4 | 5. 대상 화면에서 찾은 고칠 점: 합계 표 머리 `Total Test Counts` → `Total Test Count` (TI-STA-03-01은 반영 대기 TI-STA-03-01-R03) | TI-STA-03-02 합계 표 | 3단계 | |
| 5 | 5. 대상 화면에서 찾은 고칠 점: #6 「Default : Test Count 선택」이 Test TAT · Test Cost 화면에도 그대로 있음 (Test Ratio는 반영 대기 TI-STA-02-01-R01 — 그 답과 같게 고침) | TI-STA-03-01 #6 · TI-STA-04-01 #6 | 3단계 | |
| 6 | 5. 대상 화면에서 찾은 고칠 점: Tooltip 노출 조건 「일별 막대 또는 월별 막대」에 마우스 호버 — Test Count · Test Cost 차트는 꺾은선이라 막대가 없음 | TI-STA-01-01 Case 1 · TI-STA-04-01 Case 1 (`TI-STA-04/Case`) | 3단계 | |
| 7 | 5. 대상 화면에서 찾은 고칠 점: 추이 표 단위 `(Unit : count)`인데 셀 값은 `비율%(건수)` | TI-STA-02-02 #2 · 추이 표 | 3단계 | |

## 대상 화면의 반영 대기 항목

| 묶음 (근거) | 화면 (CID) | 항목 ID | 변경 전 | 변경 후 | 반영 / 이번엔 안 함 / 제외 (바꾸지 않음) |
| --- | --- | --- | --- | --- | --- |
| 1 정책 (POL-STA-003 규칙 9) | Test Count - Chart (TI-STA-01-01) | TI-STA-01-01-R02 | 6-2 Product 칩이 10개(RP1 ~ STI-12)로 고정 표기. 검사 항목 목록은 30개 | 디스크립션에 넣음: Product 칩은 Assay Pack으로 등록된 검사 항목 기준이며, 그 사이트가 검사하는 항목이 모두 나옴(30개 모두일 수도 있음). 화면 예시 글자도 등록된 검사 항목으로 보여 줌 → Q1 | 반영 (2026-12-11 요청자 답 Q1) |
| 1 정책 (POL-STA-003 규칙 10) | Test Count - Chart (TI-STA-01-01) | TI-STA-01-01-R03 | 2 "마스터 코드 순서", 6-2 정렬 "COMM-4-a"로 정렬 기준이 두 곳에 다르게 적힘 | 디스크립션에 넣음: 정렬은 Common UX 정렬 규칙을 따르고, 규칙이 없는 항목은 오름차순. "마스터 코드 순서" 문구는 지움 → Q2 | 반영 (2026-12-11 요청자 답 Q2) |
| 1 정책 (POL-STA-003 규칙 6) | Test Count - Table (TI-STA-01-02) | TI-STA-01-02-R01 | 2-2 "데이터가 0인 경우에도 0으로 노출", 2-3 "데이터가 없을 경우 ‘-’" (0과 데이터 없음의 구분이 적혀 있지 않음) | 디스크립션에 넣음: 실제 값이 0이면 0, 데이터가 없으면 '-'. 화면 예시 글자도 두 경우를 구분해 보여 줌 → Q3 | 반영 (2026-12-11 요청자 답 Q3) |
| 2 정책 (POL-STA-004 정의) | Test Count - Chart (TI-STA-01-01) · Test Count - Table (TI-STA-01-02) · Test Ratio (%) - Chart (TI-STA-02-01) · Test Ratio (%) - Table (TI-STA-02-02) · Test TAT - Chart (TI-STA-03-01) · Test TAT - Table (TI-STA-03-02) | TI-STA-01-01-R06 · TI-STA-01-02-R05 · TI-STA-02-01-R07 · TI-STA-02-02-R04 · TI-STA-03-01-R07 · TI-STA-03-02-R05 | 검사 건수 집계 기준이 없음 | 디스크립션에 넣음: 검사 건수는 오더 기준으로 세며 Completed, Failed와 관계없이 모두 셈 → Q4 | 반영 (2026-12-11 요청자 답 Q4) |
| 2 정책 (POL-STA-004 규칙 2) | Test Ratio (%) - Chart (TI-STA-02-01) · Test Ratio (%) - Table (TI-STA-02-02) | TI-STA-02-01-R06 · TI-STA-02-02-R01 | Chart 2 비율 표기 "비율%(개별 건수)", Table 비율의 소수점 자리수와 반올림 기준이 없음 (예시는 소수점 첫째 자리, Total은 100%) | 디스크립션에 넣음: 비율은 소수점 아래를 반올림한 정수(%). 0%보다 크고 0.5%보다 작으면 "<1%", 실제 0건일 때만 0%. 화면 예시 글자도 정수(%)로 (예: 12%(4,830), <1%(3), 0%(0)). Table 디스크립션의 "0.0%(0)"은 "0%(0)"으로 → Q5 | 반영 (2026-12-11 요청자 답 Q5) |
| 2 정책 (POL-STA-004 정의) | Test TAT - Chart (TI-STA-03-01) · Test TAT - Table (TI-STA-03-02) | TI-STA-03-01-R01 · TI-STA-03-02-R01 | 0 "평균 소요 시간(TAT)", 2 "누적 총 검사 소요 시간 합계", 3-2 "총 소요 시간 합계"가 서로 다름. 화면 예시 5.8 hour / 345,200건은 평균으로 보임 | 디스크립션에 넣음: Test TAT는 합계 지표임. "평균" 문구를 지우고 합계로 씀. 화면 예시 값도 합계로 보여 줌 → Q6 | 반영 (2026-12-11 요청자 답 Q6) |
| 2 정책 (POL-STA-004 정의, POL-SMP-002) | Test TAT - Chart (TI-STA-03-01) · Test TAT - Table (TI-STA-03-02) | TI-STA-03-01-R04 · TI-STA-03-02-R06 | TAT의 시작·끝 시점(어느 상태에서 어느 상태까지)이 정의되지 않음 | 디스크립션에 넣음: TAT는 실제 검사에 걸린 시간으로, Sample의 Start Date/Time부터 End Date/Time까지(POL-SMP-002)의 합계임 → Q7 | 반영 (2026-12-11 요청자 답 Q7) |
| 2 정책 (POL-STA-004 규칙 5) | Avg. Test Cost - Chart (TI-STA-04-01) · Avg. Test Cost - Table (TI-STA-04-02) | TI-STA-04-01-R05 · TI-STA-04-02-R02 | Chart 0 "차트 표출 대상에서 제외"와 6-2 "비활성화 처리"가 함께 있음(예시 칩은 모두 선택 상태), Table Ver 2.0에는 이 조건이 없음 | 디스크립션에 넣음: 단가가 빠진 검사 항목은 Chart · Table에서 빼고 Legend 칩도 비활성으로 보여 줌. 화면 예시 글자도 빠진 항목의 칩을 비활성으로 → Q8 | 반영 (2026-12-11 요청자 답 Q8) |
| 2 정책 (POL-STA-004 규칙 6) | Avg. Test Cost - Chart (TI-STA-04-01) | TI-STA-04-01-R06 | 평균 비용 계산식(검사 1건당 Consumable·Reagent 사용량 × 단가 등)이 없음 | 디스크립션에 넣음: 평균 비용 계산식은 개발에서 관리하므로 디스크립션에 식을 적지 않음 → Q9 | 반영 (2026-12-11 요청자 답 Q9) |
| 3 정책 (POL-TST-003 규칙 1, POL-STA-004 정의) | Avg. Test Cost - Chart (TI-STA-04-01) · Avg. Test Cost - Table (TI-STA-04-02) | TI-STA-04-01-R01 · TI-STA-04-02-R01 | "(Unit : USD)", "통화 기호 $ 필수", "$0.00" 고정 | 디스크립션에 넣음: 단위와 통화 기호는 Cost Setting에서 고른 통화(KRW, USD, EUR, GBP)를 따름. KRW는 소수점 없이, 그 밖의 통화는 소수점 둘째 자리까지. 화면 예시 글자도 고른 통화로 → Q10 | 반영 (2026-12-11 요청자 답 Q10) |
| 3 정책 (POL-TST-003 정의) | Avg. Test Cost - Chart (TI-STA-04-01) | TI-STA-04-01-R07 | "Policy Setting > Cost Setting 메뉴" | Cost Setting은 Policy Setting 안의 Popup → Q11 | 반영 (2026-12-11 요청자 답 Q11) |
| 4 정책 · 논의 결정 (POL-COM-006) | 여덟 화면 | TI-STA-01-01-R05 · TI-STA-01-02-R04 · TI-STA-02-01-R05 · TI-STA-02-02-R03 · TI-STA-03-01-R06 · TI-STA-03-02-R04 · TI-STA-04-01-R09 · TI-STA-04-02-R05 | [Export] 파일 형식 (Chart #5에는 「포맷 : .csv」 있음, Table에는 [Export] 설명 없음) | 디스크립션에 넣음: 내보내는 파일 형식은 .csv (Run Report만 제외) → Q12 | 반영 (2026-12-11 요청자 답 Q12) |
| 4 정책 · 논의 결정 (POL-COM-006, DS-0019) | 여덟 화면 | TI-STA-01-01-R07 · TI-STA-01-02-R06 · TI-STA-02-01-R08 · TI-STA-02-02-R05 · TI-STA-03-01-R08 · TI-STA-03-02-R07 · TI-STA-04-01-R10 · TI-STA-04-02-R06 | [Export] 저장 방식: OS 파일 탐색기에서 저장 경로와 파일 이름을 정함 | 디스크립션에 넣음: [Export]를 누르면 웹 브라우저 다운로드로 바로 내려받음(저장 경로를 고르지 않음, 저장 위치는 브라우저 설정을 따름) → Q13 | 반영 (2026-12-11 요청자 답 Q13) |
| 5 점검 발견 (디스크립션 · 케이스 · 화면 글자) | Test Count - Chart (TI-STA-01-01) | TI-STA-01-01-R04 | 3-3 제목 "데이터 뷰 영역(차트 or 테이블)"인데 Chart 화면 설명만 있음 | 제목 정리 — 안: 「3-3. 데이터 뷰 영역(차트)」 → Q14 | 반영 (2026-12-11 요청자 답 Q14) |
| 5 점검 발견 | Test Count - Table (TI-STA-01-02) | TI-STA-01-02-R02 | Filter Options(Date Range, Legend, View)와 Export 설명 없음 | TI-STA-01-01 5, 6과 같음을 적음 — 안: Table 화면에 Key Metrics · Date Range · Legend · View · [Export] 번호를 두고 「TI-STA-01-01 #5 · #6 · #6-1 · #6-2 · #6-3과 같음」 → Q15 | 반영 (2026-12-11 요청자 답 Q15) |
| 5 점검 발견 | Test Ratio (%) - Chart (TI-STA-02-01) | TI-STA-02-01-R01 | 6 "Default : Test Count 선택"이 Test Ratio 화면에도 그대로 있음 | 메뉴 진입 기본값(Test Count)인지 화면별 선택 상태인지 구분해 씀 — 안: #6 「Test Analytics 메뉴에 들어오면 Test Count가 선택됨. 이 화면은 Test Ratio를 고른 상태」 → Q16 | 반영 (2026-12-11 요청자 답 Q16) |
| 5 점검 발견 | Test Ratio (%) - Chart (TI-STA-02-01) | TI-STA-02-01-R02 | 예시 숫자: Total 100%(368,950)인데 항목 건수 합계가 맞지 않음 (4,830 + 4,060 + …) | 예시 데이터 맞춤 — 안: Total을 항목 건수 합으로 `100%(46,750)` (항목 비율은 이미 46,750 기준) → Q17 | 반영 (2026-12-11 요청자 답 Q17) |
| 5 점검 발견 | Test Ratio (%) - Chart (TI-STA-02-01) | TI-STA-02-01-R03 | 6-2가 참조하는 Case 4(Legend 유형별)는 TI-STA-01/Case에 있고, TI-STA-02/Case에는 Case 2로 따로 있음 | 참조 케이스 정리 — 안: #6-2 「참고 : TI-STA-02/Case > Case 2」 → Q18 | 반영 (2026-12-11 요청자 답 Q18) |
| 5 점검 발견 | Test TAT - Chart (TI-STA-03-01) | TI-STA-03-01-R02 | 6-2 "Chart 선택 시 누적 막대 그래프로 표출" (TI-STA-02-01에서 복사된 것으로 보임). 3-4는 꺾은선 + 세로 막대 | 3-4와 맞춤 — 안: #6-2 「Chart 선택 시 Test TAT는 꺾은선, Test Count는 세로 막대 그래프로 표출」 → Q19 | 반영 (2026-12-11 요청자 답 Q19) |
| 5 점검 발견 | Test TAT - Chart (TI-STA-03-01) | TI-STA-03-01-R03 | 화면 "Total Test Counts", 디스크립션 "Total Test Count" | Total Test Count → Q20 | 반영 (2026-12-11 요청자 답 Q20) |
| 5 점검 발견 | Test TAT - Table (TI-STA-03-02) | TI-STA-03-02-R02 | Test TAT 행 예시 값이 2칸만 있음 (8.5, 5.2) | 예시 데이터 채움 — 안: #2-2 「소수점 첫째 자리까지」대로 `8.0 · 7.0 · 8.5 · 4.0 · 7.0 · 5.2 · 5.0` → Q21 | 반영 (2026-12-11 요청자 답 Q21) |
| 5 점검 발견 | Avg. Test Cost - Chart (TI-STA-04-01) | TI-STA-04-01-R02 | 3-3 "선택 항목별 검사 건수 기반의 다중 꺾은선" (TI-STA-01-01에서 복사된 것으로 보임) | 평균 비용 기반 — 안: #3-3 「선택 항목별 평균 비용 기반의 다중 꺾은선 형태로 표출」 → Q22 | 반영 (2026-12-11 요청자 답 Q22) |
| 5 점검 발견 | Avg. Test Cost - Chart (TI-STA-04-01) | TI-STA-04-01-R03 | 6-2 "Default : Product 탭 활성화"인데 화면에 Product / Sample Type 탭이 없음 | 탭 문구 지움 — 안: #6-2 「Default : 전체 항목 Select」 → Q23 | 반영 (2026-12-11 요청자 답 Q23) |
| 6 Claude가 안을 만든 항목 (`대기 (확인 필요)`) | 여덟 화면 | TI-STA-01-01-R01 · TI-STA-01-02-R03 · TI-STA-02-01-R04 · TI-STA-02-02-R02 · TI-STA-03-01-R05 · TI-STA-03-02-R03 · TI-STA-04-01-R08 · TI-STA-04-02-R04 | Figma 화면 이름 "Test Analytics _ Test Count / Test Ratio / Test TAT / Test Cost", IA 이름 "Test Count / Test Ratio (%) / Test TAT / Avg. Test Cost - Chart / Table", 화면 타이틀 "Test Count / Test Ratio (%) / Test TAT(Turnaround Time) / Test Cost (Average)", Key Metrics 이름 Test Count · Test Ratio · Test TAT · Test Cost | 하나로 통일 — 안 1: 화면 이름 · IA Lv.3을 Key Metrics 이름으로 `Test Count / Test Ratio / Test TAT / Test Cost - Chart / Table` / 안 2: IA 이름 그대로 `Test Count / Test Ratio (%) / Test TAT / Avg. Test Cost - Chart / Table` → Q24 | 반영 (2026-12-11 요청자 답 Q24 안 1 Key Metrics 이름) |
| 6 Claude가 안을 만든 항목 | Avg. Test Cost - Chart (TI-STA-04-01) | TI-STA-04-01-R04 | 1 "Cost 정보 최종 업데이트 일자"를 노출한다고 하나 화면에 없음 | 화면에 넣거나 디스크립션에서 지움 — 안 1: 디스크립션에서 지움 / 안 2: 화면 타이틀 옆에 최종 업데이트 일자를 넣음(표기 · 값 출처는 2 · 3단계에서 정함, 정의 없음) → Q25 | 반영 (2026-12-11 요청자 답 Q25 안 1 디스크립션에서 지움) |
| 6 Claude가 안을 만든 항목 | Avg. Test Cost - Table (TI-STA-04-02) | TI-STA-04-02-R03 | Total 행 설명 없음 (Count·Ratio Table에는 있음) | 평균 비용 표에 Total 행이 없는 것이 맞는지 확인 — 안 1: Total 행 없음이 맞음, 디스크립션에 「평균 비용 표에는 Total 행을 두지 않음」 / 안 2: Total 행을 넣음(계산은 2 · 3단계에서 정함, 정의 없음) → Q26 | 반영 (2026-12-11 요청자 답 Q26 안 1 두지 않음) |

- 케이스 규칙과 부딪혀 후보에서 뺀 항목: 없음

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
| Q1 | 2026-12-11 | 1단계 · 절차 5 (질문 6) | Product 칩 · 예시 글자를 등록된 검사 항목 기준으로 | TI-STA-01-01-R02 | | 안대로 넣음 (정다예, 2026-12-11) |
| Q2 | 2026-12-11 | 1단계 · 절차 5 (질문 6) | 정렬 기준 문장 (Common UX 정렬 규칙, 「마스터 코드 순서」 지움) | TI-STA-01-01-R03 | | 안대로 넣음 (정다예, 2026-12-11) |
| Q3 | 2026-12-11 | 1단계 · 절차 5 (질문 6) | Table 0과 데이터 없음 구분 (0 / '-') | TI-STA-01-02-R01 | | 안대로 넣음 (정다예, 2026-12-11) |
| Q4 | 2026-12-11 | 1단계 · 절차 5 (질문 6) | 검사 건수 집계 기준 (오더 기준, Completed · Failed 모두) | TI-STA-01-01-R06 · 01-02-R05 · 02-01-R07 · 02-02-R04 · 03-01-R07 · 03-02-R05 | | 안대로 넣음 (정다예, 2026-12-11) |
| Q5 | 2026-12-11 | 1단계 · 절차 5 (질문 6) | 비율 표기 (반올림 정수 %, <1%, 0%) | TI-STA-02-01-R06 · TI-STA-02-02-R01 | | 안대로 넣음 (정다예, 2026-12-11) |
| Q6 | 2026-12-11 | 1단계 · 절차 5 (질문 6) | Test TAT를 합계 지표로 (「평균」 지움) | TI-STA-03-01-R01 · TI-STA-03-02-R01 | | 안대로 넣음 (정다예, 2026-12-11) |
| Q7 | 2026-12-11 | 1단계 · 절차 5 (질문 6) | TAT 시작 · 끝 (Sample Start ~ End Date/Time 합계) | TI-STA-03-01-R04 · TI-STA-03-02-R06 | | 안대로 넣음 (정다예, 2026-12-11) |
| Q8 | 2026-12-11 | 1단계 · 절차 5 (질문 6) | 단가가 빠진 검사 항목은 Chart · Table에서 빼고 칩 비활성 | TI-STA-04-01-R05 · TI-STA-04-02-R02 | | 안대로 넣음 (정다예, 2026-12-11) |
| Q9 | 2026-12-11 | 1단계 · 절차 5 (질문 6) | 평균 비용 계산식을 디스크립션에 적지 않음 | TI-STA-04-01-R06 | | 안대로 넣음 (정다예, 2026-12-11) |
| Q10 | 2026-12-11 | 1단계 · 절차 5 (질문 6) | 통화 단위 · 기호를 Cost Setting 통화로 | TI-STA-04-01-R01 · TI-STA-04-02-R01 | | 안대로 넣음 (정다예, 2026-12-11) |
| Q11 | 2026-12-11 | 1단계 · 절차 5 (질문 6) | Cost Setting을 Policy Setting 안의 Popup으로 | TI-STA-04-01-R07 | | 안대로 넣음 (정다예, 2026-12-11) |
| Q12 | 2026-12-11 | 1단계 · 절차 5 (질문 6) | [Export] 파일 형식 .csv | 여덟 화면 [Export] 형식 항목 | | 안대로 넣음 (정다예, 2026-12-11) |
| Q13 | 2026-12-11 | 1단계 · 절차 5 (질문 6) | [Export] 웹 브라우저 다운로드 | 여덟 화면 [Export] 저장 방식 항목 | | 안대로 넣음 (정다예, 2026-12-11) |
| Q14 | 2026-12-11 | 1단계 · 절차 5 (질문 6) | Test Count Chart #3-3 제목 | TI-STA-01-01-R04 | | 안대로 넣음 (정다예, 2026-12-11) |
| Q15 | 2026-12-11 | 1단계 · 절차 5 (질문 6) | Test Count Table 조회 영역 · [Export] 설명 | TI-STA-01-02-R02 | | 안대로 넣음 (정다예, 2026-12-11) |
| Q16 | 2026-12-11 | 1단계 · 절차 5 (질문 6) | Test Ratio Chart #6 기본 선택 문장 | TI-STA-02-01-R01 | | 안대로 넣음 (정다예, 2026-12-11) |
| Q17 | 2026-12-11 | 1단계 · 절차 5 (질문 6) | Test Ratio Chart 합계 표 Total 예시 | TI-STA-02-01-R02 | | 안대로 넣음 (정다예, 2026-12-11) |
| Q18 | 2026-12-11 | 1단계 · 절차 5 (질문 6) | Test Ratio Chart #6-2 참고 케이스 | TI-STA-02-01-R03 | | 안대로 넣음 (정다예, 2026-12-11) |
| Q19 | 2026-12-11 | 1단계 · 절차 5 (질문 6) | Test TAT Chart #6-2 Chart 모양 문장 | TI-STA-03-01-R02 | | 안대로 넣음 (정다예, 2026-12-11) |
| Q20 | 2026-12-11 | 1단계 · 절차 5 (질문 6) | Test TAT Chart 합계 표 머리 Total Test Count | TI-STA-03-01-R03 | | 안대로 넣음 (정다예, 2026-12-11) |
| Q21 | 2026-12-11 | 1단계 · 절차 5 (질문 6) | Test TAT Table 예시 값 소수점 | TI-STA-03-02-R02 | | 안대로 넣음 (정다예, 2026-12-11) |
| Q22 | 2026-12-11 | 1단계 · 절차 5 (질문 6) | Test Cost Chart #3-3 표출 항목 | TI-STA-04-01-R02 | | 안대로 넣음 (정다예, 2026-12-11) |
| Q23 | 2026-12-11 | 1단계 · 절차 5 (질문 6) | Test Cost Chart #6-2 Default 문장 | TI-STA-04-01-R03 | | 안대로 넣음 (정다예, 2026-12-11) |
| Q24 | 2026-12-11 | 1단계 · 절차 5 (질문 6) | 여덟 화면 이름 (Key Metrics 이름 / IA 이름) | 여덟 화면 이름 항목 | | 안 1 Key Metrics 이름 (정다예, 2026-12-11) |
| Q25 | 2026-12-11 | 1단계 · 절차 5 (질문 6) | Cost 정보 최종 업데이트 일자 | TI-STA-04-01-R04 | | 안 1 디스크립션에서 지움 (정다예, 2026-12-11) |
| Q26 | 2026-12-11 | 1단계 · 절차 5 (질문 6) | Test Cost Table Total 행 | TI-STA-04-02-R03 | | 안 1 두지 않음 (정다예, 2026-12-11) |
| Q27 | 2026-12-11 | 1단계 · 절차 5 (질문 7) | 위 요건 목록과 흐름대로 진행 · 2단계로 넘어갈지 | 요건 1 | | 이대로 진행 (2단계로) (정다예, 2026-12-11) |

## 이 작업의 논의 대상

| 논의 대상 | 상태 (논의 중 / 결정) | 내용 한 줄 | 5단계 반영 |
| --- | --- | --- | --- |

## 이 작업이 남긴 것

- 다른 화면의 반영 대기 항목:
- 고친 카탈로그 줄:
