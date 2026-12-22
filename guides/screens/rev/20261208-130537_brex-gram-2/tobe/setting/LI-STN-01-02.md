---
cid: LI-STN-01-02
pair_cid: TI-STN-01-02
tl_relation: 기능 추가
title: Extraction Module Usage Setting
path: Policy Setting > Extraction Module Usage Setting
type: Popup
version: 2.0
date: 2026.06.15
author: BREX
client_mode: [Main Mode, Console Mode, MS Mode]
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
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5082-16
---
# LI-STN-01-02 Extraction Module Usage Setting

- T/L 차이: L-IOS는 조회만 하고 [Close]만 있음. T-IOS(TI-STN-01-02)는 Checkbox 설정 · Alert 배너 · [Apply]가 있음
- 호출하는 화면: 없음 (2 [Close] 닫기)
- 호출되는 곳: [LI-STN-01] Policy Setting (2) Extraction Module Usage Setting [View]
- 반영 대기 항목: `pending/open.md`에서 이 CID로 찾음
- 화면 변경 이력: `screen-history.md`의 이 CID 줄

## 디스크립션

**0  Extraction Module Usage Setting 화면**
- 정의
  - 검사 항목마다 추출 Module(High-throughput Extraction · Flexible Extraction) 사용 가능 여부를 조회하는 Popup
- User Type : Service, Admin
- L-IOS Client Mode : Main Mode, Console Mode, MS Mode

**1  Extraction Module Usage Setting**
- 정의 : L-IOS에서는 View 화면 제공
  - 세부 항목 설정의 경우 T-IOS 화면에서 가능 (only)
- <span style="color:red">~~노출, 출력, 정렬 정의 T-IOS와 동일~~</span>
- <span style="color:red">노출 : Assay Pack에 따른 모든 검사 항목 코드 노출</span>
- <span style="color:red">출력 : 검사 항목 코드 출력</span>
- <span style="color:red">정렬 : Product Name 기준 오름차순 (COMM-4-b 정렬 정의에 따름)</span>
- <span style="color:red">Default</span>
  - <span style="color:red">Flexible Extraction : 모든 검사 항목 선택</span>
  - <span style="color:red">High-throughput Extraction : PB, Allplex HPV28, Allplex HPV HR, Anyplex II HPV HR, STI-12, STI-EA, GU, VS, CGMT, BV plus, STI-EAQ, STI-7e 미선택, 그 밖의 검사 항목 선택</span>
- 공통 UX 참고 : COMM-5-q
- 정책 참고 : POL-TST-005, POL-TST-010

**2  [Close] 버튼**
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
| 1 | 검사 항목 목록 (보이는 10행, 아래는 스크롤) | RP1 / RP2 / RP3 / PB / SARS2 / SC2FabR / RVM / GI-V / GI-B1 / GI-B2 | `glossary/test-items.csv` 30개 중 앞 10개 (기존 원본 `RP1A` · `Allplex_HPV28` 표기는 쓰지 않음) |
| 1 | Checkbox 선택 | High-throughput Extraction : PB만 미선택, 나머지 선택 / Flexible Extraction : 모두 선택 | `glossary/test-items.csv` M9600 · STARlet 칸 |
| 1 | 안내 문구 | Select the devices available for each test. At least one extraction device must be selected. Multiple selections are allowed. | 기존 원본 |

## 화면 표기 글자

| 화면 표기 글자 (영어) | 출처 | Language ID |
| --- | --- | --- |
| Extraction Module Usage Setting | 화면 제목 | LID-STN-109 |
| Extraction Module Availability | 화면 1 | LID-STN-489 |
| Product | 화면 1 | LID-RUN-023 |
| High-throughput Extraction | 화면 1 | LID-EVT-051 |
| Flexible Extraction | 화면 1 | LID-EVT-052 |
| Select the devices available for each test. At least one extraction device must be selected. Multiple selections are allowed. | 화면 1 | LID-STN-153 |
| Close | 화면 2 | LID-EVT-039 |
