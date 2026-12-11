---
cid: LI-SPT-03-01
pair_cid: TI-SPT-03-01
tl_relation: 동일
title: Details
path: Sample Tracking > PCR Plate > Details
type: Popup
version: 2.0
date: 2026.06.15
author: 정다예
client_mode: [Main Mode, Console Mode, MS Mode]
user_type: [Service, Admin, User]
policies: [POL-SMP-002 · DS-0051, POL-SMP-005 · DS-0051, POL-SMP-012, POL-TST-010]
basis:
basis_versions:
source: tobe
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5491-8717
---
# LI-SPT-03-01 Details

- T/L 차이: 없음 (디스크립션 · 케이스 모두 같음, 화면 글자는 GNB · LNB만 다름)
- 호출하는 화면: [LI-SPT-01] Samples · [LI-SPT-01-01] Details (3 리스트 클릭)
- 호출되는 곳: [LI-SPT-03] PCR Plate 리스트 행 클릭 (2), [LI-SPT-01-01] Details (6-1) [More]
- 반영 대기 항목: `pending/open.md`에서 이 CID로 찾음
- 화면 변경 이력: `screen-history.md`의 이 CID 줄

## 디스크립션

**0  PCR Plate 상세 화면**
- 정의
  - Plate의 기본 정보 및 검사 단계 정보
  - PCR Plate에 분주된 <span style="color:red">Sample</span>별 검사 단위 정보
- User Type : Service, Admin, User
- L-IOS Client Mode : Main Mode, Console Mode, MS Mode

**1  Plate 기본 정보 영역(Tab)**
- 정의
  - 검사 정보 항목에 따른 탭(Tab) 메뉴 구성
- 동작
  - 활성 탭 변경 시, 해당 단계의 하위 데이터 세트를 동기화하여 노출
- Default
  - 최초 화면 진입 시 첫번째 탭을 기본 선택 상태로 노출
- Tab <span style="color:red">노출</span> 항목
  - Plate Info
  - Progress
- 공통 UX 참고 : COMM-5-s
- 케이스 참고 : <span style="color:red">LI-SPT-03-01/Case</span> > Case 1

**1-1  Plate Info : Plate 기본 정보 영역**
- 정의
  - ID, 분주된 검사 항목 수 정보
- <span style="color:red">노출</span> 항목
  - ID : Plate 고유 ID (<span style="color:red">Barcode</span> 정보)
  - <span style="color:red">Total Products</span> : PCR Plate에 분주된 Product 개수
  - <span style="color:red">STAT Products</span> : PCR Plate에 분주된 Product 중 STAT 개수
- 정책 참고 : POL-SMP-005

**1-2  Progress : 검사 단계 영역**
- 정의
  - PCR Plate의 검사 단계별<span style="color:red">로 검사한 Module 이름 (번호)</span>
  - PCR Plate의 검사 단계별 검사 시작 시간, 완료 시간
- <span style="color:red">노출</span> 항목
  - Module : 검사 단계별<span style="color:red">로 검사한 Module 이름 (번호)</span>
  - Start Date/Time : <span style="color:red">그 단계의 Module이 PCR Plate를 넘겨받아 Barcode를 읽은 시점</span>
  - End Date/Time : <span style="color:red">그 단계 작업이 끝나 PCR Plate가 Module에서 나온 시점</span>
- 정책 참고 : POL-SMP-002

**2  Plate 선택 영역**
- 정의
  - 장비 내 로딩된 PCR Plate의 Well 위치별 <span style="color:red">Sample</span> 배치 현황 정보
- 동작
  - 특정 <span style="color:red">Sample</span> 선택 시, 하단 리스트 내 <span style="color:red">Sample</span> 정보 노출
  - 개별 Well 선택 시 Selected 상태로 변경
  - Selected 상태에서 한번 더 선택시 Unselected 상태로 변경
  - 최대 멀티 선택 가능한 <span style="color:red">Sample</span> 수 : 96개
  - 행/열 단위 헤더는 단순 정보 영역으로 클릭 불가
- Default : 모든 <span style="color:red">Sample</span>이 Unselected 상태
- 정책 참고 : POL-SMP-012
- 케이스 참고 : LI-SPT-03-01/Case > Case 2

**2-1  대조군 범례 정보 영역**
- <span style="color:red">노출</span> 항목
  - Positive(Positive Control) : 양성 대조군
  - Negative(Negative Control) : 음성 대조군

**2-2  검사 항목 범례 정보 영역**
- 정의
  - 상위 PCR Plate에 검사한 항목에 대한 범례 정보
- 검사 항목
  - <span style="color:red">그 PCR Plate에서 검사한 검사 항목만 노출 (검사 항목 UI 표기)</span>
- 정책 참고 : POL-SMP-012, POL-TST-010

**2-3  [Select All] 버튼**
- 동작
  - 클릭 시 모든 <span style="color:red">Sample</span>을 일괄 Selected 상태로 변경
  - 한번 더, 클릭 시 모든 <span style="color:red">Sample</span>을 일괄 Unselected 상태로 변경

**2-4  [Reset] 버튼**
- 동작
  - 현재 선택된 모든 <span style="color:red">Sample</span>을 <span style="color:red">Unselected</span> 상태로 일괄 변경

**3  Plate 내 Samples 리스트**
- 정의
  - Plate에서 Selected 상태인 Sample 정보 리스트
  - Selected 상태인 <span style="color:red">Sample이</span> 없을 경우 하위 문구 노출
    - Please select a sample from the Plate.
- 동작
  - 말줄임 처리된 항목 : COMM-5-v
  - 하나의 리스트 클릭 시 [Samples] 메뉴 내 해당 <span style="color:red">Sample</span> 정보로 이동
  - 단, [Samples] 메뉴는 검사 단위로 <span style="color:red">노출</span>되고 있어,
    - 해당 <span style="color:red">Sample</span>의 모든 검사 항목이 소팅된 상태로 노출
    - 검사 항목 중 첫번째 항목의 상세가 펼쳐진 상태로 노출
- 정렬
  - Well No. 기준으로 오름차순
- 정책 참고 : POL-SMP-005
- 케이스 참고 : LI-SPT-03-01/Case > Case 2

**3-1  리스트 <span style="color:red">노출</span> 항목**
- Well No.
  - Plate에서 Selected 상태인 Sample 위치(좌표) 정보
- Sample ID
  - 상위 Plate에서 Selected 상태인 Sample ID 정보
  - 단, 대조군 선택 시 <span style="color:red">노출</span> 정보 : <span style="color:red">LI-SPT-03-01/Case</span> > Case 3
- Product
  - 상위 Sample의 단일 단위 검사 항목 정보
- Sample Type
  - 상위 Sample의 유형 정보
- Kit
  - Well에 사용된 <span style="color:red">Reagent의 Product Name</span>
- STAT
  - 선택된 <span style="color:red">Sample</span>의 응급 여/부 상태 정보

**4  [X] 버튼**
- 클릭 시, 상세 정보 닫힘 (리스트 노출)

## 케이스

### Case 1. Plate 기본 정보 영역(Tab) 노출 데이터 항목

- 디스크립션 번호 : 1, 1-1, 1-2
- 근거 (기존 원본 / 디스크립션 조건 / 요청자) : 기존 원본
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -
- 조각 (번호 표시는 기존 원본 그대로): Plate Info 탭 카드 (1) · Progress 탭 카드 (2)
- 설명 (기존 케이스 패널에서 옮김, 번호 표시가 달린 조각의 설명)
  - 1. Plate Info : Plate 기본 정보 영역
    - 정의
      - ID, 분주된 <span style="color:red">검사 항목</span> 수 정보
    - <span style="color:red">노출</span> 항목
      - ID : Plate 고유 ID (<span style="color:red">Barcode</span> 정보)
      - <span style="color:red">Total Products</span> : PCR Plate에 분주된 Product 개수
      - <span style="color:red">STAT Products</span> : PCR Plate에 분주된 Product 중 STAT 개수
  - 2. Progress : 검사 단계 영역
    - 정의
      - PCR Plate의 검사 단계별<span style="color:red">로 검사한 Module 이름 (번호)</span>
      - PCR Plate의 검사 단계별 검사 시작 시간, 완료 시간
    - <span style="color:red">노출</span> 항목
      - Module : 검사 단계별<span style="color:red">로 검사한 Module 이름 (번호)</span>
      - Start Date/Time : <span style="color:red">그 단계의 Module이 PCR Plate를 넘겨받아 Barcode를 읽은 시점</span>
      - End Date/Time : <span style="color:red">그 단계 작업이 끝나 PCR Plate가 Module에서 나온 시점</span>

### Case 2. Plate / List <span style="color:red">노출</span> 상태 및 유형

- 디스크립션 번호 : 2, 3
- 근거 (기존 원본 / 디스크립션 조건 / 요청자) : 기존 원본
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -
- 노란 띠는 기존 원본 글 그대로(번호 없음), 조각에 번호 표시 없음

#### Well <span style="color:red">노출</span> 상태

- 표: Status | 선택 상태 | <span style="color:red">Sample</span> 분주 여부 | 비고 — Unselected O / <span style="color:red">Selected</span> O / Disabled X 검사에 사용되지 않는 <span style="color:red">Well</span>

#### Default 상태 (모든 <span style="color:red">Sample</span> Unselected)

- (설명 글 없음) Plate 조각, Negative · Positive 범례 · [Reset], 검사 항목 범례 <span style="color:red">RP3</span>

#### Default 상태 (Sample 선택 안내 문구 노출)

- (설명 글 없음) 리스트 조각, 목록 머리 <span style="color:red">Well No. · Sample ID · Product · Sample Type · Kit · STAT</span>, 안내 문구 `Please select a sample from the Plate.`

#### Multi-Selection 상태

- (설명 글 없음) Plate 조각 · 리스트 조각 (8행)

#### 전체 선택 상태

- (설명 글 없음) Plate 조각 (검사에 쓰인 Well 모두 Selected)

#### 전체 선택 상태 (전체 Sample 정보 <span style="color:red">노출</span> / 스크롤)

- (설명 글 없음) 리스트 조각 (A01 ~ A08, 스크롤 막대)

### Case 3. C(대조군) Well 선택 시 <span style="color:red">노출</span> 데이터

- 디스크립션 번호 : 3-1
- 근거 (기존 원본 / 디스크립션 조건 / 요청자) : 기존 원본
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -
- 설명 (기존 케이스 패널에서 옮김)
  - 1. Sample ID 컬럼
    - 각 C(대조군)의 풀명칭 노출
  - 2. 응급 여부 정보 미노출
    - 각 C(대조군)은 응급 여부가 없음으로 미노출
  - 3. 상세 페이지 이동 버튼 미노출
    - 각 C(대조군)은 상세페이지가 없음으로 해당 버튼 미노출

## Alert · Confirm · Toast

| 디스크립션 번호 | 종류 (Alert / Confirm / Toast) | 코드 | 언제 | 버튼 동작 |
| --- | --- | --- | --- | --- |
| (없음) | | | | |

## 화면 예시 글자

| 디스크립션 번호 | 요소 | 예시 값 | 기준 |
| --- | --- | --- | --- |
| - | 왼쪽 Plate 리스트 · 검색 영역 | LI-SPT-03과 같은 값 (Plate ID PL0006001 ~ PL0006010) | LI-SPT-03 화면 예시 글자 (같은 데이터는 같은 값) |
| 1-1 | Plate Info | ID PL0006001 / Total Products 57 / STAT Products 13 | ID는 왼쪽 리스트 첫 행과 같게. Total Products는 Sample 55 + 대조 2 (기존 원본처럼 대조 칸을 셈 - 질문 대기 Q1 먼저 그림). STAT Products 13은 기존 원본. 라벨은 Total Products · STAT Products (반영 대기 LI-SPT-03-01-R01) |
| 2 | Plate (Well 96개) | RP3 Sample 55칸 A01 ~ G07(1열 A ~ H부터 차례로), RP3 NC H07, RP3 PC A08, 나머지 39칸 B08 ~ H12 Disabled. Selected: A01 · H07 · A08 | POL-SMP-012 규칙 1 · 3 · 6, 예시 RP3 판 (변경 확인 C5) |
| 2-1 | 대조군 범례 | Negative · Positive | 기존 원본 |
| 2-2 | 검사 항목 범례 | RP3 | 그 판에서 검사한 검사 항목만 (반영 대기 TI-SPT-03-01-R03), `glossary/test-items.csv` UI 표기 |
| 3 | Plate 내 Samples 리스트 3행 | A01 AA0006001 RP3 Swab Allplex™ Respiratory Panel 3 / A08 Positive control RP3 - Allplex™ Respiratory Panel 3 / H07 Negative control RP3 - Allplex™ Respiratory Panel 3 | 기존 원본 3행(Sample 1 · 대조 2)을 RP3 판으로(C5). Well No. 오름차순. Sample Type은 `glossary/sample-types.csv`(POL-SMP-012 예시 RP3: Swab · Saliva · Sputum), Kit는 `glossary/pcr-reagents.csv` 제품명 UI 표기. Sample ID는 지어 씀 |
| Case 1 | Plate Info 카드 | ID PL0006001 / Total Products 57 / STAT Products 13 | 본 화면 1-1과 같은 값 |
| Case 1 | Progress 카드 | PCR Setup (1) 2026-03-05 11:10:20 ~ 12:10:30 / Plate Sealing (3) 12:10:30 ~ 13:10:30 / Universal PCR (2) Unit CFX96 (3) 13:10:30 ~ 15:10:20 | 기존 원본 시각 그대로, Module 이름과 번호 사이를 띄움 · Unit CFX96 (3) (반영 대기 TI-SPT-03-01-R06, `glossary/module-units.csv` CFX96 (#)) |
| Case 2 | Default 상태 Plate | 본 화면 Plate와 같은 배치, Selected 없음 | 본 화면 2와 같은 데이터 |
| Case 2 | Multi-Selection 상태 Plate · 리스트 8행 | A01 AA0006001 RP3 Swab / B06 AA0006042 RP3 Sputum / C02 AA0006011 RP3 Saliva / D03 AA0006020 RP3 Swab / E04 AA0006029 RP3 Sputum / F05 AA0006038 RP3 Saliva / G06 AA0006047 RP3 Swab / H07 Negative control RP3 - (Kit 모두 Allplex™ Respiratory Panel 3) | 기존 원본 8행(Sample 7 · 대조 1)을 RP3 판으로(C5). Sample ID는 지어 씀(Well 차례 번호) |
| Case 2 | 전체 선택 상태 Plate | 검사에 쓰인 57칸 모두 Selected, 39칸 Disabled | 본 화면 2와 같은 배치 |
| Case 2 | 전체 선택 상태 리스트 8행 | A01 AA0006001 RP3 Swab / A02 AA0006009 RP3 Saliva / A03 AA0006017 RP3 Sputum / A04 AA0006025 RP3 Swab / A05 AA0006033 RP3 Saliva / A06 AA0006041 RP3 Sputum / A07 AA0006049 RP3 Swab / A08 Positive control RP3 - (Kit 모두 Allplex™ Respiratory Panel 3) | 기존 원본 8행(A01 ~ A08)을 RP3 판으로(C5). Sample ID는 지어 씀(Well 차례 번호) |
| Case 3 | 리스트 3행 | 본 화면 3과 같은 값 | 기존 원본 3행을 RP3 판으로(C5) |

## 화면 표기 글자

| 화면 표기 글자 (영어) | 출처 | Language ID |
| --- | --- | --- |
| PCR Plate | 화면 제목 | |
| Plate ID | 화면 (왼쪽 리스트) | |
| Status | 화면 (왼쪽 리스트) · 케이스 Case 2 | |
| All | 화면 (검색 영역) | |
| Date | 화면 (검색 영역) | |
| Start Date | 화면 (검색 영역) | |
| Reset | 화면 (검색 영역) · 화면 2-4 · 케이스 Case 2 | |
| Search | 화면 (검색 영역) | |
| Items | 화면 (왼쪽 리스트) | |
| Export | 화면 (왼쪽 리스트) | |
| Product | 화면 (왼쪽 리스트) · 화면 3-1 | |
| Total | 화면 (왼쪽 리스트) | |
| STAT | 화면 (왼쪽 리스트) · 화면 3-1 | |
| Progress | 화면 (왼쪽 리스트) · 화면 1 | |
| Running | 화면 (왼쪽 리스트) | |
| Completed | 화면 (왼쪽 리스트) | |
| Failed | 화면 (왼쪽 리스트) | |
| Start Date/Time | 화면 (왼쪽 리스트) · 케이스 Case 1 | |
| End Date/Time | 화면 (왼쪽 리스트) · 케이스 Case 1 | |
| Plate Details | 화면 상세 제목 | |
| Plate Info | 화면 1 | |
| ID | 화면 1-1 | |
| Total Products | 화면 1-1 · 케이스 Case 1 | |
| STAT Products | 화면 1-1 · 케이스 Case 1 | |
| Negative | 화면 2-1 · 케이스 Case 2 | |
| Positive | 화면 2-1 · 케이스 Case 2 | |
| RP3 | 화면 2-2 · 화면 3 · 케이스 Case 2 · 케이스 Case 3 | |
| Well No. | 화면 3-1 | |
| Sample ID | 화면 3-1 | |
| Sample Type | 화면 3-1 | |
| Kit | 화면 3-1 | |
| Swab | 화면 3 · 케이스 Case 2 · 케이스 Case 3 | |
| Saliva | 케이스 Case 2 | |
| Sputum | 케이스 Case 2 | |
| Allplex™ Respiratory Panel 3 | 화면 3 · 케이스 Case 2 · 케이스 Case 3 | |
| Negative control | 화면 3 · 케이스 Case 2 · 케이스 Case 3 | |
| Positive control | 화면 3 · 케이스 Case 2 · 케이스 Case 3 | |
| Please select a sample from the Plate. | 디스크립션 3 · 케이스 Case 2 | |
| Module | 케이스 Case 1 | |
| PCR Setup | 케이스 Case 1 | |
| Plate Sealing | 케이스 Case 1 | |
| Universal PCR | 케이스 Case 1 | |
| Unit | 케이스 Case 1 | |
| CFX96 | 케이스 Case 1 | |
| Unselected | 케이스 Case 2 | |
| Selected | 케이스 Case 2 | |
| Disabled | 케이스 Case 2 | |
