---
cid: TI-STA-07-02
pair_cid:
tl_relation: 단독   # 동일 | 권한 차이 | 기능 추가 | 단독
title: Usage & Cost Trend - Table
path: Statistical Analysis > Inventory
type: Tab          # Page | Popup | Tab
version: 2.1.03
date: 2026.08.21
author: 정다예
client_mode: []
user_type: [Service, Admin, User]
policies: [POL-STA-001, POL-STA-002, POL-STA-003, POL-STA-006, POL-TST-003, POL-INV-006, POL-COM-006]
basis: 2026-12-10 16:02 · history d314cb79c
basis_versions:
  rules: CURECA 작업규칙 @2026-12-10 10:19
  policy: CURECA 정책서 @2026-12-10 10:55
  glossary: 기준데이터 @2026-12-10 15:43
  screens: 화면 정의서 @2026-12-10 15:57
  common_ux: Common UX (common-ux/comm-index.md) @2026-12-09 14:23
source: tobe
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5810-1052
---
# TI-STA-07-02 Usage & Cost Trend - Table

- T/L 차이: T-IOS 단독 (IA에 L 짝 없음)
- 호출하는 화면: [TI-STA-07-01] Usage & Cost Trend - Chart (Chart 선택)
- 호출되는 곳: [TI-STA-07-01] (2) Table 선택
- 반영 대기 항목: `pending/open.md`에서 이 CID로 찾음
- 화면 변경 이력: `screen-history.md`의 이 CID 줄

## 디스크립션

**0  Inventory _ Usage & Cost Trend 화면**
- 정의
  - 사용자가 조회한 기간 내 <span style="color:red">Consumable/Reagent</span>별 사용량 및 비용 정보 제공
- 동작
  - 최초 진입 후, <span style="color:red">데이터를 불러오는 동안 Skeleton 노출</span>
- 데이터 산출식 (Inventory > Usage <span style="color:red">History</span>와 동일)
  - 장비가 사용 후 폐기하는 시점기준으로 이력 관리
  - <span style="color:red">Unit + </span>Barcode + Usage<span style="color:red"> + </span>Date/Time 기준 Row 생성
- User Type : Service, Admin, User
- 화면 참고 : <span style="color:red">TI-IVT-06-T</span>
- 공통 UX 참고 : COMM-5-k
- 정책 참고 : POL-STA-001, POL-STA-006, POL-INV-006

**1  사용량 및 비용 합계 정보(Table 형태)**
- 정의
  - 필터에서 선택한 항목의 사용량 및 비용 합계 <span style="color:red">노출</span> 영역
- 동작
  - 전체 테이블 너비 100% 고정
  - 선택 항목 변경 시 데이터 실시간 가변 연동
- <span style="color:red">노출</span> 항목
  - Total Usage
    - 선택한 필터 조건(기간, 항목)에 따른 사용량 합계
  - Total Cost
    - 선택한 필터 조건(기간, 항목)에 따른 비용 합계
- 공통 UX 참고 : COMM-5-g
- 정책 참고 : POL-STA-006

**2  사용량 및 비용 통계 영역**
- 정의
  - 사용자가 선택한 필터 조건에 따른 사용량 및 비용 통계 영역
- 동작
  - 우측 조회 영역 설정 시 즉시 화면에 실시간으로 반영
  - 조회 기간 열의 개수가 8개 이상일 경우(또는 화면 해상도 대비 테이블 총 너비가 부모 컨테이너를 초과할 경우), 가로 스크롤 생성
- <span style="color:red">노출</span> 항목
  - <span style="color:red">Consumable/Reagent</span> 사용량 및 비용 단위 정보 <span style="color:red">Unit : count, USD</span>
    - <span style="color:red">사용량 단위는 Unit : count, 품목별 세부 단위(sets, ea)는 Tooltip이나 Table에서 노출</span>
    - <span style="color:red">비용 통화는 Policy Setting > Cost Setting에서 고른 통화를 따름 (기본값 USD)</span>
- 공통 UX 참고 : COMM-5-g
- 정책 참고 : POL-STA-003, POL-STA-006, POL-TST-003

**2-1  날짜 영역**
- <span style="color:red">노출</span> 항목
  - 데이터 열 (타임라인 축)
    - 사용자가 설정한 조회 기간 일자별/월별 날짜 <span style="color:red">노출</span>

**2-2  조회 기간별 사용량 및 비용 정보 영역**
- 동작
  - 행(Row) 구성
    - Usage 및 Cost 2개 지표 행 고정 노출
- <span style="color:red">노출</span> 항목
  - Usage 행
    - 묶음단위(낱개 수량)
  - Cost 행
    - 비용
  - 데이터가 0인 경우에도 생략하지 않고 0으로 노출
  - <span style="color:red">데이터가 없으면 '-'로 노출</span>
- 정책 참고 : POL-STA-003, POL-STA-006

**3  <span style="color:red">통계 일자 설정 영역 : Date Range</span>**
- <span style="color:red">TI-STA-07-01 (4)와 같음</span>
- 화면 참고 : TI-STA-07-01

**4  <span style="color:red">통계 대상(Consumable 또는 Reagent) 선택 영역 : Legend</span>**
- <span style="color:red">TI-STA-07-01 (5)와 같음</span>
- <span style="color:red">Cost Setting에 단가가 없는 Consumable · Reagent는 Legend에서 고를 수 없도록 비활성</span>
- 화면 참고 : TI-STA-07-01

**5  <span style="color:red">[Export] 버튼</span>**
- <span style="color:red">TI-STA-07-01 (6)과 같음</span>
- <span style="color:red">클릭 시 웹 브라우저 다운로드로 바로 내려받음 (저장 경로를 고르지 않음, 저장 위치는 브라우저 설정을 따름)</span>
- <span style="color:red">포맷 (Format) : .csv</span>
- 화면 참고 : TI-STA-07-01

## 케이스

없음 (Legend 유형별 노출 데이터는 TI-STA-07-01/Case > Case 2)

## Alert · Confirm · Toast

없음

| 디스크립션 번호 | 종류 (Alert / Confirm / Toast) | 코드 | 언제 | 버튼 동작 |
| --- | --- | --- | --- | --- |

## 화면 예시 글자

| 디스크립션 번호 | 요소 | 예시 값 | 기준 |
| --- | --- | --- | --- |
| - | 화면 제목 | Inventory | 기존 원본 그대로 |
| - | Tab · Segmented Control | Usage & Cost Trend / Chart / Table (Table 선택) | 기존 원본 그대로 |
| - | 영역 타이틀 | Usage & Cost Trend | 기존 원본 그대로 |
| 1 | 합계 표 | Total Usage 231 sets (23,100 ea) / Total Cost $2,272 | 괄호 앞 띄움 (UI 기준 (2026-12-14 Tobe · UI 문구 대조), COMM-4-b(5/5)), Total Cost는 2-2 Cost 행 합계와 맞춤 (기존 $2,279) |
| 2 | 단위 | Unit : count, USD | 단위 괄호 뺌 (UI 기준 (2026-12-14 Tobe · UI 문구 대조)) |
| 2-1 | 머리 행 (날짜 열 7개) | (빈칸) / 01/01 ~ 01/07 | 날짜 모양 UI 기준 (2026-12-14 Tobe · UI 문구 대조) |
| 2-2 | 표 2행 | Usage 17 sets (1,700 ea) · 24 sets (2,400 ea) · 30 sets (3,000 ea) · 40 sets (4,000 ea) · 30 sets (3,000 ea) · 50 sets (5,000 ea) · 40 sets (4,000 ea) / Cost $166 · $235 · $312 · $388 · $291 · $478 · $402 | 기존 원본 2행 값, 괄호 앞 띄움 (UI 기준 (2026-12-14 Tobe · UI 문구 대조)) |
| 3 | Date Range | Daily (선택) / Monthly, 2026-01-01 ~ 2026-01-07 (기간 한 칸) | 기존 원본 값, 기간 한 칸 UI 기준 (2026-12-14 Tobe · UI 문구 대조) |
| 4 | Legend 목록 6개 | Reagent (선택) / Consumable, Sample Preparation Dropdown, LB Tub (Prep) (선택) · PBS Standard Tube · PBS Tub · Prelyser Standard Tube · Saline Standard Tube · Saline Tub | Reagent Tab 첫 분류 · 첫 품목 선택 (Q3의 답, C28), 목록은 TI-STA-07-01 Case 2 4-2 Sample Preparation 6개와 같음 (ASL Standard Tube 뺌 C26, 순서 C2) |
| 5 | 버튼 | Export | 기존 원본 그대로 |

## 화면 표기 글자

| 화면 표기 글자 (영어) | 출처 | Language ID |
| --- | --- | --- |
| Inventory | 화면 제목 | LID-IVT-001 |
| Usage & Cost Trend | 화면 Tab · 화면 영역 타이틀 | LID-STA-062 |
| Chart | 화면 Segmented Control | LID-STA-006 |
| Table | 화면 Segmented Control | LID-STA-007 |
| Total Usage | 화면 1 | LID-STA-063 |
| Total Cost | 화면 1 | LID-STN-158 |
| {n} sets ({m} ea) | 화면 1 · 화면 2-2 (n = 231 · 17 ~ 50, m = 23,100 · 1,700 ~ 5,000) | LID-STA-068 |
| Unit : count, USD | 화면 2 | LID-STA-065 |
| Usage | 화면 2-2 | LID-IVT-039 |
| Cost | 화면 2-2 | LID-STA-064 |
| Date Range | 화면 3 | LID-STA-016 |
| Daily | 화면 3 | LID-STA-017 |
| Monthly | 화면 3 | LID-STA-018 |
| Legend | 화면 4 | LID-STA-019 |
| Consumable | 화면 4 | LID-IVT-052 |
| Reagent | 화면 4 | LID-RUN-062 |
| Sample Preparation | 화면 4 | LID-SPT-024 |
| LB Tub (Prep) | 화면 4 | LID-IVT-080 |
| PBS Standard Tube | 화면 4 | LID-IVT-083 |
| PBS Tub | 화면 4 | LID-IVT-057 |
| Prelyser Standard Tube | 화면 4 | LID-IVT-084 |
| Saline Standard Tube | 화면 4 | LID-IVT-085 |
| Saline Tub | 화면 4 | LID-IVT-081 |
| Export | 화면 5 | LID-EVT-023 |
