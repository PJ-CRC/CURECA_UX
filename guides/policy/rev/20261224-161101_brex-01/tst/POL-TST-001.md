---
id: POL-TST-001
title: Policy Setting 공통
summary: 검사 정책은 T-IOS에서만 설정하고 L-IOS는 조회만 하며, 장비 통합 상태가 Not Initialized 또는 Ready일 때만 바꿀 수 있음
domain: TST
menus: [Setting]
cids: [TI-STN-01, LI-STN-01, TI-STN-01-01, TI-STN-01-02, LI-STN-01-02, TI-STN-01-03, TI-STN-01-04, LI-STN-01-04]
status: 확정
version:
date: 2026-12-24
sources: [정책서_2026.08.28 > Test Policy > Policy 공통 정책, TI-STN-01·LI-STN-01 디스크립션 (Ver 2.0, v2.1.14 메모)]
provisional: []
alerts: [Confirm_010, Alert_046]
data: [policy/permission-matrix.csv]
replaced_by:
---
# POL-TST-001 Policy Setting 공통

## 정의

- Policy Setting: 검사 운영 정책(원가, 추출 장치, PCR Protocol, Cut-off Time 등)을 정하는 Setting 하위 메뉴

## 규칙

1. Policy Setting은 T-IOS에서만 설정·변경함. L-IOS는 같은 항목을 조회만 함.
2. Cost Setting은 T-IOS에만 보임.
3. 장비 통합 상태가 Not Initialized 또는 Ready일 때만 Policy Setting의 기능 버튼과 입력 컨트롤(Switch · Radio · Dropdown · 입력칸)이 활성화됨. 그 밖의 상태(Initializing, Running, Partial Running, Stopping, Paused, Error)에서는 화면 위 안내 배너를 보여 주고 모두 비활성화함 (DS-0069).
4. User Type이 Service일 때만 NC/PC Dispensing Order와 Sample Dispensing Options 영역을 보여 줌. Admin은 그 두 영역을 뺀 모든 항목을 봄 (POL-ACC-001).
5. NC/PC Dispensing Order 기본값은 NC-PC, Sample Dispensing Options 기본값은 96-DWP임.
6. 바꾼 값은 [Save]를 눌러 Confirm_010을 거쳐 저장함.
7. PCR Protocol Setting은 Anyplex II STI, HPV 제품에 쓸 PCR Protocol을 Cyclic-CMTA(High-Purity Magnetic Bead Extraction)와 End Point-CMTA(Target-Specific Magnetic Bead Extraction) 중에서 고르며, 기본값은 Cyclic-CMTA임.
8. ~~Policy Setting의 Allow Protocol Changes Before Test(기본 On)는 Run 준비 단계에 Check Test Protocol 단계를 둘지 정함. On이면 검사 전에 Protocol을 바꿀 수 있는 단계를 보여 주고, Off이면 Protocol Setting에서 Apply한 Protocol을 그대로 쓰고 그 단계(Run Preparation Step 2)를 건너뜀.~~ 없앰 (2026-12-23, DS-0077)
9. Policy Setting의 저장([Save]) · 적용(Cost Setting · Extraction Module Usage Setting의 [Apply])은 T-IOS가 L-IOS에 가능 여부를 조회해, L-IOS가 가능하다고 응답한 경우에만 저장(적용)함. 불가능하면 L-IOS는 사유를 ① 장비 통합 상태 관련 설정 변경 불가 ② 소모품 Trolley 상태에 따른 설정 변경 불가 ③ 장비 제어 시스템의 설정 적용 실패에 따른 설정 변경 불가 중 하나로 T-IOS에 응답하고, T-IOS는 사유별 얼럿을 보여 줌.
10. 소모품 Trolley 중 Preparing · Ready · In use 상태가 하나 이상 있으면 Policy Setting을 저장([Save]) · 적용(Extraction Module Usage Setting의 [Apply])할 수 없음. 입력 컨트롤은 비활성화하지 않고, 저장(적용)을 요청하면 규칙 9의 L-IOS 조회에서 사유 ②로 응답받아 신규 얼럿(Main: 소모품 Trolley의 장착 정보가 존재하여 설정을 저장(적용)할 수 없습니다. / Sub: L-IOS에서 소모품 Trolley의 장착 정보를 초기화한 후 다시 시도해 주세요.)을 보여 줌. Completed만 있으면 막지 않음. Cost Setting은 해당 없음. 장비 통합 상태 조건(규칙 3)이 먼저 적용됨.

## 예외

없음

## 근거

- 정책서_2026.08.28 Test Policy 공통 정책 ("T-IOS에서 설정, 변경할 수 있으며, L-IOS에는 View 기능만 제공", 계정별 노출, Cost setting T-IOS만)
- TI-STN-01 디스크립션 1 (배너와 버튼 비활성 조건), 7·8 (기본값)
- 규칙 9: 2026-12-24 내부 회의 (회의록 m20261224-019de6) 시나리오 T-IOS → L-IOS → 장비 제어 시스템 → L-IOS → T-IOS, 서보경 운영 정책 (DS-0071)
- 규칙 10: 2026-12-24 내부 회의 (회의록 m20261224-019de6) 얼럿 문구, 운영 정책 · 답 (서보경, 2026-12-24) — Completed는 끝난 Trolley라 막지 않음, Cost Setting은 소모품 Trolley 구성과 관계없음 (DS-0070)
- PCR Protocol 선택지와 Allow Protocol Changes Before Test (규칙 8은 DS-0077로 없앰): TI-STN-01 화면 문구, 2026-11-02 사용자 확인 (항상 같은 Protocol만 쓰는 검사실은 단계를 볼 필요가 없어 고를 수 있게 함)

## 변경 이력

| 버전 | 날짜 | 내용 | 근거 (PD, PV, CR, ADR) |
| --- | --- | --- | --- |
| | 2026-11-02 | 최초 작성 (이전 ID: 팀원 POL-TST-04) | |
| | 2026-11-02 | PCR Protocol Setting, Allow Protocol Changes Before Test 규칙 추가 (규칙 7·8) | |
| | 2026-12-02 | 규칙 8: General Setting → Policy Setting, Check Test Protocol 단계 위치 Run Preparation Step 4 → Step 2 | DS-0024 (작업 기록 20261130-정다예-run) |
| | 2026-12-24 | 규칙 8 (Allow Protocol Changes Before Test) 없앰 | DS-0077 (회의록 m20261223-d60a4d) |
| | 2026-12-24 | 저장(적용) 전 L-IOS 가능 여부 조회와 불가 사유 3가지 (규칙 9 추가) | DS-0071 (회의록 m20261224-019de6) |
| | 2026-12-24 | Preparing · Ready · In use 소모품 Trolley가 있으면 저장 · 적용 불가, 신규 얼럿 (규칙 10 추가, Cost Setting 해당 없음) | DS-0070 (회의록 m20261224-019de6, 서보경) |
| | 2026-12-24 | 규칙 3: 비활성화 대상에 입력 컨트롤(Switch · Radio · Dropdown · 입력칸)을 더하고 그 밖의 상태 여섯을 이름으로 적음 (배너는 그대로) | DS-0069 (회의록 m20261224-019de6, 서보경 J541) |
