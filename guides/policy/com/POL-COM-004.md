---
id: POL-COM-004
title: 운영 언어
summary: 이번 버전은 영어, 한국어, 독일어, 포르투갈어, 스페인어, 이탈리아어, 프랑스어 7개 언어로 운영하며 L-IOS는 System Setting, T-IOS는 Profile > General의 Language에서 고름
domain: COM
menus: [Setting, Profile]
cids: [TI-STN-02, LI-STN-02, TI-CPW-01-P]
status: 확정
version:
date: 2026-11-04
sources: [정책서_2026.08.28 > 공통 > 2-1) 운영 언어, old-rules/language-set.md, 2026-11-02 사용자 확인, 2026-11-04 사용자 결정 (독일어 포함 7개)]
provisional: []
alerts: [Confirm_032]
data: [language-set/]
replaced_by:
---
# POL-COM-004 운영 언어

## 정의

- 제공 언어 7개: 영어, 한국어, 독일어, 포르투갈어, 스페인어, 이탈리아어, 프랑스어 (`old-rules/language-set.md` 1절)

## 규칙

1. 이번 버전은 7개 언어로 운영함.
2. L-IOS는 System Setting의 Language에서, T-IOS는 Profile > General의 Language에서 고르며 기본값은 English임. Language 목록은 7개 언어를 그 언어 이름(Deutsch, English, Español, Français, Italiano, Português, 한국어)으로 오름차순으로 보여 줌.
3. 화면 문구는 언어셋(`language-set/`)의 7개 언어 문구를 씀. 화면 설계는 영어로 하고, 가장 긴 언어 기준의 화면을 함께 만듦 (`old-rules/language-set.md`).
4. 화면설계서의 디스크립션에는 다국어 관련 내용(문구별 언어셋 ID, 가장 긴 언어, 언어에 따라 바뀌는 날짜·숫자 표기가 있으면 그 규칙)을 함께 적음.
5. L-IOS의 Language는 그 PC에 설치된 L-IOS 프로그램에만 적용하며, 같은 장비에 연결된 다른 PC(L-IOS Client Mode별 PC)는 PC마다 따로 설정함. [Save] 뒤 L-IOS 프로그램을 다시 시작해야 적용하고, 저장하면 Confirm_032로 지금 다시 시작할지 물음 (DS-0020).
6. T-IOS의 Language는 로그인한 계정의 T-IOS에만 적용하며, [Save]로 저장하면 바로 적용함. 같은 계정의 L-IOS에는 적용하지 않음 (DS-0046).

## 예외

없음

## 근거

- 정책서_2026.08.28 "현재 버전에서는 영문 단일 언어로 운영"은 처음 버전 기준. 이번 버전은 다국어로 바뀜 (2026-11-02 사용자 확인). 처음에는 6개(독일어 없음)로 적었으나 언어셋에 독일어가 있어 확인한 결과 독일어를 포함한 7개로 정정 (2026-11-04 사용자 결정)
- System Setting 화면(TI-STN-02, LI-STN-02)의 "현재 기준, English만 제공"은 고칠 대상 → LI-STN-02에 7개 언어 반영, TI-STN-02는 Language 없음 (2026-11-30, 작업 20261130-서보경-system-setting)

## 변경 이력

| 버전 | 날짜 | 내용 | 근거 (PD, PV, CR, ADR) |
| --- | --- | --- | --- |
| | 2026-11-02 | 최초 작성 (이전 ID: 팀원 POL-CMN-03) | |
| | 2026-11-04 | 제공 언어를 6개에서 7개로 정정 (독일어 추가). 반영 대기: TI-STN-02-R10, LI-STN-02-R10 | 2026-11-04 사용자 결정 |
| | 2026-11-30 | 규칙 2에 Language 목록(7개 언어 이름 · 오름차순) 더함, 규칙 5 더함: L-IOS Language는 그 PC에만 적용, [Save] 뒤 다시 시작해야 적용(Confirm_032) | DS-0020 (2026-11-30, 서보경), 작업 20261130-서보경-system-setting |
| | 2026-12-10 | 규칙 2: T-IOS는 Profile > General의 Language에서 고름 (이전: 언어는 System Setting의 Language에서 고름), 규칙 6 더함: T-IOS Language는 로그인한 계정의 T-IOS에만, [Save] 하면 바로 적용, L-IOS에는 적용하지 않음. cids에 TI-CPW-01-P 더함 | DS-0046 (2026-12-07, 서보경), 작업 20261207-서보경-profile |
