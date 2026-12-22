---
cid: TI-ADS
pair_cid:
tl_relation: 단독   # 동일 | 권한 차이 | 기능 추가 | 단독
title: Dashboard(All)
path: Dashboard(All)
type: Page
version: 2.1.14
date: 2026.10.30
author: 서보경
client_mode: []
user_type: [Service, Admin, User]
policies: [POL-COM-005, POL-SMP-009, POL-TST-002, POL-EQP-001, POL-EQP-009]
basis: 2026-12-03 13:41 · history 94354f3bb
basis_versions:
  rules: CURECA 작업규칙 @2026-12-02 22:04
  policy: CURECA 정책서 @2026-12-03 10:57
  glossary: 기준데이터 @2026-12-03 13:30
  screens: 화면 정의서 @2026-12-03 13:38
  common_ux: Common UX (common-ux/comm-index.md) @2026-12-02 21:47
source: tobe
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4902-6
---
# TI-ADS Dashboard(All)

- T/L 차이: T-IOS 단독 화면 (IA에 L 짝 없음)
- 호출하는 화면: [TI-ADS-P] Edit Display Name Popup (3 수정 아이콘 → Popup), [TI-DAS] Dashboard (4 [Enter] → 이동)
- 호출되는 곳: LNB `Dashboard(All)`
- 반영 대기 항목: `pending/open.md`에서 이 CID로 찾음
- 화면 변경 이력: `screen-history.md`의 이 CID 줄

## 디스크립션

**0  Dashboard(All) 화면**
- 정의
  - CURECA 통합 장비를 여러 개 설치할 경우 보여지는 메뉴이다. 각 CURECA 통합 장비의 통합 상태가 요약되어 보여진다.
  - CURECA를 2대 이상 설치한 고객에게만 보이는 메뉴
  - 설치한 CURECA(최대 3대)를 CURECA 통합 장비 카드로 나란히 보여 줌
  - CURECA 통합 장비 카드 노출 순서 : CURECA Index 순서 (왼쪽부터 오름차순)
- User Type : Service, Admin, User
- 정책 참고 : POL-COM-005

**1  CURECA 전환**
- 설치된 CURECA 통합 장비 목록을 선택할 수 있는 영역
- Default : 첫 번째 인덱스의 CURECA 통합 장비
- CURECA 통합 장비 이름은 "CURECA (Index)" 형식으로 노출
- 정책 참고 : POL-COM-005

**2  총 Today’s Orders**
- 각 CURECA 통합 장비의 Today’s Orders를 합산하여 노출
- 정책 참고 : POL-SMP-009, POL-TST-002

**3  Display Name**
- CURECA 통합 장비에 노출할 이름(Display Name)을 설정할 수 있음
- 수정 아이콘 클릭 시 Popup 노출 : TI-ADS-P
- Display Name 수정 가능
- 정책 참고 : POL-COM-005

**4  [Enter] 버튼**
- 클릭 시 해당 CURECA 통합 장비의 Dashboard 메뉴로 이동
- 이동과 동시에 상단 (1) 영역의 CURECA 통합 장비가 선택한 CURECA 통합 장비로 자동 전환됨
- 정책 참고 : POL-COM-005

**5  Today’s Orders**
- 해당 CURECA 통합 장비의 Today’s Orders 정보를 요약하여 노출
- 노출 기준 및 상태값은 CURECA 통합 장비 Dashboard의 Today’s Orders와 동일하게 적용됨 (상세 내용은 해당 화면 참조)
- 정책 참고 : POL-SMP-009, POL-TST-002

**6  Test Status**
- 해당 CURECA 통합 장비의 Test Status 정보를 요약하여 노출
- 배치별 개별 정보가 아닌 전체 배치에 대한 집계 결과를 노출
- 노출 기준 및 상태값은 CURECA 통합 장비 Dashboard의 Test Status와 동일하게 적용됨 (상세 내용은 해당 화면 참조)
- 정책 참고 : POL-SMP-009

**7  Inventory Status**
- 해당 CURECA 통합 장비의 Inventory Status 정보를 요약하여 노출
- 노출 기준 및 상태값은 CURECA 통합 장비 Dashboard의 Inventory Status와 동일하게 적용됨 (상세 내용은 해당 화면 참조)

**8  Waste Bin/Bottle Status**
- 해당 CURECA 통합 장비의 Waste Bin/Bottle 상태 정보를 요약하여 노출
- 해당 값은 CURECA 통합 장비의 Dashboard에 노출되는 Waste Bin/Bottle Status와 동일한 기준으로 제공됨 (상세 내용은 해당 화면 참조)

**9  Instrument Status**
- Instrument Status&Info 영역(Instrument Status · Instrument Info를 한 영역으로 묶음)의 위쪽 테두리 틀 안에 노출
- 장비 모듈 상태 Ready, Running, Paused, Error 4개만 노출
- 각 상태값에 해당하는 Module 수를 집계하여 노출
- 집계 값이 0이면 '-' 노출
- 정책 참고 : POL-EQP-001

**10  Instrument Info**
- Instrument Status&Info 영역 아래쪽에 노출
- 영역 타이틀 오른쪽에 단위 (Instrument Unit : ea) 노출
- 해당 CURECA 통합 장비에 등록된 Module 중 Enabled인 Module의 수를 Type별로 집계하여 노출
- 집계 값이 0이면 '-' 노출
- 정책 참고 : POL-EQP-009

**11  [전체화면 보기] 버튼**
- 클릭 시 브라우저 전체 화면 모드로 전환, LNB · GNB 없이 콘텐츠 영역(총 Today’s Orders · CURECA 통합 장비 카드)만 화면 전체에 맞춰 노출
- 전체 화면에서 우측 하단 [X] 버튼 클릭 시 전체 화면 모드를 끝내고 기존 화면으로 복귀
- 공통 UX 참고 : COMM-5-c
- 케이스 참고 : TI-ADS/Case > Case 1

**12  Error · Warning 개수**
- 해당 CURECA 통합 장비 기준으로 상태가 Open인 Event의 Error 개수 · Warning 개수 노출 (Module별 개수가 아님)
- 해당 CURECA를 선택해 들어가면 상단 GNB의 Error · Warning 개수와 같음

## 케이스

### Case 1. 전체 화면 보기

- 디스크립션 번호 : 11
- 근거 (기존 원본 / 디스크립션 조건 / 요청자) : 요청자 (2026-12-02, UI 확정 뒤 UX에 반영하지 않은 전체 화면 모습. 요청자가 `Dashboard-all_asis` 페이지에 둔 이미지대로 그림. 2026-12-03 요청자 검토 질의로 브라우저 전체 화면 모드처럼 1920×1080을 콘텐츠가 채우게 다시 그림)
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -

#### 1-1. [전체화면 보기] 버튼 클릭 시

- 브라우저 전체 화면 모드로 전환, LNB · GNB 없이 콘텐츠 영역(총 Today’s Orders · CURECA 통합 장비 카드)만 화면 전체에 맞춰 노출
- (11) 우측 하단 [X] 버튼 클릭 시 전체 화면 모드를 끝내고 기존 화면으로 복귀
- 마우스 커서 이동 시 [X] 버튼 페이드인 노출, 움직임이 없으면 페이드아웃 미노출

## Alert · Confirm · Toast

| 디스크립션 번호 | 종류 (Alert / Confirm / Toast) | 코드 | 언제 | 버튼 동작 |
| --- | --- | --- | --- | --- |
| - | - | 없음 | - | - |

## 화면 예시 글자

| 디스크립션 번호 | 요소 | 예시 값 | 기준 |
| --- | --- | --- | --- |
| 1 | GNB CURECA 선택 | CURECA (1) | POL-COM-005 정의, 반영 대기 TI-ADS-R02 (기존 원본 CURECA(1)) |
| 2 | 총 Today’s Orders | Orders 16,560 · Pending 16,560 · In Progress 16,560 · Completed 16,560 | 기존 원본 그대로 (`Dashboard-all_asis` TI-ADS 3543:39820) |
| 3 | CURECA 통합 장비 카드 머리 (왼쪽부터) | CURECA 1, Main building 2F · CURECA 2, R&D building 5F · CURECA (3) | 기존 원본 그대로, 세 번째만 반영 대기 TI-ADS-R02 (기존 CURECA #3) |
| 5 | Today’s Orders (세 카드 같음) | Orders 16,560 · Pending 16,560 · In Progress 16,560 · Completed 16,560 | 기존 원본 그대로 |
| 6 | Test Status (세 카드 같음) | Running · Total Batches 5 · 57 % · Remaining Time 07:04 · Elapsed 07h 51m · Estimated Total 14h 55m · Processed 2,011 · Completed 1,532 · Failed 42 · Total 3,721 · STAT 96 · Not Tested 437 | 기존 원본 그대로, Not Tested는 `glossary/status-values.csv` (기존 Not tested), 시간 값 표기는 언어셋 LID-TMG-028 `00h 00m` (기존 7 h 51 m · 14 h 55 m, 요청자 확인 21) |
| 7 | Inventory Status (세 카드 같음) | Insufficient 3 · Low 3 | 기존 원본 그대로 (`glossary/status-values.csv` 재고 상태) |
| 8 | Waste Bin/Bottle Status (세 카드 같음) | Full 3 · Almost Full 3 | 기존 원본 그대로 (`glossary/status-values.csv` 폐기함/폐액통 상태) |
| 9 | Instrument Status&Info 장비 모듈 상태 Ready · Running · Paused · Error | 카드 1 `- 7 1 1` / 카드 2 `1 3 - -` / 카드 3 `1 3 - -` | 기존 원본 그대로 (`glossary/status-values.csv` 장비 모듈 상태) |
| 10 | Instrument Status&Info Module 8개 (Sample Storage · Consumable Storage · Sample Pre-treatment · High-throughput Extraction · Flexible Extraction · PCR Setup · Plate Sealing · Universal PCR) | 카드 1 `1 1 2 3 - 1 1 6` / 카드 2 `1 1 1 1 1 1 1 1` / 카드 3 `1 1 3 2 2 2 1 7` | 기존 원본 그대로, Module 이름은 `glossary/modules.csv` |
| 11 | 전체 화면 (Case 1-1) | CURECA 통합 장비 카드 3개 · Today’s Orders 값은 본 화면과 같음 | 기존 원본 그대로 (본 화면 값) |
| 12 | Error · Warning 개수 (세 카드 같음) | Error 0 · Warning 1 | 기존 원본 그대로 |

## 화면 표기 글자

| 화면 표기 글자 (영어) | 출처 | Language ID |
| --- | --- | --- |
| Today’s Orders | 화면 2 · 5 | LID-DAS-001 |
| Orders | 화면 2 · 5 | LID-DAS-002 |
| Pending | 화면 2 · 5 | LID-DAS-014 |
| In Progress | 화면 2 · 5 | LID-DAS-015 |
| Completed | 화면 2 · 5 · 6 | LID-DAS-016 |
| Enter | 화면 4 | LID-DAS-035 |
| Test Status | 화면 6 | LID-TMG-022 |
| Running | 화면 6 · 9 | LID-DAS-023 |
| Total Batches | 화면 6 | LID-TMG-023 |
| Remaining Time | 화면 6 | LID-TMG-024 |
| Elapsed | 화면 6 | LID-TMG-026 |
| Estimated Total | 화면 6 | LID-TMG-027 |
| 00h 00m | 화면 6 (Elapsed · Estimated Total 값) | LID-TMG-028 |
| Processed | 화면 6 | LID-DAS-017 |
| Failed | 화면 6 | LID-DAS-018 |
| Total | 화면 6 | LID-SPT-023 |
| STAT | 화면 6 | LID-RUN-024 |
| Not Tested | 화면 6 | LID-DAS-019 |
| Inventory Status | 화면 7 | LID-DAS-027 |
| Insufficient | 화면 7 | LID-DAS-028 |
| Low | 화면 7 | LID-DAS-029 |
| Waste Bin/Bottle Status | 화면 8 | LID-IVT-010 |
| Full | 화면 8 | LID-DAS-030 |
| Almost Full | 화면 8 | LID-DAS-031 |
| Instrument Status&Info | 화면 9 · 10 | LID-DAS-036 |
| Ready | 화면 9 | LID-DAS-022 |
| Paused | 화면 9 | LID-DAS-026 |
| Error | 화면 9 | LID-EVT-037 |
| Instrument Unit | 화면 10 ((Instrument Unit : ea)) | LID-DAS-037 |
| Sample Storage | 화면 10 | LID-EVT-048 |
| Consumable Storage | 화면 10 | LID-EVT-049 |
| Sample Pre-treatment | 화면 10 | LID-EVT-050 |
| High-throughput Extraction | 화면 10 | LID-EVT-051 |
| Flexible Extraction | 화면 10 | LID-EVT-052 |
| PCR Setup | 화면 10 | LID-SPT-026 |
| Plate Sealing | 화면 10 | LID-SPT-032 |
| Universal PCR | 화면 10 | LID-EVT-053 |
