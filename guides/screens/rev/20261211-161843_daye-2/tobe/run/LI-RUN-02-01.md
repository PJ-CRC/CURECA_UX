---
cid: LI-RUN-02-01
pair_cid:
tl_relation: 단독   # 동일 | 권한 차이 | 기능 추가 | 단독
title: Check Test Protocol
path: LNB > Run
type: Page          # Page | Popup | Tab
version: 2.0
date: 2026.06.15
author: 정다예
client_mode: [Main Mode, Console Mode]
user_type: [Service, Admin, User]
policies: [POL-SMP-007, POL-TST-001, POL-TST-006]
basis: 2026-12-02 09:55 · history 6b5d1b196
basis_versions:
  rules: CURECA 작업규칙 @2026-12-02 09:44
  policy: CURECA 정책서 @2026-12-01 16:54
  glossary: 기준데이터 @2026-11-30 19:08
  screens: 화면 정의서 @2026-12-02 09:44
  common_ux: Common UX (common-ux/comm-index.md) @2026-12-02 09:09
source: tobe
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4321-29624
---
# LI-RUN-02-01 Check Test Protocol

- T/L 차이: L-IOS 단독 화면 (IA에 T 짝 없음). Run Preparation Step 2/5 (Policy Setting 「Allow Protocol Changes Before Test」가 ON일 때만 노출)
- 호출하는 화면: [LI-RUN-01] (5 [Previous]), [LI-RUN-02] (6 [Next]), Confirm_001 (0 · 4 [Cancel]), Alert_001 (0)
- 호출되는 곳: [LI-RUN-01] 7 [Next], [LI-RUN-02] 7 [Previous]
- 반영 대기 항목: `pending/open.md`에서 이 CID로 찾음
- 화면 변경 이력: `screen-history.md`의 이 CID 줄

## 디스크립션

**0  Run Preparation 화면**
- 정의
  - [Step 2/5] Run 실행을 위한 Protocol 정보 확인 화면
- 동작
  - 페이지 이탈 시(LNB 메뉴 선택 등) Confirm 노출 : Confirm_001
  - <span style="color:red">Run Preparation 진행 중 Sample 정보를 읽지 못한 경우 (예: Trolley 도킹 해제, STAT Storage 장착 해제)</span> Alert 노출 : Alert_001
- 노출 조건
  - Setting > Policy Setting 메뉴에서 Allow Protocol Changes Before Test 항목 값을 ON으로 설정한 경우 노출
  - 단, OFF로 설정한 경우 Applied 설정된 Protocol로 Run 진행
- User Type : Service, Admin, User
- L-IOS Client Mode : Main Mode, Console Mode
- 정책 참고 : POL-SMP-007, POL-TST-001

**1  Run Preparation 진행 상태(Progress Bar)**
- 진행 상태 노출
  - <span style="color:red">Check Test Protocol 단계가 노출된 5단계 화면 (Check Test Protocol은 Step 2)</span>
  - <span style="color:red">Check Test Protocol 단계 노출 여부는 Setting에서 결정 (Policy Setting의 Allow Protocol Changes Before Test)</span>
  - 단순 인디케이터 방식으로 인터랙션 불가
- 공통 UX 참고 : COMM-5-n
- 정책 참고 : POL-SMP-007

**2  Pre-Treatment Protocol 리스트**
- 정의 : Seegene에서 기본으로 제공하는 Protocol과 Protocol Setting 메뉴를 통해 사용자가 생성한 Protocol 리스트 노출
- 정렬
  - 1순위 고정 : <span style="color:red">Seegene Protocol</span>(시스템 기본 Protocol)
  - 2순위 고정 : 사용자 적용(Applied) Protocol
  - 그 외 리스트는 Modified Date/Time 기준 내림차순 정렬
- Default : Protocol Setting 메뉴에서 Applied 된 Protocol Select 상태
- 동작
  - 콘텐츠 영역을 초과할 경우, 해당 영역 내 우측 세로 스크롤 생성
  - <span style="color:red">선택한 Protocol은 이번 Run에만 적용되며, Protocol Setting의 Applied Protocol은 변경되지 않음</span>
- 공통 UX 참고 : COMM-5-g, COMM-5-q
- 정책 참고 : POL-TST-006, POL-SMP-007

**2-1  컬럼 항목**
- Protocol Name
  - <span style="color:red">Seegene Protocol</span>(시스템 기본 Protocol) 이름 정보, 이름 아래 SG protocol 라벨 노출
  - 그 외 : 사용자가 Protocol 생성 시 입력한 Protocol 이름 정보
- Usage
  - 사용자가 Applied 설정한 Protocol 노출
- Modified By
  - 해당 Protocol의 세부 데이터를 최종으로 수정한 사용자 ID 정보
- Modified Date/Time
  - 해당 Protocol의 세부 데이터가 최종으로 수정된 일시 정보

**2-2  Protocol 변경 선택에 따른 안내 문구(고정 노출)**
- 고정 문구 노출 (데이터 상태에 따른 가변 없음)
- 내용 : Please load any additional consumables resulting from the protocol change into the trolley.

**3  Extraction Protocol 리스트**
- 정의 : Seegene에서 기본으로 제공하는 Protocol과 Protocol Setting 메뉴를 통해 사용자가 생성한 Protocol 리스트 노출
- 정렬
  - 1순위 고정 : <span style="color:red">Seegene Protocol</span>(시스템 기본 Protocol)
  - 2순위 고정 : 사용자 적용(Applied) Protocol
  - 그 외 리스트는 Modified Date/Time 기준 내림차순 정렬
- <span style="color:red">Default : Protocol Setting 메뉴에서 Applied 된 Protocol Select 상태</span>
- 동작
  - 콘텐츠 영역을 초과할 경우, 해당 영역 내 우측 세로 스크롤 생성
  - <span style="color:red">선택한 Protocol은 이번 Run에만 적용되며, Protocol Setting의 Applied Protocol은 변경되지 않음</span>
- 공통 UX 참고 : COMM-5-g, COMM-5-q
- 정책 참고 : POL-TST-006, POL-SMP-007

**3-1  컬럼 항목**
- Protocol Name
  - <span style="color:red">Seegene Protocol</span>(시스템 기본 Protocol) 이름 정보, 이름 아래 SG protocol 라벨 노출 (고정)
  - 그 외 : 사용자가 Protocol 생성 시 입력한 Protocol 이름 정보
- Usage
  - 사용자가 Applied 설정한 Protocol 노출
- Modified <span style="color:red">By</span>
  - 해당 Protocol의 세부 데이터를 최종으로 수정한 사용자 ID 정보
- Modified Date/Time
  - 해당 Protocol의 세부 데이터가 최종으로 수정된 일시 정보

**4  [Cancel] 버튼**
- 동작 : 클릭 시 Confirm 노출 : Confirm_001
- 공통 UX 참고 : COMM-5-c

**5  [Previous] 버튼**
- 동작 : 클릭 시 LI-RUN-01(이전 단계)로 이동
- 공통 UX 참고 : COMM-5-c

**6  [Next] 버튼**
- 동작 : 클릭 시 LI-RUN-02(다음 단계)로 이동
- 공통 UX 참고 : COMM-5-c

## 케이스

없음 (`Run_asis` 페이지에 LI-RUN-02-01 케이스 프레임 없음)

## Alert · Confirm · Toast

| 디스크립션 번호 | 종류 (Alert / Confirm / Toast) | 코드 | 언제 | 버튼 동작 |
| --- | --- | --- | --- | --- |
| 0 | Confirm | Confirm_001 | 페이지 이탈 시(LNB 메뉴 선택 등) | OK 선택 시 → Confirm이 닫힌 후, Dashboard로 이동 / Cancel 선택 시 → 해당 Confirm 닫힘, 기존 작업 화면 유지 |
| 0 | Alert | Alert_001 | Run Preparation 진행 중 Sample 정보를 읽지 못한 경우 (예: Trolley 도킹 해제, STAT Storage 장착 해제) | OK 선택 시 → Alert이 닫힌 후, Dashboard로 이동 |
| 4 | Confirm | Confirm_001 | [Cancel] 클릭 시 | OK 선택 시 → Confirm이 닫힌 후, Dashboard로 이동 / Cancel 선택 시 → 해당 Confirm 닫힘, 기존 작업 화면 유지 |

## 화면 예시 글자

| 디스크립션 번호 | 요소 | 예시 값 | 기준 |
| --- | --- | --- | --- |
| - | 화면 제목 | Run Preparation | 기존 원본 (`Run_asis` LI-RUN-02-01 `3543:78975`) |
| 1 | 진행 상태 | 1 Check Samples / 2 Check Test Protocol (현재) / 3 Check Consumables / 4 Check Reagents / 5 Check Waste Bin/Bottle | 기존 원본, 공통 글자 규칙 |
| 2 · 2-1 | Pre-Treatment 리스트 | 기존 원본 9행 그대로 (첫 행 Protocol Name Seegene Protocol 그대로 + SG protocol 라벨 (Tobe · UI 문구 대조 2026-12-11), Applied · 선택) / 10행: Pre-Treatment Test Protocol II / - / Admin03 / 2026-03-24 10:24:56 (L-IOS 노출 개수 10개 고정) | 기존 원본, POL-TST-006 정의, 10행 지어 씀 (COMM-5-g) |
| 3 · 3-1 | Extraction 리스트 | 기존 원본 9행 그대로 (첫 행 Protocol Name Seegene Protocol 그대로 + SG protocol 라벨 (Tobe · UI 문구 대조 2026-12-11), 둘째 행 Extraction Test Protocol AA Applied · 선택) / 10행: Extraction Test Protocol II / - / Admin05 / 2026-03-24 10:24:56 (L-IOS 노출 개수 10개 고정) | 기존 원본, POL-TST-006 정의, 10행 지어 씀 (COMM-5-g) |
| 2 · 3 | Items | Items 26 | 기존 원본 |

## 화면 표기 글자

| 화면 표기 글자 (영어) | 출처 | Language ID |
| --- | --- | --- |
| Run Preparation | 화면 제목 | LID-RUN-012 |
| Check Samples | 화면 1 | LID-RUN-013 |
| Check Test Protocol | 화면 1 | LID-RUN-014 |
| Check Consumables | 화면 1 | LID-RUN-015 |
| Check Reagents | 화면 1 | LID-RUN-016 |
| Check Waste Bin/Bottle | 화면 1 | LID-RUN-042 |
| Pre-Treatment Protocol | 화면 2 | LID-STN-002 |
| Extraction Protocol | 화면 3 | LID-STN-003 |
| Items | 화면 2 · 3 | LID-STN-006 |
| Please load any additional consumables resulting from the protocol change into the trolley. | 화면 2-2 | LID-RUN-026 |
| Protocol Name | 화면 2-1 · 3-1 | LID-STN-007 |
| Usage | 화면 2-1 · 3-1 | LID-STN-008 |
| Modified By | 화면 2-1 · 3-1 | LID-STN-009 |
| Modified Date/Time | 화면 2-1 · 3-1 | LID-STN-010 |
| Seegene Protocol | 화면 2-1 · 3-1 (Protocol Name 첫 행) | LID-RUN-065 |
| SG protocol | 화면 2-1 · 3-1 (라벨) | LID-STN-013 |
| Applied | 화면 2-1 · 3-1 | LID-STN-014 |
| Cancel | 화면 4 | LID-STN-021 |
| Previous | 화면 5 | LID-RUN-027 |
| Next | 화면 6 | LID-RUN-025 |
