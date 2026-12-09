---
status: 끝남            # 진행 중 | 끝남 | 멈춤
requester: 서보경
menu: Setting · Tube Setting (SVS)
cids: [TI-SVS-01, TI-SVS-01-P, LI-SVS-01, LI-SVS-01-P]
policies: [POL-TST-009]
cid_system:
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5373-273140 (작업방 UX-AI-TEST · Tube Setting_tobe(작업중) 페이지)
test: false
basis_start: 2026-12-08 10:30 · history d950d731d
basis: 2026-12-09 14:17 · history 40406280f
basis_versions:
  rules: CURECA 작업규칙 @2026-12-07 13:28
  policy: CURECA 정책서 @2026-12-09 10:23
  glossary: 기준데이터 @2026-12-09 10:04
  screens: 화면 정의서 @2026-12-09 10:58
  common_ux: Common UX (common-ux/comm-index.md) @2026-12-09 14:15
started: 2026-12-08
---
# 작업 기록: Tube Setting 메뉴를 tobe 페이지로 옮겨 다시 그리기

## 단계

| 단계 | 끝낸 날 | 마침 점검 | 남긴 것 |
| --- | --- | --- | --- |
| 1. 시작 · 요건 정의 | 2026-12-08 | 요청자 확인 (2026-12-08) | 겹치는 다른 작업: 없음 |
| 2. 근거 · 분석 | 2026-12-09 | 요청자 확인 (2026-12-09) | 논의 대상 DS-0050 (결정), 질문 대기 Q1 · Q2, 변경 확인 C1 ~ C7 |
| 3. 화면 설계 | 2026-12-09 | 기계 검사 통과 (2026-12-09) | 화면 MD 4 · 섹션 4 · 기획 프레임 5 · 케이스 프레임 3, 질문 대기 Q3 ~ Q5 더함, 변경 확인 C8 ~ C16 더함 |
| 4. 수정 · 확인 | 2026-12-09 | 통과 (2026-12-09) | UX 확정 (2026-12-09) · 내부 검토 반영 (고객 UX 검토 없이 요청자 서보경 확정, 요청자 확인 Q10 · Workbench R018 답), 기계 검사 통과 (2026-12-09, 한 번 더는 검사 뒤 고친 화면이 없어 묻지 않음), UX 확정 뒤 요청자 확인 Q12 답으로 C21 고침, UI 확정 해당 없음 (요건 1 UI 작업 대상 아님, 요청자 확인 Q11) |
| 5. 완료 | 2026-12-09 | 통과 (2026-12-09) | 반영 |

이어서 작업할 곳: 5단계 · 절차 1 최종 확인 보고함 · 절차 2 순서 1 IA (해당 없음) · 2 반영 대기 (TI-SVS-01-R01 · R02 · TI-SVS-01-P-R01 반영 완료 → closed.md) · 3 User Type · Mode (해당 없음) · 4 정책 (POL-TST-009, DS-0050 종료) · 5 언어셋 (setting-tube.md · history.md, 화면 MD ID 채움) · 7 화면 변경 이력 (2줄) · 8 Alert · Confirm 페이지 (Alert_058 · Alert_017 · Confirm_036) 넣음, 요청자 확인 Q14 답 기다림 — 답이 「뺌」이면 Figma Confirm_009 줄 Menu 칸에서 TI-SVS-01-P를 빼고 Q14 답 기입, 그다음 절차 3 마침 점검 · 닫기 (다시 읽을 곳: flow/5-done.md 절차 2 순서 9 · 절차 3 / 작업 기록 "요청자 확인")

## 요청

- 요청 글: 「tube setting 메뉴 옮겨줘」(R017) → 「아니 이전것을 복사하라는 것이 아니잖아. 메뉴 옮기기로 케이스3 로 진행해달라는 의미잖아요」(R018)
- 출처: Workbench 요청 R017 (JKSB-R017, 서보경, 2026-12-08) · R018 (JKSB-R018, 서보경, 2026-12-08). R017에서 asis 프레임을 tobe 페이지에 복사만 했고, 그 복사본은 R018 시작 때 tobe 페이지에 없음(빈 페이지 확인, 2026-12-08)
- 공유 파일: 이전 작업 페이지 [Tube Setting_asis(작업중)](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-618103) (작업방 UX-AI-TEST)

## 요건 목록

### 요건 1. Tube Setting 메뉴(TI-SVS-01 · TI-SVS-01-P · LI-SVS-01 · LI-SVS-01-P)를 Tube Setting_asis에서 Tube Setting_tobe로 옮겨 다시 그림
- 요청 상태: 최초
- 경로 분기 기준 (근거) · 읽는 강도: 8 옮겨 다시 그림 (케이스 3, 바꾸는 요건 없이 asis 화면을 tobe에 다시 그림) · 케이스 3 (다시 그리기)
- 지나가는 단계: 1 → 2 → 3 → 4 → 5
- UI 작업: 대상 아님 (2026-12-09 요청자 확인 Q11. Claude 안은 「대상」(C3 · C18 요소 · 배치, C1 · C6 · C7 · C18 · C19 화면 표기 글자)이었고 요청자가 대상 아님으로 정함)

| 대상 화면 | 케이스 | 작업 대상 | 근거 |
| --- | --- | --- | --- |
| Sample Tube Setting (TI-SVS-01) | 3 | O | |
| Sample Tube Details (TI-SVS-01-P) | 3 | O | IA Tube Setting 메뉴 아래 화면 (`ia/ia-screens.csv`) |
| Sample Tube Setting (LI-SVS-01) | 3 | O | 짝 화면 · 함께 고침 (메뉴를 옮기는 요청, 두 화면에 같은 기능) |
| Sample Tube Details (LI-SVS-01-P) | 3 | O | 짝 화면 · 함께 고침 (메뉴를 옮기는 요청, 두 화면에 같은 기능) |

작업이 지나가는 단계: 1 → 2 → 3 → 4 → 5

### 찾았지만 대상 아님

| 찾은 화면 (CID) | 찾은 법 (말 · 번호 · CID) | 대상이 아닌 이유 |
| --- | --- | --- |
| Assay Pack Setting (TI-STN-08 · TI-STN-08-P · LI-STN-08 · LI-STN-08-P) | 같은 글자 "Tube Setting" (화면 글자 LNB) | LNB Setting 하위 메뉴 목록일 뿐이고, 옮겨 다시 그리는 요건이라 메뉴 이름 · 위치가 바뀌지 않음 |

### 영향 화면

1단계: 같은 글자 · Common UX 번호 · 호출 관계로 찾았으나 다른 메뉴에서 맞춰 고칠 화면이 없음 (2단계 정책으로 찾은 것을 더함)

| 화면 (CID) | 작성자 | 영향 (화면 변경 / 디스크립션 변경 / 확인 필요) | 무엇 때문 (요건 번호 · 정책) | 찾은 곳 (1단계 글자 · Common UX 번호 · 호출 관계 / 2단계 정책) | 처리 (반영 대기 항목 ID) |
| --- | --- | --- | --- | --- | --- |

## 읽은 화면

| 화면 (CID) | 읽은 것 (화면 MD / 기획 프레임 / 케이스 프레임 / 호출 화면) | Figma 링크 |
| --- | --- | --- |
| Sample Tube Setting (TI-SVS-01) | 화면 MD (asis, 케이스 · 세부정의 포함) | [3543:618167](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-618167) · 세부정의 [3543:618921](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-618921) |
| Sample Tube Details (TI-SVS-01-P) | 화면 MD (asis, 보기 · Modify 두 프레임, 세부정의 포함) | 보기 [3543:618372](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-618372) · Modify [3543:618663](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-618663) · 세부정의 [3543:619002](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-619002) |
| Sample Tube Setting (LI-SVS-01) | 화면 MD (asis, 케이스 · 세부정의 포함) | [3543:619284](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-619284) · 세부정의 [3543:619472](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-619472) |
| Sample Tube Details (LI-SVS-01-P) | 화면 MD (asis, 케이스 없음) | [3543:619556](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-619556) |

- Module · Unit 이름: 네 화면에 Module · Unit 이름 · 구성이 나오지 않음 (대어 볼 것 없음)
- To-Be 화면 MD 4개(`screens/tobe/setting/TI-SVS-01.md` · `TI-SVS-01-P.md` · `LI-SVS-01.md` · `LI-SVS-01-P.md`)를 `templates/screen.md` 빈 틀로 만듦 (2026-12-08)

## 뒤 단계용 확인 항목(claude)

| # | 무엇 (절차 4번 순서 3 "뒤 단계로 넘김"의 1 ~ 5) | 관련된 곳 (CID · 디스크립션 번호) | 넘기는 곳 (2단계 / 3단계) | 이어진 번호 (Q · C · 논의 대상 ID / 근거로 풀림) |
| --- | --- | --- | --- | --- |
| 1 | 1. 기능 정의가 안 된 요소: 목록 위 `100` 드롭다운(한 페이지에 보이는 개수) 설명이 없음 (COMM-5-g에 있는지 3단계에서 봄) | TI-SVS-01 #2 · LI-SVS-01 #2 | 3단계 | C3 |
| 2 | 1. 기능 정의가 안 된 요소: 목록 정렬 "등록일 내림차순"인데 목록에 등록일 열이 없고 Modified Date/Time만 있음 | TI-SVS-01 #4 · LI-SVS-01 #3 | 3단계 질문 대기 | Q1 |
| 3 | 1. 기능 정의가 안 된 요소: [Search] "&검색어% Like 검색" 표현 (COMM-5-s 검색 정의로 풀 수 있는지 3단계에서 봄) | TI-SVS-01 #1-2 · LI-SVS-01 #1-2 | 3단계 | 3단계로 (검색 Common UX는 COMM-5-p, 일치 방식 정의 없음) |
| 4 | 2. Alert · Confirm 보완 필요 지점: [Add]로 만든 빈 행에서 [Save] 없이 다른 행을 누를 때 묻는지 없음 (Modify #1 이탈 정의가 신규 생성에도 걸리는지) | TI-SVS-01-P 보기 #1 · Modify #1 | 2단계 | 근거로 풀림 (TI-SVS-01-P Modify #1 「신규 생성 or 편집 화면 이탈」 · Confirm_012) |
| 5 | 4. 기존 화면과 기준 자료를 대어 볼 곳: Sample Type 목록(Swab ~ Semen) · Bottom Type 목록 · Socket Type Group(G10 ~ G50) · No.(None, 1 ~ 9) 값이 기준데이터 · POL-TST-009와 같은지 | TI-SVS-01-P Modify #2-1 · #3 · #4 | 2단계 | C2 · Bottom Type · Socket Type은 관련 자료 없음 (3단계 요소 결정으로) |
| 6 | 5. 대상 화면에서 찾은 고칠 점: 코드 칸 이름이 T 상세 `LIS Code`, L 상세 `LIS Tube Code`로 다름 (ver 메모 v2.1.11 「LIS Code → LIS Tube Code」), 목록 열 순서 T `System Code \| LIS Code` · L `LIS Code \| System Code` (ver 메모 「SYS Code ↔ LIS Tube Code」 순서 변경) | TI-SVS-01-P · LI-SVS-01-P 상세 · TI-SVS-01 · LI-SVS-01 목록 | 3단계 질문 대기 | Q2 |
| 7 | 5. 대상 화면에서 찾은 고칠 점: 필수 표시(*)가 L 상세에만 Height · Cap Size · Body Size · Type에 있음 (T 상세는 System Code · Name · Group · No.만) | TI-SVS-01-P · LI-SVS-01-P 상세 | 3단계 질문 대기 | DS-0050 |
| 8 | 5. 대상 화면에서 찾은 고칠 점: `Pagenation` → `Pagination` | TI-SVS-01 #5 · LI-SVS-01 #4 | 3단계 | C14 |
| 9 | 5. 대상 화면에서 찾은 고칠 점: 목록 검색 입력 안내 `Enter LIS code` · `Enter system code` → `Enter LIS Code` · `Enter System Code` (상세 화면과 같게), 목록 머리 `Cap size (mm)` → `Cap Size (mm)` (상세와 같게) | TI-SVS-01 · LI-SVS-01 #1 · 목록 머리 | 3단계 | C10 · C11 · C12 · C13 (Placeholder는 공통 글자 규칙대로 문장 첫 글자만 대문자) |
| 10 | 5. 대상 화면에서 찾은 고칠 점: 예시 값 `SYS-0010` → `SYS-010` | TI-SVS-01 · LI-SVS-01 목록 10번째 줄 | 3단계 | C14 |
| 11 | 5. 대상 화면에서 찾은 고칠 점: L 세부정의 예시 화면에 L에는 없는 [Add]가 그려짐 → [Add] 뺌 | LI-SVS-01 / 세부정의 | 3단계 | C15 |
| 12 | 3. 이번에 넣기로 한 `대기 (확인 필요)` 항목: TI-SVS-01-R02 입력 값 조건 (System Code · LIS Code 형식 · 중복 허용, Height · Cap Size · Body Size 입력 범위) — POL-TST-009 · 기준데이터로 풀리는지 봄, 못 풀면 3단계 질문 대기 | TI-SVS-01-P Modify #2 · TI-SVS-01-R02 | 2단계 | DS-0050 |

## 대상 화면의 반영 대기 항목

| 묶음 (근거) | 화면 (CID) | 항목 ID | 변경 전 | 변경 후 | 반영 / 이번엔 안 함 / 제외 (바꾸지 않음) |
| --- | --- | --- | --- | --- | --- |
| 1 IA (기준 자료 변경) | Sample Tube Setting (TI-SVS-01) | TI-SVS-01-R01 | 화면 이름 "Sample tube Setting", IA "Tube Setting" | 「Tube Setting」 (패널 화면 이름 · 경로 Setting > Tube Setting, LI-SVS-01 같게), 상세 Popup 「Tube Setting Details」 (TI-SVS-01-P · LI-SVS-01-P, IA "Details"는 그대로) | 반영 (2026-12-08 요청자 답 Q2 · Q1) |
| 2 Alert 카탈로그 (기준 자료 변경) | Sample Tube Details (TI-SVS-01-P) | TI-SVS-01-P-R01 | [Delete] → Confirm_009 (Local storage detected. 로컬 드라이브 경고) | 보기 #4 [Delete] → Confirm_036 (Would you like to delete? / Deleted items cannot be restored. · Delete / Cancel), 카탈로그 Confirm_036 사용 화면에 TI-SVS-01-P 더함 | 반영 (2026-12-08 요청자 답 Q3 안 1) |
| 3 Claude가 안을 만든 항목 (`대기 (확인 필요)`) | Sample Tube Setting (TI-SVS-01) | TI-SVS-01-R02 | 입력 값 조건(코드 형식, 치수 범위, 중복 여부)이 목록 화면에 없음 | 2 · 3단계에서 정함: System Code · LIS Code 형식과 중복 허용, Height · Cap Size · Body Size 입력 범위를 POL-TST-009에 넣고 Modify 화면 디스크립션에 풀어 씀 (정의 없음) | 반영 (2026-12-08 요청자 답 Q4) |

## 근거

요건 1 · 경로 분기 기준 8 · 읽는 강도 케이스 3 (다시 그리기)로 읽음 (2026-12-08). 고칠 화면에 `basis` 없음 (케이스 3, 새 화면 MD)

**읽은 자료 목록**

| 요건 | 종류 | 자료 (ID · 파일) | 연결 근거 (왜 이 요건과 관련 있나) | 설계에 씀 (O / -) | 쓰는 화면 · 요소 | 설계에 쓸 규칙 (번호 · 문장, `-`면 쓰지 않는 이유) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 정책 | POL-TST-009 Tube Setting | 정책 `cids`에 네 화면 모두 있음 (①), asis 화면 MD 관련 정책 (③) | O | 네 화면 #0 · 목록 정렬 · Modify 필수 · Sample Type | 규칙 1: 「Tube Setting은 User Type이 Service일 때만 씀. L-IOS는 모든 L-IOS Client Mode에서 조회만 함」 · 규칙 2: 「T-IOS에서 Tube를 추가·수정·삭제함. System Code는 필수임」 · 규칙 3: 「목록은 등록일 최신순으로 보여 줌」 · 규칙 4: 「Sample Type은 선택 입력임. 같은 Sample Type을 여러 Tube에 넣는 것을 막지 않음」 · 규칙 5 · 6 (LIS Tube Type 유무로 찾는 법, 화면에 보이지 않음) |
| 1 | 정책 | POL-ACC-001 User Type과 권한 | POL-TST-009 규칙 1이 가리킴 (④) | O | 네 화면 #0 User Type | 규칙 5: 「User Type이 Service일 때만 쓸 수 있는 기능: Tube Setting, …」 · 규칙 4: 「Admin은 Tube Setting, Assay Pack Setting을 뺀 Setting 하위 메뉴를 씀」 |
| 1 | 기준 자료 | `policy/permission-matrix.csv` Setting > Tube Setting | POL-TST-009 `data` (④), IA Lv.1 Setting · Lv.2 Tube Setting | O | 네 화면 #0 User Type | `Setting,Tube Setting,All` Service O · Admin X · User X (확정) — asis `user_type: [Service]`와 같음 |
| 1 | 기준 자료 | `policy/client-mode-matrix.csv` Setting > Tube Setting | POL-TST-009 `data` (④) | O | LI-SVS-01 · LI-SVS-01-P #0 L-IOS Client Mode | `Setting,Tube Setting,All` Main O · Console O · MS O — asis `client_mode`와 같음 |
| 1 | 회의 | MT-20260922-01 (`policy/meeting-trace.md` 50) | POL-TST-009 근거 | O | DS-0050 | 「LIS Code 선택 · 중복 불가, System Code 필수」 (Sample Type N개는 11-06 규칙 4로 바뀜) |
| 1 | Alert | Confirm_010 · Alert_017 | POL-TST-009 `alerts`, TI-SVS-01-P Modify #6 | O | TI-SVS-01-P Modify [Save] | Confirm_010 「Would you like to save?」 OK / Close, OK → 저장 & Alert_017 「The save is complete.」 (Alert_017 사용 화면에 TI-SVS-01-P 없음 → 5단계 카탈로그 더함) |
| 1 | Alert | Confirm_012 | POL-TST-009 `alerts`, TI-SVS-01-P Modify #1 · #5 | O | TI-SVS-01-P Modify 이탈 · [Cancel] | 「Would you like to cancel?」 OK / Close, 사용 화면에 TI-SVS-01-P 있음 |
| 1 | Alert | Confirm_036 (Confirm_009 대신) | 반영 대기 TI-SVS-01-P-R01 (요청자 답 Q3) | O | TI-SVS-01-P 보기 #4 [Delete] | 「Would you like to delete?」 / 「Deleted items cannot be restored.」 Delete / Cancel, Delete → 선택한 항목 삭제, Cancel → 닫힘 · 선택 유지 (사용 화면에 TI-SVS-01-P 더함, Confirm_009 사용 화면에서 뺌 → 5단계) |
| 1 | 기준데이터 | `glossary/sample-types.csv` | TI-SVS-01-P Modify #4 Sample Type 목록 | O | TI-SVS-01-P Modify #4 | UI 표기: Swab, Aspirate, BAL, Saliva, Sputum, Raw stool, Cary-blair, eNAT stool, Fecal swab, Thinprep, Surepath, Cellpreserv, Urine, Semen |
| 1 | Common UX | COMM-5-g Type 1 Basic Table · No Data | 정책 · 기준데이터 없는 요소 (Items · 노출 개수 · 빈 목록) | O | TI-SVS-01 #2 · LI-SVS-01 #2 · 세부정의 | 「L-IOS(앱형): 노출 개수 고정」 · 「T-IOS(웹형): 노출 개수 선택 가능」 · Items 「현재 리스트에 로드된 데이터 개수 표기, 검색 조건 변경 시 즉시 업데이트」 · 노출 개수 드롭다운(T-IOS만) 「Default 10 items (10·30·50·100 items)」 · No Data 「헤더는 유지하고, 목록 영역 내 안내 문구 노출」 |
| 1 | Common UX | COMM-5-l Type 1 Number Pagination | 정책 없는 요소 (Pagination) | O | TI-SVS-01 #5 · LI-SVS-01 #4 | 「최대 10페이지씩 노출, 10 단위로 번호 변경」 · 「2페이지 이하는 « » 없이 ‹ ›만 노출」 |
| 1 | Common UX | COMM-5-p Type 1 Search Area | 정책 없는 요소 (검색 영역) | O | TI-SVS-01 #1 · LI-SVS-01 #1 | 「조회 조건이 3개 이상일 경우 Reset 버튼 제공」 · 「각 조회 조건의 입력 규칙·Default는 화면별 정의」 (조건 2개에 Reset이 있는 기존 화면을 막지 않음 → 같음) |
| 1 | 논의 대상 | DS-0001 (종료) | POL-TST-009가 걸림 | - | | (용어 · 데이터 경로만 바꾼 것, Tube Setting 줄 Main · Console · MS 모두 O는 위 client-mode-matrix와 같음) |
| 1 | 장비 | (⑤ 해당 없음) | 네 화면에 Module이 나오지 않음 | - | | (Module 문서 없음) |

**관련 자료 없는 영역 · 요소**

| 화면 · 영역 · 요소 | 없는 것 (정책 / 기준데이터) | Common UX Type (COMM 번호 / 없음) | 2단계 처리 (C 번호 · Q 번호 / 3단계 요소 결정으로) |
| --- | --- | --- | --- |
| TI-SVS-01 · LI-SVS-01 #1 검색 영역 (일치 방식) | 정책 | COMM-5-p Type 1 | 3단계 요소 결정으로 |
| TI-SVS-01 #2 · LI-SVS-01 #2 Items · 노출 개수 | 정책 | COMM-5-g Type 1 | C3 |
| TI-SVS-01 #5 · LI-SVS-01 #4 Pagination | 정책 | COMM-5-l Type 1 | C4 |
| TI-SVS-01 · LI-SVS-01 세부정의 빈 목록 · 검색 결과 없음 | 정책 | COMM-5-g No Data | 3단계 요소 결정으로 |
| TI-SVS-01-P Modify #2-1 Bottom Type 목록 | 기준데이터 | 없음 | 3단계 요소 결정으로 |
| TI-SVS-01-P Modify #3 Socket Type Group · No. 값 | 기준데이터 | 없음 | 3단계 요소 결정으로 |
| TI-SVS-01-P · LI-SVS-01-P Row 선택 · 상세 보기 | 정책 | COMM-5-g Type 1 (데이터 행 선택 시 Selected) | 3단계 요소 결정으로 |

**대조**

| 요건 · 화면 · 요소 | 결과 | 근거 | 다음 |
| --- | --- | --- | --- |
| 1 · 네 화면 #0 User Type (Service만) | 정책에 있음 | POL-TST-009 규칙 1, POL-ACC-001 규칙 5, permission-matrix | 3단계 #0에 정책 ID로 이음 |
| 1 · LI-SVS-01 · LI-SVS-01-P #0 L-IOS Client Mode (모든 Mode 조회) | 정책에 있음 | POL-TST-009 규칙 1, client-mode-matrix | 3단계 #0에 정책 ID로 이음 |
| 1 · TI-SVS-01 #4 · LI-SVS-01 #3 정렬 등록일 최신순 | 정책에 있음 (목록에 등록일 열이 없음) | POL-TST-009 규칙 3 | Q1 |
| 1 · TI-SVS-01-P Modify System Code 필수 | 정책에 있음 | POL-TST-009 규칙 2 | 3단계 |
| 1 · TI-SVS-01-P Modify #4 · LI-SVS-01-P Sample Type 디폴트 Swab · L 필수 표시 | 기존 화면이 정책과 다름 | POL-TST-009 규칙 4 (선택 입력) | C1 |
| 1 · TI-SVS-01-P Modify #4 Sample Type 목록 표기 | 기존 화면이 정책과 다름 (기준데이터 UI 표기) | `glossary/sample-types.csv` | C2 |
| 1 · TI-SVS-01-P Modify 필수 항목 · 코드 중복 · 치수 범위 | 정책에 없음 | POL-TST-009 예외 절, TI-SVS-01-R02 | 정책 수정 범위 1 · DS-0050 |
| 1 · TI-SVS-01-P 보기 #4 [Delete] Confirm_009 | 기존 화면이 정책과 다름 (Alert 카탈로그) | TI-SVS-01-P-R01 (요청자 답 Q3) | C5 |
| 1 · TI-SVS-01-P Modify [Save] · [Cancel] · 이탈 Confirm | 정책에 있음 | POL-TST-009 `alerts` Confirm_010 · Confirm_012 | 3단계 |
| 1 · TI-SVS-01 #2 노출 개수 `100` | 기존 화면이 정책과 다름 (Common UX 동작 · 값) | COMM-5-g Type 1 | C3 |
| 1 · TI-SVS-01 #5 · LI-SVS-01 #4 Pagination 참고 번호 | 기존 화면이 정책과 다름 (Common UX 번호, COMM-5-i는 Info Box) | COMM-5-l | C4 |
| 1 · 화면 이름 · 상세 Popup 이름 | 기존 화면이 정책과 다름 (IA) | TI-SVS-01-R01 (요청자 답 Q2 · Q1) | C6 |

**정책 수정 범위**

| # | 바꿈 / 더함 | 정책 ID · 규칙 (또는 기준 자료) | 변경 전 | 변경 후 (안) | 논의 대상 |
| --- | --- | --- | --- | --- | --- |
| 1 | 더함 | POL-TST-009 규칙 2 보탬 · 새 규칙 (필수 항목 · 코드 중복 · 치수 범위), 예외 절 정리 | 「System Code는 필수임」만. 예외 절 「입력 값 조건은 화면에 정의가 없음」 | 결정 (요청자 확인 Q6 ~ Q8, 2026-12-09): 규칙 2 「System Code, Name, Socket Type(Group · No.)은 필수임. 그 밖의 항목은 선택 입력임」 · 새 규칙 「System Code는 다른 Tube와 같을 수 없음. LIS Code는 입력했을 때 다른 Tube와 같을 수 없음」 · 새 규칙 「Height · Cap Size · Body Size(mm)는 0보다 큰 숫자이며 소수점 셋째 자리까지 저장함(넷째 자리부터 버림). 위 한계는 두지 않음」 | DS-0050 |
| 2 | 더함 | POL-TST-009 머리말 `alerts` | Confirm_010, Confirm_012 | Confirm_010, Confirm_012, Confirm_036 (요청자 답 Q3), Alert_058 (4단계 질문 대기 Q5 답, 2026-12-09) | DS-0050 |
| 3 | 바꿈 | POL-TST-009 규칙 3 (4단계 질문 대기 Q1 답, 2026-12-09) | 「목록은 등록일 최신순으로 보여 줌」 | 「목록은 Modified Date/Time 최신순으로 보여 줌(수정한 Tube가 맨 위로 올라감)」 | DS-0050 |

**용어 목록**

| 원래 표현 | 표준어 | 어디서 | 새 용어면 처리 | 찾은 때 (2단계 / 3단계) |
| --- | --- | --- | --- | --- |
| 검체 | Sample | TI-SVS-01 #2 · #4 · 세부정의, TI-SVS-01-P 보기 #2, LI-SVS-01 #2 · #3, LI-SVS-01-P #1 | | 2단계 |
| 튜브 | Tube | TI-SVS-01 #2 · #4, TI-SVS-01-P 보기 #2, LI-SVS-01 #2 · #3, LI-SVS-01-P #1 | | 2단계 |
| 팝업 | Popup | TI-SVS-01 #3 · #4-1, TI-SVS-01-P 보기 #1 · #3-1, LI-SVS-01 #3-1, LI-SVS-01-P #2-1 | | 2단계 |
| 디폴트 | Default | TI-SVS-01 #3, TI-SVS-01-P 보기 #4 · Modify #3 · #4 · #6 | | 2단계 |
| 공통 UX | Common UX | TI-SVS-01 #5, LI-SVS-01 #4 | | 2단계 |
| Pagenation | Pagination | TI-SVS-01 #5, LI-SVS-01 #4 | | 2단계 |
| TIOS / LIOS | T-IOS / L-IOS | 네 화면 GNB (3단계 Common UX GNB로 그림) | | 2단계 |
| Raw_stool · eNAT_stool · Fecal_swab | Raw stool · eNAT stool · Fecal swab | TI-SVS-01-P Modify #4 (C2) | | 2단계 |
| Sample tube Setting · Sample tube details | Tube Setting · Tube Setting Details | 네 화면 패널 화면 이름 · 경로, TI-SVS-01-P 보기 #3 · #3-1, LI-SVS-01-P #2 · #2-1 (C6) | | 2단계 |

## 설계

### 화면별 작업
| T · L 한 쌍 | 따른 케이스 | 요건 번호 | 섹션 | 기획 프레임 | 상태 · 케이스 프레임 |
| --- | --- | --- | --- | --- | --- |
| Tube Setting (TI-SVS-01 · LI-SVS-01) | 3 | 1 | [5567:363](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5567-363) · [5572:4999](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5572-4999) | T [5567:365](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5567-365) · L [5572:5000](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5572-5000) | 작업 중 · [5572:724](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5572-724) · [5572:5151](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5572-5151) |
| Tube Setting Details (TI-SVS-01-P · LI-SVS-01-P) | 3 | 1 | [5567:364](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5567-364) · [5578:4144](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5578-4144) | T 보기 [5574:1704](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5574-1704) · T Modify [5574:2898](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5574-2898) · L [5578:4145](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5578-4145) | 작업 중 · [5577:2637](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5577-2637) (L은 케이스 없음) |

### 컴포넌트 없이 그린 요소
| 요소 이름 (종류) | 하는 일 | 쓴 곳 (CID · 디스크립션 번호) | 어디서 (후보 ID 또는 작업 기록 · CID / 신규로 만듦 / 기존 화면에서 따옴) | 원본 요약 (기존 화면에서 따옴만: 크기 · 모서리 · 줄 × 칸 · 도형 · 글자 · 인스턴스) | Figma 링크 |
| --- | --- | --- | --- | --- | --- |
| 콘텐츠 영역 바탕 (바탕 도형) | GNB · LNB 밖 콘텐츠 바탕 | 네 화면 #0 | 기존 화면에서 따옴 | 데이터 없는 틀. 1701x988, 원본 `3543:618168` 채움 그대로, 모서리 0, 도형 1 | [5567:365](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5567-365) |
| 검색 영역 바탕 (바탕 도형) | 검색 영역 틀 | 네 화면 #1 · 케이스 조각 | 기존 화면에서 따옴 | 데이터 없는 틀. 1639x68, 원본 `3543:618343` 채움 · 테두리 그대로, 도형 1 (COMM-5-p 영역 틀 컴포넌트 없음) | [5567:365](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5567-365) |
| 목록 상단 줄 바탕 (바탕 도형) | Items 줄 틀 | 네 화면 #2 · 상세 화면 목록 · 케이스 조각 | 기존 화면에서 따옴 | 데이터 없는 틀. 1639x56(상세 화면 816x56), 원본 `3543:618355` 채움 · 테두리 그대로, 도형 1 | [5567:365](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5567-365) |
| 목록 영역 바탕 (바탕 도형) | 목록 · Pagination 틀 | TI-SVS-01 #4 · LI-SVS-01 #3 · 케이스 조각 | 기존 화면에서 따옴 | 데이터 없는 틀. 1639x730, 원본 `3543:618170` 채움 그대로, 도형 1 | [5567:365](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5567-365) |
| Items · 개수 (글자) | Items 개수 표기 | 네 화면 #2 | 기존 화면에서 따옴 | 글 2(Items Inter Regular · 100 Inter Bold, 원본 `3543:618357` · `3543:618358` 크기 · 색). Common UX에 없음 (COMM-5-g Items는 글자만 정의, 컴포넌트 없음) | [5567:365](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5567-365) |
| 화면 제목 Tube Setting (글자) | 화면 제목 | 네 화면 #0 | 기존 화면에서 따옴 | 글 1, Inter Bold, 원본 `3543:618169` 크기 · 줄 높이 · 색. Common UX에 없음 (화면 제목 컴포넌트 없음) | [5567:365](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5567-365) |
| Details 칸 (Table/Cell은 글자만, 아이콘 칸) | 행의 상세 보기 표시 | TI-SVS-01 #4-1 · LI-SVS-01 #3-1 · 상세 화면 목록 | 칸 틀만 Table/Cell 값에 맞춰 그림, 아이콘은 Common UX Arrow/Chevron_Right (원본 `Icon/Name=KB-A-right`와 이름이 같은 Group/Icon 원본 없음 → 오른쪽 화살표로 고름) | 10행, 칸 100x48, 인스턴스 Arrow/Chevron_Right 1 | [5567:365](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5567-365) |
| 상세 바탕 · 상세 제목 줄 (바탕 도형 · 제목 · 닫기) | 상세 영역 틀, Tube Setting Details 제목과 [닫기] | TI-SVS-01-P 보기 #3 · #3-1 · Modify #1, LI-SVS-01-P #2 · #2-1 | 기존 화면에서 따옴 | 바탕 811x802, 제목 줄 811x48, 글 1(Inter Semi Bold), 인스턴스 1(Interface/Close, 같은 파일 원본). Common UX에 없음 (상세 패널 제목 줄 Type 없음) | [5574:1704](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5574-1704) |
| 상세 내용 (정보 카드, 라벨 · 값 묶음 4개 + Note) | Code Info · Tube Info · Socket Type · Sample Type · Note 보기 | TI-SVS-01-P 보기 #3, LI-SVS-01-P #2, TI-SVS-01-P/Case Case 1 | 기존 화면에서 따옴 | 779x663, 묶음 4(Code Info 2칸 · Tube Info 8칸 · Socket Type 2칸 + 배지 · Sample Type 1칸) + Note 입력칸, 구분선 Divider 12(같은 파일 원본으로 바꿈), 배지 Label/Default 1(원본과 같은 라이브러리 컴포넌트, 같은 파일에 원본 없음). Common UX에 없음 (라벨 · 값 목록 Type 없음). Status Base(COMM-5-j Text Label)로 바꿀 여지: Socket Type 배지 | [5574:1704](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5574-1704) |
| 상세 입력 내용 (입력 폼, 묶음 4개 + Note) | Code Info · Tube Info · Socket Type · Sample Type · Note 입력 | TI-SVS-01-P Modify #1 ~ #4 | 기존 화면에서 따옴 (입력란 9 · 드롭다운 4는 Common UX Text Input · Dropdown, Label Position=Top, Size=M로 바꿈) | 779x636(입력란 라벨 포함 높이로 661), 구분선 Divider 4, 배지 Label/Default 1, Note 입력칸 1(여러 줄 입력칸, Common UX에 없음) | [5574:2898](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5574-2898) |

### 근거로 풀린 것
| 질문 | 푼 근거 |
| --- | --- |
| [Search] 「&검색어% Like 검색」 표현 (뒤 단계용 확인 항목 3) | 기존 원문이 일치 방식(앞뒤 부분 일치)을 정하고 있고 COMM-5-p는 일치 방식을 화면에 맡김 - 기존 원문 그대로 둠 |
| 목록 검색 입력 안내를 `Enter LIS Code` · `Enter System Code`로 (뒤 단계용 확인 항목 9) | UX가이드 4장 공통 글자 규칙(2026-11-30): Placeholder는 문장 첫 글자만 대문자, 약어 LIS는 대문자 - 목록의 `Enter LIS code` · `Enter system code`가 규칙과 맞아 그대로 두고, 상세 화면 검색 영역 · Modify 입력란을 이 모양으로 맞춤(C11) |

### 찾은 것
- 화면 MD 요약과 원본이 다른 곳: asis `Items 100`의 `100`은 노출 개수 드롭다운이 아니라 Items 개수 글자(원본 `3543:618358` TEXT) - 2단계 C3 줄을 「Items 옆 노출 개수 Dropdown 추가, Items 개수 100은 그대로」로 고침
- 화면 MD 요약과 원본이 다른 곳: asis 상세 패널(보기 · Modify · L)에 「#  화면 노출 경로」 줄이 있음(asis 화면 MD에는 빠짐) - tobe 0번 블록 「화면 노출 경로」로 옮김
- 규칙에 없어 판단한 곳: 보기 #2 · Modify #2 · #3 · L #1의 「(2-1) …」 · 「(3-1) …」처럼 한 패널 줄 안에 있던 하위 번호는 번호 표시가 따로 있어 블록을 나눔(2-1 · 3-1 · 1-1)
- 규칙에 없어 판단한 곳 (그리기): [Add]는 COMM-5-c 가르는 법대로 Square Filled S(원본은 흰 바탕 테두리 버튼), [Reset] · [Search]는 Square M(원본 L 48), [Delete] · [Cancel]은 Outlined L · [Modify] · [Save]는 Filled L(Popup 하단 버튼 줄, 너비 150 원본대로). 목록 행 Table/Cell 48(원본 60)이라 10행이 원본보다 120 짧아 Pagination을 표 아래 22px로 올림, 5(L 4) 번호 표시도 따라 옮김. 표 머리 Modified Date/Time 칸은 원본 정렬 아이콘대로 Sort 켬
- 규칙에 없어 판단한 곳 (그리기): TI-SVS-01-P · LI-SVS-01-P 왼쪽 줄어든 목록과 케이스 조각에도 TI-SVS-01과 같은 노출 개수 Dropdown을 둠(같은 목록 화면이 뒤에 깔린 모습, 번호 표시 · 라벨은 TI-SVS-01 #2-1에만)
- 규칙에 없어 판단한 곳 (그리기): T 케이스 조각의 목록 머리 순서가 원본에서 `LIS Code | System Code`(L 순서)였으나 같은 화면 목록(TI-SVS-01 #4)과 같게 `System Code | LIS Code`로 그림. Modify #3-1 번호 표시는 원본 자리(배지 왼쪽)가 Socket Type 글을 덮어 배지 오른쪽 위로 옮김. TI-SVS-01 #2-1은 노출 개수 Dropdown 위로
- 업데이트 메모: TI-SVS-01-P 보기 프레임 옆 asis 메모(v2.1.11 update) 원문 그대로 옮김(ver 원격 사본 → 같은 파일 원본 v0.7로 바꿈). 다른 화면은 asis에 메모 없음
- 작업방: 메뉴 보드 「Tube Setting」 · 차수 보드 「2.1 2차」는 asis 보드 글자 그대로, 기획 진행 표시는 asis `✅ SB-Update : 2026.07.22 (컨펌 완료)` · L `2026.09.28` → `검토 완료`(케이스 3 4-2), 시스템 구분 L은 asis `L-IOS - 2.1 (2차)` → `L-IOS - 2.1`(공통 4-5 릴리즈 2.1 통일)
- 용어 점검(4-7): 케이스 제목 · 설명의 `Sample tube` → `Sample Tube`(용어 목록 「튜브 → Tube」, 화면 MD · Figma)
- 규칙에 없어 판단한 곳: TI-SVS-01 · LI-SVS-01 케이스는 원본 세부정의 프레임에 Case 번호가 없어 그 순서대로 Case 1 · 2, Case 2 제목은 원본 「1-2. 검색 결과 없음 정의」에서 번호를 떼고 디스크립션 번호 칸에 1-2



## 질문 대기

| 번호 (Q) | 질문 | 관련된 곳 (CID · 디스크립션 번호) | 논의 대상 | T · L 같음 | 풀린 날 · 어떻게 |
| --- | --- | --- | --- | --- | --- |
| Q1 | 목록 정렬 기준 (정책 「등록일 최신순」인데 목록에는 등록일 열이 없고 Modified Date/Time만 있음. 수정하면 순서가 바뀌는지. 먼저 그림: 기존 「등록일 내림차순」) | TI-SVS-01 #4 · LI-SVS-01 #3 | | O | Modified Date/Time 최신순 (2026-12-09) → C17 · DS-0050 결정 |
| Q2 | 코드 칸 이름 · 목록 열 순서 (상세: T 「LIS Code」 · L 「LIS Tube Code」, ver 메모 v2.1.11 「LIS Code → LIS Tube Code」, 정책서 「LIS Code」. 목록 열: T `System Code \| LIS Code` · L `LIS Code \| System Code`. 먼저 그림: 기존 각각) | TI-SVS-01 · LI-SVS-01 목록 머리, TI-SVS-01-P · LI-SVS-01-P 상세 | | X | 둘 다 LIS Tube Code (2026-12-09) → C18 |
| Q3 | L-IOS 빈 목록 안내 문구 「Click Add to create a new setting.」 (L-IOS에는 [Add]가 없음. 먼저 그림: 기존 문구 그대로) | LI-SVS-01/Case > Case 1 | | X | 둘째 줄 뺌 (2026-12-09) → C19 |
| Q4 | Height · Cap Size · Body Size에 0 이하 값을 넣었을 때 동작 ([Save] 비활성화 · 오류 문구 등, 정해진 것 없음. 먼저 그림: 없음) | TI-SVS-01-P Modify #2 | DS-0050 | X | 지금 그대로 - 필수 값이 아닌 참고 값이라 동작을 두지 않음 (2026-12-09) |
| Q5 | System Code · LIS Code가 다른 Tube와 같을 때 알림 (같은 메뉴 · 정책에 정해진 Alert 없음. LIS Setting Alert_052 「This code is already in use.」를 같이 쓸지 · 새 Alert. 먼저 그림: 저장하지 않음만) | TI-SVS-01-P Modify #6 | DS-0050 | X | 새 Alert 만듦 - Alert_058 (2026-12-09) → C20 · DS-0050 결정 |

## 변경 확인

| 번호 (C) | 기존 화면 | 바꿔 그린 것 | 화면 표기 글자 (기존 → 새) | 관련된 곳 (CID · 디스크립션 번호) | 근거 | T · L 같음 | 업데이트 메모 (O / -) | 확인한 날 · 답 (맞음 / 되돌림) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| C1 | Sample Type 디폴트 Swab, L 상세 「Type *」 필수 표시 | Sample Type 선택 입력: 목록 맨 앞 None, Default None, 필수 표시 없음 | `Swab → None` (T 등록 화면 Default) · `Type * → Type` (L 상세) | TI-SVS-01-P Modify #4 · LI-SVS-01-P | POL-TST-009 규칙 4 | O | O | 맞음 (2026-12-09) |
| C2 | Sample Type 목록 Raw_stool · eNAT_stool · Fecal_swab (코드) | UI 표기 Raw stool · eNAT stool · Fecal swab | | TI-SVS-01-P Modify #4 | `glossary/sample-types.csv` | X | - | 맞음 (2026-12-09) |
| C3 | Items 옆에 노출 개수 Dropdown 없음 (`Items 100`의 100은 Items 개수) | Items 옆에 노출 개수 Dropdown 추가 (2-1), Default 10 items (10 · 30 · 50 · 100 items), T-IOS만. Items 개수는 그대로 | `(새) {n} items` | TI-SVS-01 #2-1 (TI-SVS-01-P 왼쪽 목록에도 같은 모양) | COMM-5-g Type 1 | X | O | 맞음 (2026-12-09) |
| C4 | Pagination 「공통 UX > COMM-5-i 정의 참고」 (COMM-5-i는 Info Box) | 「COMM-5-l」 참고 | | TI-SVS-01 #5 · LI-SVS-01 #4 | COMM-5-l | O | - | 맞음 (2026-12-09) |
| C5 | [Delete] → Confirm_009 (로컬 드라이브 경고) | [Delete] → Confirm_036 (Would you like to delete? / Deleted items cannot be restored.) | | TI-SVS-01-P 보기 #4 | TI-SVS-01-P-R01 (요청자 답 Q3) | X | O | 맞음 (2026-12-09) |
| C6 | 화면 이름 Sample tube Setting, 상세 Popup 이름 Sample tube details | 화면 이름 Tube Setting (경로 Setting > Tube Setting), 상세 Popup 이름 Tube Setting Details | `Sample tube details → Tube Setting Details` | 네 화면 패널 화면 이름, TI-SVS-01-P 보기 #3 · LI-SVS-01-P #2 팝업 제목 | TI-SVS-01-R01 (요청자 답 Q2 · Q1), IA | O | O | 맞음 (2026-12-09) |
| C7 | L 상세 Height · Cap Size · Body Size 필수 표시(*) | 필수 표시 없음 (선택 입력), 필수는 System Code · Name · Socket Type(Group · No.) | `Height (mm) * → Height (mm)` · `Cap Size (mm) * → Cap Size (mm)` · `Body Size (mm) * → Body Size (mm)` (L 상세) | LI-SVS-01-P | DS-0050 결정 (필수 안 1, 2026-12-09) | X | O | 맞음 (2026-12-09) |
| C8 | 치수 입력 「숫자만 입력 가능」, 출력 소수점 셋째 자리까지 | 0보다 큰 숫자만 입력 가능, 넷째 자리부터 버림 | | TI-SVS-01-P Modify #2 | DS-0050 결정 (치수 안 1, 2026-12-09) | X | O | 맞음 (2026-12-09) |
| C9 | [Save] 활성화 조건 「필수 항목 모두 입력 시」, 코드 중복 정의 없음 | 필수 항목(System Code, Name, Socket Type의 Group · No.)을 적고, System Code 또는 입력한 LIS Code가 다른 Tube와 같으면 저장하지 않음 | | TI-SVS-01-P Modify #6 | DS-0050 결정 (필수 안 1 · 중복 안 1, 2026-12-09) | X | O | 맞음 (2026-12-09) |
| C10 | 공통 글자 규칙(대소문자 · 마침표) 적용 | 공통 글자 규칙(대소문자 · 마침표) 적용 | `Tube name → Tube Name` · `Cap size (mm) → Cap Size (mm)` | TI-SVS-01 #4 | Common UX 4장 공통 글자 규칙 | O | - | 맞음 (Common UX, 2026-12-09) |
| C11 | 공통 글자 규칙(대소문자 · 마침표) 적용 | 공통 글자 규칙(대소문자 · 마침표) 적용 | `Enter LIS Code → Enter LIS code` · `Enter System Code → Enter system code` · `Tube name → Tube Name` · `Cap size (mm) → Cap Size (mm)` · `Enter Name → Enter name` · `Enter Manufacturer → Enter manufacturer` · `Enter Model → Enter model` · `Enter Catalog No. → Enter catalog no.` · `Enter Height → Enter height` · `Enter Cap Size → Enter cap size` · `Enter Body Size → Enter body size` | TI-SVS-01-P 보기 · Modify | Common UX 4장 공통 글자 규칙 | X | - | 맞음 (Common UX, 2026-12-09) |
| C12 | 공통 글자 규칙(대소문자 · 마침표) 적용 | 공통 글자 규칙(대소문자 · 마침표) 적용 | `Tube name → Tube Name` · `Cap size (mm) → Cap Size (mm)` | LI-SVS-01 #3 | Common UX 4장 공통 글자 규칙 | O | - | 맞음 (Common UX, 2026-12-09) |
| C13 | 공통 글자 규칙(대소문자 · 마침표) 적용 | 공통 글자 규칙(대소문자 · 마침표) 적용 | `Enter LIS Code → Enter LIS code` · `Enter System Code → Enter system code` · `Tube name → Tube Name` · `Cap size (mm) → Cap Size (mm)` | LI-SVS-01-P | Common UX 4장 공통 글자 규칙 | X | - | 맞음 (Common UX, 2026-12-09) |
| C14 | `Pagenation` · 목록 10행 `SYS-0010` | `Pagination` · `SYS-010` | `SYS-0010 → SYS-010` | TI-SVS-01 #4 · #5, LI-SVS-01 #3 · #4, TI-SVS-01-P · LI-SVS-01-P 목록 | 1단계 찾은 고칠 점 (오타) | O | - | 맞음 (오타, 2026-12-09) |
| C15 | L 빈 목록 · 검색 결과 없음 케이스 그림에 [Add] 있음 | [Add] 뺌 (L-IOS에 [Add] 없음) | | LI-SVS-01/Case > Case 1 · Case 2 | 1단계 찾은 고칠 점 | X | - | 맞음 (기계 검사, 2026-12-09) |
| C16 | 목록 컬럼 항목 · Pagination 유형이 디스크립션에 없음 | 기존 화면에 보이는 컬럼 항목 · Pagination 유형(Type 1 Number)을 디스크립션에 적음 | | TI-SVS-01 #4 · #5, LI-SVS-01 #3 · #4 | 기존 화면, `reference-rules/description.md` 3절 Common UX가 화면에 맡긴 것 | O | - | 맞음 (기존 화면, 2026-12-09) |
| C17 | 목록 정렬 「등록일 내림차순」 | 정렬 「Modified Date/Time 내림차순」(수정한 Tube가 맨 위로) | | TI-SVS-01 #4 · LI-SVS-01 #3 | Q1의 답 · DS-0050 결정 | O | O | 맞음 (2026-12-09) |
| C18 | T 상세 코드 칸 「LIS Code」, T 목록 열 순서 `System Code | LIS Code` | T 상세 코드 칸 「LIS Tube Code」(L과 같게), T 목록 열 순서 `LIS Code | System Code`(L과 같게) | `LIS Code → LIS Tube Code` (T 상세 보기 · Modify 칸 이름) | TI-SVS-01 #4 · TI-SVS-01/Case, TI-SVS-01-P 보기 #3 · Modify #1 · 왼쪽 목록 · TI-SVS-01-P/Case | Q2의 답 | X | O | 맞음 (2026-12-09) |
| C19 | L 빈 목록 안내 둘째 줄 「Click Add to create a new setting.」 | 둘째 줄 뺌 (L-IOS에 [Add]가 없음) | `Click Add to create a new setting. → 없음` (L 케이스) | LI-SVS-01/Case > Case 1 | Q3의 답 | X | O | 맞음 (2026-12-09) |
| C20 | 코드가 다른 Tube와 같을 때 저장하지 않음만 (알림 없음) | 저장하지 않고 Alert_058 노출 (This code is already in use. / Enter a different code.) | | TI-SVS-01-P Modify #6 | Q5의 답 · DS-0050 결정 | X | O | 맞음 (2026-12-09) |
| C21 | 메모 항목 이름 「Note」 | 메모 항목 이름 「Notes」 (언어셋 DB LID-EVT-033과 같게, UX 확정 뒤 고침) | `Note → Notes` | TI-SVS-01-P 보기 #3 · Modify · TI-SVS-01-P/Case, LI-SVS-01-P #2 | 요청자 확인 Q12의 답 | O | O | 맞음 (2026-12-09) |

## 검토 질의

## 언어셋

4단계 절차 4 (2026-12-09, Claude). 기준: `language-set/db/setting-tube.md`. 화면 MD 4개 "화면 표기 글자" 표에 대조 `있음` 줄의 Language ID를 채움. LI-SVS-01-P 표에 빠져 있던 보기 값 줄(None · Flat · Round (U-bottom) · Conical (V-bottom) · Skirted Conical · Custom · Socket G{n}, 화면 2에 저장된 값이 보임)을 더함. 필수 표시 `*`는 글자가 아니라 표시라 `Type *` · `Height (mm) *` 등은 `Type` · `Height (mm)`과 같은 글자로 봄. Alert · Confirm 문구는 Alert 카탈로그에서 다룸(화면 표기 글자 표에 없음)

| 변경 상태 | CID · 출처 | Language ID | English (변경은 변경 전 → 변경 후) | 번역 대상 (O / - 이유) | 언어셋 DB 대조 |
| --- | --- | --- | --- | --- | --- |
| 신규 | TI-SVS-01 화면 2-1 (n = 10 · 30 · 50 · 100) | LID-IVT-151 | {n} items | O | 있음 (LID-IVT-151, Inventory 메뉴 · 기준 밖) |
| 신규 | TI-SVS-01-P 화면 3 · 화면 Modify 1 | | LIS Tube Code | O | 없음 |
| DB 맞춤 (추가) | LI-SVS-01-P 화면 2 | | LIS Tube Code | O | 없음 (위 줄과 같은 새 줄) |
| 신규 | TI-SVS-01-P 화면 Modify 4 (Sample Type 첫 값 · Default) | LID-STN-268 | None | O | 있음 |
| 변경 | TI-SVS-01-P 화면 3 · 화면 Modify 1 · LI-SVS-01-P 화면 2 | LID-STN-332 | Sample tube details → Tube Setting Details | O | 없음 |
| 변경 | TI-SVS-01-P 화면 Modify 2 | LID-STN-345 | Enter Name → Enter name (표기 규칙) | O | 있음 (LID-STN-345, 표기만 다름) |
| 변경 | TI-SVS-01-P 화면 Modify 2 | LID-STN-346 | Enter Manufacturer → Enter manufacturer (표기 규칙) | O | 있음 (LID-STN-346, 표기만 다름) |
| 변경 | TI-SVS-01-P 화면 Modify 2 | LID-STN-347 | Enter Model → Enter model (표기 규칙) | O | 있음 (LID-STN-347, 표기만 다름) |
| 변경 | TI-SVS-01-P 화면 Modify 2 | LID-STN-348 | Enter Catalog No. → Enter catalog no. (표기 규칙) | O | 있음 (LID-STN-348, 표기만 다름) |
| 변경 | TI-SVS-01-P 화면 Modify 2 | LID-STN-349 | Enter Height → Enter height (표기 규칙) | O | 있음 (LID-STN-349, 표기만 다름) |
| 신규 | TI-SVS-01-P 화면 Modify 2 | | Enter cap size | O | 없음 (요청자 확인 Q13 「칸마다 따로」 - 공용 Enter Size LID-STN-350과 다른 글자) |
| 신규 | TI-SVS-01-P 화면 Modify 2 | | Enter body size | O | 없음 (요청자 확인 Q13 「칸마다 따로」 - 공용 Enter Size LID-STN-350과 다른 글자) |
| DB 맞춤 (제거) | TI-SVS-01-P (DB 비고: 플레이스홀더. Cap·Body 공용) | LID-STN-350 | Enter Size | - (제거) | 있음 (화면은 칸마다 따로, Q13) |
| 신규 | TI-SVS-01-P 화면 3 · 화면 Modify · LI-SVS-01-P 화면 2 | LID-EVT-033 | Notes (화면 Note → Notes, C21 · 요청자 확인 Q12) | O | 있음 (LID-EVT-033, Tube Setting 메뉴 파일 ref 줄 · CID 있음) |
| 제거 | LI-SVS-01 케이스 Case 1-1 | LID-STN-331 | Click Add to create a new setting. | - (제거) | 있음 (CID 칸에 LI-SVS-01 없음, DB 그대로) |
| DB 맞춤 (CID 추가) | TI-SVS-01 | LID-STN-006 | 1개 (Items) | DB 그대로 | 있음 |
| DB 맞춤 (CID 추가) | TI-SVS-01-P · LI-SVS-01-P | LID-STN-320 · LID-EVT-022 · LID-STN-016 · LID-STN-006 · LID-STN-325 · LID-STN-010 · LID-STN-012 · LID-INF-033 (Group, Information 메뉴 · 기준 밖), TI-SVS-01-P만 LID-STN-042, LI-SVS-01-P만 LID-STN-322 · LID-STN-324 | 11개 | DB 그대로 | 있음 |
| DB 맞춤 (추가) | TI-SVS-01-P 화면 3 · 화면 Modify 3 · LI-SVS-01-P 화면 2 (n = 10 ~ 50) | | Socket G{n} | - (Socket은 공통 미번역 LID-COM-TRM-225, G{n}은 코드) | 없음 |
| DB 맞춤 (제거) | TI-SVS-01 (DB 비고: 목록 개수) | LID-EVT-044 | {N} of {M} Items | - (제거) | 있음 (화면은 Items LID-STN-006) |

**새로 넣을 줄**

| English | Type | German | Portuguese | Spanish | Italian | French | 검증 상태 | 가장 긴 언어 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Tube Setting Details | title | Details der Tube-Einstellung | Detalhes da Configuração de Tube | Detalles de la Configuración de Tube | Dettagli Impostazione Tube | Détails du paramètre de tube | AI 번역 | ES |
| LIS Tube Code | txt | LIS-Tube-Code | Código de Tube LIS | Código de Tube LIS | Codice Tube LIS | Code de tube LIS | AI 번역 | PT · ES |
| Socket G{n} | txt | - | - | - | - | - | AI 번역 | - |
| Enter cap size | txt | Kappengröße eingeben | Insira o tamanho da tampa | Introduzca el tamaño de la tapa | Inserisci dimensione tappo | Saisissez la taille du bouchon | AI 번역 | ES |
| Enter body size | txt | Korpusgröße eingeben | Insira o tamanho do corpo | Introduzca el tamaño del cuerpo | Inserisci dimensione corpo | Saisissez la taille du corps | AI 번역 | ES |

- 공통 글자 규칙으로 언어셋 5줄의 표기를 화면에 맞춤: Enter Name · Enter Manufacturer · Enter Model · Enter Catalog No. · Enter Height → 첫 글자만 대문자 (Placeholder, 3단계 C11)
- UI팀에 넘길 것: 만들지 않음 — 요건 1 UI 작업 `대상 아님` (요청자 확인 Q11)

## 요청자 확인

| # | 생긴 날 | 단계 · 절차 (질문 번호 또는 `예외`) | 물은 것 | 관련된 곳 (CID · 디스크립션 번호 · Language ID) | 답을 받을 때까지 둔 모습 (예외 질문만) | 답 (날짜) |
| --- | --- | --- | --- | --- | --- | --- |
| Q1 | 2026-12-08 | 1단계 · 예외 (IA와 화면 이름이 다름) | 상세 Popup 이름: IA "Details", 화면 "Sample tube details". 어느 쪽으로 맞출지 (TI-SVS-01-R01 답과 함께) | TI-SVS-01-P · LI-SVS-01-P 패널 화면 이름 · 팝업 제목, `ia/ia-screens.csv` | 질문 대기 없이 두고 정하지 않음 | Tube Setting Details (2026-12-08) |
| Q2 | 2026-12-08 | 1단계 · 절차 5번 질문 6 | Sample Tube Setting (TI-SVS-01) 화면 이름 (TI-SVS-01-R01) | TI-SVS-01 · LI-SVS-01 | | Tube Setting (2026-12-08) |
| Q3 | 2026-12-08 | 1단계 · 절차 5번 질문 6 | Sample Tube Details (TI-SVS-01-P) [Delete] 확인 Confirm (TI-SVS-01-P-R01) | TI-SVS-01-P 보기 #4 | | 안 1 기존 삭제 확인 창 같이 씀 — Confirm_036 (2026-12-08) |
| Q4 | 2026-12-08 | 1단계 · 절차 5번 질문 6 | 입력 값 조건을 이번에 정할지 (TI-SVS-01-R02) | TI-SVS-01 · TI-SVS-01-P Modify | | 반영 (2026-12-08) |
| Q5 | 2026-12-08 | 1단계 · 절차 5번 질문 7 | 요건 목록과 흐름대로 진행 · 2단계로 넘어갈지 | 요건 1 | | 이대로 진행 · 2단계로 (2026-12-08) |
| Q6 | 2026-12-08 | 2단계 · 절차 6번 질문 1 | 정책서 > POL-TST-009 Tube Setting 필수 입력 항목 (DS-0050) | TI-SVS-01-P Modify · LI-SVS-01-P | | 안 1 등록 화면 표시대로 (2026-12-09) |
| Q7 | 2026-12-08 | 2단계 · 절차 6번 질문 1 | 정책서 > POL-TST-009 Tube Setting 코드 중복 (DS-0050) | TI-SVS-01-P Modify System Code · LIS Code | | 안 1 두 코드 모두 중복 불가 (2026-12-09) |
| Q8 | 2026-12-08 | 2단계 · 절차 6번 질문 1 | 정책서 > POL-TST-009 Tube Setting 치수 입력 범위 (DS-0050) | TI-SVS-01-P Modify #2 | | 안 1 0보다 큰 숫자, 소수점 셋째 자리까지 (2026-12-09) |
| Q9 | 2026-12-08 | 2단계 · 절차 6번 | 2단계를 마치고 3단계로 넘어갈지 | 요건 1 | | 넘어감 (2026-12-09) |
| Q10 | 2026-12-09 | 4단계 · 절차 3번 "언제" | 사용자 확인 목록과 질의가 모두 풀림. 최종으로 UX 확정을 할지 (고객 UX 검토를 기다릴지) | 요건 1 | | UX 확정함 (2026-12-09) |
| Q11 | 2026-12-09 | 4단계 · 절차 3번 순서 3 | 요건 1 UI 작업 줄 (Claude 안: 대상 — 요소 추가 · 배치 변경 C3 · C18, 화면 표기 글자 변경 C1 · C6 · C7 · C18 · C19 등). 기계 검사 한 번 더는 절차 1번 검사 뒤 고친 화면이 없어 묻지 않음, Ver은 케이스 3이라 묻지 않음 | 요건 1 | | 대상 아님 (2026-12-09) |
| Q12 | 2026-12-09 | 4단계 · 예외 (절차 4 비슷한 글자) | Tube Setting Details 메모 항목 이름: 화면 「Note」, 언어셋 DB 「Notes」(Event History와 함께 쓰는 줄) | TI-SVS-01-P 화면 3 · Modify, LI-SVS-01-P 화면 2 · LID-EVT-033 | 언어셋 줄을 정하지 않고 화면은 Note 그대로 | DB 글자로 - 화면을 Notes로 고침 (2026-12-09) → C21 |
| Q13 | 2026-12-09 | 4단계 · 예외 (절차 4 비슷한 글자) | Cap Size · Body Size 입력 안내: 화면 「Enter cap size」 · 「Enter body size」, 언어셋 DB 「Enter Size」(두 칸 공용) | TI-SVS-01-P 화면 Modify 2 · LID-STN-350 | 언어셋 줄을 정하지 않고 화면은 그대로 | 칸마다 따로 - 다른 글자, 화면 그대로 · Enter cap size · Enter body size 새 줄, LID-STN-350은 DB 맞춤 (제거) (2026-12-09) |
| Q14 | 2026-12-09 | 5단계 · 절차 2 순서 8 (Alert · Confirm 페이지 고치는 범위 밖) | Alert / Confirm 페이지 Confirm_009(로컬 드라이브 경고) 줄의 사용 화면에서 TI-SVS-01-P를 뺄지 (카탈로그에서는 뺌, 페이지 표는 CID를 더하기만 정해져 있음) | Alert / Confirm 페이지 Confirm 표 Confirm_009 줄 (4180:33300) | 그대로 둠 (Setting (LI-STN-02, TI-SVS-01-P)) | 뺌 - Setting (LI-STN-02) (2026-12-09) |

## 이 작업의 논의 대상

| 논의 대상 | 상태 (논의 중 / 결정) | 내용 한 줄 | 5단계 반영 |
| --- | --- | --- | --- |
| DS-0050 | 결정 | Tube Setting 입력 값 조건(필수 항목 · 코드 중복 · 치수 범위), POL-TST-009 `alerts`에 Confirm_036 · Alert_058, 목록 정렬 Modified Date/Time 최신순(규칙 3, 2026-12-09 Q1 답) | POL-TST-009 규칙 2 · 3 고침 · 7 · 8 더함 · alerts, DS 종료 (2026-12-09) |

## 이 작업이 남긴 것

- 재설계 후 변경 내역 메모 (4단계 UX 확정, 2026-12-09): 변경 확인 맞음 · O 줄로 화면마다 만듦. TI-SVS-01 C3 · C6 · C17 · C18 (Figma 5628:3280), TI-SVS-01-P C1 · C3 · C5 · C6 · C8 · C9 · C18 · C20 · C21 (5628:3282, 옮겨 온 v2.1.11 메모 아래, 보기 · Modify 화면으로 나눠 적음), LI-SVS-01 C6 · C17 · C19 (5628:3284), LI-SVS-01-P C1 · C6 · C7 · C21 (5628:3286). C21은 UX 확정 뒤 더함 (2026-12-09). 기획 진행 표시는 케이스 3이라 바꾸지 않음
- 다른 화면의 반영 대기 항목: 없음 (영향 화면 없음, DS-0050 6절 반영 대기 항목 없음)
- 고친 카탈로그 줄: `alert/alert-catalog.csv` Confirm_036 · Alert_017 사용 화면에 TI-SVS-01-P 더함 (2026-12-09, 3단계 4-3의 5). Confirm_009 사용 화면에서 TI-SVS-01-P 뺌 (2026-12-09, 5단계, 요청자 확인 Q14 답 「뺌」으로 Figma 표 Confirm_009 줄 Menu 칸 4180:33316도 뺌 — Figma 반영 (2026-12-09)). `alert/alert-catalog.csv` Alert_058 새 줄 (2026-12-09, 4단계 질문 대기 Q5 답 「새 Alert 만듦」, 사용 화면 TI-SVS-01-P). Alert_017 · Confirm_036 · Alert_058 Figma 반영 (2026-12-09, Alert / Confirm 페이지: Alert_058 줄 5634:107 더함, Alert_017 · Confirm_036 Menu 칸에 TI-SVS-01-P 더함, Alert 섹션 높이 108 늘림)
