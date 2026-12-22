---
status: 끝남            # 진행 중 | 끝남 | 멈춤
requester: 최고관리자
menu: Inventory (IVT)
cids: [TI-IVT-01-T, TI-IVT-02-T, TI-IVT-03-T, TI-IVT-03-T-P, TI-IVT-04-T, TI-IVT-04-T-P, TI-IVT-05-T, TI-IVT-06-T]
policies: []
cid_system:
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST (작업방 `Inventory_tobe(작업중)` 페이지)
test: false
basis_start: 2026-12-02 16:17 · history 244bea21f
basis: 2026-12-02 16:40 · history 7831eb82d
basis_versions:
  rules: CURECA 작업규칙 @2026-12-02 13:23
  policy: CURECA 정책서 @2026-12-02 10:53
  glossary: 기준데이터 @2026-11-30 19:08
  screens: 화면 정의서 @2026-12-02 16:37
  common_ux: Common UX (common-ux/comm-index.md) @2026-12-02 09:09
started: 2026-12-02
---
# 작업 기록: Inventory T-IOS 화면의 반영 대기(언어셋 줄 확인 항목)를 확인해 반영

## 단계

| 단계 | 끝낸 날 | 마침 점검 | 남긴 것 |
| --- | --- | --- | --- |
| 1. 시작 · 요건 정의 | 2026-12-02 | 요청자 확인 (2026-12-02) | 겹치는 다른 작업: 있음 (20261130-최고관리자-inventory, 메뉴만 겹침 · 대상 화면은 LI-IVT라 겹치지 않음) |
| 2. 근거 · 분석 | 2026-12-02 | 물을 것 없음 | 질문 대기 Q1 (4단계에서 물음) |
| 3. 화면 설계 | 2026-12-02 | 기계 검사 통과 (2026-12-02) | TI-IVT-06-T 고침(나머지 7화면 고칠 것 없음), 질문 대기 Q1 · 변경 확인 C1(맞음, 기계 검사) |
| 4. 수정 · 확인 | 2026-12-02 | 통과 (2026-12-02) | UX 확정 (2026-12-02) · 내부 검토 반영 (요청자 답 「UX 확정 (내부 검토)」, R019 2026-12-02 16:38), UI 확정 해당 없음 (UI 작업 대상 아님 - 디스크립션만 바뀜, 화면 표기 글자 바뀌지 않음), Ver 2.1.18 |
| 5. 완료 | 2026-12-02 | 통과 (2026-12-02) | 반영 |

이어서 작업할 곳: 5단계 · 끝남 (2026-12-02)

## 요청
<!-- 1단계 절차 1번. 요청 글 한두 줄과 출처, 공유 파일 (아래 "항목마다 적는 법") -->

- 요청 글: "이거 체크해서 반영" + 첨부 그림(반영 대기 목록 `pending/open.md` 요약 - 언어셋 줄 확인 항목 20개, 메뉴별 표). 요청 페이지 `Inventory_tobe(작업중)`(페이지 요청, 프레임 지정 없음)
- 출처: Workbench 요청 R019 (BC4T-R019), 최고관리자, 2026-12-02 16:14
- 공유 파일: 첨부 그림 1개 (`workbench/req_images/R019_1.png`, 이 PC에만). 그림의 Event History · Instruments · Run · Setting 줄은 다른 메뉴(다른 페이지)라 이 작업에 넣지 않음(작업의 단위: 메뉴 하나, 요청 페이지가 Inventory)

## 요건 목록
<!-- 1단계 절차 2번(요건 · 대상 화면) · 절차 4번 순서 6(요건마다 경로). 틀은 flow/1-requirements.md "요건 목록 틀" -->

### 요건 1. Inventory T-IOS 화면의 언어셋 줄 확인 항목(점검 발견 R004 평가)을 UI 확정 글자와 맞춤
- 요청 상태: 최초
- 경로 분기 기준 (근거) · 읽는 강도: 1 글자 · 표기만 (화면 표기 글자를 UI 확정 글자와 맞춤, 정책과 상관없음) · 가볍게
- 지나가는 단계: 1 → 2 → 3 → 4 → 5
- UI 작업: 대상 아님 (UI 확정 글자에 UX 화면을 맞추는 것이라 UI는 바뀌지 않음) - 확정 (2026-12-02, 요청자 답: 디스크립션만 바뀜 - TI-IVT-06-T #3 동작 · Alert 표, 화면 표기 글자 · 배치 변화 없음)

| 대상 화면 | 케이스 | 작업 대상 | 근거 |
| --- | --- | --- | --- |
| Inventory Summary (TI-IVT-01-T) | 1 | O | 반영 대기 TI-IVT-01-T-R13 |
| Inventory Overview (TI-IVT-02-T) | 1 | O | 반영 대기 TI-IVT-02-T-R09 |
| Inventory Consumables (TI-IVT-03-T) | 1 | O | 반영 대기 TI-IVT-03-T-R13 |
| Consumables Item details popup (TI-IVT-03-T-P) | 1 | O | 반영 대기 TI-IVT-03-T-P-R07 |
| Inventory Reagent (TI-IVT-04-T) | 1 | O | 반영 대기 TI-IVT-04-T-R15 |
| Reagent Item details Popup (TI-IVT-04-T-P) | 1 | O | 반영 대기 TI-IVT-04-T-P-R10 |
| Waste Bin/Bottle (TI-IVT-05-T) | 1 | O | 반영 대기 TI-IVT-05-T-R11 |
| Inventory Usage History (TI-IVT-06-T) | 1 | O | 반영 대기 TI-IVT-06-T-R12 |
| LI-IVT-01-T ~ LI-IVT-06-T (짝 화면 8개) | 1 | X | 짝 화면 · 고치지 않음 (언어셋 줄 확인 항목이 T-IOS 화면에만 있음, L-IOS 화면은 진행 중인 작업 20261130-최고관리자-inventory가 맡음) |

작업이 지나가는 단계: 1 → 2 → 3 → 4 → 5

### 찾았지만 대상 아님

다른 화면 없음 (같은 글자 · Language ID로 찾은 Inventory 밖 화면은 아래 "영향 화면")

### 영향 화면

| 화면 (CID) | 작성자 | 영향 (화면 변경 / 디스크립션 변경 / 확인 필요) | 무엇 때문 (요건 번호 · 정책) | 찾은 곳 (1단계 글자 · Common UX 번호 · 호출 관계 / 2단계 정책) | 처리 (반영 대기 항목 ID) |
| --- | --- | --- | --- | --- | --- |
| Instrument 화면 (TI-INS-02-T · LI-INS-02-T) | | 확인 필요 (UI 글자가 다르면 화면 변경) | 요건 1 (LID-IVT-147 · 148 Waste Bin (Upper)/(Lower)) | 1단계 글자 · Language ID | 만들지 않음 (2026-12-02): 요청자 답 Q1 ~ Q22로 LID-IVT-147 · 148이 UI와 같아 바뀌는 글자 없음. 그 화면의 언어셋 줄 확인 항목 TI-INS-02-T-R11 · LI-INS-02-T-R10은 그 화면 작업에서 확인 |
| Run 화면 (LI-RUN-02 · LI-RUN-03) | | 확인 필요 | 요건 1 (LID-IVT-137 · 144 ~ 146) | 1단계 글자 · Language ID | 만들지 않음 (2026-12-02): 요청자 답으로 UI와 같아 바뀌는 글자 없음 |
| Assay Pack Setting 화면 (TI-STN-08 · LI-STN-08 · TI-STN-08-P) | | 확인 필요 | 요건 1 (LID-IVT-151 {n} items) | 1단계 글자 · Language ID | 만들지 않음 (2026-12-02): 요청자 답으로 UI와 같아 바뀌는 글자 없음 |
| Inventory L-IOS 화면 (LI-IVT-01-T ~ LI-IVT-06-T) | 최고관리자 | 확인 필요 | 요건 1 (같은 Language ID) | 1단계 글자 · Language ID | 해당 없음 (2026-12-02): 같은 Language ID 글자가 UI와 같아 바뀌지 않음, L-IOS 화면은 진행 중인 작업 20261130-최고관리자-inventory가 맡음 |

## 읽은 화면
<!-- 1단계 절차 3번. 틀은 flow/1-requirements.md "읽은 화면 틀" -->

| 화면 (CID) | 읽은 것 (화면 MD / 기획 프레임 / 케이스 프레임 / 호출 화면) | Figma 링크 |
| --- | --- | --- |
| Inventory Summary (TI-IVT-01-T) | 화면 MD (tobe), 기획 프레임 화면 글자 | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3903-7487 |
| Inventory Overview (TI-IVT-02-T) | 화면 MD (tobe), 기획 프레임 화면 글자 | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3903-7488 |
| Inventory Consumables (TI-IVT-03-T) | 화면 MD (tobe), 기획 프레임 화면 글자 | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3903-7489 |
| Consumables Item details popup (TI-IVT-03-T-P) | 화면 MD (tobe), 기획 프레임 화면 글자 | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3903-7490 |
| Inventory Reagent (TI-IVT-04-T) | 화면 MD (tobe), 기획 프레임 화면 글자 | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3903-7491 |
| Reagent Item details Popup (TI-IVT-04-T-P) | 화면 MD (tobe), 기획 프레임 화면 글자 | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3903-7492 |
| Waste Bin/Bottle (TI-IVT-05-T) | 화면 MD (tobe), 기획 프레임 화면 글자 | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3903-7493 |
| Inventory Usage History (TI-IVT-06-T) | 화면 MD (tobe), 기획 프레임 화면 글자 | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3903-7494 |

## 뒤 단계용 확인 항목(claude)
<!-- 1단계 절차 4번 순서 3. 요청자에게 보여 주지 않음. 틀은 flow/1-requirements.md "뒤 단계용 확인 항목 틀" -->

| # | 무엇 (절차 4번 순서 3 "뒤 단계로 넘김"의 1 ~ 5) | 관련된 곳 (CID · 디스크립션 번호) | 넘기는 곳 (2단계 / 3단계) | 이어진 번호 (Q · C · 논의 대상 ID / 근거로 풀림) |
| --- | --- | --- | --- | --- |
| 1 | 5. 대상 화면에서 찾은 고칠 점: 화면 MD 호출하는 화면 줄 "3 [Export]는 OS 파일 탐색기로 파일 저장"이 반영 대기 TI-IVT-06-T-R11(브라우저 다운로드)와 다름. R11을 반영하면 함께 고침 | TI-IVT-06-T 머리 · #3 | 3단계 | 근거로 풀림 (반영 대기 R11 · POL-COM-006 규칙 3, 3단계에서 머리 줄 고침) |

## 대상 화면의 반영 대기 항목
<!-- 1단계 절차 3번 순서 4. 틀은 flow/1-requirements.md "대상 화면의 반영 대기 항목 틀" -->

| 묶음 (근거) | 화면 (CID) | 항목 ID | 변경 전 | 변경 후 | 반영 / 이번엔 안 함 / 제외 (바꾸지 않음) |
| --- | --- | --- | --- | --- | --- |
| 1 언어셋 줄 확인 (점검 발견 R004 평가) | Inventory Summary (TI-IVT-01-T) | TI-IVT-01-T-R13 | `{n} rxns ({m} racks)` (LID-IVT-125) · `{n} rxns ({m} set)` (LID-IVT-127) | UI와 같음 - 지금 글자 그대로 (요청자 답 2026-12-02) | 반영 완료 (2026-12-02, UI와 같음 - 요청자 답) |
| 1 언어셋 줄 확인 | Inventory Overview (TI-IVT-02-T) | TI-IVT-02-T-R09 | `Buffer Cartridge Cap` (LID-IVT-129) · `{n} ea` (LID-IVT-130) · `{n} ea ({m} socket)` (LID-IVT-136) · `{n} ea ({m} sets)` (LID-IVT-135) · `{n} rxns ({m} racks)` (LID-IVT-125) · `{n} rxns ({m} rack)` (LID-IVT-134) · `{n} rxns ({m} DWP)` (LID-IVT-131) · `{n} rxns ({m} tube)` (LID-IVT-133) | UI와 같음 - 지금 글자 그대로 (요청자 답 2026-12-02) | 반영 완료 (2026-12-02, UI와 같음 - 요청자 답) |
| 1 언어셋 줄 확인 | Inventory Consumables (TI-IVT-03-T) | TI-IVT-03-T-R13 | `Item Details` (LID-IVT-137) · `{n} ea` (LID-IVT-130) · `{n} ea ({m} socket)` (LID-IVT-136) · `{n} ea ({m} sockets)` (LID-IVT-138) · `{n} DWPs` (LID-IVT-139) · `{n} sets` (LID-IVT-141) | UI와 같음 - 지금 글자 그대로 (요청자 답 2026-12-02) | 반영 완료 (2026-12-02, UI와 같음 - 요청자 답) |
| 1 언어셋 줄 확인 | Consumables Item details popup (TI-IVT-03-T-P) | TI-IVT-03-T-P-R07 | `Item Details` (LID-IVT-137) | UI와 같음 - 지금 글자 그대로 (요청자 답 2026-12-02) | 반영 완료 (2026-12-02, UI와 같음 - 요청자 답) |
| 1 언어셋 줄 확인 | Inventory Reagent (TI-IVT-04-T) | TI-IVT-04-T-R15 | `Item Details` (LID-IVT-137) · `Buffer Cartridge Cap` (LID-IVT-129) · `#Nucleic Acid Extraction` (LID-IVT-145) · `#PCR` (LID-IVT-146) · `{n} ea ({m} sets)` (LID-IVT-135) · `{n} rxns ({m} racks)` (LID-IVT-125) · `{n} rxns ({m} rack)` (LID-IVT-134) · `{n} rxns ({m} set)` (LID-IVT-127) · `{n} rxns ({m} DWP)` (LID-IVT-131) · `{n} rxns ({m} tube)` (LID-IVT-133) · `{n} DWPs` (LID-IVT-139) · `{n} sets` (LID-IVT-141) | UI와 같음 - 지금 글자 그대로 (요청자 답 2026-12-02) | 반영 완료 (2026-12-02, UI와 같음 - 요청자 답) |
| 1 언어셋 줄 확인 | Reagent Item details Popup (TI-IVT-04-T-P) | TI-IVT-04-T-P-R10 | `Item Details` (LID-IVT-137) · `{n} rxns` (LID-IVT-142) · `{n}/{m}` (LID-IVT-143) | UI와 같음 - 지금 글자 그대로 (요청자 답 2026-12-02) | 반영 완료 (2026-12-02, UI와 같음 - 요청자 답) |
| 1 언어셋 줄 확인 | Waste Bin/Bottle (TI-IVT-05-T) | TI-IVT-05-T-R11 | `Waste Bin (Upper)` (LID-IVT-147) · `Waste Bin (Lower)` (LID-IVT-148) · `{n}%` (LID-IVT-149) | UI와 같음 - 지금 글자 그대로 (요청자 답 2026-12-02) | 반영 완료 (2026-12-02, UI와 같음 - 요청자 답) |
| 1 언어셋 줄 확인 | Inventory Usage History (TI-IVT-06-T) | TI-IVT-06-T-R12 | `{n} items` (LID-IVT-151) · `Module-Unit` (LID-IVT-150) | UI와 같음 - 지금 글자 그대로 (요청자 답 2026-12-02) | 반영 완료 (2026-12-02, UI와 같음 - 요청자 답) |
| 2 표기 기준 (Common UX 4장 공통 글자 규칙, 작업 기록 20261130-정다예-run) | Inventory Consumables (TI-IVT-03-T) | TI-IVT-03-T-R12 | 화면 글자 "Item details" (LID-IVT-137) | Item Details (화면 MD · Figma에 이미 Item Details) | 반영 완료 (2026-12-02) |
| 2 표기 기준 | Consumables Item details popup (TI-IVT-03-T-P) | TI-IVT-03-T-P-R06 | 화면 글자 "Item details" (LID-IVT-137) | Item Details (이미 Item Details) | 반영 완료 (2026-12-02) |
| 2 표기 기준 | Inventory Reagent (TI-IVT-04-T) | TI-IVT-04-T-R14 | 화면 글자 "Item details" (LID-IVT-137) | Item Details (이미 Item Details) | 반영 완료 (2026-12-02) |
| 2 표기 기준 | Reagent Item details Popup (TI-IVT-04-T-P) | TI-IVT-04-T-P-R09 | 화면 글자 "Item details" (LID-IVT-137) | Item Details (이미 Item Details) | 반영 완료 (2026-12-02) |
| 3 표기 기준 (UX가이드 4장 공통 글자 규칙 「적용하지 않는 글자」, 짝 LI-IVT-01-T-R09) | Inventory Summary (TI-IVT-01-T) | TI-IVT-01-T-R12 | 1-7 Tooltip 문구 "… required for the Run." | "… required for the run." (화면 MD 1-7에 이미 the run.) | 반영 완료 (2026-12-02) |
| 4 논의 결정 (DS-0019 (원인 TI-STN-02), POL-COM-006) | Inventory Usage History (TI-IVT-06-T) | TI-IVT-06-T-R11 | #3 [Export]: OS 파일 탐색기에서 저장 경로와 파일 이름을 정함 | 디스크립션에 넣음: [Export]를 누르면 웹 브라우저 다운로드로 바로 내려받음(저장 경로를 고르지 않음, 저장 위치는 브라우저 설정을 따름) | 반영 완료 (2026-12-02) |

## 근거
<!-- 2단계. 틀은 flow/2-evidence.md "작업 기록에 쓰는 것"의 "근거 틀" -->

요건 1은 1단계 답으로 언어셋 줄 확인 22개(LID-IVT-125 ~ 151)가 모두 `지금 글자가 맞음`(UI와 같음)이라 화면 글자가 바뀌지 않음. 이번 작업에서 화면을 고치는 것은 1단계에서 반영으로 고른 반영 대기 묶음 2 ~ 4뿐. 고칠 화면 `basis` 2026-11-27 15:53(c133247fe) 뒤 바뀐 정책 가운데 요건 1(글자 확인)과 묶음 2 ~ 4에 걸린 것은 POL-COM-006 규칙 3(DS-0019, 묶음 4가 이미 그 반영 대기 항목)뿐 - 요건 목록에 더할 것 없음.

**읽은 자료 목록**

| 요건 | 종류 | 자료 (ID · 파일) | 연결 근거 (왜 이 요건과 관련 있나) | 설계에 씀 (O / -) | 쓰는 화면 · 요소 | 설계에 쓸 규칙 (번호 · 문장, `-`면 쓰지 않는 이유) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 언어셋 | `language-set/db/inventory.md` LID-IVT-125 ~ 151 | 언어셋 줄 확인 항목의 Language ID | - | | (요청자 답 Q1 ~ Q22 모두 UI와 같음 - 글자를 바꾸지 않음. 5단계에서 반영 대기 묶음 1을 `반영 완료`, 근거 `UI와 같음`) |
| 1 (묶음 4) | 정책 | POL-COM-006 | 정책 `cids`에 TI-IVT-06-T, 반영 대기 TI-IVT-06-T-R11 근거 | O | Inventory Usage History (TI-IVT-06-T) #3 [Export] · 머리 "호출하는 화면" · Alert · Confirm · Toast 표 Alert_054 버튼 동작 | 규칙 3: "T-IOS는 [Export]를 누르면 웹 브라우저 다운로드로 바로 내려받음(저장 경로를 고르지 않음). 저장 위치는 브라우저 설정을 따름 (DS-0019)." 규칙 1: 내보내는 파일은 .csv |
| 1 (묶음 4) | 논의 대상 | DS-0019 (종료) | 반영 대기 TI-IVT-06-T-R11 근거, `cids`에 TI-IVT-06-T | O | TI-IVT-06-T #3 | 결정(2026-11-30, 서보경): 제안 나 - T-IOS의 모든 Export를 웹 브라우저 다운로드로. 다른 작업(20261130-서보경-system-setting)은 끝났고 정책서 반영됨 |
| 1 (묶음 4) | Alert 카탈로그 | `alert/alert-catalog.csv` Alert_053 · Alert_054 | TI-IVT-06-T #3 디스크립션의 Alert | O | TI-IVT-06-T #3 · Alert · Confirm · Toast 표 | Alert_054 "No data to export." (0건). Alert_053 "Export failed. / The file could not be saved. Check the save location and try again." - 브라우저 다운로드에서 쓸지는 질문 대기 Q1 |
| 1 (묶음 4) | 화면 MD (다른 메뉴) | `screens/tobe/setting/TI-STN-02.md` #2-2 | DS-0019 원인 화면, 같은 규칙을 먼저 반영 | - | | (다른 화면이라 근거로 쓰지 않고 Q1 질문에 비교로만 적음: "다운로드 실패 시 별도 Alert는 없으며, 실패 여부는 웹 브라우저의 다운로드 목록에서 확인") |
| 1 (묶음 2) | UX가이드 | Common UX 4장 공통 글자 규칙 (반영 대기 TI-IVT-03-T-R12 등 근거) | 묶음 2 Item Details | O | TI-IVT-03-T · 03-T-P · 04-T · 04-T-P `Item Details` | 화면 MD · Figma 화면 글자가 이미 `Item Details` (1단계 읽은 화면) - 3단계에서 Figma만 확인, 5단계에서 `반영 완료` |
| 1 (묶음 3) | UX가이드 | Common UX 4장 공통 글자 규칙 「적용하지 않는 글자」 (반영 대기 TI-IVT-01-T-R12 근거) | 묶음 3 the run. | O | Inventory Summary (TI-IVT-01-T) #1-7 Tooltip | 문장 안 일반 명사 run은 소문자: "Shows the quantity of consumables required for the run." 화면 MD 1-7에 이미 the run. - 3단계에서 Figma 화면 글자 확인 |

**관련 자료 없는 영역 · 요소**

없음

**대조**

| 요건 · 화면 · 요소 | 결과 | 근거 | 다음 |
| --- | --- | --- | --- |
| 요건 1 · TI-IVT-06-T #3 [Export] 동작 (반영 대기 R11) | 기존 화면이 정책과 다름 | POL-COM-006 규칙 3 (DS-0019) | 반영 대기 R11 "변경 후" 값 그대로라 변경 확인 줄 없이 3단계에서 고침(`work-rules.md` "늘 지키는 것": 반영 대기에 적힌 값 그대로는 라벨 · 목록 없이 작업 기록에만) |
| 요건 1 · TI-IVT-06-T #3 Alert_053 (파일 저장 실패) | 정책에 없음 (브라우저 다운로드에서 저장 실패 Alert을 쓸지 정책 · 카탈로그에 없음) | POL-COM-006 규칙 3, Alert_053 문구 "Check the save location" | 질문 대기 Q1 (먼저 그림: 기존 - Alert_053 그대로) |
| 요건 1 · 묶음 1 언어셋 22개 | 정책에 있음 (UI 확정 글자와 같음) | 요청자 답 Q1 ~ Q22 | 고치지 않음 |
| 요건 1 · 묶음 2 · 3 | 정책에 있음 (이미 화면 MD에 반영) | Common UX 4장 공통 글자 규칙 | 3단계에서 Figma 글자만 확인 |

**정책 수정 범위**

없음

**용어 목록**

| 원래 표현 | 표준어 | 어디서 | 새 용어면 처리 | 찾은 때 (2단계 / 3단계) |
| --- | --- | --- | --- | --- |
| 없음 | | 바뀌는 화면 글자 없음 (TI-IVT-06-T #3 디스크립션 설명 글만 바뀜, `terms.csv`에 걸리는 말 없음) | | 2단계 |

## 설계
<!-- 3단계. 틀은 flow/3-design.md "남는 것". 질문 대기 · 변경 확인은 이 절이 아니라 아래 표에 적음 -->

### 화면별 작업
| T · L 한 쌍 | 따른 케이스 | 요건 번호 | 섹션 | 기획 프레임 | 상태 · 케이스 프레임 |
| --- | --- | --- | --- | --- | --- |
| Inventory Usage History (TI-IVT-06-T) / L 고치지 않음 (짝 X) | 1 | 1 (반영 대기 묶음 1 · 4) | [TI-IVT-06-T](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3903-7494) | [TI-IVT-06-T](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3934-2) (복제본 [4776:6967](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4776-6967)) | 고침 (#3 디스크립션 · 화면 정보 Date · 작성자, 직전 버전 빨간 표시 되돌림, Q1 라벨 · 사용자 확인 목록 [4776:7582](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4776-7582)) · 케이스 없음 |
| Inventory Summary (TI-IVT-01-T) | 1 | 1 (묶음 1 · 3) | [TI-IVT-01-T](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3903-7487) | 같음 | 고칠 것 없음 - 언어셋 글자 UI와 같음, 1-7 Tooltip `the run.`은 화면 MD · Figma 패널에 이미 있음 |
| Inventory Overview (TI-IVT-02-T) | 1 | 1 (묶음 1) | [TI-IVT-02-T](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3903-7488) | 같음 | 고칠 것 없음 - 언어셋 글자 UI와 같음 |
| Inventory Consumables (TI-IVT-03-T) | 1 | 1 (묶음 1 · 2) | [TI-IVT-03-T](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3903-7489) | 같음 | 고칠 것 없음 - 언어셋 글자 UI와 같음, 버튼 글자 이미 `Item Details` |
| Consumables Item details popup (TI-IVT-03-T-P) | 1 | 1 (묶음 1 · 2) | [TI-IVT-03-T-P](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3903-7490) | 같음 | 고칠 것 없음 - Popup 제목 이미 `Item Details` |
| Inventory Reagent (TI-IVT-04-T) | 1 | 1 (묶음 1 · 2) | [TI-IVT-04-T](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3903-7491) | 같음 | 고칠 것 없음 - 언어셋 글자 UI와 같음, 버튼 글자 이미 `Item Details` |
| Reagent Item details Popup (TI-IVT-04-T-P) | 1 | 1 (묶음 1 · 2) | [TI-IVT-04-T-P](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3903-7492) | 같음 | 고칠 것 없음 - Popup 제목 이미 `Item Details` |
| Waste Bin/Bottle (TI-IVT-05-T) | 1 | 1 (묶음 1) | [TI-IVT-05-T](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3903-7493) | 같음 | 고칠 것 없음 - 언어셋 글자 UI와 같음 |

### 컴포넌트 없이 그린 요소
| 요소 이름 (종류) | 하는 일 | 쓴 곳 (CID · 디스크립션 번호) | 어디서 (후보 ID / 신규로 만듦 / 기존 화면에서 따옴) | 원본 요약 (기존 화면에서 따옴만: 크기 · 모서리 · 줄 × 칸 · 도형 · 글자 · 인스턴스) | Figma 링크 |
| --- | --- | --- | --- | --- | --- |
| 없음 | | | | | |

### 근거로 풀린 것
| 질문 | 푼 근거 |
| --- | --- |
| 뒤 단계용 확인 항목 1: TI-IVT-06-T 머리 "호출하는 화면" 줄의 OS 파일 탐색기 | 반영 대기 R11 · POL-COM-006 규칙 3 - 머리 줄을 "웹 브라우저 다운로드로 파일을 바로 내려받음"으로 고침 |

### 찾은 것
- TI-IVT-06-T "Alert · Confirm · Toast" 표 Alert_054 버튼 동작 "OS 파일 탐색기 호출 안 함"은 카탈로그(`alert/alert-catalog.csv`) 문구를 옮긴 것이라 그대로 둠. 카탈로그 줄은 L-IOS(LI-IVT-06-T)도 같이 써 이번에 고치지 않고, Q1 답과 함께 정리할 것으로 남김(Q1 질문에 적음) → 4단계(2026-12-02, Q1 답 뒤): 화면 MD "Alert · Confirm · Toast" 표 Alert_054 버튼 동작만 "파일 내려받지 않음"(빨간색)으로 고침(C1과 같은 근거 R11 · POL-COM-006 규칙 3, 패널에는 이 표가 없어 Figma는 바뀌지 않음). 카탈로그 줄은 L-IOS가 같이 써 그대로 둠
- 4단계 절차 1 순서 4 기계 검사(2026-12-02): 고친 화면 TI-IVT-06-T(Q1 라벨 · 사용자 확인 목록 지움, 화면 MD Alert 표 한 칸)와 짝 화면(고치지 않음) - 통과. 6(질문 대기 · 변경 확인 라벨 · 목록 남지 않음), 2(Alert 코드 표에 모두 있음), 11 · 20 · 22(패널 · 번호 표시 건드리지 않음)
- 4단계 절차 1 순서 5: 기획 진행 표시 T-IOS 줄(`3903:7485`)을 `검토 중` · 2026.12.02로 바꿈. L-IOS 줄은 이 작업이 그리지 않아 그대로(`검토 완료`)
- 반영 대기 묶음 2 · 3(Item Details 4개, the run.)은 이미 화면 MD · Figma에 반영돼 있어 고치지 않음. 5단계에서 `반영 완료`로 닫음
- 케이스 1 1-2 · 1-4대로 TI-IVT-06-T 화면 MD 빨간 태그 28개와 패널 빨간 글 17곳을 검정으로 되돌리고 코드(Alert_053 · Alert_054 등)는 파란색으로 둠. GNB 컴포넌트 안 빨간 글(Error 3)은 화면 요소라 건드리지 않음

## 질문 대기

| 번호 (Q) | 질문 | 관련된 곳 (CID · 디스크립션 번호) | 논의 대상 | T · L 같음 | 풀린 날 · 어떻게 |
| --- | --- | --- | --- | --- | --- |
| Q1 | T-IOS [Export]가 웹 브라우저 다운로드로 바뀌어(POL-COM-006 규칙 3), 파일 저장 실패 Alert_053 "Export failed. / The file could not be saved. Check the save location and try again."을 그대로 둘지. 기존: 저장 실패 시 Alert_053. 비교: System Setting Log [Export](TI-STN-02 #2-2)는 "다운로드 실패 시 별도 Alert 없음, 웹 브라우저 다운로드 목록에서 확인". 먼저 그림: 기존 (Alert_053 그대로) | TI-IVT-06-T #3, Alert · Confirm · Toast 표 Alert_053 | | 다름 (L-IOS는 경로 · USB 저장 Popup이라 Alert_053 그대로) | 2026-12-02 · Alert_053 유지 (요청자 답, 그린 대로라 화면 바뀌지 않음. 사용자 확인 라벨 · 목록 지움) |

## 변경 확인

| 번호 (C) | 기존 화면 | 바꿔 그린 것 | 화면 표기 글자 (기존 → 새) | 관련된 곳 (CID · 디스크립션 번호) | 근거 | T · L 같음 | 업데이트 메모 (O / -) | 확인한 날 · 답 (맞음 / 되돌림) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| C1 | [Export] 클릭 시 OS 파일 탐색기에서 저장 경로 · 파일명을 정해 저장 | 클릭 시 웹 브라우저 다운로드로 파일을 바로 내려받음 (저장 경로를 고르지 않음, 저장 위치는 웹 브라우저 설정을 따름) | 없음 | TI-IVT-06-T #3 · 머리 "호출하는 화면" | 반영 대기 TI-IVT-06-T-R11 (DS-0019, POL-COM-006 규칙 3) | 다름 (L-IOS는 경로 · USB 저장 Popup) | O | 맞음 (기계 검사, 2026-12-02) |

## 검토 질의

## 언어셋

해당 없음 (화면 표기 글자가 바뀌지 않음). 고친 화면 TI-IVT-06-T의 "화면 표기 글자" 표 15줄을 언어셋 DB와 대조함(2026-12-02): 글자 · Language ID · CID 모두 같아 `DB 맞춤` 줄도 없음. 공통 글자 규칙과 다른 글자 없음

## 요청자 확인

| # | 생긴 날 | 단계 · 절차 (질문 번호 또는 `예외`) | 물은 것 | 관련된 곳 (CID · 디스크립션 번호 · Language ID) | 답을 받을 때까지 둔 모습 (예외 질문만) | 답 (날짜) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 2026-12-02 | 1단계 · 절차 5 (질문 6, 언어셋 줄 확인 묶음 1) | Q1 ~ Q22 Language ID마다 UI 확정 글자 (UI 확정 글자를 적어 주세요 / 지금 글자가 맞음) | 묶음 1 항목 8개, LID-IVT-125 ~ 151 | | Q1 (LID-IVT-125): 지금 글자가 맞음 (2026-12-02). 요청자가 "`{n} rxns ({m} racks)` 지금 이렇게 작성되어 있다는 거지? 언어셋 DB도"라고 물음 → 언어셋 DB · 화면 MD `{n} rxns ({m} racks)`, Figma 예시 `200 rxns (2 racks)`로 같다고 답함. Q2 ~ Q22 답 없음 → 4번에서 다시 물음 |
| 2 | 2026-12-02 | 1단계 · 절차 5 (질문 6, 묶음 2 ~ 4) | Q23 ~ Q25 묶음 2 (Item Details 4개) · 묶음 3 (the run.) · 묶음 4 ([Export] 브라우저 다운로드) 반영 / 이번엔 안 함 | TI-IVT-03-T-R12 · 03-T-P-R06 · 04-T-R14 · 04-T-P-R09 · 01-T-R12 · 06-T-R11 | | Q23 · Q24 · Q25 반영 (2026-12-02) |
| 3 | 2026-12-02 | 1단계 · 절차 5 (질문 7) | Q26 위 요건 목록과 흐름대로 진행 (2단계로 넘어감) | 요건 1 | | 이대로 진행 (2026-12-02) |
| 4 | 2026-12-02 | 1단계 · 절차 5 (질문 6, 1번에서 빠진 답) | Q2 ~ Q22 Language ID마다 UI 확정 글자 (UI 확정 글자를 적어 주세요 / 지금 글자가 맞음) - 빠진 답은 추천값으로 정하지 않고 다시 물음 | 묶음 1, LID-IVT-127 ~ 151 | | Q2 ~ Q22 모두 지금 글자가 맞음 (2026-12-02) |

## 이 작업의 논의 대상

| 논의 대상 | 상태 (논의 중 / 결정) | 내용 한 줄 | 5단계 반영 |
| --- | --- | --- | --- |

## 이 작업이 남긴 것

- 다른 화면의 반영 대기 항목: 없음 (영향 화면 4곳 모두 바뀌는 글자가 없어 만들지 않음)
- 고친 카탈로그 줄: 없음
- 반영 대기 14개 `반영 완료 (2026-12-02)` → `pending/closed.md` (묶음 1 8개는 근거 UI와 같음)
- 화면 변경 이력: `screen-history.md` 2.1.18 TI-IVT-06-T 한 줄
- Figma: TI-IVT-06-T 업데이트 메모 `v2.1.18 update` (4782:7538, 같은 Ver 메모와 같은 색 v0.6), 기획 진행 표시 T-IOS `검토 완료` 2026.12.02, `TI-IVT-06-T-복제본` 지우고 섹션 높이 1279로 맞춤
