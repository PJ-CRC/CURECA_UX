---
cid: TI-STN-01-03
pair_cid:
tl_relation: 단독
title: Comparison Simulation
path: Setting > Policy Setting > Comparison Simulation
type: Popup
version: 2.0
date: 2026.06.15
author: BREX
client_mode: []
user_type: [Service, Admin]
policies: [POL-TST-004]
basis: 2026-12-08 12:50 · history 50aa4f4e5
basis_versions:
  rules: CURECA 작업규칙 @2026-12-07 13:28
  policy: 없음 (적용한 정책서 없음, 규칙 저장소 policy/ @2026-12-08 10:37)
  glossary: 없음 (적용한 기준데이터 없음, 규칙 저장소 glossary/ @2026-12-08 10:36)
  screens: 없음 (적용한 화면 정의서 없음, 규칙 저장소 screens/ @2026-12-08 11:33)
  common_ux: Common UX (common-ux/comm-index.md) @2026-12-07 16:09
source: tobe
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5082-9
---
# TI-STN-01-03 Comparison Simulation

- T/L 차이: T-IOS 단독 Popup (IA에 L 짝 없음)
- 호출하는 화면: 없음 (4 [OK] 닫기)
- 호출되는 곳: [TI-STN-01] Policy Setting (4-1) [Compare]
- 반영 대기 항목: `pending/open.md`에서 이 CID로 찾음
- 화면 변경 이력: `screen-history.md`의 이 CID 줄

## 디스크립션

**0  Comparison Simulation 화면**
- 정의
  - 고른 날짜에 진행한 검사로 두 추출 장치 할당 정책의 Total Cost와 Total TAT를 비교해 보여 주는 Popup
- User Type : Service, Admin

**1  Simulation Type(Dropdown)**
- Default : Order Date
- 공통 UX 참고 : COMM-5-h

**1-1  Calendar**
- 동작
  - 일자 선택 & [적용] 버튼 선택 시 (2) · (3) 정보 업데이트
- 금일 일자로부터 최대 3개월 전 일자까지 선택 가능
- 금일 선택 시 해당 시점 조회된 검사 항목까지 산출
- 공통 UX 참고 : COMM-5-d
- 정책 참고 : POL-TST-004

**2  전체 Test/Sample 개수 및 검사 항목 코드**
- 노출 항목
  - (1-1) 해당 일자에 진행한 전체 Test/Sample 개수 및 검사 항목 코드 노출
  - <span style="color:red">해당 일자에 진행한 Test가 없으면 개수 · 검사 항목 코드 자리에 `-` 노출</span>
- 정책 참고 : POL-TST-004

**3  Cost or TAT 우선순위 정보**
- <span style="color:red">영역 제목 : Comparison</span>
- 노출 항목
  - (1-1) 해당 일자에 진행한 Test 중 Cost or TAT 우선순위에 따른 정보 노출
  - <span style="color:red">해당 일자에 진행한 Test가 없으면 Total Cost · Total TAT 값 자리에 `-` 노출</span>
- 정책 참고 : POL-TST-004

**4  [OK] 버튼**
- 동작
  - 선택 시 해당 Popup 닫힘
- 공통 UX 참고 : COMM-5-c, COMM-5-m

## 케이스

없음

## Alert · Confirm · Toast

| 디스크립션 번호 | 종류 (Alert / Confirm / Toast) | 코드 | 언제 | 버튼 동작 |
| --- | --- | --- | --- | --- |

## 화면 예시 글자

| 디스크립션 번호 | 요소 | 예시 값 | 기준 |
| --- | --- | --- | --- |
| 1 | Simulation Type | Order Date | 기존 원본 |
| 1-1 | 일자 | 2026-05-06 | 기존 원본 |
| 2 | 개수 | Total: 675 Tests / 225 Samples | 기존 원본 (`tests` · `samples` → `Tests` · `Samples`, 언어셋 DB 글자 · 요청자 확인 26) |
| 2 | 검사 항목 코드 10개 | RP1 / RP2 / RP3 / PB / GI-B1 / GI-B2 / GI-V / GI-P / Allplex HPV28 / STI-12 | 기존 원본 (`RB` → `PB`, `HPV28` → `Allplex HPV28`, `glossary/test-items.csv`) |
| 3 | Total Cost | 6,750 USD / 11,250 USD | 기존 원본 |
| 3 | Total TAT | 2h 10m / 50m | 기존 원본 |

## 화면 표기 글자

| 화면 표기 글자 (영어) | 출처 | Language ID |
| --- | --- | --- |
| Comparison Simulation | 화면 제목 | LID-STN-154 |
| Order Date | 화면 1 | LID-RUN-020 |
| Total | 화면 2 | LID-SPT-023 |
| Tests | 화면 2 (숫자와 따로, 675 Tests) | LID-STN-155 |
| Samples | 화면 2 (숫자와 따로, 225 Samples) | LID-SPT-001 |
| Product | 화면 2 | LID-RUN-023 |
| Prioritize Cost Reduction | 화면 3 | LID-STN-113 |
| Prioritize TAT Reduction | 화면 3 | LID-STN-117 |
| Total Cost | 화면 3 | LID-STN-158 |
| Comparison | 화면 3 (비교 영역 제목) | LID-STN-156 |
| Total TAT | 화면 3 | LID-STN-159 |
| Prioritize High-throughput Extraction for optimal number you entered or more samples; otherwise, prioritize Flexible Extraction. | 화면 3 | LID-STN-114 |
| Minimize turnaround time by prioritizing High-throughput Extraction | 화면 3 | LID-STN-118 |
| OK | 화면 4 | LID-RUN-011 |
