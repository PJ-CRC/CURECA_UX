---
cid: TI-TMG-02
pair_cid: LI-TMG-02
tl_relation: 동일
title: Test Status
path: Test Management > Test Status
type: Page
version: 2.1.14
date: 2026.10.30
author: 정다예
client_mode: []
user_type: [Service, Admin, User]
policies: [POL-SMP-001, POL-SMP-002, POL-SMP-004, POL-SMP-005, POL-SMP-008, POL-SMP-009]
basis: 2026-12-02 11:47 · history eb3671e3d
basis_versions:
  rules: CURECA 작업규칙 @2026-12-02 11:03
  policy: CURECA 정책서 @2026-12-02 10:53
  glossary: 기준데이터 @2026-11-30 19:08
  screens: 화면 정의서 @2026-12-02 11:46
  common_ux: Common UX (common-ux/comm-index.md) @2026-12-02 09:09
source: tobe
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4478-26062
---
# TI-TMG-02 Test Status

- T/L 차이: 디스크립션 같음. 화면 글자는 GNB · LNB와 Batch 카드 순서만 다름
- 호출하는 화면: 없음
- 호출되는 곳: LNB > Test Management > Test Status, [TI-DAS] Dashboard (3) Test Status 영역 [+More]
- 반영 대기 항목: `pending/open.md`에서 이 CID로 찾음
- 화면 변경 이력: `screen-history.md`의 이 CID 줄

## 디스크립션

**0  Test Status 화면**
- 정의
  - Batch(Run)별 및 단계별 실시간 검사 현황 정보
  - 현재 장비 내 활성화된(In-progress) 검사 기준 데이터 노출
- User Type : Service, Admin, User

**1  <span style="color:red">장비 통합 상태</span> 정보**
- 현재 CURECA <span style="color:red">장비 통합 상태</span> 정보 노출
- 장비의 실시간 상태 값에 따라 하위 정보 동적 노출
  - Running : 모든 데이터 노출
  - Not Initialized / Ready : 데이터가 없는 경우, 해당 영역은 '-'로 표기
  - <span style="color:red">Initializing : Not Initialized / Ready와 같음</span>
  - <span style="color:red">Partial Running</span> / Error : Error 상태 장비가 포함된 Batch 카드에 한하여 에러 발생 시점의 수치 및 상태 멈춤
  - <span style="color:red">Paused : Partial Running / Error와 같음 (멈춘 Module이 포함된 Batch 카드만 그 시점 수치 및 상태 멈춤)</span>
  - <span style="color:red">Stopping : Run Stop 시점의 수치 및 상태 멈춤</span>
- 공통 UX 참고 : COMM-4-a
- 케이스 참고 : <span style="color:red">TI-TMG-02/Case</span> > Case 2

**2  전체 검사 현황 요약 정보 영역**
- 정의
  - Batch별 검사 데이터를 합산하여 요약 정보 제공

**2-1  전체 Batch 기본 정보 영역**
- 노출 항목
  - Total Batches : 하단 Batch List에 노출되고 있는 Batch 개수
  - <span style="color:red">전체 Batch 기준 검사 진행률 / 표기 : {n}%</span>
  - Remaining Time : 전체 Batch 기준 잔여 검사 시간 / <span style="color:red">표기 : hh:mm</span>
  - <span style="color:red">Elapsed</span> : 전체 Batch 기준 누적 검사 시간 / <span style="color:red">표기 : {h} h {m} m (시간이 0이면 {m} m)</span>
  - <span style="color:red">Estimated Total</span> : 전체 Batch 기준 총 예상 소요 시간 / <span style="color:red">표기 : {h} h {m} m (시간이 0이면 {m} m)</span>

**2-2  전체 Product 검사 상태별 현황 정보 영역**
- 정의
  - 전체 Batch 내 검사 대상(Product)의 상태별 합계 수량 카운팅
- 노출 항목
  - <span style="color:red">Processed : 검사가 종료된 Product 수량</span>
  - <span style="color:red">Total : 검사 대상 Product 수량</span>
  - <span style="color:red">STAT : Total 가운데 응급 상태 Product 수량 (Total 뒤에 표기)</span>
  - Completed : 검사 완료(성공)된 Product 수량
  - Failed : 검사 실패된 Product 수량
  - Not Tested : 검사 진행 불가 Product 수량
- 정책 참고 : POL-SMP-001, POL-SMP-005, POL-SMP-008

**2-3  검사 단계별 검사 현황 정보 영역**
- 노출 항목
  - <span style="color:red">검사 단계별 진행률 / 표기 : {n}%</span>
    - ((정상 완료 검사 수량 + 실패 검사 수량) ÷ 총 검사 수량) x 100
  - Running : 현재 단계에서 검사 진행 중인 Product 수량
  - Completed : 현재 단계에서 검사 완료(성공)된 Product 수량
  - Failed : 현재 단계에서 검사 실패된 Product 수량
- 정책
  - 검사 단계별 검사 진행률의 경우 앞선 단계에서 Failed나 Not Tested 발생 시 분모에서 차감하는 로직으로 적용
- 정책 참고 : POL-SMP-009

**3  Batch List 정보 영역**
- 동작
  - 생성 : 장비가 Running 상태 시작 시점부터 Ready 상태 도달 전까지의 Batch 카드 누적 노출
  - 초기화 : 장비가 다음 Running 상태 시작 시 기존 카드 리스트 초기화 후 신규 데이터 적재
  - Batch 카드가 콘텐츠 영역을 초과할 경우, 해당 영역 내 우측 세로 스크롤 생성
  - Batch 카드가 3개 이상 생성될 경우, 앵커 노출
- 정렬
  - Default : <span style="color:red">Start</span> 기준 최신순(내림차순)
  - 단, 배치가 종료될 경우 맨 하단으로 카드 이동
    - (<span style="color:red">End</span> 기준 최신순)
- 정책 참고 : POL-SMP-004
- 케이스 참고 : <span style="color:red">TI-TMG-02/Case</span> > Case 3
- 케이스 참고 : <span style="color:red">TI-TMG-02/Case</span> > Case 4

**3-1  Batch 기본 정보 영역**
- 노출 항목
  - Batch ID : 배치 생성 시 시스템에서 자동 부여되는 고유 식별자
  - <span style="color:red">Start</span> : Run 또는 Quick Start를 통해 Run Start를 요청한 시점
  - <span style="color:red">End</span> : Batch에 포함된 Sample 중, 최종 Sample의 검사 결과가 <span style="color:red">D.A PC</span> 시스템으로부터 수신 완료된 시점
  - <span style="color:red">해당 Batch 기준 검사 진행률 / 표기 : {n}%</span>
  - <span style="color:red">Remaining</span> : 해당 Batch 기준 잔여 검사 시간 / <span style="color:red">표기 : {h} h {m} m (시간이 0이면 {m} m)</span>
  - <span style="color:red">Elapsed</span> : 해당 Batch 기준 누적 검사 시간 / <span style="color:red">표기 : {h} h {m} m (시간이 0이면 {m} m)</span>
  - <span style="color:red">Estimated Total</span> : 해당 Batch 기준 총 예상 소요 시간 / <span style="color:red">표기 : {h} h {m} m (시간이 0이면 {m} m)</span>
- 정책 참고 : POL-SMP-002, POL-SMP-004

**3-2  Product 검사 상태별 현황 정보 영역**
- 정의
  - Batch 내 검사 대상(Product)의 상태별 수량 카운팅
- 노출 항목
  - <span style="color:red">Processed : 검사가 종료된 Product 수량</span>
  - <span style="color:red">Total : 검사 대상 Product 수량</span>
  - <span style="color:red">STAT : Total 가운데 응급 상태 Product 수량 (Total 뒤에 표기)</span>
  - Completed : 검사 완료(성공)된 Product 수량
  - Failed : 검사 실패된 Product 수량
  - Not Tested : 검사 진행 불가 Product 수량
- 정책 참고 : POL-SMP-001, POL-SMP-005, POL-SMP-008
- 케이스 참고 : <span style="color:red">TI-TMG-02/Case</span> > Case 1

**3-3  검사 단계별 검사 현황 정보 영역**
- 노출 항목
  - <span style="color:red">검사 단계별 진행률 / 표기 : {n}%</span>
    - ((정상 완료 검사 수량 + 실패 검사 수량) ÷ 총 검사 수량) x 100
  - Running : 현재 단계에서 검사 진행 중인 Product 수량
  - Completed : 현재 단계에서 검사 완료(성공)된 Product 수량
  - Failed : 현재 단계에서 검사 실패된 Product 수량
- 정책
  - 검사 단계별 검사 진행률의 경우 앞선 단계에서 Failed나 Not Tested 발생 시 분모에서 차감하는 로직으로 적용
- 정책 참고 : POL-SMP-009

## 케이스

### Case 1. Test 상태별 데이터 노출 예시

- 디스크립션 번호 : 3, 3-1, 3-2
- 근거 (기존 원본 / 디스크립션 조건 / 요청자) : 기존 원본
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -

#### 1-1. 검사 완료 상태

- 검사 단위의 모든 Sample 검사가 완료되어 <span style="color:red">Start와 End</span> 노출
- 현재 장비에 진행되고 있는 모든 검사 완료 후 <span style="color:red">장비가 Ready 상태가 되어도 노출, 다음 Running 시작 시 사라짐</span>

#### 1-2. 검사 진행 중 상태

- 검사 시작은 되었지만 아직 완료되지 않은 상태로 <span style="color:red">Start만</span> 노출
- 검사 단계별 현재 배치에서 검사 완료한 검사단위 Sample 수 및 백분율 누적 수치 노출
- 특정 검사 단계에서 Failed된 검사가 있을 경우 다음 단계의 백분율 계산 시 분모에서 제외

### Case 2. 장비 미구동 시 데이터 노출 예시

- 디스크립션 번호 : 1
- 근거 (기존 원본 / 디스크립션 조건 / 요청자) : 기존 원본
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -

#### 2-1. 시스템 진입 후 최초 Initializing 직후 Ready 상태일 경우

#### 2-2. Not Initialized 상태일 경우

### Case 3. Batch 카드 3개 이상 생성 시

- 디스크립션 번호 : 3
- 근거 (기존 원본 / 디스크립션 조건 / 요청자) : 기존 원본
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -

#### 3-1. Batch List 내 카드가 3개 이상

- 1. 배치 리스트 앵커 내비게이션
  - 노출 조건 : Batch List 내 카드가 3개 이상 생성될 경우 노출
  - <span style="color:red">탭 이름 : 해당 Batch의 Batch ID (Batch List 카드 순서와 같음)</span>
  - 동작 : 각 Batch 탭 클릭 시, 하단 대용량 리스트 내 해당 Batch 구간으로 화면이 즉시 스크롤 이동
  - 사용자가 마우스 휠이나 터치로 하단 리스트를 직접 스크롤할 때, 현재 화면에 노출 중인 Batch 구간에 맞춰 상단 Batch 탭의 활성화 상태가 동적으로 실시간 연동

### Case 4. 모든 Batch 완료 후 초기화 전

- 디스크립션 번호 : 3
- 근거 (기존 원본 / 디스크립션 조건 / 요청자) : 기존 원본
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -

#### 4-1. 모든 Batch 완료 뒤 다음 Running 전

- 장비가 Running 상태 시작 시점부터 Ready 상태 도달 전까지의 Batch 카드 누적 노출
- 장비가 다음 Running 상태가 되기 전까지 이전 배치 카드가 완료되어있는 상태 화면 노출

## Alert · Confirm · Toast

| 디스크립션 번호 | 종류 (Alert / Confirm / Toast) | 코드 | 언제 | 버튼 동작 |
| --- | --- | --- | --- | --- |
| (없음) | | | | |

## 화면 예시 글자

| 디스크립션 번호 | 요소 | 예시 값 | 기준 |
| --- | --- | --- | --- |
| 1 | 장비 통합 상태 | Running | `glossary/status-values.csv` 장비 통합 상태, 기존 원본 (3543:120734) |
| 2-1 · 2-2 · 2-3 | 전체 요약 | 기존 원본 그대로 (Total Batches 3 · Remaining Time 07:04 · 57% · 7 h 51 m · 14 h 55 m · Processed 2,011 · Total 3,721 STAT 96 · Completed 1,532 · Failed 42 · Not Tested 437, 단계 5개 값, 단계 이름 앞 번호 1 ~ 5). Tobe · UI 문구 대조 (2026-12-11): 콜론 · 괄호 빼기, Processed · Total 칸 나눔, 시간 값 `{h} h {m} m` 꼴 (시간이 0이면 `{m} m`) (UI 기준) | 기존 원본 (3543:120734). 단계 이름 `glossary/test-stages.csv` |
| 3 · 3-1 · 3-2 · 3-3 | Batch 카드 | 기존 원본 3행 그대로 (BAT-2026-0901-001 · 002 · 003 순서). 003 카드 Completed 1532 → 1,532. 시간 값 `n hr n min` → `00h 00m` 꼴 (요청자 확인 16), 항목명 Remaining Time → Remaining (검토 질의 1). Tobe · UI 문구 대조 (2026-12-11): Start · End, Progress 라벨 뺌, Processed · Total 칸 나눔, 시간 값 `{h} h {m} m` 꼴 (시간이 0이면 `{m} m`), Running n (콜론 없음) (UI 기준) | 기존 원본 (3543:120734) |
| Case 1 ~ 4 | 케이스 조각 | 기존 원본 그대로. Not tested → Not Tested, Completed 1532 → 1,532, Elapsed Time → Elapsed, Estimated Total Time → Estimated Total, 시간 값 `n hr n min` → `00h 00m` 꼴 (요청자 확인 16), Case 2 빈 시간 값 `- min` → `-` (요청자 확인 19), Batch 카드 Remaining Time → Remaining (검토 질의 1). Tobe · UI 문구 대조 (2026-12-11): Case 2 빈 값 Remaining Time `-:-` · Elapsed · Estimated Total `- m` · 단계 `-%`, Case 3 Batch 탭 Batch(n) → Batch ID (UI 기준) | 기존 원본 (3543:119292) |

## 화면 표기 글자

| 화면 표기 글자 (영어) | 출처 | Language ID |
| --- | --- | --- |
| Test Status | 화면 제목 | LID-TMG-022 |
| Running | 화면 1 (상태값) | LID-DAS-023 |
| Running | 화면 2-3 · 3-3 | LID-TMG-038 |
| Ready | 케이스 Case 2-1 · Case 4 (상태값) | LID-DAS-022 |
| Not Initialized | 케이스 Case 2-2 (상태값) | LID-DAS-020 |
| Total Batches | 화면 2-1 | LID-TMG-023 |
| Remaining Time | 화면 2-1 | LID-TMG-024 |
| Remaining | 화면 3-1 · 케이스 Case 1 · 3 · 4 | LID-TMG-025 |
| Elapsed | 화면 2-1 · 3-1 | LID-TMG-026 |
| Estimated Total | 화면 2-1 · 3-1 | LID-TMG-027 |
| Processed | 화면 2-2 · 3-2 | LID-DAS-017 |
| Total | 화면 2-2 · 3-2 | LID-SPT-023 |
| STAT | 화면 2-2 · 3-2 | LID-RUN-024 |
| Completed | 화면 2-2 · 2-3 · 3-2 · 3-3 | LID-TMG-039 |
| Failed | 화면 2-2 · 2-3 · 3-2 · 3-3 | LID-DAS-018 |
| Not Tested | 화면 2-2 · 3-2 · 케이스 Case 1 · 2 · 3 · 4 | LID-DAS-019 |
| Sample Preparation | 화면 2-3 · 3-3 | LID-SPT-024 |
| Nucleic Acid Extraction | 화면 2-3 · 3-3 | LID-SPT-025 |
| PCR Setup | 화면 2-3 · 3-3 | LID-SPT-026 |
| Plate Sealing | 화면 2-3 · 3-3 | LID-SPT-032 |
| PCR | 화면 2-3 · 3-3 | LID-SPT-033 |
| Batch List | 화면 3 | LID-TMG-030 |
| Start | 화면 3-1 | LID-TMG-032 |
| End | 화면 3-1 | LID-TMG-033 |
| {h} h {m} m | 화면 2-1 · 3-1 (시간 값 꼴, 시간이 0이면 {m} m) | LID-TMG-028 |
| There are no tests in progress. | 케이스 Case 2 | LID-TMG-034 |
