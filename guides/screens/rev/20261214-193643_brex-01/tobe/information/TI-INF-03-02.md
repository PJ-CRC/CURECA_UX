---
cid: TI-INF-03-02
pair_cid:
tl_relation: 단독
title: Run Report Details
path: Information > Run Report > Run Report Details
type: Page
version: 2.1.14
date: 2026.10.30
author: 정다예
client_mode: []
user_type: [Service, Admin, User]
policies: [POL-SMP-004, POL-SMP-002, POL-SMP-008, POL-EQP-005, POL-EVT-001]
basis: 2026-12-09 15:45 · history a5c0e57dd
basis_versions:
  rules: CURECA 작업규칙 @2026-12-07 13:28
  policy: 정책서 @2026-12-09 15:12
  glossary: 기준데이터 @2026-12-09 15:12
  screens: 화면 정의서 @2026-12-09 15:43
  common_ux: Common UX (common-ux/comm-index.md) @2026-12-09 14:23
source: tobe
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5375-1687
---
# TI-INF-03-02 Run Report Details

- T/L 차이: T-IOS 단독 (IA에 L 짝 없음)
- 호출하는 화면: 없음
- 호출되는 곳: [TI-INF-03-01] Run Report ((2-2) [View] → 브라우저 새 탭)
- 반영 대기 항목: `pending/open.md`에서 이 CID로 찾음
- 화면 변경 이력: `screen-history.md`의 이 CID 줄

## 디스크립션

**0  Run Report Details 화면**
- 정의
  - Run Report 목록에서 특정 리포트 선택 시 노출되는 상세 화면
- User Type : <span style="color:red">Service, Admin, User</span>
- 페이지 아래 : 저작권 문구 © Seegene Inc. All rights reserved. (모든 페이지)
- 정책 참고 : POL-SMP-004

**1  리포트 및 CURECA 통합 장비의 기본 정보 영역**
- 정의
  - 리포트 기본 정보, Run 당시 시스템 SW 버전,
  - Module 설치 현황을 종합 노출하는 상단 카드 영역

**1-1  리포트 기본 정보**
- <span style="color:red">Report ID</span>
  - 리포트 생성 시 시스템에서 자동 부여되는 고유 식별자
- Generated Date/Time
  - <span style="color:red">배치 종료 후 리포트가 생성된 일시</span>
  - 노출 형태 : YYYY-MM-DD HH:mm:ss

**1-2  Batch 종료 상태 및 SW 버전 정보**
- End Status
  - Batch 최종 종료 상태 정보
  - 공통 UX 참고 : COMM-4-a
- SW 버전 정보 (4종) <span style="color:red">: T-IOS, L-IOS, CFX96, SG Viewer</span>
  - 리포트 생성 시점의 소프트웨어 버전 정보 노출
- 정책 참고 : POL-SMP-004

**1-3  CURECA (Module Count by Type)**
- 노출 Module (총 8종)
  - Sample Storage, Consumable Storage, Sample Pre-treatment, High-throughput Extraction, Flexible Extraction, PCR Setup, Plate Sealing, Universal PCR
- 장비 구성에 등록된 타입별 실제 대수(수량) 노출
- <span style="color:red">~~사용중인 Module을 기준으로 카운팅~~</span>
- 단, 설치된 Module 대수가 없을 경우 0으로 표기

**2  Run Summary 정보 영역**
- 정의
  - 해당 리포트 Batch의 Run 요약 정보, Sample 처리 결과, 검사군별
  - 통계 및 단계별 처리 상태를 제공하는 종합 요약 영역

**2-1  Batch 기본 정보**
- Batch ID
  - Batch 고유 식별자 정보 노출
  - Test Status 메뉴의 Batch Card 내 ID와 동일 정보
- Run By
  - 해당 Batch를 실행한 사용자의 User ID
  - <span style="color:red">Run 또는 Quick Start에서</span> [Run Start]를 실행한 계정
- Start Date/Time
  - 해당 Batch를 실행한 시점
  - <span style="color:red">Run 또는 Quick Start에서 [Run Start]를 요청한 시점</span>
  - Test Status 메뉴의 Start Date/Time와 동일 정보
- End Date/Time
  - <span style="color:red">Batch의 마지막 Sample 결과를 L-IOS가 D.A PC에서 받은 시점</span>
  - Test Status 메뉴의 End Date/Time와 동일 정보
- Samples (Total / Processed)
  - Total : <span style="color:red">이 Batch에 포함되어 검사된 전체 Sample 수 (Trolley로 넣었으면 그 Trolley의 Sample, STAT Storage로 넣은 Sample은 따로 Batch가 생김)</span>
  - Processed : Completed+Failed+<span style="color:red">Not Tested</span> 상태 Sample 수
  - STAT : <span style="color:red">그중 LIS에서 STAT으로 받은 Sample 수</span>
- Products (Total / Processed)
  - 전체 검사 단위 건 수 및 처리된 검사 단위 건 수 노출
- Total TAT (Turnaround Time)
  - Batch 시작부터 종료까지 소요된 총 검사 시간 표기
  - End Date/Time - Start Date/Time
- Completed (완료) : Product 단위 완료 검사 수
- Failed (실패) : Product 단위 실패 검사 수
- <span style="color:red">Not Tested</span> (미검사) : Product 미수행 검사 수
  - 공통 UX 참고 : COMM-4-a
- 정책 참고 : POL-SMP-002, POL-SMP-008

**2-2  Tests by Product Group**
- 정의
  - 검사군별 검사 건수 및 비중을 보여주는 도넛 차트 및 범례 테이블
- 도넛 차트
  - 검사군별 비율에 따른 시각화 및 중앙에 전체 총 검사 수 노출
- 표출 데이터(Table)
  - Group
    - 검사군 명칭 및 차트 색상 범례 매핑 (예: RP, GI, HPV, RTI)
  - Product
    - 해당 그룹에 속한 세부 검사 항목 목록 표기
  - Count
    - 해당 검사군의 총 검사 건수
  - Ratio
    - 전체 대비 점유 백분율 (%, <span style="color:red">소수점 첫째 자리에서 반올림한 정수</span>)
- 정렬
  - 검사군명 기준 오름차순
- 공통 UX 참고 : COMM-4-b

**2-3  <span style="color:red">Tests by Process</span>**
- 정의
  - 검사 단계별 Sample 검사 상태(Completed / Failed) 현황 테이블
- <span style="color:red">~~도넛 차트~~</span>
  - <span style="color:red">~~검사군별 비율(%)에 따른 시각화 및 전체 총 검사 수 노출~~</span>
- 표출 데이터(Table)
  - Process : 세부 공정 단계명
    - Sample Preparation, Nucleic Acid Extraction, PCR Setup, Plate Sealing, PCR
  - Product Status
    - Completed (완료) : Product 단위 완료 검사 수
    - Failed (실패) : Product 단위 실패 검사 수
  - <span style="color:red">단,</span> 특정 공정에서 실패 건수가 0건일 경우 0으로 표기

**3  Run Events Summary 영역**
- 정의
  - 해당 Batch Run 중 발생한 Event(Error, Warning)의 유형별
  - /Module별 통계 및 Instrument Error 상세 이력을 제공하는 종합 영역
- Case
  - Batch Run 중 Instrument의 Error가 0건인 경우
- 케이스 참고 : TI-INF-03-02/Case > Case 1

**3-1  Events by Type**
- 정의
  - Event 유형별 발생 건수 및 Level(Error, Warning) 현황을
  - 보여주는 막대 그래프 차트 및 데이터 테이블
- 세로 막대 차트
  - X축 : Event 타입 (Instrument, Inventory, Sample, System)
  - Y축 : 발생 건수(Count) 수치
  - 상단 라벨
    - 각 타입별 전체 발생 건수 합계(Error+Warning) 표기
- 하단 범례 및 집계 테이블 (Legend & Table)
  - Type
    - Event 분류명 (Instrument, Inventory, Sample, System)
  - Error : <span style="color:red">Error 등급</span> 이벤트 발생 건수
  - Warning : <span style="color:red">Warning 등급</span> 이벤트 발생 건수
- 정책 참고 : POL-EVT-001

**3-2  Events by Module Type**
- 정의
  - CURECA 통합 장비 Module별 Event 발생 건수와 Level을 보여주는 누적 가로 막대 차트
- 가로 누적 바 차트
  - Y축 : CURECA Module 타입 목록 (총 8종)
    - 단, Module 대수가 0인 항목은 차트에서 제외
  - X축 : Event 발생 건수
  - Error(Red) + Warning(Orange) 누적 막대 형태로 시각화
- 우측 수치 표기 (Count Summary)
  - 각 Module 라인 우측에 Error 건수와 Warning 건수를 분리하여 표기
  - Event 발생 이력이 없는 Module의 경우 0 / 0으로 표기
- 정책 참고 : POL-EVT-001

**3-3  Event History (Instrument Type Only)**
- 정의
  - 발생한 Event 중 Instrument 타입이면서 Level이 Error인
    - 건에 대한 상세 발생 이력 정보
  - Event History에서 표출되는 데이터와 동일 레벨
- 표출 데이터(Table)
  - Code
    - 시스템에서 관리되고 있는 Event Error 코드
  - Description
    - 시스템에서 관리되고 있는 해당 Error 코드의 Error 메시지
  - Module
    - Error가 발생한 Module명
  - Unit
    - Module 내부의 발생 세부 Unit명
  - Occurred Date/Time
    - Error 발생 일시 (YYYY-MM-DD HH:mm:ss)
- 정렬
  - Occurred Date/Time 기준 내림차순(최신순) 정렬
- 정책 참고 : POL-EVT-001

**4  Module / Unit Operation Summary 영역**
- 정의
  - CURECA 통합 장비의 각 Module 및 하위 Unit별 가동 시간(Run-time)과
  - Instrument Event(Error/Warning) 발생 현황을 Batch 단위(Current Run) 및 시스템 누적(Cumulative) 기준으로 제공
- 동일 Module이 N대일 경우, 각 Module별 분리하여 표기

**4-3  표출 데이터(Table)**
- Module / Unit (Device 만 해당)
  - 계층 구조 노출 (Tree/Group 형태)
  - 최상위 : Module 명
  - 하위 : 해당 Module에 소속된 Unit 명
  - 단, Sample Storage, Consumable Storage의 경우 Device가 아니므로 제외
- Run-time
  - Current Run
    - 해당 Batch Run 중 해당 Module/Unit이 실제로 가동된 시간 표기
    - 단위 및 포맷 : <span style="color:red">시간 단위 정수, h 표기</span>
    - <span style="color:red">(예: 29 h, 0 h)</span>
    - <span style="color:red">분 단위는 버림</span>
  - Cumulative
    - 시스템 셋업 이후 해당 Module/Unit의 총 누적 가동 시간 표기
    - 단위 및 포맷 : 시간 단위 정수, 천 단위 콤마(,) 적용 + h 표기
    - (예: 4,380 h)
    - 분 단위는 버림
- Instrument Events ( Error / Warning )
  - 표기 : Instrument Events 뒤에 ( Error / Warning ). Error · Warning은 따로 번역되는 글자 (LID-EVT-037 · 038)
  - Current Run
    - 해당 Batch Run 중 발생한 Instrument 타입 Event 건수 표기
    - 표기 형식 : Error 건수 / Warning 건수
  - Cumulative
    - 시스템 셋업 이후 해당 Module/Unit에서 누적 발생한 Instrument 타입 Event 건수 표기
    - 표기 형식 : 누적 Error 건수 / 누적 Warning 건수
- 정책 참고 : POL-EQP-005, POL-EVT-001

## 케이스

### Case 1. 배치 구동 중 Instrument의 Error가 0건인 경우

- 디스크립션 번호 : 3
- 근거 (기존 원본 / 디스크립션 조건 / 요청자 / 기준 화면) : 기존 원본
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -

#### 1-1. Instrument Error 0건

## Alert · Confirm · Toast

없음 (디스크립션에 Alert · Confirm · Toast 없음)

| 디스크립션 번호 | 종류 (Alert / Confirm / Toast) | 코드 | 언제 | 버튼 동작 |
| --- | --- | --- | --- | --- |

## 화면 예시 글자

| 디스크립션 번호 | 요소 | 예시 값 | 기준 |
| --- | --- | --- | --- |
| 1 · 2 · 3 · 4 | 화면 전체 값 | 기존 원본 그대로 (asis 화면 MD "화면 글자" 34 ~ 109행) | 기존 원본 `Run Report_asis` TI-INF-03-02 (3543:503973) |
| 1-1 | 머리 | Report ID | 반영 대기 · C7 (REPORT ID → Report ID) |
| 1-2 | End Status | Failed (Status/Batch) | 기존 원본, status-values 검사 배치 완료 상태 |
| 2-1 | Not Tested 칸 | Not Tested 24 | 반영 대기 TI-INF-03-02-R06 (Not tested → Not Tested) |
| 3-3 | Event History 목록 4행 | 기존 원본 4행 그대로 / 3행 Module High-throughput Extraction / 4행 Module Universal PCR (1) · Unit CFX96 (1) | C3 · C5, `glossary/module-units.csv` |
| 4-3 | Module / Unit 표 26행 | 기존 원본 26행 그대로 / 10행 M9600 Current Run 29 h / 11행 Flexible Extraction Current Run 29 h / 12행 Unit STARlet | C4 · C8, POL-EQP-005 규칙 4, `glossary/module-units.csv` |
| Case 1-1 | Events by Type 표 · Event History | 기존 원본 그대로 (Instrument 0 / 6, 목록 자리 No error events occurred.) / 표 제목 Event History (Instrument Type Only) | 기존 원본 TI-INF-03-02/Case1 (3543:513718), 표 제목은 Q4의 답 · C31 |

## 화면 표기 글자

| 화면 표기 글자 (영어) | 출처 | Language ID |
| --- | --- | --- |
| Report ID | 화면 1-1 | LID-INF-022 |
| Generated Date/Time | 화면 1-1 | LID-INF-025 |
| End Status | 화면 1-2 | LID-INF-017 |
| Failed | 화면 1-2 · 화면 2-3 | LID-DAS-018 |
| T-IOS | 화면 1-2 | LID-RUN-007 |
| L-IOS | 화면 1-2 | LID-INF-050 |
| CFX96 | 화면 1-2 · 화면 3-3 · 화면 4-3 | LID-EVT-060 |
| SG Viewer | 화면 1-2 | LID-INF-051 |
| CURECA (Module Count by Type) | 화면 1-3 | LID-INF-027 |
| Sample Storage | 화면 1-3 · 화면 3-2 · 화면 3-3 | LID-EVT-048 |
| Consumable Storage | 화면 1-3 · 화면 3-2 · 화면 3-3 | LID-EVT-049 |
| Sample Pre-treatment | 화면 1-3 · 화면 3-2 · 화면 4-3 | LID-EVT-050 |
| High-throughput Extraction | 화면 1-3 · 화면 3-2 · 화면 3-3 · 화면 4-3 | LID-EVT-051 |
| Flexible Extraction | 화면 1-3 · 화면 3-2 · 화면 4-3 | LID-EVT-052 |
| PCR Setup | 화면 1-3 · 화면 2-3 · 화면 3-2 · 화면 4-3 | LID-SPT-026 |
| Plate Sealing | 화면 1-3 · 화면 2-3 · 화면 3-2 · 화면 4-3 | LID-SPT-032 |
| Universal PCR | 화면 1-3 · 화면 3-2 · 화면 3-3 · 화면 4-3 | LID-EVT-053 |
| Run Summary | 화면 2 | LID-INF-028 |
| Batch ID | 화면 2-1 | LID-INF-023 |
| Run By | 화면 2-1 | LID-INF-024 |
| Start Date/Time | 화면 2-1 | LID-TMG-004 |
| End Date/Time | 화면 2-1 | LID-TMG-005 |
| Samples (Total / Processed) | 화면 2-1 | LID-INF-030 |
| Products (Total / Processed) | 화면 2-1 | LID-INF-029 |
| Total TAT (Turnaround Time) | 화면 2-1 | LID-INF-031 |
| {n}h {n}m | 화면 2-1 (Total TAT 값, 예 5h 48m) | LID-TMG-028 |
| STAT | 화면 2-1 | LID-RUN-024 |
| Completed | 화면 2-1 · 화면 2-3 | LID-TMG-039 |
| Not Tested | 화면 2-1 | LID-DAS-019 |
| Tests by Product Group | 화면 2-2 | LID-INF-032 |
| Total | 화면 2-2 | LID-SPT-023 |
| Group | 화면 2-2 | LID-INF-033 |
| Product | 화면 2-2 | LID-RUN-023 |
| Count | 화면 2-2 | LID-STN-116 |
| Ratio | 화면 2-2 | LID-INF-034 |
| Tests by Process | 화면 2-3 | LID-INF-035 |
| No. | 화면 2-3 | LID-STN-146 |
| Process | 화면 2-3 | LID-STN-026 |
| Product Status | 화면 2-3 | LID-INF-036 |
| Sample Preparation | 화면 2-3 | LID-SPT-024 |
| Nucleic Acid Extraction | 화면 2-3 | LID-SPT-025 |
| PCR | 화면 2-3 | LID-SPT-033 |
| GI | 화면 2-2 | LID-INF-052 |
| HPV | 화면 2-2 | LID-INF-053 |
| RP | 화면 2-2 | LID-INF-054 |
| RTI | 화면 2-2 | LID-INF-055 |
| GI-V, GI-B1, GI-B2, GI-P | 화면 2-2 | LID-INF-056 |
| Allplex HPV28 | 화면 2-2 | LID-SPT-055 |
| RP1, RP2, RP3, PB | 화면 2-2 | LID-INF-057 |
| STI-12 | 화면 2-2 | LID-SPT-056 |
| Run Events Summary | 화면 3 | LID-INF-038 |
| Events by Type | 화면 3-1 | LID-INF-039 |
| Type | 화면 3-1 | LID-EVT-004 |
| Error | 화면 3-1 · 화면 3-2 · 화면 4-3 (Instrument Events 뒤) | LID-EVT-037 |
| Warning | 화면 3-1 · 화면 3-2 · 화면 4-3 (Instrument Events 뒤) | LID-EVT-038 |
| Instrument | 화면 3-1 | LID-EVT-005 |
| Inventory | 화면 3-1 | LID-IVT-001 |
| Sample | 화면 3-1 | LID-SPT-022 |
| System | 화면 3-1 | LID-EVT-009 |
| Events by Module Type | 화면 3-2 | LID-INF-040 |
| Event History (Instrument Type Only) | 화면 3-3 · 케이스 Case 1-1 | LID-INF-041 |
| Code | 화면 3-3 | LID-EVT-010 |
| Description | 화면 3-3 | LID-EVT-011 |
| Module | 화면 3-3 | LID-EVT-012 |
| Unit | 화면 3-3 | LID-EVT-013 |
| Occurred Date/Time | 화면 3-3 | LID-EVT-016 |
| Pick Up Fail | 화면 3-3 | LID-INF-058 |
| Open the door | 화면 3-3 | LID-INF-059 |
| Inbound Trolley | 화면 3-3 | LID-EVT-054 |
| Trolley | 화면 3-3 | LID-EVT-056 |
| Spin Tip Storage | 화면 3-3 | LID-EVT-061 |
| Module / Unit Operation Summary | 화면 4 | LID-INF-042 |
| Run-time(h) | 화면 4-3 | LID-INS-017 |
| Instrument Events | 화면 4-3 (뒤에 ( Error / Warning ), Error · Warning은 따로) | LID-INF-046 |
| Module / Unit | 화면 4-3 | LID-INF-043 |
| Current Run | 화면 4-3 | LID-INF-044 |
| Cumulative | 화면 4-3 | LID-INF-045 |
| {n} h | 화면 4-3 (Run-time Current Run · Cumulative 값, 예 29 h · 21,900 h) | LID-INF-047 |
| Sample Processing (Upper) | 화면 4-3 | LID-EVT-057 |
| Sample Processing (Lower) | 화면 4-3 | LID-STA-059 |
| Sample Aliquoting (Upper) | 화면 4-3 | LID-STA-057 |
| Sample Aliquoting (Lower) | 화면 4-3 | LID-STA-058 |
| M9600 | 화면 4-3 | LID-EVT-058 |
| STARlet | 화면 4-3 | LID-EVT-059 |
| Sealer | 화면 4-3 | LID-INS-058 |
| No error events occurred. | 케이스 Case 1-1 | LID-INF-048 |
| © Seegene Inc. All rights reserved. | 페이지 아래 (모든 페이지) | LID-LOG-009 |
