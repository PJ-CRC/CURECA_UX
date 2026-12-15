# Alert·안내 카탈로그

> 상태: v0.5 (2026-11-30). 최신 기준: UX AI TEST 파일의 **Alert / Confirm 페이지**(`3837:3956`, Revision V2.1.17, 2026-11-13). 예전 출처는 Alert 관리 페이지 [2-1. CURECA 기획팀 공유용 Part.2 > Alert / Confirm](https://www.figma.com/design/YJGJKb3YUu0iwGdMq0myjS/2-1.-CURECA_%EA%B8%B0%ED%9A%8D%ED%8C%80-%EA%B3%B5%EC%9C%A0%EC%9A%A9-Part.2-?node-id=317-95954)(V2.1.14, 2026-10-30)입니다. 데이터: [alert-catalog.csv](alert-catalog.csv)

사용자가 실수할 수 있는 지점에 정책에 정의된 안내와 Alert이 있는지 점검하는 기준 자료입니다(헌법 8조). 문구의 원본은 Alert / Confirm 페이지이며, 이 카탈로그는 그 내용을 옮기고 화면과 맞춰 본 결과입니다.

> V2.1.17 반영 (2026-11-30): 관리 페이지에서 MS 관련 Alert · Confirm이 MS 쪽으로 옮겨지고 일부가 제거됐습니다(Alert_002, 005~012, 018, 024~030, 032~038, 045 / Confirm_006, 011, 021~025). 이 카탈로그는 그 결과를 따릅니다. MS로 옮겨진 항목은 [alert-catalog-ms.csv](alert-catalog-ms.csv)에 있습니다. 관리 페이지에서 제거됐지만 MS로 옮기지 않은 항목(Alert_002, 018, 045, Confirm_011)은 행을 남기고 사용 여부를 「삭제」로 표시했습니다.

> Alert 체계 분리 (2026-11-03 결정): Material Setup은 나중에 별도 프로그램으로 쓰일 수 있어 Alert을 일반 메뉴와 나눔. Material Setup Alert은 MS_Alert_###, MS_Confirm_### 체계로 [alert-catalog-ms.csv](alert-catalog-ms.csv)에 두고, 이 카탈로그는 일반 메뉴만 다룸.

> Toast (2026-11-19): Toast는 따로 둠. Material Setup은 `MS_Toast_###` 체계로 [toast-catalog-ms.csv](toast-catalog-ms.csv), 일반 메뉴는 [toast-catalog.csv](toast-catalog.csv)(Figma Toast 섹션 `5952:107`, 2026-12-11 만듦). 칸은 Alert 카탈로그와 같은 이름이고 버튼 칸이 없음.

> Toast Property(등급) 기준 (2026-11-19, MS_Toast_001 ~ 018에서 읽어 냄): **Success** = 하던 일이 정상으로 끝났거나 처리됨을 알림(구성 · 적재 완료, 정상 스캔, 저장 · 적용). **Info** = 순서가 어긋났거나 다른 것을 스캔해 다음에 할 일을 안내함(○○보다 △△를 먼저 스캔, ○○ 외 항목 스캔, 교체됨).

> 글자 규칙 반영 (2026-11-30): UX가이드 4장 「공통 글자 규칙」(문장형, 마침표)을 이 카탈로그의 제목 · 부제에 반영했습니다. Figma Alert / Confirm 페이지(Alert · Confirm)에도 같은 규칙과 오타 · 문법 수정을 적용해 MD와 문구가 같습니다. 바꾸기 전 문구는 「확인할 점」에 적었고, 6절에 목록이 있습니다.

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
| 2 | 화면 안에 적힌 문구가 관리 페이지와 다름 | Confirm_008 (Door Control 화면: "Do you want to continue? Finishing current task, then pausing…", 관리 페이지: "Unlock the door?") |
| 3 | 관리 페이지에는 있지만 기존 작업방 화면에서 부르지 않음 | Alert_017 · Alert_019 (Confirm_010 · Confirm_012 선택 뒤에 따라 나옴). tobe 화면 MD에서 그 Confirm 뒤에 부르는 화면을 사용 화면으로 적음 (2026-12-11) |
| 4 | 빈 번호 | Alert 043, 044, Confirm 027. Alert 005 ~ 012, 024 ~ 030, 032 ~ 038과 Confirm 006, 021 ~ 025는 MS로 옮겨 이 카탈로그에서 비었음 |
| 5 | CID가 없는 프레임에서만 부름 | Alert_021, 022, 023, Confirm_013, 014 (Dashboard "구동 프로세스" 프레임) |
| 6 | V2.1.17 Revision에 적히지 않은 항목이 관리 페이지에 있음 | Alert_048, Alert_051 |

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

## 7. MS 카탈로그 (2026-12-03 다시 정리)

> 관리 (2026-12-11부터): MS 카탈로그도 일반 메뉴와 같게 관리합니다. 화면 작업 3단계에서 카탈로그를 먼저 고치고(`flow/3-design.md` 4-3의 5), 5단계에서 Figma MS 섹션에 옮깁니다(`flow/5-done.md` 순서 8). 아래 12-03 · 12-11 내용은 Figma 섹션을 카탈로그로 옮겨 맞춘 기록입니다.

기준은 Figma Alert / Confirm 페이지의 **MS Alert (Material Setup)** · **MS Confirm (Material Setup)** · **MS Toast (Material Setup)** 섹션(2026-12-03 업로드)입니다. 예전 Alert-ms · Confirm-ms 섹션은 잘못된 자료여서 페이지에서 빠졌고, 그 섹션에 맞췄던 2026-11-30 갱신(행 추가 · 문구 변경 · 삭제 표시)은 모두 버렸습니다.

- [alert-catalog-ms.csv](alert-catalog-ms.csv)는 새 섹션 그대로 다시 썼습니다. MS_Alert 34개(사용 32 · 삭제 2), MS_Confirm 28개(모두 사용), 총 62행입니다.
- 「삭제」는 Figma에서 취소선 · 「사용 안 함」인 MS_Alert_020, 025입니다. 그 이유(필요 수량 초과 적재 허용, 유효기간이 달라도 적재 가능)는 각 행의 「확인할 점」에 있습니다.
- 「이전 ID」 칸은 뺐습니다(옛 섹션 번호와 이은 칸이라 쓸 곳이 없음). 칸 안 줄바꿈은 「 / 」로 이었습니다.
- [toast-catalog-ms.csv](toast-catalog-ms.csv)는 MS Toast 섹션과 18행 모두 같아 그대로 둡니다.

**옛 카탈로그와 달라진 번호**

| 구분 | 번호 |
| --- | --- |
| 뜻이 바뀐 번호 | MS_Alert_034 (Sample 중복 스캔 → Apply 안 한 필름 수 저장 안 됨), MS_Confirm_025 (전체 섹션 삭제 → Waste Bin/Bottle 비움 확인), MS_Confirm_026 (Waste Bin/Bottle 비움 확인 → 다른 Trolley로 다시 지정) |
| 없어진 번호 | MS_Alert_035 ~ 041 (035는 2026-12-11에 다른 뜻으로 다시 생김 - 아래) |
| 새 번호 | MS_Confirm_027, 028 |
| 삭제 → 사용 | MS_Alert_004, 011, 014, 015, 017, 021, 022, 029, 030, 032, MS_Confirm_001 ~ 017 |
| 사용 → 삭제 | MS_Alert_025 |
| 제목 문구가 바뀐 번호 | MS_Alert_004, 006, 009, 020 ~ 022, 033, MS_Confirm_002, 003, 006, 009 ~ 017, 022, 023 (specimen → sample, consumable/reagent → consumable or reagent, Tube · Box 대문자, delete → remove 등) |

- MS_Confirm_026(뜻이 바뀜) · 027(새 번호)을 부르는 화면 MD(LCR-01-02 · 01-03 · 01-03-01 · 01-04, PKI-02 · 03 · 04)는 이미 새 뜻으로 적혀 있습니다. MS_Confirm_025는 LI-TSS-WBM-P(Waste Bin/Bottle 비움 확인), MS_Confirm_028은 LI-TSS-DXI-03 · LI-TSS-DXI-05(Remove)가 부릅니다. MS_Alert_034(새 뜻)는 LI-TSS-DXI-07(변경 사항이 있는데 Apply하지 않고 storage를 닫음)이 부르고, MS_Alert_035 ~ 041을 부르는 다른 문서는 없습니다.
- 예전 8절(삭제 번호를 부르는 정책서 · 반영 대기 목록)은 그 번호가 다시 「사용」이 되어 뺐습니다.

**2026-12-11 Figma 다시 대조**

12-03 뒤 Figma MS 섹션만 바뀐 곳을 Figma 기준으로 카탈로그에 옮겼습니다. 이제 MS_Alert 35개(사용 32 · 삭제 3: 006, 020, 025), MS_Confirm 30개(모두 사용), MS_Toast 18개(삭제 1: 002)입니다.

| 구분 | 번호 |
| --- | --- |
| 새 번호 | MS_Alert_035 (Reset 완료), MS_Confirm_029 (Reset 확인), MS_Confirm_030 (Lot grouping 다시 하기) |
| 사용 → 삭제 | MS_Alert_006, MS_Toast_002 (Figma 취소선. Toast 카탈로그에는 사용 여부 칸이 없어 「확인할 점」에 적음) |
| 사용 화면 | MS_Alert_005 (LTG-02-01 → LTG-02-02), MS_Toast_001 (LTG-02-03 더함) |
| 문장 | MS_Confirm_018 발생 조건, MS_Toast_003 확인할 점 (Figma에 없는 문장을 뺌) |

- Figma MS_Confirm_029 Note의 「Remove 선택 시」는 버튼(Reset)과 달라 Figma와 카탈로그 모두 「Reset 선택 시」로 고쳤습니다.
- POL-MAT-009 규칙 5와 alerts는 아직 MS_Alert_006을 가리킵니다.
  - 2026-12-15 DS-0015: 규칙 5를 「IC Tube가 없는 PCR box도 Lot 구성」으로 고쳐 MS_Alert_006을 가리키지 않습니다. MS_Alert_024 발생 조건의 「ㄴ IC Tube가 없는 PCR Box는 제외」도 뺐습니다.
