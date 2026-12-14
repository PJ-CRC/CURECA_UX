---
cid: LI-STN-01-04
pair_cid: TI-STN-01-04
tl_relation: 기능 추가
title: Analyze Breakpoint
path: Setting > Policy Setting > Analyze Breakpoint
type: Popup
version: 2.0
date: 2026.06.15
author: BREX
client_mode: [Main Mode, Console Mode, MS Mode]
user_type: [Service, Admin]
policies: [POL-TST-003, POL-TST-004]
basis: 2026-12-08 12:50 · history 50aa4f4e5
basis_versions:
  rules: CURECA 작업규칙 @2026-12-07 13:28
  policy: 없음 (적용한 정책서 없음, 규칙 저장소 policy/ @2026-12-08 10:37)
  glossary: 없음 (적용한 기준데이터 없음, 규칙 저장소 glossary/ @2026-12-08 10:36)
  screens: 없음 (적용한 화면 정의서 없음, 규칙 저장소 screens/ @2026-12-08 11:33)
  common_ux: Common UX (common-ux/comm-index.md) @2026-12-07 16:09
source: tobe
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=5082-17
---
# LI-STN-01-04 Analyze Breakpoint

- T/L 차이: Popup 내용 같음. 버튼도 T · L 모두 [OK]
- 호출하는 화면: 없음 (2 [OK] 닫기)
- 호출되는 곳: [LI-STN-01] Policy Setting (3) Analyze Breakpoint
- 반영 대기 항목: `pending/open.md`에서 이 CID로 찾음
- 화면 변경 이력: `screen-history.md`의 이 CID 줄

## 디스크립션

**0  Analyze Breakpoint 화면**
- 정의
  - Cost Setting의 단가로 계산한 최적 Sample 수(Breakpoint)를 보여 주는 Popup
- User Type : Service, Admin
- L-IOS Client Mode : Main Mode, Console Mode, MS Mode

**1  Analyze Breakpoint**
- 정의 : L-IOS에서는 View 화면 제공
  - 세부 항목 설정의 경우 T-IOS 화면에서 가능 (only)
- 정책 참고 : POL-TST-004

**2  <span style="color:red">[OK]</span> 버튼**
- 동작
  - 선택 시 해당 Popup 닫힘
- 공통 UX 참고 : COMM-5-c, COMM-5-m

**3  <span style="color:red">Optimal samples count</span>**
- <span style="color:red">정의 : Cost Setting의 단가로 계산한 최적 Sample 수(Breakpoint) 노출</span>
- <span style="color:red">정책 참고 : POL-TST-003, POL-TST-004</span>

**4  <span style="color:red">Breakpoint 그래프</span>**
- <span style="color:red">정의 : Sample 수에 따른 High-throughput Extraction · Flexible Extraction의 Test당 비용과 Breakpoint 노출</span>
- <span style="color:red">노출 항목</span>
  - <span style="color:red">세로축 : Cost per test</span>
  - <span style="color:red">가로축 : Samples count</span>
  - <span style="color:red">범례 : High-throughput Extraction, Flexible Extraction</span>
  - <span style="color:red">Breakpoint 표시</span>
- <span style="color:red">정책 참고 : POL-TST-004</span>

**5  <span style="color:red">안내 문구</span>**
- <span style="color:red">정의 : Breakpoint 뜻, 추출 Module별 특징, Samples count 계산 기준 안내</span>

## 케이스

없음

## Alert · Confirm · Toast

| 디스크립션 번호 | 종류 (Alert / Confirm / Toast) | 코드 | 언제 | 버튼 동작 |
| --- | --- | --- | --- | --- |

## 화면 예시 글자

| 디스크립션 번호 | 요소 | 예시 값 | 기준 |
| --- | --- | --- | --- |
| 3 | Optimal samples count | 64 | 기존 원본 |
| 4 | 그래프 | 기존 원본 그래프 그대로 | 기존 원본 Policy Setting_asis LI-STN-01-04 `3543:522279` |
| 5 | 안내 문구 | 기존 원본 문구 (`increase` → `increases`) | 기존 원본 |

## 화면 표기 글자

| 화면 표기 글자 (영어) | 출처 | Language ID |
| --- | --- | --- |
| Analyze Breakpoint | 화면 제목 | LID-STN-144 |
| Optimal samples count | 화면 3 | LID-STN-160 |
| Cost per test | 화면 4 | LID-STN-161 |
| Breakpoint | 화면 4 | LID-STN-163 |
| Samples count | 화면 4 | LID-STN-162 |
| High-throughput Extraction | 화면 4 · 화면 5 | LID-EVT-051 |
| Flexible Extraction | 화면 4 · 화면 5 | LID-EVT-052 |
| Shows the sample count breakpoint for optimal device allocation. | 화면 5 | LID-STN-164 |
| Optimized for high-throughput testing. Provides relatively short TAT, but costs may increase with fewer samples. | 화면 5 | LID-STN-165 |
| Suitable for few samples with lower cost. However, TAT may increase as the number of samples increases. | 화면 5 | LID-STN-166 |
| * The samples count is calculated based on the cost values entered for each device. | 화면 5 | LID-STN-167 |
| OK | 화면 2 | LID-RUN-011 |
