---
id: POL-ACC-002
title: 계정 생성
summary: T-IOS Account Setting에서 Service와 Admin은 Admin·User 계정을 만들고(Service 계정은 1개뿐이라 새로 만들지 않음), ID는 형식과 중복 확인을 거쳐야 하고 만든 뒤 바꿀 수 없음
domain: ACC
menus: [Setting]
cids: [TI-STN-05, TI-STN-05-01-P, TI-STN-05-02-P, TI-STN-05-03-P]
status: 확정
version:
date: 2026-11-02
sources: [정책서_2026.08.28 > 로그인/로그아웃 > 계정 생성, TI-STN-05-01-P 디스크립션 (Ver 2.1.03), TI-STN-05-02-P 디스크립션 (Ver 2.1.03), 2026-10-30 사용자 확인, PV-0002]
provisional: []
alerts: [Alert_055]
data: [policy/permission-matrix.csv]
replaced_by:
---
# POL-ACC-002 계정 생성

## 정의

- 계정 생성은 T-IOS Setting > Account Setting의 Create New User Popup(TI-STN-05-01-P)에서 함
- ID·비밀번호 조건은 ACC 판정 후 별도 정책으로 둠 (`archive/background/policy-refinement.md` A1·A2)

## 규칙

1. 최초 설치 때는 Service 계정 1개만 있음. Service가 고객용 Admin 계정을 만들어 전달하며, User 계정도 만들 수 있음.
2. User Type이 Service 또는 Admin이면 Admin · User 계정을 만들 수 있음. Service 계정은 만들 수 없음.
3. 새 계정의 User Type 기본값은 User이며, Admin · User 중 하나를 고름.
4. ID는 [Check ID]로 형식과 중복을 확인해야 계정을 만들 수 있음. 확인한 뒤 ID 칸을 다시 고치면 확인 결과가 초기화됨.
5. 비밀번호는 직접 입력하거나 [Generate]로 만들 수 있음.
6. 계정을 만들 때 Name과 Email은 필수가 아님. Email을 입력하면 이메일 형식을 검증함.
7. SMTP가 연동되어 있고 Email을 입력했으면 임시 비밀번호를 그 이메일로 보냄. SMTP가 연동되지 않았거나 Email이 없거나 메일 전송에 실패하면 다른 안내를 보여 줌 (TI-STN-05-02-P/Case).
8. 계정을 만든 뒤 ID는 바꿀 수 없음.
9. Service 계정은 1개뿐이며(ID는 Service), 새로 만들거나 지울 수 없음 (PV-0002, DS-0052).
10. 자기 계정은 지울 수 없음 (PV-0002).
11. Account Setting의 [Delete]로 지우려는 계정에 자기 계정이 들어 있으면 Alert_055를 띄우고 지우지 않음 (PV-0002).
12. Service 계정은 Account Setting 목록에 없어 User Details를 열 수 없으므로 User Type · 비밀번호 등을 바꿀 수 없음 (POL-ACC-001 규칙 6).

## 예외

없음

## 근거

- 정책서_2026.08.28 "시스템 최초 설치 후 Service 계정으로 접속하여 Admin 또는 User 계정 생성"
- 2026-10-30 확인: Admin도 Admin·User 계정 생성, 최초 설치 흐름 (`policy/permission.md` 5절)
- Create New User, Account Created, User Details 디스크립션
- 규칙 9~11: PV-0002 (2026-11-05 승인, 고객 확인 CA-0003 기다림)
- 규칙 2 · 3 · 9: DS-0052 (2026-12-08 결정, 2026-12-13 다시 결정: Service 계정은 1개, 새로 만들지 않음. 정다예)
- 규칙 11 · 12: DS-0054 (2026-12-08 결정, 2026-12-13 「마지막」 → 「Service 계정」. 정다예. PV-0002 고객 확인 CA-0003 답에 따라 다시 바뀔 수 있음)
- 규칙 9 (ID) · 11 · 12: 2026-12-14 정다예 결정 (Account Setting 최종 확인, Service 계정 ID는 Service, Service 계정은 목록에 없음)

## 변경 이력

| 버전 | 날짜 | 내용 | 근거 (PD, PV, CR, ADR) |
| --- | --- | --- | --- |
| | 2026-11-02 | 최초 작성 (이전 ID: 팀원 POL-LOG-01) | |
| | 2026-11-05 | 규칙 9(Service 계정 최소 1개)·10(자기 계정 삭제 불가)·11(Alert_047) 추가. 반영 대기 줄: TI-STN-05-R06, TI-STN-05-01-P-R05, TI-STN-05-03-P-R03 | PV-0002 |
| | 2026-11-30 | 규칙 11 · alerts의 Alert_047을 Alert_055로 고침. Alert 관리 페이지 V2.1.17이 Alert_047을 다른 문구(Resend requested)에 써서 이 Alert 번호만 바뀜. 정책 내용은 그대로 | Alert 카탈로그 v0.4 |
| | 2026-12-08 | 규칙 2 · 3: 만들 수 있는 User Type을 Service는 Service · Admin · User, Admin은 Admin · User로 나눔 (이전: Service · Admin 모두 Admin · User). 규칙 12(마지막 Service 계정의 User Type 변경 불가) 추가. summary 맞춤. 작업 20261207-서보경-account-setting | DS-0052, DS-0054 |
| | 2026-12-13 | Service 계정은 1개뿐이고 새로 만들지 않음: 규칙 1 · 2 · 3(만들 수 있는 User Type은 Admin · User), 9(Service 계정 생성 · 삭제 불가), 11(Alert_055 조건은 자기 계정만), 12(「마지막」 → 「Service 계정」), summary 맞춤. Account Setting Tobe · UI 문구 대조 확정 4번 (2026-12-13, 정다예) | DS-0052, DS-0054 |
| | 2026-12-14 | 규칙 9에 Service 계정 ID(Service) 더함. 규칙 11 끝 문장(Service 계정은 Service로 로그인했을 때만 목록에 보임) 지움. 규칙 12: Service 계정은 목록에 없어 User Details를 열 수 없음 (POL-ACC-001 규칙 6). Account Setting 최종 확인 (2026-12-14, 정다예) | 정다예 결정 (2026-12-14) |
