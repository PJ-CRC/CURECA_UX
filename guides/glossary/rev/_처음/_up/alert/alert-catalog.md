# Alert·안내 카탈로그

> 상태: v0.5 (2026-11-30). 최신 기준: UX AI TEST 파일의 **Alert / Confirm 페이지**(`3837:3956`, Revision V2.1.17, 2026-11-13). 예전 출처는 Alert 관리 페이지 [2-1. CURECA 기획팀 공유용 Part.2 > Alert / Confirm](https://www.figma.com/design/YJGJKb3YUu0iwGdMq0myjS/2-1.-CURECA_%EA%B8%B0%ED%9A%8D%ED%8C%80-%EA%B3%B5%EC%9C%A0%EC%9A%A9-Part.2-?node-id=317-95954)(V2.1.14, 2026-10-30)입니다. 데이터: [alert-catalog.csv](alert-catalog.csv)

사용자가 실수할 수 있는 지점에 정책에 정의된 안내와 Alert이 있는지 점검하는 기준 자료입니다(헌법 8조). 문구의 원본은 Alert / Confirm 페이지이며, 이 카탈로그는 그 내용을 옮기고 화면과 맞춰 본 결과입니다.

> V2.1.17 반영 (2026-11-30): 관리 페이지에서 MS 관련 Alert · Confirm이 MS 쪽으로 옮겨지고 일부가 제거됐습니다(Alert_002, 005~012, 018, 024~030, 032~038, 045 / Confirm_006, 011, 021~025). 이 카탈로그는 그 결과를 따릅니다. MS로 옮겨진 항목은 [alert-catalog-ms.csv](alert-catalog-ms.csv)에 있습니다. 관리 페이지에서 제거됐지만 MS로 옮기지 않은 항목(Alert_002, 018, 045, Confirm_011)은 행을 남기고 사용 여부를 「삭제」로 표시했습니다.

> Alert 체계 분리 (2026-11-03 결정): Material Setup은 나중에 별도 프로그램으로 쓰일 수 있어 Alert을 일반 메뉴와 나눔. Material Setup Alert은 MS_Alert_###, MS_Confirm_### 체계로 [alert-catalog-ms.csv](alert-catalog-ms.csv)에 두고, 이 카탈로그는 일반 메뉴만 다룸.

> Toast (2026-11-19): Toast는 따로 둠. Material Setup은 `MS_Toast_###` 체계로 [toast-catalog-ms.csv](toast-catalog-ms.csv), 일반 메뉴는 [toast-catalog.csv](toast-catalog.csv). 칸은 Alert 카탈로그와 같은 이름이고 버튼 칸이 없음.

> Toast Property(등급) 기준 (2026-11-19, MS_Toast_001 ~ 018에서 읽어 냄): **Success** = 하던 일이 정상으로 끝났거나 처리됨을 알림(구성 · 적재 완료, 정상 스캔, 저장 · 적용). **Info** = 순서가 어긋났거나 다른 것을 스캔해 다음에 할 일을 안내함(○○보다 △△를 먼저 스캔, ○○ 외 항목 스캔, 교체됨).

> 글자 규칙 반영 (2026-11-30): UX가이드 4장 「공통 글자 규칙」(문장형, 마침표)을 이 카탈로그의 제목 · 부제에 반영했습니다. Figma Alert / Confirm 페이지(Alert · Confirm · Alert-ms · Confirm-ms)에도 같은 규칙과 오타 · 문법 수정을 적용해 MD와 문구가 같습니다. 바꾸기 전 문구는 「확인할 점」에 적었고, 6절에 목록이 있습니다.

## 1. 구성

| 구분 | ID | 사용 | 삭제 |
| --- | --- | --- | --- |
| Alert | 31개 | 27 (Alert_052 ~ 055 포함) | Alert_002, 003, 018, 045 |
| Confirm | 28개 | 24 (Confirm_035 포함) | Confirm_004, 005, 011, 017 |

- 관리 페이지 V2.1.17의 Alert(23개) · Confirm(23개)이 모두 「사용」과 같은 수입니다.
- 한 ID에 발생 조건이 여러 개인 경우가 있어 csv는 63행입니다 (예: Confirm_004, 005는 socket · tray · trolley 3가지).
- 등급(행 기준): Error 15행, Warning 25행, Progress 14행, Done 9행
- Alert_052 ~ 055, Confirm_035는 우리 화면이 쓰는 항목으로, 번호가 겹쳐 새 번호로 옮긴 뒤 Figma 페이지에 행을 추가했습니다(3절 1).

## 2. 칸

| 칸 | 내용 |
| --- | --- |
| ID, 종류 | `Alert_###`, `Confirm_###` / Alert, Confirm |
| 등급 | Error, Warning, Done, Progress (관리 페이지 표기) |
| 사용 여부 | 사용 / 삭제 (관리 페이지에서 취소선 또는 제거) |
| 발생 조건 | 관리 페이지의 케이스 설명 |
| 제목, 부제 | Main title, Sub title (영어 문구, 글자 규칙 반영) |
| Primary 버튼, Secondary 버튼 | 버튼 이름 |
| 버튼 동작 | 버튼을 눌렀을 때 |
| 사용 화면 (CID) | 이 ID를 부르는 화면의 CID를 쉼표(,)로 구분. 기존 작업방 메뉴 12개와 Common UX 전체를 찾아 모음. CID가 없는 프레임에서만 부르면 괄호로 적음 |
| 사용 메뉴 (기존 작업방 페이지) | 이 ID를 부르는 기존 작업방 페이지 |
| 확인할 점 | 관리 페이지와 화면이 다르거나 관리 페이지 안에서 맞지 않는 곳, 글자 규칙으로 바꾼 문구의 이전 모습 |

## 3. 관리 페이지와 화면이 다른 곳

| # | 내용 | ID |
| --- | --- | --- |
| 1 | 관리 페이지가 같은 번호를 다른 문구에 써서 새 번호로 옮긴 항목. 화면 MD · 언어셋 · 반영 대기 · 정책서의 참조는 새 번호로 고침(2026-11-30). Figma tobe 페이지(Inventory · LIS Setting · Assay Pack)도 새 번호로 고침 | Alert_052 (예전 048, TI-STN-04-02-T), Alert_053 (예전 049) · Alert_054 (예전 050) (TI-IVT-06-T, LI-IVT-06-T), Alert_055 (예전 047, 반영 대기 TI-STN-05-R06 · 정책서 POL-ACC-002), Confirm_035 (예전 031, TI-STN-08-01) |
| 2 | 관리 페이지에서 삭제됐는데 화면이 아직 부름 | Alert_003 (Event History) |
| 3 | 화면 안에 적힌 문구가 관리 페이지와 다름 | Confirm_008 (Door Control 화면: "Do you want to continue? Finishing current task, then pausing…", 관리 페이지: "Unlock the door?") |
| 4 | 관리 페이지에는 있지만 기존 작업방 화면에서 부르지 않음 (사용 화면 "없음") | Alert_019 (Confirm_012 선택 뒤에 따라 나옴). Alert_017도 기존 화면에는 없었으나 tobe 화면 TI-STN-04-01-T · 04-02-T에서 씀(Confirm_010 선택 뒤) |
| 5 | 빈 번호 | Alert 043, 044, Confirm 027. Alert 005 ~ 012, 024 ~ 030, 032 ~ 038과 Confirm 006, 021 ~ 025는 MS로 옮겨 이 카탈로그에서 비었음 |
| 6 | CID가 없는 프레임에서만 부름 | Alert_021, 022, 023, Confirm_013, 014 (Dashboard "구동 프로세스" 프레임), Alert_003 (Event History "Popup" 프레임) |
| 7 | V2.1.17 Revision에 적히지 않은 항목이 관리 페이지에 있음 | Alert_048, Alert_051 |

## 4. 관리 페이지 안에서 맞지 않는 곳

| # | 내용 | ID |
| --- | --- | --- |
| 1 | 버튼 이름과 동작 설명의 버튼이 다름 | Confirm_003 (OK / "Confirm 선택 시"), Confirm_008 (OK·Cancel / "Leave·Close 선택 시"), Confirm_012 (OK / "Continue 선택 시") |
| 2 | 제거된 Alert을 가리킴 | Confirm_029의 「Master는 Alert_045」 (Alert_045는 V2.1.17에서 제거됨). 카탈로그에서는 DS-0012로 이미 뺌 (2026-11-27) |
| 3 | Main title과 Sub title이 한 줄로 합쳐져 있음 (줄바꿈 없음) | Alert_050, Alert_051. 카탈로그에서는 나눠 적음 |
| 4 | 등급이 내용과 맞지 않아 보임 | Alert_048 (Done인데 닫으라는 안내) |
| 5 | 영어 문법 (2026-11-30 Figma · MD 모두 고침) | Alert_019 "The cancel is complete." → "The cancellation is complete." |
| 6 | 표기 | 표 머리 "Messeage", 모든 Confirm의 "Secondry button" (Secondary), 한글 칸의 "얼럿" (용어집 표준어는 Alert) |

## 5. 아직 카탈로그에 없는 것

- **ID 없는 화면 안내 문구:** 예) Door Control의 "Cannot unlock while the system is running.", "Locks automatically 5 seconds after the door is closed." 같은 뜻 문구가 두 가지로 쓰인 경우도 있습니다(`archive/glossary/review-v0.md` 화면 정정 대상).
- **Toast:** Confirm_026, 029, 030의 동작에 나오는 Toast 문구 ("The selected files have been deleted." 등)
- **발생 조건의 장비 상태 연결:** 예) Alert_013은 Module이 Running일 때. 장비 상태 정의서와 연결은 다음 단계입니다.

## 6. 글자 규칙 반영 내역 (2026-11-30)

규칙: Alert · Confirm의 제목 · 부제는 문장형(첫 글자만 대문자, 고유 명칭 · 약어 제외)이고 마침표를 찍음(`?` · `!`로 끝나면 제외).

| ID | 이전 → 지금 (제목) |
| --- | --- |
| Alert_001 | Sample Data Load Failed → Sample data load failed. |
| Alert_021 | Initialization Complete. → Initialization complete. |
| Confirm_009 | Local Storage Detected → Local storage detected. |
| Confirm_013 | System Initialization → System initialization. |
| Confirm_015 | Delete User? → Delete user? |
| Confirm_016 | Leave Without Saving? → Leave without saving? |
| 마침표만 추가 | Alert_031 · 039 · 040 · 041 · 042 · 047 · 051 · 053 · 054 · 055, Confirm_002 · 028 |

- 고유 명칭이라 그대로 둔 것: `Run Start`, `Stop Run Preparation?`, `Stop the Run?`(Run, Run Preparation은 업무 대상 · 기능 이름)
- 이전 문구는 각 행의 「확인할 점」에 적혀 있습니다. Figma 페이지에도 같은 문구가 적용됐습니다.

## 7. MS 카탈로그 갱신 (2026-11-30)

관리 페이지의 Alert-ms · Confirm-ms 섹션은 V2.1.17 이전 전체 목록을 원래 번호(`Alert_###`)로 보관한 것이라 [alert-catalog-ms.csv](alert-catalog-ms.csv)(`MS_` 번호)와 번호가 직접 이어지지 않습니다. 사용자 요청(2026-11-30)으로 **Figma 문구를 기준**으로 MS 카탈로그를 맞췄습니다.

- **행 추가:** MS_Alert_034 ~ 041, MS_Confirm_025, 026 (10행).
- **문구를 Figma 기준으로 바꾼 행 (16행):** MS_Alert_001, 002, 005, 031, 033, 034 ~ 037, MS_Confirm_018 ~ 023, 025. 바꾸기 전 문구는 각 행의 「확인할 점」에 적혀 있습니다.
- Figma의 문법 오류(`a already scanned`, `the All sections`, `The delete is complete.`)는 2026-11-30 Figma와 함께 고쳤습니다. Figma 문구가 글자 규칙과 다른 곳(마침표 · 대소문자)은 규칙을 적용한 문구로 적었습니다.
- Figma의 Alert-ms · Confirm-ms 섹션에도 글자 규칙을 적용했습니다(2026-11-30).
- **삭제 표시 (28행):** Figma Alert-ms · Confirm-ms 목록에 문구가 없는 행은 「사용 여부」 칸을 새로 만들어 「삭제」로 표시하고 행은 남겼습니다(MS_Alert_004, 011, 014, 015, 017, 020 ~ 022, 029, 030, 032, MS_Confirm_001 ~ 017). 나머지 39행은 「사용」입니다.
- MS 카탈로그 총 67행 (MS_Alert 41: 사용 30 · 삭제 11, MS_Confirm 26: 사용 9 · 삭제 17).

## 8. MS tobe 작업 인수 메모 (2026-11-30)

MS 화면 tobe는 다른 작업자가 따로 진행합니다. 이 메모 하나로 이어 갈 수 있게 적습니다.

**기준:** Alert / Confirm은 Figma `Alert / Confirm` 페이지가 기준입니다. Figma에서 사라진 항목은 화면에서 쓰지 않는 것이며, 카탈로그에서는 삭제로 표시했습니다(행은 남김).

**바뀐 것 (MS 번호 `MS_Alert_###` · `MS_Confirm_###`는 그대로, 번호를 새로 매기지 않음)**
- 삭제 표시 28개: MS_Alert_004, 011, 014, 015, 017, 020, 021, 022, 029, 030, 032, MS_Confirm_001 ~ 017. [alert-catalog-ms.csv](alert-catalog-ms.csv)에서 「사용 여부」가 「삭제」입니다. 이 문구들이 Figma 목록에서 빠진 이유와 대체 번호는 어떤 기록에도 없습니다.
- 문구를 Figma 기준으로 바꾼 16개: MS_Alert_001, 002, 005, 031, 033, 034 ~ 037, MS_Confirm_018 ~ 023, 025. 바꾸기 전 문구는 각 행의 「확인할 점」에 있습니다.
- 새로 넣은 10개: MS_Alert_034 ~ 041, MS_Confirm_025, 026.
- 글자 규칙(문장형, 마침표)은 모든 행에 적용돼 있습니다.

**삭제 번호를 아직 부르는 문서 (MS tobe 작업 때 고칠 곳)**

| 문서 | 삭제 번호 |
| --- | --- |
| policy/lod/POL-LOD-002 | A004 A015 A029 A030 A032 |
| policy/lod/POL-LOD-003 | A015 |
| policy/lod/POL-LOD-004 | A021 A032 |
| policy/mat/POL-MAT-002 | A032 |
| policy/mat/POL-MAT-003 | A014, C001 ~ C017 |
| policy/mat/POL-MAT-005 | A011 A014 |
| policy/mat/POL-MAT-006 | A011 A014 A015 A017, C001 ~ C008 |
| policy/mat/POL-MAT-007 | A004 A020 A021 A022, C007 ~ C012 |
| policy/mat/POL-MAT-008 | A004 A011 A014, C013 ~ C017 |
| policy/mat/POL-MAT-009 | A004 A032 |
| policy/mat/POL-MAT-010 | C015 |
| pending/open.md | A004 A020 A021 A022 A032, C001 C007 C013 C014 C015 C016 C017 |

(A = MS_Alert_0nn, C = MS_Confirm_0nn. 정책서 앞머리 `alerts:` 목록에도 같은 번호가 있습니다. asis 화면 MD(`screens/asis/material-setup/`)는 그대로 둡니다.)

**할 일 순서:** ① MS 화면 tobe를 그릴 때 위 번호를 쓰지 않고 이 카탈로그의 「사용」 행만 씁니다. ② 정책서와 반영 대기 목록의 위 줄은 tobe 작업 때 함께 고칩니다. 삭제 번호를 대체할 번호가 있는지는 기록에 없으니 임의로 정하지 말고 사용자에게 확인합니다.