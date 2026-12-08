| 이대로 진행 · 2단계로 (2026-12-08) || 반영 (2026-12-08) || 안 1 기존 삭제 확인 창 같이 씀 — Confirm_036 (2026-12-08) || Tube Setting (2026-12-08) || Tube Setting Details (2026-12-08) |---
status: 진행 중            # 진행 중 | 끝남 | 멈춤
requester: 서보경
menu: Setting · Tube Setting (SVS)
cids: [TI-SVS-01, TI-SVS-01-P, LI-SVS-01, LI-SVS-01-P]
policies: []
cid_system:
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5373-273140 (작업방 UX-AI-TEST · Tube Setting_tobe(작업중) 페이지)
test: false
basis_start: 2026-12-08 10:30 · history d950d731d
basis:
basis_versions:
  rules:
  policy:
  glossary:
  screens:
  common_ux:
started: 2026-12-08
---
# 작업 기록: Tube Setting 메뉴를 tobe 페이지로 옮겨 다시 그리기

## 단계

| 단계 | 끝낸 날 | 마침 점검 | 남긴 것 |
| --- | --- | --- | --- |
| 1. 시작 · 요건 정의 | 2026-12-08 | 요청자 확인 (2026-12-08) | 겹치는 다른 작업: 없음 |
| 2. 근거 · 분석 | | | |
| 3. 화면 설계 | | | |
| 4. 수정 · 확인 | | | |
| 5. 완료 | | | |

이어서 작업할 곳: 2단계 · 절차 1번부터 (1단계 끝, 요청자 답 Q1 ~ Q5 반영)

## 요청

- 요청 글: 「tube setting 메뉴 옮겨줘」(R017) → 「아니 이전것을 복사하라는 것이 아니잖아. 메뉴 옮기기로 케이스3 로 진행해달라는 의미잖아요」(R018)
- 출처: Workbench 요청 R017 (JKSB-R017, 서보경, 2026-12-08) · R018 (JKSB-R018, 서보경, 2026-12-08). R017에서 asis 프레임을 tobe 페이지에 복사만 했고, 그 복사본은 R018 시작 때 tobe 페이지에 없음(빈 페이지 확인, 2026-12-08)
- 공유 파일: 이전 작업 페이지 [Tube Setting_asis(작업중)](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-618103) (작업방 UX-AI-TEST)

## 요건 목록

### 요건 1. Tube Setting 메뉴(TI-SVS-01 · TI-SVS-01-P · LI-SVS-01 · LI-SVS-01-P)를 Tube Setting_asis에서 Tube Setting_tobe로 옮겨 다시 그림
- 요청 상태: 최초
- 경로 분기 기준 (근거) · 읽는 강도: 8 옮겨 다시 그림 (케이스 3, 바꾸는 요건 없이 asis 화면을 tobe에 다시 그림) · 케이스 3 (다시 그리기)
- 지나가는 단계: 1 → 2 → 3 → 4 → 5
- UI 작업: 대상 아님 (케이스 3 기본값, 4단계 UX 확정 때 다시 정함)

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
| 1 | 1. 기능 정의가 안 된 요소: 목록 위 `100` 드롭다운(한 페이지에 보이는 개수) 설명이 없음 (COMM-5-g에 있는지 3단계에서 봄) | TI-SVS-01 #2 · LI-SVS-01 #2 | 3단계 | |
| 2 | 1. 기능 정의가 안 된 요소: 목록 정렬 "등록일 내림차순"인데 목록에 등록일 열이 없고 Modified Date/Time만 있음 | TI-SVS-01 #4 · LI-SVS-01 #3 | 3단계 질문 대기 | |
| 3 | 1. 기능 정의가 안 된 요소: [Search] "&검색어% Like 검색" 표현 (COMM-5-s 검색 정의로 풀 수 있는지 3단계에서 봄) | TI-SVS-01 #1-2 · LI-SVS-01 #1-2 | 3단계 | |
| 4 | 2. Alert · Confirm 보완 필요 지점: [Add]로 만든 빈 행에서 [Save] 없이 다른 행을 누를 때 묻는지 없음 (Modify #1 이탈 정의가 신규 생성에도 걸리는지) | TI-SVS-01-P 보기 #1 · Modify #1 | 2단계 | |
| 5 | 4. 기존 화면과 기준 자료를 대어 볼 곳: Sample Type 목록(Swab ~ Semen) · Bottom Type 목록 · Socket Type Group(G10 ~ G50) · No.(None, 1 ~ 9) 값이 기준데이터 · POL-TST-009와 같은지 | TI-SVS-01-P Modify #2-1 · #3 · #4 | 2단계 | |
| 6 | 5. 대상 화면에서 찾은 고칠 점: 코드 칸 이름이 T 상세 `LIS Code`, L 상세 `LIS Tube Code`로 다름 (ver 메모 v2.1.11 「LIS Code → LIS Tube Code」), 목록 열 순서 T `System Code \| LIS Code` · L `LIS Code \| System Code` (ver 메모 「SYS Code ↔ LIS Tube Code」 순서 변경) | TI-SVS-01-P · LI-SVS-01-P 상세 · TI-SVS-01 · LI-SVS-01 목록 | 3단계 질문 대기 | |
| 7 | 5. 대상 화면에서 찾은 고칠 점: 필수 표시(*)가 L 상세에만 Height · Cap Size · Body Size · Type에 있음 (T 상세는 System Code · Name · Group · No.만) | TI-SVS-01-P · LI-SVS-01-P 상세 | 3단계 질문 대기 | |
| 8 | 5. 대상 화면에서 찾은 고칠 점: `Pagenation` → `Pagination` | TI-SVS-01 #5 · LI-SVS-01 #4 | 3단계 | |
| 9 | 5. 대상 화면에서 찾은 고칠 점: 목록 검색 입력 안내 `Enter LIS code` · `Enter system code` → `Enter LIS Code` · `Enter System Code` (상세 화면과 같게), 목록 머리 `Cap size (mm)` → `Cap Size (mm)` (상세와 같게) | TI-SVS-01 · LI-SVS-01 #1 · 목록 머리 | 3단계 | |
| 10 | 5. 대상 화면에서 찾은 고칠 점: 예시 값 `SYS-0010` → `SYS-010` | TI-SVS-01 · LI-SVS-01 목록 10번째 줄 | 3단계 | |
| 11 | 5. 대상 화면에서 찾은 고칠 점: L 세부정의 예시 화면에 L에는 없는 [Add]가 그려짐 → [Add] 뺌 | LI-SVS-01 / 세부정의 | 3단계 | |
| 12 | 3. 이번에 넣기로 한 `대기 (확인 필요)` 항목: TI-SVS-01-R02 입력 값 조건 (System Code · LIS Code 형식 · 중복 허용, Height · Cap Size · Body Size 입력 범위) — POL-TST-009 · 기준데이터로 풀리는지 봄, 못 풀면 3단계 질문 대기 | TI-SVS-01-P Modify #2 · TI-SVS-01-R02 | 2단계 | |

## 대상 화면의 반영 대기 항목

| 묶음 (근거) | 화면 (CID) | 항목 ID | 변경 전 | 변경 후 | 반영 / 이번엔 안 함 / 제외 (바꾸지 않음) |
| --- | --- | --- | --- | --- | --- |
| 1 IA (기준 자료 변경) | Sample Tube Setting (TI-SVS-01) | TI-SVS-01-R01 | 화면 이름 "Sample tube Setting", IA "Tube Setting" | 「Tube Setting」 (패널 화면 이름 · 경로 Setting > Tube Setting, LI-SVS-01 같게), 상세 Popup 「Tube Setting Details」 (TI-SVS-01-P · LI-SVS-01-P, IA "Details"는 그대로) | 반영 (2026-12-08 요청자 답 Q2 · Q1) |
| 2 Alert 카탈로그 (기준 자료 변경) | Sample Tube Details (TI-SVS-01-P) | TI-SVS-01-P-R01 | [Delete] → Confirm_009 (Local storage detected. 로컬 드라이브 경고) | 보기 #4 [Delete] → Confirm_036 (Would you like to delete? / Deleted items cannot be restored. · Delete / Cancel), 카탈로그 Confirm_036 사용 화면에 TI-SVS-01-P 더함 | 반영 (2026-12-08 요청자 답 Q3 안 1) |
| 3 Claude가 안을 만든 항목 (`대기 (확인 필요)`) | Sample Tube Setting (TI-SVS-01) | TI-SVS-01-R02 | 입력 값 조건(코드 형식, 치수 범위, 중복 여부)이 목록 화면에 없음 | 2 · 3단계에서 정함: System Code · LIS Code 형식과 중복 허용, Height · Cap Size · Body Size 입력 범위를 POL-TST-009에 넣고 Modify 화면 디스크립션에 풀어 씀 (정의 없음) | 반영 (2026-12-08 요청자 답 Q4) |

## 근거

## 설계

## 질문 대기

| 번호 (Q) | 질문 | 관련된 곳 (CID · 디스크립션 번호) | 논의 대상 | T · L 같음 | 풀린 날 · 어떻게 |
| --- | --- | --- | --- | --- | --- |

## 변경 확인

| 번호 (C) | 기존 화면 | 바꿔 그린 것 | 화면 표기 글자 (기존 → 새) | 관련된 곳 (CID · 디스크립션 번호) | 근거 | T · L 같음 | 업데이트 메모 (O / -) | 확인한 날 · 답 (맞음 / 되돌림) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |

## 검토 질의

## 언어셋

## 요청자 확인

| # | 생긴 날 | 단계 · 절차 (질문 번호 또는 `예외`) | 물은 것 | 관련된 곳 (CID · 디스크립션 번호 · Language ID) | 답을 받을 때까지 둔 모습 (예외 질문만) | 답 (날짜) |
| --- | --- | --- | --- | --- | --- | --- |
| Q1 | 2026-12-08 | 1단계 · 예외 (IA와 화면 이름이 다름) | 상세 Popup 이름: IA "Details", 화면 "Sample tube details". 어느 쪽으로 맞출지 (TI-SVS-01-R01 답과 함께) | TI-SVS-01-P · LI-SVS-01-P 패널 화면 이름 · 팝업 제목, `ia/ia-screens.csv` | 질문 대기 없이 두고 정하지 않음 | Tube Setting Details (2026-12-08) |
| Q2 | 2026-12-08 | 1단계 · 절차 5번 질문 6 | Sample Tube Setting (TI-SVS-01) 화면 이름 (TI-SVS-01-R01) | TI-SVS-01 · LI-SVS-01 | | Tube Setting (2026-12-08) |
| Q3 | 2026-12-08 | 1단계 · 절차 5번 질문 6 | Sample Tube Details (TI-SVS-01-P) [Delete] 확인 Confirm (TI-SVS-01-P-R01) | TI-SVS-01-P 보기 #4 | | 안 1 기존 삭제 확인 창 같이 씀 — Confirm_036 (2026-12-08) |
| Q4 | 2026-12-08 | 1단계 · 절차 5번 질문 6 | 입력 값 조건을 이번에 정할지 (TI-SVS-01-R02) | TI-SVS-01 · TI-SVS-01-P Modify | | 반영 (2026-12-08) |
| Q5 | 2026-12-08 | 1단계 · 절차 5번 질문 7 | 요건 목록과 흐름대로 진행 · 2단계로 넘어갈지 | 요건 1 | | 이대로 진행 · 2단계로 (2026-12-08) |

## 이 작업의 논의 대상

| 논의 대상 | 상태 (논의 중 / 결정) | 내용 한 줄 | 5단계 반영 |
| --- | --- | --- | --- |

## 이 작업이 남긴 것

- 다른 화면의 반영 대기 항목:
- 고친 카탈로그 줄:
