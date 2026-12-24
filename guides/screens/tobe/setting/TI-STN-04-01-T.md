---
cid: TI-STN-04-01-T
pair_cid:
tl_relation: 단독
title: Interface Configuration
path: Setting > LIS Setting > Interface Configuration tab
type: Tab
version: 2.1.22
date: 2026.12.24
author: 서보경
client_mode: []
user_type: [Service, Admin]
policies: [POL-SYS-001, POL-COM-005]
basis: 2026-12-24 18:05 · history 59da6bc52c
basis_versions:
  rules: CURECA 작업규칙 @2026-12-15 14:18
  policy: 정책서 @2026-12-24 16:46
  glossary: 기준데이터 @2026-12-24 17:45
  screens: 화면 정의서 @2026-12-24 17:57
  common_ux: Common UX (common-ux/comm-index.md) @2026-12-14 10:08
source: tobe
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3893-18
---
# TI-STN-04-01-T Interface Configuration

- T/L 차이: T-IOS 단독 (IA에 L 짝 없음)
- 호출하는 화면: [TI-STN-04-02-T] Code Mapping (탭 → Code Mapping 탭), Confirm_010 (5 [Save]), Confirm_016 (5 수정 후 저장하지 않고 이동 · 탭 이동)
- 호출되는 곳: LNB > Setting > LIS Setting (기본 탭)
- 반영 대기 항목: `pending/open.md`에서 이 CID로 찾음
- 화면 변경 이력: `screen-history.md`의 이 CID 줄

## 디스크립션

**0  Interface Configuration 화면**
- 정의
  - 병원 LIS 시스템과 CURECA 시스템 연동 방식을 설정하는 메뉴
  - CURECA가 여러 대 설치된 경우, Top Navigation에서 선택한 CURECA의 LIS 설정 화면 (한 대만 설치된 경우 해당 없음)
- 동작
  - LNB의 Setting > LIS Setting 클릭 시 진입 (LIS Setting의 기본 탭)
- User Type : Service, Admin
- 정책 참고 : POL-SYS-001, POL-COM-005

**1  Interface Type**
- 정의
  - Interface Type은 HL7로 고정 (변경 불가)
- 정책 참고 : POL-SYS-001

**2  Transport Protocol(Radio Button)**
- 정의
  - HL7 메시지 전송 방식을 설정하는 항목
- Default : MLLP
- 선택 항목 : MLLP, HTTP
- <span style="color:red">활성화 조건</span>
  - <span style="color:red">장비 통합 상태가 Not Initialized 또는 Ready일 때만 설정 변경 · 저장 가능</span>
  - <span style="color:red">그 밖의 상태(Initializing, Running, Partial Running, Stopping, Paused, Error)에서는 입력 컨트롤 비활성화 (Disabled)</span>
- 공통 UX 참고 : COMM-5-q
- 정책 참고 : POL-SYS-001

**3  Order Reception Mode(Dropdown)**
- 정의
  - LIS에서 검사 오더를 받는 방식을 설정하는 항목
- Default : Query Mode
- 드롭다운 리스트 항목 : Query Mode, Push Mode
- <span style="color:red">활성화 조건</span>
  - <span style="color:red">장비 통합 상태가 Not Initialized 또는 Ready일 때만 설정 변경 · 저장 가능</span>
  - <span style="color:red">그 밖의 상태(Initializing, Running, Partial Running, Stopping, Paused, Error)에서는 입력 컨트롤 비활성화 (Disabled)</span>
- 공통 UX 참고 : COMM-5-h
- 정책 참고 : POL-SYS-001
- 케이스 참고 : TI-STN-04-01-T/Case > Case 1

**3-2  Order Reception Mode ‘Push Mode’ 선택 시**
- 동작
  - (4) T-IOS Network의 Port 입력 가능 (Default : 20200)
- 케이스 참고 : TI-STN-04-01-T/Case > Case 1

**3-3  Order Reception Mode ‘Query Mode’ 선택 시**
- 동작
  - (4) T-IOS Network의 Port 비활성화 (None 노출)
- 케이스 참고 : TI-STN-04-01-T/Case > Case 1

**4  T-IOS Network**
- 정의
  - 검사 오더를 받을 때 쓰는 Port 번호를 설정하는 영역
  - 타이틀 아래 보조 문구 : Push Mode Only
- Port(Text Input)
  - Default : 20200 (Push Mode일 때)
  - 필수 입력 아님, 입력 형식 · 범위 검사 없음
- 활성화 조건
  - Order Reception Mode가 Push Mode일 때만 활성화
  - <span style="color:red">장비 통합 상태가 Not Initialized 또는 Ready일 때만 설정 변경 · 저장 가능</span>
  - <span style="color:red">그 밖의 상태(Initializing, Running, Partial Running, Stopping, Paused, Error)에서는 입력 컨트롤 비활성화 (Disabled)</span>
- 동작
  - Query Mode 선택 시, 입력값이 지워지고 비활성화 (None 노출)
  - Query Mode에서 Push Mode로 바꾸면 활성화되며 Default 값 20200 자동 입력
- 공통 UX 참고 : COMM-5-t
- 정책 참고 : POL-SYS-001
- 케이스 참고 : TI-STN-04-01-T/Case > Case 1

**5  [Save] 버튼**
- 활성화 조건
  - 최소 1건이라도 수정된 내역이 있으면 활성화
  - 수정된 내역이 없으면 비활성화
  - <span style="color:red">장비 통합 상태가 Not Initialized 또는 Ready일 때만 설정 변경 · 저장 가능</span>
  - <span style="color:red">그 밖의 상태(Initializing, Running, Partial Running, Stopping, Paused, Error)에서는 [Save] 버튼 비활성화 (Disabled)</span>
- 동작
  - 클릭 시, Confirm 노출 : Confirm_010
  - 저장 완료 시 수정 내역이 반영되고 버튼은 비활성화로 전환
  - 수정 후 저장하지 않고 페이지 이동, 메뉴 변경, Code Mapping 탭 이동 시 Confirm 노출 : Confirm_016 (수정 사항이 있을 때만)
- 공통 UX 참고 : COMM-5-c
- <span style="color:red">정책 참고 : POL-SYS-001</span>

**6  LIS Network**
- 정의
  - 검사 결과(Test Result)를 LIS로 보내기 위한 네트워크 연결 정보를 설정하는 영역
- Host Address (IP)(Text Input)
  - 기능 : 검사 결과를 받을 LIS 서버의 Host Address (IP) 입력
  - Default : 빈 값
  - Placeholder : Enter IP address
- Port(Text Input)
  - 기능 : 검사 결과를 보낼 때 쓰는 LIS 서버의 Port 번호 입력
  - Default : 빈 값
  - Placeholder : Enter port
- Host Address (IP) · Port는 필수 입력 아님, 입력 형식 · 범위 검사 없음
- <span style="color:red">활성화 조건</span>
  - <span style="color:red">장비 통합 상태가 Not Initialized 또는 Ready일 때만 설정 변경 · 저장 가능</span>
  - <span style="color:red">그 밖의 상태(Initializing, Running, Partial Running, Stopping, Paused, Error)에서는 입력 컨트롤 비활성화 (Disabled)</span>
- 공통 UX 참고 : COMM-5-t
- 정책 참고 : POL-SYS-001

## 케이스

### Case 1. Order Reception Mode에서 ‘Query Mode’를 선택했을 경우, T-IOS Network 영역의 Port Text Input Disabled 처리

- 디스크립션 번호 : 3, 3-2, 3-3, 4
- 근거 (기존 원본 / 디스크립션 조건 / 요청자) : 기존 원본
- 종류 (1 ~ 6, 근거가 디스크립션 조건일 때) : -

#### 1-1. Order Reception Mode에서 Query Mode를 고를 때

#### 1-2. Query Mode를 선택한 뒤

## Alert · Confirm · Toast

| 디스크립션 번호 | 종류 (Alert / Confirm / Toast) | 코드 | 언제 | 버튼 동작 |
| --- | --- | --- | --- | --- |
| 5 | Confirm | Confirm_010 | [Save] 버튼 클릭 시 | OK 선택 시 → 데이터 저장 & Alert_017 노출 / Close 선택 시 → 해당 Alert 닫힘 |
| 5 | Confirm | Confirm_016 | 수정 후 저장하지 않고 페이지 이동, 메뉴 변경, Code Mapping 탭 이동 시 (수정 사항이 있을 때만) | Leave 선택 시 → 클릭한 메뉴로 이동 / Cancel 선택 시 → 해당 Alert 닫힘 |

## 화면 예시 글자

| 디스크립션 번호 | 요소 | 예시 값 | 기준 |
| --- | --- | --- | --- |
| 1 | Interface Type | HL7 | POL-SYS-001 규칙 2 |
| 2 | Transport Protocol | MLLP | POL-SYS-001 규칙 3 (Default) |
| 3 | Order Reception Mode | Query Mode | POL-SYS-001 규칙 4 (Default) |
| 4 | Port (T-IOS Network) | None · Disabled | POL-SYS-001 규칙 5 (Query Mode일 때), 언어셋 DB LID-STN-268 (검토 질의 8) |
| 6 | Host Address (IP) | Enter IP address (Placeholder) | 언어셋 DB LID-STN-208 (검토 질의 7) |
| 6 | Port (LIS Network) | Enter port (Placeholder) | 언어셋 DB LID-STN-269 (검토 질의 7) |
| Case 1-2 | Port (T-IOS Network) | 20200 | 기존 원본 케이스 |

## 화면 표기 글자

| 화면 표기 글자 (영어) | 출처 | Language ID |
| --- | --- | --- |
| LIS Setting | 화면 제목 | LID-STN-193 |
| Interface Configuration | 탭 · 화면 영역 제목 | LID-STN-194 |
| Code Mapping | 탭 | LID-STN-195 |
| General | 화면 영역 제목 | LID-STN-197 |
| Interface Type | 화면 1 | LID-STN-198 |
| HL7 | 화면 1 | LID-STN-199 |
| Transport Protocol | 화면 2 | LID-STN-201 |
| MLLP | 화면 2 · 디스크립션 2 | LID-STN-202 |
| HTTP | 화면 2 · 디스크립션 2 | LID-STN-203 |
| Order Reception Mode | 화면 3 · 케이스 Case 1-1 · 1-2 | LID-STN-264 |
| Query Mode | 화면 3 · 디스크립션 3 · 케이스 Case 1-1 · 1-2 | LID-STN-265 |
| Push Mode | 디스크립션 3 · 케이스 Case 1-1 · 1-2 | LID-STN-266 |
| T-IOS Network | 화면 4 · 케이스 Case 1-2 | LID-STN-204 |
| Push Mode Only | 화면 4 (타이틀 아래 보조 문구) · 케이스 Case 1-2 | LID-STN-267 |
| Port | 화면 4 · 화면 6 · 케이스 Case 1-2 | LID-STN-205 |
| None | 화면 4 · 케이스 Case 1-2 | LID-STN-268 |
| LIS Network | 화면 6 | LID-STN-206 |
| Host Address (IP) | 화면 6 | LID-STN-207 |
| Enter IP address | 화면 6 | LID-STN-208 |
| Enter port | 화면 6 | LID-STN-269 |
| Save | 화면 5 | LID-STN-022 |
