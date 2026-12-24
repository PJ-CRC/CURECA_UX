---
id: POL-TST-006
title: Protocol Setting
summary: Pre-Treatment·Extraction Protocol은 T-IOS에서 복사·수정·삭제하고 L-IOS는 조회만 하며, Seegene 기본 Protocol(SG protocol)은 바꾸거나 지울 수 없고 장비 통합 상태가 Not Initialized 또는 Ready일 때만 바꿀 수 있음
domain: TST
menus: [Setting]
cids: [TI-STN-03-01, TI-STN-03-01-01, TI-STN-03-01-02, TI-STN-03-01-02-01-V, TI-STN-03-01-02-01-M, TI-STN-03-02, TI-STN-03-02-01, TI-STN-03-02-02-V, TI-STN-03-02-02-M, LI-STN-03-01, LI-STN-03-01-02, LI-STN-03-01-02-01, LI-STN-03-02, LI-STN-03-02-02, TI-SPT-01-02, TI-SPT-01-03, LI-SPT-01-02, LI-SPT-01-03]
status: 확정
version:
date: 2026-12-24
sources: [정책서_2026.08.28 > Test Policy > Protocol 공통 정책, TI-STN-03-01·03-01-01·03-02 디스크립션 (Ver 2.0)]
provisional: []
alerts: [Confirm_010, Confirm_012]
data: [policy/permission-matrix.csv]
replaced_by:
---
# POL-TST-006 Protocol Setting

## 정의

- Pre-Treatment Protocol: Sample Type별 Pre-Treatment Process 묶음
- Extraction Protocol: Nucleic Acid Extraction(M9600) 조건 묶음 (Standby state setting conditions, Operation conditions)
- SG protocol: Seegene이 제공하는 기본 Protocol

## 규칙

1. Protocol 추가(복사)·변경·수정·삭제는 T-IOS에서만 함. L-IOS는 조회만 함.
2. SG protocol과 그 하위 항목은 수정·삭제할 수 없음.
3. 장비 통합 상태가 Not Initialized 또는 Ready일 때만 Protocol을 추가·변경·수정·삭제할 수 있음. Running, Partial Running, Stopping, Paused, Error, Initializing일 때는 바꿀 수 없음 (POL-TST-001과 같은 조건). 그 밖의 상태(Initializing, Running, Partial Running, Stopping, Paused, Error)에서는 [Edit] · [Copy] · [Modify] 버튼을 비활성화함 (DS-0069).
4. 새 Protocol은 기존 Protocol을 [Copy]해서 만들며, 복사본은 원본 바로 아래에 생김.
5. Protocol Name은 공백 포함 최대 50자이며 \ / : * ? " < > | 를 쓸 수 없음.
6. 종류마다 [Apply]한 Protocol 하나가 사용 중(Applied)이 됨. 다른 Protocol을 Apply하면 기존 Applied는 해제됨.
7. Extraction Protocol은 최소 1개, 최대 25개임. Pre-Treatment Protocol은 최대 개수를 두지 않음.
8. 고친 내용은 [Save](Confirm_010)로 저장하고, 저장하지 않고 [Cancel]하면 Confirm_012로 확인함.
9. 사용 중(Applied)인 Protocol은 삭제할 수 없음. 다른 Protocol을 Apply한 뒤 지움. Modify 팝업 목록에서 Applied 행은 선택할 수 없음(체크박스 비활성).
10. Sample Type별 Process는 최소 1개이며, 최대 개수를 두지 않음.
11. Protocol의 저장(Modify 팝업 · Setting (Modify) 화면의 [Save], [Apply]로 고른 Applied 포함) · 추가(목록의 [Copy]) · 삭제(Modify 팝업의 [Delete])는 T-IOS가 L-IOS에 가능 여부를 조회해, L-IOS가 가능하다고 응답한 경우에만 저장(적용)함. 불가능하면 L-IOS는 사유를 ① 장비 통합 상태 관련 설정 변경 불가 ② 소모품 Trolley 상태에 따른 설정 변경 불가 ③ 장비 제어 시스템의 설정 적용 실패에 따른 설정 변경 불가 중 하나로 T-IOS에 응답하고, T-IOS는 사유별 얼럿을 보여 줌.
12. 소모품 Trolley 중 Preparing · Ready · In use 상태가 하나 이상 있으면 Protocol을 저장(Modify 팝업 · Setting (Modify) 화면의 [Save], [Apply]로 고른 Applied 포함) · 추가(목록의 [Copy]) · 삭제(Modify 팝업의 [Delete])할 수 없음. 입력 컨트롤은 비활성화하지 않고, 요청하면 규칙 11의 L-IOS 조회에서 사유 ②로 응답받아 신규 얼럿(Main: 소모품 Trolley의 장착 정보가 존재하여 설정을 저장(적용)할 수 없습니다. / Sub: L-IOS에서 소모품 Trolley의 장착 정보를 초기화한 후 다시 시도해 주세요.)을 보여 줌. Completed만 있으면 막지 않음. 장비 통합 상태 조건(규칙 3)이 먼저 적용됨.

## 예외

없음

## 근거

- 정책서_2026.08.28 Protocol 공통 정책 ("T-IOS에서 추가, 변경, 수정, 삭제할 수 있으며, L-IOS에는 View 기능만 제공", "SG protocol은 수정 및 삭제할 수 없음", "RUN 중에는 protocol 추가, 변경, 수정, 삭제가 불가능")
- TI-STN-03-01-01 디스크립션 (이름 조건, Apply), TI-STN-03-02 (최대 25개)
- 규칙 7 뒷문장 · 9 · 10: 고객 UX 검토 답 (2026-12-03, 하승현 전달) — DS-0027 · DS-0029 · DS-0028
- 규칙 11: 2026-12-24 내부 회의 (회의록 m20261224-019de6) 시나리오 T-IOS → L-IOS → 장비 제어 시스템 → L-IOS → T-IOS, 서보경 운영 정책 (DS-0071)
- 규칙 12 · 규칙 11의 삭제: 2026-12-24 내부 회의 (회의록 m20261224-019de6) 얼럿 문구, 운영 정책 · 답 (서보경, 2026-12-24) — [Copy] · [Delete]도 같은 기조로 막음, Completed는 막지 않음 (DS-0070)
- 규칙 3의 상태 조건: 2026-11-02 사용자 확인 (T5). 이미 진행 중인 Run 중간에 바꾼 Protocol이 반영되면 고객이 헷갈릴 수 있어 Ready·Not Initialized로 한정

## 변경 이력

| 버전 | 날짜 | 내용 | 근거 (PD, PV, CR, ADR) |
| --- | --- | --- | --- |
| | 2026-11-02 | 최초 작성 (이전 ID: 팀원 POL-TST-05) | |
| | 2026-11-02 | 바꿀 수 있는 장비 통합 상태를 Not Initialized·Ready로 명확히 함 (규칙 3) | |
| | 2026-12-03 | Pre-Treatment Protocol 최대 개수 없음 (규칙 7), 사용 중인 Protocol 삭제 불가 (규칙 9 추가), Sample Type별 Process 최소 1개 · 최대 개수 없음 (규칙 10 추가). 고객 결정 (하승현 전달, R022), 작업 기록 20261201-하승현-protocol-setting | DS-0027, DS-0029, DS-0028 |
| | 2026-12-08 | 걸린 화면(cids)에 TI-SPT-01-02 · TI-SPT-01-03 · LI-SPT-01-02 · LI-SPT-01-03를 더함 (Samples Details · Protocol Info 화면이 이 정책을 보여 줌). 규칙 문장은 그대로. 작업 기록 20261207-정다예-samples 5단계 | DS-0045 (정다예) |
| | 2026-12-24 | 저장(적용) · 추가 전 L-IOS 가능 여부 조회와 불가 사유 3가지 (규칙 11 추가) | DS-0071 (회의록 m20261224-019de6) |
| | 2026-12-24 | Preparing · Ready · In use 소모품 Trolley가 있으면 저장 · 추가 · 삭제 불가, 신규 얼럿 (규칙 12 추가), 규칙 11 조회 대상에 삭제([Delete]) 더함 | DS-0070 (회의록 m20261224-019de6, 서보경) |
| | 2026-12-24 | 규칙 3: 그 밖의 상태에서 [Edit] · [Copy] · [Modify] 버튼을 비활성화함을 덧붙임 | DS-0069 (회의록 m20261224-019de6, 서보경 J541) |
