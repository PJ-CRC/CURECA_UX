---
cid: TI-INF-03-01
pair_cid:
tl_relation: 단독
title: Run Report
path: Information > Run Report
type: Page
version: 2.1.14
date: 2026.10.30
author: 정다예
client_mode: []
user_type: [Service, Admin, User]
policies: [POL-SMP-004, POL-SMP-002, POL-COM-006]
basis: 2026-12-09 15:45 · history a5c0e57dd
basis_versions:
  rules: CURECA 작업규칙 @2026-12-07 13:28
  policy: 정책서 @2026-12-09 15:12
  glossary: 기준데이터 @2026-12-09 15:12
  screens: 화면 정의서 @2026-12-09 15:43
  common_ux: Common UX (common-ux/comm-index.md) @2026-12-09 14:23
source: tobe
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5370-6
---
# TI-INF-03-01 Run Report

- T/L 차이: T-IOS 단독 (IA에 L 짝 없음)
- 호출하는 화면: [TI-INF-03-02] Run Report Details ((2-2) [View] → 브라우저 새 탭)
- 호출되는 곳: LNB > Information > Run Report
- 반영 대기 항목: `pending/open.md`에서 이 CID로 찾음
- 화면 변경 이력: `screen-history.md`의 이 CID 줄

## 디스크립션

**0  Run Report 화면**
- 정의
  - Batch 단위로 생성되는 <span style="color:red">리포트</span> 확인 화면
- User Type : <span style="color:red">Service, Admin, User</span>
- 정책 참고 : POL-SMP-004

**1  검색 영역**
- 검색 조건에 따라 리스트 내 데이터를 필터링하여 조회하는 영역
- 공통 UX 참고 : COMM-5-p

**1-1  Report ID, Batch ID, Run by(Text Input)**
- 기능
  - 리포트 ID, Batch ID, <span style="color:red">실행한 User ID(Run by)</span>를 입력하여 데이터 조회
- 동작
  - 하위 리스트 내 Report ID, Batch ID, Run by 컬럼 대상으로 입력
  - 입력한 텍스트가 DB와 완전 일치하는 항목만 리스트에 노출
  - 영문 입력 시 대소문자를 구분하지 않음

**1-2  End Status(Dropdown)**
- 기능
  - <span style="color:red">검사 배치 완료 상태</span>를 단일 선택하여 데이터 조회
- Default : All
- 드롭다운 리스트 항목
  - All, Completed, Failed, Not Tested, Partially Completed, Stopped
- 공통 UX 참고 : COMM-5-h
- 정책 참고 : POL-SMP-004

**1-3  Generated Date**
- 기능
  - 특정 일자 및 기간 설정하여 데이터 조회
- Default
  - 시작일-7일 전 ~ 종료일-Today
  - 단, 오늘 기준 미래일자는 선택 불가
  - 최대 1년까지 선택 가능
- 공통 UX 참고 : COMM-5-d

**<span style="color:red">1-4  [Reset] 버튼</span>**
- <span style="color:red">정의</span>
  - <span style="color:red">검색 영역의 조회 조건을 Default로 초기화하는 버튼</span>
- <span style="color:red">공통 UX 참고 : COMM-5-p</span>

**<span style="color:red">1-5  [Search] 버튼</span>**
- <span style="color:red">정의</span>
  - <span style="color:red">입력 · 선택한 조회 조건으로 리스트 데이터를 조회하는 버튼</span>
- <span style="color:red">공통 UX 참고 : COMM-5-p</span>

**2  Report 리스트**
- 정의 : Run Start 기준으로 생성되는 Batch 단위 리포트 리스트
- 정렬
  - Default : Generated Date/Time 기준 최신순(내림차순)
- <span style="color:red">노출 개수 : Items 오른쪽 노출 개수 Dropdown에서 선택 (Default 10 items)</span>
- <span style="color:red">검색 결과가 없을 시 머리 줄은 유지하고 목록 영역에 안내 문구 노출 : No results found.</span>
- 공통 UX 참고 : COMM-5-g

**2-1  리스트 노출 항목**
- <span style="color:red">체크박스</span>
  - <span style="color:red">[Download] 대상 리포트 선택, 머리 줄 체크박스 선택 시 목록 전체 선택</span>
  - <span style="color:red">공통 UX 참고 : COMM-5-q</span>
- Report ID
  - 리포트 생성 시 시스템에서 자동 부여되는 고유 식별자
- Batch ID
  - Batch 생성 시 부여되는 고유 ID
  - Test Status 메뉴의 Batch Card ID와 동일
- Run by
  - 해당 Batch를 실행한 사용자의 User ID
  - <span style="color:red">Run 또는 Quick Start에서</span> [Run Start]를 실행한 계정
- End Status
  - Batch 최종 종료 상태 정보
  - 공통 UX 참고 : COMM-4-a
- Generated Date/Time
  - <span style="color:red">배치 종료 후 리포트가 생성된 일시</span>
  - 노출 형태 : YYYY-MM-DD HH:mm:ss
- Details
  - [View] 버튼 열의 제목
- 정책 참고 : POL-SMP-004, POL-SMP-002

**2-2  [View] 버튼**
- 정의
  - 생성된 리포트 문서를 브라우저 내장 PDF 뷰어를 통해 열람할 수 있는 기능 버튼
- 동작
  - <span style="color:red">선택 시 브라우저 새 탭(_blank)으로 Run Report Details 노출 : TI-INF-03-02</span>
  - <span style="color:red">리포트 문서를 브라우저 내장 PDF 뷰어로 보여 줌</span>

**2-3  [Download] 버튼**
- 정의
  - 선택된 리포트 파일을 로컬 PC로 다운로드하는 기능 버튼
- Default : 비활성화 상태
- 활성화 조건
  - 리스트 내 체크박스가 1개 이상 선택된 경우 즉시 활성화
- 동작
  - 단일 선택 (1개)
    - 해당 리포트 파일 1건 즉시 다운로드
  - 다중 선택 (N개)
    - 선택된 각 리포트 파일 순차 다운로드 처리
  - <span style="color:red">웹 브라우저 다운로드로 바로 내려받음 (저장 경로를 고르지 않음, 저장 위치는 브라우저 설정을 따름)</span>
- 정책 참고 : POL-COM-006

**3  페이지네이션**
- <span style="color:red">Pagination 유형 : Type 1 Number</span>
- 공통 UX 참고 : COMM-5-l

## 케이스

없음

## Alert · Confirm · Toast

없음 (디스크립션에 Alert · Confirm · Toast 없음)

| 디스크립션 번호 | 종류 (Alert / Confirm / Toast) | 코드 | 언제 | 버튼 동작 |
| --- | --- | --- | --- | --- |

## 화면 예시 글자

| 디스크립션 번호 | 요소 | 예시 값 | 기준 |
| --- | --- | --- | --- |
| - | 화면 제목 | Run Report | 기존 원본 `Run Report_asis` TI-INF-03-01 (3543:503759) |
| 1-1 | Text Input Placeholder | Report ID, Batch ID, Run by | 기존 원본 (3543:503762) |
| 1-2 | End Status 값 | All | 디스크립션 (1-2) Default |
| 1-3 | Generated Date 값 | 2026-03-05 ~ 2026-03-11 | 기존 원본 (3543:503767) |
| 2 | Items 개수 | 638 | 기존 원본 (3543:503772) |
| 2 | 노출 개수 Dropdown 값 | 10 items | 디스크립션 (2) Default, COMM-5-g |
| 2-1 | 목록 10행 | 기존 원본 10행 그대로 (RPT-2026-0901-005 ~ RPT-2026-0830-007) | 기존 원본 table/row-base (3543:503771), 10행 = COMM-5-g 노출 개수 10개 |
| 3 | Pagination 번호 10개 | 1 ~ 10 (1 선택) | 기존 원본 Page number (3543:503955), COMM-5-l 최대 10페이지 |

## 화면 표기 글자

| 화면 표기 글자 (영어) | 출처 | Language ID |
| --- | --- | --- |
| Run Report | 화면 제목 | LID-INF-012 |
| Report ID, Batch ID, Run by | 화면 1-1 | LID-INF-015 |
| End Status | 화면 1-2 · 화면 2-1 | LID-INF-017 |
| All | 화면 1-2 · 디스크립션 1-2 | LID-EVT-003 |
| Completed | 디스크립션 1-2 · 화면 2-1 | LID-TMG-039 |
| Failed | 디스크립션 1-2 · 화면 2-1 | LID-DAS-018 |
| Not Tested | 디스크립션 1-2 | LID-DAS-019 |
| Partially Completed | 디스크립션 1-2 | LID-INF-018 |
| Stopped | 디스크립션 1-2 | LID-INF-019 |
| Generated Date | 화면 1-3 | LID-INF-020 |
| Reset | 화면 1-4 | LID-EVT-022 |
| Search | 화면 1-5 | LID-STN-016 |
| Items | 화면 2 | LID-STN-006 |
| {n} items | 화면 2 (n = 10 · 30 · 50 · 100) | LID-IVT-151 |
| Download | 화면 2-3 | LID-INF-021 |
| Report ID | 화면 2-1 | LID-INF-022 |
| Batch ID | 화면 2-1 | LID-INF-023 |
| Run by | 화면 2-1 | LID-INF-024 |
| Generated Date/Time | 화면 2-1 | LID-INF-025 |
| Details | 화면 2-1 ([View] 열 제목) | LID-STN-012 |
| View | 화면 2-2 | LID-STN-218 |
| No results found. | 디스크립션 2 | LID-STN-015 |
