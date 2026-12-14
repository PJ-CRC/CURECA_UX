---
cid: TI-STN-03-01
pair_cid: LI-STN-03-01
tl_relation: 기능 추가
title: Pre-Treatment Protocol
path: Setting > Protocol Setting > Pre-Treatment Protocol
type: Page
version: 2.1.21
date: 2026.12.15
author: 하승현
client_mode: []
user_type: [Service, Admin]
policies: [POL-TST-006]
basis: 2026-12-14 15:40 · history 0ea3bdef38
basis_versions:
  rules: CURECA 작업규칙 @2026-12-14 11:16
  policy: CURECA 정책서 @2026-12-14 15:07
  glossary: 기준데이터 @2026-12-14 15:02
  screens: 화면 정의서 @2026-12-14 15:14
  common_ux: Common UX (common-ux/comm-index.md) @2026-12-14 10:08
source: tobe
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4442-10
---
# TI-STN-03-01 Pre-Treatment Protocol

- T/L 차이: T-IOS에만 노출 개수(Dropdown)(3-1), [Edit] 버튼(4), 목록 [Copy] 버튼(5-5)이 있음
- 호출하는 화면: [TI-STN-03-02] Extraction Protocol (1 탭), [TI-STN-03-01-01] Pre-Treatment Protocol Modify (4 [Edit]), [TI-STN-03-01-02] Pre-Treatment Protocol Setting (5-6 상세 화면 이동)
- 호출되는 곳: LNB > Setting > Protocol Setting (기본 탭)
- 반영 대기 항목: `pending/open.md`에서 이 CID로 찾음
- 화면 변경 이력: `screen-history.md`의 이 CID 줄

## 디스크립션

**0  Pre-Treatment Protocol 화면**
- 정의
  - Sample Type별 Pre-Treatment Process 묶음(Protocol)을 조회 · 복사 · 수정하는 화면
  - Seegene이 제공하는 기본 Protocol(SG protocol)과 사용자가 복사해 만든 Protocol 목록 노출
- User Type : Service, Admin
- 정책 참고 : POL-TST-006

**1  Tab 메뉴**
- Default : Pre-Treatment Protocol 탭 선택, [TI-STN-03-01] 화면 노출
- Extraction Protocol 탭
  - 선택 시 [TI-STN-03-02] 화면으로 이동
- 공통 UX 참고 : COMM-5-s

**2  검색 영역**
- 정의 : 검색 조건에 따라 목록 내 Protocol을 필터링하여 조회하는 영역
- 공통 UX 참고 : COMM-5-p

**2-1  검색 필드**
- Protocol Name(Text Input), <span style="color:red">Modified by</span>(Text Input)
- 정의 : 각 검색 필드 조건을 AND 조건으로 결합한 결과 노출

**2-2  [Search] 버튼**
- 동작
  - 선택 시 입력한 검색어를 포함하는 항목 조회(Like 검색)
  - 검색 조건과 일치하는 항목이 없으면 검색 결과 없음 노출
- 케이스 참고 : TI-STN-03-01/Case > Case 1

**3  Items 개수**
- 정의 : Pre-Treatment Protocol 모든 항목 개수 총합 출력
- <span style="color:red">표기 : {노출 개수} of {전체 개수} Items (예: 10 of 1,000 Items), 검색 조건 변경 시 즉시 업데이트</span>
- 최대 개수 : 제한 없음
- 공통 UX 참고 : COMM-5-g

**3-1  노출 개수(Dropdown)**
- <span style="color:red">정의 : (3) Items 개수 앞, 같은 줄에 노출</span>
- Default : <span style="color:red">10</span>
- 드롭다운 리스트 항목
  - <span style="color:red">10, 30, 50, 100</span>
- 공통 UX 참고 : COMM-5-g

**4  [Edit] 버튼**
- 활성화 조건
  - 장비 통합 상태가 Not Initialized 또는 Ready일 때 활성화
  - 장비 통합 상태가 Running, Partial Running, Stopping, Paused, Error, Initializing일 때 비활성화
- 동작
  - 선택 시 Popup 노출 : TI-STN-03-01-01
- 정책 참고 : POL-TST-006

**5  목록**
- 정의 : Pre-Treatment Protocol 항목 모두 노출
- 정렬
  - (1) SG protocol 최상단 고정
  - (2) 사용 중(Applied)인 Protocol
  - (3) (1), (2) 외 Modified Date/Time 내림차순
- 공통 UX 참고 : COMM-5-g
- 케이스 참고 : TI-STN-03-01/Case > Case 2

**5-1  Protocol Name**
- 정의 : 사용자가 입력한 Protocol명 노출
- SG protocol 배지
  - 노출 조건 : Seegene에서 제공하는 기본 Protocol인 경우 노출

**5-2  Usage**
- 정의 : 해당 Protocol 사용 여부 노출
- 사용 시 : Applied 플래그 노출
  - [TI-STN-03-01-01] 화면에서 [Apply] 버튼 선택 후 저장한 경우 노출
- 미사용 시 : 하이픈(-) 노출

**5-3  <span style="color:red">Modified by</span>**
- 정의 : 해당 Protocol의 마지막 편집자 ID 노출
  - 최초 생성 시 생성한 ID 노출
  - SG protocol은 하이픈(-) 노출

**5-4  Modified Date/Time**
- 정의 : 해당 Protocol의 마지막 편집 일자 노출
  - 최초 생성 시 생성 일자 노출
  - SG protocol은 하이픈(-) 노출
- 표기 : YYYY-MM-DD hh:mm:ss

**5-5  [Copy] 버튼**
- 활성화 조건
  - 장비 통합 상태가 Not Initialized 또는 Ready일 때 활성화
  - 장비 통합 상태가 Running, Partial Running, Stopping, Paused, Error, Initializing일 때 비활성화
- 동작
  - 선택 시 해당 행 바로 아래(Index + 1)에 복사본 행 생성
  - 생성된 행은 목록에 바로 반영
- 정책 참고 : POL-TST-006
- 케이스 참고 : TI-STN-03-01/Case > Case 3

**5-6  상세 화면 이동 버튼**
- <span style="color:red">정의 : 컬럼 머리에 Details 노출, 행마다 상세 화면 이동 버튼 노출</span>
- 동작
  - 선택 시 [TI-STN-03-01-02] 화면으로 이동

**6  Pagination**
- 유형 : Type 1 Number Pagination
- 공통 UX 참고 : COMM-5-l

## 케이스

### Case 1. 검색 결과 없음 정의

- 디스크립션 번호 : 2-2
- 근거 (기존 원본 / 디스크립션 조건 / 요청자) : 기존 원본
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -

#### 1-1. 검색 결과 없음

- Protocol Name 검색 조건 & <span style="color:red">Modified by</span> 검색 조건과 일치한 항목이 없을 경우, 검색 결과 없음 노출

### Case 2. 목록 정렬 정의

- 디스크립션 번호 : 5
- 근거 (기존 원본 / 디스크립션 조건 / 요청자) : 기존 원본
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -

#### 2-1. SG protocol = 적용 Protocol

- 아래 순번에 따라 목록을 정렬함
  - (1) SG protocol 최상단 위치 고정
  - (2) 적용하고 있는 Protocol
  - (3) (1), (2) 외 Modified Date/Time 내림차순

#### 2-2. SG protocol ≠ 적용 Protocol

- SG protocol 다음에 적용하고 있는 Protocol(Test Protocol BB) 노출

### Case 3. Copy본 명칭 정의

- 디스크립션 번호 : 5-5
- 근거 (기존 원본 / 디스크립션 조건 / 요청자) : 기존 원본
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -

#### 3-1. 복사본 명칭

- 기본 정의 : 기존 Protocol명 + 언더바(_) + Copy
- 중복 처리 : 동일 명칭 복사본이 존재하는 경우, 명칭 맨 뒤 (N) 형식으로 순번 부여 및 구분
  - N은 1부터 시작하는 정수
    - 2차 복제 : Seegene Protocol_Copy(1)
    - 3차 복제 : Seegene Protocol_Copy(2)

## Alert · Confirm · Toast

| 디스크립션 번호 | 종류 (Alert / Confirm / Toast) | 코드 | 언제 | 버튼 동작 |
| --- | --- | --- | --- | --- |

- 없음

## 화면 예시 글자

| 디스크립션 번호 | 요소 | 예시 값 | 기준 |
| --- | --- | --- | --- |
| 2-1 | 검색 필드 Placeholder | Enter protocol name / Enter modified by | 기존 원본 (asis TI-STN-03-01 검색 영역) |
| 3 | Items | 10 of 1,000 Items | 전체 개수 기존 원본, 노출 개수 = 노출 개수 Default 10 (Common UX COMM-5-g 번호 1) |
| 3-1 | 노출 개수 | 10 | Common UX COMM-5-g Default |
| 5 | 목록 | 기존 원본 10행 그대로 (Seegene Protocol · SG protocol · Applied · - · - / Test Protocol AA ~ II · - · Admin01 ~ 09 · 2026-03-24 10:24:56) | asis TI-STN-03-01 목록 |
| 6 | Pagination | 기존 원본 그대로 (1 ~ 10) | asis TI-STN-03-01 |
| Case 1 | 검색 결과 없음 | 기존 원본 그대로 (OAKS · 10000 · No results found.), 개수 `Items 0` → `0 of 0 Items`, 목록 머리는 본 화면 목록 머리와 같게 (원본 `No.` 열 → Protocol Name · Usage · Modified by · Modified Date/Time · Copy · Details) | asis `TI-STN-03-01 / 세부정의` 2-3, 개수 표기 · Details는 본 화면 (3) · (5-6)과 같게 (Common UX COMM-5-g 번호 1) |
| Case 2 | 정렬 예시 | 기존 원본 그대로 | asis `TI-STN-03-01 / 세부정의` 5 |
| Case 3 | 복사본 예시 | 기존 원본 그대로 (Seegene Protocol_Copy · Seegene Protocol_Copy (1)), 목록 머리는 본 화면 목록 머리와 같게 (Details 포함) | asis `TI-STN-03-01 / 세부정의` 5-5, Details는 본 화면 (5-6)과 같게 |

## 화면 표기 글자

| 화면 표기 글자 (영어) | 출처 | Language ID |
| --- | --- | --- |
| Protocol Setting | 화면 제목 | LID-STN-001 |
| Pre-Treatment Protocol | 화면 1 | LID-STN-002 |
| Extraction Protocol | 화면 1 | LID-STN-003 |
| Protocol Name | 화면 2-1 · 5-1 | LID-STN-007 |
| Enter protocol name | 화면 2-1 | LID-STN-004 |
| Modified by | 화면 2-1 · 5-3 | LID-STN-009 |
| Enter modified by | 화면 2-1 | LID-STN-005 |
| Search | 화면 2-2 | LID-STN-016 |
| {N} of {M} Items | 화면 3 (N = 10, M = 1,000) · 케이스 Case 1-1 (N = 0, M = 0) | LID-STN-006 |
| Edit | 화면 4 | LID-STN-017 |
| Usage | 화면 5-2 | LID-STN-008 |
| Modified Date/Time | 화면 5-4 | LID-STN-010 |
| Copy | 화면 5-5 | LID-STN-011 |
| Details | 화면 5-6 · 케이스 Case 1-1 |LID-STN-012 |
| SG protocol | 화면 5-1 | LID-STN-013 |
| Applied | 화면 5-2 | LID-STN-014 |
| No results found. | 케이스 Case 1-1 | LID-STN-015 |
