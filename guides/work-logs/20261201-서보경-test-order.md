---
status: 진행 중            # 진행 중 | 끝남 | 멈춤
requester: 서보경
menu: Test Management · Test Order
cids: [TI-TMG-01, LI-TMG-01, TI-TMG-01-P]
policies: []
cid_system:
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4515-32500 (작업방 `Test Order_tobe(작업중-bk)` 페이지)
test: false
basis_start: 2026-12-01 15:34 · history dec14ca57
basis:
basis_versions:
  rules:
  policy:
  glossary:
  screens:
  common_ux:
started: 2026-12-01
---
# 작업 기록: Test Order 메뉴를 asis에서 tobe로 옮겨 다시 그림 (케이스 3)

## 단계

| 단계 | 끝낸 날 | 마침 점검 | 남긴 것 |
| --- | --- | --- | --- |
| 1. 시작 · 요건 정의 | 2026-12-01 | 요청자 확인 (2026-12-01) | 겹치는 다른 작업: 있음 (20261201-서보경-test-status - 같은 Test Management(TMG) 체계의 Test Status 작업, CID는 겹치지 않음) |
| 2. 근거 · 분석 | | | |
| 3. 화면 설계 | | | |
| 4. 수정 · 확인 | | | |
| 5. 완료 | | | |

이어서 작업할 곳: 2단계 · 절차 1 요건마다 읽는 강도를 정함부터

## 요청

- 요청 글: "Test Order 메뉴 옮겨줘 / 이전 asis 페이지: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-97051" (Workbench 요청 R006, 서보경, 2026-12-01)
- 공유 파일 없음. 이전 페이지 = `Test Order_asis(작업중)` (3543:97051). 그릴 곳 = 작업 페이지 `Test Order_tobe(작업중-bk)` (4515:32500, 지금 비어 있음)

## 요건 목록

### 요건 1. Test Order 메뉴의 기존 화면을 `Test Order_tobe`에 다시 그림
- 요청 상태: 최초
- 경로 분기 기준 (근거) · 읽는 강도: 8 옮겨 다시 그림 (케이스 3) · 케이스 3 (다시 그리기)
- 지나가는 단계: 1 → 2 → 3 → 4 → 5
- UI 작업: 대상 아님 (케이스 3 기본값, 4단계 UX 확정 때 다시 정함)

| 대상 화면 | 케이스 | 작업 대상 | 근거 |
| --- | --- | --- | --- |
| Test Order (TI-TMG-01) | 3 | O | |
| Test Order (LI-TMG-01) | 3 | O | 짝 화면 · 함께 고침 (요청 글이 메뉴 전체, 두 화면에 같은 기능 - asis 디스크립션 거의 같음, T에만 LIS 전송 요소) |
| Resend Results to LIS (TI-TMG-01-P) | 3 | O | 요청 글이 메뉴 전체. TI-TMG-01 #4 [Resend Results]가 여는 Popup (IA Test Order 아래, L 짝 없음) |

작업이 지나가는 단계: 1 → 2 → 3 → 4 → 5

### 찾았지만 대상 아님

다른 화면 없음 (케이스 3 다시 그리기: 요청이 바꾸는 글자 · Common UX 규칙 · 호출 관계가 없음. Dashboard(TI-DAS · LI-DAS) #0의 "Test Order"는 메뉴 이름을 말하는 설명 글이라 바뀌지 않음)

### 영향 화면

없음 - 요청이 바꾸는 글자 · Common UX 번호 · 호출 관계가 없어 1단계에서 찾을 화면이 없음. 2단계에서 정책으로 찾은 것을 더함

## 읽은 화면

| 화면 (CID) | 읽은 것 (화면 MD / 기획 프레임 / 케이스 프레임 / 호출 화면) | Figma 링크 |
| --- | --- | --- |
| Test Order (TI-TMG-01) | 화면 MD (asis, 케이스 절 포함. 참조 섹션 없음) | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-101618 |
| Test Order (LI-TMG-01) | 화면 MD (asis, 케이스 절 포함 - Case 1 · Sample 상태값 표 · Import/Export 팝업. 참조 섹션 없음) | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-97274 |
| Resend Results to LIS (TI-TMG-01-P) | 화면 MD (asis, 케이스 없음) | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-102056 |
| Dashboard (TI-DAS · LI-DAS) | 호출 화면 찾기: #0 설명 글에만 "Test Order"가 나옴 (이동 없음) | |

## 뒤 단계용 확인 항목(claude)

| # | 무엇 (절차 4번 순서 3 "뒤 단계로 넘김"의 1 ~ 5) | 관련된 곳 (CID · 디스크립션 번호) | 넘기는 곳 (2단계 / 3단계) | 이어진 번호 (Q · C · 논의 대상 ID / 근거로 풀림) |
| --- | --- | --- | --- | --- |
| 1 | 1. 기능 정의가 안 된 요소: 조회 결과가 없을 때 리스트에 무엇을 보여 주는지 없음 | TI-TMG-01 · LI-TMG-01 #2 | 3단계 | |
| 2 | 1. 기능 정의가 안 된 요소: Canceled · STAT 열의 표기 값(예: 해당이면 무엇, 아니면 `-`)이 없음 (예시 행은 모두 `-`) | TI-TMG-01 · LI-TMG-01 #2-1 | 3단계 | |
| 3 | 2. Alert · Confirm 보완 필요 지점: [Import]로 검사 오더를 일괄 등록할 때 다시 묻는 Confirm이 없음 | TI-TMG-01 · LI-TMG-01 #4 | 2단계 (Alert 카탈로그 · 정책 대조) | Q1 |
| 4 | 2. Alert · Confirm 보완 필요 지점: [Resend All]은 Confirm_031을 띄우나 [Resend Selected]는 다시 묻지 않고 바로 재전송함 | TI-TMG-01-P #5 · #6 | 2단계 (Alert 카탈로그 · 정책 대조) | 근거로 풀림 (Alert_047 카탈로그: [Resend Selected] 선택 시 바로 Alert_047, Confirm 없음) |
| 5 | 5. 대상 화면에서 찾은 고칠 점: `D.A.PC` → `D.A PC` (용어집 표준어, D.A.PC는 쓰지 않는 말) | TI-TMG-01 · LI-TMG-01 #2-1 End Date/Time, TI-TMG-01-P #2 End Date/Time | 3단계 | |
| 6 | 5. 대상 화면에서 찾은 고칠 점: `Sen Results (LIS)` → `Send Results (LIS)` (오타, 화면 글자는 Send Results (LIS)) | TI-TMG-01 #2-1 | 3단계 | |
| 7 | 5. 대상 화면에서 찾은 고칠 점: 드롭다운 리스트 항목 쉼표 빠짐 `GI-P Allplex HPV28` → `GI-P, Allplex HPV28`, `Thinprep Surepath` → `Thinprep, Surepath` | TI-TMG-01 · LI-TMG-01 #1-2 · #1-3 | 3단계 | |
| 8 | 5. 대상 화면에서 찾은 고칠 점: `[Resend] 버튼` → `[Resend Results] 버튼` (TI-TMG-01 #4 버튼 이름과 다름) | TI-TMG-01-P #0 | 3단계 | |
| 9 | 5. 대상 화면에서 찾은 고칠 점: `Prep 장비` - 용어집 `Prep 시스템`의 쓰지 않는 말 "Prep 장비(시스템을 뜻할 때)" (반영 대기 R03과 같은 곳, 질문 6 답으로 고침) | TI-TMG-01 · LI-TMG-01 #2-1 Start Date/Time · Case 1-1, TI-TMG-01-P #2 | 3단계 | |

- Module · Unit 이름 대조(케이스 3 순서 6): "응급 서랍"(→ STAT Storage의 Drawer, 반영 대기 R04 · R06), "Trolley"(용어집 Trolley 확정), "Prep 장비"(위 9). 그 밖의 Module · Unit 이름 없음

## 대상 화면의 반영 대기 항목

| 묶음 (근거) | 화면 (CID) | 항목 ID | 변경 전 | 변경 후 | 반영 / 이번엔 안 함 / 제외 (바꾸지 않음) |
| --- | --- | --- | --- | --- | --- |
| 1 오타 · 표기 (화면 글자 · `glossary/terms.csv`) | Test Order (LI-TMG-01) | LI-TMG-01-R01 | 4 ".CVS" | .CSV | 반영 (2026-12-01) |
| 1 오타 · 표기 (화면 글자 · `glossary/terms.csv`) | Test Order (LI-TMG-01) | LI-TMG-01-R04 | 2 "Test order 리스트", "응급 서랍" | Test Order 리스트, 응급 서랍 → STAT Storage의 Drawer | 반영 (2026-12-01) |
| 1 오타 · 표기 (화면 글자 · `glossary/terms.csv`) | Test Order (TI-TMG-01) | TI-TMG-01-R02 | 2 "Test order 리스트" | Test Order 리스트 | 반영 (2026-12-01) |
| 1 오타 · 표기 (화면 글자 · `glossary/terms.csv`) | Test Order (TI-TMG-01) | TI-TMG-01-R06 | 2 정의 "응급 서랍을 통해 도킹" | 응급 서랍 → STAT Storage의 Drawer | 반영 (2026-12-01) |
| 2 [Import] · [Export] (POL-COM-006 · DS-0019 · CA-0008, 항목으로 꺼내 물음) | Test Order (LI-TMG-01) | LI-TMG-01-R02 | 4 [Import]·[Export]: L-IOS는 ".CVS 파일, COMM-5-j(4/4) 팝업", T-IOS는 "OS 파일함, 엑셀파일". IA는 짝 화면 동일 | Export 파일 형식은 .csv, 저장 방법은 L-IOS 경로·USB Popup(COMM-5-j(4/4)) 그대로 (POL-COM-006). Import는 .csv와 엑셀을 모두 받음 (고객 논의 CA-0008) (2026-12-01 서보경 답 Q3 · Q4) | 반영 (2026-12-01) |
| 2 [Import] · [Export] (POL-COM-006 · DS-0019 · CA-0008, 항목으로 꺼내 물음) | Test Order (LI-TMG-01) | LI-TMG-01-R07 | [Export] 파일 형식 | 디스크립션에 넣음: 내보내는 파일 형식은 .csv (Run Report만 제외) | 반영 (2026-12-01) |
| 2 [Import] · [Export] (POL-COM-006 · DS-0019 · CA-0008, 항목으로 꺼내 물음) | Test Order (TI-TMG-01) | TI-TMG-01-R04 | 4 [Import]·[Export]: T-IOS는 "OS 파일함, 엑셀파일", L-IOS는 ".CVS 파일, COMM-5-j(4/4) 팝업". IA는 짝 화면 동일 | Export 파일 형식은 .csv, 저장 방법은 T-IOS 웹 브라우저 다운로드 (DS-0019, TI-TMG-01-R09와 같음). Import는 .csv와 엑셀을 모두 받음 (고객 논의 CA-0008) (2026-12-01 서보경 답 Q2 · Q3) | 반영 (2026-12-01) |
| 2 [Import] · [Export] (POL-COM-006 · DS-0019 · CA-0008, 항목으로 꺼내 물음) | Test Order (TI-TMG-01) | TI-TMG-01-R08 | [Export] 파일 형식 | 디스크립션에 넣음: 내보내는 파일 형식은 .csv (Run Report만 제외) | 반영 (2026-12-01) |
| 2 [Import] · [Export] (POL-COM-006 · DS-0019 · CA-0008, 항목으로 꺼내 물음) | Test Order (TI-TMG-01) | TI-TMG-01-R09 | [Export] 저장 방식: OS 파일 탐색기에서 저장 경로와 파일 이름을 정함 | 디스크립션에 넣음: [Export]를 누르면 웹 브라우저 다운로드로 바로 내려받음(저장 경로를 고르지 않음, 저장 위치는 브라우저 설정을 따름) | 반영 (2026-12-01) |
| 3 T-IOS 화면의 정보 출처 (항목으로 꺼내 물음) | Test Order (TI-TMG-01) | TI-TMG-01-R01 | 0 "T-IOS를 통해 접수 받은 검체 정보", 2-1 "T-IOS에서 수신되는 검체 ID·검사 항목·검체 타입·응급 여부" | #0: LIS에서 접수 받은 검체 정보 / #2-1 Sample ID · Product · Sample Type · STAT: LIS에서 수신되는 … (2026-12-01 서보경 답 Q5) | 반영 (2026-12-01) |
| 4 무엇으로 바꿀지 아직 정해지지 않은 항목 | Test Order (LI-TMG-01) | LI-TMG-01-R03 | 2-1 Start Date/Time "Prep 장비에서 바코드 찍은 시간" | #2-1 Start Date/Time: Prep 시스템에서 검체 바코드를 읽은 시점 (용어집 Prep 시스템, 2026-12-01 서보경 답 Q6) | 반영 (2026-12-01) |
| 4 무엇으로 바꿀지 아직 정해지지 않은 항목 | Test Order (TI-TMG-01) | TI-TMG-01-R03 | 2-1 Start Date/Time "Prep 장비에서 바코드 찍은 시간" | #2-1 Start Date/Time: Prep 시스템에서 검체 바코드를 읽은 시점 (용어집 Prep 시스템, 2026-12-01 서보경 답 Q6) | 반영 (2026-12-01) |
| 4 무엇으로 바꿀지 아직 정해지지 않은 항목 | Test Order (LI-TMG-01) | LI-TMG-01-R05 | 1-2 Product 목록이 11개로 고정 | #1-2 드롭다운 리스트 항목: Assay Pack Setting에서 등록된 검사 항목 목록을 불러옴 (2026-12-01 서보경 답 Q7) | 반영 (2026-12-01) |
| 4 무엇으로 바꿀지 아직 정해지지 않은 항목 | Test Order (TI-TMG-01) | TI-TMG-01-R05 | 1-2 Product 목록이 11개 (RP1~STI-12)로 고정 | #1-2 드롭다운 리스트 항목: Assay Pack Setting에서 등록된 검사 항목 목록을 불러옴 (2026-12-01 서보경 답 Q7) | 반영 (2026-12-01) |
| 4 무엇으로 바꿀지 아직 정해지지 않은 항목 | Test Order (LI-TMG-01) | LI-TMG-01-R06 | 2 정의는 "도킹된 상태의 검체 리스트"인데 Status에 Ordered가 있음 | #2 정의: 검사 접수된 검체 전체 리스트(Ordered 포함, 검사 항목 단위). "도킹된 상태" 글을 고침 (2026-12-01 서보경 답 Q8) | 반영 (2026-12-01) |
| 4 무엇으로 바꿀지 아직 정해지지 않은 항목 | Test Order (TI-TMG-01) | TI-TMG-01-R07 | 2 정의는 "도킹된 상태의 검체 리스트"인데 Status 필터·예시에 Ordered(검사 시작 전)가 있음 | #2 정의: 검사 접수된 검체 전체 리스트(Ordered 포함, 검사 항목 단위). "도킹된 상태" 글을 고침 (2026-12-01 서보경 답 Q8) | 반영 (2026-12-01) |

- TI-TMG-01-P: 반영 대기 항목 없음

## 근거

## 설계

## 질문 대기

| 번호 (Q) | 질문 | 관련된 곳 (CID · 디스크립션 번호) | 논의 대상 | T · L 같음 | 풀린 날 · 어떻게 |
| --- | --- | --- | --- | --- | --- |

## 변경 확인

| 번호 (C) | 기존 화면 | 바꿔 그린 것 | 화면 표기 글자 (기존 → 새) | 관련된 곳 (CID · 디스크립션 번호) | 근거 | T · L 같음 | 업데이트 메모 (O / -) | 확인한 날 · 답 (맞음 / 되돌림) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |

## 검토 질의

## 언어셋

## 요청자 확인

| # | 생긴 날 | 단계 · 절차 (질문 번호 또는 `예외`) | 물은 것 | 관련된 곳 (CID · 디스크립션 번호 · Language ID) | 답을 받을 때까지 둔 모습 (예외 질문만) | 답 (날짜) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 2026-12-01 | 1단계 · 절차 5 (질문 6) | 묶음 1 오타 · 표기: 반영 / 이번엔 안 함 | LI-TMG-01-R01 · R04, TI-TMG-01-R02 · R06 | | 반영 (2026-12-01) |
| 2 | 2026-12-01 | 1단계 · 절차 5 (질문 6) | 묶음 2 T-IOS [Export] 저장 방식: 웹 브라우저 다운로드(DS-0019) / OS 파일 탐색기 | TI-TMG-01-R04 · R09 #4 | | 웹 브라우저 다운로드 (2026-12-01) |
| 3 | 2026-12-01 | 1단계 · 절차 5 (질문 6) | 묶음 2 [Import] 받는 파일 형식: .csv와 엑셀 모두(CA-0008) / .csv만 | LI-TMG-01-R02, TI-TMG-01-R04 #4 | | .csv와 엑셀 모두 (2026-12-01) |
| 4 | 2026-12-01 | 1단계 · 절차 5 (질문 6) | 묶음 2 L-IOS [Import] · [Export]: COMM-5-j(4/4) 경로 · USB 팝업 유지, 파일 형식 .csv(.CVS 고침) - 반영 / 이번엔 안 함 | LI-TMG-01-R02 · R07 #4 | | 반영 (2026-12-01) |
| 5 | 2026-12-01 | 1단계 · 절차 5 (질문 6) | 묶음 3 TI-TMG-01 #0 · #2-1 정보 출처 "T-IOS를 통해 / T-IOS에서" → "LIS에서" / 바꾸지 않음 / 이번엔 안 함 | TI-TMG-01-R01 #0 · #2-1 | | LIS에서 (2026-12-01) |
| 6 | 2026-12-01 | 1단계 · 절차 5 (질문 6) | 묶음 4 Start Date/Time 시점 글: "Prep 시스템(Sample Pre-treatment)에서 바코드를 읽은 시점" / 모름 - 3단계 질문 대기 / 이번엔 안 함 | LI-TMG-01-R03, TI-TMG-01-R03 #2-1 | | Prep 시스템 (2026-12-01) |
| 7 | 2026-12-01 | 1단계 · 절차 5 (질문 6) | 묶음 4 #1-2 Product 목록: 검사 항목 목록 전체(`glossary/test-items.csv` 30개) / Assay Pack에 등록된 것만 / 모름 - 3단계 질문 대기 / 이번엔 안 함 | LI-TMG-01-R05, TI-TMG-01-R05 #1-2 | | assay pack setting 통해 등록된 검사 항목 리스트를 불러온다고 정의 (2026-12-01) |
| 8 | 2026-12-01 | 1단계 · 절차 5 (질문 6) | 묶음 4 #2 목록 대상: 접수된 검체 전체(Ordered 포함, 정의 글 고침) / 도킹된 검체만(Ordered 뺌) / 모름 - 3단계 질문 대기 / 이번엔 안 함 | LI-TMG-01-R06, TI-TMG-01-R07 #2 | | 접수된 검체 전체 (2026-12-01) |
| 9 | 2026-12-01 | 1단계 · 절차 5 (질문 7) | 위 요건 목록과 흐름대로 진행할지 (2단계로 넘어갈지 함께) | 요건 1 | | 이대로 진행 (2026-12-01) |

## 이 작업의 논의 대상

| 논의 대상 | 상태 (논의 중 / 결정) | 내용 한 줄 | 5단계 반영 |
| --- | --- | --- | --- |

## 이 작업이 남긴 것

- 다른 화면의 반영 대기 항목:
- 고친 카탈로그 줄:
