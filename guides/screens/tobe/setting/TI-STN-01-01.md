---
cid: TI-STN-01-01
pair_cid:
tl_relation: 단독
title: Cost Setting
path: Setting > Policy Setting > Cost Setting
type: Popup
version: 2.0
date: 2026.06.15
author: BREX
client_mode: []
user_type: [Service, Admin]
policies: [POL-TST-003]
basis: 2026-12-08 12:50 · history 50aa4f4e5
basis_versions:
  rules: CURECA 작업규칙 @2026-12-07 13:28
  policy: 없음 (적용한 정책서 없음, 규칙 저장소 policy/ @2026-12-08 10:37)
  glossary: 없음 (적용한 기준데이터 없음, 규칙 저장소 glossary/ @2026-12-08 10:36)
  screens: 없음 (적용한 화면 정의서 없음, 규칙 저장소 screens/ @2026-12-08 11:33)
  common_ux: Common UX (common-ux/comm-index.md) @2026-12-07 16:09
source: tobe
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5082-7
---
# TI-STN-01-01 Cost Setting

- T/L 차이: T-IOS 단독 Popup (IA에 L 짝 없음, POL-TST-001 Cost Setting은 T-IOS만)
- 호출하는 화면: Confirm_010 (5 [Apply])
- 호출되는 곳: [TI-STN-01] Policy Setting (2) Cost Setting [Setting]
- 반영 대기 항목: `pending/open.md`에서 이 CID로 찾음
- 화면 변경 이력: `screen-history.md`의 이 CID 줄

## 디스크립션

**0  Cost Setting 화면**
- 정의
  - 소모품 · 시약 단가를 입력하는 Popup
- User Type : Service, Admin

**1  통화 구분(Dropdown)**
- 노출 : Cost Setting의 통화 DB 모두 노출
- 드롭다운 리스트 항목
  - KRW, USD, EUR, GBP
- Default : USD
- 동작
  - 선택 시 선택 값으로 출력 변경 & (4-1) 통화 모두 반영
    - <span style="color:red">이미 입력한 Cost 숫자는 그대로 두고 통화 표시만 바뀜 (환산하지 않음)</span>
- 공통 UX 참고 : COMM-5-h
- 정책 참고 : POL-TST-003

**2  Consumables / Reagents 탭**
- Default : Consumables 활성화
- 동작
  - 비활성화 탭 선택 시 선택한 탭 활성화 & 기존 탭 비활성화
  - <span style="color:red">Reagents 탭 선택 시 Reagents 목록 노출</span>
    - <span style="color:red">노출 : 업로드된 Assay Pack의 Sample Preparation, Nucleic Acid Extraction, PCR Reagent 정보 모두 노출</span>
    - <span style="color:red">출력 : 제품 명칭 | Quantity</span>
      - <span style="color:red">Quantity : 수량 / 장비 입고 단위 (COMM-4-b 참고)</span>
    - <span style="color:red">정렬 : 출력 Quantity 동일 경로에서의 정의와 동일</span>
    - <span style="color:red">Cost : Default '0' 노출, 0 또는 양수인 숫자만 입력 가능(소수점(.) 입력 허용), 그 외 음수 · 특수문자 · 문자 입력 불가</span>
    - <span style="color:red">[Apply] 활성화 조건 : Cost 값이 비어 있지 않을 때</span>
- 공통 UX 참고 : COMM-5-s
- 케이스 참고 : TI-STN-01-01/Case > Case 1

**3  Consumables 목록**
- 노출 : Consumables의 Product DB 모두 노출
- 출력 : Product Name 출력
- 정렬 : COMM-4-b 정렬 정의에 따름
- <span style="color:red">컬럼 항목</span>
  - <span style="color:red">No. : 목록 순번</span>
  - <span style="color:red">Product Name : 소모품 이름</span>
  - <span style="color:red">Quantity : 포장 단위 수량 / 표기 {수량} ea ({n} {단위}), 낱개는 {수량} ea</span>
  - <span style="color:red">Usage : 사용 여부</span>
  - <span style="color:red">Cost per Package : 포장 단위 단가와 통화</span>
- 공통 UX 참고 : COMM-5-g

**4  Usage(Switch)**
- Default : 비활성화
- 동작
  - 선택 시 해당 행 활성화 & (4-1) Text Input 활성화
- 공통 UX 참고 : COMM-5-q
- 정책 참고 : POL-TST-003

**4-1  Cost(Text Input)**
- Default : '0' 노출
- 입력 값 조건
  - 0 또는 양수인 숫자만 입력 가능 (소수점(.) 입력 허용)
    - 그 외 음수, 특수문자, 문자 입력 불가
- 공통 UX 참고 : COMM-5-t
- 정책 참고 : POL-TST-003

**5  기능 버튼**
- [Close] 버튼
  - 선택 시 해당 Popup 닫힘
- [Apply] 버튼
  - 활성화 조건 : 아래 항목 모두 만족 시 활성화
    - 목록 중 (4) Usage 1개 이상인 경우
    - (4-1) 값이 비어 있지 않은 경우
  - 선택 시 Confirm 노출 : Confirm_010
- 공통 UX 참고 : COMM-5-c, COMM-5-m
- 정책 참고 : POL-TST-003

## 케이스

### Case 1. Cost Setting_Product List

- 디스크립션 번호 : 2
- 근거 (기존 원본 / 디스크립션 조건 / 요청자) : 기존 원본
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -

#### 1-1. Reagents 탭 선택

- 1. Reagents 목록
  - 노출 : 업로드된 Assay Pack의 Sample Preparation, Nucleic Acid Extraction, PCR Reagent 정보 모두 노출
  - 출력 : 제품 명칭 | Quantity
  - Quantity : 수량 / 장비 입고 단위 (COMM-4-b 참고)
  - 정렬 : 출력 Quantity 동일 경로에서의 정의와 동일
- 2. Cost
  - Default : '0' 노출
  - 입력 값 조건 : 0 또는 양수인 숫자만 입력 가능 (소수점(.) 입력 허용)
    - 그 외 음수, 특수문자, 문자 입력 불가
- 3. 기능 버튼
  - [Close] 버튼 : 선택 시 해당 Popup 닫힘
  - [Apply] 버튼 : 활성화 조건 (2) 값이 비어 있지 않은 경우, 선택 시 Confirm 노출 : Confirm_010

## Alert · Confirm · Toast

| 디스크립션 번호 | 종류 (Alert / Confirm / Toast) | 코드 | 언제 | 버튼 동작 |
| --- | --- | --- | --- | --- |
| 5 | Confirm | Confirm_010 | [Apply] 선택 시 | OK 선택 시 → 데이터 저장 & Alert_017 노출 / Close 선택 시 → 해당 Alert 닫힘 |

## 화면 예시 글자

| 디스크립션 번호 | 요소 | 예시 값 | 기준 |
| --- | --- | --- | --- |
| 1 | 통화 | USD | POL-TST-003 Default |
| 3 | Consumables 목록 9행 | 96-DWP 1 ea / PCR Plate 1 ea / Sealing Film 100 ea / Stool Swab 24 ea (1 rack) / Empty Standard Tube 48 ea (1 rack) / MM Tube 14 ea (1 socket) / 300 μL Tip 96 ea (1 rack) / 1000 μL Tip 96 ea (1 rack) / Wide Bore Tip 96 ea (1 rack) (행 순서는 기존 원본) | `glossary/consumables.csv` (9개 전체), `glossary/glossary.md` 표기 규칙 |
| 4-1 | Cost | 0 | 기존 원본 |
| Case 1 | Reagents 목록 10행 | LB Tub 96 rxns/tub / LB Tub (Prep) 100 rxns/set / PBS Tub 100 rxns/set / Saline Tub 100 rxns/set / Prelyser Standard Tube 48 rxns/rack / PBS Standard Tube 48 rxns/rack / Saline Standard Tube 48 rxns/rack / STARMag M96 Kit 96 rxns/DWP / STARMag Universal Cartridge Kit 96 rxns/set / Allplex™ GI-Bacteria(I) Assay 100 rxns/set, Cost 30 (행 순서는 기존 원본) | `glossary/consumables.csv`, 기존 원본 TI-STN-01-01 / 세부정의 `3543:523268` (9행은 기존 원본 그대로, 10행은 UI 표기 — Q9의 답 2026-12-08) |

## 화면 표기 글자

| 화면 표기 글자 (영어) | 출처 | Language ID |
| --- | --- | --- |
| Cost Setting | 화면 제목 · 케이스 Case 1-1 | LID-STN-107 |
| USD | 화면 1 · 화면 4-1 · 케이스 Case 1-1 | LID-STN-485 |
| Consumables | 화면 2 · 케이스 Case 1-1 | LID-RUN-044 |
| Reagents | 화면 2 · 케이스 Case 1-1 | LID-SPT-043 |
| No. | 화면 3 · 케이스 Case 1-1 | LID-STN-146 |
| Product Name | 화면 3 · 케이스 Case 1-1 | LID-STN-147 |
| Quantity | 화면 3 · 케이스 Case 1-1 | LID-STN-148 |
| Usage | 화면 4 | LID-IVT-039 |
| Cost per Package | 화면 4-1 · 케이스 Case 1-1 | LID-STN-149 |
| Close | 화면 5 · 케이스 Case 1-1 | LID-EVT-039 |
| Apply | 화면 5 · 케이스 Case 1-1 | LID-STN-020 |
| KRW | 디스크립션 1 | LID-STN-486 |
| EUR | 디스크립션 1 | LID-STN-487 |
| GBP | 디스크립션 1 | LID-STN-488 |
