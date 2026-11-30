---
status: 진행 중            # 진행 중 | 끝남 | 멈춤
requester: 최고관리자
menu: Instrument (INS)
cids: [TI-INS-01-T, LI-INS-01-T, LI-INS-01-P, TI-INS-02-T, LI-INS-02-T, TI-INS-02-01-P, LI-INS-02-01-P]
policies: []
cid_system:
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST (작업방 `Instrument_tobe(작업중)` 페이지)
test: false
basis_start: 2026-11-30 14:40 · history 2c8ae7be0
basis:
basis_versions:
  rules:
  policy:
  glossary:
  screens:
  common_ux:
started: 2026-11-30
---
# 작업 기록: Instrument 화면을 Instrument_tobe에 다시 그리기

## 단계

| 단계 | 끝낸 날 | 마침 점검 | 남긴 것 |
| --- | --- | --- | --- |
| 1. 시작 · 요건 정의 | 2026-11-30 | 요청자 확인 (2026-11-30) | 겹치는 다른 작업: 없음 |
| 2. 근거 · 분석 | | | |
| 3. 화면 설계 | | | |
| 4. 수정 · 확인 | | | |
| 5. 완료 | | | |

이어서 작업할 곳: 1단계 · 절차 5 요건 목록 확인 질문을 보냄(요청자 확인 1 ~ 5), 답을 기다림 (다시 읽을 곳: 1단계 `flow/1-requirements.md` 절차 5 "답을 받은 뒤" · "대상 화면의 반영 대기 항목 틀" / 작업 기록 "대상 화면의 반영 대기 항목" · "요청자 확인")

## 요청
<!-- 1단계 절차 1번. 요청 글 한두 줄과 출처, 공유 파일 (아래 "항목마다 적는 법") -->

- 요청 글: "Instrument 다시 그려줘" + 링크 https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-317000 (`Instrument_asis(작업중)` 페이지)
- 출처: Workbench 요청 R014 (BC4T-R014), 최고관리자, 2026-11-30 14:39
- 공유 파일 없음

## 요건 목록
<!-- 1단계 절차 2번(요건 · 대상 화면) · 절차 4번 순서 6(요건마다 경로). 틀은 flow/1-requirements.md "요건 목록 틀": 요건마다 `### 요건 번호. 요건` 묶음, 맨 끝에 작업이 지나가는 단계, 그 아래 "찾았지만 대상 아님" · "영향 화면" -->

### 요건 1. Instrument 메뉴의 T-IOS · L-IOS 화면을 `Instrument_asis`에서 `Instrument_tobe`에 다시 그림
- 요청 상태: 최초
- 경로 분기 기준 (근거) · 읽는 강도: 8 옮겨 다시 그림 (케이스 3, 바꾸는 요건 없음) · 케이스 3 (다시 그리기)
- 지나가는 단계: 1 → 2 → 3 → 4 → 5
- UI 작업: 대상 아님 (케이스 3 기본값, 4단계 UX 확정 때 다시 정함)

| 대상 화면 | 케이스 | 작업 대상 | 근거 |
| --- | --- | --- | --- |
| Overview Tab (TI-INS-01-T) | 3 | O | |
| Overview Tab (LI-INS-01-T) | 3 | O | |
| Door Control Popup (LI-INS-01-P) | 3 | O | |
| All Tab (TI-INS-02-T) | 3 | O | |
| All Tab (LI-INS-02-T) | 3 | O | |
| Management Popup (TI-INS-02-01-P) | 3 | O | |
| Management Popup (LI-INS-02-01-P) | 3 | O | |

- 대상 화면은 요청 글 "Instrument 다시 그려줘"와 링크(`Instrument_asis(작업중)` 페이지)를 IA의 Instrument 메뉴(`TI-INS-…` · `LI-INS-…`) 화면 7개 모두로 읽었습니다(IA `ia/ia-screens.csv` 32 ~ 34 · 187 ~ 191줄, LI-INS-01-P는 L-IOS 단독). 요청 글이 T-IOS · L-IOS를 가르지 않아 짝 화면을 모두 넣었습니다. 7개 모두 `screens/tobe/`에 화면 MD가 없어 케이스 3입니다(케이스 3 순서 4대로 `screens/tobe/instrument/`에 빈 틀을 만듦).
- 함께 걸리는 다른 화면: 해당 없음 (옮겨 다시 그리는 요건이라 바뀌는 글자 · Common UX 규칙 · 호출 동작이 없음)

작업이 지나가는 단계: 1 → 2 → 3 → 4 → 5

### 찾았지만 대상 아님

다른 화면 없음

### 영향 화면

없음 (1단계 글자 · Common UX 번호 · 호출 관계로 찾을 바뀌는 것이 없음. 2단계에서 정책으로 찾은 것을 더함)

## 읽은 화면
<!-- 1단계 절차 3번. 틀은 flow/1-requirements.md "읽은 화면 틀" -->

| 화면 (CID) | 읽은 것 (화면 MD / 기획 프레임 / 케이스 프레임 / 호출 화면) | Figma 링크 |
| --- | --- | --- |
| Overview Tab (TI-INS-01-T) | 화면 MD (asis) | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-317244 |
| Overview Tab (LI-INS-01-T) | 화면 MD (asis) | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-336180 |
| Door Control Popup (LI-INS-01-P) | 화면 MD (asis, 케이스 절 포함 - 케이스 프레임 3543:337614) | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-337511 |
| All Tab (TI-INS-02-T) | 화면 MD (asis) | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-317747 |
| All Tab (LI-INS-02-T) | 화면 MD (asis) | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-336701 |
| Management Popup (TI-INS-02-01-P) | 화면 MD (asis, 케이스 절 포함 - 「모듈별 예시 노출 예시」 프레임 3543:319005) | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-318226 |
| Management Popup (LI-INS-02-01-P) | 화면 MD (asis, 케이스 절 포함) | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-337184 |

- 호출 화면: 7개 화면이 서로 부르는 것(Tab 이동, View All, [Management] → TI/LI-INS-02-01-P, Door Control → LI-INS-01-P)은 위 MD로 읽음. 메뉴 밖으로 부르는 것은 Event History Popup (TI-EVT-P · LI-EVT-P, All Tab 1-3 · 7-1, Module Name으로 거른 채 엶), Alert_004 · Alert_L_004 (Overview 1), Confirm_008 (LI-INS-02-T 3-1), 문 닫기 안내 팝업 (LI-INS-01-P · LI-INS-02-T, 원문 Confirm_031), Alert_013 · Alert_014 · Alert_015 · Toast `Changes saved.` (TI-INS-02-01-P 3)뿐임. LI-INS-01-P는 Dashboard (LI-DAS) 5-2 [Unlock]에서도 열림

## 뒤 단계용 확인 항목(claude)
<!-- 1단계 절차 4번 순서 3. 요청자에게 보여 주지 않음. 틀은 flow/1-requirements.md "뒤 단계용 확인 항목 틀" -->

| # | 무엇 (절차 4번 순서 3 "뒤 단계로 넘김"의 1 ~ 5) | 관련된 곳 (CID · 디스크립션 번호) | 넘기는 곳 (2단계 / 3단계) | 이어진 번호 (Q · C · 논의 대상 ID / 근거로 풀림) |
| --- | --- | --- | --- | --- |
| 1 | 1. 기능 정의가 안 된 요소: Module 목록 페이지네이션, 검색 결과가 없을 때, Event History가 0건일 때 무엇을 보여 주는지 없음 | TI-INS-02-T · LI-INS-02-T #1 · #1-1 · #7 | 3단계 | |
| 2 | 1. 기능 정의가 안 된 요소: 화면에 번호 표시 `1-3`이 있으나 디스크립션에 1-3 블록이 없음 | LI-INS-02-01-P #1-3 | 3단계 | |
| 3 | 2. Alert · Confirm 보완 필요 지점: 사용 여부를 바꾼 뒤 [Cancel]로 닫을 때 묻는지 없음 | TI-INS-02-01-P #3 | 2단계 | |
| 4 | 2. Alert · Confirm 보완 필요 지점: [Unlock all doors] · Ready 상태 [Unlock]은 확인 없이 바로 잠금 해제(LI-INS-01-P), All Tab [Unlock]은 늘 Confirm_008(LI-INS-02-T) - 두 화면이 다름 | LI-INS-01-P #2-5 · #3, LI-INS-02-T #3-1 | 2단계 | |
| 5 | 4. 기존 화면과 반영 대기가 맞지 않는 곳: 기존 화면(Ver 2.1.17)은 "자동 잠금 없음, [Lock]을 눌러야 잠김"인데 반영 대기 LI-INS-01-P-R02 · R06은 "닫고 5초 뒤 자동 잠금" 기준 | LI-INS-01-P #0 · #2-5 · #2-6, LI-INS-02-T #3-1 | 2단계 (POL-EQP-008) | |
| 6 | 5. 대상 화면에서 찾은 고칠 점: 문 닫기 안내 팝업 코드 `Confirm_031` → `Alert_048` (카탈로그 Confirm_031은 Test Order 재전송, 문 닫기 안내는 Alert_048) | LI-INS-01-P #2-5 · 케이스, LI-INS-02-T #3-1 | 3단계 | |
| 7 | 5. 대상 화면에서 찾은 고칠 점: [Lock] 안내 문구가 세 가지 (`Close the door, then press Lock to lock it.` / `Close the door and press Lock. The module will resume once locked.` / `Close the door and press the 'Lock' button to resume the module`) - 하나로 맞출 값이 정해지지 않음 | LI-INS-01-P #2-6 · #2-7 · 케이스 | 2단계 (POL-EQP-008, 언어셋) | |
| 8 | 5. 대상 화면에서 찾은 고칠 점: Unit 이름이 Module-Unit 표와 다름 - Universal PCR의 Waste Bin/Bottle에 `Film Waste Bin (Upper)` (Universal PCR Unit은 `Waste Bin`), Sample Pre-treatment (1)의 Door가 `Door (Left)` · `Door (Right)` (Sample Pre-treatment Door는 `Door` 또는 `Door (Upper)` · `(Lower)` · `(Rear)`, Left · Right는 Sample Storage), 1-4 "문이 2개일 경우(=Sample Pre-treatment)" | TI-INS-02-T · LI-INS-02-T #6 · #1-4, LI-INS-01-P #2 화면 글자 | 3단계 (용어 점검) | |
| 9 | 5. 대상 화면에서 찾은 고칠 점: Tab 이름 `Ht Extraction` → `High-throughput Extraction` (`glossary/modules.csv`), T Overview Tab 순서가 다름(Consumable Storage가 맨 뒤, 다른 화면 · modules.csv는 두 번째) | TI-INS-01-T · LI-INS-01-T · TI-INS-02-T · LI-INS-02-T #1 | 3단계 (용어 점검) | |
| 10 | 5. 대상 화면에서 찾은 고칠 점: Module 이름 번호 붙여 씀 `Universal PCR(2)` · `Sample Storage(2)` · `High-throughput Extraction(2)` · `Flexible Extraction(2)` → `이름 (n)` | TI-INS-02-T · LI-INS-02-T #1 · #2 화면 글자 | 3단계 | |
| 11 | 5. 대상 화면에서 찾은 고칠 점: GNB에 다른 쪽 이름 (T 화면 `L-IOS`, L 화면 `T-IOS`), LNB 머리 `TIOS` · `LIOS` | TI-INS-01-T · LI-INS-01-T · TI-INS-02-T · LI-INS-02-T GNB · LNB | 3단계 | |
| 12 | 5. 대상 화면에서 찾은 고칠 점: L All Tab 제목 `Instruments` → `Instrument` (다른 화면과 같게) | LI-INS-02-T 화면 제목 | 3단계 | |
| 13 | 5. 대상 화면에서 찾은 고칠 점: Module 목록 열 순서가 T(`… Enabled \| Run-time(h) \| Event`)와 L(`… Enabled \| Event \| Run-time(h)`)이 다르고, 줄 값이 열 수와 맞지 않음(Connected 값 빠짐) | TI-INS-02-T · LI-INS-02-T #1 화면 글자 | 3단계 | |
| 14 | 5. 대상 화면에서 찾은 고칠 점: 범례 순서 T `Connected \| Disconnected`, L `Disconnected \| Connected` | TI-INS-01-T #5 · LI-INS-01-T #7 | 3단계 | |
| 15 | 5. 대상 화면에서 찾은 고칠 점: `hh:dd:ss` → `hh:mm:ss`, `사용되될` → `사용될`, 케이스 `Countiue` → `Continue` | TI-INS-02-T · LI-INS-02-T #7, TI-INS-02-01-P · LI-INS-02-01-P #1, LI-INS-01-P 케이스 | 3단계 | |
| 16 | 5. 대상 화면에서 찾은 고칠 점: 케이스 "Unlock all doors 사용 가능" Consumable Storage (2)가 Ready인데 `Cannot unlock while the module is running.` (상태와 문구가 맞지 않음) | LI-INS-01-P 케이스 | 3단계 | |
| 17 | 3. 이번에 넣기로 한 `대기 (확인 필요)` 항목: LI-INS-01-P-R04 Running 확인 문구("Do you want to continue? …")와 Confirm_008("Unlock the door?") 중 어느 쪽인지 | LI-INS-01-P #2-5 · 케이스 | 2단계 (`alert/`, POL-EQP-008) | |
| 18 | 3. 이번에 넣기로 한 `대기 (고객 논의)` 항목: Error Rate 표시 위치 (CA-0001) | TI-INS-02-01-P-R07 · LI-INS-02-01-P-R03, #2 | 2단계 (POL-EQP-010) | |
| 19 | 3. 이번에 넣기로 한 `대기 (정의 필요)` 항목: Running이 아닌 이유(Error, Paused 등)로 사용 여부를 바꿀 수 없을 때의 알럿 | TI-INS-02-01-P-R06, #3 | 2단계 (POL-EQP-009, `alert/`) | |
| 20 | 3. 이번에 넣기로 한 `대기 (확인 필요)` 항목: LNB에 Instrument가 두 번 | TI-INS-02-T-R10 LNB | 3단계 (공통 LNB로 그림) | |

## 대상 화면의 반영 대기 항목
<!-- 1단계 절차 3번 순서 4. 틀은 flow/1-requirements.md "대상 화면의 반영 대기 항목 틀" -->

| 묶음 (근거) | 화면 (CID) | 항목 ID | 변경 전 | 변경 후 | 반영 / 이번엔 안 함 / 제외 (바꾸지 않음) |
| --- | --- | --- | --- | --- | --- |
| 1 기준데이터 · 용어 · IA 표기 (`glossary/terms.csv`) | Overview Tab (TI-INS-01-T) | TI-INS-01-T-R02 | "Cureca 장비의 현황" | CURECA | 반영 |
| 1 기준데이터 · 용어 · IA 표기 (`glossary/terms.csv`) | Overview Tab (LI-INS-01-T) | LI-INS-01-T-R01 | "Cureca 장비의 현황" | CURECA | 반영 |
| 1 기준데이터 · 용어 · IA 표기 (`alert/alert-catalog.csv`) | Overview Tab (TI-INS-01-T) | TI-INS-01-T-R01 | 등록되지 않은 Module Tab 진입 시 "Alert_L_004" | Alert_004 | 반영 |
| 1 기준데이터 · 용어 · IA 표기 (IA) | Overview Tab (TI-INS-01-T) | TI-INS-01-T-R03 | 오른쪽 패널의 CID 칸이 "TI-INS-02-T" | TI-INS-01-T | 반영 |
| 1 기준데이터 · 용어 · IA 표기 (`glossary/status-values.csv`) | All Tab (TI-INS-02-T) | TI-INS-02-T-R01 | Connected 상태값 "Connected / Unconnected" | Connected / Disconnected | 반영 |
| 1 기준데이터 · 용어 · IA 표기 (`glossary/status-values.csv`) | All Tab (LI-INS-02-T) | LI-INS-02-T-R01 | Connected 상태값 "Connected / Unconnected" | Connected / Disconnected | 반영 |
| 1 기준데이터 · 용어 · IA 표기 (`glossary/module-units.csv`) | All Tab (TI-INS-02-T) | TI-INS-02-T-R03 | STAT Storage (Upper), STAT Storage (Lower) | STAT Storage | 반영 |
| 1 기준데이터 · 용어 · IA 표기 (`glossary/module-units.csv`) | All Tab (LI-INS-02-T) | LI-INS-02-T-R03 | STAT Storage (Upper), STAT Storage (Lower) | STAT Storage | 반영 |
| 1 기준데이터 · 용어 · IA 표기 (`glossary/terms.csv`) | All Tab (TI-INS-02-T) | TI-INS-02-T-R06 | Waste Status | Waste Bin/Bottle Status | 반영 |
| 1 기준데이터 · 용어 · IA 표기 (`glossary/terms.csv`) | All Tab (LI-INS-02-T) | LI-INS-02-T-R06 | Waste Status | Waste Bin/Bottle Status | 반영 |
| 1 기준데이터 · 용어 · IA 표기 (`glossary/terms.csv`) | All Tab (TI-INS-02-T) | TI-INS-02-T-R09 | T-IO S, Account type | T-IOS, User Type | 반영 |
| 1 기준데이터 · 용어 · IA 표기 (`glossary/terms.csv`) | All Tab (LI-INS-02-T) | LI-INS-02-T-R09 | T-IO S, Account type | T-IOS, User Type | 반영 |
| 1 기준데이터 · 용어 · IA 표기 (`glossary/terms.csv`) | Management Popup (TI-INS-02-01-P) | TI-INS-02-01-P-R01 | "Account Type의 Sevice일 경우만 노출" | User Type이 Service일 때만 | 반영 |
| 1 기준데이터 · 용어 · IA 표기 (`glossary/terms.csv`) | Management Popup (LI-INS-02-01-P) | LI-INS-02-01-P-R01 | "Account Type의 Sevice일 경우만 노출" | User Type이 Service일 때만 | 반영 |
| 2 정책을 디스크립션에 반영 (POL-EQP-001) | Overview Tab (TI-INS-01-T) | TI-INS-01-T-R06 | 3-5 "우측의 Instrument Detail Info page 참고" | 상태값은 `glossary/status-values.csv`와 POL-EQP-001 참조 | 반영 |
| 2 정책을 디스크립션에 반영 (POL-EQP-008) | Overview Tab (LI-INS-01-T) | LI-INS-01-T-R04 | 6 "기능 활성화 조건 - 공통 UX 참고 : COMM-3-a" | Door Control 잠금 해제 조건은 POL-EQP-008 참조 | 반영 |
| 2 정책을 디스크립션에 반영 (POL-EQP-008) | Door Control Popup (LI-INS-01-P) | LI-INS-01-P-R01 | Section 17 메모 "통합 상태가 Ready, Paused, Error 상태일 경우, Unlock all doors 버튼 사용 가능" | 장비 통합 상태가 Ready, Error, Paused, Not Initialized일 때 활성화 (디스크립션 3은 이미 맞음) | 반영 |
| 2 정책을 디스크립션에 반영 (`archive/glossary/review-v0.md`) | Door Control Popup (LI-INS-01-P) | LI-INS-01-P-R02 | "Locks automatically 5 seconds after the door is closed." / "The door will be automatically locked 5 seconds after it is closed." 두 가지 | 하나로 통일 | 반영 |
| 2 정책을 디스크립션에 반영 (POL-EQP-008) | Door Control Popup (LI-INS-01-P) | LI-INS-01-P-R06 | Lock 버튼 없음 (다시 잠그는 기능 없음) | 디스크립션에 Door를 닫으면 5초 뒤 자동 잠금, Run Start 때 Unlocked Door 자동 잠금을 정책 ID로 참조 | 반영 |
| 2 정책을 디스크립션에 반영 (POL-EQP-004 규칙 1·2) | Door Control Popup (LI-INS-01-P) | LI-INS-01-P-R07 | 0·3 "Unlock 1개라도 해당 되면 Module의 상태값은 Paused로 변경됨" | 뜻은 맞음, 이 뜻이 드러나게 문장 정리 | 반영 |
| 2 정책을 디스크립션에 반영 (POL-EQP-008) | Door Control Popup (LI-INS-01-P) | LI-INS-01-P-R08 | 2-5가 장비 모듈 상태 기준, 0은 통합 상태 기준 | 장비 통합 상태별 허용과 조건부 허용 Module 기준으로 통일 | 반영 |
| 2 정책을 디스크립션에 반영 (DS-0010, POL-EQP-008 규칙 11) | Door Control Popup (LI-INS-01-P) | LI-INS-01-P-R09 | Run 중 잠금 해제 후 Door를 열지 않은 경우의 동작이 없음 | Run 중 잠금 해제 후 Door를 열지 않아도 Paused 유지 | 반영 |
| 2 정책을 디스크립션에 반영 (DS-0009, POL-EQP-004 규칙 1) | Door Control Popup (LI-INS-01-P) | LI-INS-01-P-R10 | "Unlock 1개라도 해당 되면 … Paused로 변경됨" | 장비 모듈 상태가 Error인 Module은 잠금을 해제해도 Error 유지 | 반영 |
| 2 정책을 디스크립션에 반영 (POL-EQP-008, `alert/alert-catalog.md` 3절) | All Tab (LI-INS-02-T) | LI-INS-02-T-R08 | 3 "Unlock을 클릭 시,", 3-1 "클릭 시," 문장이 끊김 | [Unlock]을 누르면 Door Control 흐름(POL-EQP-008)으로 정리. Confirm_008 문구 확인 필요 | 반영 |
| 2 정책을 디스크립션에 반영 (POL-EQP-009) | Management Popup (LI-INS-02-01-P) | LI-INS-02-01-P-R02 | 조회 전용임이 디스크립션에 분명하지 않음 | L-IOS는 모든 User Type이 조회만 (Enabled 변경 없음) | 반영 |
| 2 정책을 디스크립션에 반영 (POL-EQP-009, `policy/permission-matrix.csv`) | Management Popup (TI-INS-02-01-P) | TI-INS-02-01-P-R03 | Enabled 변경 권한이 화면에 없음 | 변경은 User Type이 Service일 때만, Admin·User는 조회만 | 반영 |
| 2 정책을 디스크립션에 반영 (POL-EQP-009) | Management Popup (TI-INS-02-01-P) | TI-INS-02-01-P-R04 | 변경 가능 조건 "CURECA 구동 상태값이 Ready 및 not initialized일 경우" | 장비 통합 상태가 Ready 또는 Not Initialized이고 장비 모듈 상태가 Ready 또는 Not Initialized일 때 | 반영 |
| 2 정책을 디스크립션에 반영 (POL-EQP-009) | Management Popup (TI-INS-02-01-P) | TI-INS-02-01-P-R05 | Device Unit 설정 대상이 정해져 있지 않음 | 한 Module 안에 같은 Device Unit이 2대 이상일 때만 Device Unit별로 설정 | 반영 |
| 3 디스크립션 · 화면 글자 정리 (오타) | Overview Tab (TI-INS-01-T) | TI-INS-01-T-R05 | Enablde, Dignosctics | Enabled, Diagnostics | 반영 |
| 3 디스크립션 · 화면 글자 정리 (오타) | Overview Tab (LI-INS-01-T) | LI-INS-01-T-R03 | Enablde, Dignosctics | Enabled, Diagnostics | 반영 |
| 3 디스크립션 · 화면 글자 정리 (Figma 버전 메모 v2.1.06, POL-EQP-009) | Overview Tab (TI-INS-01-T) | TI-INS-01-T-R04 | 3-2가 "Total / In Use / Not in Use" | 화면의 "Enabled n · Total n (Disabled n)"에 맞춤 | 반영 |
| 3 디스크립션 · 화면 글자 정리 (Figma 버전 메모 v2.1.06, POL-EQP-009) | Overview Tab (LI-INS-01-T) | LI-INS-01-T-R02 | 3-2가 "Total / In Use / Not in Use" | 화면의 "Enabled n · Total n (Disabled n)"에 맞춤 | 반영 |
| 3 디스크립션 · 화면 글자 정리 (화면 글자와 디스크립션 6) | Overview Tab (LI-INS-01-T) | LI-INS-01-T-R05 | Door 버튼 라벨이 화면은 "Door Control", 디스크립션은 "Unlock 버튼" | 하나로 통일 | 반영 |
| 3 디스크립션 · 화면 글자 정리 (같음) | Door Control Popup (LI-INS-01-P) | LI-INS-01-P-R03 | "Cannot unlock while the module is running." / "Cannot unlock while the system is running." 두 가지 | 쓰임을 구분하거나 하나로 통일 | 반영 |
| 3 디스크립션 · 화면 글자 정리 (오타) | Door Control Popup (LI-INS-01-P) | LI-INS-01-P-R05 | Ruuning, Lcok | Running, Lock | 반영 |
| 3 디스크립션 · 화면 글자 정리 (이름 (번호) 띄어쓰기) | All Tab (TI-INS-02-T) | TI-INS-02-T-R05 | Liquid Waste Bottle(Upper), Sample Storage(2) 등 | Liquid Waste Bottle (Upper), Sample Storage (2) | 반영 |
| 3 디스크립션 · 화면 글자 정리 (이름 (번호) 띄어쓰기) | All Tab (LI-INS-02-T) | LI-INS-02-T-R05 | Liquid Waste Bottle(Upper), Sample Storage(2) 등 | Liquid Waste Bottle (Upper), Sample Storage (2) | 반영 |
| 3 디스크립션 · 화면 글자 정리 (오타) | Management Popup (TI-INS-02-01-P) | TI-INS-02-01-P-R02 | [Cancle], Datail | [Cancel], Detail | 반영 |
| 3 디스크립션 · 화면 글자 정리 (오타) | Management Popup (LI-INS-02-01-P) | LI-INS-02-01-P-R04 | Datail | Detail | 반영 |
| 3 디스크립션 · 화면 글자 정리 (LI-INS-02-01-P) | Management Popup (TI-INS-02-01-P) | TI-INS-02-01-P-R08 | 표 헤더 "Enable" | Enabled (L-IOS, All Tab과 같게) | 반영 |
| 4 무엇으로 바꿀지 아직 정해지지 않은 항목 (`alert/alert-catalog.md` 3절) | Door Control Popup (LI-INS-01-P) | LI-INS-01-P-R04 | 확인 문구 "Do you want to continue? Finishing current task, then pausing…" | Confirm_008 ("Unlock the door?")과 다름. 어느 쪽이 맞는지 확인 후 통일 - 대기 (확인 필요) | 반영 |
| 4 무엇으로 바꿀지 아직 정해지지 않은 항목 (POL-EQP-010, CA-0001) | Management Popup (TI-INS-02-01-P) | TI-INS-02-01-P-R07 | Error Rate 표시 위치 | 고객 논의 중(CA-0001) - 대기 (고객 논의) | 반영 |
| 4 무엇으로 바꿀지 아직 정해지지 않은 항목 (POL-EQP-010, CA-0001) | Management Popup (LI-INS-02-01-P) | LI-INS-02-01-P-R03 | Error Rate 표시 위치 | 고객 논의 중(CA-0001) - 대기 (고객 논의) | 반영 |
| 4 무엇으로 바꿀지 아직 정해지지 않은 항목 (POL-EQP-009, 헌법 8조) | Management Popup (TI-INS-02-01-P) | TI-INS-02-01-P-R06 | Running이 아닌 이유(Error, Paused 등)로 바꿀 수 없을 때의 알럿이 없음 (Alert_013은 running만) | 알럿 정의 필요 - 대기 (정의 필요) | 반영 |
| 4 무엇으로 바꿀지 아직 정해지지 않은 항목 (화면 글자) | All Tab (TI-INS-02-T) | TI-INS-02-T-R10 | LNB에 Instrument가 두 번 | 확인 필요 (디자인 화면 기준) - 대기 (확인 필요) | 반영 |

- 묶음 2의 LI-INS-01-P-R02 · R06은 "닫고 5초 뒤 자동 잠금" 기준인데 기존 화면(Ver 2.1.17)은 이미 [Lock] 버튼 · 자동 잠금 없음으로 바뀌어 있음. 반영하면 2단계에서 POL-EQP-008과 대조해 정함(뒤 단계용 확인 항목 5)
- 묶음 4의 TI-INS-02-T-R10은 지금 asis 화면 MD의 LNB에 Instrument가 한 번뿐임. 다시 그릴 때 공통 LNB로 그리면 풀림

## 근거
<!-- 2단계. 틀은 flow/2-evidence.md "작업 기록에 쓰는 것"의 "근거 틀" -->

## 설계
<!-- 3단계. 틀은 flow/3-design.md "남는 것". 질문 대기 · 변경 확인은 이 절이 아니라 아래 표에 적음 -->

## 질문 대기
<!-- 사용자 확인 목록의 질문 대기. 원본은 이 표(화면 MD에는 두지 않음). 번호 Q1 · Q2 …는 작업 하나에 통번호. 줄은 지우지 않음 -->

| 번호 (Q) | 질문 | 관련된 곳 (CID · 디스크립션 번호) | 논의 대상 | T · L 같음 | 풀린 날 · 어떻게 |
| --- | --- | --- | --- | --- | --- |

## 변경 확인
<!-- 사용자 확인 목록의 변경 확인이자 이 작업으로 화면에서 바뀐 요소의 목록. 원본은 이 표. 줄은 지우지 않음 -->

| 번호 (C) | 기존 화면 | 바꿔 그린 것 | 화면 표기 글자 (기존 → 새) | 관련된 곳 (CID · 디스크립션 번호) | 근거 | T · L 같음 | 업데이트 메모 (O / -) | 확인한 날 · 답 (맞음 / 되돌림) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |

## 검토 질의
<!-- 4단계 절차 2번. 틀은 flow/4-revise-verify.md "검토 질의 틀" -->

## 언어셋
<!-- 4단계 절차 4번. 틀은 flow/4-revise-verify.md "언어셋 틀" -->

## 요청자 확인
<!-- 요청자에게 물은 것을 모두 한 줄씩 적음. 줄은 지우지 않음 -->

| # | 생긴 날 | 단계 · 절차 (질문 번호 또는 `예외`) | 물은 것 | 관련된 곳 (CID · 디스크립션 번호 · Language ID) | 답을 받을 때까지 둔 모습 (예외 질문만) | 답 (날짜) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 2026-11-30 | 1단계 · 절차 5 (질문 6) | 반영 대기 묶음 1 (기준데이터 · 용어 · IA 표기, 14개)을 이번에 반영할지 | 「대상 화면의 반영 대기 항목」 묶음 1 | | 추천대로 진행 (2026-11-30) |
| 2 | 2026-11-30 | 1단계 · 절차 5 (질문 6) | 반영 대기 묶음 2 (정책을 디스크립션에 반영, 14개)를 이번에 반영할지 | 「대상 화면의 반영 대기 항목」 묶음 2 | | 추천대로 진행 (2026-11-30) |
| 3 | 2026-11-30 | 1단계 · 절차 5 (질문 6) | 반영 대기 묶음 3 (디스크립션 · 화면 글자 정리, 12개)을 이번에 반영할지 | 「대상 화면의 반영 대기 항목」 묶음 3 | | 추천대로 진행 (2026-11-30) |
| 4 | 2026-11-30 | 1단계 · 절차 5 (질문 6) | 반영 대기 묶음 4 (무엇으로 바꿀지 아직 정해지지 않은 항목, 5개)를 이번에 넣을지 | 「대상 화면의 반영 대기 항목」 묶음 4 | | 추천대로 진행 (2026-11-30) |
| 5 | 2026-11-30 | 1단계 · 절차 5 (질문 7) | 요건 목록과 흐름(1 → 2 → 3 → 4 → 5)대로 진행하고 2단계로 넘어갈지 | 「요건 목록」 요건 1 | | 추천대로 진행 (2026-11-30) |

## 이 작업의 논의 대상
<!-- 2 · 3 · 4단계가 논의 대상을 만들거나 결정 줄을 더할 때마다 한 줄. 5단계는 `결정`인 줄을 반영함 -->

| 논의 대상 | 상태 (논의 중 / 결정) | 내용 한 줄 | 5단계 반영 |
| --- | --- | --- | --- |

## 이 작업이 남긴 것

- 다른 화면의 반영 대기 항목:
- 고친 카탈로그 줄:
