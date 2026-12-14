---
cid: LI-SPT-03
pair_cid: TI-SPT-03
tl_relation: 동일
title: PCR Plate
path: Sample Tracking > PCR Plate
type: Page
version: 2.1.11
date: 2026.10.08
author: 정다예
client_mode: [Main Mode, Console Mode, MS Mode]
user_type: [Service, Admin, User]
policies: [POL-SMP-002, POL-SMP-005, POL-SMP-010, POL-COM-006]
basis: 2026-12-09 09:51 · history 94f96f347
basis_versions:
  rules: CURECA 작업규칙 @2026-12-07 13:28
  policy: 정책서 @2026-12-08 18:43
  glossary: 기준데이터 @2026-12-08 18:46
  screens: 화면 정의서 @2026-12-09 09:43
  common_ux: Common UX (common-ux/comm-index.md) @2026-12-07 16:09
source: tobe
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5482-867
---
# LI-SPT-03 PCR Plate

- T/L 차이: 3 [Export] 저장 방법(L은 경로 저장 · USB 저장 Popup, T는 웹 브라우저 다운로드)이 다르고, L은 노출 개수 Dropdown이 없음(노출 개수 고정). 화면 글자는 GNB · LNB와 노출 개수 Dropdown만 다름
- 호출하는 화면: [LI-SPT-03-01] PCR Plate Details (2 행 클릭), COMM-5-m(2/4) Export Popup (3 [Export])
- 호출되는 곳: LNB > Sample Tracking > PCR Plate
- 반영 대기 항목: `pending/open.md`에서 이 CID로 찾음
- 화면 변경 이력: `screen-history.md`의 이 CID 줄

## 디스크립션

**0  PCR Plate 화면**
- 정의
  - PCR Plate 단위의 검사 진행 정보
  - Plate 단위로 리스트 노출
- 동작
  - 리스트 영역 선택 시, 기존 리스트 영역이 좌측으로 축소되며 우측에서 상세 페이지가 밀고 나오며 노출
- User Type : Service, Admin, User
- L-IOS Client Mode : Main Mode, Console Mode, MS Mode

**1  검색 영역**
- 검색 조건에 따라 리스트 내 데이터를 필터링하여 조회하는 영역
- <span style="color:red">조회 조건이 3개로 [Reset] 버튼 제공</span>
  - <span style="color:red">[Reset] : 조회 조건을 Default로 초기화</span>
  - <span style="color:red">[Search] : 입력 · 선택한 조회 조건으로 리스트 조회</span>
- 공통 UX 참고 : COMM-5-p

**1-1  Plate ID(Text Input)**
- 기능 : Plate ID를 입력하여 데이터 조회
- 동작
  - 하위 리스트 내 Plate ID 컬럼 대상으로 입력
  - 입력한 텍스트가 DB와 완전 일치하는 항목만 리스트에 노출
  - 영문 입력 시 대소문자를 구분하지 않음

**1-2  Status(Dropdown)**
- 기능
  - 검사 상태를 단일 선택하여 데이터 조회
- 공통 UX 참고 : COMM-5-h
- Default : All
- 드롭다운 리스트 항목
  - All, <span style="color:red">~~Not Tested,~~</span> Running, Completed, Failed
- 정책 참고 : POL-SMP-010

**1-3  Date(Cascading Dropdown)**
- 기능
  - 조회 기준(일자 유형)을 먼저 선택하고, 특정 일자 및 기간 설정하여 데이터 조회
- 공통 UX 참고 : COMM-5-h, COMM-5-d
  - 일자 유형[좌] : 조회하고 싶은 일자 유형 선택
  - 특정 일자 및 기간[우] : 선택 유형에 대한 일자 및 기간 설정
  - 단, 오늘 기준 미래일자는 선택 불가
- Default
  - 일자 유형[좌] : <span style="color:red">Start Date</span>
  - 특정 일자 및 기간[우] : 시작일-7일 전 ~ 종료일-Today
- 드롭다운 리스트 항목
  - Start Date, End Date

**2  Plate 리스트**
- 정의 : PCR Plate별 검사 정보 리스트
- <span style="color:red">Items : 조회된 Plate 개수 표기</span>
- <span style="color:red">데이터가 없을 경우 헤더는 유지하고 리스트 영역에 안내 문구 노출</span>
  - <span style="color:red">No results found.</span>
- 정렬
  - Default : Start Date/Time 기준 내림차순
- 동작
  - 특정 Plate 행 클릭 시 Plate 상세 노출 : <span style="color:red">LI-SPT-03-01</span>
- 공통 UX 참고 : COMM-5-g, COMM-5-r

**2-1  리스트 노출 항목**
- Plate ID
  - PCR Setup 단계에서 찍힌 PCR Plate 정보
- <span style="color:red">Sample</span>(Total / STAT)
  - 상위 Plate에 분주된 <span style="color:red">Sample</span> 단위 개수 및 <span style="color:red">STAT</span> 개수
- Progress
  - 전체 검사 프로세스 대비 단계별 진행 현황 정보
  - 상태 값 : COMM-4-a
- Status
  - <span style="color:red">Plate 상태 정보 (Running, Completed, Failed)</span>
  - 상태 값 : COMM-4-a
- Start Date/Time
  - <span style="color:red">PCR Setup Module이 PCR Plate를 넘겨받아 그 Barcode를 읽은 시점</span>
- End Date/Time
  - <span style="color:red">PCR 단계 작업이 끝나 PCR Plate가 Universal PCR Module에서 나온 시점</span>
- <span style="color:red">Details</span>
  - <span style="color:red">클릭 시 Plate 상세 노출 : LI-SPT-03-01</span>
- 정책 참고 : POL-SMP-002, POL-SMP-005, POL-SMP-010

**2-2  Progress 상태 정보(Tooltip)**
- 공통 UX 참고 : COMM-5-v
- 케이스 참고 : <span style="color:red">LI-SPT-03/Case</span> > Case 1

**3  [Export] 버튼**
- <span style="color:red">리스트에 노출된 전체 목록을 .csv 파일로 저장</span>
- 버튼 선택 시, <span style="color:red">경로 저장 · USB 저장을 고르는 Popup 노출 : COMM-5-m(2/4)</span>
  - <span style="color:red">기본 경로는 System Setting의 Export / Import Location</span>
- 정책 참고 : POL-COM-006

**4  페이지네이션**
- <span style="color:red">유형 : Number Pagination</span>
- 공통 UX 참고 : COMM-5-l

## 케이스

### Case 1. Progress 상태 정보 Tooltip

- 디스크립션 번호 : 2-2
- 근거 (기존 원본 / 디스크립션 조건 / 요청자) : 기존 원본
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -
- 설명 (노란 띠 없음, 초록 띠 아래 설명 글. 조각에 번호 표시 없음 - 기존 원본 케이스 패널에 디스크립션 없음)
  - Sample 또는 Plate 단위의 항목이 각 단계에 진입하여 검사 전 해당 단계 <span style="color:red">Module</span>에서 <span style="color:red">Barcode</span> 찍히는 순간 색상 채워짐

## Alert · Confirm · Toast

| 디스크립션 번호 | 종류 (Alert / Confirm / Toast) | 코드 | 언제 | 버튼 동작 |
| --- | --- | --- | --- | --- |
| (없음) | | | | |

## 화면 예시 글자

| 디스크립션 번호 | 요소 | 예시 값 | 기준 |
| --- | --- | --- | --- |
| 1-2 | Status 선택값 | All | 기존 원본 (asis LI-SPT-03 `3543:270296`) |
| 1-3 | Date 일자 유형 · 기간 | Start Date / 2026-03-05 ~ 2026-03-11 | 기존 원본 (같은 곳) |
| 2 | Items | 486 | 기존 원본 (같은 곳) |
| 2 | Plate 리스트 10행 | 기존 원본 10행 / Plate ID PL0006001 ~ PL0006010 (1 ~ 10행 차례로), 1행 Sample Total 88 · STAT 13 | 기존 원본 (같은 곳 리스트 행: Product 값 · Progress · Status · 일시는 그대로. 단 1행 Product Total은 Details Plate Info와 같은 Plate라 87 → 88 (C31), 1행 STAT도 Plate Info와 같게 21 → 13 (Q4의 답 · C32)). Plate ID는 반영 대기 TI-SPT-03-R03 값을 L도 같게(뒤 단계용 확인 항목 7). 행 수 = Common UX COMM-5-g Type 1 노출 개수 10(L-IOS 고정). Status는 `glossary/status-values.csv` Plate 상태 |
| 4 | 페이지네이션 | 1 ~ 10 | 기존 원본 (같은 곳 `Page number`) |

## 화면 표기 글자

| 화면 표기 글자 (영어) | 출처 | Language ID |
| --- | --- | --- |
| PCR Plate | 화면 제목 | LID-SPT-031 |
| Plate ID | 화면 1-1 · 화면 2-1 | LID-SPT-021 |
| Status | 화면 1-2 · 화면 2-1 | LID-SPT-002 |
| All | 화면 1-2 · 디스크립션 1-2 | LID-EVT-003 |
| Running | 디스크립션 1-2 · 화면 2-1 | LID-TMG-038 |
| Completed | 디스크립션 1-2 · 화면 2-1 | LID-TMG-039 |
| Failed | 디스크립션 1-2 · 화면 2-1 | LID-DAS-018 |
| Date | 화면 1-3 | LID-TMG-002 |
| Start Date | 화면 1-3 · 디스크립션 1-3 | LID-SPT-037 |
| End Date | 디스크립션 1-3 | LID-SPT-038 |
| Reset | 화면 1 | LID-EVT-022 |
| Search | 화면 1 | LID-STN-016 |
| Items | 화면 2 | LID-STN-006 |
| No results found. | 디스크립션 2 | LID-STN-015 |
| Export | 화면 3 | LID-EVT-023 |
| Choose where you want to save your file. | 디스크립션 3 (COMM-5-m(2/4) Popup 서브 문구, 반영 대기 LI-SPT-03-R07) | LID-TMG-019 |
| Select Export Destination | 디스크립션 3 (COMM-5-m(2/4) Popup 타이틀) | LID-TMG-018 |
| USB Drive | 디스크립션 3 (COMM-5-m(2/4) Popup 옵션) | LID-TMG-014 |
| Saves to the connected USB drive. | 디스크립션 3 (COMM-5-m(2/4) Popup USB Drive 옵션 설명) | LID-TMG-020 |
| Configured Drive | 디스크립션 3 (COMM-5-m(2/4) Popup 옵션) | LID-TMG-016 |
| Saves to the path set in System Settings. | 디스크립션 3 (COMM-5-m(2/4) Popup Configured Drive 옵션 설명) | LID-TMG-021 |
| Sample | 화면 2-1 | LID-SPT-022 |
| Total | 화면 2-1 | LID-SPT-023 |
| STAT | 화면 2-1 | LID-RUN-024 |
| Progress | 화면 2-1 | LID-SPT-003 |
| Start Date/Time | 화면 2-1 | LID-TMG-004 |
| End Date/Time | 화면 2-1 | LID-TMG-005 |
| Details | 화면 2-1 | LID-STN-012 |
| Progress Status | 케이스 Case 1 | LID-SPT-004 |
| PCR Setup | 케이스 Case 1 | LID-SPT-026 |
| Plate Sealing | 케이스 Case 1 | LID-SPT-032 |
| PCR | 케이스 Case 1 | LID-SPT-033 |
