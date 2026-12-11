---
cid: TI-ADS-P
pair_cid:
tl_relation: 단독   # 동일 | 권한 차이 | 기능 추가 | 단독
title: Edit Display Name Popup
path: Dashboard(All) > Edit Display Name Popup
type: Popup
version: 2.1.14
date: 2026.10.30
author: 서보경
client_mode: []
user_type: [Service, Admin, User]
policies: [POL-COM-005]
basis: 2026-12-03 13:41 · history 94354f3bb
basis_versions:
  rules: CURECA 작업규칙 @2026-12-02 22:04
  policy: CURECA 정책서 @2026-12-03 10:57
  glossary: 기준데이터 @2026-12-03 13:30
  screens: 화면 정의서 @2026-12-03 13:38
  common_ux: Common UX (common-ux/comm-index.md) @2026-12-02 21:47
source: tobe
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4902-7
---
# TI-ADS-P Edit Display Name Popup

- T/L 차이: T-IOS 단독 화면 (IA에 L 짝 없음)
- 호출하는 화면: 없음
- 호출되는 곳: [TI-ADS] Dashboard(All) (3) Display Name 수정 아이콘
- 반영 대기 항목: `pending/open.md`에서 이 CID로 찾음
- 화면 변경 이력: `screen-history.md`의 이 CID 줄

## 디스크립션

**0  메뉴**
- CURECA 통합 장비의 표기명을 수정하는 Popup
- User Type : Service, Admin, User
- 공통 UX 참고 : COMM-5-m

**1  Display Name 필드**
- 최대 30자까지 입력 가능
- 비우고 저장하면 Display Name을 지우고 CURECA (Index)로 노출
- 공통 UX 참고 : COMM-5-t
- 정책 참고 : POL-COM-005

**2  [Cancel] 버튼**
- 클릭 시, 해당 Popup 닫히며, 변경사항 저장되지 않음.

**3  [Save] 버튼**
- 변경된 내역 저장되며, Popup 닫힘

## 케이스

없음 (`Dashboard-all_asis` 페이지에 TI-ADS-P 케이스 프레임 없음)

## Alert · Confirm · Toast

| 디스크립션 번호 | 종류 (Alert / Confirm / Toast) | 코드 | 언제 | 버튼 동작 |
| --- | --- | --- | --- | --- |
| - | - | 없음 | - | - |

## 화면 예시 글자

| 디스크립션 번호 | 요소 | 예시 값 | 기준 |
| --- | --- | --- | --- |
| 1 | Display Name 입력값 | CURECA 1, Main building 2F | 기존 원본 그대로 (`Dashboard-all_asis` TI-ADS-P 3543:39234) |
| 1 | 글자 수 표시 | 26 / 30 | 반영 대기 TI-ADS-P-R03 (입력값 26자, 기존 0 / 30) |

## 화면 표기 글자

| 화면 표기 글자 (영어) | 출처 | Language ID |
| --- | --- | --- |
| Edit Display Name | 화면 제목 | LID-DAS-032 |
| Change how this instrument appears on your dashboard. | 화면 안내 문구 | LID-DAS-034 |
| Display Name | 화면 1 | LID-DAS-033 |
| Cancel | 화면 2 | LID-STN-021 |
| Save | 화면 3 | LID-STN-022 |
