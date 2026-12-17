# MS 소모품 Trolley · 리셋 기준 테스트 시나리오 (테스트용)

> 상태: 테스트 (2026-12-17). 고객 답을 받기 전, **1안 · 리셋으로 간다는 가정**으로 쓴 시나리오. 확정이 아니므로 정책서 · 화면 정의서 · 작업 기록에 반영하지 않음.
> 기준: `MS-소모품트롤리-STAT-개선안.md` 4-3 알럿 기준표, 12-2 테스트 3 · 리셋안. 이 문서에 없는 판단은 맨 아래 「확인 필요」에 둠. 최종 확인: 서보경.

---

## 0. 전제 · 말

- **연결 있음** = 그 검체 Trolley · STAT Storage에 소모품 구성이 있음 (PK/IC · PCR · 소모품 중 1개 이상, Loading 포함).
- **리셋** = 그 검체 Trolley(또는 STAT Storage)에 엮인 소모품 구성 **전체**를 지움.
  - PK/IC · PCR · 소모품, 모든 차례
  - 차례와 소모품 Trolley Name(0000-0000) 연결 삭제
  - 다음에 Select 팝업에서 고르면 새 계획으로 차례가 새로 생김 (괄호 없이 차례만)
- **Run 중인 검체 Trolley** = [Run Start] 뒤부터 그 검체가 모두 끝날 때까지. STAT Storage는 STAT Run Start 뒤부터 회수 전까지.
- **반영 시점**: 리셋 · 옮기기는 모두 **[Done] 때 반영**. Confirm의 OK는 동의만 기록. [Done] 전에 메뉴를 벗어나면(MS_Confirm_024) 아무것도 바뀌지 않음.
- **표기 예**: 검체 Trolley `A(0000-0000)` · `B(0000-0000)`, 소모품 Trolley `1st Trolley (0001-0001)`.
- 리셋 Confirm은 테스트 3과 같이 **MS_Confirm_031 (Reset)** 으로 부름. 문구는 미정(확인 필요 1).

## 1. 검체 쪽 (A) — 리셋 기준

| No | 화면 | 전제 | 동작 | 기대 결과 |
|---|---|---|---|---|
| R-A-1 | SAM-01-02 | Socket이 연결 있는 검체 Trolley(A)에 적재됨 | Tube를 더 꽂으려고 그 Socket 스캔 | **불가** — MS_Alert_041. Socket에 Tube 추가 안 됨 |
| R-A-1' | SAM-01-02 | 연결 없음 | 〃 | 지금처럼 추가 |
| R-A-2 | SAM-01-01 · 03 · 04 | Tube가 연결 있는 A의 Socket에 꽂혀 있음 | 그 Tube를 다른 Socket에서 스캔(옮기기) | **불가** — MS_Alert_040. 먼저 [Remove] 뒤 다시 적재 |
| R-A-2' | 〃 | 연결 없음 | 〃 | 지금처럼 MS_Confirm_001 |
| R-A-3 | CMP-01 | 연결 있는 A의 Socket | Tube [Remove] | MS_Confirm_031(Reset, A) → OK → [Done] 때 A의 소모품 구성 전체 리셋 |
| R-A-4 | SAM-02-02 | Socket이 연결 있는 A의 Tray에 있음 | 그 Socket을 다른 Tray에서 스캔(옮겨 옴) | MS_Confirm_031(Reset, A) → [Done] 때 A 리셋 |
| R-A-5 | SAM-02-02 | 받는 Tray가 연결 있는 B에 있음 | Socket 추가 | MS_Confirm_031(Reset, B) → [Done] 때 B 리셋 |
| R-A-4·5 | SAM-02-02 | 옮기는 쪽 A, 받는 쪽 B 둘 다 연결 있음 | Socket 옮겨 옴 | MS_Confirm_031 하나에 A · B 함께 → [Done] 때 A · B 모두 리셋 |
| R-A-6 | SAM-02-02 | 연결 있는 A의 Tray slot에 Socket이 있음 | 그 slot에 다른 Socket 스캔(교체) | MS_Confirm_031(Reset, A) → [Done] 때 A 리셋 |
| R-A-7 | CMP-01 | 연결 있는 A의 Tray | Socket [Remove] | MS_Confirm_031(Reset, A) |
| R-A-8 | SAM-03-02 | Tray가 연결 있는 A에 있음 | 그 Tray를 다른 검체 Trolley에서 스캔(옮겨 옴) | MS_Confirm_031(Reset, A, 받는 쪽도 연결 있으면 함께) |
| R-A-9 | SAM-03-02 | 연결 있는 A | 같은 A 안에서 층만 옮김 | 리셋 없음 — MS_Confirm_007 그대로 |
| R-A-10 | SAM-03-02 | 받는 검체 Trolley B가 연결 있음 | Tray 추가 | MS_Confirm_031(Reset, B) |
| R-A-11 | SAM-03-02 | 연결 있는 A의 floor에 Tray가 있음 | 그 floor에 다른 Tray 스캔(교체) | MS_Confirm_031(Reset, A) |
| R-A-12 | CMP-01 | 연결 있는 A | Tray [Remove] | MS_Confirm_031(Reset, A) |
| R-A-13 | LCR-01-02 · 04, LCR-02-01 · 03 | 연결 있는 A의 검체 Tray · Trolley | 소모품용으로 스캔(용도 바꾸기) | MS_Confirm_031(Reset, A). 연결 없으면 지금처럼 MS_Confirm_009 · 012 |
| R-A-0 | 위 모든 Confirm | — | Cancel | 스캔 취소, 현재 화면 유지 (기존 스캔 Confirm과 같음) |
| R-A-00 | 위 모든 Confirm | OK 뒤 | [Done] 누르지 않고 메뉴 이탈 | MS_Confirm_024 → Leave 시 리셋 · 옮기기 모두 반영 안 됨 |

## 2. 리셋 뒤 다시 구성

| No | 화면 | 전제 | 동작 | 기대 결과 |
|---|---|---|---|---|
| R-R-1 | PSI-01 | A가 리셋됨 | Select 팝업에서 A 선택 | 새로 계산. 오른쪽 목록 차례만(괄호 없음), 상태 없음 |
| R-R-2 | LCR-01-01 | 〃 | 오른쪽 목록 확인 | 이전 차례 · Trolley Name 연결 없음 |
| R-R-3 | LCR-01-02 · 01-03 · 01-04 · 02-02 | 리셋 전 A의 소모품 Trolley에 실려 있던 Rack · Tray | 새 차례 구성 중 그 품목 스캔 | **Popup 없이** 새 차례 몫으로 카운팅 |
| R-R-4 | PKI-02 · 03 · 04 | 리셋 전 A에 실린 PK/IC Socket · Tube | 〃 | Popup 없이 새 몫으로 카운팅 |
| R-R-5 | 도킹 | 리셋 뒤 다시 구성하지 않은 옛 소모품 Trolley | 장비에 도킹 | C-2 Event (차례 연결이 없는 소모품 Trolley, 배정 DWP 없음) — 진행 불가 |
| R-R-6 | PSI-01 | 검체가 줄어 차례가 줄어듦 (예: 4대 → 2대) | 리셋 뒤 다시 선택 | 새 계획대로 1st · 2nd만 생김. 옛 3 · 4번 Trolley는 연결 없음 → 도킹 시 R-R-5 |

## 3. STAT Storage

| No | 화면 | 전제 | 동작 | 기대 결과 |
|---|---|---|---|---|
| R-S-1 | DXI-01 | STAT Storage 연결 있음, STAT Run 전 | Socket 추가 | MS_Confirm_031(Reset, STAT Storage) → [Done] 때 STAT용 소모품 구성 리셋 |
| R-S-2 | DXI-01 · CMP-01 | 〃 | Socket [Remove] | MS_Confirm_031(Reset, STAT Storage) |
| R-S-3 | DXI-01 | A 연결 있음, STAT 연결 있음 | A의 Tray에 있던 Socket을 STAT에 넣음 | MS_Confirm_031에 A · STAT Storage 함께 → [Done] 때 둘 다 리셋 |
| R-S-4 | DXI-01 | A 연결 있음, STAT 연결 없음 | 〃 | MS_Confirm_031(Reset, A) |
| R-S-5 | DXI-01 | A 연결 없음, STAT 연결 있음 | 〃 | 확인 필요 3 |
| R-S-6 | DXI-01 | 둘 다 연결 없음 | 〃 | MS_Confirm_033 → [Done] 때 Tray 연결 해제, STAT으로 이동 |
| R-S-7 | SAM-01-02 | Socket이 연결 있는 STAT Storage에 있음 | Tube 추가하려고 Socket 스캔 | 불가 — MS_Alert_041 (R-A-1과 같음, 확인 필요 4) |
| R-S-8 | DXI | STAT Run Start 뒤 | STAT Storage QR 스캔 | 불가 — MS_Alert_037 (회수 전까지) |

## 4. 소모품 쪽 (B) — 리셋안에서도 같음

옮기는 품목이 **원래 있던 소모품 Trolley 상태**로 판단.

| No | 화면 | 전제 | 동작 | 기대 결과 |
|---|---|---|---|---|
| R-B-1 | LCR-01-02 · 03 · 04, LCR-02-02, PKI-02 · 03 · 04, SAM-02-01 · 03, SAM-03-01 · 03 | 원래 Trolley가 Run 중인 검체 Trolley(STAT 포함)에 엮임, 상태 무관 | 그 품목을 다른 곳에서 스캔 | 불가 — MS_Alert_038 |
| R-B-2 | 〃 | Run 전 · Loading | 〃 | 지금처럼 옮기기 Confirm (010 · 011 · 007 · 008 · 026 · 014 · 003 · 006) → [Done] 때 반영, 원래 Trolley Loading 그대로 |
| R-B-3 | 〃 | Run 전 · Ready | 〃 | MS_Confirm_032 ({검체 Trolley} – {소모품 Trolley}는 원래 쪽) → [Done] 때 원래 Trolley Loading |
| R-B-4 | 〃 | In use (도킹됨) | 〃 | 이미 막힘 — 도킹된 Trolley Alert |
| R-B-5 | 〃 | Run 끝난 뒤 · Returned | 〃 | Popup 없이 바로 옮김 |
| R-B-6 | LCR-01-03 | 자기 Ready Trolley 화면 | [Remove]로 필요 수량보다 모자라게 함 | Popup 없음, [Done] 때 Ready → Loading |

## 5. Socket 용도 바꾸기

| No | 화면 | 전제 | 동작 | 기대 결과 |
|---|---|---|---|---|
| R-U-1 | SAM-01-02 | PK/IC Tube가 담긴 Socket | 검체 흐름에서 스캔 | 불가 — MS_Alert_036, 새 Socket 사용 |
| R-U-2 | PKI-02 · 04 | 연결 있는 검체 Socket | PK/IC 흐름에서 스캔 | 불가 — MS_Alert_039, 새 Socket 사용 |
| R-U-3 | PKI-02 · 04 | 연결 없는 검체 Socket | 〃 | 지금처럼 MS_Confirm_013 |

## 6. 도킹 · 진행 (Event, 리셋안에서도 같음)

| No | 상황 | 기대 결과 |
|---|---|---|
| R-C-1 | 차례가 아닌 소모품 Trolley 도킹 | C-1 Event: 지금 차례 Trolley 이름 |
| R-C-2 | 차례 연결 없는 Trolley 도킹 (리셋 뒤 옛 Trolley 포함) | C-2 Event: 구성되지 않음, 진행 불가 |
| R-C-3 | STAT용 Trolley 도킹, STAT [Run] 전 | C-3 Event: STAT [Run]을 누르면 진행 |
| R-C-4 | Ready 아닌 Trolley 도킹 | C-4 Event: 진행 불가, 모자란 품목 |
| R-C-5 | 교체 대상이 바뀜 (3번 → STAT) | C-5 Event: 새 대상 이름 |
| R-C-6 | 교체 알림 때 다음 차례가 Ready 아님 | C-6 Event: 교체 알림에 함께 |

## 7. 확인 필요

1. **MS_Confirm_031 (Reset) 문구**: 개선안 6-3의 문구는 다시 계산(Recalculate)용. 리셋용 Main · Sub · 버튼 문구가 없음.
2. **Remove도 리셋하는지**: 고객 답 대기. 장비사 답이 「바뀐 만큼만 줄어듦」이고 고객이 원하면 Remove(R-A-3 · 7 · 12, R-S-2)는 리셋 없이 진행하고 없어진 차례만 연결 해제. 이 문서는 우선 **리셋**으로 씀.
3. **R-S-5**: 검체 Trolley는 연결 없음, STAT은 연결 있음일 때 MS_Confirm_033과 MS_Confirm_031 중 무엇을 띄울지 (둘 다인지).
4. **R-S-7**: STAT Storage에 있는 Socket에도 Tube 추가 불가(MS_Alert_041)를 그대로 적용하는지. 기준표 A-1은 검체 Trolley 기준으로만 적혀 있음.
5. **R-A-0 Cancel 동작**: 개선안에 없음. 기존 스캔 Confirm의 「현재 화면 유지」로 씀.
6. **STAT Socket을 검체 Tray로 옮기는 반대 방향**: 개선안에 없어 시나리오에 넣지 않음.
7. **리셋 뒤 옛 소모품 Trolley를 도킹 전에 알릴지**: 지금은 도킹 때 C-2 Event로만 막힘 (고객 질문 4번).
