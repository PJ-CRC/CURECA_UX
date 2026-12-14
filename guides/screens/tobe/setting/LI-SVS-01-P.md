---
cid: LI-SVS-01-P
pair_cid: TI-SVS-01-P
tl_relation: 기능 추가   # 동일 | 권한 차이 | 기능 추가 | 단독
title: Tube Setting Details
path: Setting > Tube Setting > Tube Setting Details
type: Popup         # Page | Popup | Tab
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
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5578-4144
---
# LI-SVS-01-P Tube Setting Details

- T/L 차이: L-IOS는 보기만(1 Row 선택 · 2-1 닫기). [Add] · [Delete] · [Modify]와 Modify 화면은 T-IOS(TI-SVS-01-P)에만 있음. 화면은 코드 칸 이름이 `LIS Tube Code`
- 호출하는 화면: 없음
- 호출되는 곳: [LI-SVS-01] 3-1 [상세 보기]
- 반영 대기 항목: `pending/open.md`에서 이 CID로 찾음
- 화면 변경 이력: `screen-history.md`의 이 CID 줄

## 디스크립션

**0  Tube Setting Details 화면**
- 화면 노출 경로
  - 목록에서 row 선택 시, View Popup 노출
- User Type : Service
- L-IOS Client Mode : Main Mode, Console Mode, MS Mode
- 정책 참고 : POL-TST-009, POL-ACC-001

**1  Sample Tube 설정 Row**
- 선택된 항목 활성화

**1-1  미선택 항목**
- 선택 시 아래 항목 반영
  - 선택한 row 활성화
  - 선택한 row에 따른 (2) 정보 변경 노출
  - 이전 선택한 row 활성화 X

**2  <span style="color:red">Tube Setting Details</span>**
- 노출 : 목록 항목 선택 시 해당 정보 노출
- <span style="color:red">필수 항목 : System Code, Name, Socket Type의 Group · No.</span>
- 정책 참고 : POL-TST-009

**2-1  [닫기] 버튼**
- 선택 시 <span style="color:red">Tube Setting Details</span> Popup 닫힘

## 케이스

없음

## Alert · Confirm · Toast

| 디스크립션 번호 | 종류 (Alert / Confirm / Toast) | 코드 | 언제 | 버튼 동작 |
| --- | --- | --- | --- | --- |
| - | - | - | 없음 | - |

## 화면 예시 글자

| 디스크립션 번호 | 요소 | 예시 값 | 기준 |
| --- | --- | --- | --- |
| 0 | 화면 제목 · 검색 영역 · Items | Tube Setting / LIS Code (Enter LIS code) · System Code (Enter system code) / Items 100 | 기존 원본 (`Tube Setting_asis` LI-SVS-01-P `3543:619556`) |
| 1 | 목록 10행 (왼쪽, 줄어든 목록) | 기존 원본 10행 그대로 / 10행 System Code SYS-010, 3행 선택 | 기존 원본 (`3543:619556`, 10행 SYS-0010 오타 고침). 개수 = 기존 원본 10행 |
| 2 | Code Info | System Code SYS-001 · LIS Tube Code LIS-001 | 기존 원본 (`3543:619556`) |
| 2 | Tube Info | Name Tube 3 · Manufacturer - · Model - · Catalog No. - · Height (mm) 100.000 · Cap Diameter (mm) 13.000 · Body Diameter (mm) 13.000 · Bottom Type Flat | 기존 원본 (`3543:619556`, 치수 필수 표시는 뺌 C7) |
| 2 | Socket Type | 배지 G14 · Group Socket G10 · No. 4 | 기존 원본 (`3543:619556`) |
| 2 | Sample Type | Type Swab | 기존 원본 (`3543:619556`, Type 필수 표시는 뺌 C1) |
| 2 | Notes | Typing test · 0 / 200 Characters | 기존 원본 (`3543:619556`) |

## 화면 표기 글자

| 화면 표기 글자 (영어) | 출처 | Language ID |
| --- | --- | --- |
| Tube Setting | 화면 제목 | LID-STN-320 |
| LIS Code | 화면 검색 영역 · 화면 목록 | LID-STN-321 |
| Enter LIS code | 화면 검색 영역 | LID-STN-322 |
| System Code | 화면 검색 영역 · 화면 목록 · 화면 2 | LID-STN-323 |
| Enter system code | 화면 검색 영역 | LID-STN-324 |
| Reset | 화면 검색 영역 | LID-EVT-022 |
| Search | 화면 검색 영역 | LID-STN-016 |
| Items | 화면 목록 | LID-STN-006 |
| Tube Name | 화면 목록 | LID-STN-325 |
| Socket Type | 화면 목록 · 화면 2 | LID-STN-326 |
| Height (mm) | 화면 목록 · 화면 2 | LID-STN-327 |
| Cap Diameter (mm) | 화면 목록 · 화면 2 | LID-STN-328 |
| Body Diameter (mm) | 화면 목록 · 화면 2 | LID-STN-329 |
| Modified Date/Time | 화면 목록 | LID-STN-010 |
| Details | 화면 목록 | LID-STN-012 |
| Tube Setting Details | 화면 2 | LID-STN-332 |
| Code Info | 화면 2 | LID-STN-333 |
| LIS Tube Code | 화면 2 | LID-STN-494 |
| Tube Info | 화면 2 | LID-STN-334 |
| Name | 화면 2 | LID-STN-046 |
| Manufacturer | 화면 2 | LID-STN-335 |
| Model | 화면 2 | LID-STN-336 |
| Catalog No. | 화면 2 | LID-STN-337 |
| Bottom Type | 화면 2 | LID-STN-338 |
| Group | 화면 2 | LID-INF-033 |
| No. | 화면 2 | LID-STN-146 |
| Sample Type | 화면 2 | LID-STN-023 |
| Type | 화면 2 | LID-EVT-004 |
| Notes | 화면 2 | LID-EVT-033 |
| Characters | 화면 2 (0 / 200 Characters의 Characters) | LID-EVT-035 |
| None | 화면 2 (Bottom Type · No. 값, 저장된 값이 보임) | LID-STN-268 |
| Flat | 화면 2 | LID-STN-339 |
| Round (U-bottom) | 화면 2 (Bottom Type 값, 저장된 값이 보임) | LID-STN-340 |
| Conical (V-bottom) | 화면 2 (Bottom Type 값, 저장된 값이 보임) | LID-STN-341 |
| Skirted Conical | 화면 2 (Bottom Type 값, 저장된 값이 보임) | LID-STN-342 |
| Custom | 화면 2 (Bottom Type 값, 저장된 값이 보임) | LID-STN-343 |
| Socket G{n} | 화면 2 (n = 10 · 20 · 30 · 40 · 50) | LID-STN-497 |
