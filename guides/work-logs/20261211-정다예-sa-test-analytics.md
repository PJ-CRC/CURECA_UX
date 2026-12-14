---
status: 끝남            # 진행 중 | 끝남 | 멈춤
requester: 정다예
menu: Statistical Analysis · Test Analytics (STA-01 ~ STA-04)
cids: [TI-STA-01-01, TI-STA-01-02, TI-STA-02-01, TI-STA-02-02, TI-STA-03-01, TI-STA-03-02, TI-STA-04-01, TI-STA-04-02]
policies: [POL-STA-003, POL-SMP-002]
cid_system:
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6001-31133 (작업방 UX-AI-TEST · SA_Test Analytics_tobe(작업중) 페이지)
test: false
basis_start: 2026-12-11 13:12 · history 9975cfb23c
basis: 2026-12-14 10:25 · history 32c1f1bc69
basis_versions:
  rules: CURECA 작업규칙 @2026-12-11 10:43
  policy: CURECA 정책서 @2026-12-13 17:08
  glossary: 기준데이터 @2026-12-14 10:13
  screens: 화면 정의서 @2026-12-14 10:19
  common_ux: Common UX (common-ux/comm-index.md) @2026-12-14 10:08
started: 2026-12-11
---
# 작업 기록: Statistical Analysis > Test Analytics 메뉴를 tobe 페이지로 옮겨 다시 그리기

## 단계

| 단계 | 끝낸 날 | 마침 점검 | 남긴 것 |
| --- | --- | --- | --- |
| 1. 시작 · 요건 정의 | 2026-12-11 | 요청자 확인 (2026-12-11) | 겹치는 다른 작업: 없음 |
| 2. 근거 · 분석 | 2026-12-11 | 요청자 확인 (2026-12-11) | 정책 수정 범위 2 (DS-0063 · DS-0064 결정), 변경 확인 C1 ~ C4, 질문 대기 Q1 |
| 3. 화면 설계 | 2026-12-14 | 기계 검사 통과 (2026-12-14) | 섹션 8 · 기획 프레임 8 · 케이스 프레임 4, 질문 대기 3 · 변경 확인 11 (C1 ~ C4 · C21 · C31 ~ C34 · C37 · C39) |
| 4. 수정 · 확인 | 2026-12-14 | 통과 (2026-12-14) | UX 확정 (2026-12-14) · 내부 검토 반영 (요청자 정다예 확정, 고객 검토 없음), UI 확정 해당 없음 (UI 작업 대상 아님, 언어셋 정리만 함) · 내부 검토 반영 (요청자 정다예 확정, 고객 검토 없음), 사용자 확인 목록 모두 반영 (Q1 ~ Q3 풀림, C40 · C41 더함), Common UX Chip/Filter State=Disabled 더함 (Q31 · Q32) |
| 5. 완료 | 2026-12-14 | 통과 (2026-12-14) | 반영 |

이어서 작업할 곳: 5단계 · 끝남 (2026-12-14)

## 요청

- 요청 글: 「작업 진행해줘」 (요청 페이지 SA_Test Analytics_tobe(작업중) — Statistical Analysis ㄴ Test Analytics 메뉴 옮기기)
- 출처: Workbench 요청 R024 (HVT8-R024, 정다예, 2026-12-11)
- 공유 파일: 없음 (원본은 같은 파일의 SA_Test Analytics_asis 페이지, 기획 프레임 링크는 asis 화면 MD 머리말 `figma`)

## 요건 목록

### 요건 1. Test Analytics 메뉴(TI-STA-01-01 ~ TI-STA-04-02, 8화면)를 SA_Test Analytics_asis에서 SA_Test Analytics_tobe(작업중)로 옮겨 다시 그림
- 요청 상태: 최초
- 경로 분기 기준 (근거) · 읽는 강도: 8 옮겨 다시 그림 (케이스 3, 바꾸는 요건 없이 asis 화면을 tobe에 다시 그림) · 케이스 3 (다시 그리기)
- 지나가는 단계: 1 → 2 → 3 → 4 → 5
- UI 작업: 대상 아님 (요청자 확인, 2026-12-14 정다예. 1단계 값 그대로)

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
| 1 | 1. 기능 정의가 안 된 요소: 조회 기간에 데이터가 하나도 없을 때 차트 · 합계 영역에 무엇을 보여 주는지 없음 (Table은 TI-STA-01-02 #2-2 「0」 · #2-3 「-」, 반영 대기 TI-STA-01-02-R01) | TI-STA-01-01 #2 · #3, TI-STA-02-01 #2 · #3, TI-STA-03-01 #2 · #3, TI-STA-04-01 #2 · #3 | 3단계 | Q1 |
| 2 | 5. 대상 화면에서 찾은 고칠 점: Test TAT Chart 케이스 화면(Case 1)에는 오른쪽 조회 영역에 Legend(Select All · RP1 ~ STI-12)가 있는데, 기본 화면 · 디스크립션에는 Legend가 없음 | TI-STA-03-01 Case 1 · #6 | 3단계 | DS-0063 결정 (Q28): Test TAT는 Legend 없음 → 케이스 화면의 Legend는 지움 (3단계) |
| 3 | 5. 대상 화면에서 찾은 고칠 점: #3-3 Tooltip 참고 「TI-STA-01/Case > Case 1」 → 「TI-STA-04/Case > Case 1」 (이 화면의 Tooltip은 `TI-STA-04/Case` Case 1에 따로 있음) | TI-STA-04-01 #3-3 | 3단계 | C31 |
| 4 | 5. 대상 화면에서 찾은 고칠 점: 합계 표 머리 `Total Test Counts` → `Total Test Count` (TI-STA-03-01은 반영 대기 TI-STA-03-01-R03) | TI-STA-03-02 합계 표 | 3단계 | C24 |
| 5 | 5. 대상 화면에서 찾은 고칠 점: #6 「Default : Test Count 선택」이 Test TAT · Test Cost 화면에도 그대로 있음 (Test Ratio는 반영 대기 TI-STA-02-01-R01 — 그 답과 같게 고침) | TI-STA-03-01 #6 · TI-STA-04-01 #6 | 3단계 | C20 |
| 6 | 5. 대상 화면에서 찾은 고칠 점: Tooltip 노출 조건 「일별 막대 또는 월별 막대」에 마우스 호버 — Test Count · Test Cost 차트는 꺾은선이라 막대가 없음 | TI-STA-01-01 Case 1 · TI-STA-04-01 Case 1 (`TI-STA-04/Case`) | 3단계 | C32 |
| 7 | 5. 대상 화면에서 찾은 고칠 점: 추이 표 단위 `(Unit : count)`인데 셀 값은 `비율%(건수)` | TI-STA-02-02 #2 · 추이 표 | 3단계 | Q2 |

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

**읽은 자료 목록**

| 요건 | 종류 | 자료 (ID · 파일) | 연결 근거 (왜 이 요건과 관련 있나) | 설계에 씀 (O / -) | 쓰는 화면 · 요소 | 설계에 쓸 규칙 (번호 · 문장, `-`면 쓰지 않는 이유) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 정책 | POL-STA-001 | 정책 `cids`에 여덟 화면 (길 ①) | O | 8화면 #0 User Type · #6 Key Metrics · #6-3 View | 규칙 2: 「Statistical Analysis는 T-IOS에서만 보이며, Service, Admin, User 모두 볼 수 있음.」 규칙 4: 「지표는 하나만 고름. Test Analytics에 들어오면 Test Count … 가 선택됨.」 규칙 5: 「View는 Chart와 Table 중 하나를 고름. 처음에는 Chart가 선택됨.」 (규칙 6 Skeleton은 Instrument · Inventory · Event만 — Test Analytics 아님) |
| 1 | 정책 | POL-STA-002 | 정책 `cids`에 여덟 화면 (길 ①) | O | Chart #6-1 Date Range · 8화면 조회 기간 예시 | 정의 표 (Daily 1 ~ 90일 · 어제까지, Monthly 1 ~ 12개월 · 당월까지, 오늘 이후 집계 안 함). 규칙 1: 「기본값은 Daily, 전일 기준 최근 14일」 규칙 2: Daily → Monthly 월 단위로 넓혀 이어받음 규칙 3: 「Monthly에서 Daily로 바꾸면 시작월 1일부터 종료월 말일까지 … 종료일은 "종료월 말일"과 "어제" 중 이른 날짜임.」 규칙 4: 「Daily 최대 조회 한도(90일, 종료일 포함)를 넘으면 종료일을 기준으로 거꾸로 세어 최대 90일만」 규칙 5: 바꾸면 바로 반영 |
| 1 | 정책 | POL-STA-003 | 정책 `cids`에 여덟 화면 (길 ①) | O | Legend · Table · [Export] · Tooltip · Y축 | 정의 표 Test Analytics 「Product / Sample Type · Product, 모든 항목 선택」 (DS-0063 논의 중, Q28). 규칙 1 지표를 바꾸면 Filter Options 기본값으로 다시 불러옴. 규칙 2 [Select All]. 규칙 3 「Legend를 모두 해제하면 "Please select one or more legends." 안내 문구를 보여 주고 차트 범례 영역을 숨김」 규칙 5 바로 반영. 규칙 6 「조회 기간 열이 8개 이상이거나 표 너비가 화면을 넘으면 가로 스크롤 … Total 행은 맨 아래에 고정 … 실제 값이 0이면 0, 데이터가 없으면 '-'」 규칙 7 [Export] .csv, POL-COM-006. 규칙 8 「Chart에서 마우스를 올리면 그 시점의 상세 데이터를 Tooltip으로 보여 줌. Y축 최솟값은 0으로 고정함.」 규칙 9 Product 항목은 Assay Pack 등록 검사 항목. 규칙 10 Common UX 정렬 규칙, 없으면 오름차순 |
| 1 | 정책 | POL-STA-004 | 정책 `cids`에 여덟 화면 (길 ①) | O | 8화면 #0 · 합계 표 · 표 셀 값 | 정의 표 (Test Count 오더 기준 Completed · Failed 모두, Test Ratio 비율%(건수), Test TAT 합계 · hour 소수점 첫째 자리 · POL-SMP-002, Test Cost Cost Setting 통화 · KRW 소수점 없음). 규칙 1 Total 열 첫 번째 고정. 규칙 2 정수 % · <1% · 0%. 규칙 3 Test TAT와 Test Count 함께. 규칙 4 Cost Setting 단가 · 통화. 규칙 5 단가 빠진 검사 항목은 빼고 칩 비활성. 규칙 6 계산식은 개발 관리 |
| 1 | 정책 | POL-TST-003 | 정책 `cids`에 TI-STA-04-01 · 04-02 (길 ①) | O | Test Cost #0 · 통화 | 정의: 「Cost Setting: … T-IOS 전용 Popup」 규칙 1: 「통화는 KRW, USD, EUR, GBP 중 하나이며 기본값은 USD … 모든 단가 표시에 반영」 규칙 4: Test Cost 계산에 씀 |
| 1 | 정책 | POL-COM-006 | 정책 `cids`에 여덟 화면 (길 ①) | O | 8화면 [Export] | 규칙 1 「내보내는 파일은 모두 .csv 형식」 규칙 3 「T-IOS는 [Export]를 누르면 웹 브라우저 다운로드로 바로 내려받음(저장 경로를 고르지 않음). 저장 위치는 브라우저 설정을 따름 (DS-0019).」 |
| 1 | 정책 | POL-SMP-002 | POL-STA-004 정의가 가리킴 (길 ④), 반영 대기 TI-STA-03-01-R04 (길 ③) | O | Test TAT #0 · #2 TAT 정의 | 정의 표 Sample: Start Date/Time 「Prep 쪽에서 Sample Barcode를 읽은 시점」 End Date/Time 「L-IOS가 D.A PC에서 그 검사 결과를 받은 시점」 (cids에 Test TAT 없음 → DS-0064, Q29) |
| 1 | 정책 | POL-EQP-010 | POL-STA-001 규칙 3이 가리킴 (길 ④) | - | | (Error Rate Trend 노출 조건이라 Test Analytics에 쓰이지 않음) |
| 1 | 정책 | POL-SYS-004 | POL-COM-006 규칙 2 · 4가 가리킴 (길 ④) | - | | (Log Export · L-IOS 경로라 T-IOS 통계 화면에 쓰이지 않음) |
| 1 | 기준 자료 | `policy/permission-matrix.csv` Statistical Analysis All | POL-STA-001 `data` · 0번 User Type 확인 | O | 8화면 #0 | 「Statistical Analysis, All, Service O · Admin O · User O, T-IOS만」 — asis 머리말 `user_type: [Service, Admin, User]`와 같음 |
| 1 | 기준 자료 | `glossary/test-items.csv` | POL-STA-004 `data` | O | Legend · 합계 표 · 표 Product 이름 | 검사 항목명 UI 표기 RP1 · RP2 · RP3 · PB · GI-V · GI-B1 · GI-B2 · GI-P · Allplex HPV28 · STI-12 모두 있음 (30개 등록) |
| 1 | 기준 자료 | `glossary/sample-types.csv` | Legend Sample Type 항목 (길 ③ 화면 글자) | O | Test Count · Test Ratio Legend Sample Type | 검체 타입 UI 표기 Swab · Aspirate · BAL · Saliva · Sputum · Raw stool · Cary-blair · eNAT stool · Fecal swab · Thinprep · Surepath · Cellpreserv · Urine · Semen — 화면 글자와 같음 |
| 1 | 기준 자료 | `glossary/status-values.csv` | POL-STA-003 `data` | - | | (Event Type 값이라 Test Analytics에 쓰이지 않음) |
| 1 | 논의 대상 | DS-0019 (종료) | POL-COM-006 규칙 3 근거 | O | 8화면 [Export] | POL-COM-006 규칙 3과 같음 (반영 대기 [Export] 저장 방식, 1단계 답 Q13) |
| 1 | 논의 대상 | DS-0059 (종료) | POL-STA-003 규칙 7 근거 | - | | (정책서에 반영됨 — POL-STA-003 규칙 7로 씀) |
| 1 | 논의 대상 | DS-0056 · DS-0055 (종료) | cids에 TI-STA-0x | - | | (Test Forecasting 화면 것이라 쓰이지 않음) |
| 1 | Common UX | COMM-5-k Loading 조건 줄 | Test Analytics 데이터 로딩(`TI-STA-01/Case` Case 2)에 정책 없음 (POL-STA-001 규칙 6은 다른 메뉴) | O | 8화면 #6 데이터 로딩 | Type 1 Spinner 조건: 「화면 가운데 노출 · 필요 시 BG Dim · 로딩 중 해당 영역 값은 '-' 표시, 관련 버튼 비활성」 가르는 법: 「화면 데이터를 불러오는 동안 그 영역 · 버튼만 기다리게 하면 Spinner」. Type 2 Skeleton 조건: 「화면 가운데에 아이콘과 안내 문구 … Title: Loading data... Sub: Please wait a moment while we load your content.」 |
| 1 | Common UX | COMM-5-v Tool Tip Type 4 Table Tooltip 조건 줄 | Chart Tooltip 사라질 때 정책에 없음 | O | Chart 네 화면 #3-3 · #3-4 Tooltip | 「대상에 마우스 오버 시 여러 항목의 값을 표 형태로 보여주는 툴팁」 조건: 「마우스 아웃(Roll-out) 시 즉시 제거」 |

**관련 자료 없는 영역 · 요소**

| 화면 · 영역 · 요소 | 없는 것 (정책 / 기준데이터) | Common UX Type (COMM 번호 / 없음) | 2단계 처리 (C 번호 · Q 번호 / 3단계 요소 결정으로) |
| --- | --- | --- | --- |
| Chart 네 화면 (TI-STA-01-01 · 02-01 · 03-01 · 04-01) #3-1 X축 날짜 라벨이 겹칠 때 | 정책 · 기준데이터 | 없음 (Common UX에 차트 Type 없음) | 3단계 요소 결정으로 |
| Chart 네 화면 #3-2 Y축 최댓값 (최솟값 0만 POL-STA-003 규칙 8) | 정책 · 기준데이터 | 없음 | 3단계 요소 결정으로 |
| Chart 네 화면 Tooltip에 보이는 항목 (POL-STA-003 규칙 8은 「그 시점의 상세 데이터」만) | 정책 | COMM-5-v Type 4 | 3단계 요소 결정으로 |
| Chart 네 화면 #2 · #3 데이터가 없을 때 차트 · 합계 영역 | 정책 · 기준데이터 | 없음 | Q1 |
| 8화면 #6 데이터 로딩 중 (`TI-STA-01/Case` Case 2) | 정책 (POL-STA-001 규칙 6 Skeleton은 Instrument · Inventory · Event만) | COMM-5-k Type 1 · Type 2 | 3단계 요소 결정으로 |
| 8화면 합계 표 너비 · 열 나눔 | 정책 · 기준데이터 | 없음 | 3단계 요소 결정으로 |
| Table 네 화면 #2-1 첫 열 머리 (Legend 구분) | 정책 · 기준데이터 | 없음 | 3단계 요소 결정으로 |

**대조**

| 요건 · 화면 · 요소 | 결과 | 근거 | 다음 |
| --- | --- | --- | --- |
| 요건 1 · 8화면 #0 User Type | 정책에 있음 | permission-matrix.csv Statistical Analysis All, POL-STA-001 규칙 2 | 3단계에서 정책 ID로 이음 |
| 요건 1 · 8화면 #0 지표 정의 · 산출 | 정책에 있음 (기존 화면과 다른 곳은 반영 대기, 1단계 답 Q4 · Q6 · Q7 · Q9) | POL-STA-004 정의 · 규칙 3 · 6 | 3단계에서 반영 대기 값대로 |
| 요건 1 · Chart #6 Key Metrics 기본값 · 지표를 바꾸면 Filter 기본값으로 | 정책에 있음 (문장은 반영 대기, 1단계 답 Q16 · 뒤 단계용 확인 항목 5) | POL-STA-001 규칙 4, POL-STA-003 규칙 1 | 3단계에서 반영 대기 값대로 |
| 요건 1 · Chart #6-3 View 기본값 Chart | 정책에 있음 (기존 디스크립션에 없던 설명을 더함) | POL-STA-001 규칙 5 | 3단계 (`reference-rules/description.md` 5절) |
| 요건 1 · Chart #6-1 Date Range 기간 · Daily → Monthly · 바로 반영 | 정책에 있음 | POL-STA-002 정의 · 규칙 2 · 5 | 3단계에서 정책 ID로 이음 |
| 요건 1 · Chart #6-1 Monthly → Daily 바꿀 때 종료일 · 90일 | 기존 화면이 정책과 다름 (기존: 종료월 말일까지, 넘으면 종료월 말일 기준 역산) | POL-STA-002 규칙 3 · 4 | C1 |
| 요건 1 · 8화면 기본 화면 예시 조회 기간 | 기존 화면이 정책과 다름 (기존: Daily 2026-01-01 ~ 01-07 (7일), Monthly 2026-01 ~ 2026-07) | POL-STA-002 규칙 1 | C2 |
| 요건 1 · Chart #6-2 Legend 기본값 · [Select All] · 모두 해제할 때 안내와 차트 범례 영역 숨김 (#4) | 정책에 있음 | POL-STA-003 정의 · 규칙 2 · 3 | 3단계에서 정책 ID로 이음 |
| 요건 1 · Test Cost · Test TAT Legend 구분 | 정책을 바꿔야 함 (정의 표는 네 지표 모두 Product / Sample Type, 기존 화면 Test Cost는 Product만 · Test TAT는 Legend 없음, 1단계 답 Q23) | POL-STA-003 정의 | 정책 수정 범위 1, DS-0063 결정 (요청자 확인 Q28): Test Cost는 Product만, Test TAT는 Legend 없음 |
| 요건 1 · Legend Product 항목 (TI-STA-01-02 · 02-01 · 02-02 · 04-01 · 04-02) | 기존 화면이 정책과 다름 (기존: RP1 ~ STI-12 10개 고정) | POL-STA-003 규칙 9 (TI-STA-01-01은 반영 대기, 1단계 답 Q1) | C4 |
| 요건 1 · 합계 · 표 · Legend 항목 순서 (TI-STA-01-02 #2-2 · 02-01 #2 · 02-02 #2-2 · 04-01 #2 · 04-02 #2-2) | 기존 화면이 정책과 다름 (기존: 마스터 코드 순서) | POL-STA-003 규칙 10 (TI-STA-01-01은 반영 대기, 1단계 답 Q2) | C3 |
| 요건 1 · Legend Sample Type 항목 · 검사 항목 이름 | 기준데이터에 있음 (화면 글자와 같음) | `glossary/sample-types.csv` · `test-items.csv` | 3단계에서 그대로 |
| 요건 1 · Chart #3 · Table #2 Filter를 바꾸면 바로 반영 | 정책에 있음 | POL-STA-003 규칙 5 | 3단계에서 정책 ID로 이음 |
| 요건 1 · Chart #3-2 Y축 최솟값 0, #3-3 Tooltip | 정책에 있음 | POL-STA-003 규칙 8 | 3단계에서 정책 ID로 이음 |
| 요건 1 · Chart #3-3 Tooltip 사라짐 | Common UX 동작과 같음 (기존 디스크립션에 없음) | COMM-5-v Type 4 | 3단계 (설계에 쓸 규칙) |
| 요건 1 · 합계 표 Total 열 첫 번째 | 정책에 있음 | POL-STA-004 규칙 1 | 3단계에서 정책 ID로 이음 |
| 요건 1 · Test Ratio 비율 표기 | 정책에 있음 (기존 화면과 다른 곳은 반영 대기, 1단계 답 Q5 · Q17) | POL-STA-004 규칙 2 | 3단계에서 반영 대기 값대로 |
| 요건 1 · Test Cost 통화 · 단가 빠진 항목 · Cost Setting | 정책에 있음 (기존 화면과 다른 곳은 반영 대기, 1단계 답 Q8 · Q10 · Q11) | POL-STA-004 규칙 4 · 5, POL-TST-003 정의 · 규칙 1 | 3단계에서 반영 대기 값대로 |
| 요건 1 · Test TAT가 가리키는 검사 시각 정책 | 정책을 바꿔야 함 (POL-SMP-002 `cids`에 TI-STA-03-01 · 03-02 없음) | POL-SMP-002, POL-STA-004 정의 | 정책 수정 범위 2, DS-0064, 요청자 확인 Q29 |
| 요건 1 · 8화면 [Export] | 정책에 있음 (기존 화면과 다른 곳은 반영 대기, 1단계 답 Q12 · Q13) | POL-STA-003 규칙 7, POL-COM-006 규칙 1 · 3 | 3단계에서 반영 대기 값대로 |
| 요건 1 · Table #2 가로 스크롤 · 0 표시 · Total 맨 아래 | 정책에 있음 | POL-STA-003 규칙 6 | 3단계에서 정책 ID로 이음 |
| 요건 1 · Table 셀 데이터가 없을 때 (TI-STA-02-02 · 03-02 · 04-02) | 정책에 있음 (기존 디스크립션에 없던 설명을 더함: '-', TI-STA-01-02는 반영 대기 1단계 답 Q3) | POL-STA-003 규칙 6 | 3단계 (`reference-rules/description.md` 5절) |
| 요건 1 · Test TAT · Test Cost Table에 Total 행 없음 | 정책에 있음 (규칙 6은 Total 행을 맨 아래에 두는 위치 규칙. Test TAT Table은 Test TAT · Test Count 두 지표 행(POL-STA-004 규칙 3), Test Cost Table은 1단계 답 Q26 「두지 않음」) | POL-STA-003 규칙 6, POL-STA-004 규칙 3 | 3단계에서 반영 대기 값대로 |
| 요건 1 · Chart 네 화면 데이터가 없을 때 | 정책에 없음 | POL-STA-003 규칙 6 (Table만) | Q1 |

**정책 수정 범위**

| # | 바꿈 / 더함 | 정책 ID · 규칙 (또는 기준 자료) | 변경 전 | 변경 후 (안) | 논의 대상 |
| --- | --- | --- | --- | --- | --- |
| 1 | 바꿈 | POL-STA-003 정의 표 Test Analytics 줄 | 「Test Analytics \| Product / Sample Type \| Product, 모든 항목 선택」 | 「Test Count · Test Ratio: Product / Sample Type (Product, 모든 항목 선택) · Test Cost: Product (모든 항목 선택) · Test TAT: 없음 (검사 항목을 고르지 않음)」 | DS-0063 |
| 2 | 더함 | POL-SMP-002 `cids` | Statistical Analysis 화면 없음 | TI-STA-03-01, TI-STA-03-02를 더함 (규칙 문장 그대로) | DS-0064 |

**용어 목록**

| 원래 표현 | 표준어 | 어디서 | 새 용어면 처리 | 찾은 때 (2단계 / 3단계) |
| --- | --- | --- | --- | --- |
| 표출 | 노출 | 8화면 디스크립션 전체 (TI-STA-01-01 #2 · #3-1 · #3-2 · #3-3 · #5 · #6 · #6-1 · #6-2 · #6-3 · Case 1, TI-STA-01-02 #2 · #2-1 · #2-2 · #2-3, TI-STA-02-01 #2 · #3 · #3-1 · #3-2 · #3-3 · #5 · #6 · #6-1 · #6-2 · #6-3 · Case 1, TI-STA-02-02 #2 · #2-1 · #2-2 · #2-3, TI-STA-03-01 #2 · #3-1 · #3-2 · #3-3 · #3-4 · #5 · #6 · #6-1 · #6-2 · Case 1, TI-STA-03-02 #2 · #2-1 · #2-2, TI-STA-04-01 #0 · #1 · #2 · #3-1 · #3-2 · #3-3 · #5 · #6 · #6-1 · #6-2 · #6-3 · Case 1, TI-STA-04-02 #2 · #2-1 · #2-2) | | 2단계 |
| 툴팁 | Tooltip | Chart 네 화면 #3-3 (TI-STA-03-01 #3-4) · Case 1 | | 2단계 |
| 팝업 | Popup | Chart 네 화면 #3-3 (TI-STA-03-01 #3-4) 「툴팁 팝업」 · Case 1 「팝업 노출」 | | 2단계 |
| 디폴트 | Default | Chart 네 화면 #6 「디폴트 세팅 값」 | | 2단계 |
| 공통 UX | Common UX | Chart 네 화면 #6-1 · #6-2 「공통 UX 참고」 | | 2단계 |
| 소모품 · 시약 | Consumable · Reagent | TI-STA-04-01 #0 · #6-2 | | 2단계 |
| 범례 (Legend 선택을 뜻할 때) | Legend | Chart 네 화면 #5 「범례 설정값」, #6-2 「범례 선택 안내 문구」 (차트 안 범례 영역 #4는 POL-STA-003 규칙 3 「차트 범례 영역」 그대로) | | 2단계 |
| 개별 칩 | 개별 항목 | TI-STA-01-01 · 02-01 · 04-01 #6-2 | | 2단계 |
| 탭 | Tab | Chart 네 화면 #6-1 「Daily 탭」 · #6-2 「Product 탭」 (TI-STA-04-01 #6-2는 반영 대기 R03 1단계 답 Q23으로 지움) | | 2단계 |
| 마스터 코드 순서 | (지움) Common UX 정렬 규칙 | TI-STA-01-01 #2 · 01-02 #2-2 · 02-01 #2 · 02-02 #2-2 · 04-01 #2 · 04-02 #2-2 (Q2 · C3) | | 2단계 |

## 설계

### 화면별 작업
| T · L 한 쌍 | 따른 케이스 | 요건 번호 | 섹션 | 기획 프레임 | 상태 · 케이스 프레임 |
| --- | --- | --- | --- | --- | --- |
| Test Count - Chart (TI-STA-01-01) / - | 3 | 1 | [6059:22584](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6059-22584) | [6355:12023](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6355-12023) | 그림 (2026-12-14) · TI-STA-01/Case [6355:15708](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6355-15708) |
| Test Count - Table (TI-STA-01-02) / - | 3 | 1 | [6059:22585](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6059-22585) | [6389:29726](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6389-29726) | 그림 (2026-12-14) · 케이스 없음 |
| Test Ratio - Chart (TI-STA-02-01) / - | 3 | 1 | [6059:22586](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6059-22586) | [6355:14070](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6355-14070) | 그림 (2026-12-14) · TI-STA-02/Case [6389:30624](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6389-30624) |
| Test Ratio - Table (TI-STA-02-02) / - | 3 | 1 | [6059:22587](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6059-22587) | [6355:32457](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6355-32457) | 그림 (2026-12-14) · 케이스 없음 |
| Test TAT - Chart (TI-STA-03-01) / - | 3 | 1 | [6059:22588](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6059-22588) | [6060:13804](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6060-13804) | 그림 (2026-12-14) · TI-STA-03/Case [6355:13648](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6355-13648) |
| Test TAT - Table (TI-STA-03-02) / - | 3 | 1 | [6059:22589](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6059-22589) | [6355:31112](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6355-31112) | 그림 (2026-12-14) · 케이스 없음 |
| Test Cost - Chart (TI-STA-04-01) / - | 3 | 1 | [6059:22590](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6059-22590) | [6062:432](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6062-432) | 그림 (2026-12-14) · TI-STA-04/Case [6355:12579](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6355-12579) |
| Test Cost - Table (TI-STA-04-02) / - | 3 | 1 | [6059:22591](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6059-22591) | [6355:14861](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6355-14861) | 그림 (2026-12-14) · 케이스 없음 |

### 컴포넌트 없이 그린 요소
| 요소 이름 (종류) | 하는 일 | 쓴 곳 (CID · 디스크립션 번호) | 어디서 (후보 ID 또는 작업 기록 · CID / 신규로 만듦 / 기존 화면에서 따옴) | 원본 요약 (기존 화면에서 따옴만: 크기 · 모서리 · 줄 × 칸 · 도형 · 글자 · 인스턴스) | Figma 링크 |
| --- | --- | --- | --- | --- | --- |
| 화면 바탕 (바탕 도형) | 콘텐츠 영역 바탕 | TI-STA-01-01 TI-STA-01-01 전체 | 기존 화면에서 따옴 (asis TI-STA-01-01) | 사각형 1701×983, 모서리 0, #E9EDF4 · 1200×870 #FFFFFF | [6355:12024](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6355-12024) · [6355:12025](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6355-12025) |
| 화면 제목 · 차트 타이틀 · 단위 글 (글) | Test Analytics / Test Count / (Unit : count) | TI-STA-01-01 TI-STA-01-01 제목 · #1 · #3-2 | 기존 화면에서 따옴 () | 글 1줄 Inter Bold 24 · 차트 타이틀 그룹 글 1 · 단위 글 Medium 10 | [6355:12179](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6355-12179) · [6355:12180](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6355-12180) · [6355:12339](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6355-12339) |
| 차트 (꺾은선 · 축 글자 · 범례 틀) | 검사 건수 추이 차트 | TI-STA-01-01 TI-STA-01-01 #3 · #3-1 · #3-2 · #3-3 · #4 | 기존 화면에서 따옴 () | 앞 세션이 따와 그림 (꺾은선 10개 · X축 날짜 14개 · Y축 6단계 · 범례 10개), 이번 세션은 고치지 않음 | [6355:12340](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6355-12340) · [6355:12509](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6355-12509) · [6355:12510](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6355-12510) · [6355:12525](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6355-12525) |
| 점선 영역 표시 (도형) | 번호 영역 표시 | TI-STA-01-01 TI-STA-01-01 #3 · #3-1 · #3-3 | 기존 화면에서 따옴 () | 점선 사각형 3개 #3242FF 대시 3/3 | [6355:12576](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6355-12576) · [6355:12577](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6355-12577) · [6355:12578](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6355-12578) |
| 조회 영역 바탕 (영역 틀) | 오른쪽 조회 영역 틀 | TI-STA-01-01 TI-STA-01-01 #6 | 기존 화면에서 따옴 () | 440×869 #FFFFFF 테두리 #E5E7EB, 안 인스턴스 Common UX | [6355:13350](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6355-13350) |
| 케이스 조각 (Case 1 ~ 4) | 케이스 화면 | TI-STA-01-01 TI-STA-01/Case | 기존 화면에서 따옴 () | 앞 세션이 그림, 이번 세션은 글꼴만 Inter로 (채우기 refont) | [6355:15708](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6355-15708) |
| 화면 바탕 (바탕 도형) | 화면 · 콘텐츠 영역 바탕 | TI-STA-01-02 TI-STA-01-02 전체 | 기존 화면에서 따옴 (asis 3543:412864 · 412865, TI-STA-01-01 tobe에서 복제) | 사각형 1701×983 모서리 0 #E9EDF4 · 1200×870 모서리 0 #FFFFFF (asis와 크기 · 자리 같음) | [6389:29727](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6389-29727) · [6389:29728](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6389-29728) |
| 화면 제목 (글) | Test Analytics | TI-STA-01-02 TI-STA-01-02 제목 | 기존 화면에서 따옴 (asis 3543:412870) | 글 1줄 168×34, Inter Bold 24 #000000 | [6389:29880](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6389-29880) |
| 차트 타이틀 (글 그룹) | Test Count | TI-STA-01-02 TI-STA-01-02 #3 | 기존 화면에서 따옴 (TI-STA-01-01 tobe와 같은 요소) | 그룹 안 글 1개 | [6389:29881](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6389-29881) |
| 단위 글 (글) | (Unit : count) | TI-STA-01-02 TI-STA-01-02 #2 | 기존 화면에서 따옴 (asis 3543:412950) | 글 1줄 Inter Medium 10 #5F666E, asis 자리 (265, 309) | [6389:29913](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6389-29913) |
| 조회 영역 바탕 (영역 틀) | 오른쪽 조회 영역 틀 | TI-STA-01-02 TI-STA-01-02 #5 ~ #5-3 | 기존 화면에서 따옴 (asis 3543:413061 440×869, TI-STA-01-01 tobe 6355:13350 복제 후 View만 Table 선택) | 440×869 #FFFFFF 테두리 #E5E7EB, 안 인스턴스 29개(Common UX) | [6389:29914](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6389-29914) |
| 점선 영역 표시 (도형) | #2-1 · #2-2 · #2-3 영역 표시 | TI-STA-01-02 TI-STA-01-02 #2-1 · #2-2 · #2-3 | 기존 화면에서 따옴 (asis 3543:413126 · 413132 · 413131 복제) | 점선 사각형 3개 #3242FF 대시 3/3 두께 1, 너비 1152.5. 높이는 Common UX 표 행 높이(머리 36 · 행 48)에 맞춰 49 → 36 · 486.5 → 467 · 49 → 48 (결정표 3-1 ①) | [6389:30545](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6389-30545) · [6389:30546](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6389-30546) · [6389:30547](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6389-30547) |
| Case 1 화면 조각 (Chart + Tooltip 조각) | Tooltip 케이스 조각 (차트 · 작은 Tooltip · 합계 표 · 오른쪽 조회 영역) | TI-STA-02-01 TI-STA-02-01 Case 1 (1-1) | 기존 화면에서 따옴 (asis TI-STA-02/Case 3543:415370 + 3543:415801) | 그룹 973×589: 바탕 973×562 · 콘텐츠 686×497, 상태 줄 Frame 인스턴스 973×27, 차트 657×317(눈금 6줄 · 막대 7개), 작은 Tooltip 120×180(10행, Table · Checkbox · Icon 인스턴스), 범례 629×23(10개), X축 날짜 7개, 단위 글, 타이틀 줄 659×18 + Square, 합계 표 659×45(11열×2행, Table/Filled Table Cell 11) / 오른쪽 조회 영역 252×497(Key Metrics 탭 4 · Date Range 탭 2 + 날짜 2칸 · Legend 탭 2 + Select All + 칩 10 · View 탭 2). 안 인스턴스는 asis 라이브러리(remote) 그대로. 바꿀 여지: 조회 영역 → Tab/Underline · Tab/Filled Container · Chip/Filter · Dropdown · Square Checkbox, 작은 Tooltip → Tooltip/Table, 합계 표 → Table/Header Cell · Table/Cell | [6389:31498](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6389-31498) |
| 점선 영역 표시 (케이스 Tooltip 확대) | 확대한 Tooltip 영역 표시 | TI-STA-02-01 TI-STA-02-01 Case 1 (1) | 기존 화면에서 따옴 (asis 3543:415923) | 사각형 263×358, 1px 점선(3,3), 칠 없음 → 264×326 (Tooltip/Table 높이에 맞춤) | [6389:31544](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6389-31544) |
| 화면 바탕 · 콘텐츠 영역 · 차트 · X축 · 범례 · 단위 글 · 점선 영역 표시 (앞 세션이 그림) | 본 화면 영역 틀 · 차트 | TI-STA-02-01 TI-STA-02-01 #2 · #3 · #3-1 ~ #3-3 · #4 | 기존 화면에서 따옴 (asis 3543:413135, 앞 세션) | 앞 세션이 그림 — 이번 세션은 원본 요약 대조를 하지 않음 (노드 6355:14071 · 14072 · 14227 · 14240 · 14241 · 14590 · 14611 · 14642 · 14643 · 14644) | [6355:14241](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6355-14241) |
| 점선 영역 표시 3개 (추이 표 머리 · 항목 행 · Total 행) | (2-1) · (2-2) · (2-3) 영역 표시 | TI-STA-02-02 TI-STA-02-02 #2-1 · #2-2 · #2-3 | 기존 화면에서 따옴 (asis 3543:414498 · 3543:414504 · 3543:414503) | 사각형 1153×49 · 1153×521 · 1153×49, 1px 점선(3,3), 칠 없음, 회전 -90 → 1153×36 · 476 · 48 (Common UX 표 행 높이에 맞춤, 회전 0) | [6389:29654](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6389-29654) |
| 화면 바탕 · 콘텐츠 영역 · 타이틀 줄 · 단위 글 · 오른쪽 조회 영역 (앞 세션이 그림) | 본 화면 영역 틀 | TI-STA-02-02 TI-STA-02-02 | 기존 화면에서 따옴 (asis 3543:414235, 앞 세션) | 앞 세션이 그림 — 이번 세션은 원본 요약 대조를 하지 않음 (노드 6355:32458 · 32459 · 32612 · 32674 · 32675) | [6355:32458](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6355-32458) |
| Rectangle 39592584 (도형) | 오른쪽 조회 영역 바탕 | TI-STA-03-01 기획 프레임 | 기존 화면에서 따옴 (asis 3543:413895) | 218,48 1701x983 같은 값 | [6060:13805](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6060-13805) |
| Rectangle 39593287 (도형) | 차트 영역 틀 | TI-STA-03-01 기획 프레임 | 기존 화면에서 따옴 (asis 3543:413896) | 240,137 1200x870 같은 값 | [6060:13806](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6060-13806) |
| Test Analytics (글) | 화면 제목 | TI-STA-03-01 기획 프레임 | 기존 화면에서 따옴 (asis 3543:413901) | 248,77 같은 글 · 자리 | [6060:13960](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6060-13960) |
| (Unit : hour) · (Unit : count) (글) | 단위 글 | TI-STA-03-01 기획 프레임 | 기존 화면에서 따옴 (asis 3543:413974 · 3543:413975) | 같은 글 · 자리(폭만 Inter로 58 · 63) | [6060:14006](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6060-14006) · [6060:14007](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6060-14007) |
| Frame 2095590315 (차트 축) | Y축 · 눈금 | TI-STA-03-01 기획 프레임 | 기존 화면에서 따옴 (asis 3543:413949) | 260,356 1152x527 같은 값 | [6060:14008](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6060-14008) |
| Frame 2095590692 (차트) | 막대 차트 | TI-STA-03-01 기획 프레임 | 기존 화면에서 따옴 (asis 3543:413976) | 330,441 1008x433, 막대 14개(01-01 ~ 01-14) | [6060:14033](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6060-14033) |
| Group 1984081026 (차트) | 꺾은선(Test TAT) | TI-STA-03-01 기획 프레임 | 기존 화면에서 따옴 (asis 3543:414001) | 점 14개로 맞춤 | [6060:14054](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6060-14054) |
| Frame 2095590316 (축 글자) | X축 날짜 | TI-STA-03-01 기획 프레임 | 기존 화면에서 따옴 (asis 3543:413993) | 01-01 ~ 01-14 14개 | [6060:14076](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6060-14076) |
| Container (범례) | 차트 범례 Test TAT · Test Count | TI-STA-03-01 기획 프레임 | 기존 화면에서 따옴 (asis 3543:413984) | 290,936 1100x41 같은 값 | [6060:14097](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6060-14097) |
| Rectangle 39592962 · 39593289 · 39593288 · 39593290 (점선 영역 표시) | 번호 3-2 · 3-4 · 3-1 · 3-3 영역 | TI-STA-03-01 기획 프레임 | 기존 화면에서 따옴 (asis 3543:414077 · 414078 · 414079 · 414081) | 같은 자리 · 크기 | [6060:14223](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6060-14223) · [6060:14224](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6060-14224) · [6060:14225](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6060-14225) · [6060:14226](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6060-14226) |
| Case 1 화면 조각 (그룹) | 케이스 1 화면 조각 | TI-STA-03-01 케이스 프레임 | 기존 화면에서 따옴 (asis 3543:415928) | 973x589 같은 크기, 값만 화면 MD Case 줄대로 | [6355:13655](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6355-13655) |
| Case 1 기준 세로선 (그룹) | 툴팁 기준 세로선 | TI-STA-03-01 케이스 프레임 | 기존 화면에서 따옴 (asis 3543:416061) | 112x301 같은 크기 | [6355:13904](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6355-13904) |
| Rectangle 39593289 (점선 영역 표시) | 케이스 번호 1 영역 | TI-STA-03-01 케이스 프레임 | 기존 화면에서 따옴 (asis 3543:416155) | 툴팁 크기에 맞춤 306x142 | [6355:13946](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6355-13946) |
| Rectangle 39592584 (도형) | 오른쪽 조회 영역 바탕 | TI-STA-03-02 기획 프레임 | 기존 화면에서 따옴 (asis 3543:414090) | 218,48 1701x983 같은 값 | [6355:31113](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6355-31113) |
| Rectangle 39593287 (도형) | 표 영역 틀 | TI-STA-03-02 기획 프레임 | 기존 화면에서 따옴 (asis 3543:414091) | 240,137 1200x870 같은 값 | [6355:31114](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6355-31114) |
| Test Analytics (글) | 화면 제목 | TI-STA-03-02 기획 프레임 | 기존 화면에서 따옴 (asis 3543:414096) | 248,77 같은 글 · 자리 | [6355:31266](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6355-31266) |
| (Unit : hour, count) (글) | 단위 글 | TI-STA-03-02 기획 프레임 | 기존 화면에서 따옴 (asis 3543:414215) | 261,308 같은 글(폭 Inter로 90) | [6355:31281](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6355-31281) |
| Rectangle 39593290 · 39593292 (점선 영역 표시) | 번호 2-1 · 2-2 영역 | TI-STA-03-02 기획 프레임 | 기존 화면에서 따옴 (asis 3543:414228 · 3543:414232) | 같은 자리 · 길이 1153, 높이만 표 행 높이에 맞춤(49→35, 94→89) | [6355:31572](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6355-31572) · [6355:31573](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6355-31573) |
| Rectangle 39592584 (도형) | 오른쪽 조회 영역 바탕 | TI-STA-04-01 기획 프레임 | 기존 화면에서 따옴 (asis 3543:413433) | 218,48 1701x983 같은 값 | [6062:433](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6062-433) |
| Rectangle 39593287 (도형) | 차트 영역 틀 | TI-STA-04-01 기획 프레임 | 기존 화면에서 따옴 (asis 3543:413434) | 240,137 1200x870 같은 값 | [6062:434](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6062-434) |
| Test Analytics (글) | 화면 제목 | TI-STA-04-01 기획 프레임 | 기존 화면에서 따옴 (asis 3543:413439) | 248,77 168x34 같은 글 · 자리 | [6062:588](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6062-588) |
| Group 1984081011 (글) | 차트 타이틀 Test Cost (Average) | TI-STA-04-01 기획 프레임 | 기존 화면에서 따옴 (asis 3543:413686 안 타이틀) | 260,163 같은 글 · 자리 (Export는 Square 컴포넌트) | [6062:589](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6062-589) |
| (Unit : USD) (글) | Y축 단위 글 | TI-STA-04-01 기획 프레임 | 기존 화면에서 따옴 (asis 3543:413506) | 272,308 같은 글 · 자리(폭만 Inter로 57) | [6062:669](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6062-669) |
| Frame 2095590315 (차트 축) | Y축 $10.00 ~ 0 · 눈금선 | TI-STA-04-01 기획 프레임 | 기존 화면에서 따옴 (asis 3543:413487) | 260,331 1152x552 같은 값 | [6062:670](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6062-670) |
| Group 1984081037 (차트) | 꺾은선 5개 | TI-STA-04-01 기획 프레임 | 기존 화면에서 따옴 (asis 3543:413549) | 선 5개, 점 7 → 14개(01-01 ~ 01-14)로 맞춤, 폭 978 같음(높이 310 → 290은 값에 따름) | [6062:769](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6062-769) |
| Frame 2095590316 (축 글자) | X축 날짜 | TI-STA-04-01 기획 프레임 | 기존 화면에서 따옴 (asis 3543:413595) | 354,894 1024x17, 01-01 ~ 01-14 14개 | [6062:770](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6062-770) |
| Container (범례) | 차트 범례 RP3 · PB · GI-B1 · GI-B2 · Allplex HPV28 | TI-STA-04-01 기획 프레임 | 기존 화면에서 따옴 (asis 3543:413507) | 290,936 1100x41 같은 값 | [6062:791](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6062-791) |
| Rectangle 39592962 · 39593289 · 39593288 (점선 영역 표시) | 번호 3-2 · 3-3 · 3-1 영역 | TI-STA-04-01 기획 프레임 | 기존 화면에서 따옴 (asis 3543:413675 · 3543:413676 · 3543:413677) | 같은 자리 · 크기 | [6062:817](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6062-817) · [6062:818](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6062-818) · [6062:819](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6062-819) |
| Case 1 화면 조각 (그룹) | 케이스 1 화면 조각 | TI-STA-04-01 케이스 프레임 | 기존 화면에서 따옴 (asis 3543:416233) | 973x589 같은 크기, 조각 안 작은 Tooltip 날짜만 2026-04 → 01-04 | [6355:12580](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6355-12580) |
| Container (조각) | 케이스 1 오른쪽 조회 영역 조각 | TI-STA-04-01 케이스 프레임 | 기존 화면에서 따옴 (asis 3543:416433) | 251x497 같은 크기 | [6355:12780](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6355-12780) |
| Rectangle 39593289 (점선 영역 표시) | 케이스 번호 1 영역 | TI-STA-04-01 케이스 프레임 | 기존 화면에서 따옴 (asis 3543:416492) | Tooltip/Table 크기에 맞춤 237x213 → 307x202 | [6355:12829](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6355-12829) |
| Rectangle 39592584 (도형) | 오른쪽 조회 영역 바탕 | TI-STA-04-02 기획 프레임 | 기존 화면에서 따옴 (asis 3543:413694) | 218,48 1701x983 같은 값 | [6355:14862](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6355-14862) |
| Rectangle 39593287 (도형) | 표 영역 틀 | TI-STA-04-02 기획 프레임 | 기존 화면에서 따옴 (asis 3543:413695) | 240,137 1200x870 같은 값 | [6355:14863](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6355-14863) |
| Test Analytics (글) | 화면 제목 | TI-STA-04-02 기획 프레임 | 기존 화면에서 따옴 (asis 3543:413700) | 248,77 168x34 같은 글 · 자리 | [6355:15015](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6355-15015) |
| Group 1984081011 (글) | 표 타이틀 Test Cost (Average) | TI-STA-04-02 기획 프레임 | 기존 화면에서 따옴 (asis 3543:413821 안 타이틀) | 260,163 같은 글 · 자리 (Export는 Square 컴포넌트) | [6355:15016](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6355-15016) |
| (Unit : USD) (글) | 단위 글 | TI-STA-04-02 기획 프레임 | 기존 화면에서 따옴 (asis 3543:413748) | 264,308 같은 글 · 자리(폭만 Inter로 57) | [6355:15050](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6355-15050) |
| Rectangle 39593290 · 39593292 (점선 영역 표시) | 번호 2-1 · 2-2 영역 | TI-STA-04-02 기획 프레임 | 기존 화면에서 따옴 (asis 3543:413887 · 3543:413891) | 같은 자리 · 길이 1153, 높이만 Common UX 표에 맞춤(49 → 34 머리 행, 267 → 238 검사 항목 5행 · Total 행 없음) | [6355:15366](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6355-15366) · [6355:15367](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=6355-15367) |

### 근거로 풀린 것
| 질문 | 푼 근거 |
| --- | --- |

### 찾은 것
- Figma 그림 (2026-12-14, 서브에이전트 4개 · 결과 `workbench/tmp/sub/R024/`): 8화면 기획 프레임 · 케이스 프레임 4개(TI-STA-01 ~ 04/Case) · 패널 · 사용자 확인 목록 · 라벨을 채우기 작업 J467 · J469 ~ J472 · J484 ~ J490으로 넣음
- 채우기 뒤 직접 고친 곳: 8화면 모두 패널 화면 정보 줄(Ver · Date / CID · 작성자) 글이 한 칸씩 밀려 들어가(채우기 「넘침 1」) use_figma로 바로잡음 — 도구 문제로 개발 요청 남김. 패널이 길어진 화면은 기획 프레임 높이를 패널에 맞추고 케이스 프레임을 기획 프레임 아래 100px로 옮기고 섹션 높이를 맞춤
- 규칙에 없어 판단한 곳 (라벨): 네 방향 모두 글자를 가리는 번호(01-01 #2 · 01-02 #1 · 02-01 #2 · #3-1 · 02-02 #2-2 · 03-02 #2-2 · 케이스 1-1 · 1-2)는 description.md 5절대로 오른쪽에 둠. 그 밖은 글을 가리지 않는 쪽으로 옮김
- 규칙에 없어 판단한 곳 (요소): TI-STA-01-02는 asis 01-02와 크기 · 자리가 같은 요소(바탕 · 제목 · 차트 타이틀 · [Export] · 합계 표 · 단위 글 · 조회 영역)를 asis에서 따와 그린 01-01 tobe에서 복제(기획 프레임 통째 복제 아님). TI-STA-02/Case Case 2 Legend 조각은 Common UX로 그린 01/Case Case 4 조각을 복제. 02-01 Case 1 확대 Tooltip은 Common UX Tooltip/Table(COMM-5-v Type 4, 점 색은 컴포넌트 기본)
- 규칙에 없어 판단한 곳 (예시): 02-01 Case 1 조각은 Tooltip · 타이틀 밖도 조각 안 값끼리 맞게 X축 01-01 ~ 01-07 · 합계 표 · 조회 영역 Daily · 날짜를 바꿈(막대는 asis대로 7개). 01-01 · 03-01 · 04-01 케이스 조각 안 차트 · 합계 · 축 날짜는 asis 값 그대로(화면 MD Case 줄이 Tooltip 값만 정함). 02-02 · 01-02 추이 표는 가로 스크롤로 잘린 모양(스크롤바는 asis · Common UX에 그림이 없어 그리지 않음)
- 표 첫 열: 04-02 추이 표 「Allplex HPV28」이 잘려 결정표 3-5대로 첫 열 131 · 날짜 열 73 (표 전체 폭 그대로). Table/Cell Align=Center 변형은 안쪽 글이 Text 속성에 묶여 있지 않아 글을 직접 바꿈(컴포넌트 문제)
- 업데이트 메모: 01-01 · 02-01 · 03-01 · 04-01만 asis에 있어 옮김(02-01 ver는 remote라 같은 파일 ver 세트 `2535:65332`로 swap). 케이스 조각 안 옛 라이브러리(remote) 인스턴스는 같은 파일에 원본이 없어 asis 그대로 둠
- 화면 MD 모두 씀 (2026-12-11, 이어 받은 세션): 8화면. TI-STA-01-01을 먼저 쓴 세션 뒤로 공통 UX 참고 번호(COMM-5-c · 5-f · 5-g · 5-h · 5-q · 5-s)를 더하고, 합계 · 3-3 예시를 0 · '-' 예시(C8)에 맞춰 고침
- 규칙에 없어 판단한 곳 (컴포넌트): Key Metrics · Legend 구분(Product / Sample Type)은 서로 다른 콘텐츠로 바꾸므로 Tab/Underline(COMM-5-s Type 1), Daily / Monthly · Chart / Table은 같은 데이터의 보기 방식이라 Tab/Filled Container(Type 4), Legend 항목은 고르는 즉시 차트를 걸러 보여 주므로 Chip/Filter S(COMM-5-f, 칩 색은 차트 범례(4)가 따로 보여 주어 데이터가 아님), Select All은 Square Checkbox(COMM-5-q), 날짜는 Dropdown Type=Period(COMM-5-h Type 3), [Export]는 Square Outlined S(COMM-5-c), 합계 표 · 추이 표는 Table/Header Cell · Table/Cell(COMM-5-g)
- 규칙에 없어 판단한 곳 (예시): Q3 「화면 예시 글자도 두 경우를 구분」대로 Test Count 데이터의 01-14를 데이터 없음('-'), STI-12 01-10을 0으로 둠(TI-STA-01-01 차트 · 합계도 같은 데이터). Test Ratio · TAT · Cost 케이스 Tooltip 날짜는 일별 예시(C2)에 맞춰 01-04 · 01-05로
- 규칙에 없어 판단한 곳 (디스크립션): Legend 정렬 줄은 반영 대기가 있는 TI-STA-01-01만 바꾸고, 다른 Chart는 원문(정렬 아래 공통 UX 참고 : COMM-4-a)대로 둠. 차트 타이틀(Test TAT(Turnaround Time) · Test Cost (Average))은 화면 이름(Q24)과 달리 화면 글자라 그대로 둠
- (이전) 화면 MD 쓰는 중 (2026-12-11): TI-STA-01-01만 씀. 나머지 7화면은 같은 결로 씀 — 제목은 Key Metrics 이름(Q24), 기본 조회 기간 예시는 Daily 01-01 ~ 01-14 (C2, 앞 7일 기존 원본 값 · 뒤 7일 되풀이), 바뀐 글은 빨간 span (용어 목록 바꿈 · 반영 대기 · C1 ~ C4 · POL-STA-001 규칙 5 View Default), 제거 문구는 빨간 취소선
- TI-STA-01-01에서 판단한 곳: #6-3에 「Default : Chart 선택」을 더함 (POL-STA-001 규칙 5, 기존 디스크립션에 없던 설명 — 변경 확인 줄을 만들 것), #6 Default 문장은 Q16 문장으로 (뒤 단계용 확인 항목 5와 같음), Case 1 노출 조건 「일별 막대 또는 월별 막대」 → 「일별 또는 월별 시점」 (뒤 단계용 확인 항목 6), #3-3 제목 Q14
- 기존 원본 예시 숫자가 맞지 않음: Test Count 추이 표 Total 행 01-05 ~ 01-07 (60,950 · 48,400 · 53,600)이 열 합(60,550 · 49,350 · 49,800)과 다르고 합계 표 Total 368,950도 행 합(365,700)과 다름 → 열 합으로 다시 셈 (14일 합계 731,400). Test Ratio 합계 표 RP2 4,060은 추이 표 행 합 4,010과 다르고 2026-03 열 Total 6,600은 열 합 6,550과 다름 → 행 · 열 합으로 다시 셈 (14일 Total 100%(93,400)). 반영 대기 TI-STA-02-01-R02 「변경 후」 100%(46,750)는 7일 항목 합이라, 14일 예시(C2)에서는 같은 규칙(항목 건수 합)으로 93,400이 됨 — 변경 확인 줄로 4단계에서 확인받음
- 아직 쓰지 않은 것: 변경 확인 표에 3단계 줄(반영 대기 반영분 · 기존 화면 설명 더함 · Table 화면 조회 영역 · [Export] 번호 더함 등)을 화면 MD를 모두 쓴 뒤 한 번에 더함. Table 네 화면(01-02 · 02-02 · 03-02 · 04-02)은 Key Metrics · Date Range · Legend · View · [Export]에 끝 번호 다음 번호를 붙여 「TI-STA-0x-01 (n)과 같음」으로 씀 (01-02는 Q15, 나머지는 빠짐없이 규칙 — 변경 확인 `맞음 (기존 화면)`)

## 질문 대기

| 번호 (Q) | 질문 | 관련된 곳 (CID · 디스크립션 번호) | 논의 대상 | T · L 같음 | 풀린 날 · 어떻게 |
| --- | --- | --- | --- | --- | --- |
| Q1 | 조회 기간에 데이터가 하나도 없을 때 Chart의 차트 · 합계 영역에 보일 것 (정책 · Common UX에 없음, Table은 POL-STA-003 규칙 6 「0 / '-'」) 먼저 그림: 기존 | TI-STA-01-01 #2 · #3, TI-STA-02-01 #2 · #3, TI-STA-03-01 #2 · #3, TI-STA-04-01 #2 · #3 | | T 단독 | 2026-12-14 · 요청자 답: 따로 그리지 않음 (지금 그린 대로, 화면 바뀜 없음) |
| Q2 | Test Ratio - Table 추이 표 단위 표기 (셀 값은 비율%(건수)인데 단위는 (Unit : count), 정해 둔 것 없음) 먼저 그림: 기존 | TI-STA-02-02 #2 | | T 단독 | 2026-12-14 · 요청자 답: (Unit : %, count) → C40 |
| Q3 | Test Cost Legend의 단가 없는 검사 항목 모양 (Chip/Filter에 Disabled Variant가 없어 Unselected로 그림, 결정표 3-1) 먼저 그림: 가장 가까운 Variant | TI-STA-04-01 #6-2 · TI-STA-04-02 #5-2 | | T 단독 | 2026-12-14 · 요청자 답: Disabled 모양 새로 만듦 → Common UX Chip/Filter State=Disabled 더함(Q31 · Q32), 두 화면 칩 5개씩 Disabled → C41 |

## 변경 확인

| 번호 (C) | 기존 화면 | 바꿔 그린 것 | 화면 표기 글자 (기존 → 새) | 관련된 곳 (CID · 디스크립션 번호) | 근거 | T · L 같음 | 업데이트 메모 (O / -) | 확인한 날 · 답 (맞음 / 되돌림) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| C1 | Monthly → Daily: 종료월 말일까지, 90일을 넘으면 종료월 말일 기준으로 역산 | Monthly → Daily: 시작월 1일부터, 종료일은 종료월 말일과 어제 중 이른 날. 90일(종료일 포함)을 넘으면 종료일 기준으로 역산 (POL-STA-002 규칙 3 · 4) |  | TI-STA-01-01 · 02-01 · 03-01 · 04-01 #6-1 | POL-STA-002 규칙 3 · 4 | T 단독 | O | 맞음 (2026-12-14) |
| C2 | 기본 화면 조회 기간 예시 Daily 2026-01-01 ~ 01-07 (7일), Monthly 2026-01 ~ 2026-07 | 기본 화면은 Daily, 전일 기준 최근 14일 예시로 (POL-STA-002 규칙 1) | `2026-01-07 → 2026-01-14` · `2026-01 → 2026-01-01` · `2026-07 → 2026-01-14` · `01-01 ~ 01-07 → 01-01 ~ 01-14` · `2026-01 ~ 2026-07 → 01-01 ~ 01-14` · 케이스 `2026-04 → 01-04` | TI-STA-01-01 · 01-02 · 02-01 · 02-02 · 03-01 · 03-02 · 04-01 · 04-02 Date Range · X축 · 표 머리 | POL-STA-002 규칙 1 | T 단독 | O | 맞음 (2026-12-14) |
| C3 | 항목 순서 「마스터 코드 순서에 따라」 | 「Common UX 정렬 규칙을 따르고, 규칙이 없는 항목은 오름차순」 (1단계 답 Q2와 같은 문장) |  | TI-STA-01-02 #2-2 · 02-01 #2 · 02-02 #2-2 · 04-01 #2 · 04-02 #2-2 | POL-STA-003 규칙 10 | T 단독 | O | 맞음 (2026-12-14) |
| C4 | Legend Product 항목 RP1 ~ STI-12 10개 고정 | 「Product 항목은 Assay Pack으로 등록된 검사 항목이 모두 나옴(30개일 수도 있음)」, 예시도 등록된 검사 항목으로 (1단계 답 Q1과 같은 문장) |  | TI-STA-01-02 · 02-01 · 02-02 · 04-01 · 04-02 Legend (#6-2) | POL-STA-003 규칙 9 | T 단독 | O | 맞음 (2026-12-14) |
| C5 | 검사 건수 집계 기준 없음 | #0에 「검사 건수는 오더 기준으로 세며 Completed, Failed와 관계없이 모두 셈」 더함 (반영 대기 R06 · R05 · R07 · R04 · R07 · R05) |  | TI-STA-01-01 · 01-02 · 02-01 · 02-02 · 03-01 · 03-02 #0 | POL-STA-004 정의 | T 단독 | O | 맞음 (기계 검사, 2026-12-14) |
| C6 | Test Count Chart 정렬 「마스터 코드 순서」 · 6-2 「COMM-4-a」 | Common UX 정렬 규칙, 없으면 오름차순 (반영 대기 TI-STA-01-01-R03) |  | TI-STA-01-01 #2 · #6-2 | POL-STA-003 규칙 10 | T 단독 | O | 맞음 (기계 검사, 2026-12-14) |
| C7 | Test Count Chart Product 칩 10개 고정 | Assay Pack으로 등록된 검사 항목이 모두 노출 (반영 대기 TI-STA-01-01-R02) |  | TI-STA-01-01 #6-2 | POL-STA-003 규칙 9 | T 단독 | O | 맞음 (기계 검사, 2026-12-14) |
| C8 | Test Count Table 0과 데이터 없음 구분 없음 | 실제 값이 0이면 0, 데이터가 없으면 '-'. 예시 01-14 모두 '-' · STI-12 01-10 0 (반영 대기 TI-STA-01-02-R01) |  | TI-STA-01-02 #2-2 · TI-STA-01-01 #2 · #3-3 예시 | POL-STA-003 규칙 6 | T 단독 | O | 맞음 (기계 검사, 2026-12-14) |
| C9 | 비율 표기 소수점 첫째 자리 · 0.0%(0) | 반올림 정수(%), 0.5% 미만은 "<1%", 실제 0건만 0%(0) (반영 대기 TI-STA-02-01-R06 · 02-02-R01) |  | TI-STA-02-01 #2 · Case 1 · TI-STA-02-02 #2-2 · 예시 | POL-STA-004 규칙 2 | T 단독 | O | 맞음 (기계 검사, 2026-12-14) |
| C10 | Test TAT 「평균 소요 시간」 · 예시 5.8 hour | Test TAT는 합계 지표, 「평균」 지움, 예시 89.4 hour (반영 대기 TI-STA-03-01-R01 · 03-02-R01) |  | TI-STA-03-01 #0 · #2 · TI-STA-03-02 #0 · #1 | POL-STA-004 정의 | T 단독 | O | 맞음 (기계 검사, 2026-12-14) |
| C11 | TAT 시작 · 끝 정의 없음 | Sample Start Date/Time부터 End Date/Time까지의 합계 (반영 대기 TI-STA-03-01-R04 · 03-02-R06) |  | TI-STA-03-01 · 03-02 #0 | POL-STA-004 정의, POL-SMP-002 | T 단독 | O | 맞음 (기계 검사, 2026-12-14) |
| C12 | 단가 빠진 검사 항목: 차트에서 제외 · 칩 비활성이 함께 있음, Table엔 없음 | Chart · Table에서 빼고 Legend 항목 비활성, 예시 칩 5개 비활성 (반영 대기 TI-STA-04-01-R05 · 04-02-R02) |  | TI-STA-04-01 #0 · #6-2 · TI-STA-04-02 #0 · #5-2 | POL-STA-004 규칙 5 | T 단독 | O | 맞음 (기계 검사, 2026-12-14) |
| C13 | (Unit : USD) · 통화 기호 $ 필수 · $0.00 고정 | 단위 · 기호는 Cost Setting 통화(KRW, USD, EUR, GBP), KRW 소수점 없음 · 그 밖 둘째 자리 (반영 대기 TI-STA-04-01-R01 · 04-02-R01) |  | TI-STA-04-01 #2 · #3-2 · Case 1 · TI-STA-04-02 #2 · #2-2 | POL-TST-003 규칙 1, POL-STA-004 정의 | T 단독 | O | 맞음 (기계 검사, 2026-12-14) |
| C14 | Policy Setting > Cost Setting 메뉴 | Policy Setting의 Cost Setting Popup (반영 대기 TI-STA-04-01-R07) |  | TI-STA-04-01 #0 | POL-TST-003 정의 | T 단독 | - | 맞음 (기계 검사, 2026-12-14) |
| C15 | Table 화면 [Export] 파일 형식 없음 | 포맷 .csv (반영 대기 R05 묶음) |  | TI-STA-01-02 · 02-02 · 03-02 · 04-02 #4 | POL-COM-006 규칙 1 | T 단독 | O | 맞음 (기계 검사, 2026-12-14) |
| C16 | [Export] OS 파일 탐색기에서 경로 · 파일 이름 지정 | 웹 브라우저 다운로드로 바로 내려받음 (반영 대기 R07 묶음) |  | 8화면 #5 · Table #4 | POL-COM-006 규칙 3, DS-0019 | T 단독 | O | 맞음 (기계 검사, 2026-12-14) |
| C17 | #3-3 제목 「데이터 뷰 영역(차트 or 테이블)」 | 「데이터 뷰 영역(차트)」 (반영 대기 TI-STA-01-01-R04) |  | TI-STA-01-01 #3-3 | 기존 화면 (Chart 화면) | T 단독 | - | 맞음 (기계 검사, 2026-12-14) |
| C18 | Test Count Table에 차트 타이틀 · 조회 영역 · [Export] 설명 없음 | #3 차트 타이틀 · #4 [Export] · #5 · #5-1 · #5-2 · #5-3 번호 더함, 「TI-STA-01-01 (n)과 같음」 (반영 대기 TI-STA-01-02-R02) |  | TI-STA-01-02 #3 ~ #5-3 | 기존 화면 | T 단독 | O | 맞음 (기계 검사, 2026-12-14) |
| C19 | Test Ratio · TAT · Cost Table에 차트 타이틀 · 조회 영역 · [Export] 번호 없음 | 끝 번호 다음 번호 더함 (#3 · #4 · #5 · #5-1 ~ #5-3), 「TI-STA-0x-01 (n)과 같음」 |  | TI-STA-02-02 · 03-02 · 04-02 #3 ~ #5-3 | 기존 화면 (모든 요소에 번호, description.md 4절) | T 단독 | - | 맞음 (기존 화면, 2026-12-11) |
| C20 | #6 「Default : Test Count 선택」이 Test Ratio · TAT · Cost에도 그대로 | 「Test Analytics 메뉴에 들어오면 Test Count가 선택됨. 이 화면은 ○○를 고른 상태」 (반영 대기 TI-STA-02-01-R01, 뒤 단계용 확인 항목 5) |  | TI-STA-02-01 · 03-01 · 04-01 #6 | POL-STA-001 규칙 4 | T 단독 | - | 맞음 (기계 검사, 2026-12-14) |
| C21 | Test Ratio 합계 Total 100%(368,950) | 항목 건수 합 100%(93,400) — 반영 대기 「변경 후」 46,750은 7일 합, 14일 예시(C2) · 열 합 6,550 · RP2 4,010으로 다시 셈 | `100%(368,950) → 100%(93,400)` | TI-STA-02-01 #2 · TI-STA-02-02 #1 | TI-STA-02-01-R02 (1단계 답 Q17) | T 단독 | O | 맞음 (2026-12-14) |
| C22 | #6-2 참고 Case 4 (TI-STA-01/Case) | 케이스 참고 TI-STA-02/Case > Case 2 더함 (반영 대기 TI-STA-02-01-R03) |  | TI-STA-02-01 #6-2 | 기존 화면 (TI-STA-02/Case) | T 단독 | - | 맞음 (기계 검사, 2026-12-14) |
| C23 | #6-2 「Chart 선택 시 누적 막대 그래프」 | 「Test TAT는 꺾은선, Test Count는 세로 막대 그래프」 (반영 대기 TI-STA-03-01-R02) |  | TI-STA-03-01 #6-2 | 기존 화면 (#3-4) | T 단독 | - | 맞음 (기계 검사, 2026-12-14) |
| C24 | 합계 표 머리 Total Test Counts | Total Test Count (반영 대기 TI-STA-03-01-R03, 뒤 단계용 확인 항목 4) | `Total Test Counts → Total Test Count` | TI-STA-03-01 #2 · Case 1 · TI-STA-03-02 #1 | 기존 디스크립션 (Total Test Count) | T 단독 | O | 맞음 (기계 검사, 2026-12-14) |
| C25 | Test TAT 행 예시 8 · 7 · 8.5 · 4 · 7 · 5.2 · 5 | 소수점 첫째 자리 8.0 · 7.0 · 8.5 · 4.0 · 7.0 · 5.2 · 5.0 (반영 대기 TI-STA-03-02-R02) |  | TI-STA-03-02 #2-2 | 기존 디스크립션 #2-2 | T 단독 | O | 맞음 (기계 검사, 2026-12-14) |
| C26 | #3-3 「검사 건수 기반의 다중 꺾은선」 | 「평균 비용 기반의 다중 꺾은선」 (반영 대기 TI-STA-04-01-R02) |  | TI-STA-04-01 #3-3 | 기존 화면 | T 단독 | - | 맞음 (기계 검사, 2026-12-14) |
| C27 | #6-2 「Default : Product 탭 활성화」 (탭 없음) | 「Default : 전체 항목 Select」 (반영 대기 TI-STA-04-01-R03) |  | TI-STA-04-01 #6-2 | 기존 화면, DS-0063 | T 단독 | - | 맞음 (기계 검사, 2026-12-14) |
| C28 | 화면 이름 Test Analytics _ Test Count 등 · IA 이름 · 타이틀이 다름 | 패널 화면 이름 · IA Lv.3을 Key Metrics 이름으로 (Test Count / Test Ratio / Test TAT / Test Cost - Chart / Table) (반영 대기 R01 묶음) |  | 8화면 패널 화면 정보 | 1단계 답 Q24 | T 단독 | - | 맞음 (기계 검사, 2026-12-14) |
| C29 | #1 「Cost 정보 최종 업데이트 일자」 노출 (화면에 없음) | 디스크립션에서 지움 (빨간 취소선) (반영 대기 TI-STA-04-01-R04) |  | TI-STA-04-01 #1 | 1단계 답 Q25 | T 단독 | O | 맞음 (기계 검사, 2026-12-14) |
| C30 | Test Cost Table Total 행 설명 없음 | 「평균 비용 표에는 Total 행을 두지 않음」 (반영 대기 TI-STA-04-02-R03) |  | TI-STA-04-02 #2 | 1단계 답 Q26 | T 단독 | - | 맞음 (기계 검사, 2026-12-14) |
| C31 | #3-3 Tooltip 참고 TI-STA-01/Case > Case 1 | 케이스 참고 TI-STA-04/Case > Case 1 (뒤 단계용 확인 항목 3) |  | TI-STA-04-01 #3-3 | 기존 화면 (TI-STA-04/Case) | T 단독 | - | 맞음 (2026-12-14) |
| C32 | Tooltip 노출 조건 「일별 막대 또는 월별 막대」 (꺾은선 차트라 막대 없음) | 「일별 또는 월별 시점」 (뒤 단계용 확인 항목 6) |  | TI-STA-01-01 Case 1 (1) · TI-STA-04-01 Case 1 (1) | 기존 화면 (꺾은선 차트) | T 단독 | - | 맞음 (2026-12-14) |
| C33 | View 기본 선택 설명 없음 | 「Default : Chart 선택」 더함 |  | TI-STA-01-01 #6-3 · 02-01 #6-3 · 03-01 #6-2 · 04-01 #6-3 | POL-STA-001 규칙 5 | T 단독 | - | 맞음 (2026-12-14) |
| C34 | Test Ratio · TAT · Cost Table 셀 데이터가 없을 때 설명 없음 | 「데이터가 없을 경우 '-'로 표기」 더함 |  | TI-STA-02-02 · 03-02 · 04-02 #2-2 | POL-STA-003 규칙 6 | T 단독 | O | 맞음 (2026-12-14) |
| C35 | Chart Tooltip에 Common UX 참고 없음 | 공통 UX 참고 COMM-5-v 더함 (Tooltip 사라짐은 Common UX) |  | TI-STA-01-01 · 02-01 · 04-01 #3-3 · TI-STA-03-01 #3-4 | COMM-5-v Type 4 | T 단독 | - | 맞음 (Common UX, 2026-12-11) |
| C36 | 디스크립션 말 표출 · 툴팁 · 팝업 · 디폴트 · 공통 UX · 소모품 · 시약 · 범례 · 개별 칩 · 탭, 「정보제공」 | 노출 · Tooltip · Popup · Default · Common UX · Consumable · Reagent · Legend · 개별 항목 · Tab, 「정보 제공」 (작업 기록 용어 목록) |  | 8화면 디스크립션 · 케이스 | `glossary/terms.csv` | T 단독 | - | 맞음 (오타, 2026-12-11) |
| C37 | 예시 숫자가 화면 안의 다른 값과 맞지 않음 (Count 추이 표 Total 01-05 ~ 01-07 · 합계, Ratio · TAT 케이스 Tooltip, Cost 합계 평균) | 열 합 · 행 합 · 같은 날 값 · 14일 평균으로 다시 셈 (Count 678,000 · Ratio Tooltip 01-04 100%(5,850) · TAT Tooltip 7.0 hour · 4,200 · Cost $5.83 등) |  | TI-STA-01-01 #2 · 01-02 #1 · #2-3 · 02-01 Case 1 (1-1) · 03-01 Case 1 (1-2) · 04-01 #2 · 04-02 #1 | flow/3-design.md 4-3의 6 (화면 안의 다른 값과 맞게) | T 단독 | O | 맞음 (2026-12-14) |
| C38 | Test TAT 케이스 조각 오른쪽 조회 영역에 Legend 있음 | Legend 지움 (Test TAT는 Legend 없음) | `Legend → 없음` · `Select All → 없음` | TI-STA-03-01 Case 1 | DS-0063 (1단계 답 Q28) | T 단독 | O | 맞음 (요청자 답 Q28, 2026-12-11) |
| C39 | Test Ratio 케이스 조각 차트 타이틀 Test Ratio (%) | 본 화면과 같게 Test Ratio | `Test Ratio (%) → Test Ratio` | TI-STA-02-01 Case 1 | 기존 화면 (TI-STA-02-01 (1)) | T 단독 | O | 맞음 (2026-12-14) |
| C40 | Test Ratio Table 추이 표 단위 (Unit : count) | 단위 (Unit : %, count), 디스크립션 #2 「검사 비율 · 건 수 단위 정보」 | `Unit : count → Unit : %, count` | TI-STA-02-02 #2 | Q2의 답 | T 단독 | O | 맞음 (2026-12-14) |
| C41 | Test Cost Legend 단가 없는 칩 5개 (RP1 · RP2 · GI-V · GI-P · STI-12) State=Unselected | State=Disabled (Chip/Filter 새 변형) | `Unselected → Disabled` | TI-STA-04-01 #6-2 · TI-STA-04-02 #5-2 | Q3의 답 | T 단독 | O | 맞음 (2026-12-14) |
| C42 | 케이스 프레임 화면 조각 (asis 화면 축소본: TI-STA-01/Case Case 1 · 2 · 3, TI-STA-02/Case Case 1, TI-STA-03/Case Case 1, TI-STA-04/Case Case 1) | 새로 그린 기획 프레임 화면(TI-STA-01-01 · 01-02 · 02-01 · 03-01 · 04-01) 축소본으로 바꿈. 새 화면에 없는 요소(차트 Tooltip · 호버 선 · 로딩 표시 · 안내 문구)는 기존 조각 것을 그대로 옮김 | | TI-STA-01-01 · 02-01 · 03-01 · 04-01 케이스 | 요청자 지시 (2026-12-14) | T 단독 | - | 맞음 (2026-12-14) |

- 케이스 프레임 화면 조각 다시 그림 (C42, 2026-12-14): 기획 프레임 화면(LNB · 패널 · 번호 표시 · 점선 상자 빼고)을 복제해 옛 조각 크기로 줄임(Case 1 · 2 0.572배, 01 Case 3 0.458배). 옛 조각의 Tooltip · 호버 선 · 커서 · 로딩 표시 · 안내 문구는 그대로 옮겨 같은 날짜(01-04, 03은 01-05) 자리에 맞춤. 01 Case 3은 기존 원본대로 합계 표 · 차트 선 · 아래 Legend를 숨기고 칩 · Select All을 Unselected로, 3-2 표는 본문 줄을 숨기고 Total 줄을 '-'로 둠. 옮겨 온 요소만 asis 인스턴스로 남음

## 검토 질의

## 언어셋

대조 2026-12-14 (언어셋 DB 읽기만, 고치는 일은 5단계). 공통 글자 규칙으로 8화면 표를 훑음: 어긋난 글자 없음(`Unit : …`의 소문자는 단위라 규칙 밖).

| 변경 상태 | CID · 출처 | Language ID | English (변경은 변경 전 → 변경 후) | 번역 대상 (O / - 이유) | 언어셋 DB 대조 |
| --- | --- | --- | --- | --- | --- |
| 변경 | TI-STA-03-01 화면 2 · 케이스 Case 1-1 · TI-STA-03-02 화면 1 | LID-STA-027 | Total Test Counts → Total Test Count | O | 없음 |
| 변경 | TI-STA-02-01 케이스 Case 1-1 | LID-STA-052 | Test Ratio (%) → Test Ratio | O | 있음 (LID-STA-003) |
| 변경 | TI-STA-02-02 화면 2 | LID-STA-008 | Unit : count → Unit : %, count | O | 없음 |
| 제거 | TI-STA-03-01 케이스 Case 1-1 (DB 비고: 필터 레이블) | LID-STA-019 | Legend | - (제거) | 있음 |
| 제거 | TI-STA-03-01 케이스 Case 1-1 (DB 비고: 전체 선택 칩) | LID-STA-020 | Select All | - (제거) | 있음 |
| DB 맞춤 (추가) | 8화면 화면 6 (Table 화면 5) | | Key Metrics | O | 없음 |
| DB 맞춤 (추가) | 8화면 화면 6 (Table 화면 5) | | Filter Options | O | 없음 |
| DB 맞춤 (CID 추가) | TI-STA-01-01 · 01-02 · 02-01 · 04-01 | LID-STN-218 | 1개 (View) | DB 그대로 | 있음 |
| DB 맞춤 (CID 추가) | TI-STA-02-02 · 04-02 | LID-STN-218 · LID-STA-021 | 2개 (View · Please select one or more legends.) | DB 그대로 | 있음 |
| DB 맞춤 (CID 추가) | TI-STA-03-01 · 03-02 | LID-STA-016 · LID-STN-218 | 2개 (Date Range · View) | DB 그대로 | 있음 |
| DB 맞춤 (제거) | TI-STA-02-01 · 03-01 · 04-01 (DB 비고: 달력 요일 / X축 요일) | LID-STA-010 | Tue | - (제거) | 있음 |
| DB 맞춤 (제거) | TI-STA-04-01 (DB 비고: Legend 탭 / 필터 레이블) | LID-RUN-023 | Product | - (제거) | 있음 |
| DB 맞춤 (제거) | TI-STA-04-01 · 04-02 (DB 비고: Legend 탭) | LID-STN-023 | Sample Type | - (제거) | 있음 |

- TI-STA-01-01 달력 글자 9개(LID-STA-009 ~ 015 · 022 · LID-EVT-025)는 화면 표에 더함(Q33), 「Please select one or more legends.」(LID-STA-021)는 Legend가 있는 Table 화면 01-02 · 02-02 · 04-02 표에 더함(Q34). 01-01 · 01-02는 DB CID에 이미 있어 바뀌지 않음.
- Test Ratio (%)(LID-STA-052)는 TI-STA-02-01 케이스에서만 썼음. 다른 화면 표에 남아 있지 않아 `신규`가 아니라 `변경`.

**새로 넣을 줄**

| English | Type | German | Portuguese | Spanish | Italian | French | 검증 상태 | 가장 긴 언어 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Total Test Count | txt | Gesamtanzahl Tests | Contagem Total de Testes | Recuento Total de Pruebas | Conteggio Totale Test | Nombre total de tests | AI 번역 | ES |
| Unit : %, count | txt | Einheit: %, Anzahl | Unidade: %, contagem | Unidad: %, recuento | Unità: %, conteggio | Unité : %, nombre | AI 번역 | PT |
| Key Metrics | title | Kennzahlen | Métricas Principais | Métricas Clave | Metriche Chiave | Indicateurs clés | AI 번역 | PT |
| Filter Options | title | Filteroptionen | Opções de Filtro | Opciones de Filtro | Opzioni Filtro | Options de filtre | AI 번역 | ES |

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
| Q28 | 2026-12-11 | 2단계 · 절차 6 (질문 1) | POL-STA-003 정의 표 Test Analytics Legend 구분을 지표마다 나눔 | DS-0063 · TI-STA-03-01 · 03-02 · 04-01 · 04-02 #6-2 | | 이대로 결정 (정다예, 2026-12-11) |
| Q29 | 2026-12-11 | 2단계 · 절차 6 (질문 1) | POL-SMP-002 cids에 TI-STA-03-01 · 03-02를 더함 | DS-0064 | | 이대로 결정 (정다예, 2026-12-11) |
| Q30 | 2026-12-11 | 2단계 · 절차 6 (단계 전환) | 3단계로 넘어갈지 | 요건 1 | | 넘어감 (정다예, 2026-12-11) |
| Q31 | 2026-12-14 | 4단계 · 절차 1 (예외, Q3 답 「Disabled 모양 새로 만듦」) | Common UX `comm-index.md` COMM-5-f Type 1에 넣을 문장 (조건 「고를 수 없는 칩은 Disabled로 보여 주며 선택되지 않음」, 컴포넌트 속성 State(Unselected / Selected / Disabled)) | COMM-5-f Type 1, Chip/Filter `1167:11098` | 칩은 Unselected 모양 그대로 둠 | 2026-12-14 · 요청자 답: MD에만 넣음 → comm-index.md COMM-5-f Type 1 컴포넌트 줄에 State(Unselected / Selected / Disabled), 「속성 쓰는 법」(MD에만) 더함. Figma 프레임 글은 MD에만 두는 줄이라 고치지 않음(검토) |
| Q32 | 2026-12-14 | 4단계 · 절차 1 (예외) | Chip/Filter Disabled 색 (바탕 흰색 · 테두리 #E1E6EC · 글 #B9C1C9 = Square Outlined Disabled / 바탕 #F8F9FC = Dropdown Disabled) | Chip/Filter `1167:11098` | Unselected 모양 그대로 둠 | 2026-12-14 · 요청자 답: 바탕 #F8F9FC · 테두리 #E1E6EC · 글 · 아이콘 #B9C1C9 (Dropdown Disabled와 같음) → Chip/Filter에 Size=L · S, State=Disabled 변형 더함 (6416:13649 · 6416:13660) |
| Q33 | 2026-12-14 | 4단계 · 절차 4 | TI-STA-01-01 Date Range 달력 글자 9개(Mon ~ Sun · * Current Month : Total up to yesterday · Done, LID-STA-009 ~ 015 · 022 · LID-EVT-025)가 언어셋 DB CID에는 있고 화면 표에는 없음: 화면 표에 더할지, DB에서 이 CID를 뺄지 | TI-STA-01-01 화면 6-1 | | 화면 표에 더함 (정다예, 2026-12-14) |
| Q34 | 2026-12-14 | 4단계 · 절차 4 | 「Please select one or more legends.」(LID-STA-021)가 TI-STA-01-02 언어셋 DB CID에는 있고 화면 표에는 없음(TI-STA-01/Case Case 3-2 Table 모드에서 나옴): Legend가 있는 Table 화면(01-02 · 02-02 · 04-02) 표에 더할지, DB에서 01-02를 뺄지 | TI-STA-01-02 · 02-02 · 04-02 화면 5-2 | | 01-02 · 02-02 · 04-02 화면 표에 더함 (정다예, 2026-12-14) |

## 이 작업의 논의 대상

| 논의 대상 | 상태 (논의 중 / 결정) | 내용 한 줄 | 5단계 반영 |
| --- | --- | --- | --- |
| DS-0063 | 종료 | POL-STA-003 Test Analytics Legend 구분을 지표마다 나눔 (Test Cost는 Product만, Test TAT는 Legend 없음) | POL-STA-003 정의 표 고침 (2026-12-14) |
| DS-0064 | 종료 | POL-SMP-002 cids에 Test TAT 화면(TI-STA-03-01 · 03-02)을 더함 | POL-SMP-002 cids 더함 (2026-12-14) |

## 이 작업이 남긴 것

- 다른 화면의 반영 대기 항목: 없음 (영향 화면 없음)
- 고친 카탈로그 줄: 없음
