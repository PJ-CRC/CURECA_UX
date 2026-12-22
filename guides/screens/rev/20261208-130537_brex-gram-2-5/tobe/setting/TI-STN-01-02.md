---
cid: TI-STN-01-02
pair_cid: LI-STN-01-02
tl_relation: 기능 추가
title: Extraction Module Usage Setting
path: Policy Setting > Extraction Module Usage Setting
type: Popup
version: 2.0
date: 2026.06.15
author: BREX
client_mode: []
user_type: [Service, Admin]
policies: [POL-TST-005, POL-TST-010]
basis: 2026-12-08 12:50 · history 50aa4f4e5
basis_versions:
  rules: CURECA 작업규칙 @2026-12-07 13:28
  policy: 없음 (적용한 정책서 없음, 규칙 저장소 policy/ @2026-12-08 10:37)
  glossary: 없음 (적용한 기준데이터 없음, 규칙 저장소 glossary/ @2026-12-08 10:36)
  screens: 없음 (적용한 화면 정의서 없음, 규칙 저장소 screens/ @2026-12-08 11:33)
  common_ux: Common UX (common-ux/comm-index.md) @2026-12-07 16:09
source: tobe
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5082-8
---
# TI-STN-01-02 Extraction Module Usage Setting

- T/L 차이: T-IOS는 Checkbox로 설정하고 [Close] | [Apply]. L-IOS(LI-STN-01-02)는 조회만 하고 [Close]만 있음
- 호출하는 화면: Confirm_010 (2 [Apply])
- 호출되는 곳: [TI-STN-01] Policy Setting (3) Extraction Module Usage Setting [Setting]
- 반영 대기 항목: `pending/open.md`에서 이 CID로 찾음
- 화면 변경 이력: `screen-history.md`의 이 CID 줄

## 디스크립션

**0  Extraction Module Usage Setting 화면**
- 정의
  - 검사 항목마다 추출 Module(High-throughput Extraction · Flexible Extraction) 사용 가능 여부를 설정하는 Popup
- User Type : Service, Admin

**1  추출 장치별 사용 가능 여부**
- 정의 : Module 중 최소 1개 필수 선택
- 노출 : Assay Pack에 따른 모든 검사 항목 코드 노출
- 출력 : 검사 항목 코드 출력
- 정렬 : Product Name 기준 오름차순 (COMM-4-b 정렬 정의에 따름)
- <span style="color:red">Default</span>
  - <span style="color:red">Flexible Extraction : 모든 검사 항목 선택</span>
  - <span style="color:red">High-throughput Extraction : PB, Allplex HPV28, Allplex HPV HR, Anyplex II HPV HR, STI-12, STI-EA, GU, VS, CGMT, BV plus, STI-EAQ, STI-7e 미선택, 그 밖의 검사 항목 선택</span>
- 모든 Checkbox 해제 시
  - 마지막 선택 해제한 Checkbox 유지
  - (1-1) <span style="color:red">~~얼럿 배너~~ Alert 배너</span> 노출
- 공통 UX 참고 : COMM-5-q
- 정책 참고 : POL-TST-005, POL-TST-010
- 케이스 참고 : TI-STN-01-02/Case > Case 1, TI-STN-01-02/Case > Case 2

**1-1  <span style="color:red">~~얼럿 배너~~ Alert 배너</span>**
- Default : 미노출
- 노출 시 Popup 닫기 전까지 노출 고정
- 공통 UX 참고 : COMM-5-i
- 정책 참고 : POL-TST-005

**2  기능 버튼**
- [Close] 버튼
  - 선택 시 해당 Popup 닫힘
- [Apply] 버튼
  - Default : 비활성화
  - 활성화 조건 : 값 변경 & 추출 장치 중 1개 이상 선택 시 활성화
    - 값 수정 후 최종 데이터가 기존 값과 동일하더라도 활성화 유지
  - 선택 시 Confirm 노출 : Confirm_010
- 공통 UX 참고 : COMM-5-c, COMM-5-m

## 케이스

### Case 1. 추출 장치별 사용 가능 여부_Checkbox 해제 Case

- 디스크립션 번호 : 1, 1-1
- 근거 (기존 원본 / 디스크립션 조건 / 요청자) : 기존 원본
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -

#### 1-1. (1) STI-12 Checkbox 모두 해제 시

- (1-1) 마지막 선택 해제한 Checkbox 유지
- (1-2) Alert 배너 노출

### Case 2. M9600 / STARlet에 따른 Default 시약 Setting 정의

- 디스크립션 번호 : 1
- 근거 (기존 원본 / 디스크립션 조건 / 요청자) : 기존 원본
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -

#### 2-1. 추출 Module Default

- 아래 표에서 추출 Module이 X인 경우, 추출 장치별 사용 가능 여부가 비활성화(Default)를 의미함

## Alert · Confirm · Toast

| 디스크립션 번호 | 종류 (Alert / Confirm / Toast) | 코드 | 언제 | 버튼 동작 |
| --- | --- | --- | --- | --- |
| 2 | Confirm | Confirm_010 | [Apply] 선택 시 | OK 선택 시 → 데이터 저장 & Alert_017 노출 / Close 선택 시 → 해당 Alert 닫힘 |

## 화면 예시 글자

| 디스크립션 번호 | 요소 | 예시 값 | 기준 |
| --- | --- | --- | --- |
| 1 | 검사 항목 목록 (보이는 10행, 아래는 스크롤) | RP1 / RP2 / RP3 / PB / SARS2 / SC2FabR / RVM / GI-V / GI-B1 / GI-B2 | `glossary/test-items.csv` 30개 중 앞 10개 (기존 원본도 10행 + 스크롤 막대) |
| 1 | Checkbox 선택 | High-throughput Extraction : PB만 미선택, 나머지 선택 / Flexible Extraction : 모두 선택 | `glossary/test-items.csv` M9600 · STARlet 칸 |
| 1-1 | Alert 배너 문구 | Select the devices available for each test. At least one extraction device must be selected. Multiple selections are allowed. | 기존 원본 |
| Case 1 | 검사 항목 목록 | RP1 / RP2 / RP3 / PB / GI-V / GI-B1 / GI-B2 / GI-P / Allplex HPV28 / STI-12 | 기존 원본 TI-STN-01-02 / 세부정의 `3543:523431`, `glossary/test-items.csv` UI 표기 |

## 화면 표기 글자

| 화면 표기 글자 (영어) | 출처 | Language ID |
| --- | --- | --- |
| Extraction Module Usage Setting | 화면 제목 · 케이스 Case 1-1 | LID-STN-109 |
| Extraction Module Availability | 화면 1 · 케이스 Case 1-1 | LID-STN-489 |
| Product | 화면 1 · 케이스 Case 1-1 | LID-RUN-023 |
| High-throughput Extraction | 화면 1 · 케이스 Case 1-1 | LID-EVT-051 |
| Flexible Extraction | 화면 1 · 케이스 Case 1-1 | LID-EVT-052 |
| Select the devices available for each test. At least one extraction device must be selected. Multiple selections are allowed. | 화면 1-1 · 케이스 Case 1-1 | LID-STN-153 |
| Close | 화면 2 · 케이스 Case 1-1 | LID-EVT-039 |
| Apply | 화면 2 · 케이스 Case 1-1 | LID-STN-020 |
