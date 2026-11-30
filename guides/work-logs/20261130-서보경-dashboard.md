---
status: 진행 중            # 진행 중 | 끝남 | 멈춤
requester: 서보경
menu: Dashboard (DAS)
cids: [TI-DAS, LI-DAS]
policies: []
cid_system:
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4195-41590 (UX AI TEST 「Dashboard_tobe(작업중)」 페이지)
test: false
basis_start: 2026-11-30 19:49 · history 8843e154d
basis:
basis_versions:
  rules:
  policy:
  glossary:
  screens:
  common_ux:
started: 2026-11-30
---
# 작업 기록: Dashboard 화면을 Dashboard_asis 기준으로 Dashboard_tobe 페이지에 다시 그림

## 단계

| 단계 | 끝낸 날 | 마침 점검 | 남긴 것 |
| --- | --- | --- | --- |
| 1. 시작 · 요건 정의 | 2026-11-30 | 요청자 확인 (2026-11-30) | 겹치는 다른 작업: 없음 |
| 2. 근거 · 분석 | | | |
| 3. 화면 설계 | | | |
| 4. 수정 · 확인 | | | |
| 5. 완료 | | | |

이어서 작업할 곳: 2단계 · 처음부터

## 요청

- 요청 글: "Dashboard 옮겨줘 / 이전 작업페이지: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3538-16293" (링크 = 같은 파일 「Dashboard_asis(작업중)」 페이지)
- 출처: Workbench 요청 JKSB-R004 (서보경, 2026-11-30 19:42). 요청 페이지 「Dashboard_tobe(작업중)」
- 공유 파일 없음

## 요건 목록

### 요건 1. Dashboard 화면을 「Dashboard_asis(작업중)」 기준으로 「Dashboard_tobe(작업중)」 페이지에 다시 그림
- 요청 상태: 최초
- 경로 분기 기준 (근거) · 읽는 강도: 8 옮겨 다시 그림 (케이스 3) (요청 글 "옮겨줘", 바꾸는 요건 없음) · 케이스 3 (다시 그리기)
- 지나가는 단계: 1 → 2 → 3 → 4 → 5
- UI 작업: 대상 아님 (케이스 3 기본값, 4단계 UX 확정 때 다시 정함)

| 대상 화면 | 케이스 | 작업 대상 | 근거 |
| --- | --- | --- | --- |
| Dashboard (TI-DAS) | 3 | O | 요청 글 "Dashboard" (asis 페이지의 T-IOS 기획 프레임) |
| Dashboard (LI-DAS) | 3 | O | 짝 화면 · 함께 고침 (요청 글이 메뉴 전체, 두 화면에 같은 Today's Orders · Test Status · Instrument Status · Inventory Status · Waste Bin/Bottle Status 영역, L-IOS에 구동 컨트롤러 4-1 · [Door control] 5-2 더 있음) |

- 케이스: `screens/tobe/`에 두 화면의 To-Be 화면 MD가 없어 케이스 3. 작업방 「Dashboard_tobe(작업중)」 페이지는 비어 있음(2026-11-30 Figma에서 확인)
- 같은 asis 페이지의 `SB_Dashboard Info` 프레임(T 3543:8244 · L 3543:8378)과 `구동 프로세스` 섹션(3543:7603)은 기획 프레임이 아니라 디스크립션이 참고하라고 가리키는 참조 프레임이라 대상 화면에 넣지 않음. 내용은 asis 화면 MD 케이스 · 참조 섹션 절로 읽음

### 찾았지만 대상 아님

| 찾은 화면 (CID) | 찾은 법 (말 · 번호 · CID) | 대상이 아닌 이유 |
| --- | --- | --- |
| Door Control Popup (LI-INS-01-P) | CID `LI-DAS` (호출되는 곳) | LI-DAS 5-2가 여는 팝업. 옮겨 다시 그리는 요건이라 여는 동작은 그대로이고 팝업은 바뀌지 않음 |
| Run 단계 화면 (LI-RUN-P · LI-RUN-01 ~ 04) | 말 `Dashboard` (호출 관계) | 경로 · 진입 방법 · Alert 뒤 이동 곳으로 Dashboard를 적음. 옮겨 다시 그리는 요건이라 Run 화면은 바뀌지 않음 (Dashboard > [Run]은 아래 "뒤 단계용 확인 항목(claude)" 7) |

- 옮겨 다시 그리는 요건이라 같은 글자 · Common UX 번호로 찾을 바뀌는 요소가 없음

### 영향 화면

- 1단계: 글자 · Common UX 번호 · 호출 관계로 찾은 다른 메뉴 화면 없음

작업이 지나가는 단계: 1 → 2 → 3 → 4 → 5

## 읽은 화면

| 화면 (CID) | 읽은 것 (화면 MD / 기획 프레임 / 케이스 프레임 / 호출 화면) | Figma 링크 |
| --- | --- | --- |
| Dashboard (TI-DAS) | 화면 MD (asis, 2026-11-25 추출 · 2026-11-26 케이스 절 보탬. 케이스 절: `SB_Dashboard Info` 안 Inventory Status · Waste Bin/Bottle Status 노출 케이스 하나) | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-7110 |
| Dashboard (LI-DAS) | 화면 MD (asis, 같은 날 추출. 케이스 절: 같은 노출 케이스 하나, 참조 섹션 절: CURECA 구동 컨트롤러 표 · 구동 프로세스 흐름도) | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-7731 |

- 1단계 읽기는 asis 화면 MD로만 함(케이스 3 (이행 기간) 1)
- 호출하는 화면: Test Status (TI-TMG-02, asis만 있음), Overview Tab (TI-INS-01-T · LI-INS-01-T), Inventory Summary (TI-IVT-01-T · LI-IVT-01-T), Door Control Popup (LI-INS-01-P)는 To-Be 화면 MD가 있음 — 여는 곳 · 이동하는 곳만 확인함. 구동 프로세스의 Confirm_013 · 014, Alert_021 · 022 · 023은 2단계에서 카탈로그로 읽음
- Module · Unit 이름: Module 8개(Sample Storage ~ Universal PCR)는 `glossary/modules.csv`와 같음. Unit은 MB Storage · Trolley · Buffer Cartridge Storage · Inbound Trolley · Waste Bin · Liquid Waste Bottle이 `module-units.csv`에 있음. High-throughput Extraction의 `Waste Bin`은 구성이 다름(아래 "뒤 단계용 확인 항목(claude)" 5)
- To-Be 화면 MD 빈 틀: `screens/tobe/dashboard/TI-DAS.md` · `LI-DAS.md`를 `templates/screen.md` 빈 틀로 만듦 (2026-11-30)

## 뒤 단계용 확인 항목(claude)

| # | 무엇 (절차 4번 순서 3 "뒤 단계로 넘김"의 1 ~ 5) | 관련된 곳 (CID · 디스크립션 번호) | 넘기는 곳 (2단계 / 3단계) | 이어진 번호 (Q · C · 논의 대상 ID / 근거로 풀림) |
| --- | --- | --- | --- | --- |
| 1 | 1. 기능 정의가 안 된 요소: Instrument Status 영역의 [View All]에 디스크립션이 없음 (5-1은 [+More]만). 요청자 답(요청자 확인 7): Dashboard에서는 제공하지 않는 기능이고 Instrument에만 있음 → TI-DAS · LI-DAS에서 [View All]을 제거된 요소로 그림 | TI-DAS · LI-DAS #5 | 3단계 (변경 확인) | 요청자 답 (요청자 확인 7) |
| 2 | 1. 기능 정의가 안 된 요소: Instrument Status 행(Status · Door Status · Event) 값의 뜻이 없고 "Instrument 메뉴와 동일한 구조로 해당 페이지 참고 · 표기되는 정보는 살짝 상이"라고만 적음 | TI-DAS · LI-DAS #5 | 3단계 질문 대기 | |
| 3 | 1. 기능 정의가 안 된 요소: 4 "CURECA 전체 구동 상태"가 가리키는 [전체 Cureca 구동 상태 값]이 asis 페이지 어디에도 없음 (원본에 없음, 추출 빠짐 아님). 장비 통합 상태 정책(POL-EQP-001 · 002)으로 풀릴 수 있음 | TI-DAS · LI-DAS #4 | 2단계 | |
| 4 | 1. 기능 정의가 안 된 요소: Today's Orders 값이 0일 때 · 리셋 직후 보이는 것이 없음 | TI-DAS · LI-DAS #1 | 3단계 질문 대기 | |
| 5 | 5. 대상 화면에서 찾은 고칠 점: 화면 예시 Waste Bin/Bottle 줄 `Waste Bin | Full | High-throughput Extraction(1)` — `module-units.csv`의 High-throughput Extraction에는 `Waste Bin`이 없고 `DWP Waste Bin` · `DWP Film Waste Bin`만 있음 (케이스 절 예시도 같음) | TI-DAS · LI-DAS #7, 케이스 | 3단계 (용어 점검) | |
| 6 | 5. 대상 화면에서 찾은 고칠 점: 화면 예시 시약 줄 `5X GI-B(I) MOM … | High-throughput Extraction(1) / MB Storage` — `pcr-reagents.csv` 저장 위치는 `Plate Sealing > Cold Storage` | TI-DAS · LI-DAS #6 | 2단계 (기준데이터 대조) | |
| 7 | 4. 요청과 기존 화면이 맞지 않는 곳: 진행 중인 Run 작업(`20261130-정다예-run.md`)의 LI-RUN-01 #0 · LI-RUN-P 경로에 "Dashboard > [Run]" 진입이 있으나 기존 LI-DAS에는 [Run] 버튼이 없음. POL-EQP-003의 [Run] 위치(Dashboard · Run · Quick Start)와 함께 대조 | LI-DAS #3 · #4-1 | 2단계 | |
| 8 | 5. 대상 화면에서 찾은 고칠 점: 디스크립션 머리 `Inventory status 영역`(T #6) / `Inventory Status 영역`(L #6) 대소문자가 다름, `Insufficient  및` 띄어쓰기 두 칸 | TI-DAS #6, LI-DAS #6 | 3단계 | |

## 대상 화면의 반영 대기 항목

| 묶음 (근거) | 화면 (CID) | 항목 ID | 변경 전 | 변경 후 | 반영 / 이번엔 안 함 / 제외 (바꾸지 않음) |
| --- | --- | --- | --- | --- | --- |
| 1 용어 · 표기 (`glossary/terms.csv`, `status-values.csv`, 이름 (번호) 띄어쓰기) | Dashboard (TI-DAS) | TI-DAS-R01 | Inventory Status 탭 "Empty \| Low" | Insufficient / Low (디스크립션 6과 LI-DAS는 Insufficient) | 반영 (2026-11-30, 요청자 확인 1) |
| 1 | Dashboard (TI-DAS) | TI-DAS-R03 | 4 "CURECA 전체 구동 상태", "전체 Cureca 구동 상태 값" | 장비 통합 상태 (POL-EQP-001·002 참조) | 반영 (2026-11-30, 요청자 확인 1) |
| 1 | Dashboard (TI-DAS) | TI-DAS-R04 | "Cureca", "Lis" | CURECA, LIS | 반영 (2026-11-30, 요청자 확인 1) |
| 1 | Dashboard (TI-DAS) | TI-DAS-R07 | Module 이름과 번호 붙여 씀: High-throughput Extraction(1), PCR Setup(1) | High-throughput Extraction (1) | 반영 (2026-11-30, 요청자 확인 1) |
| 1 | Dashboard (LI-DAS) | LI-DAS-R03 | 4 "CURECA 전체 구동 상태", "Cureca", "Lis" | 장비 통합 상태, CURECA, LIS | 반영 (2026-11-30, 요청자 확인 1) |
| 1 | Dashboard (LI-DAS) | LI-DAS-R06 | Module 이름과 번호 붙여 씀, "Door control" 소문자 | High-throughput Extraction (1), 버튼 대소문자는 PD-0001 결정 후 | 반영 (2026-11-30, 요청자 확인 1 · 4) |
| 2 Event 툴팁 예시 글 (`old-rules/language-set.md`) — 항목으로 꺼내 물음 | Dashboard (TI-DAS) | TI-DAS-R08 | Event 툴팁 예시 "ER-0112, 유닛의 상태를 확인해주세요." (한국어) | 영어 화면 문구로 | 반영 (2026-11-30, 요청자 확인 2) |
| 3 Reagent 수량 표기 (`glossary/glossary.md` 표기 규칙, Common UX COMM-4-b) — 항목으로 꺼내 물음 | Dashboard (TI-DAS) | TI-DAS-R02 | "270 rxns (3 sockets)" (LI-DAS는 "3 sets") | Reagent 수량 표기 규칙으로 하나로 통일 | 반영 (2026-11-30, 요청자 확인 3) |
| 3 | Dashboard (LI-DAS) | LI-DAS-R05 | "270 rxns (3 sets)" (TI-DAS는 "3 sockets") | Reagent 수량 표기 규칙으로 하나로 통일 | 반영 (2026-11-30, 요청자 확인 3) |
| 4 Door 버튼 이름 (POL-EQP-008) — 항목으로 꺼내 물음 | Dashboard (LI-DAS) | LI-DAS-R02 | 5-2 [Unlock] "공통 UX 참고 : COMM-3-a" | 잠금 해제 조건은 POL-EQP-008 참조. 화면 라벨 "Door control"과 디스크립션 "[Unlock] 버튼" 하나로 통일 | 반영 (2026-11-30, 요청자 확인 4) |
| 5 정책 참조로 풀어 씀 (헌법 3조, POL-EQP-003) | Dashboard (LI-DAS) | LI-DAS-R01 | 4-1 "Dashboard Info 내 [CURECA 구동 컨트롤러] 참고", "공통 UX 참고 : COMM-3-a" | 버튼 활성 조건과 동작은 POL-EQP-003 참조 | 반영 (2026-11-30, 요청자 확인 5) |
| 5 | Dashboard (LI-DAS) | LI-DAS-R07 | Dashboard Info의 "Patial Running", 화면 정보 칸 비어 있음 | Partial Running. 정책으로 옮긴 뒤 프레임은 정책 ID 참조로 바꿈 | 반영 (2026-11-30, 요청자 확인 5) |
| 5 | Dashboard (TI-DAS) | TI-DAS-R06 | "Dashboard Info 페이지"를 참고하라고만 적음 | 정의는 정책 ID로 참조 (Today’s Orders 집계 기준은 SMP·TST 정책, 노출 조건은 INV 정책을 쓸 때 옮김) | 반영 (2026-11-30, 요청자 확인 5) |

- 대상 화면에 `대기 (확인 필요)` 항목 없음
- 케이스 규칙과 부딪혀 후보에서 뺌: TI-DAS-R05 · LI-DAS-R04 (번호 2가 없음 → 번호 정리. 케이스 3은 빈 번호를 그대로 둠) — `제외 (2026-11-30, 케이스 3 규칙과 부딪힘: 빈 번호를 그대로 둠)`으로 `pending/closed.md`로 옮김

## 근거
<!-- 2단계. 틀은 flow/2-evidence.md "작업 기록에 쓰는 것"의 "근거 틀" -->

## 설계
<!-- 3단계. 틀은 flow/3-design.md "남는 것". 질문 대기 · 변경 확인은 이 절이 아니라 아래 표에 적음 -->

## 질문 대기

| 번호 (Q) | 질문 | 관련된 곳 (CID · 디스크립션 번호) | 논의 대상 | T · L 같음 | 풀린 날 · 어떻게 |
| --- | --- | --- | --- | --- | --- |

## 변경 확인

| 번호 (C) | 기존 화면 | 바꿔 그린 것 | 화면 표기 글자 (기존 → 새) | 관련된 곳 (CID · 디스크립션 번호) | 근거 | T · L 같음 | 업데이트 메모 (O / -) | 확인한 날 · 답 (맞음 / 되돌림) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |

## 검토 질의
<!-- 4단계 절차 2번. 틀은 flow/4-revise-verify.md "검토 질의 틀" -->

## 언어셋
<!-- 4단계 절차 4번. 틀은 flow/4-revise-verify.md "언어셋 틀" -->

## 요청자 확인

| # | 생긴 날 | 단계 · 절차 (질문 번호 또는 `예외`) | 물은 것 | 관련된 곳 (CID · 디스크립션 번호 · Language ID) | 답을 받을 때까지 둔 모습 (예외 질문만) | 답 (날짜) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 2026-11-30 | 1단계 · 절차 5 (질문 6) | 반영 대기 묶음 1 (용어 · 표기) 반영 여부 | TI-DAS-R01 · R03 · R04 · R07, LI-DAS-R03 · R06 | | 반영 (2026-11-30, 채팅: 추천대로) |
| 2 | 2026-11-30 | 1단계 · 절차 5 (질문 6) | TI-DAS-R08 Event 툴팁 예시 글: 안 1 `[High-throughput Extraction (3)] / E0001, Plate Gripper Failure.` (LI-DAS와 같게) / 바꾸지 않음 / 이번엔 안 함 | TI-DAS #5-2 | | 안 1 (2026-11-30, 채팅: 추천대로) |
| 3 | 2026-11-30 | 1단계 · 절차 5 (질문 6) | Reagent 수량 표기: 안 1 `270 rxns (3 sets)` (T · L 같게, `pcr-reagents.csv` 수량 단위 `rxns/set`, TI-IVT-01-T 형식 `{n} rxns ({m} sets)`) / 안 2 `270 rxns (3 sockets)` / 이번엔 안 함 | TI-DAS-R02 · LI-DAS-R05 | | sets (2026-11-30, 채팅: 추천대로) |
| 4 | 2026-11-30 | 1단계 · 절차 5 (질문 6) | LI-DAS 5-2 버튼 이름: 안 1 `Door Control` (LI-INS-01-T #6과 같게) / 안 2 `Unlock` / 이번엔 안 함. 잠금 해제 조건은 POL-EQP-008 참고로 씀 | LI-DAS-R02 · R06 (대소문자) | | Door Control (2026-11-30, 채팅: 추천대로) |
| 5 | 2026-11-30 | 1단계 · 절차 5 (질문 6) | 반영 대기 묶음 5 (Dashboard Info 참고 → 정책 ID 참고로 풀어 씀) 반영 여부 | LI-DAS-R01 · R07, TI-DAS-R06 | | 반영 (2026-11-30, 채팅: 추천대로) |
| 6 | 2026-11-30 | 1단계 · 절차 5 (질문 7) | 위 요건 목록과 흐름대로 진행 · 2단계로 넘어갈지 | 요건 1 | | 이대로 진행 · 2단계로 넘어감 (2026-11-30, 채팅: 추천대로) |
| 7 | 2026-11-30 | 1단계 · 절차 5 (요청자가 먼저 답함) | Instrument Status 영역의 [View All] 동작 (디스크립션 없음) | TI-DAS · LI-DAS #5 | | Dashboard에서는 제공하지 않는 기능, Instrument에만 있음 (2026-11-30, 서보경 채팅) |

## 이 작업의 논의 대상

| 논의 대상 | 상태 (논의 중 / 결정) | 내용 한 줄 | 5단계 반영 |
| --- | --- | --- | --- |

## 이 작업이 남긴 것

- 다른 화면의 반영 대기 항목:
- 고친 카탈로그 줄:
