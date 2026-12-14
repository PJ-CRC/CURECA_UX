---
cid: LI-SVS-01
pair_cid: TI-SVS-01
tl_relation: 기능 추가   # 동일 | 권한 차이 | 기능 추가 | 단독
title: Tube Setting
path: Setting > Tube Setting
type: Page          # Page | Popup | Tab
version: 2.1.01
date: 2026.08.07
author: BREX
client_mode: [Main Mode, Console Mode, MS Mode]
user_type: [Service]
policies: [POL-TST-009, POL-ACC-001]
basis: 2026-12-09 14:17 · history 40406280f
basis_versions:
  rules: CURECA 작업규칙 @2026-12-07 13:28
  policy: CURECA 정책서 @2026-12-09 10:23
  glossary: 기준데이터 @2026-12-09 10:04
  screens: 화면 정의서 @2026-12-09 10:58
  common_ux: Common UX (common-ux/comm-index.md) @2026-12-09 14:15
source: tobe
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5572-4999
---
# LI-SVS-01 Tube Setting

- T/L 차이: L-IOS에는 [Add]와 노출 개수 Dropdown이 없음(T-IOS TI-SVS-01의 3 · 2-1). 목록 열 순서 `System Code | LIS Code`는 T와 같음(2026-12-14 UI에 맞춤). 번호가 당겨짐(L 3 목록 = T 4)
- 호출하는 화면: [LI-SVS-01-P] Tube Setting Details (3-1 [상세 보기])
- 호출되는 곳: LNB > Setting > Tube Setting
- 반영 대기 항목: `pending/open.md`에서 이 CID로 찾음
- 화면 변경 이력: `screen-history.md`의 이 CID 줄

## 디스크립션

**0  Tube Setting 화면**
- 정의
  - Tube 목록을 조회하는 화면
- User Type : Service
- L-IOS Client Mode : Main Mode, Console Mode, MS Mode
- 정책 참고 : POL-TST-009, POL-ACC-001

**1  검색 영역**
- 공통 UX 참고 : COMM-5-p

**1-1  검색 필드**
- 정의 : 각 검색 필터 항목, AND 조건으로 결합한 결과 노출

**1-2  기능 버튼**
- [Reset] 버튼
  - 선택 시 검색 필드 초기화
- [Search] 버튼
  - 선택 시 &검색어% Like 검색 진행
  - 검색 결과 없음 Case
- 케이스 참고 : LI-SVS-01/Case > Case 2

**2  Items 개수**
- 정의 : Sample Tube 설정 완료한 모든 항목 개수 총합 출력
- 공통 UX 참고 : COMM-5-g

**3  목록**
- 출력 : Sample Tube 설정 등록 시, 입력한 값 출력
  - 단, 디자인 영역 넘을 경우, 말줄임(...) 표기
- 정렬 : <span style="color:red">Modified Date/Time</span> 내림차순
- <span style="color:red">컬럼 항목</span>
  - <span style="color:red">Tube Name, System Code, LIS Code, Socket Type, Height (mm), Cap Diameter (mm), Body Diameter (mm), Modified Date/Time, Details</span>
- 공통 UX 참고 : COMM-5-g
- 케이스 참고 : LI-SVS-01/Case > Case 1

**3-1  [상세 보기] 버튼**
- 선택 시 Popup 노출 : LI-SVS-01-P

**4  Pagination**
- <span style="color:red">유형 : Type 1 Number Pagination</span>
- 공통 UX 참고 : COMM-5-l

## 케이스

### Case 1. Sample Tube 설정 항목 없을 경우

- 디스크립션 번호 : 3
- 근거 (기존 원본 / 디스크립션 조건 / 요청자 / 기준 화면) : 기존 원본 (`LI-SVS-01 / 세부정의` `3543:619472`)
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -

#### 1-1. 등록된 Tube 설정 없음

- Sample Tube 설정한 항목이 없을 경우, 안내 문구 노출

### Case 2. 검색 결과 없음 정의

- 디스크립션 번호 : 1-2
- 근거 (기존 원본 / 디스크립션 조건 / 요청자 / 기준 화면) : 기존 원본 (`LI-SVS-01 / 세부정의` `3543:619472`)
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -

#### 2-1. 검색 조건과 일치한 항목 없음

- LIS Code 검색 조건 & System Code 검색 조건과 일치한 항목이 없을 경우, 검색 결과 없음 문구 노출

## Alert · Confirm · Toast

| 디스크립션 번호 | 종류 (Alert / Confirm / Toast) | 코드 | 언제 | 버튼 동작 |
| --- | --- | --- | --- | --- |
| - | - | - | 없음 | - |

## 화면 예시 글자

| 디스크립션 번호 | 요소 | 예시 값 | 기준 |
| --- | --- | --- | --- |
| 0 | 화면 제목 | Tube Setting | 기존 원본 (`Tube Setting_asis` LI-SVS-01 `3543:619284`) |
| 1-1 | 검색 조건 | LIS Code (Enter LIS code) · System Code (Enter system code) | 기존 원본 (`3543:619284`) |
| 2 | Items | 100 | 기존 원본 (`3543:619284`) |
| 3 | 목록 10행 | 기존 원본 10행 그대로 / 10행 System Code SYS-010 | 기존 원본 (`3543:619284`, 10행 SYS-0010 오타 고침). 개수 = 기존 원본 10행 |
| 4 | Pagination | 1 ~ 10 | 기존 원본 (`3543:619284`) |
| Case 1-1 | Items · 안내 문구 | 0 / No sample tube settings found. | 기존 원본 케이스 (`3543:619475`, L에 없는 [Add]는 뺌, 둘째 줄 「Click Add to create a new setting.」은 뺌 - Q3 답) |
| Case 2-1 | Items · 안내 문구 | 0 / No results found. | 기존 원본 케이스 (`3543:619514`, L에 없는 [Add]는 뺌) |

## 화면 표기 글자

| 화면 표기 글자 (영어) | 출처 | Language ID |
| --- | --- | --- |
| Tube Setting | 화면 제목 | LID-STN-320 |
| LIS Code | 화면 1-1 · 화면 3 | LID-STN-321 |
| Enter LIS code | 화면 1-1 | LID-STN-322 |
| System Code | 화면 1-1 · 화면 3 | LID-STN-323 |
| Enter system code | 화면 1-1 | LID-STN-324 |
| Reset | 화면 1-2 | LID-EVT-022 |
| Search | 화면 1-2 | LID-STN-016 |
| Items | 화면 2 | LID-STN-006 |
| Tube Name | 화면 3 | LID-STN-325 |
| Socket Type | 화면 3 | LID-STN-326 |
| Height (mm) | 화면 3 | LID-STN-327 |
| Cap Diameter (mm) | 화면 3 | LID-STN-328 |
| Body Diameter (mm) | 화면 3 | LID-STN-329 |
| Modified Date/Time | 화면 3 | LID-STN-010 |
| Details | 화면 3 | LID-STN-012 |
| No sample tube settings found. | 케이스 Case 1-1 | LID-STN-330 |
| No results found. | 케이스 Case 2-1 | LID-STN-015 |
