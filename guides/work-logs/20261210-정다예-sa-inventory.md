---
status: 진행 중            # 진행 중 | 끝남 | 멈춤
requester: 정다예
menu: Statistical Analysis · Inventory (STA-07)
cids: [TI-STA-07-01, TI-STA-07-02]
policies: []
cid_system:
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5777-62548 (작업방 UX-AI-TEST · SA_Inventory_tobe 페이지)
test: false
basis_start: 2026-12-10 11:05 · history fe5117871
basis:
basis_versions:
  rules:
  policy:
  glossary:
  screens:
  common_ux:
started: 2026-12-10
---
# 작업 기록: Statistical Analysis > Inventory 메뉴를 tobe 페이지로 옮겨 다시 그리기

## 단계

| 단계 | 끝낸 날 | 마침 점검 | 남긴 것 |
| --- | --- | --- | --- |
| 1. 시작 · 요건 정의 | 2026-12-10 | 요청자 확인 (2026-12-10) | 겹치는 다른 작업: 없음 |
| 2. 근거 · 분석 | | | |
| 3. 화면 설계 | | | |
| 4. 수정 · 확인 | | | |
| 5. 완료 | | | |

이어서 작업할 곳: 2단계 · 근거 · 분석 시작

## 요청

- 요청 글: 「SA_Inventory_tobe 작업 시작하자」 (채팅, Statistical Analysis ㄴ Inventory 메뉴 옮기기, 케이스 3)
- 출처: Workbench 요청 R021 (HVT8-R021, 정다예, 2026-12-10, 채팅 요청을 등록)
- 공유 파일: 이전 페이지 [SA_Inventory_asis](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-458530) (작업방 UX-AI-TEST)

## 요건 목록

### 요건 1. Inventory 메뉴(TI-STA-07-01 · TI-STA-07-02)를 SA_Inventory_asis에서 SA_Inventory_tobe로 옮겨 다시 그림
- 요청 상태: 최초
- 경로 분기 기준 (근거) · 읽는 강도: 8 옮겨 다시 그림 (케이스 3, 바꾸는 요건 없이 asis 화면을 tobe에 다시 그림) · 케이스 3 (다시 그리기)
- 지나가는 단계: 1 → 2 → 3 → 4 → 5
- UI 작업: 대상 아님 (케이스 3 기본값, 4단계 UX 확정 때 다시 정함)

| 대상 화면 | 케이스 | 작업 대상 | 근거 |
| --- | --- | --- | --- |
| Usage & Cost Trend - Chart (TI-STA-07-01) | 3 | O | IA Statistical Analysis > Inventory 아래 화면 (`ia/ia-screens.csv`) |
| Usage & Cost Trend - Table (TI-STA-07-02) | 3 | O | IA Statistical Analysis > Inventory 아래 화면 (`ia/ia-screens.csv`) |

- 짝 화면: 두 화면 모두 IA에 짝 CID 없음 (T-IOS 단독)
- 케이스 3 근거: 두 화면 모두 `screens/tobe/`에 화면 MD가 없었음 (2026-12-10 빈 틀로 만듦)

작업이 지나가는 단계: 1 → 2 → 3 → 4 → 5

### 찾았지만 대상 아님

다른 화면 없음 (옮겨 다시 그리는 요건이라 바뀌는 글자 · Common UX 요소 · 호출 관계가 없음. 두 화면이 서로 부르는 것뿐이고 둘 다 대상 화면)

### 영향 화면

1단계: 같은 글자 · Common UX 번호 · 호출 관계로 찾았으나 다른 메뉴에서 맞춰 고칠 화면이 없음

| 화면 (CID) | 작성자 | 영향 (화면 변경 / 디스크립션 변경 / 확인 필요) | 무엇 때문 (요건 번호 · 정책) | 찾은 곳 (1단계 글자 · Common UX 번호 · 호출 관계 / 2단계 정책) | 처리 (반영 대기 항목 ID) |
| --- | --- | --- | --- | --- | --- |

## 읽은 화면

| 화면 (CID) | 읽은 것 (화면 MD / 기획 프레임 / 케이스 프레임 / 호출 화면) | Figma 링크 |
| --- | --- | --- |
| Usage & Cost Trend - Chart (TI-STA-07-01) | 화면 MD (asis, 케이스 Case 1 · 2 포함, 참조 섹션 없음 — 「통계 지표 관련 정책」 섹션은 이름 · 링크만) | [3543:464163](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-464163) · Case [3543:463669](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-463669) |
| Usage & Cost Trend - Table (TI-STA-07-02) | 화면 MD (asis, 이 화면만의 케이스 없음) | [3543:464433](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-464433) |
| Inventory Usage History (TI-IVT-06-T) | 호출 화면 (#0 데이터 산출식 참고): tobe 화면 MD #0 산출식만 | [3903:7494](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3903-7494) |
| Test Forecasting (TI-STA-05) | 디스크립션이 가리키는 화면 (#0 「TI-STA-05_Skeleton」): tobe 화면 MD에 Skeleton 정의 없음 | |

- Module · Unit 이름: 두 화면에 Module · Unit 이름이 나오지 않음 (`glossary/modules.csv` · `module-units.csv` 대조 해당 없음)
- To-Be 화면 MD 2개(`screens/tobe/statistical-analysis/TI-STA-07-01.md` · `TI-STA-07-02.md`)를 `templates/screen.md` 빈 틀로 만듦 (2026-12-10)

## 뒤 단계용 확인 항목(claude)

| # | 무엇 (절차 4번 순서 3 "뒤 단계로 넘김"의 1 ~ 5) | 관련된 곳 (CID · 디스크립션 번호) | 넘기는 곳 (2단계 / 3단계) | 이어진 번호 (Q · C · 논의 대상 ID / 근거로 풀림) |
| --- | --- | --- | --- | --- |
| 1 | 1. 기능 정의가 안 된 요소: 차트 툴팁(Case 1)에 보이는 값(날짜 · Usage · Cost)이 패널 1-1 · 1-2에는 「총 검사 건수」 · 「항목별 누적 검사 건수」로 적혀 있어 툴팁 내용 정의가 없음 | TI-STA-07-01 #3-5 · Case 1 | 3단계 | |
| 2 | 1. 기능 정의가 안 된 요소: 조회 기간에 데이터가 하나도 없을 때 차트 · 합계 표에 무엇을 보여 주는지 없음 (Table은 #2-2 「데이터가 0인 경우에도 0」) | TI-STA-07-01 #3 · #3-1 · TI-STA-07-02 #1 · #2-2 | 3단계 | |
| 3 | 1. 기능 정의가 안 된 요소: Table 화면에 탭(Usage & Cost Trend) · Chart/Table 선택(Segmented Control) 설명이 없음 (반영 대기 TI-STA-07-02-R04는 Legend · Date Range · [Export]만) | TI-STA-07-02 (번호 없음) | 3단계 | |
| 4 | 5. 대상 화면에서 찾은 고칠 점: Case 1 케이스 화면 합계 `231 sets(23,100)` · `$2,279(231 box)`가 본 화면 합계 `231 sets(23,100 ea)` · `$2,279`와 다름 | TI-STA-07-01 Case 1 · #3-1 | 3단계 | |
| 5 | 5. 대상 화면에서 찾은 고칠 점: Chart 화면 #3-5 제목 「데이터 뷰 영역(차트 or 테이블)」인데 Chart 화면에는 차트만 있음, #2 Segmented Control Default 「첫번째 탭」 | TI-STA-07-01 #2 · #3-5 | 3단계 | |
| 6 | 4. 요청과 기존 화면이 맞지 않는 곳(기준데이터로 풀릴 수 있음): Legend 품목 · 분류(Case 2 Consumable: Wide Bore Tip · Sample Preparation / Reagent: Nucleic Acid Extraction · PCR)가 기준데이터의 Consumable · Reagent 품목과 같은지 | TI-STA-07-01 #5 · Case 2 · TI-STA-07-02 Legend | 2단계 | |

## 대상 화면의 반영 대기 항목

| 묶음 (근거) | 화면 (CID) | 항목 ID | 변경 전 | 변경 후 | 반영 / 이번엔 안 함 / 제외 (바꾸지 않음) |
| --- | --- | --- | --- | --- | --- |
| 1 IA 기준 자료 (`ia/change-requests.md` 1 · 3 확정, `ia/ia-screens.csv`) | Usage & Cost Trend - Chart (TI-STA-07-01) · Usage & Cost Trend - Table (TI-STA-07-02) | TI-STA-07-01-R01 · TI-STA-07-02-R01 | IA 화면 이름 "소모품 및 시약 사용량 - Chart / Table" (한국어), 화면 타이틀 "Usage & Cost Trend", Figma 화면 이름 "Statistical Analysis" | IA 중메뉴 이름을 Inventory로, 화면 이름은 Usage & Cost Trend - Chart / Table로 (Figma 기준) — 지금 `ia/ia-screens.csv`는 Inventory > Usage & Cost Trend > Chart / Table로 고쳐져 있음 → Q1 | 반영 (2026-12-10 요청자 답 Q1) |
| 1 IA 기준 자료 | Usage & Cost Trend - Chart (TI-STA-07-01) | TI-STA-07-01-R02 | Figma 경로 "Statistical Analysis > Inventory", IA는 Test Analytics 아래 | 메뉴 구조는 Statistical Analysis > Test Analytics / Instrument / Inventory / Event (Figma 기준) — 지금 `ia/ia-screens.csv`는 고쳐져 있음 → Q2 | 반영 (2026-12-10 요청자 답 Q2) |
| 1 IA 기준 자료 | Usage & Cost Trend - Chart (TI-STA-07-01) | TI-STA-07-01-R08 | #0 "Inventory > Usage history", 참고 "LI-IVT-06-T" (T-IOS 화면) | #0 「Inventory > Usage History」, 「참고 : TI-IVT-06-T」 → Q3 | 반영 (2026-12-10 요청자 답 Q3) |
| 2 정책 (POL-STA-006 규칙 4 · POL-TST-003 규칙 1) | Usage & Cost Trend - Chart (TI-STA-07-01) · Usage & Cost Trend - Table (TI-STA-07-02) | TI-STA-07-01-R03 · TI-STA-07-02-R03 | Chart "(Unit : USD)" 고정, Table "(Unit : count, USD)" · "$" 고정 | 비용 단위에 「통화는 Policy Setting > Cost Setting에서 고른 통화를 따름 (기본값 USD)」, 화면 예시는 기본값 USD 그대로 → Q4 | 반영 (2026-12-10 요청자 답 Q4) |
| 2 정책 (POL-STA-006 규칙 7) | Usage & Cost Trend - Chart (TI-STA-07-01) · Usage & Cost Trend - Table (TI-STA-07-02) | TI-STA-07-01-R04 · TI-STA-07-02-R02 | Chart #5 "검사 항목에 매핑된 … 해당 검사 항목은 비활성화" (TI-STA-04-01에서 복사된 것으로 보임), Table에는 이 조건 없음 | 두 화면 Legend에 「Cost Setting에 단가가 없는 Consumable · Reagent는 Legend에서 고를 수 없도록 비활성」, 화면 예시도 해당 품목 하나를 비활성으로 → Q5 | 반영 (2026-12-10 요청자 답 Q5) |
| 2 정책 (POL-STA-006 규칙 8) | Usage & Cost Trend - Chart (TI-STA-07-01) · Usage & Cost Trend - Table (TI-STA-07-02) | TI-STA-07-01-R06 · TI-STA-07-02-R05 | 사용량 단위 "(Unit : count)", 값은 "231 sets(23,100 ea)" | 디스크립션에 「사용량 단위는 count. 품목별 세부 단위(sets, ea)는 Tooltip · Table에서 보여 줌」, 화면 예시 글자도 그렇게 → Q6 | 반영 (2026-12-10 요청자 답 Q6) |
| 3 기준데이터 · 용어 (`glossary/test-items.csv` · `glossary/terms.csv`) | Usage & Cost Trend - Chart (TI-STA-07-01) | TI-STA-07-01-R07 | "Anyplex™II STI-12 Detection" | Anyplex™ II STI-12 Detection → Q7 | 반영 (2026-12-10 요청자 답 Q7) |
| 3 기준데이터 · 용어 | Usage & Cost Trend - Chart (TI-STA-07-01) | TI-STA-07-01-R11 | "소모품/시약", "첫번째 소모품" | Consumable / Reagent, 첫 번째 Consumable → Q8 | 반영 (2026-12-10 요청자 답 Q8) |
| 4 정책 · 논의 결정 (POL-COM-006, DS-0019) | Usage & Cost Trend - Chart (TI-STA-07-01) · Usage & Cost Trend - Table (TI-STA-07-02) | TI-STA-07-01-R12 · TI-STA-07-02-R06 | [Export] 파일 형식 | [Export] 설명에 「내보내는 파일 형식은 .csv」 (Chart #6에는 이미 「포맷 : .csv」 있음) → Q9 | 반영 (2026-12-10 요청자 답 Q9) |
| 4 정책 · 논의 결정 (POL-COM-006, DS-0019) | Usage & Cost Trend - Chart (TI-STA-07-01) · Usage & Cost Trend - Table (TI-STA-07-02) | TI-STA-07-01-R13 · TI-STA-07-02-R07 | [Export] 「클릭 시 OS 파일 탐색기가 호출되어 사용자가 저장 경로 및 파일명을 지정하여 다운로드」 | 「[Export]를 누르면 웹 브라우저 다운로드로 바로 내려받음 (저장 경로를 고르지 않음, 저장 위치는 브라우저 설정을 따름)」 → Q10 | 반영 (2026-12-10 요청자 답 Q10) |
| 5 점검 발견 (화면 글자 · 디스크립션) | Usage & Cost Trend - Chart (TI-STA-07-01) | TI-STA-07-01-R05 | #5 Default "Consumable 탭 활성화, 첫번째 소모품 선택"인데 화면 예시는 Reagent 드롭다운 "PCR"과 Reagent 제품명 목록 | 기본 화면 예시를 Consumable 탭 · 첫 품목(1000 μL Tip) 선택으로 → Q11 | 반영 (2026-12-10 요청자 답 Q11) |
| 5 점검 발견 | Usage & Cost Trend - Chart (TI-STA-07-01) | TI-STA-07-01-R09 | #2 "Chart 선택 시 꺾은선 그래프로 표출", #3-5는 세로 막대 + 꺾은선 | #2 「Chart 선택 시 Total Usage는 세로 막대, Total Cost는 꺾은선 차트로 표출」 → Q12 | 반영 (2026-12-10 요청자 답 Q12) |
| 5 점검 발견 | Usage & Cost Trend - Table (TI-STA-07-02) | TI-STA-07-02-R04 | Table 화면에 Legend, Date Range, Export 설명 없음 | Table 화면에 Date Range · Legend · [Export] 설명을 넣고 「TI-STA-07-01 #4 · #5 · #6과 같음」 → Q13 | 반영 (2026-12-10 요청자 답 Q13) |
| 6 Claude가 안을 만든 항목 (`대기 (확인 필요)`) | Usage & Cost Trend - Chart (TI-STA-07-01) · Usage & Cost Trend - Table (TI-STA-07-02) | TI-STA-07-01-R10 | #0 "참고 : TI-STA-05_Skeleton" (TI-STA-05는 Test Forecasting, Skeleton 정의 없음) | #0 「최초 진입 후 데이터를 불러오는 동안 Skeleton 노출 (공통 UX 참고 : COMM-5-k Type 2 Skeleton)」 → Q14 | 반영 (2026-12-10 요청자 답 Q14) |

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
| Q1 | 2026-12-10 | 1단계 · 절차 5 (6) | 화면 이름 IA 맞춤 (IA는 이미 고쳐짐) | TI-STA-07-01-R01 · TI-STA-07-02-R01 | | 안대로 넣음 (2026-12-10) |
| Q2 | 2026-12-10 | 1단계 · 절차 5 (6) | 메뉴 구조 IA 맞춤 (IA는 이미 고쳐짐) | TI-STA-07-01-R02 | | 안대로 넣음 (2026-12-10) |
| Q3 | 2026-12-10 | 1단계 · 절차 5 (6) | #0 Usage History 경로 · 참고 화면 CID | TI-STA-07-01-R08 | | 안대로 넣음 (2026-12-10) |
| Q4 | 2026-12-10 | 1단계 · 절차 5 (6) | 비용 통화는 Cost Setting 통화를 따름 | TI-STA-07-01-R03 · TI-STA-07-02-R03 | | 안대로 넣음 (2026-12-10) |
| Q5 | 2026-12-10 | 1단계 · 절차 5 (6) | 단가 없는 Consumable · Reagent는 Legend에서 비활성 | TI-STA-07-01-R04 · TI-STA-07-02-R02 | | 안대로 넣음 (2026-12-10) |
| Q6 | 2026-12-10 | 1단계 · 절차 5 (6) | 사용량 단위 count · 세부 단위는 Tooltip · Table에서 | TI-STA-07-01-R06 · TI-STA-07-02-R05 | | 안대로 넣음 (2026-12-10) |
| Q7 | 2026-12-10 | 1단계 · 절차 5 (6) | Anyplex™II → Anyplex™ II | TI-STA-07-01-R07 | | 안대로 넣음 (2026-12-10) |
| Q8 | 2026-12-10 | 1단계 · 절차 5 (6) | 디스크립션 「소모품/시약」 → Consumable / Reagent | TI-STA-07-01-R11 | | 안대로 넣음 (2026-12-10) |
| Q9 | 2026-12-10 | 1단계 · 절차 5 (6) | [Export] 파일 형식 .csv 적음 | TI-STA-07-01-R12 · TI-STA-07-02-R06 | | 안대로 넣음 (2026-12-10) |
| Q10 | 2026-12-10 | 1단계 · 절차 5 (6) | [Export] 저장 방식 → 브라우저 다운로드 | TI-STA-07-01-R13 · TI-STA-07-02-R07 | | 안대로 넣음 (2026-12-10) |
| Q11 | 2026-12-10 | 1단계 · 절차 5 (6) | 기본 화면 예시를 Consumable · 첫 품목 선택으로 | TI-STA-07-01-R05 | | 안대로 넣음 (2026-12-10) |
| Q12 | 2026-12-10 | 1단계 · 절차 5 (6) | #2 Chart 모양 설명을 막대 + 꺾은선으로 | TI-STA-07-01-R09 | | 안대로 넣음 (2026-12-10) |
| Q13 | 2026-12-10 | 1단계 · 절차 5 (6) | Table 화면에 Date Range · Legend · [Export] 설명 넣음 | TI-STA-07-02-R04 | | 안대로 넣음 (2026-12-10) |
| Q14 | 2026-12-10 | 1단계 · 절차 5 (6) | #0 Skeleton 참고를 Common UX Skeleton으로 | TI-STA-07-01-R10 | | 안대로 넣음 (2026-12-10) |
| Q15 | 2026-12-10 | 1단계 · 절차 5 (7) | 요건 목록과 흐름대로 진행 (2단계로 넘어감) | 요건 1 | | 이대로 진행 (2026-12-10) |

## 이 작업의 논의 대상

| 논의 대상 | 상태 (논의 중 / 결정) | 내용 한 줄 | 5단계 반영 |
| --- | --- | --- | --- |

## 이 작업이 남긴 것

- 다른 화면의 반영 대기 항목:
- 고친 카탈로그 줄:
