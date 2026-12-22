---
cid: LI-INF-02-P
pair_cid: TI-INF-02-P
tl_relation: 동일
title: Installation Information Popup
path: Information > Program Info > Installation Information
type: Popup
version: 2.0
date: 2026.06.15
author: 서보경
client_mode: [Main Mode, Console Mode, MS Mode]
user_type: [Service, Admin, User]
policies: [POL-COM-004]
basis: 2026-12-02 19:47 · history ce813e50c
basis_versions:
  rules: CURECA 작업규칙 @2026-12-02 19:20
  policy: CURECA 정책서 @2026-12-02 10:53
  glossary: 기준데이터 @2026-11-30 19:08
  screens: 화면 정의서 @2026-12-02 19:46
  common_ux: Common UX (common-ux/comm-index.md) @2026-12-02 19:42
source: tobe
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4788-15873
---
# LI-INF-02-P Installation Information Popup

- T/L 차이: TI-INF-02-P와 화면 · 디스크립션이 같음
- 호출하는 화면: 없음
- 호출되는 곳: [LI-INF] Program Info (4) [Installation Information] 버튼
- 반영 대기 항목: `pending/open.md`에서 이 CID로 찾음
- 화면 변경 이력: `screen-history.md`의 이 CID 줄

## 디스크립션

**0  Installation <span style="color:red">Information</span> Popup**
- 정의
  - 설치된 상세 내역을 확인할 수 있는 Popup
- 진입 방법
  - <span style="color:red">Program Info</span> 내 [Installation <span style="color:red">Information</span>] 버튼을 통해 진입
- User Type : Service, Admin, User
- L-IOS Client Mode : Main Mode, Console Mode, MS Mode
- <span style="color:red">공통 UX 참고 : COMM-5-m(1/4)</span>

**1  Date/Time**
- 설치 일시 또는 업데이트 했을 경우, 최신 업데이트일시 표기
- <span style="color:red">표기 : YYYY-MM-DD hh:mm</span>
- <span style="color:red">공통 UX 참고 : COMM-4-a(1/4)</span>

**2  Version**
- 현재 설치된(또는 업데이트한) 버전 표기

**3  Language**
- 최초 설치 시 선택한 언어 표기
- <span style="color:red">표기 : 언어 이름 (Deutsch, English, Español, Français, Italiano, Português, 한국어)</span>
- <span style="color:red">정책 참고 : POL-COM-004</span>

**4  Data <span style="color:red">Reset</span>**
- 최초 설치 시, 데이터 초기화 여부에 Y/N 선택한 정보 표기

**<span style="color:red">5  [X] 버튼</span>**
- <span style="color:red">동작</span>
  - <span style="color:red">클릭 시 Popup 닫힘</span>

**<span style="color:red">6  [OK] 버튼</span>**
- <span style="color:red">동작</span>
  - <span style="color:red">클릭 시 Popup 닫힘</span>

## 케이스

없음

## Alert · Confirm · Toast

| 디스크립션 번호 | 종류 (Alert / Confirm / Toast) | 코드 | 언제 | 버튼 동작 |
| --- | --- | --- | --- | --- |

## 화면 예시 글자

| 디스크립션 번호 | 요소 | 예시 값 | 기준 |
| --- | --- | --- | --- |
| 1 | Date/Time 값 | 2026-04-05 11:22 | 기존 원본 LI-INF-02-P `3543:500004` 값을 COMM-4-a(1/4) `YYYY-MM-DD hh:mm`으로 |
| 2 | Version 값 | V1.01.005 | 기존 원본 LI-INF-02-P `3543:500004` |
| 3 | Language 값 | English | 기존 원본 LI-INF-02-P `3543:500004`, POL-COM-004 언어 이름 |
| 4 | Data Reset 값 | Y | 기존 원본 LI-INF-02-P `3543:500004` |

## 화면 표기 글자

| 화면 표기 글자 (영어) | 출처 | Language ID |
| --- | --- | --- |
| Installation Information | 화면 제목 | LID-INF-002 |
| Date/Time | 화면 1 | LID-IVT-040 |
| Version | 화면 2 | LID-INF-008 |
| Language | 화면 3 | LID-STN-170 |
| Data Reset | 화면 4 | LID-INF-009 |
| OK | 화면 6 | LID-RUN-011 |
| Y | 화면 4 값 | LID-INF-010 |
| N | 디스크립션 4 값 | LID-INF-011 |
