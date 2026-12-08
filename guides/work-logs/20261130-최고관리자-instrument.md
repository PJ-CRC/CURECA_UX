---
status: 끝남            # 진행 중 | 끝남 | 멈춤
requester: 최고관리자
menu: Instrument (INS)
cids: [TI-INS-01-T, LI-INS-01-T, LI-INS-01-P, TI-INS-02-T, LI-INS-02-T, TI-INS-02-01-P, LI-INS-02-01-P]
policies: [POL-EQP-008, POL-EQP-004, POL-EQP-001]
cid_system:
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST (작업방 `Instrument_tobe(작업중)` 페이지)
test: false
basis_start: 2026-11-30 14:40 · history 2c8ae7be0
basis: 2026-11-30 16:28 · history 8efc5dad3
basis_versions:
  rules: CURECA 작업규칙 @2026-11-30 16:01
  policy: CURECA 정책서 @2026-11-30 16:20
  glossary: 기준데이터 @2026-11-30 14:36
  screens: 화면 정의서 @2026-11-30 16:26
  common_ux: Common UX (common-ux/comm-index.md) @2026-11-30 13:19
started: 2026-11-30
---
# 작업 기록: Instrument 화면을 Instrument_tobe에 다시 그리기

## 단계

| 단계 | 끝낸 날 | 마침 점검 | 남긴 것 |
| --- | --- | --- | --- |
| 1. 시작 · 요건 정의 | 2026-11-30 | 요청자 확인 (2026-11-30) | 겹치는 다른 작업: 없음 |
| 2. 근거 · 분석 | 2026-11-30 | 요청자 확인 (2026-11-30) | 정책 수정 범위 2 (DS-0017 · DS-0018 결정), 질문 대기 6 · 변경 확인 39 |
| 3. 화면 설계 | 2026-11-30 | 기계 검사 통과 (2026-11-30) | 화면 7개 · 케이스 프레임 5개, 질문 대기 9 (미해결 7) · 변경 확인 51 (미해결 34) |
| 4. 수정 · 확인 | 2026-11-30 | 통과 (2026-11-30) | UX 확정 (2026-11-30) · 내부 검토 반영 (요청자가 고객 UX 검토 없이 확정, Workbench R014 답 2026-11-30) · UI 확정 (2026-11-30, 고객 UI 검토에서 바뀐 것 없음) |
| 5. 완료 | 2026-12-02 | 통과 (2026-12-02) | 반영. 마침 점검에서 이 작업이 만든 반영 대기 항목 ID가 이미 있던 LI-TSS-WBM-P-R04와 겹쳐 LI-TSS-WBM-P-R10으로 고침 (pending/open.md · DS-0017 · 이 기록, 2026-12-02, Claude) |

이어서 작업할 곳: 5단계 · 끝남 (2026-12-02)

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
- UI 작업: ~~대상 아님 (케이스 3 기본값, 4단계 UX 확정 때 다시 정함)~~ 대상 · 바뀜 (2026-11-30, 요청자 확인, 배치 · 요소와 화면 표기 글자가 바뀜 - 요청자 확인 10)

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

| 화면 (CID) | 작성자 | 영향 (화면 변경 / 디스크립션 변경 / 확인 필요) | 무엇 때문 (요건 번호 · 정책) | 찾은 곳 (1단계 글자 · Common UX 번호 · 호출 관계 / 2단계 정책) | 처리 (반영 대기 항목 ID) |
| --- | --- | --- | --- | --- | --- |
| Confirm Empty (LI-TSS-WBM-P) | BREX | 확인 필요 | 요건 1 · DS-0017 (Door Control과 같은 UI의 Door 잠금 방식) | 2단계 정책 (POL-EQP-008) | 반영 대기 (LI-TSS-WBM-P-R10) |

- 1단계 글자 · Common UX 번호 · 호출 관계로는 없음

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
| 1 | 1. 기능 정의가 안 된 요소: Module 목록 페이지네이션, 검색 결과가 없을 때, Event History가 0건일 때 무엇을 보여 주는지 없음 | TI-INS-02-T · LI-INS-02-T #1 · #1-1 · #7 | 3단계 | C45 (Common UX Basic Table · Pagination으로 그림, 빈 목록 · 0건은 Common UX 빈 목록) |
| 2 | 1. 기능 정의가 안 된 요소: 화면에 번호 표시 `1-3`이 있으나 디스크립션에 1-3 블록이 없음 | LI-INS-02-01-P #1-3 | 3단계 | Q7 |
| 3 | 2. Alert · Confirm 보완 필요 지점: 사용 여부를 바꾼 뒤 [Cancel]로 닫을 때 묻는지 없음 | TI-INS-02-01-P #3 | 2단계 | Q9 |
| 4 | 2. Alert · Confirm 보완 필요 지점: [Unlock all doors] · Ready 상태 [Unlock]은 확인 없이 바로 잠금 해제(LI-INS-01-P), All Tab [Unlock]은 늘 Confirm_008(LI-INS-02-T) - 두 화면이 다름 | LI-INS-01-P #2-5 · #3, LI-INS-02-T #3-1 | 2단계 | C33 · Q1 |
| 5 | 4. 기존 화면과 반영 대기가 맞지 않는 곳: 기존 화면(Ver 2.1.17)은 "자동 잠금 없음, [Lock]을 눌러야 잠김"인데 반영 대기 LI-INS-01-P-R02 · R06은 "닫고 5초 뒤 자동 잠금" 기준 | LI-INS-01-P #0 · #2-5 · #2-6, LI-INS-02-T #3-1 | 2단계 (POL-EQP-008) | DS-0017 · Q4 |
| 6 | 5. 대상 화면에서 찾은 고칠 점: 문 닫기 안내 팝업 코드 `Confirm_031` → `Alert_048` (카탈로그 Confirm_031은 Test Order 재전송, 문 닫기 안내는 Alert_048) | LI-INS-01-P #2-5 · 케이스, LI-INS-02-T #3-1 | 3단계 | C31 |
| 7 | 5. 대상 화면에서 찾은 고칠 점: [Lock] 안내 문구가 세 가지 (`Close the door, then press Lock to lock it.` / `Close the door and press Lock. The module will resume once locked.` / `Close the door and press the 'Lock' button to resume the module`) - 하나로 맞출 값이 정해지지 않음 | LI-INS-01-P #2-6 · #2-7 · 케이스 | 2단계 (POL-EQP-008, 언어셋) | Q5 |
| 8 | 5. 대상 화면에서 찾은 고칠 점: Unit 이름이 Module-Unit 표와 다름 - Universal PCR의 Waste Bin/Bottle에 `Film Waste Bin (Upper)` (Universal PCR Unit은 `Waste Bin`), Sample Pre-treatment (1)의 Door가 `Door (Left)` · `Door (Right)` (Sample Pre-treatment Door는 `Door` 또는 `Door (Upper)` · `(Lower)` · `(Rear)`, Left · Right는 Sample Storage), 1-4 "문이 2개일 경우(=Sample Pre-treatment)" | TI-INS-02-T · LI-INS-02-T #6 · #1-4, LI-INS-01-P #2 화면 글자 | 3단계 (용어 점검) | C14 · 2단계 질문 4 (Sample Pre-treatment 제조사별 Door) |
| 9 | 5. 대상 화면에서 찾은 고칠 점: Tab 이름 `Ht Extraction` → `High-throughput Extraction` (`glossary/modules.csv`), T Overview Tab 순서가 다름(Consumable Storage가 맨 뒤, 다른 화면 · modules.csv는 두 번째) | TI-INS-01-T · LI-INS-01-T · TI-INS-02-T · LI-INS-02-T #1 | 3단계 (용어 점검) | C16 · C17 |
| 10 | 5. 대상 화면에서 찾은 고칠 점: Module 이름 번호 붙여 씀 `Universal PCR(2)` · `Sample Storage(2)` · `High-throughput Extraction(2)` · `Flexible Extraction(2)` → `이름 (n)` | TI-INS-02-T · LI-INS-02-T #1 · #2 화면 글자 | 3단계 | C13 |
| 11 | 5. 대상 화면에서 찾은 고칠 점: GNB에 다른 쪽 이름 (T 화면 `L-IOS`, L 화면 `T-IOS`), LNB 머리 `TIOS` · `LIOS` | TI-INS-01-T · LI-INS-01-T · TI-INS-02-T · LI-INS-02-T GNB · LNB | 3단계 | C19 |
| 12 | 5. 대상 화면에서 찾은 고칠 점: L All Tab 제목 `Instruments` → `Instrument` (다른 화면과 같게) | LI-INS-02-T 화면 제목 | 3단계 | C20 |
| 13 | 5. 대상 화면에서 찾은 고칠 점: Module 목록 열 순서가 T(`… Enabled \| Run-time(h) \| Event`)와 L(`… Enabled \| Event \| Run-time(h)`)이 다르고, 줄 값이 열 수와 맞지 않음(Connected 값 빠짐) | TI-INS-02-T · LI-INS-02-T #1 화면 글자 | 3단계 | C21 |
| 14 | 5. 대상 화면에서 찾은 고칠 점: 범례 순서 T `Connected \| Disconnected`, L `Disconnected \| Connected` | TI-INS-01-T #5 · LI-INS-01-T #7 | 3단계 | C22 |
| 15 | 5. 대상 화면에서 찾은 고칠 점: `hh:dd:ss` → `hh:mm:ss`, `사용되될` → `사용될`, 케이스 `Countiue` → `Continue` | TI-INS-02-T · LI-INS-02-T #7, TI-INS-02-01-P · LI-INS-02-01-P #1, LI-INS-01-P 케이스 | 3단계 | C23 · C24 · C25 |
| 16 | 5. 대상 화면에서 찾은 고칠 점: 케이스 "Unlock all doors 사용 가능" Consumable Storage (2)가 Ready인데 `Cannot unlock while the module is running.` (상태와 문구가 맞지 않음) | LI-INS-01-P 케이스 | 3단계 | C32 |
| 17 | 3. 이번에 넣기로 한 `대기 (확인 필요)` 항목: LI-INS-01-P-R04 Running 확인 문구("Do you want to continue? …")와 Confirm_008("Unlock the door?") 중 어느 쪽인지 | LI-INS-01-P #2-5 · 케이스 | 2단계 (`alert/`, POL-EQP-008) | Q1 |
| 18 | 3. 이번에 넣기로 한 `대기 (고객 논의)` 항목: Error Rate 표시 위치 (CA-0001) | TI-INS-02-01-P-R07 · LI-INS-02-01-P-R03, #2 | 2단계 (POL-EQP-010) | Q2 |
| 19 | 3. 이번에 넣기로 한 `대기 (정의 필요)` 항목: Running이 아닌 이유(Error, Paused 등)로 사용 여부를 바꿀 수 없을 때의 알럿 | TI-INS-02-01-P-R06, #3 | 2단계 (POL-EQP-009, `alert/`) | Q3 |
| 20 | 3. 이번에 넣기로 한 `대기 (확인 필요)` 항목: LNB에 Instrument가 두 번 | TI-INS-02-T-R10 LNB | 3단계 (공통 LNB로 그림) | 3단계 - 공통 LNB(`열린 메뉴` 없음, Instrument 한 번)로 그림, 라벨 없음 |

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
| 4 무엇으로 바꿀지 아직 정해지지 않은 항목 (POL-EQP-010, CA-0001) | Management Popup (TI-INS-02-01-P) | TI-INS-02-01-P-R07 | Error Rate 표시 위치 | 고객 논의 중(CA-0001) - 대기 (고객 논의) | 제외 (2026-11-30, 바꾸지 않음) |
| 4 무엇으로 바꿀지 아직 정해지지 않은 항목 (POL-EQP-010, CA-0001) | Management Popup (LI-INS-02-01-P) | LI-INS-02-01-P-R03 | Error Rate 표시 위치 | 고객 논의 중(CA-0001) - 대기 (고객 논의) | 제외 (2026-11-30, 바꾸지 않음) |
| 4 무엇으로 바꿀지 아직 정해지지 않은 항목 (POL-EQP-009, 헌법 8조) | Management Popup (TI-INS-02-01-P) | TI-INS-02-01-P-R06 | Running이 아닌 이유(Error, Paused 등)로 바꿀 수 없을 때의 알럿이 없음 (Alert_013은 running만) | 알럿 정의 필요 - 대기 (정의 필요) | 제외 (2026-11-30, 바꾸지 않음) |
| 4 무엇으로 바꿀지 아직 정해지지 않은 항목 (화면 글자) | All Tab (TI-INS-02-T) | TI-INS-02-T-R10 | LNB에 Instrument가 두 번 | 확인 필요 (디자인 화면 기준) - 대기 (확인 필요) | 반영 |

- 묶음 2의 LI-INS-01-P-R02 · R06은 "닫고 5초 뒤 자동 잠금" 기준인데 기존 화면(Ver 2.1.17)은 이미 [Lock] 버튼 · 자동 잠금 없음으로 바뀌어 있음. 반영하면 2단계에서 POL-EQP-008과 대조해 정함(뒤 단계용 확인 항목 5)
- 묶음 4의 TI-INS-02-T-R10은 지금 asis 화면 MD의 LNB에 Instrument가 한 번뿐임. 다시 그릴 때 공통 LNB로 그리면 풀림

## 근거
<!-- 2단계. 틀은 flow/2-evidence.md "작업 기록에 쓰는 것"의 "근거 틀" -->

요건 1은 경로 분기 기준 8 · 강도 「케이스 3 (다시 그리기)」로 읽음(정책 찾는 길 ① ~ ⑤, Alert · Toast 카탈로그 줄, 권한 · 모드 표). 고칠 화면에 `basis`가 없어(To-Be 화면 MD 빈 틀) basis 뒤 바뀐 것 보기는 하지 않음.

**읽은 자료 목록**

| 요건 | 종류 | 자료 (ID · 파일) | 연결 근거 (왜 이 요건과 관련 있나) | 설계에 씀 (O / -) | 쓰는 화면 · 요소 | 설계에 쓸 규칙 (번호 · 문장, `-`면 쓰지 않는 이유) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 정책 | POL-EQP-001 Hardware Status 구조 | ① cids (TI/LI-INS-01-T · 02-T · 02-01-P) | O | Overview 3-5 Module Status · 범례, All Tab 1 · 3 ~ 6 상태 열 | 단계: 장비 통합 상태 / 장비 모듈 상태 / 검사 장치 상태(Ready · Running · Error) / Unit Type별 상태 / 연결 상태(Connected · Disconnected). 규칙 2 "상태값을 쓸 때는 어느 단계의 상태인지 함께 밝힘", 규칙 4 "연결 상태는 Module과 Device Unit 둘 다 가짐", 규칙 5 Door 여러 개 Module 열림 표시(DS-0018로 고칠 중) |
| 1 | 정책 | POL-EQP-002 장비 통합 상태 전환 | ① cids | O | LI-INS-01-P 2-1 · 3 (Paused 영향) | 규칙 5 "Run 중이 아닐 때 Door 잠금 해제로 일부 Module만 Paused가 되면 장비 통합 상태는 바뀌지 않음" |
| 1 | 정책 | POL-EQP-004 Pausing과 Paused | ① cids | O | LI-INS-01-P 0 · 2-1 · 2-5 · 3, LI-INS-02-T 3-1 | 규칙 1 "Door 잠금이 해제되면 그 Module은 Paused (Ready · Not Initialized 때도), Error인 Module은 Error 유지", 규칙 2 "Door가 2개 이상인 Module은 하나라도 해제되면 Paused", 규칙 3 "Running일 때 [Unlock] → Pausing → Paused → 잠금 해제", 규칙 4 "Plate Sealing 해제 시 PCR Setup도 Paused", 규칙 7 "5초 자동 잠금 뒤 Paused 전 상태로" (DS-0017로 고칠 중) |
| 1 | 정책 | POL-EQP-005 Run-time | ① cids | O | All Tab 1 Run-time, Management 1 Run-time | 규칙 1 ~ 5 (Running 누적, h 단위 분 버림, 저장 시점, 균등 배정). 디스크립션의 「Run-time 집계 정의」는 이 정책 ID로 잇고 줄임 |
| 1 | 정책 | POL-EQP-008 Door 잠금 해제와 자동 잠금 | ① cids | O | LI-INS-01-P 전체, LI-INS-01-T 6, LI-INS-02-T 3 · 3-1 | 규칙 4 Initializing · Stopping 불가, 규칙 5 Running · Partial Running일 때 Flexible Extraction · PCR Setup · Universal PCR 불가, 규칙 6 Sample Storage · Consumable Storage · Sample Pre-treatment · High-throughput Extraction · Plate Sealing 조건부, 규칙 7 Running이면 Pausing 거침, 규칙 8 [Unlock all doors]는 통합 상태 Ready · Error · Paused · Not Initialized일 때만, 규칙 9 Run Start 때 자동 잠금, 규칙 11 열지 않아도 Paused 유지. 규칙 3 「다시 잠그는 기능 없음 · 5초 자동 잠금」은 기존 화면과 다름 → DS-0017 |
| 1 | 정책 | POL-EQP-009 Management (Enabled 설정) | ① cids | O | Overview 3-2, All Tab Enabled 열, TI/LI-INS-02-01-P | 규칙 1 ~ 3 Module 2대 이상일 때 설정 · 최소 1대 Enabled(Alert_014) · 1대면 Disabled 불가, 규칙 4 같은 Device Unit 2대 이상일 때만 Device Unit별 설정, 규칙 5 Alert_015, 규칙 6 Module Disabled면 Device Unit 자동 Disabled, 규칙 7 통합 상태 · 모듈 상태가 Ready 또는 Not Initialized일 때만 변경(Running이면 Alert_013), 규칙 8 T-IOS Service만 변경, 규칙 9 L-IOS 모두 조회만 |
| 1 | 정책 | POL-EQP-010 Error Rate | ① cids | O | TI/LI-INS-02-01-P 2 | 정의 (가동 실패 ÷ 총 가동) × 100, 규칙 1 Consumable 부족 · Waste Bin Full 제외, 규칙 5 User Type이 Service일 때만 표시. 예외: 표시 위치 고객 논의(CA-0001) |
| 1 | 정책 | POL-EVT-001 Event 구분과 표시 | ① cids (TI/LI-INS-01-T · 02-T) | O | Overview 3-6 · 4-1, All Tab 1-3 · 7 | 규칙 5 "보여 주는 Event 개수는 Status가 Open인 Event만", 규칙 6 "한 건만 보여 주는 영역(Event Tooltip)은 Open 중 가장 최근 것" |
| 1 | 정책 | POL-LOD-001 Trolley 도킹과 교체 | ① cids (LI-INS-01-P) | O | LI-INS-01-P 2-2 (Sample Storage · Consumable Storage Door) | 규칙 2 "Trolley를 넣을 때는 Door Control로 Door 잠금을 풀고 엶", 규칙 11 "Trolley를 빼려면 Door Control에서 [Unlock]하면 도킹을 풂" |
| 1 | 정책 | POL-COM-002 지원 해상도 | ③ 본문 "1920*1080" | - | | (화면 해상도 일반 규칙이라 디스크립션에 따로 쓰지 않음) |
| 1 | 기준 자료 | `policy/equipment-states.md` 5절 Door 잠금 해제 | ④ POL-EQP-008 정의 | O | LI-INS-01-P 2-5 · 2-7 · 3 · 케이스 | 통합 상태별 허용(Not Initialized · Ready · Error 허용, Initializing · Stopping 불가, Running · Partial Running · Paused 조건부), 조건부 허용 Module · Door 표, "표에 없는 Module은 Running, Partial Running 중 해제 불가, 화면에 `Cannot unlock while the system is running.`" |
| 1 | 기준 자료 | `glossary/status-values.csv` | ④ POL-EQP-001 data | O | 모든 상태 열 · 범례 | 연결 상태 Connected / Disconnected, 도어 잠금 Locked / Unlocked, 도어 열림 Open / Closed, 도킹 Docked / Undocked, 폐기함 Available / Almost Full / Full, Storage Type RT / Refrigerator |
| 1 | 기준 자료 | `glossary/modules.csv` · `module-units.csv` | ④ POL-EQP-005 · 009 data, ⑤ | O | Tab 이름, Module · Unit 예시 | Module 8개 이름 · 순서(Sample Storage, Consumable Storage, Sample Pre-treatment, High-throughput Extraction, Flexible Extraction, PCR Setup, Plate Sealing, Universal PCR), Module마다 Device · Storage · Waste · Door Unit |
| 1 | 기준 자료 | `policy/modules/` 8개 | ⑤ 화면의 Module | O | LI-INS-01-P Door, All Tab Waste · Door | Sample Pre-treatment Door · Waste가 제조사(로체시스템즈 · 단디메카)에 따라 다르고 설치된 제조사 Unit만 표기, Universal PCR Waste는 Waste Bin 하나 |
| 1 | 카탈로그 | Alert_004 · Alert_013 · Alert_014 · Alert_015 · Alert_048 · Confirm_008 (`alert/alert-catalog.csv`) | 디스크립션의 Alert ID | O | Overview 1, TI-INS-02-01-P 3, LI-INS-01-P 2-5, LI-INS-02-T 3-1 | Alert_004 `No registered modules available for this type.` · Alert_013 `Changes aren’t allowed while the module is running.` · Alert_014 `At least one module must remain enabled.` · Alert_015 `At least one Device must remain enabled.` · Alert_048 `Please close the door.` (Door Open인 채 [Lock]) · Confirm_008 `Unlock the door?` OK / Cancel (LI-INS-02-T). Alert_L_004 · 문 닫기 Confirm_031은 카탈로그에 없음 |
| 1 | 카탈로그 | Toast `Changes saved.` (`alert/toast-catalog.csv`) | TI-INS-02-01-P 3 | - | TI-INS-02-01-P 3 | (토스트 카탈로그에 줄 없음 - 3단계에서 카탈로그 줄을 더함, `flow/3-design-case3.md`) |
| 1 | 권한 · 모드 | `policy/permission-matrix.csv` Instrument 줄 | 0번 User Type 확인 | O | 7개 화면 0 | View · Door Control · Management 조회 Service · Admin · User 모두 O, Error Rate 표시 · Management Enabled 변경 Service만(T-IOS만) |
| 1 | 권한 · 모드 | `policy/client-mode-matrix.csv` Instrument 줄 | 0번 L-IOS Client Mode 확인 | O | LI-INS-01-T · LI-INS-02-T · LI-INS-02-01-P · LI-INS-01-P 0 | View Main · Console · MS 모두 O, Door Control Main · Console O · MS X |
| 1 | 논의 대상 | DS-0009 · DS-0010 (종료) | 걸린 화면 LI-INS-01-P | O | LI-INS-01-P | 정책 POL-EQP-004 규칙 1 · POL-EQP-008 규칙 11로 반영됨 |
| 1 | 논의 대상 | CA-0001 (`old-customer-agenda/agenda.md`, 논의 대상으로 옮기지 않은 고객 논의) | 반영 대기 R03 · R07 | O | TI/LI-INS-02-01-P 2 | Error Rate 표시 위치 미정 - 질문 대기 Q2 |

**관련 자료 없는 영역 · 요소**

| 화면 · 영역 · 요소 | 근거로 삼는 것 |
| --- | --- |
| Overview 2 Prep / Dx 구분, 3-3 Module 이미지, 3-4 View All | 기존 UX 화면설계서만 근거 |
| All Tab 1 정렬 · 한 페이지 10개 · 1-1 검색 · 1-2 개수, 5 Storage 열, 7 Event History 표기 형식 | 기존 UX 화면설계서만 근거 (페이지네이션 · 빈 목록은 3단계 Common UX) |
| TI/LI-INS-02-01-P 1-1 Module Type 드롭다운 · 1-2 아코디언 · Serial No. | 기존 UX 화면설계서만 근거 |

**대조**

| 요건 · 화면 · 요소 | 결과 | 근거 | 다음 |
| --- | --- | --- | --- |
| 1 · 7개 화면 0 User Type · L-IOS Client Mode | 정책에 있음 | permission-matrix · client-mode-matrix Instrument 줄 = asis 머리말 값 | 3단계 0번에 표 값을 적음. LI-INS-01-T [Door Control]은 MS Mode에서 숨김 → C6 |
| 1 · LI-INS-01-P · LI-INS-02-T [Lock] 버튼 · 자동 잠금 없음 | 정책을 바꿔야 함 | POL-EQP-008 규칙 3 · POL-EQP-004 규칙 7 (5초 자동 잠금)과 기존 화면 Ver 2.1.17 · Alert_048이 다름 | 정책 수정 범위 1 (DS-0017), 질문 대기 Q4 · Q5 |
| 1 · TI/LI-INS-02-T 1-4 Door 여러 개 Module | 정책을 바꿔야 함 | POL-EQP-001 규칙 5 · POL-EQP-008 규칙 10이 Sample Pre-treatment만, module-units · POL-EQP-004 규칙 2와 다름 | 정책 수정 범위 2 (DS-0018), 질문 대기 Q6 |
| 1 · LI-INS-01-P 2-5 잠금 해제 조건 | 기존 화면이 정책과 다름 | POL-EQP-008 규칙 4 ~ 8 · equipment-states 5절 (통합 상태 + 조건부 Module) | C27 |
| 1 · LI-INS-01-P 0 · 3 Paused 전환 | 기존 화면이 정책과 다름 | POL-EQP-004 규칙 1 · 2, DS-0009 (Error는 Error 유지) | C28 · C29 |
| 1 · LI-INS-01-P 2-1 열지 않은 경우 | 기존 화면이 정책과 다름 | POL-EQP-008 규칙 11, DS-0010 | C30 |
| 1 · LI-INS-01-P · LI-INS-02-T 문 닫기 안내 코드 | 기존 화면이 정책과 다름 | Alert_048 (Confirm_031은 Test Order 재전송) | C31 |
| 1 · LI-INS-01-P `Cannot unlock while the module is running.` | 기존 화면이 정책과 다름 | equipment-states 5절: 조건부 Module은 Running에서 Pausing 거쳐 해제, 불가 Module만 system 문구 | C32 |
| 1 · LI-INS-02-T 3 · 3-1 [Unlock] | 기존 화면이 정책과 다름 | POL-EQP-008 규칙 2 · 7 (Door Control 흐름), 반영 대기 LI-INS-02-T-R08 | C33, 확인 Confirm 문구는 Q1 |
| 1 · LI-INS-01-P Running 중 [Unlock] 확인 문구 | 정책에 없음 (카탈로그에 코드 없음) | Confirm_008 `Unlock the door?`와 화면 문구 `Do you want to continue? …`가 다름, 반영 대기 LI-INS-01-P-R04 | 질문 대기 Q1 |
| 1 · TI-INS-01-T 1 Alert 코드 | 기존 화면이 정책과 다름 | Alert_004 (Alert_L_004 없음) | C1 |
| 1 · TI/LI-INS-01-T 3-2 · 3-5, LI-INS-01-T 6 | 기존 화면이 정책과 다름 | POL-EQP-009 Enabled 표기, POL-EQP-001 · status-values, POL-EQP-008 | C4 · C5 · C6 |
| 1 · TI/LI-INS-02-T Connected 상태값, Waste Status, 예시 Unit | 기존 화면이 정책과 다름 | status-values 연결 상태, terms Waste Bin/Bottle Status, module-units | C8 · C11 · C12 · C14 |
| 1 · TI/LI-INS-02-01-P 2 Error Rate 노출 조건 | 정책에 있음 | POL-EQP-010 규칙 5 (Service만), 기존 Case 있음 | Account Type → User Type은 C9 |
| 1 · TI/LI-INS-02-01-P 2 Error Rate 위치 | 논의 대상에 이미 있음 | CA-0001 (고객 논의, 미정) | 질문 대기 Q2 |
| 1 · LI-INS-02-01-P 조회 전용 | 기존 화면이 정책과 다름 (디스크립션에 없음) | POL-EQP-009 규칙 9 | C34 |
| 1 · TI-INS-02-01-P 변경 권한 · 조건 · 대상 | 기존 화면이 정책과 다름 | POL-EQP-009 규칙 4 · 7 · 8 | C35 · C36 · C37 |
| 1 · TI-INS-02-01-P Running 아닌 이유로 바꿀 수 없을 때 Alert | 정책에 없음 (Alert 없음) | POL-EQP-009 규칙 7은 Running만 Alert_013 | 질문 대기 Q3 |
| 1 · All Tab · Overview Event 영역 | 정책에 있음 | POL-EVT-001 규칙 5 · 6 | 정책 ID로 이음 |
| 1 · All Tab · Management Run-time | 정책에 있음 | POL-EQP-005 | 정책 ID로 이음 |
| 1 · Plate Sealing Unlock 시 PCR Setup 함께 Paused (LI-INS-01-P 케이스) | 정책에 있음 | POL-EQP-004 규칙 4, POL-EQP-008 예외 | 정책 ID로 이음 |
| 1 · [Unlock all doors] 활성 조건 | 정책에 있음 | POL-EQP-008 규칙 8 | 정책 ID로 이음 |
| 1 · Tab 이름 · 순서, Module 이름 띄어쓰기, GNB · LNB, 제목, 열 순서, 범례 순서, 오타 | 기존 화면이 정책과 다름 (기준데이터 · 용어집 · 오타) | modules.csv, terms.csv, 뒤 단계용 확인 항목 9 ~ 15 | C13 · C16 ~ C26 |

**정책 수정 범위**

| # | 바꿈 / 더함 | 정책 ID · 규칙 (또는 기준 자료) | 변경 전 | 변경 후 (안) | 논의 대상 |
| --- | --- | --- | --- | --- | --- |
| 1 | 바꿈 | POL-EQP-008 규칙 3, POL-EQP-004 규칙 7, `policy/equipment-states.md` 5절 규칙 마지막 줄 | 다시 잠그는 기능 없음. Door를 닫으면 5초 뒤 자동으로 Locked | Unlocked인 Door는 Door Control의 [Lock]으로 잠근다. 닫아도 자동으로 잠기지 않는다. Door가 Open인 채 [Lock]이면 Alert_048, Unlocked 유지. [Lock]으로 잠기면 Paused 전 상태로 돌아감 (기존 화면 Ver 2.1.17, Alert_048) | DS-0017 |
| 2 | 바꿈 | POL-EQP-001 규칙 5, POL-EQP-008 규칙 10 | Door가 2개인 Module(Sample Pre-treatment) | Door가 여러 개인 Module(Sample Storage, Door가 여러 개인 제조사의 Sample Pre-treatment). Door 구성은 `glossary/module-units.csv` | DS-0018 |

**용어 목록**

| 원래 표현 | 표준어 | 어디서 | 새 용어면 처리 | 찾은 때 (2단계 / 3단계) |
| --- | --- | --- | --- | --- |
| Cureca | CURECA | TI-INS-01-T · LI-INS-01-T #0, LI-INS-01-P · TI-INS-02-01-P 디스크립션 | | 2단계 |
| Account Type, Account type | User Type | TI/LI-INS-02-T #2-1 · #4, TI/LI-INS-02-01-P #2 · 케이스 | | 2단계 |
| Sevice | Service | TI/LI-INS-02-T #2-1, TI/LI-INS-02-01-P #2 | | 2단계 |
| TIOS, LIOS, T-IO S | T-IOS, L-IOS | TI/LI-INS-01-T · TI/LI-INS-02-T LNB, TI/LI-INS-02-T #4 | | 2단계 |
| Unconnected | Disconnected | TI/LI-INS-02-T #1 | | 2단계 |
| Waste Status | Waste Bin/Bottle Status | TI/LI-INS-02-T 화면 #6 · #6 디스크립션 | | 2단계 |
| Ht Extraction | High-throughput Extraction | TI/LI-INS-01-T · TI/LI-INS-02-T Tab | | 2단계 |
| HT Extraction(3) (Event 툴팁 예시) | High-throughput Extraction (3) | TI/LI-INS-01-T #4-1 화면 | | 2단계 |
| Film Waste Bin (Upper) (Universal PCR) | Waste Bin | TI/LI-INS-02-T #6 화면 예시 | | 2단계 |
| STAT Storage (Upper), STAT Storage (Lower) | STAT Storage | TI/LI-INS-02-T Storage (반영 대기 R03) | | 2단계 |
| Door (Left) · Door (Right) (Sample Pre-treatment) | 제조사별: Door (로체시스템즈) / Door (Upper) · Door (Lower) · Door (Rear) (단디메카) | LI-INS-01-P 화면 #2-2 | | 2단계 |
| 이름(번호) 붙여 씀 (`Universal PCR(2)`, `Liquid Waste Bottle(Upper)` 등) | 이름 (번호) | TI/LI-INS-02-T #1 · #2 · #6 | | 2단계 |
| 검체, 시약, 소모품, 모듈, 유닛, 저장소, 도어, 서랍, 트롤리, 이벤트 | Sample, Reagent, Consumable, Module, Unit, Storage, Door, Drawer, Trolley, Event | 7개 화면 디스크립션 전반 | | 2단계 |
| 팝업, 알럿, 토스트, 툴팁, 공통 UX | Popup, Alert, Toast, Tooltip, Common UX | 7개 화면 디스크립션 전반 | | 2단계 |
| 가동, 구동, RUN (Module 동작을 말할 때) | Run · Running (Run-time 정의 문장은 POL-EQP-005 문장대로) | TI/LI-INS-02-T #1, TI/LI-INS-02-01-P #1 · #2 · #3 | | 2단계 |
| Module 사용여부, 사용 · 미사용, In Use · Not in Use | Enabled · Disabled | TI/LI-INS-01-T #3-2, TI/LI-INS-02-T #4 | | 2단계 |
| Enable (열 · 라디오 이름) | Enabled (열), Enable / Disable (라디오 값 그대로) | TI-INS-02-01-P 표 헤더 | | 2단계 |
| CURECA 구동 상태값 | 장비 통합 상태 | TI-INS-02-01-P #3 | | 2단계 |
| Module 상태 | 장비 모듈 상태 (POL-EQP-001 규칙 2) | LI-INS-01-P #2-1 · #2-5, TI-INS-02-01-P #3 | | 2단계 |
| 통합 상태 | 장비 통합 상태 | LI-INS-01-P #0 · #2-7 · #3 | | 2단계 |

## 설계
<!-- 3단계. 틀은 flow/3-design.md "남는 것". 질문 대기 · 변경 확인은 이 절이 아니라 아래 표에 적음 -->

### 화면별 작업
<!-- 절차 1번 순서 2에서 그릴 T · L 한 쌍마다 줄을 만들어 따른 케이스 · 요건 번호를 채우고, 그 쌍을 다 그리면 공통 3-10에서 섹션 · 기획 프레임 · 상태 · 케이스 프레임 링크를 채웁니다. -->
| T · L 한 쌍 | 따른 케이스 | 요건 번호 | 섹션 | 기획 프레임 | 상태 · 케이스 프레임 |
| --- | --- | --- | --- | --- | --- |
| TI-INS-01-T / LI-INS-01-T | 3 | 1 | [4228:6](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4228-6) / [4228:13](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4228-13) | [4231:4119](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4231-4119) / [4232:5604](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4232-5604) | 그림 (2026-11-30) · T 케이스 없음 / L [4232:16276](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4232-16276) (Case 1) |
| - / LI-INS-01-P | 3 | 1 | - / [4228:14](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4228-14) | - / [4235:16320](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4235-16320) | 그림 (2026-11-30) · L [4237:5587](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4237-5587) (Case 1 ~ 8) |
| TI-INS-02-T / LI-INS-02-T | 3 | 1 | [4228:7](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4228-7) / [4228:15](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4228-15) | [4231:5715](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4231-5715) / [4235:16516](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4235-16516) | 그림 (2026-11-30) · T [4235:11800](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4235-11800) / L [4237:5330](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4237-5330) |
| TI-INS-02-01-P / LI-INS-02-01-P | 3 | 1 | [4228:8](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4228-8) / [4228:16](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4228-16) | [4231:5388](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4231-5388) / [4234:7944](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4234-7944) | 그림 (2026-11-30) · T [4232:7359](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4232-7359) (Case 1 ~ 3) / L [4235:10598](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4235-10598) (Case 1 · 2) |

### 컴포넌트 없이 그린 요소
<!-- 5단계 완료 때 Common UX 후보 목록으로 올라가는 표(지금은 올리지 않음, flow/5-done.md 절차 2번 순서 6). 요소 이름 뒤 괄호에 종류를 적습니다(예: 새로고침 (아이콘 버튼)). -->
| 요소 이름 (종류) | 하는 일 | 쓴 곳 (CID · 디스크립션 번호) | 어디서 (후보 ID / 신규로 만듦 / 기존 화면에서 따옴) | 원본 요약 (기존 화면에서 따옴만: 크기 · 모서리 · 줄 × 칸 · 도형 · 글자 · 인스턴스) | Figma 링크 |
| --- | --- | --- | --- | --- | --- |
| 콘텐츠 영역 바탕 (사각형) | 화면 · 콘텐츠 바탕 | TI/LI-INS-01-T · TI/LI-INS-02-T | 기존 화면에서 따옴 | INS-01: 1701×983 r0 · 1629×847 r3 / INS-02: 3543:317749 1701×1275 r0, 도형 1 | [4231:4120](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4231-4120) · [4231:5853](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4231-5853) |
| 화면 제목 · 목록 제목 · 상세 제목 띠 (글 · 프레임) | 제목 · 개수 · Module 이름과 버튼 자리 | TI/LI-INS-02-T 제목 · #1-2 · #2 | 기존 화면에서 따옴 (상세 제목 띠의 Round 버튼은 Square로) | 3543:317750 글 1 130×34 · 3543:317952 글 1 · 3543:317977 840×39 글 1 프레임 1 | [4231:5854](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4231-5854) · [4232:9158](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4232-9158) · [4232:9213](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4232-9213) |
| 목록 · 상세 영역 바탕 (사각형) | 왼쪽 · 오른쪽 카드 바탕 | TI/LI-INS-02-T #1 · #2 | 기존 화면에서 따옴 (폭은 C45로 바뀜) | 3543:317751 753×799 · 3543:317752 854×1082 | [4231:5855](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4231-5855) · [4231:5856](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4231-5856) |
| Door · Device · Storage · Waste Bin/Bottle · Event History 표 (머리 띠 + 머리줄 + 줄) | Module 안 Unit 상세 | TI/LI-INS-02-T #3 ~ #7 | 기존 화면에서 따옴 (맞는 Variant 없음: Card/Table은 열 안에 상태 컴포넌트를 담지 못함. Card/Table로 바꿀 여지: 제목 띠 · 열 머리 · 줄) | Door 띠 813×40 머리 3칸 줄 1×3 · Device 머리 4칸 줄 6×4 · Storage 머리 4칸 No item 줄 · Waste 머리 3칸 줄 1 · Event 머리 3칸 줄 4×3 Error 태그 4 (폭 −204, 상태 아이콘은 Status/*) | [4232:9220](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4232-9220) ~ 9385 |
| Prep / Dx 장비 구분 띠 (글 띠) | 2 구분 | TI/LI-INS-01-T #2 | 기존 화면에서 따옴 | 464×36 · 834×36, 글 1 | [4231:4123](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4231-4123) · [4231:4125](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4231-4125) |
| Module 카드 (카드 틀 · 제목 · 사용 수 · 이미지 · ! 표시) | 3 · 3-1 · 3-2 · 3-3 | TI/LI-INS-01-T | 기존 화면에서 따옴 | 틀 158×566 r2 (L 607) 8개 · 제목 158×108 r2 글 2 · 이미지 158×293 · ! 34×34 도형 2 | [4231:4138](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4231-4138) 등 |
| Module Status 표 (상태 표) | 3-5 · 3-6 (L은 6 포함) | TI/LI-INS-01-T | 기존 화면에서 따옴 (Card/Table로 바꿀 여지: 줄 · 값 부분) | T 122×260 글 13 도형 9 인스턴스 18 (Table/Filled Table Cell · Frame/Instrument_Status · Tag Status) / L 122×300 글 14 인스턴스 19 (Square는 Common UX로) | [4231:4170](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4231-4170) · [4232:6557](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4232-6557) |
| 항목 이름 열 · 범례 (표 열 · 범례 줄) | Connected · Status · Door Status · Event 라벨, 5 · 7 범례 | TI/LI-INS-01-T | 기존 화면에서 따옴 | 열 142×267 (L 309) 글 4 Title 4 · 범례 613×36 글 6 도형 9 Frame/Instrument_Status 13 | [4231:4763](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4231-4763) · [4231:4776](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4231-4776) |
| Dim (바탕 도형) | Popup 뒤 화면을 어둡게 가림 | LI-INS-01-P · TI/LI-INS-02-01-P 0 | 기존 화면에서 따옴 | 1920×1031, #000000 불투명도 0.7, 도형 1 | 각 기획 프레임 안 |
| Popup 틀 (영역 틀) | Popup 바탕 | LI-INS-01-P 0 · TI/LI-INS-02-01-P 0 | 기존 화면에서 따옴 (COMM-5-m은 PC 컴포넌트 없음) | Door Control 700×477 r10 글 24 도형 15 / Management 1031×704 r10 선 #E2E2E2 그림자 2 제목 Inter Bold 20 | [4235:16323](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4235-16323) · [4231:5390](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4231-5390) · [4234:7946](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4234-7946) |
| Door Lock 아이콘 · Door 행 안내 문구 (아이콘 · 안내 줄) | 2-4 · 2-7 | LI-INS-01-P · 케이스 | 기존 화면에서 따옴 (Status/Lock은 글자 칩이라 「자물쇠 아이콘」과 달라 쓰지 않음, 안내 줄은 Info Box로 바꿀 여지) | Interface/Lock_On/Off_Solid 24×24 · 344×33 · 273×33 글 1 벡터 3 | [4235:16323](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4235-16323) 안 |
| Module 목록 표 (표, 맞는 Variant 없음: Basic Table · Card/Table에 라디오 · 아코디언 그룹 행 칸 없음) | Module · Device별 Serial No. · Run-time · Enabled | TI/LI-INS-02-01-P 1 · 1-2 · 1-3 | 기존 화면에서 따옴 (Card/Table · Accordion Type=Line으로 바꿀 여지: 열 머리 · 그룹 행 접기) | 976×435, 머리 줄 36 (Table Header 4) + 그룹 3 × (그룹 행 42 + Device 행 44×2), Chevron_Up 3, T 라디오는 Common UX Circle Radio Button | [4231:5402](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4231-5402) · [4234:8145](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4234-8145) |
| 상태값 정의 표 (이미지) | Case 1 | LI-INS-01-P/Case | 기존 화면에서 따옴 | 1414×356, 이미지 1 | [4237:5587](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4237-5587) 안 |
| 표 칸 바탕 · 표 칸 (사각 프레임, 맞는 Variant 없음: Table/Filled Table Cell은 높이 56뿐) | Module Status 표 · 항목 이름 열 · 범례 바탕, Device · Storage 표 칸 | TI/LI-INS-01-T · LI-INS-01-T/Case · TI/LI-INS-02-T #4 · #5 | 기존 화면에서 따옴 (R015 Q4, 인스턴스를 떼어 같은 모양으로) | 바탕 118개 121×36 · 51 · 112, 120×35 흰색 · 아래 선 1 #E9E9E9 / 표 칸 30개 높이 36 글 1 Inter Medium | [4231:4119](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4231-4119) · [4231:5715](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4231-5715) 안 |
| 케이스 조각 (Module 카드 · Popup · 표) | 케이스 화면 조각 | LI-INS-01-P/Case 2 · 3 · 5 · 6 · 8, TI/LI-INS-02-01-P/Case | 기존 화면에서 따옴 (버튼 · 드롭다운 · 라디오 · 닫기는 Common UX로) | 636×145 r10 글 7 · 636×306 r10 글 14 · 700×702 · 700×541 r10 / Management 조각은 원본과 크기 · 줄 수 같음 | [4237:5595](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4237-5595) · [4232:7365](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4232-7365) · [4235:11453](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4235-11453) 등 |

### 근거로 풀린 것
| 질문 | 푼 근거 |
| --- | --- |

### 찾은 것
- 화면 MD를 쓴 앞 차례(사용 한도로 끊김)가 새 번호(Q7 · Q9, C43 · C46 · C47)를 화면 MD에만 적고 이 기록에 옮기지 않았음. 그린 서브에이전트들의 새 줄과 합쳐 Q7 ~ Q9 · C40 ~ C51로 다시 매기고 화면 MD · Figma를 맞춤
- LI-INS-01-P 화면 예시 글자 2-6 · 2-7 값이 원본 자리와 서로 바뀌어 있어 원본 자리대로 화면 MD를 고침(2-6 = 하단 안내 `…resume the module.`, 2-7 = Door 행 안 `Close the door, then press Lock to lock it.`)
- TI-INS-02-T · LI-INS-02-T 페이지네이션 예시를 Common UX Number Pagination에 맞춰 `1 ~ 10 (2쪽 선택)`으로, TI-INS-02-01-P 화면 표기 글자의 `N`(Case 2-1 원본 라디오가 모두 Enable이라 화면에 없음)을 지움
- 원본 LI-INS-01-T 패널에 「Door Status Tooltip (COMM-5-o)」 블록이 있는데 화면 MD에는 없음(지운 것인지 4단계에서 확인)
- Common UX GNB 변형 글자가 서로 바뀌어 있음(T-IOS (Single) 안 `L-IOS`, L-IOS 안 `T-IOS`) - 인스턴스에서 C19대로 고쳐 그림, Common UX 원본을 고쳐야 함
- TI 원본 Event 줄에 L용 번호 「6」이 잘못 붙어 있어 그리지 않음 · T 기획 화면(Service, 라디오)에 Error Rate 열이 없음(원본 · 화면 MD대로) · C11 `STAT Storage`가 화면 MD에 없음(4단계 확인)
- 규칙에 없어 판단한 곳: 라벨이 네 방향 모두 글을 가리는 곳은 오른쪽에 둠(T 1-3, L 3-1은 [Unlock] 글을 가림), 번호 1 라벨은 왼쪽(LNB 위), Case 2-2 Q2는 위쪽. LI-INS-01-P/Case 3 설명은 원본 번호 목록(1. ~ 4.) 대신 화면 MD처럼 글머리로
- 보드 타이틀 글 상자 폭이 보드 폭 − 260(컴포넌트 안쪽 여백 160 · 100), 차수 보드 `2.1 2차`는 asis 값과 같음(규칙상 요청자 확인 값)
- 4단계 절차 1 (2026-11-30): Q1 답으로 LI-INS-01-P의 3단계 임시 코드 Confirm_036 · Confirm_037을 Confirm_008 하나로 바꿈(Confirm 본문 줄은 숨김, Continue → OK). Q3 답 "현 상태 유지"는 고를 값에 없던 답이라 "Alert를 더하지 않음, 지금 그대로"로 읽음. 기계 검사 11번에서 LI-INS-01-P Popup 제목 `Door Control` 글 상자 5개가 부모 칸을 넘음(3단계부터 x −12) - 글을 칸 안(0, 0)에 두고 제목 줄 Container 왼쪽 여백을 16 → 9로 줄여 제목을 아래 Module Type 글과 같은 x 30에 맞춤(기획 프레임 · Case 2 · 5 · 6 Popup)
- 플러그인이 꺼져 있어 채우기 작업 없이 모두 직접 그림. 화면 나눠 그리기: 서브에이전트 3개(A INS-01 T · L · LI-INS-01-P / B INS-02 T · L / C INS-02-01-P T · L), 자리 잡기 · 마무리 정리도 서브에이전트
- 바뀐 작업규칙으로 다시 점검 (2026-12-01, Workbench R015, 작업규칙 @2026-12-01 14:40): 마침 점검 20 - 번호 표시 3개(LI-INS-01-T 4232:6038, LI-INS-01-P 4235:16484 · 4235:16502)를 맨 위 레이어로. 마침 점검 7 (공통 3-2 「높이는 건드리지 않음」) - Square 34개 30 → 48(LI-INS-01-P Popup 높이 477 → 513 · 번호 2-6 · 2-7 내림, LI-INS-01-P/Case 케이스 간격 60으로 되맞춤 · 프레임 5670 → 5994 · 섹션 · 메뉴 보드 · 차수 보드 아래 끝 18536), Dropdown 8개 고정 높이 풀어 38, 아이콘 13개 24, Table Header 12개 고정 높이 풀어 33, Module Table(TI · LI-INS-02-T) Header Cell 43 → 36 · Cell 63 → 54(표 −97, Pagination 올림, 카드 799 → 702, 표 안 번호 표시 맞춤). 내용 없이 바탕으로 쓰인 Filled Table Cell 148개는 R015 Q4로 물음. Text Button · 라벨 자리 · 문장 안 소문자 규칙은 해당 없음
- R015 Q4 답 "컴포넌트 없이" (2026-12-01): Table/Filled Table Cell(라이브러리 사본, Variant 높이 56뿐) 148개를 떼어 같은 모양의 일반 프레임으로 바꿈(크기 · 자리 · 색 · 선 그대로, 「컴포넌트 없이 그린 요소」 표에 줄 더함). 118개는 글 없는 바탕(`Cell Background` - Module Status 표 · 항목 이름 열 · 범례, 01-T · 01-T/Case), 30개는 글이 든 표 칸(`Table Cell` - Device 표 CFX96 · Y와 Storage 「No item.」, TI · LI-INS-02-T 각 15개). Q4를 물을 때 148개 모두 바탕이라고 한 것은 틀렸음(30개는 글이 있음) - 답의 대상(148개)대로 모두 바꿈. 남은 Filled Table Cell 인스턴스 0
- `재설계 후 변경 내역` 메모 다시 점검 (2026-12-08, Workbench R022, Claude): 화면 7개 메모를 「변경 확인」 표의 `맞음` · `O` 줄(C6 · C17 · C21 · C27 · C29 ~ C30 · C32 · C33 · C35 ~ C37 · C40 · C41 · C45 ~ C48 · C51 ~ C53)과 대조. 빠진 줄 · 더 들어간 줄 없음, 제목 · 회색 #E5E5E5 · 위치(옮겨 온 메모 아래) · 글머리 기호 맞음. 고친 것 2곳 - TI-INS-01-T: C17이 아닌 「(1) Module Tab 순서: Overview을 All 앞으로」로 적혀 있어 「Consumable Storage를 Sample Storage 다음으로 변경」으로 (화면 변경 이력은 이미 맞았음) / LI-INS-01-P: C52 줄의 내부 코드 `Confirm_008`을 화면 글자로 「확인 Confirm 문구를 Unlock the door?로, 버튼을 Cancel · OK로 변경」 (description.md 5절 「내부 표기를 쓰지 않음」, screen-history.md 같은 줄도 고침)
- TI-INS-01-T 메모 (1) Tab 순서 줄 지움 (2026-12-08, Workbench R023, Claude): 요청자 지적 「As Is와 순서가 같다」. Instrument_asis(완료) TI-INS-01-T Tab도 Overview > All > Sample Storage > Consumable Storage > … 로 To Be와 같음(다른 점은 C16 Tab 이름뿐) - C17은 바뀐 것이 아니어서 메모 · screen-history.md T 줄을 지우고 C17 「메모」 칸을 「-」로. R022에서 이 줄을 고쳐 넣은 것은 As Is와 대조하지 않은 잘못
- `재설계 후 변경 내역` 메모 전체 다시 점검 (2026-12-08, Workbench R024, Claude): 화면 7개를 Instrument_asis(완료) 기획 프레임 글자와 Figma에서 직접 대조(asis 화면 MD 글자 순서는 Figma와 다른 곳이 있어 Figma를 따름). 고친 것 - C21 「열 순서」는 As Is T · L 모두 To Be와 같아 TI · LI-INS-02-T 메모 · screen-history.md에서 지우고 메모 칸 「-」로 / 화면 표기 글자가 바뀌었는데 메모 칸이 「-」였던 C12 · C16 · C18 · C20 · C24 · C26 · C43 · C44를 「O」로 바꿔 메모 · screen-history.md에 더함. 예시 값만 바뀐 것(C11 · C13 · C14 · C15 · C42), 디스크립션만 바뀐 것, GNB · LNB(공통 틀, C19)는 넣지 않음. 찾은 것: C22(L 범례 순서)도 As Is Figma는 Connected · Disconnected로 To Be와 같음(메모 「-」라 그대로) / C19와 달리 TI-INS-02-T GNB `L-IOS` · LI-INS-02-T GNB `T-IOS`, 모든 화면 LNB 머리 `TIOS` · `LIOS`가 남아 있음(화면은 고치지 않음, 요청자 확인)

## 질문 대기
<!-- 사용자 확인 목록의 질문 대기. 원본은 이 표(화면 MD에는 두지 않음). 번호 Q1 · Q2 …는 작업 하나에 통번호. 줄은 지우지 않음 -->

| 번호 (Q) | 질문 | 관련된 곳 (CID · 디스크립션 번호) | 논의 대상 | T · L 같음 | 풀린 날 · 어떻게 |
| --- | --- | --- | --- | --- | --- |
| Q1 | Running인 Module의 [Unlock] 확인 Confirm 문구 (기존 화면 `Do you want to continue?` / `Finishing current task, then pausing. …`, Plate Sealing은 PCR Setup 문장 더함 · 카탈로그 Confirm_008 `Unlock the door?`, 반영 대기 LI-INS-01-P-R04) | LI-INS-01-P #2-5 · 케이스, LI-INS-02-T #3-1 | | L-IOS만 | 2026-11-30 · 요청자 답 Confirm_008 - LI-INS-01-P #2-5 · 케이스 Case 3 · 4를 Confirm_008로 고침 (LI-INS-01-P-R04 반영) → C52 |
| Q2 | Error Rate 표시 위치 (지금 Management Popup, 8월 정책서는 Instrument Detail의 Module 이름 아래, 고객 논의 CA-0001) | TI-INS-02-01-P #2, LI-INS-02-01-P #2 | (CA-0001) | 같음 | 2026-11-30 · 요청자 답 "지금 그린 대로" - Management Popup에 그대로 둠 (반영 대기 TI-INS-02-01-P-R07 · LI-INS-02-01-P-R03 제외) |
| Q3 | 장비 모듈 상태가 Running이 아닌 이유(Error · Paused · Initializing 등)로 Enabled를 바꿀 수 없을 때의 Alert (Alert_013은 Running만, 반영 대기 TI-INS-02-01-P-R06) | TI-INS-02-01-P #3 | | T-IOS만 | 2026-11-30 · 요청자 답 "현 상태 유지" - 고를 값에 없던 답이라 "Alert를 더하지 않음, 지금 그대로"로 읽음 (반영 대기 TI-INS-02-01-P-R06 제외) |
| Q4 | Door 잠금 방식: [Lock] 버튼(기존 화면 Ver 2.1.17) / 닫고 5초 뒤 자동 잠금(정책서) - 기존 화면대로 [Lock]으로 그림 | LI-INS-01-P #0 · #2-5 · #2-6, LI-INS-02-T #3 · #3-1, LI-INS-01-T #6 | DS-0017 | L-IOS만 |  2026-11-30 · DS-0017 결정 (요청자 답 "2.1.18 내용을 봐": Ver 2.1.18도 [Lock] 유지) - [Lock]으로 그림 |
| Q5 | [Lock] 안내 문구 하나로 (`Close the door, then press Lock to lock it.` / `Close the door and press Lock. The module will resume once locked.` / `Close the door and press the 'Lock' button to resume the module`) | LI-INS-01-P #2-6 · #2-7 · 케이스 | DS-0017 | L-IOS만 | 2026-11-30 · 요청자 답 "resume the module." - `Close the door and press the 'Lock' button to resume the module.` 하나로 → C53 |
| Q6 | Door가 여러 개인 Module의 도어 열림 상태 표시 대상 (Sample Pre-treatment만 → Sample Storage · 단디메카 Sample Pre-treatment) | TI-INS-02-T #1-4, LI-INS-02-T #1-4 | DS-0018 | 같음 |  2026-11-30 · DS-0018 결정 - C38로 그림 |
| Q7 | 번호 표시 1-3이 가리키는 요소와 디스크립션 (기존 원본에 1-3 블록 없음, 기존 자리 그대로 둠) | LI-INS-02-01-P #1-3 | | L-IOS만 | 2026-11-30 · 요청자 답 "번호 표시 지움" - 번호 표시 1-3을 지움 → C54 |
| Q8 | Admin · User 조회 모양 (라디오 대신 Enabled 값 Y / N과 [OK]로 그림, Case 2-1, L-IOS 화면을 따름) | TI-INS-02-01-P #1-3 · #3 · 케이스 Case 2-1 | | T-IOS만 | 2026-11-30 · 요청자 답 "지금 그린 대로" - Enabled 값 Y / N과 [OK] 조회 모양 그대로 |
| Q9 | 사용 여부를 바꾼 뒤 [Cancel]로 닫을 때 확인 Confirm을 띄울지 (기존 화면 · Common UX에 정의 없음) | TI-INS-02-01-P #3 | | T-IOS만 | 2026-11-30 · 요청자 답 "띄우지 않음" - Confirm 없이 닫음, 화면 그대로 |

## 변경 확인
<!-- 사용자 확인 목록의 변경 확인이자 이 작업으로 화면에서 바뀐 요소의 목록. 원본은 이 표. 줄은 지우지 않음 -->

| 번호 (C) | 기존 화면 | 바꿔 그린 것 | 화면 표기 글자 (기존 → 새) | 관련된 곳 (CID · 디스크립션 번호) | 근거 | T · L 같음 | 업데이트 메모 (O / -) | 확인한 날 · 답 (맞음 / 되돌림) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| C1 | 등록되지 않은 Module Tab에서 Alert_L_004 | Alert_004 | | TI-INS-01-T #1 | (TI-INS-01-T-R01, alert-catalog.csv) | T-IOS만 (L은 이미 Alert_004) | - | 맞음 (기계 검사, 2026-11-30) |
| C2 | 패널 CID 칸 TI-INS-02-T | TI-INS-01-T | | TI-INS-01-T 화면 정보 | (TI-INS-01-T-R03, IA) | T-IOS만 | - | 맞음 (기계 검사, 2026-11-30) |
| C3 | "Cureca 장비의 현황" | CURECA | | TI-INS-01-T #0, LI-INS-01-T #0 | (TI-INS-01-T-R02 · LI-INS-01-T-R01, terms.csv) | 같음 | - | 맞음 (기계 검사, 2026-11-30) |
| C4 | 3-2 "Total / In Use / Not in Use" | 화면대로 Enabled n · Total n (Disabled n), Disabled는 있을 때만 | | TI-INS-01-T #3-2, LI-INS-01-T #3-2 | (TI-INS-01-T-R04 · LI-INS-01-T-R02, POL-EQP-009) | 같음 | - | 맞음 (2026-11-30) |
| C5 | 3-5 "우측의 Instrument Detail Info page 참고" | 상태값 정의는 status-values.csv와 POL-EQP-001 참조 | | TI-INS-01-T #3-5, LI-INS-01-T #3-5 | (TI-INS-01-T-R06, POL-EQP-001) | 같음 | - | 맞음 (2026-11-30) |
| C6 | 6 활성 조건 "공통 UX 참고 : COMM-3-a", 모든 Mode에 [Door Control] | 잠금 해제 조건은 POL-EQP-008 참조, MS Mode에서는 [Door Control]을 보여 주지 않음 | | LI-INS-01-T #6 | (LI-INS-01-T-R04, POL-EQP-008, client-mode-matrix.csv Door Control MS X) | L-IOS만 | O | 맞음 (2026-11-30) |
| C7 | Door 버튼 라벨 화면 "Door Control", 디스크립션 "Unlock 버튼" | 디스크립션을 화면대로 [Door Control] 버튼으로 | | LI-INS-01-T #6 | (LI-INS-01-T-R05) | L-IOS만 | - | 맞음 (2026-11-30) |
| C8 | Connected 상태값 "Connected / Unconnected" | Connected / Disconnected | | TI-INS-02-T #1, LI-INS-02-T #1 | (TI-INS-02-T-R01 · LI-INS-02-T-R01, status-values.csv 연결 상태) | 같음 | - | 맞음 (기계 검사, 2026-11-30) |
| C9 | "Account Type의 Sevice일 경우만 노출" | User Type이 Service일 때만 | | TI-INS-02-01-P #2, LI-INS-02-01-P #2, TI/LI-INS-02-T #2-1 | (TI-INS-02-01-P-R01 · LI-INS-02-01-P-R01, terms.csv, POL-EQP-010 규칙 5) | 같음 | - | 맞음 (기계 검사, 2026-11-30) |
| C10 | "T-IO S", "Account type" | T-IOS, User Type | | TI-INS-02-T #4, LI-INS-02-T #4 | (TI-INS-02-T-R09 · LI-INS-02-T-R09, terms.csv) | 같음 | - | 맞음 (기계 검사, 2026-11-30) |
| C11 | Sample Pre-treatment Storage 예시 STAT Storage (Upper) · STAT Storage (Lower) | STAT Storage | `STAT Storage (Upper) → STAT Storage` · `STAT Storage (Lower) → STAT Storage` | TI-INS-02-T #5, LI-INS-02-T #5 | (TI-INS-02-T-R03 · LI-INS-02-T-R03, module-units.csv) | 같음 | - | 맞음 (2026-11-30) |
| C12 | 열 이름 Waste Status | Waste Bin/Bottle Status | `Waste Status → Waste Bin/Bottle Status` | TI-INS-02-T #6, LI-INS-02-T #6 | (TI-INS-02-T-R06 · LI-INS-02-T-R06, terms.csv) | 같음 | ~~-~~ O `바뀜 (12-08, Claude, R024: 화면 표기 글자(열 이름)가 As Is와 다름 - description.md 5절 O)` | 맞음 (기계 검사, 2026-11-30) |
| C13 | 이름과 번호를 붙여 씀 | 이름 (번호) | `Universal PCR(2) → Universal PCR (2)` · `Sample Storage(2) → Sample Storage (2)` · `High-throughput Extraction(2) → High-throughput Extraction (2)` · `Flexible Extraction(2) → Flexible Extraction (2)` · `Liquid Waste Bottle(Upper) → Liquid Waste Bottle (Upper)` | TI-INS-02-T #1 · #2 · #6, LI-INS-02-T #1 · #2 · #6 | (TI-INS-02-T-R05 · LI-INS-02-T-R05, 이름 (번호) 띄어쓰기) | 같음 | - | 맞음 (오타, 2026-11-30) |
| C14 | Universal PCR (2)의 Waste Bin/Bottle에 Film Waste Bin (Upper) | Universal PCR의 Unit대로 Waste Bin | `Film Waste Bin (Upper) → Waste Bin` | TI-INS-02-T #6, LI-INS-02-T #6 | (module-units.csv UniversalPcr) | 같음 | - | 맞음 (2026-11-30) |
| C15 | Event 툴팁 예시 `[HT Extraction(3)]` | Module 이름대로 | `HT Extraction(3) → High-throughput Extraction (3)` | TI-INS-01-T #4-1, LI-INS-01-T #4-1 | (modules.csv) | 같음 | - | 맞음 (2026-11-30) |
| C16 | Tab 이름 Ht Extraction | High-throughput Extraction | `Ht Extraction → High-throughput Extraction` | TI/LI-INS-01-T #1, TI/LI-INS-02-T Tab | (modules.csv) | 같음 | ~~-~~ O `바뀜 (12-08, Claude, R024: 화면 표기 글자(Tab 이름)가 As Is와 다름 - description.md 5절 O)` | 맞음 (기계 검사, 2026-11-30) |
| C17 | T Overview Tab 순서에서 Consumable Storage가 맨 뒤 | modules.csv 순서대로 Consumable Storage를 Sample Storage 다음에 | | TI-INS-01-T #1 | (modules.csv, 다른 Instrument 화면) | T-IOS만 | - (As Is 페이지와 순서 같음, 메모 대상 아님 - 2026-12-08 R023) | 맞음 (2026-11-30) |
| C18 | Dignosctics, Enablde | Diagnostics, Enabled | `Dignosctics → Diagnostics` · `Enablde → Enabled` | TI-INS-01-T #2 · #3-2, LI-INS-01-T #2 · #3-2 | (TI-INS-01-T-R05 · LI-INS-01-T-R03, 오타) | 같음 | ~~-~~ O `바뀜 (12-08, Claude, R024: 화면 표기 글자(오타)가 As Is와 다름 - description.md 5절 O)` | 맞음 (오타, 2026-11-30) |
| C19 | T 화면 GNB에 `L-IOS`, L 화면 GNB에 `T-IOS`, LNB 머리 `TIOS` · `LIOS` | 그 화면의 이름(T-IOS · L-IOS) | `L-IOS → T-IOS` (T GNB) · `T-IOS → L-IOS` (L GNB) · `TIOS → T-IOS` · `LIOS → L-IOS` | TI/LI-INS-01-T · TI/LI-INS-02-T GNB · LNB | (terms.csv, 다른 메뉴 To-Be 화면) | 같음 | - | 맞음 (2026-11-30) |
| C20 | L All Tab 제목 Instruments | Instrument (Overview · T와 같게) | `Instruments → Instrument` | LI-INS-02-T 화면 제목 | (TI-INS-02-T · LI-INS-01-T) | L-IOS만 | ~~-~~ O `바뀜 (12-08, Claude, R024: 화면 표기 글자(화면 제목)가 As Is와 다름 - description.md 5절 O)` | 맞음 (2026-11-30) |
| C21 | Module 목록 열 순서가 T · L이 다르고 줄 값이 열과 맞지 않음 | 디스크립션 1 항목값 순서대로 Module · Connected · Status · Door · Enabled · Run-time(h) · Event로 맞추고 줄마다 값을 열에 맞춤 | | TI-INS-02-T #1, LI-INS-02-T #1 | (디스크립션 1 항목값 순서, TI-INS-02-T 열 순서) | 같음 | ~~O~~ - `바뀜 (12-08, Claude, R024: As Is 페이지 TI · LI-INS-02-T 열 순서도 Module · Connected · Status · Door · Enabled · Run-time(h) · Event로 같음, 메모 대상 아님)` | 맞음 (2026-11-30) |
| C22 | L 범례 순서 Disconnected · Connected | Connected · Disconnected (status-values 순서, T와 같게) | | LI-INS-01-T #7 | (status-values.csv 연결 상태) | L-IOS만 | - | 맞음 (2026-11-30) |
| C23 | Date/Time "hh:dd:ss" | hh:mm:ss | | TI-INS-02-T #7, LI-INS-02-T #7 | (오타) | 같음 | - | 맞음 (오타, 2026-11-30) |
| C24 | "사용되될", "Datail", [Cancle] | 사용될, Detail, [Cancel] | `Cancle → Cancel` | TI-INS-02-01-P #0 · #1 · #3, LI-INS-02-01-P #0 · #1 | (TI-INS-02-01-P-R02 · LI-INS-02-01-P-R04, 오타) | 같음 | ~~-~~ O `바뀜 (12-08, Claude, R024: 화면 표기 글자(버튼 [Cancel] 오타)가 As Is와 다름 - description.md 5절 O)` | 맞음 (오타, 2026-11-30) |
| C25 | "Ruuning", "Lcok", 케이스 "Countiue" | Running, Lock, Continue | | LI-INS-01-P #0 · 케이스 | (LI-INS-01-P-R05, 오타) | L-IOS만 | - | 맞음 (오타, 2026-11-30) |
| C26 | Management 표 헤더 Enable | Enabled (L-IOS · All Tab과 같게) | `Enable → Enabled` | TI-INS-02-01-P 표 헤더 | (TI-INS-02-01-P-R08) | T-IOS만 | ~~-~~ O `바뀜 (12-08, Claude, R024: 화면 표기 글자(열 이름)가 As Is와 다름 - description.md 5절 O)` | 맞음 (기계 검사, 2026-11-30) |
| C27 | 2-5 잠금 해제 조건이 장비 모듈 상태 기준(Ready · Error · Paused 즉시, Running은 Pausing 뒤), 0은 통합 상태 기준 | 장비 통합 상태별 허용(Not Initialized · Ready · Error 허용, Initializing · Stopping 불가, Running · Partial Running · Paused 조건부)과 조건부 허용 Module 표 기준으로 통일, 조건부 Module이 Running이면 Pausing 뒤 해제 | | LI-INS-01-P #0 · #2-5 · #2-7 | (LI-INS-01-P-R08 · R01, POL-EQP-008 규칙 4 ~ 8, equipment-states.md 5절) | L-IOS만 | O | 맞음 (2026-11-30) |
| C28 | 0 · 3 "Unlock 1개라도 해당 되면 Module의 상태값은 Paused로 변경됨" | 장비 통합 상태와 관계없이 Door 잠금이 해제되면 그 Module은 Paused, Door가 여러 개인 Module은 하나라도 해제되면 Paused로 문장 정리 | | LI-INS-01-P #0 · #3 | (LI-INS-01-P-R07, POL-EQP-004 규칙 1 · 2) | L-IOS만 | - | 맞음 (2026-11-30) |
| C29 | Door 잠금 해제 시 모두 Paused | 장비 모듈 상태가 Error인 Module은 잠금을 해제해도 Error 유지 | | LI-INS-01-P #0 · #2-1 · #3 | (LI-INS-01-P-R10, DS-0009, POL-EQP-004 규칙 1) | L-IOS만 | O | 맞음 (2026-11-30) |
| C30 | Run 중 잠금 해제 후 Door를 열지 않은 경우 동작 없음 | 열지 않아도 Paused 유지, Door가 다시 잠겨야 가동을 이어 감 | | LI-INS-01-P #2-1 | (LI-INS-01-P-R09, DS-0010, POL-EQP-008 규칙 11) | L-IOS만 | O | 맞음 (2026-11-30) |
| C31 | Door가 Open인 채 [Lock] 때 Confirm_031 | Alert_048 | | LI-INS-01-P #2-5 · 케이스, LI-INS-02-T #3-1 | (alert-catalog.csv Alert_048, Confirm_031은 Test Order 재전송) | L-IOS만 | - | 맞음 (2026-11-30) |
| C32 | 조건부 허용 Module(Sample Storage, Consumable Storage)에 `Cannot unlock while the module is running.` | 조건부 Module은 Running에서도 [Unlock] 활성(Pausing 흐름), 불가 Module(Flexible Extraction · PCR Setup · Universal PCR)만 `Cannot unlock while the system is running.` | `Cannot unlock while the module is running. → 없음` | LI-INS-01-P #2-7 · 케이스 | (LI-INS-01-P-R03, equipment-states.md 5절) | L-IOS만 | O | 맞음 (2026-11-30) |
| C33 | 3 "Unlock을 클릭 시,", 3-1 [Unlock]이면 늘 Confirm_008 | [Unlock]은 Door Control 흐름(POL-EQP-008)대로: 조건부 Module이 Running이면 확인 Confirm(Q1) 뒤 Pausing, 그 밖에는 바로 해제, 불가 상태면 Disabled | | LI-INS-02-T #3 · #3-1 | (LI-INS-02-T-R08, POL-EQP-008 규칙 2 · 7) | L-IOS만 | O | 맞음 (2026-11-30) |
| C34 | 0 정의 "Run-time, Error Rate, Enabled 정보를 확인" (조회 전용이 분명하지 않음) | L-IOS는 모든 User Type이 조회만 (Enabled 변경 없음)을 0에 씀 | | LI-INS-02-01-P #0 | (LI-INS-02-01-P-R02, POL-EQP-009 규칙 9) | L-IOS만 | - | 맞음 (2026-11-30) |
| C35 | 모든 User Type에 Enable / Disable 라디오 | 변경은 User Type이 Service일 때만, Admin · User는 조회만 (모양은 2단계 질문 4 답대로) | | TI-INS-02-01-P #0 · #1-3 · #3 | (TI-INS-02-01-P-R03, POL-EQP-009 규칙 8, permission-matrix.csv) | T-IOS만 | O | 맞음 (2026-11-30) |
| C36 | 변경 가능 조건 "CURECA 구동 상태값이 Ready 및 not initialized" | 장비 통합 상태가 Ready 또는 Not Initialized이고 장비 모듈 상태가 Ready 또는 Not Initialized일 때 | | TI-INS-02-01-P #3 | (TI-INS-02-01-P-R04, POL-EQP-009 규칙 7) | T-IOS만 | O | 맞음 (2026-11-30) |
| C37 | Device Unit 설정 대상이 정해져 있지 않음 (예시에 Sample Aliquoting · Sample Processing 1대씩에도 라디오) | 한 Module 안에 같은 Device Unit이 2대 이상일 때만 Device Unit별 Enable / Disable | | TI-INS-02-01-P #1-2 · #1-3 · 케이스 | (TI-INS-02-01-P-R05, POL-EQP-009 규칙 4) | T-IOS만 | O | 맞음 (2026-11-30) |
| C38 | 1-4 "모듈에 문이 2개일 경우(=Sample Pre-treatment)" | Door가 여러 개인 Module(Sample Storage, Door가 여러 개인 제조사의 Sample Pre-treatment)은 하나라도 열려 있으면 Open, 모두 닫혀 있으면 Closed | | TI-INS-02-T #1-4, LI-INS-02-T #1-4 | (DS-0018 결정 2026-11-30, module-units.csv) | 같음 | - | 맞음 (2026-11-30) |
| C39 | Door 잠금 방식 정의가 정책서(5초 자동 잠금)와 다름 | 기존 화면대로 [Lock]으로 잠그고 자동 잠금 없음, 디스크립션 끝에 POL-EQP-008 · DS-0017을 이음 | | LI-INS-01-P #0 · #2-5 · #2-6, LI-INS-02-T #3 · #3-1, LI-INS-01-T #6 | (DS-0017 결정 2026-11-30, Ver 2.1.18) | L-IOS만 | - | 맞음 (요청자 답, 2026-11-30) |
| C40 | Tab(Box Tabs) · [View All](Button/Tertiary XSmall) · Event 아이콘(Icon/Alert Error) · Tooltip (기존 컴포넌트) | Common UX Underline Tab · Square Outlined S · Interface/Exclamation_Circle_Solid · Tooltip/Event로 다시 그림 | | TI-INS-01-T · LI-INS-01-T #1 · #3-4 · #4-1 | (COMM-5-s · 5-c · 5-v) | 같음 | O | 맞음 (2026-11-30) |
| C41 | [Unlock all doors] Gray 버튼 · 상태 점과 글자 · Open / Closed 칩 · 하단 안내 줄 · 닫기 X · 케이스 Confirm / Alert (기존 컴포넌트) | Common UX Square Outlined L · Status/Module · Status/Door · Info Box · Interface/Close · Popup/Alert (Warning) | | LI-INS-01-P #2-1 · #2-3 · #2-6 · #3 · 케이스 Case 3 · 4 · 5 · 6 · 7 | (COMM-5-c · 5-j · 5-i · 5-m) | L-IOS만 | O | 맞음 (2026-11-30) |
| C42 | Module 예시 Sample Pre-treatment (1) (Door (Left) · (Right)) | Sample Storage (1) | `Sample Pre-treatment (1) → Sample Storage (1)` | LI-INS-01-P #2 · #2-1 | (module-units.csv - Left · Right는 SampleStorage Door, 뒤 단계용 확인 항목 8) | L-IOS만 | - | 맞음 (2026-11-30) |
| C43 | 대소문자 · 마침표 | 공통 글자 규칙(대소문자 · 마침표) 적용 | `Unlock all doors → Unlock All Doors` · `Close the door and press the 'Lock' button to resume the module → Close the door and press the 'Lock' button to resume the module.` | LI-INS-01-P #3 · #2-6 · 케이스 Case 5 · 6 | Common UX 4장 공통 글자 규칙 | L-IOS만 | ~~-~~ O `바뀜 (12-08, Claude, R024: 화면 표기 글자(버튼 Unlock All Doors · 안내 문구 마침표)가 As Is와 다름 - description.md 5절 O)` | 맞음 (Common UX, 2026-11-30) |
| C44 | 마침표 | 공통 글자 규칙(대소문자 · 마침표) 적용 | `No item → No item.` | TI-INS-02-T #5, LI-INS-02-T #5 | Common UX 4장 공통 글자 규칙 | 같음 | ~~-~~ O `바뀜 (12-08, Claude, R024: 화면 표기 글자(마침표)가 As Is와 다름 - description.md 5절 O)` | 맞음 (Common UX, 2026-11-30) |
| C45 | Module 목록이 글 12px 표, 왼쪽 영역 753 · 오른쪽 854 | Common UX Basic Table(Table/Header Cell · Table/Cell 14px · Pagination/Number 1 ~ 10)로 그려 목록 영역을 987로 넓히고, 상세 영역을 650으로 좁혀 오른쪽 표 첫 칸을 줄임 | | TI-INS-02-T #1 · #2, LI-INS-02-T #1 · #2 | (COMM-5-g · 5-l, 원본 폭에 넣으면 글이 잘림) | 같음 | O | 맞음 (2026-11-30) |
| C46 | 상태가 아이콘 · 글 · 숫자 상자 | 상태 컴포넌트(Status/Connection · Module · Door · Device · Lock · Waste Bin · Event Level)로 그림, Event 칸 숫자 상자는 Error 10 · Warning 10으로 | | TI-INS-02-T · LI-INS-02-T #1 · #3 · #4 · #6 · #7 | (COMM-4-a, status-values.csv 컴포넌트 칸) | 같음 | O | 맞음 (2026-11-30) |
| C47 | Segment Tab | Underline Tab | | TI-INS-02-T · LI-INS-02-T Tab (0번 블록, 라벨 없음) | (COMM-5-s) | 같음 | O | 맞음 (2026-11-30) |
| C48 | 검색 Dropdown 48, Round [Management] · [More], L 사각 [Unlock] | Common UX Dropdown · Square Outlined S | | TI-INS-02-T · LI-INS-02-T #1-1 · #2-2 · #7-1, LI-INS-02-T #3-1 | (COMM-5-h · 5-c) | 같음 | O | 맞음 (2026-11-30) |
| C49 | 제거된 요소 2-1 · 4-1 · 4-2 | 제거된 요소 3개 지움 (기존 디스크립션에서 이미 지운 기능) | | TI-INS-02-T #0 | (케이스 3 3-2) | T-IOS만 | - | 맞음 (2026-11-30) |
| C50 | 제거된 요소 2-1 · 4-1 | 제거된 요소 2개 지움 (기존 디스크립션에서 이미 지운 기능) | | LI-INS-02-T #0 | (케이스 3 3-2) | L-IOS만 | - | 맞음 (2026-11-30) |
| C51 | Popup 버튼 Square XL, [Cancel] Gray | Square L, [Cancel] Outlined | | TI-INS-02-01-P #3 · 케이스, LI-INS-02-01-P #3 · 케이스 | (COMM-5-c Square Button · COMM-5-m Basic Popup 케이스 2, 공통 3-9 Popup 안 버튼 Size L) | 같음 (L은 Size만) | O | 맞음 (2026-11-30) |
| C52 | 조건부 허용 Module이 Running일 때 [Unlock] 확인 Confirm `Do you want to continue?` (Plate Sealing은 PCR Setup 문장 더함), Cancel · Continue | Confirm_008 `Unlock the door?` (Plate Sealing도 같음), Cancel · OK | `Do you want to continue? → Unlock the door?` · `Finishing current task, then pausing. → 없음` · `Once paused, the lock will be released and the door can be opened manually. → 없음` · `For safety, PCR Setup Module will also pause. → 없음` · `Lock will release and door can be opened. → 없음` · `Continue → OK` | LI-INS-01-P #2-5 · 케이스 Case 3 · 4 | Q1의 답 (alert-catalog.csv Confirm_008, LI-INS-01-P-R04) | L-IOS만 | O | 맞음 (2026-11-30) |
| C53 | [Lock] 안내 문구 셋 (`Close the door, then press Lock to lock it.` · `Close the door and press Lock. The module will resume once locked.` · `Close the door and press the 'Lock' button to resume the module.`) | `Close the door and press the 'Lock' button to resume the module.` 하나로 | `Close the door, then press Lock to lock it. → Close the door and press the 'Lock' button to resume the module.` · `Close the door and press Lock. The module will resume once locked. → Close the door and press the 'Lock' button to resume the module.` | LI-INS-01-P #2-6 · #2-7 · 케이스 | Q5의 답 (DS-0017) | L-IOS만 | O | 맞음 (2026-11-30) |
| C54 | 번호 표시 1-3 (디스크립션 블록 없음) | 번호 표시 지움 | | LI-INS-02-01-P #1-3 | Q7의 답 | L-IOS만 | - | 맞음 (2026-11-30) |

## 검토 질의
<!-- 4단계 절차 2번. 틀은 flow/4-revise-verify.md "검토 질의 틀" -->

## 언어셋
<!-- 4단계 절차 4번. 틀은 flow/4-revise-verify.md "언어셋 틀" -->

대조: `projects/etCQFF3CTf1EA6C79d4BBf/tools/langcheck.js` (2026-11-30, 화면 7개 표 245줄). 화면 MD 표의 Language ID는 대조 `있음`인 줄만 채움(`변경` 줄 · 새로 넣을 글자 · 공통 ID는 비움). 공통 글자 규칙으로 훑어 화면이 규칙과 다른 글자는 없음.

| 변경 상태 | CID · 출처 | Language ID | English (변경은 변경 전 → 변경 후) | 번역 대상 (O / - 이유) | 언어셋 DB 대조 |
| --- | --- | --- | --- | --- | --- |
| 변경 | TI-INS-02-T · LI-INS-02-T 화면 6 | LID-INS-052 | Waste Status → Waste Bin/Bottle Status | O | 있음 (LID-IVT-010) |
| 변경 | LI-INS-01-P 화면 3 · 케이스 Case 5-1 · 6-1 | LID-INS-014 | Unlock all doors → Unlock All Doors (표기 규칙) | O | 있음 (LID-INS-014, 표기만 다름) |
| 변경 | TI-INS-02-T · LI-INS-02-T 화면 5 · 디스크립션 1 · 7 | LID-INS-054 | No item → No item. (표기 규칙) | O | 있음 (LID-INS-054, 표기만 다름) |
| 변경 | LI-INS-01-P 화면 2-6 · 2-7 · 케이스 Case 3-4 · 5-1 · 6-1 | LID-INS-039 | * Close the door and press the 'Lock' button to resume the module → Close the door and press the 'Lock' button to resume the module. (표기 규칙, 앞 `* `도 지움 - 요청자 확인 11) | O | 있음 (LID-INS-039, 표기만 다름) |
| 신규 | TI-INS-01-T · LI-INS-01-T 화면 2 (C18 `Dignosctics` → ) | LID-INS-002 | Diagnostics (Dx) System | - (장비 구분 이름, DB 번역 `-`) | 있음 (LID-INS-002) |
| 신규 | TI-INS-01-T · LI-INS-01-T 화면 3-2 (C18 `Enablde` → ) · TI-INS-02-01-P 표 머리 (C26 `Enable` → , `Enable`은 라디오에 남음) | LID-INS-003 | Enabled | O | 있음 (LID-INS-003) |
| 신규 | TI-INS-01-T · LI-INS-01-T 화면 1 · 4-1, TI-INS-02-T · LI-INS-02-T Tab (C15 `HT Extraction` · C16 `Ht Extraction` → ) | LID-EVT-051 | High-throughput Extraction | - (Module 이름, 미번역) | 있음 (LID-EVT-051) |
| 신규 | TI-INS-02-T · LI-INS-02-T 화면 6 (C13 `Liquid Waste Bottle(Upper)` → ) | LID-IVT-116 | Liquid Waste Bottle (Upper) | - (Unit 이름, 미번역) | 있음 (LID-IVT-116) |
| 신규 | TI-INS-02-T · LI-INS-02-T 화면 6 · 케이스 Case 1-2 (C14 `Film Waste Bin (Upper)` → , 옛 글자는 다른 Module 줄에 남음) | LID-IVT-066 | Waste Bin | - (Unit 이름, 미번역) | 있음 (LID-IVT-066) |
| 신규 | LI-INS-02-T 화면 제목 (C20 `Instruments` → ) | LID-EVT-005 | Instrument | O | 있음 (LID-EVT-005) |
| 신규 | TI-INS-02-01-P 화면 3 (C24 `Cancle` → ) | LID-STN-021 | Cancel | O | 있음 (LID-STN-021) |
| 신규 | LI-INS-01-P 케이스 Case 3-2 · 4-1 (C52) | | Unlock the door? | O | 없음 |
| 신규 | LI-INS-01-P 케이스 Case 3-2 · 4-1 (C52 `Continue` → ) | LID-RUN-011 | OK | O | 있음 (LID-RUN-011) |
| 제거 | LI-INS-01-P 디스크립션 2-7 · 케이스 Case 3 · 5 · 6 (C32) | | Cannot unlock while the module is running. | - (제거) | 없음 |
| 제거 | LI-INS-01-P 케이스 Case 3-2 · 4-1 (C52) | | Do you want to continue? | - (제거) | 없음 |
| 제거 | LI-INS-01-P 케이스 Case 3-2 · 4-1 (C52) | | Finishing current task, then pausing. | - (제거) | 없음 |
| 제거 | LI-INS-01-P 케이스 Case 3-2 (C52) | | Once paused, the lock will be released and the door can be opened manually. | - (제거) | 없음 |
| 제거 | LI-INS-01-P 케이스 Case 4-1 (C52) | | For safety, PCR Setup Module will also pause. | - (제거) | 없음 |
| 제거 | LI-INS-01-P 케이스 Case 4-1 (C52) | | Lock will release and door can be opened. | - (제거) | 없음 |
| 제거 | LI-INS-01-P 케이스 Case 3-2 · 4-1 (C52) | | Continue | - (제거) | 없음 |
| 제거 | LI-INS-01-P 화면 2-7 · 케이스 Case 6-1 (C53, 2-6과 같은 글로) | | Close the door, then press Lock to lock it. | - (제거) | 없음 |
| 제거 | LI-INS-01-P 케이스 Case 3-4 · 5-1 (C53) | | Close the door and press Lock. The module will resume once locked. | - (제거) | 없음 |
| DB 맞춤 (표기) | TI-INS-01-T · LI-INS-01-T 화면 2 (바뀌지 않음) | LID-INS-001 | Sample Pre-treatment (Prep) System → Sample Preparation (Prep) System (단어, 요청자 확인 12에서 같은 글자로 정함) | O | 있음 (LID-INS-001) |
| DB 맞춤 (CID 추가) | TI-INS-01-T · LI-INS-01-T | LID-EVT-048 · LID-EVT-049 · LID-EVT-050 · LID-EVT-052 · LID-SPT-026 · LID-SPT-032 · LID-EVT-053 · LID-INS-016 · LID-RUN-009 · LID-INS-018 (L은 LID-INS-007 더함) | 10개 (L 11개) | DB 그대로 | 있음 |
| DB 맞춤 (CID 추가) | LI-INS-01-P | LID-EVT-048 · LID-EVT-053 · LID-EVT-050 · LID-EVT-049 · LID-DAS-023 · LID-DAS-022 · LID-EVT-037 · LID-STN-021 · LID-RUN-011 | 9개 | DB 그대로 | 있음 |
| DB 맞춤 (CID 추가) | TI-INS-02-T · LI-INS-02-T | LID-EVT-048 · LID-EVT-049 · LID-EVT-050 · LID-EVT-052 · LID-SPT-026 · LID-SPT-032 · LID-EVT-053 · LID-IVT-069 · LID-IVT-117 · LID-IVT-147 · LID-IVT-148 (L은 LID-INS-030 · LID-INS-031 · LID-INS-013 · LID-INS-053 더함) · 공통 LID-COM-TRM-049 · 050 · 051 | 14개 (L 18개) | DB 그대로 | 있음 · 공통에 있음 |
| DB 맞춤 (CID 추가) | TI-INS-02-01-P · LI-INS-02-01-P | LID-EVT-048 · LID-EVT-049 · LID-EVT-050 · LID-EVT-051 · LID-EVT-052 · LID-SPT-026 · LID-SPT-032 · LID-EVT-053 · LID-INS-017 · LID-INS-019 · LID-STA-057 · LID-STA-058 · LID-STA-059 · LID-INF-010 (T는 LID-EVT-058 · LID-EVT-059 · LID-EVT-060 · 공통 LID-COM-TRM-028, L은 LID-INF-011 · LID-INS-003) | T 18개 · L 16개 | DB 그대로 | 있음 · 공통에 있음 |
| DB 맞춤 (추가) | TI-INS-01-T · LI-INS-01-T 화면 3-4 | | View All | O | 없음 |
| DB 맞춤 (추가) | LI-INS-01-P 화면 2-2 · 케이스 Case 5-1 | | Door (Left) | - (Unit 이름, Door (Upper) 등과 같이 미번역) | 없음 |
| DB 맞춤 (추가) | LI-INS-01-P 화면 2-2 · 케이스 Case 5-1 | | Door (Right) | - (Unit 이름, 미번역) | 없음 |
| DB 맞춤 (추가) | TI-INS-02-T · LI-INS-02-T 화면 3 | | Lock Status | O | 없음 |
| DB 맞춤 (추가) | TI-INS-02-T · LI-INS-02-T 화면 5 | | Current Temp | O | 없음 |
| DB 맞춤 (추가) | LI-INS-01-P 케이스 Case 7-1 (Alert_048) | | Please close the door. | O | 없음 |
| DB 맞춤 (추가) | LI-INS-01-P 케이스 Case 7-1 (Alert_048) | | The door is open. | O | 없음 |
| DB 맞춤 (추가) | LI-INS-01-P 케이스 Case 7-1 (Alert_048) | | Close the door, then press Lock again. | O | 없음 |
| DB 맞춤 (제거) | TI-INS-01-T · LI-INS-01-T (DB 비고: Door · Unlock, L은 Door Status 툴팁 - asis에서 취소선) | LID-INS-011 · LID-INS-013 (L은 LID-INS-042 더함) | Door · Unlock (L: Shows door open/close status and provides an Unlock function to open the module door) | - (제거) | 있음 |
| DB 맞춤 (제거) | LI-INS-01-P (아이콘으로만 보이는 Lock 상태, 쓰지 않는 개수 글, Material Setup Door 안내 줄) | LID-INS-030 · LID-INS-031 · LID-STN-006 · LID-MAS-149 · LID-MAS-420 · LID-MAS-421 · LID-MAS-422 · LID-MAS-150 · LID-MAS-443 · LID-MAS-444 | Locked · Unlocked · Items · QR 안내 · Empty Waste Bin 등 10개 | - (제거) | 있음 |
| DB 맞춤 (제거) | TI-INS-02-T · LI-INS-02-T (상태값 · Storage Type 값처럼 예시 화면에 없는 글자) | LID-INS-032 · LID-INS-033 · LID-DAS-030 · LID-DAS-031 · LID-EVT-038 · LID-INS-024 · LID-INS-025 · LID-INS-026 · LID-INS-019 · LID-INS-004 · LID-DAS-022 · LID-EVT-042 (T는 LID-INS-031 더함) | Docked · Undocked · Full · Almost Full · Warning · RT · Refrigerator · Temp · Error Rate · Disabled · Ready · Open (T: Unlocked) | - (제거) | 있음 |
| DB 맞춤 (제거) | TI-INS-02-01-P · LI-INS-02-01-P (Toast · Alert 문구, L에 없는 라디오) | T: LID-INS-048 / L: LID-INS-046 · LID-INS-049 · LID-INS-050 | T: Changes saved. / L: Enable · This module is not installed on the system. · Data retrieval failed. Check connection and retry. | - (제거) | 있음 |

**새로 넣을 줄**

| English | Type | German | Portuguese | Spanish | Italian | French | 검증 상태 | 가장 긴 언어 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Unlock the door? | txt | Door entsperren? | Destravar a door? | ¿Desbloquear la door? | Sbloccare la door? | Déverrouiller la door ? | AI 번역 | FR |
| View All | btn | Alle anzeigen | Ver tudo | Ver todo | Visualizza tutto | Tout afficher | AI 번역 | IT |
| Door (Left) | txt | - | - | - | - | - | AI 번역 | - |
| Door (Right) | txt | - | - | - | - | - | AI 번역 | - |
| Lock Status | txt | Sperrstatus | Estado de Bloqueio | Estado de Bloqueo | Stato Blocco | État de verrouillage | AI 번역 | FR |
| Current Temp | txt | Aktuelle Temp. | Temp. Atual | Temp. Actual | Temp. Attuale | Temp. actuelle | AI 번역 | DE |
| Please close the door. | txt | Bitte schließen Sie die Door. | Feche a door. | Cierre la door. | Chiudi la door. | Veuillez fermer la door. | AI 번역 | DE |
| The door is open. | txt | Die Door ist offen. | A door está aberta. | La door está abierta. | La door è aperta. | La door est ouverte. | AI 번역 | ES |
| Close the door, then press Lock again. | txt | Schließen Sie die Door und drücken Sie dann erneut „Sperren“. | Feche a door e prima novamente 'Bloquear'. | Cierre la door y vuelva a pulsar 'Bloquear'. | Chiudi la door e premi di nuovo 'Blocca'. | Fermez la door, puis appuyez à nouveau sur « Verrouiller ». | AI 번역 | DE |

- 번역 표기는 같은 메뉴 줄(LID-INS-041 · LID-INS-039 · LID-INS-053)대로 `door`는 영어로 두고 Lock 버튼은 각 언어의 버튼 이름으로 씀
- 5단계 반영 (2026-11-30): 언어셋 원본에 새 줄 13개(LID-INS-055 ~ 067: 공통 참조 4개 Tip Waste Bin (Lower) · Film Waste Bin (Upper) · (Lower) · Sealer와 새로 넣을 줄 9개) · ref 줄 24개 · CID 더함 · 빼기 · 표기 규칙 3줄(LID-INS-014 · 054 · 039) · LID-INS-001 영어 · LID-INS-052 → LID-IVT-010 · 삭제 14줄, `db/history.md` 71줄. 화면 MD 7개 표의 Language ID 모두 채움
- C11 `STAT Storage`는 디스크립션 5의 Unit 목록에만 있고 예시 화면(Storage 표 `No item.`)에 없어 화면 표기 글자가 아님. C42 `Sample Pre-treatment (1) → Sample Storage (1)`은 두 이름 모두 표에 있어 바뀐 글자가 없음

## 요청자 확인
<!-- 요청자에게 물은 것을 모두 한 줄씩 적음. 줄은 지우지 않음 -->

| # | 생긴 날 | 단계 · 절차 (질문 번호 또는 `예외`) | 물은 것 | 관련된 곳 (CID · 디스크립션 번호 · Language ID) | 답을 받을 때까지 둔 모습 (예외 질문만) | 답 (날짜) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 2026-11-30 | 1단계 · 절차 5 (질문 6) | 반영 대기 묶음 1 (기준데이터 · 용어 · IA 표기, 14개)을 이번에 반영할지 | 「대상 화면의 반영 대기 항목」 묶음 1 | | 추천대로 진행 (2026-11-30) |
| 2 | 2026-11-30 | 1단계 · 절차 5 (질문 6) | 반영 대기 묶음 2 (정책을 디스크립션에 반영, 14개)를 이번에 반영할지 | 「대상 화면의 반영 대기 항목」 묶음 2 | | 추천대로 진행 (2026-11-30) |
| 3 | 2026-11-30 | 1단계 · 절차 5 (질문 6) | 반영 대기 묶음 3 (디스크립션 · 화면 글자 정리, 12개)을 이번에 반영할지 | 「대상 화면의 반영 대기 항목」 묶음 3 | | 추천대로 진행 (2026-11-30) |
| 4 | 2026-11-30 | 1단계 · 절차 5 (질문 6) | 반영 대기 묶음 4 (무엇으로 바꿀지 아직 정해지지 않은 항목, 5개)를 이번에 넣을지 | 「대상 화면의 반영 대기 항목」 묶음 4 | | 추천대로 진행 (2026-11-30) |
| 5 | 2026-11-30 | 1단계 · 절차 5 (질문 7) | 요건 목록과 흐름(1 → 2 → 3 → 4 → 5)대로 진행하고 2단계로 넘어갈지 | 「요건 목록」 요건 1 | | 추천대로 진행 (2026-11-30) |
| 6 | 2026-11-30 | 2단계 · 절차 6 (질문 1) | 정책 수정 범위 1 (DS-0017 [Lock] 버튼 · 자동 잠금 없음) · 2 (DS-0018 Door 여러 개 Module)를 이대로 결정할지 | POL-EQP-008 · 004 · 001, LI-INS-01-P · LI-INS-02-T | |  DS-0017: "2.1.18 내용을 봐" → Ver 2.1.18 기준 [Lock] 유지로 결정 · DS-0018: 이대로 결정 (2026-11-30) |
| 7 | 2026-11-30 | 2단계 · 절차 6 (질문 4) | User Type · 장비사 · L-IOS Client Mode에 따라 화면이 갈리는 곳(TI-INS-02-01-P Service / Admin · User, Sample Pre-treatment 제조사별 Door · Waste Bin, LI-INS-01-T MS Mode [Door Control])을 케이스 화면으로 나눠 그릴지 | TI-INS-02-01-P, LI-INS-01-P, TI/LI-INS-02-T, LI-INS-01-T | |  모두 그림 (2026-11-30) |
| 8 | 2026-11-30 | 2단계 · 절차 6 (단계 전환) | 3단계로 넘어갈지 | | |  넘어감 (2026-11-30) |
| 9 | 2026-11-30 | 4단계 · 절차 1 순서 4 → 절차 3 (언제) | 사용자 확인 목록과 질의가 모두 풀림 - 최종으로 UX 확정을 할지 (아직이면 고객 UX 검토 기다림). 기계 검사 한 번 더는 절차 1 기계 검사 뒤 고친 화면이 없어 묻지 않음 | 요건 1 | | UX 확정 (2026-11-30) |
| 10 | 2026-11-30 | 4단계 · 절차 3 순서 3 (UI 작업 줄, 9에서 확정할 때만) | 요건 1 UI 작업 줄을 `대상`으로 (1단계 임시 값 `대상 아님`). 근거: 배치 · 요소가 바뀜 (C21 · C45 · C46 · C47 · C40 · C41 · C48 · C51), 화면 표기 글자가 바뀜 (C11 · C14 · C15 · C19 · C20 · C42 · C52 · C53). 디자인 화면은 읽지 않아 디자인 화면에서 그 글자를 쓰는 곳은 보지 못함. Ver은 케이스 3이라 묻지 않음 | 요건 1, TI/LI-INS-01-T · LI-INS-01-P · TI/LI-INS-02-T · TI/LI-INS-02-01-P | | 대상으로 확인 (2026-11-30) |
| 11 | 2026-11-30 | 4단계 · 절차 4 순서 3 (예외 - 비슷한 글자) | 화면 `Close the door and press the 'Lock' button to resume the module.`과 언어셋 LID-INS-039 `* Close the door and press the 'Lock' button to resume the module`(앞 `* `와 마침표만 다름)를 같은 글자로 볼지. 같은 글자면 LID-INS-039를 화면 글자로 고치는 `변경`, 다르면 `신규` | LI-INS-01-P 2-6 · 2-7 · 케이스, LID-INS-039 | 언어셋 절 그 줄의 Language ID를 비우고 `변경 (확인 필요)`로 둠 | 같은 글자 (2026-11-30) |
| 12 | 2026-11-30 | 4단계 · 절차 4 순서 3 (예외 - 비슷한 글자) | 화면 `Sample Preparation (Prep) System`(asis 그대로)과 언어셋 LID-INS-001 `Sample Pre-treatment (Prep) System`(단어 다름)을 같은 글자로 볼지. 용어집 `Prep 시스템` = Sample Preparation Master Control System이라 화면 글자가 맞는 쪽으로 봄(추천: 같은 글자, DB를 화면에 맞춤) | TI-INS-01-T · LI-INS-01-T 2, LID-INS-001 | 언어셋 절 그 줄을 `확인 필요`로, 화면 MD 표 Language ID 비움 | 같은 글자 - 언어셋을 화면에 맞춤 (2026-11-30) |
| 13 | 2026-11-30 | 4단계 · 절차 4 순서 5 (UI팀에 넘길 것을 보여 줌) | UI팀에 넘길 것(`templates/ui-handover.md`, 케이스 3이라 작업 범위 `다시 그리기 (글자만)` 화면 6개 · 언어셋 줄만)을 보여 줌. UI 확정 · 고객 UI 검토에서 바뀐 것을 기다림 | 요건 1 | | UI 확정됨 - 바뀐 것 없음 (2026-11-30) |
| 14 | 2026-11-30 | 5단계 · 절차 2 순서 4 (예외 - 문서끼리 부딪침) | POL-LOD-001 규칙 10 · `policy/modules/sample-storage.md` 7은 "단디메카는 유리문을 닫으면 Door가 자동으로 잠기고 Trolley가 도킹됨 (MT-20260828-01)"인데, DS-0017로 고친 POL-EQP-008 규칙 3은 "Door를 닫아도 자동으로 잠기지 않는다". 도킹 때의 자동 잠금을 예외로 둘지, DS-0017대로 고칠지 | POL-LOD-001 · POL-EQP-008, sample-storage.md | POL-LOD-001 · sample-storage.md는 고치지 않고 둠 | 되물음 "도킹 자동 잠금이 정확히 뭘 말하는거지?? 자동으로 잠기지 않는건 도어만 해당" → 15로 다시 물음 (2026-12-01) |
| 15 | 2026-12-01 | 5단계 · 절차 2 순서 9 (14 다시 물음) | 14의 "도킹 자동 잠금" = MT-20260828-01 단디 "프론트 유리문을 닫으면 자동으로 유리문이 Lock되며 트롤리도 자동 도킹"의 유리문(Door) 잠금임을 설명. 고를 것: **도킹만 자동** (POL-LOD-001 규칙 10 · sample-storage.md 7을 "유리문을 닫으면 Trolley가 자동으로 도킹됨. Door는 자동으로 잠기지 않고 Door Control의 [Lock]으로 잠금 (POL-EQP-008 규칙 3). 진행하던 Run은 [Lock]으로 잠긴 뒤 이어서 진행함 (POL-EQP-004 규칙 7)"로 고침) / 단디메카는 예외 (그대로 두고 POL-EQP-008 예외는 새 논의 대상) | POL-LOD-001 규칙 10, sample-storage.md 7 | POL-LOD-001 · sample-storage.md는 고치지 않고 둠 | 답 "dsjkjasklj" - 알아볼 수 없어 반영하지 않음 → 16으로 다시 물음 (2026-12-02) |
| 16 | 2026-12-02 | 5단계 · 절차 2 순서 9 (15 다시 물음) | 15와 같은 질문(단디메카 유리문을 닫을 때 Door 잠금). 고를 것: **도킹만 자동** / 단디메카는 예외 - 바뀌는 글은 15와 같음 | POL-LOD-001 규칙 10, sample-storage.md 7 | POL-LOD-001 · sample-storage.md는 고치지 않고 둠 | 도킹만 자동 (2026-12-02) → POL-LOD-001 규칙 10 · 변경 이력, sample-storage.md 7 고침 |

## 이 작업의 논의 대상
<!-- 2 · 3 · 4단계가 논의 대상을 만들거나 결정 줄을 더할 때마다 한 줄. 5단계는 `결정`인 줄을 반영함 -->

| 논의 대상 | 상태 (논의 중 / 결정) | 내용 한 줄 | 5단계 반영 |
| --- | --- | --- | --- |
| DS-0017 | 결정 | Door는 [Lock]으로 잠그고 자동 잠금 없음 (POL-EQP-008 규칙 3 · POL-EQP-004 규칙 7 바꿈 안) | 정책서 반영 (POL-EQP-008 규칙 3 · POL-EQP-004 규칙 7 · equipment-states.md 5절), 반영 대기 LI-TSS-WBM-P-R10, 종료 (2026-11-30) |
| DS-0018 | 결정 | Door가 여러 개인 Module의 열림 표시 대상을 Module-Unit 표에 맞춤 (POL-EQP-001 규칙 5 · POL-EQP-008 규칙 10 바꿈 안) | 정책서 반영 (POL-EQP-001 규칙 5 · POL-EQP-008 규칙 10), 반영 대기 없음, 종료 (2026-11-30) |

## 이 작업이 남긴 것

- 다른 화면의 반영 대기 항목: LI-TSS-WBM-P-R10 (Confirm Empty의 Door Control 프레임, DS-0017)
- 고친 카탈로그 줄: Alert_004 사용 화면 TI-INS-01-T 더함 · Alert_048 사용 화면 LI-INS-02-T 더함 · Confirm_008 사용 화면 LI-INS-01-P 더함 (`alert/alert-catalog.csv`, Figma 반영 (2026-11-30)) / Toast_003 사용 화면 TI-INS-02-01-P 더함 (`alert/toast-catalog.csv`, Toast는 Alert / Confirm 페이지 대상 아님). 3단계에서 화면 MD에 쓴 코드의 사용 화면을 더하지 않아 5단계에서 맞춤
