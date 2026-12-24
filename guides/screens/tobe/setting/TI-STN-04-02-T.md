---
cid: TI-STN-04-02-T
pair_cid:
tl_relation: 단독
title: Code Mapping
path: Setting > LIS Setting > Code Mapping tab
type: Tab
version: 2.1.22
date: 2026.12.24
author: 서보경
client_mode: []
user_type: [Service, Admin]
policies: [POL-SYS-002, POL-COM-005, POL-TST-010]
basis: 2026-12-24 18:05 · history 59da6bc52c
basis_versions:
  rules: CURECA 작업규칙 @2026-12-15 14:18
  policy: 정책서 @2026-12-24 16:46
  glossary: 기준데이터 @2026-12-24 17:45
  screens: 화면 정의서 @2026-12-24 17:57
  common_ux: Common UX (common-ux/comm-index.md) @2026-12-14 10:08
source: tobe
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3893-20
---
# TI-STN-04-02-T Code Mapping

- T/L 차이: T-IOS 단독 (IA에 L 짝 없음)
- 호출하는 화면: [TI-STN-04-01-T] Interface Configuration (탭 → Interface Configuration 탭), Alert_052 (4 같은 LIS Code 확정), Confirm_010 (5 [Save]), Confirm_016 (5 수정 후 저장하지 않고 이동 · 탭 이동)
- 호출되는 곳: [TI-STN-04-01-T] Code Mapping 탭
- 반영 대기 항목: `pending/open.md`에서 이 CID로 찾음
- 화면 변경 이력: `screen-history.md`의 이 CID 줄

## 디스크립션

**0  Code Mapping 화면**
- 정의
  - LIS 연동 때 CURECA의 항목과 LIS Code를 대응시키는 기준을 정하는 메뉴
  - CURECA가 여러 대 설치된 경우, Top Navigation에서 선택한 CURECA의 Code Mapping 화면 (한 대만 설치된 경우 해당 없음)
  - Code Type별 관리 항목 (Assay Pack에서 받음)
    - Sample Type Code : Assay Pack 공통 정보의 Sample Type
    - Test Code : Assay Pack PCR 정보의 검사 항목
    - Target Code : Target을 고를 수 있는 검사 항목과 그 Target (2 Depth)
  - 화면에는 코드 대신 UI 표기 이름(Sample Type 이름, 검사 항목 이름, Target 이름) 노출
  - Assay Pack이 바뀌면 관리 항목도 바뀜
- 동작
  - LIS Setting의 Code Mapping 탭 클릭 시 진입 : TI-STN-04-01-T
- User Type : Service, Admin
- 정책 참고 : POL-SYS-002, POL-COM-005, POL-TST-010

**1  Code Type - 좌측 영역**
- 정의
  - 관리하는 Code Type 목록 (Sample Type Code, Target Code, Test Code)
- Default : 진입 시 첫 번째 항목 선택
- 정렬 : 이름 오름차순
- 동작
  - 항목 클릭 시, 오른쪽에 그 Code Type의 목록 노출
- 공통 UX 참고 : COMM-5-s

**1-1  관리 항목수 표시 영역**
- 노출 항목
  - 그 Code Type이 관리하는 항목 수 (예: Sample Type Code는 Sample Type 수)
  - Depth 구조(Target Code)는 1 Depth 항목 수만 셈 (2 Depth Target은 합산하지 않음)

**2  우측 영역 (단일 구조)**
- 정의
  - 항목마다 대응되는 LIS Code를 입력하는 목록. 입력한 LIS Code는 LIS 연동 때 대응 기준으로 씀
- Default : LIS Code는 처음 설치 시 CURECA가 관리하는 값으로 채워져 있으며, 필요하면 수정
- 정렬 : UI 표기 이름 기준 오름차순
- 컬럼 항목
  - No. : 목록 순번
  - Sample Type Name · Product Name · Target Code : 항목의 UI 표기 이름
  - LIS Sample Type Code · LIS Test Code · LIS Target Code : 그 항목에 대응되는 LIS Code
- 노출 항목
  - Items : 목록에 보이는 항목 수 (검색하면 검색 결과 수)
- 목록 전체 노출 (Pagination 없음)
- 공통 UX 참고 : COMM-5-g
- 정책 참고 : POL-SYS-002, POL-TST-010

**2-1  검색 영역**
- 기능
  - Code Type마다 이름 또는 LIS Code로 목록을 거름
    - Sample Type Code : Sample Type Name 또는 LIS Sample Type Code (Placeholder : Sample type or LIS code)
    - Test Code : Product Name 또는 LIS Test Code (Placeholder : Test or LIS code)
    - Target Code : Products 목록은 Product Name 또는 코드 (Placeholder : Product name or code), Target Codes 목록은 Target Code 또는 LIS Target Code (Placeholder : Target or LIS code)
- 동작
  - 입력하는 즉시, 입력값을 포함하는 항목만 목록에 노출 (부분 일치)
  - 일치하는 항목이 없으면 목록에 문구 노출 : No results found.
- 공통 UX 참고 : COMM-5-t
- 케이스 참고 : TI-STN-04-02-T/Case > Case 3

**2-2  항목 이름 열**
- 정의
  - CURECA 코드가 아닌 UI 표기 이름 노출

**3  우측 영역 (Depth 구조)**
- 정의
  - Depth 구조인 Code Type(Target Code)의 목록: 왼쪽 Products(1 Depth), 오른쪽 선택한 Product의 Target Codes(2 Depth)
- Default : 진입 시 첫 번째 Product 선택
- 정렬 : 두 목록 모두 이름 오름차순
- 노출 항목
  - Products 행의 {n} targets : 그 Product의 Target 수
  - Items : Products 목록에 보이는 Product 수 (검색하면 검색 결과 수)
- 동작
  - Product 클릭 시, 오른쪽에 그 Product의 Target Codes 노출
- 케이스 참고 : TI-STN-04-02-T/Case > Case 1

**4  수정 기능 - [Edit] 버튼**
- <span style="color:red">활성화 조건</span>
  - <span style="color:red">장비 통합 상태가 Not Initialized 또는 Ready일 때만 수정 · 저장 가능</span>
  - <span style="color:red">그 밖의 상태(Initializing, Running, Partial Running, Stopping, Paused, Error)에서는 [Edit] 버튼 비활성화 (Disabled)</span>
- 동작
  - [Edit] 클릭 시, 그 항목이 (4-1) Text Input으로 바뀌며 Edit 모드 진입
  - Done 클릭, Enter 입력, 다른 영역 클릭 시 입력값 확정 후 Edit 모드 종료
  - X 클릭 시, 확정 없이 Edit 모드 종료
  - 확정한 값은 [Save] 클릭 시 저장
  - 빈 값으로 확정하면 Default 값(처음 설치 시 CURECA가 관리하는 값)으로 바뀌어 저장
  - 다른 항목과 같은 LIS Code로 확정하면 Alert 노출 : Alert_052 (확정되지 않음)
  - 확정한 항목은 (4-2) 색으로 변경 내역 강조 (색은 UI에서 정함)
  - 이전 값과 같은 값으로 확정하면 변경 없음으로 보고 강조하지 않음
- 공통 UX 참고 : COMM-5-t
- 정책 참고 : POL-SYS-002

**5  [Save] 버튼**
- 활성화 조건
  - 최소 1건이라도 수정된 내역이 있으면 활성화
  - 수정된 내역이 없으면 비활성화
  - <span style="color:red">장비 통합 상태가 Not Initialized 또는 Ready일 때만 수정 · 저장 가능</span>
  - <span style="color:red">그 밖의 상태(Initializing, Running, Partial Running, Stopping, Paused, Error)에서는 [Save] 버튼 비활성화 (Disabled)</span>
- 동작
  - 클릭 시, Confirm 노출 : Confirm_010
  - 저장 완료 시 수정 내역이 반영되고 버튼은 비활성화로 전환
  - 수정 후 저장하지 않고 페이지 이동, 메뉴 변경, Interface Configuration 탭 이동 시 Confirm 노출 : Confirm_016 (수정 사항이 있을 때만)
- 목록을 스크롤해도 [Save] 영역은 늘 노출
- 공통 UX 참고 : COMM-5-c
- 정책 참고 : POL-SYS-002

## 케이스

### Case 1. Target Code 화면

- 디스크립션 번호 : 1, 1-1, 3
- 근거 (기존 원본 / 디스크립션 조건 / 요청자) : 기존 원본
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -

#### 1-1. Code Type에서 Target Code를 선택했을 때

### Case 2. Test Code 화면

- 디스크립션 번호 : 1, 2, 4
- 근거 (기존 원본 / 디스크립션 조건 / 요청자) : 기존 원본
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -

#### 2-1. Code Type에서 Test Code를 선택했을 때

### Case 3. 필터 화면

- 디스크립션 번호 : 2-1
- 근거 (기존 원본 / 디스크립션 조건 / 요청자) : 기존 원본
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -

#### 3-1. Target Code에서 Target을 검색했을 때

## Alert · Confirm · Toast

| 디스크립션 번호 | 종류 (Alert / Confirm / Toast) | 코드 | 언제 | 버튼 동작 |
| --- | --- | --- | --- | --- |
| 5 | Confirm | Confirm_010 | [Save] 버튼 클릭 시 | OK 선택 시 → 데이터 저장 & Alert_017 노출 / Close 선택 시 → 해당 Alert 닫힘 |
| 4 | Alert | Alert_052 | 다른 항목과 같은 LIS Code로 확정 시 | OK 선택 시 → 해당 Alert 닫힘 |
| 5 | Confirm | Confirm_016 | 수정 후 저장하지 않고 페이지 이동, 메뉴 변경, Interface Configuration 탭 이동 시 (수정 사항이 있을 때만) | Leave 선택 시 → 클릭한 메뉴로 이동 / Cancel 선택 시 → 해당 Alert 닫힘 |

## 화면 예시 글자

| 디스크립션 번호 | 요소 | 예시 값 | 기준 |
| --- | --- | --- | --- |
| 1-1 | Code Type 항목 수 | Sample Type Code 14 / Target Code 9 / Test Code 30 | `glossary/sample-types.csv` 14종 · `glossary/test-items.csv` Target Masking 가능 Y 9종 · 30종 |
| 2 | Sample Type 목록 (Sample Type Name / LIS Sample Type Code) | Aspirate / Asp · BAL / BAL · Cary-blair / Cary-blair · Cellpreserv / Cellpreserv (Edit 모드) · eNAT stool / eNAT_stool · Fecal swab / Fecal_swab · Raw stool / Raw_stool · Saliva / Saliva · Semen / Semen · Sputum / Sputum · Surepath / Surepath · Swab / Swab · Thinprep / Thinprep · Urine / Urine | `glossary/sample-types.csv` UI 표기 · 코드, LIS 코드는 기존 원본 14행 그대로 (`3543:567498`) |
| 2 | Items | 14 | `glossary/sample-types.csv` |
| Case 1 | Products 목록 | Allplex HPV28 28 targets · Anyplex II HPV HR 14 targets · GI-B1 7 targets · GI-B2 6 targets · GI-V 6 targets · PB 7 targets · RP1 7 targets · RP2 7 targets · RP3 5 targets, Products 9 | `glossary/test-items.csv` (Target Masking 가능 Y) |
| Case 1 | GI-B1 Target 목록 | 기존 원본 7행 그대로 (Aer · Cam · CdB · Sal · Sh/EI · Vib · Yer) | `glossary/test-items.csv`, 기존 원본 (`3543:568320`) |
| Case 2 | Test Code 목록 | 기존 원본 30행의 Product Name 그대로 (Allplex HPV HR … , Items 30) / LIS Test Code는 검사 항목 코드: HPVHR-HP72/73 · Allplex_HPV28 · HPV_HR · BV_plus · H_ClariR · M_AziR · M_MoxiR, 나머지는 이름 = 코드 | `glossary/test-items.csv` 검사 항목 코드 (Q4의 답), 기존 원본 (`3543:567542`) |
| Case 3 | 필터 결과 | 기존 원본 1행 그대로 (Aer, Items 1) | 기존 원본 (`3543:568577`) |

## 화면 표기 글자

| 화면 표기 글자 (영어) | 출처 | Language ID |
| --- | --- | --- |
| LIS Setting | 화면 제목 | LID-STN-193 |
| Interface Configuration | 탭 | LID-STN-194 |
| Code Mapping | 탭 | LID-STN-195 |
| Code Type | 화면 1 · 케이스 Case 1 · 2 · 3 | LID-STN-212 |
| Sample Type Code | 화면 1 · 화면 2 · 케이스 Case 1 · 2 · 3 | LID-STN-214 |
| Target Code | 화면 1 · 케이스 Case 1 · 3 | LID-STN-270 |
| Test Code | 화면 1 · 케이스 Case 2 | LID-STN-213 |
| Sample type or LIS code | 화면 2-1 | LID-STN-271 |
| No results found. | 디스크립션 2-1 | LID-STN-015 |
| Items | 화면 2 · 케이스 Case 1 · 2 · 3 (뒤에 수 14 · 7 · 30 · 1, Case 1 · 3 Products 목록 위 9) | LID-STN-006 |
| No. | 화면 2 · 케이스 Case 1 · 2 · 3 | LID-STN-146 |
| Sample Type Name | 화면 2 | LID-STN-216 |
| LIS Sample Type Code | 화면 2 | LID-STN-217 |
| Edit | 화면 4 · 케이스 Case 1 · 2 · 3 | LID-STN-017 |
| Done | 화면 4-1 · 케이스 Case 2 | LID-EVT-025 |
| Save | 화면 5 · 케이스 Case 1 · 2 · 3 | LID-STN-022 |
| Products | 케이스 Case 1 · 3 | LID-STN-273 |
| Product name or code | 케이스 Case 1 · 3 | LID-STN-275 |
| {n} targets | 케이스 Case 1 · 3 (n = 28 · 14 · 7 · 6 · 5) | LID-STN-277 |
| Target Codes | 케이스 Case 1 · 3 | LID-STN-274 |
| Target or LIS code | 케이스 Case 1 · 3 | LID-STN-276 |
| LIS Target Code | 케이스 Case 1 · 3 | LID-STN-278 |
| Test or LIS code | 케이스 Case 2 | LID-STN-272 |
| Product Name | 케이스 Case 2 | LID-STN-147 |
| LIS Test Code | 케이스 Case 2 | LID-STN-215 |
