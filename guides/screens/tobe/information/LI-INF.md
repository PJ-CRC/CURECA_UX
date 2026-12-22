---
cid: LI-INF
pair_cid: TI-INF
tl_relation: 동일
title: Program Info
path: Information > Program Info
type: Page
version: 1.0
date: 2026.06.15
author: 서보경
client_mode: [Main Mode, Console Mode, MS Mode]
user_type: [Service, Admin, User]
policies: []
basis: 2026-12-02 19:47 · history ce813e50c
basis_versions:
  rules: CURECA 작업규칙 @2026-12-02 19:20
  policy: CURECA 정책서 @2026-12-02 10:53
  glossary: 기준데이터 @2026-11-30 19:08
  screens: 화면 정의서 @2026-12-02 19:46
  common_ux: Common UX (common-ux/comm-index.md) @2026-12-02 19:42
source: tobe
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4788-15871
---
# LI-INF Program Info

- T/L 차이: TI-INF와 디스크립션이 같음(Popup CID만 TI · LI). LNB Information 하위 메뉴가 다름(L: Program Info, T: Run Report · Program Info · User Manual)
- 호출하는 화면: [LI-INF-01-P] Release Notes Popup ((3) → Popup), [LI-INF-02-P] Installation Information Popup ((4) → Popup)
- 호출되는 곳: LNB > Information > Program Info
- 반영 대기 항목: `pending/open.md`에서 이 CID로 찾음
- 화면 변경 이력: `screen-history.md`의 이 CID 줄

## 디스크립션

**0  Program Info 화면**
- 정의
  - <span style="color:red">CURECA</span> 프로그램 정보를 모아 표기하는 메뉴
- 진입 방법
  - <span style="color:red">LNB의 Information > Program Info를 통해 진입</span>
- User Type : Service, Admin, User
- L-IOS Client Mode : Main Mode, Console Mode, MS Mode

**1  로고 영역**
- CURECA 로고 표기

**2  버전**
- 현재 설치된 버전 표기

**3  [Release Notes] 버튼**
- 동작
  - 클릭 시 Release Notes Popup 노출 : LI-INF-01-P
- <span style="color:red">공통 UX 참고 : COMM-5-c</span>

**4  [Installation <span style="color:red">Information</span>] 버튼**
- 동작
  - 클릭 시 Installation <span style="color:red">Information</span> Popup 노출 : LI-INF-02-P
- <span style="color:red">공통 UX 참고 : COMM-5-c</span>

**5  Program Purpose**
- 프로그램 소개 영역으로 현재 화면기준으로 문구 적용

## 케이스

없음

## Alert · Confirm · Toast

| 디스크립션 번호 | 종류 (Alert / Confirm / Toast) | 코드 | 언제 | 버튼 동작 |
| --- | --- | --- | --- | --- |

## 화면 예시 글자

| 디스크립션 번호 | 요소 | 예시 값 | 기준 |
| --- | --- | --- | --- |
| 1 | 로고 | L-IOS (로고 아래 시스템 배지, LID-INF-050) | 기존 원본 LI-INF `3543:499930` |
| 2 | 버전 | V1.01.005 | 기존 원본 LI-INF `3543:499930` (Q1 답 다시 받음, 검토 질의 2, 2026-12-02) |
| 5 | Program Purpose 제목 · 부제 · 본문 | 기존 원본 3줄 그대로 | 기존 원본 LI-INF `3543:499930` |

## 화면 표기 글자

| 화면 표기 글자 (영어) | 출처 | Language ID |
| --- | --- | --- |
| Program Info | 화면 제목 | LID-INF-049 |
| Release Notes | 화면 3 | LID-INF-001 |
| Installation Information | 화면 4 | LID-INF-002 |
| Re-Architecting High-Multiplex Laboratories. | 화면 5 | LID-INF-003 |
| From managing instruments to operating a laboratory that runs itself. | 화면 5 | LID-INF-004 |
| CURECA™ establishes a new foundation for high-multiplex laboratories. Moving beyond conventional automation, it integrates Seegene’s advanced multiplex technology into a unified, modular system architecture. | 화면 5 본문 (1/3, 화면은 한 덩어리 글) | LID-INF-005 |
| By connecting sample preparation, extraction, and PCR into one seamless workflow, CURECA™ simplifies laboratory operation procedures while enabling scalable expansion through modular additions. | 화면 5 본문 (2/3, 화면은 한 덩어리 글) | LID-INF-006 |
| Designed for evolving laboratory demands, CURECA™ ensures rapid process optimization and sustainable long-term scalability. | 화면 5 본문 (3/3, 화면은 한 덩어리 글) | LID-INF-007 |
