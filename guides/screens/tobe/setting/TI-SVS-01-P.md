---
cid: TI-SVS-01-P
pair_cid: LI-SVS-01-P
tl_relation: 기능 추가   # 동일 | 권한 차이 | 기능 추가 | 단독
title: Tube Setting Details
path: Setting > Tube Setting > Tube Setting Details
type: Popup         # Page | Popup | Tab
version: 2.1.01
date: 2026.08.07
author: BREX
client_mode: []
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
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5567-364
---
# TI-SVS-01-P Tube Setting Details

- T/L 차이: T-IOS에만 [Add] · [Delete] · [Modify]와 Modify 화면이 있음. L-IOS(LI-SVS-01-P)는 보기만(Row 선택 · 닫기). 상세 코드 칸 이름은 T · L 모두 `LIS Tube Code`(2026-12-09 Q2 답)
- 기획 프레임이 2개입니다: 보기(디스크립션 0 ~ 5)와 Modify(디스크립션 0 ~ 6). asis(`3543:618372` · `3543:618663`)와 같게 두 프레임을 차례로 둡니다.
- 호출하는 화면: Confirm_036 (보기 4 [Delete]), Confirm_012 (Modify 1 이탈 · 5 [Cancel]), Confirm_010 · Alert_058 (Modify 6 [Save])
- 호출되는 곳: [TI-SVS-01] 3 [Add] · 4-1 [상세 보기]
- 반영 대기 항목: `pending/open.md`에서 이 CID로 찾음 (TI-SVS-01-P-R01, 이번 작업에서 반영 중)
- 화면 변경 이력: `screen-history.md`의 이 CID 줄

## 디스크립션

보기 프레임

**0  Tube Setting Details 화면**
- 화면 노출 경로
  - 목록에서 row 선택 시, View Popup 노출
- User Type : Service
- 정책 참고 : POL-TST-009, POL-ACC-001

**1  [Add] 버튼**
- 선택 시 목록 최상단 빈 row 생성 & 활성화
  - Modify Popup 화면 참고

**2  Sample Tube 설정 Row**
- 선택된 항목 활성화

**2-1  미선택 항목**
- 선택 시 아래 항목 반영
  - 선택한 row 활성화
  - 선택한 row에 따른 (3) 정보 변경 노출
  - 이전 선택한 row 활성화 X

**3  <span style="color:red">Tube Setting Details</span>**
- 노출 : 목록 항목 선택 시 해당 정보 노출
- 출력 : Modify Popup에서 저장 완료된 입력 값 출력

**3-1  [닫기] 버튼**
- 선택 시 <span style="color:red">Tube Setting Details</span> Popup 닫힘

**4  [Delete] 버튼**
- Default : 활성화
- 선택 시 Confirm 노출 : <span style="color:red">Confirm_036</span>
- 삭제 완료 Case
  - 항목 없음 : TI-SVS-01 빈 목록 노출
  - 항목 N개 존재 : 삭제한 row 바로 아래 항목 활성화 & Details 노출
- 케이스 참고 : TI-SVS-01/Case > Case 1

**5  [Modify] 버튼**
- 선택 시 Modify 화면으로 전환

Modify 프레임

**0  Tube Setting Details 화면**
- 화면 노출 경로
  - [Add] 버튼 선택 or View Popup에서 [Modify] 버튼 선택 시, 노출
- User Type : Service
- 정책 참고 : POL-TST-009, POL-ACC-001

**1  <span style="color:red">Tube Setting Details</span>**
- 신규 생성 or 편집 화면 이탈 정의
  - Details 입력 값 & [Save] 버튼 외, 모두 해당
  - 선택 시 Confirm 노출 : Confirm_012
    - 기존 데이터 유지 & 화면 이탈

**2  Height / Cap Diameter / Body Diameter**
- 필드 정의 : <span style="color:red">0보다 큰</span> 숫자만 입력 가능
- 출력 : View 화면에서 소수점 셋째 자리까지 노출<span style="color:red">, 넷째 자리부터 버림</span>
  - ex 1) 15.12345 입력 시, ‘15.123’으로 출력
- 정책 참고 : POL-TST-009

**2-1  Bottom Type**
- 노출 : Tube Specification DB의 Bottom Type 값 모두 노출
- 출력
  - None
  - Flat
  - Round (U-bottom)
  - Conical (V-bottom)
  - Skirted Conical
  - Custom

**3  Socket Type**
- Group 항목
  - 노출 : Socket Type DB의 Group 값 모두 노출
  - 출력 : Socket G10~G50 출력 (10단위)
  - Default : Socket G10
- No. 항목
  - 노출 : Socket Type DB의 No. 값 모두 노출
  - 출력 : None, 1~9 출력
  - Default : None

**3-1  Socket Type 설정 완료 배지**
- 출력 : ‘Group’의 십의 자리 & ‘No.’의 일의 자리 합산 값 출력
  - ex 1) ‘Group’=Socket G10 & ‘No.’=None인 경우, G10 출력
  - ex 2) ‘Group’=Socket G30 & ‘No.’=3인 경우, G33 출력

**4  Sample Type**
- 노출 : Sample Type DB의 Type 값 모두 노출
  - Sample Type : <span style="color:red">None</span> / Swab / Aspirate / BAL / Saliva / Sputum / <span style="color:red">Raw stool</span> / Cary-blair / <span style="color:red">eNAT stool</span> / <span style="color:red">Fecal swab</span> / Thinprep / Surepath / Cellpreserv / Urine / Semen
- Default : <span style="color:red">None</span>
- <span style="color:red">선택 입력 (필수 아님)</span>
- 정책 참고 : POL-TST-009

**5  [Cancel] 버튼**
- 선택 시 Confirm 노출 : Confirm_012
  - (1) 이탈 정의에 따름

**6  [Save] 버튼**
- Default : 비활성화
- 활성화 조건 : 필수 항목 <span style="color:red">(System Code, Name, Socket Type의 Group · No.)</span> 모두 입력 시, 활성화
- 선택 시 Confirm 노출 : Confirm_010
  - <span style="color:red">System Code 또는 입력한 LIS Tube Code가 다른 Tube와 같으면 저장하지 않음</span>
    - <span style="color:red">Alert 노출 : Alert_058</span>
  - 저장 완료 Case) View 화면으로 전환
  - 신규 생성 Case) 아래 정의에 따름
    - 신규 Row 목록 최상단 노출 & 활성화
    - 우측 상세 정보 내, 신규 row 정보 출력
- 케이스 참고 : TI-SVS-01-P/Case > Case 1
- 정책 참고 : POL-TST-009

## 케이스

### Case 1. Sample Tube 추가 시, 화면 Case

- 디스크립션 번호 : Modify 6
- 근거 (기존 원본 / 디스크립션 조건 / 요청자 / 기준 화면) : 기존 원본 (`TI-SVS-01-P / 세부정의` `3543:619002`)
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -

#### 1-1. [Add]로 새 Tube 저장

- 신규 Row 목록 최상단 노출 & 활성화, 우측 상세 정보에 신규 row 정보 출력

## Alert · Confirm · Toast

| 디스크립션 번호 | 종류 (Alert / Confirm / Toast) | 코드 | 언제 | 버튼 동작 |
| --- | --- | --- | --- | --- |
| 보기 4 | Confirm | Confirm_036 | [Delete] 버튼 선택 시 | Delete 선택 시 → 선택한 항목 삭제 / Cancel 선택 시 → 해당 Confirm 닫힘, 선택 유지 |
| Modify 1 · 5 | Confirm | Confirm_012 | 신규 생성 · 편집 화면 이탈, [Cancel] 버튼 선택 시 | Continue 선택 시 → 데이터 유지 & Alert_019 / Close 선택 시 → 해당 Alert 닫힘 |
| Modify 6 | Confirm | Confirm_010 | [Save] 버튼 선택 시 | OK 선택 시 → 데이터 저장 & Alert_017 노출 / Close 선택 시 → 해당 Alert 닫힘 |
| Modify 6 | Alert | Alert_058 | 저장 시 System Code 또는 입력한 LIS Tube Code가 다른 Tube와 같을 때 | OK 선택 시 → 해당 Alert 닫힘, 저장하지 않음, 입력 값 유지 |

## 화면 예시 글자

| 디스크립션 번호 | 요소 | 예시 값 | 기준 |
| --- | --- | --- | --- |
| 0 | 화면 제목 · 검색 영역 · Items | Tube Setting / LIS Code (Enter LIS code) · System Code (Enter system code) / 10 of 100 Items | 기존 원본 (`Tube Setting_asis` TI-SVS-01-P 보기 `3543:618372` · Modify `3543:618663`) |
| 보기 2 | 목록 10행 (왼쪽, 줄어든 목록) | 기존 원본 10행 그대로 / 10행 System Code SYS-010, 3행 선택 | 기존 원본 (`3543:618372`, 10행 SYS-0010 오타 고침). 개수 = 기존 원본 10행 |
| 보기 3 | Code Info | System Code SYS-001 · LIS Tube Code LIS-001 | 기존 원본 (`3543:618372`), 칸 이름은 Q2 답 |
| 보기 3 | Tube Info | Name Tube 3 · Manufacturer - · Model - · Catalog No. - · Height (mm) 100.000 · Cap Diameter (mm) 13.000 · Body Diameter (mm) 13.000 · Bottom Type Flat | 기존 원본 (`3543:618372`) |
| 보기 3 | Socket Type | 배지 G14 · Group Socket G10 · No. 4 | 기존 원본 (`3543:618372`) |
| 보기 3 | Sample Type | Swab | 기존 원본 (`3543:618372`, glossary/sample-types.csv UI 표기) |
| 보기 3 | Notes | Typing test · 0 / 200 Characters | 기존 원본 (`3543:618372`) |
| Modify 2 | 목록 10행 (왼쪽) | 기존 원본 10행 그대로 / 10행 System Code SYS-010 | 기존 원본 (`3543:618663`, 10행 SYS-0010 오타 고침) |
| Modify 1 ~ 4 | 입력란 Placeholder | Enter system code · Enter LIS code · Enter name · Enter manufacturer · Enter model · Enter catalog no. · Enter height · Enter diameter (Cap · Body) · Enter notes | 기존 원본 (`3543:618663`), Placeholder 공통 글자 규칙 |
| Modify 2-1 · 3 · 3-1 | Bottom Type · Group · No. · 배지 | None · Socket G10 · None · G10 | 기존 원본 (`3543:618663`), Default (디스크립션 3) |
| Modify 4 | Sample Type | None | 디스크립션 4 Default (POL-TST-009 규칙 4, 변경 확인 C1) |
| Case 1-1 | 새 행 · 상세 | 기존 원본 케이스 그대로 (Test Tube · SYS-001 · LIS-001 · Socket 11 …) | 기존 원본 케이스 (`3543:619002`) |

## 화면 표기 글자

| 화면 표기 글자 (영어) | 출처 | Language ID |
| --- | --- | --- |
| Tube Setting | 화면 제목 | LID-STN-320 |
| LIS Code | 화면 검색 영역 · 화면 목록 | LID-STN-321 |
| LIS Tube Code | 화면 3 · 화면 Modify 1 | LID-STN-494 |
| Enter LIS code | 화면 검색 영역 · 화면 Modify 1 | LID-STN-322 |
| System Code | 화면 검색 영역 · 화면 목록 · 화면 3 · 화면 Modify 1 | LID-STN-323 |
| Enter system code | 화면 검색 영역 · 화면 Modify 1 | LID-STN-324 |
| Reset | 화면 검색 영역 | LID-EVT-022 |
| Search | 화면 검색 영역 | LID-STN-016 |
| Items | 화면 목록 | LID-STN-006 |
| Add | 화면 1 | LID-STN-042 |
| Tube Name | 화면 목록 | LID-STN-325 |
| Socket Type | 화면 목록 · 화면 3 · 화면 Modify 3 | LID-STN-326 |
| Height (mm) | 화면 목록 · 화면 3 · 화면 Modify 2 | LID-STN-327 |
| Cap Diameter (mm) | 화면 목록 · 화면 3 · 화면 Modify 2 | LID-STN-328 |
| Body Diameter (mm) | 화면 목록 · 화면 3 · 화면 Modify 2 | LID-STN-329 |
| Modified Date/Time | 화면 목록 | LID-STN-010 |
| Details | 화면 목록 | LID-STN-012 |
| Tube Setting Details | 화면 3 · 화면 Modify 1 | LID-STN-332 |
| Code Info | 화면 3 · 화면 Modify 1 | LID-STN-333 |
| Tube Info | 화면 3 · 화면 Modify 2 | LID-STN-334 |
| Name | 화면 3 · 화면 Modify 2 | LID-STN-046 |
| Manufacturer | 화면 3 · 화면 Modify 2 | LID-STN-335 |
| Model | 화면 3 · 화면 Modify 2 | LID-STN-336 |
| Catalog No. | 화면 3 · 화면 Modify 2 | LID-STN-337 |
| Bottom Type | 화면 3 · 화면 Modify 2-1 | LID-STN-338 |
| Group | 화면 3 · 화면 Modify 3 | LID-INF-033 |
| No. | 화면 3 · 화면 Modify 3 | LID-STN-146 |
| Sample Type | 화면 3 · 화면 Modify 4 | LID-STN-023 |
| Type | 화면 3 · 화면 Modify 4 | LID-EVT-004 |
| Notes | 화면 3 · 화면 Modify | LID-EVT-033 |
| Characters | 화면 3 · 화면 Modify (0 / 200 Characters의 Characters) | LID-EVT-035 |
| Enter name | 화면 Modify 2 | LID-STN-345 |
| Enter manufacturer | 화면 Modify 2 | LID-STN-346 |
| Enter model | 화면 Modify 2 | LID-STN-347 |
| Enter catalog no. | 화면 Modify 2 | LID-STN-348 |
| Enter height | 화면 Modify 2 | LID-STN-349 |
| Enter diameter | 화면 Modify 2 (Cap Diameter · Body Diameter 두 칸) | LID-STN-350 |
| Enter notes | 화면 Modify | LID-STN-351 |
| Delete | 화면 4 | LID-STN-019 |
| Modify | 화면 5 | LID-STN-041 |
| Cancel | 화면 Modify 5 | LID-STN-021 |
| Save | 화면 Modify 6 | LID-STN-022 |
| None | 화면 Modify 2-1 · 화면 Modify 3 · 화면 Modify 4 · 디스크립션 Modify 2-1 · 디스크립션 Modify 3 · 디스크립션 Modify 4 | LID-STN-268 |
| Flat | 화면 3 · 디스크립션 Modify 2-1 | LID-STN-339 |
| Round (U-bottom) | 디스크립션 Modify 2-1 | LID-STN-340 |
| Conical (V-bottom) | 디스크립션 Modify 2-1 | LID-STN-341 |
| Skirted Conical | 디스크립션 Modify 2-1 | LID-STN-342 |
| Custom | 디스크립션 Modify 2-1 | LID-STN-343 |
| Socket G{n} | 화면 3 · 화면 Modify 3 · 디스크립션 Modify 3 (n = 10 · 20 · 30 · 40 · 50) | LID-STN-497 |
