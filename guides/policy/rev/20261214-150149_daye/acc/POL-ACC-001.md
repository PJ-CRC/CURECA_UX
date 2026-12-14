---
id: POL-ACC-001
title: User Type과 권한
summary: 사용자는 Service, Admin, User 세 User Type으로 나뉘며 메뉴와 기능은 권한 매트릭스, L-IOS Client Mode, 제품 제한이 모두 허용할 때만 보임
domain: ACC
menus: [Setting, Instruments, Login]
cids: [TI-STN-05, TI-STN-05-01-P, TI-STN-05-03-P]
status: 확정
version:
date: 2026-11-05
sources: [정책서_2026.08.28 > Event, System, 사용자 및 권한, Common UX V2.2.00 COMM-3-a(1/2), 2026-10-30 권한 결정, PV-0002 (2026-11-05 승인)]
provisional: []
alerts: []
data: [policy/permission-matrix.csv, policy/client-mode-matrix.csv, policy/permission.md]
replaced_by:
---
# POL-ACC-001 User Type과 권한

## 정의

| User Type | 누가 갖나 |
| --- | --- |
| Service | Instrument를 설치·셋팅하는 고객사 직원. 숨겨진 기능까지 모든 메뉴 |
| Admin | Instrument를 구매한 기관의 관리자. 운영 관리 메뉴 |
| User | 구매 기관에서 검사를 하는 사용자. 권한이 부여된 기본 메뉴와 기능 |

- 메뉴·기능별 허용 여부는 `policy/permission-matrix.csv`, L-IOS Client Mode별 허용 여부는 `policy/client-mode-matrix.csv`가 기준임

## 규칙

1. 메뉴와 버튼은 User Type 권한, L-IOS Client Mode(L-IOS만), 제품 제한(T-IOS에서만 설정 등)이 모두 허용할 때만 보임.
2. User Type별 메뉴 접근 권한을 화면에서 바꾸는 기능은 없음.
3. 계정은 CURECA마다 따로 있음. 한 CURECA의 T-IOS에서 만든 계정은 그 CURECA의 T-IOS와 L-IOS에서 함께 씀 (POL-COM-005).
4. Admin은 Tube Setting, Assay Pack Setting을 뺀 Setting 하위 메뉴를 씀.
5. User Type이 Service일 때만 쓸 수 있는 기능: Tube Setting, Assay Pack Setting, Policy Setting의 NC/PC Dispensing Order·Sample Dispensing Options 영역, Error Rate 표시(POL-EQP-010), Management의 Enabled 변경(POL-EQP-009), [Exit](POL-ACC-004).
6. Account Setting(TI-STN-05) 목록에는 Service 계정을 보여 주지 않음. 로그인한 User Type과 관계없이 Admin · User 계정만 보여 줌.
7. Admin은 다른 Admin 계정을 수정할 수 있음 (User Details, TI-STN-05-03-P).

## 예외

없음

## 근거

- 정책서_2026.08.28 "계정 유형", "등급별 접근 권한". "Admin은 Setting 메뉴 접근 불가"는 2026-10-30 결정으로 바꿈 (`policy/policy-backlog.md` 고칠 것 1)
- 용어: 계정 유형·등급·Account Type → User Type (`glossary/terms.csv`)
- 규칙 6: 2026-12-14 정다예 결정 (Account Setting 최종 확인, Service 계정은 상세가 없고 목록에서 뺌). PV-0002 고객 확인 CA-0003 답에 따라 다시 바뀔 수 있음

## 변경 이력

| 버전 | 날짜 | 내용 | 근거 (PD, PV, CR, ADR) |
| --- | --- | --- | --- |
| | 2026-11-02 | 최초 작성 (이전 ID: 팀원 POL-SYS-01) | |
| | 2026-11-05 | 규칙 6 · 7 추가 (Account Setting 목록 범위, Admin의 Admin 계정 수정). 반영 대기 줄: TI-STN-05-R04 · R05, TI-STN-05-03-P-R01 · R03 | PV-0002 (2026-11-05 승인, 서보경), CA-0003 |
| | 2026-11-12 | 용어 Service Mode → L-IOS Client Mode, TSS Mode → MS Mode, 데이터 경로 `policy/client-mode-matrix.csv` · `policy/client-mode.md` (규칙 뜻은 그대로) | DS-0001 (2026-11-12, 서보경) |
| | 2026-12-14 | 규칙 6: Service 계정은 로그인한 User Type과 관계없이 Account Setting 목록에 보여 주지 않음 (이전: Service로 로그인하면 Service 계정도 보여 줌). Account Setting 최종 확인 (2026-12-14, 정다예) | 정다예 결정 (2026-12-14) |
