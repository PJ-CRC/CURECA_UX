---
status: 끝남            # 진행 중 | 끝남 | 멈춤
requester: 서보경
menu: Test Management · Test Order
cids: [TI-TMG-01, LI-TMG-01, TI-TMG-01-P]
policies: []
cid_system:
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4515-32500 (작업방 `Test Order_tobe(작업중-bk)` 페이지)
test: false
basis_start: 2026-12-01 15:34 · history dec14ca57
basis: 2026-12-07 18:11 · history ad1f23fff
basis_versions:
  rules: CURECA 작업규칙 @2026-12-07 13:28
  policy: 정책서 @2026-12-04 14:42
  glossary: 기준데이터 @2026-12-04 17:24
  screens: 화면 정의서 @2026-12-07 17:55
  common_ux: Common UX (common-ux/comm-index.md) @2026-12-07 16:09
started: 2026-12-01
---
# 작업 기록: Test Order 메뉴를 asis에서 tobe로 옮겨 다시 그림 (케이스 3)

## 단계

| 단계 | 끝낸 날 | 마침 점검 | 남긴 것 |
| --- | --- | --- | --- |
| 1. 시작 · 요건 정의 | 2026-12-01 | 요청자 확인 (2026-12-01) | 겹치는 다른 작업: 있음 (20261201-서보경-test-status - 같은 Test Management(TMG) 체계의 Test Status 작업, CID는 겹치지 않음) |
| 2. 근거 · 분석 | 2026-12-01 | 물을 것 없음 | |
| 3. 화면 설계 | 2026-12-01 | 기계 검사 통과 (2026-12-01) | 화면 MD 3개 · Figma 섹션 3개 (TI-TMG-01 · TI-TMG-01-P · LI-TMG-01), 사용자 확인 목록 질문 대기 5 · 변경 확인 13 |
| 4. 수정 · 확인 | 2026-12-07 | 통과 (2026-12-07) | UX 확정 (2026-12-07) · UI 확정 해당 없음 (요건 1 UI 작업 대상 아님, 2026-12-07 정다예 - C20 · C21을 고친 뒤 다시 물어 그대로) |
| 5. 완료 | 2026-12-07 | 통과 (2026-12-07) | 반영 |

이어서 작업할 곳: 5단계 · 끝남 (2026-12-07). 절차 1 최종 확인(논의 대상 없음, 반영 대기 16개, 새 CID · IA 바뀜 없음, User Type · Client Mode 표와 같음, 언어셋 신규 3 · 변경 2 · DB 맞춤 13, 반영) → 절차 2: IA 해당 없음 · 반영 대기 16개 반영 완료로 closed.md · User Type 해당 없음 · 정책 해당 없음(논의 대상 없음) · 언어셋 원본 반영(test-management · sample-tracking · history, 새 ID LID-TMG-043 ~ 049 화면 MD에 채움) · 화면 변경 이력 2줄 · Alert / Confirm 해당 없음(고친 카탈로그 줄 없음) · 모아 둔 질문 없음 → 절차 3 마침 점검 통과.

## 요청

- 요청 글: "Test Order 메뉴 옮겨줘 / 이전 asis 페이지: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-97051" (Workbench 요청 R006, 서보경, 2026-12-01)
- 이어 받음: 정다예 (2026-12-02, Workbench 요청 HVT8-R011 "사용자 확인 목록 해결할꺼야") - 4단계 절차 1부터
- 공유 파일 없음. 이전 페이지 = `Test Order_asis(작업중)` (3543:97051). 그릴 곳 = 작업 페이지 `Test Order_tobe(작업중-bk)` (4515:32500, 지금 비어 있음)

## 요건 목록

### 요건 1. Test Order 메뉴의 기존 화면을 `Test Order_tobe`에 다시 그림
- 요청 상태: 최초
- 경로 분기 기준 (근거) · 읽는 강도: 8 옮겨 다시 그림 (케이스 3) · 케이스 3 (다시 그리기)
- 지나가는 단계: 1 → 2 → 3 → 4 → 5
- UI 작업: 대상 아님 (확정 2026-12-07, 정다예. Claude가 고친 것으로 정한 값은 `대상`(TI-TMG-01 #2-2 노출 개수 Dropdown 추가 · `{n} Items` 신규, TI · LI-TMG-01 #2 `No results found.` 신규)이었으나 요청자가 `대상 아님`으로 정함)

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

요건 1 · 읽는 강도: 케이스 3 (다시 그리기). basis 없는 화면(케이스 3)이라 basis 뒤 바뀐 것 보기는 하지 않음.

**읽은 자료 목록**

| 요건 | 종류 | 자료 (ID · 파일) | 연결 근거 (왜 이 요건과 관련 있나) | 설계에 씀 (O / -) | 쓰는 화면 · 요소 | 설계에 쓸 규칙 (번호 · 문장, `-`면 쓰지 않는 이유) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 정책 | POL-SMP-001 | ① cids에 TI-TMG-01 · LI-TMG-01, ③ 화면 MD 관련 정책 | O | TI · LI #1-5 Status · #2-1 Status · Case 1 · LI Sample 상태값 표 | 정의: Sample 상태는 Ordered, Ready, Running, Completed, Failed, Not Tested. 로딩 = Prep 시스템이 Sample Barcode를 읽는 것. 규칙 1: LIS에서 오더를 받으면 Ordered. 규칙 2: Trolley 도킹(또는 STAT Storage) 뒤 [Run Start]를 누르면 Ordered가 모두 Ready. 규칙 3: 로딩되어 진행되면 Running, 정상 끝 Completed, 실패 Failed. 규칙 4: Ready였던 Sample이 Prep 시스템에서 진행되지 못한 채 회수되면 Not Tested (Barcode 훼손 · Socket 위치 Barcode 불일치). 규칙 6: [Run Start] 뒤 Run이 중단되어 Prep 시스템에 들어가지 못한 채 Trolley가 도킹 해제되면 다시 Ordered. 규칙 7: Failed 결과는 LIS로 보내지 않음 |
| 1 | 정책 | POL-SMP-002 | ① cids, ③ | O | TI · LI #2-1 Order Date · Start · End Date/Time · Canceled Date, TI-TMG-01-P #2 | 정의 Sample 단위(Test Order): Start = Prep 쪽에서 Sample Barcode를 읽은 시점, End = L-IOS가 D.A PC에서 그 검사 결과를 받은 시점. 규칙 1: Order Date · Canceled Date는 LIS에서 오더를 받은 일자 · 취소된 일자. 규칙 4: 일시는 YYYY-MM-DD hh:mm:ss |
| 1 | 정책 | POL-SMP-003 | ① cids, ③ | - | | (재검사 절차 규칙이라 Test Order 화면 요소에 쓰이지 않음) |
| 1 | 정책 | POL-SMP-005 | ① cids, ③ | O | TI · LI #0 · #2 (검사 항목 단위 리스트), #3 Total Products | 정의: Product 단위 = Sample 하나의 검사 항목 하나를 한 줄로 셈. 규칙 2: Test Order는 Product 단위로 보여 줌 |
| 1 | 정책 | POL-SMP-006 | ① cids, ③ | O | TI · LI #2-1 Canceled · Canceled Date · Case 1-3 | 규칙 1: 검사가 시작된 뒤 오더가 취소되어도 검사를 끝까지 진행함. 규칙 2: 진행 중이어도 오더가 취소된 시점에 취소 여부와 Canceled Date를 보여 줌 |
| 1 | 정책 | POL-SMP-008 | ① cids, ③ | O | TI · LI #3 STAT · #1 STAT Only · #2-1 STAT | 정의: STAT Sample = STAT Storage로 넣는 응급 Sample. 규칙 3: Test Order와 Run 준비 화면은 Total Sample과 함께 STAT Sample 수를 따로 보여 줌 |
| 1 | 정책 | POL-COM-006 | ① cids, ③ · 반영 대기 R02 · R04 · R07 · R08 · R09 | O | TI · LI #4 [Import] · [Export] | 규칙 1: 내보내는 파일은 모두 .csv ("엑셀파일", ".CVS", CSV는 .csv로 씀). 규칙 3: T-IOS는 [Export]를 누르면 웹 브라우저 다운로드로 바로 내려받음(저장 경로를 고르지 않음), 저장 위치는 브라우저 설정 (DS-0019). 규칙 4: L-IOS는 [Export]를 누르면 경로 저장 또는 USB 저장을 고르는 Popup (Common UX COMM-5-m(2/4) Import / Export Popup), 기본 경로는 System Setting의 Export / Import Location. 표: Test Management TI · LI-TMG-01 = Test Order 목록. 규칙 5: Test Order의 [Import]는 .csv와 엑셀 파일을 모두 받음. 예외: Import 형식은 고객과 다시 정함 (CA-0008) |
| 1 | 정책 | POL-TST-010 | ① cids | O | TI · LI #1-2 Product · #1-3 Sample Type · 예시 값 | 규칙 1: 검사 항목 · 검체 타입은 Assay Pack(Master, PCR 파일)에서 받아 보여 줌. 화면설계서의 예시 값도 이 실제 값(`glossary/test-items.csv`, `glossary/sample-types.csv`)을 씀 (요청자 답 Q7 "Assay Pack Setting에서 등록된 검사 항목 목록"과 같은 방향) |
| 1 | 기준 자료 | `glossary/status-values.csv` Sample 상태 | ④ POL-SMP-001 data | O | TI · LI #1-5 드롭다운 · #2-1 Status · LI Sample 상태값 표 | 순서: Ordered (Gray) · Ready (Blue) · Running (Green) · Completed (Navy) · Failed (Red) · Not Tested (Orange), 컴포넌트 Status/Sample |
| 1 | 기준 자료 | `glossary/test-items.csv` | ④ POL-TST-010 data | O | TI · LI #1-2 · 예시 행 Product, TI-TMG-01-P 예시 | 검사 항목 30종 (UI 표기 RP1 · RP2 · RP3 · PB · … · GI-B1 · GI-B2 · GI-P · Allplex HPV28 · STI-12 · …). 기존 예시 값은 모두 목록에 있음 |
| 1 | 기준 자료 | `glossary/sample-types.csv` | ④ POL-TST-010 data | O | TI · LI #1-3 드롭다운 · 예시 행 Sample Type | 14종: Swab, Aspirate, BAL, Saliva, Sputum, Raw stool, Cary-blair, eNAT stool, Fecal swab, Thinprep, Surepath, Cellpreserv, Urine, Semen (기존 #1-3 목록과 같음, 쉼표만 빠짐) |
| 1 | Alert · Toast | `alert/alert-catalog.csv` Alert_031 | 디스크립션 #4 | O | TI · LI #4 [Import] | Alert_031 Error · "Invalid file format." / "The file format is incorrect. Please check the file and try again using the provided template." · OK 선택 시 Alert 닫힘. 사용 화면 LI-TMG-01, TI-TMG-01 |
| 1 | Alert · Toast | `alert/alert-catalog.csv` Confirm_031 | 디스크립션 TI-TMG-01-P #5 | O | TI-TMG-01-P #5 [Resend All] | Confirm_031 Progress · "Resend all test results?" / "All {N} test results will be resent to LIS." · Resend → 전체 항목 LIS로 재전송 요청 & Alert_047 / Cancel → 변경 없음 |
| 1 | Alert · Toast | `alert/alert-catalog.csv` Alert_047 | 디스크립션 TI-TMG-01-P #5 · #6 | O | TI-TMG-01-P #5 · #6 | Alert_047 Done · "Resend requested." / "The test results have been sent to LIS for resending." · 조건: [Resend Selected] 선택 / Confirm_031에서 [Resend] 선택 · OK → Alert 닫힘 & TI-TMG-01 리스트 갱신 |
| 1 | 기준 자료 | `policy/permission-matrix.csv` Test Management | 0번 User Type 확인 | O | TI · LI #0, TI-TMG-01-P #0 (Popup은 속한 메뉴 줄) | Test Management: Service O · Admin O · User O |
| 1 | 기준 자료 | `policy/client-mode-matrix.csv` Test Management > Test Order | 0번 L-IOS Client Mode 확인 (LI만) | O | LI #0 | Main Mode O · Console Mode O · MS Mode O |
| 1 | 장비 | `policy/modules/` | ⑤ 화면에 Module 이름 없음 (Prep 시스템은 System 용어) | - | | (Module 문서를 쓸 요소 없음) |
| 1 | 논의 대상 | DS-0019 | 글자로 찾음 (TI-TMG-01 cids) | O | TI #4 [Export] | 종료: T-IOS [Export]는 웹 브라우저 다운로드로 바로 내려받음 (POL-COM-006 규칙 3에 반영됨) |
| 1 | 논의 대상 | DS-0001 · DS-0004 · DS-0008 | 글자로 찾음 (Test Order · cids) | - | | (모두 종료. DS-0008 "팝업 → Popup"은 용어 목록으로 씀) |

**관련 자료 없는 영역 · 요소**

| 화면 · 영역 · 요소 | 근거로 삼는 것 |
| --- | --- |
| TI · LI #1-1 Sample ID 입력 · #1-4 Date · #1-6/#1-7 · #1-7/#1-8 Canceled Only · STAT Only · #5 페이지네이션 | 관련 자료 없음. 기존 UX 화면설계서만 근거 (Common UX는 3단계) |
| TI #1-6 LIS Transmission · #2-1 Send Results (LIS), TI-TMG-01-P 전체(리스트 대상 · 정렬 · 버튼) | 관련 자료 없음 (LIS 재전송 정책 없음, Alert · Confirm 카탈로그만 있음). 기존 UX 화면설계서만 근거 |
| TI · LI #2 정렬 · #3 요약 지표(Total Samples · Total Products) | 관련 자료 없음 (POL-SMP-005 · 008은 단위 · STAT 수만). 기존 UX 화면설계서만 근거 |
| TI · LI #2 목록 대상 (접수된 검체 전체) | 요청자 답 Q8 (2026-12-01). POL-SMP-001 규칙 1(LIS 오더 접수 = Ordered)과 맞음 |

**대조**

| 요건 · 화면 · 요소 | 결과 | 근거 | 다음 |
| --- | --- | --- | --- |
| 1 · TI · LI #1-5 Status 드롭다운 순서 "All, Ordered, Ready, Not Tested, Running, Completed, Failed" | 기존 화면이 정책과 다름 | `glossary/status-values.csv` Sample 상태 순서 (Not Tested 맨 끝) | C1 |
| 1 · TI · LI #2-1 · TI-TMG-01-P #2 "D.A.PC" | 기존 화면이 정책과 다름 | `glossary/terms.csv` D.A PC, POL-SMP-002 | C2 |
| 1 · TI · LI #2-1 · TI-TMG-01-P #2 Start Date/Time "Prep 장비에서 바코드 찍은 시간 시점" | 기존 화면이 정책과 다름 | POL-SMP-002 정의, `glossary/terms.csv` Prep 시스템, 반영 대기 R03 (요청자 답 Q6) | C3 |
| 1 · TI · LI #2 "Test order 리스트", "응급 서랍" | 기존 화면이 정책과 다름 | `glossary/terms.csv` Drawer, 반영 대기 TI-R02 · R06 · LI-R04 | C4 |
| 1 · TI · LI #2 정의 "도킹된 상태의 검체 리스트" | 기존 화면이 정책과 다름 | 반영 대기 TI-R07 · LI-R06 (요청자 답 Q8), POL-SMP-001 규칙 1 | C5 |
| 1 · TI #0 · #2-1 "T-IOS를 통해 / T-IOS에서 수신되는" | 기존 화면이 정책과 다름 | 반영 대기 TI-R01 (요청자 답 Q5), POL-SMP-001 규칙 1 · POL-SMP-002 규칙 1 (LIS에서 받음) | C6 |
| 1 · TI · LI #4 [Import] 형식 "CSV" · ".CVS" | 기존 화면이 정책과 다름 | POL-COM-006 규칙 5, 반영 대기 TI-R04 · LI-R02 (요청자 답 Q3) | C7 |
| 1 · TI #4 [Export] "윈도우 탐색기가 호출되며 경로 지정" | 기존 화면이 정책과 다름 | POL-COM-006 규칙 1 · 3, DS-0019, 반영 대기 TI-R04 · R08 · R09 (요청자 답 Q2) | C8 |
| 1 · LI #4 [Import] · [Export] ".CVS", Export 형식 | 기존 화면이 정책과 다름 | POL-COM-006 규칙 1 · 4, 반영 대기 LI-R01 · R02 · R07 (요청자 답 Q4). Common UX 번호는 정책이 COMM-5-m(2/4), 기존 화면은 COMM-5-j(4/4) - 3단계에서 comm-index로 확인 | C9 |
| 1 · TI · LI #1-2 Product 목록 11개 고정 | 기존 화면이 정책과 다름 | POL-TST-010 규칙 1, 반영 대기 TI-R05 · LI-R05 (요청자 답 Q7) | C10 |
| 1 · TI-TMG-01-P #0 User Type 없음 (머리말 user_type 비어 있음) | 기존 화면이 정책과 다름 | `policy/permission-matrix.csv` Test Management (Service · Admin · User) | C11 |
| 1 · TI · LI #0 User Type · LI L-IOS Client Mode | 정책에 있음 | 권한 · 모드 표와 asis 머리말 값이 같음 | 3단계에서 0번에 적음 |
| 1 · TI · LI #4 [Import] 일괄 등록 전 Confirm | 정책에 없음 (카탈로그에 해당 Confirm 없음) | 뒤 단계용 확인 항목 3 | Q1 (화면에서 물음, 정책을 바꾸는 일은 아님) |

**정책 수정 범위**

| # | 바꿈 / 더함 | 정책 ID · 규칙 (또는 기준 자료) | 변경 전 | 변경 후 (안) | 논의 대상 |
| --- | --- | --- | --- | --- | --- |
| (없음 - 요청자 답 Q2 · Q3 · Q7 · Q8이 POL-COM-006 · POL-TST-010 · POL-SMP-001과 같은 방향. Q1은 화면 질문 대기로 둠) | | | | | |

**용어 목록**

| 원래 표현 | 표준어 | 어디서 | 새 용어면 처리 | 찾은 때 (2단계 / 3단계) |
| --- | --- | --- | --- | --- |
| D.A.PC | D.A PC | TI · LI #2-1 End Date/Time, TI-TMG-01-P #2 | | 2단계 |
| Prep 장비 | Prep 시스템 | TI · LI #2-1 Start Date/Time · Case 1-1 · LI Sample 상태값 표, TI-TMG-01-P #2 | | 2단계 |
| 바코드 | Barcode | TI · LI #2-1 · Case 1-1 · Case 패널 2 · LI Sample 상태값 표, TI-TMG-01-P #2 | | 2단계 |
| 응급 서랍 | STAT Storage의 Drawer | TI · LI #2 정의 | | 2단계 |
| 검체 | Sample | TI · LI #0 · #1-1 · #1-3 · #1-7 · #1-8(L #1-6 · #1-7) · #2 · #2-1 · Case 1, TI-TMG-01-P #2 | | 2단계 |
| 팝업 | Popup | TI · LI #4, TI-TMG-01-P #0 · #5 · #6 | | 2단계 |
| 표출 (항목 · 값) | 노출 | TI · LI #2-1 · #3 | | 2단계 |
| Check box, 체크박스 | Checkbox | TI #1-7 · #1-8, LI #1-6 · #1-7, TI-TMG-01-P #2-2 · #5 | | 2단계 |
| Test order 리스트 | Test Order 리스트 | TI · LI #2 제목 | | 2단계 |
| .CVS, 엑셀파일, CSV | .csv | LI #4, TI #4 | | 2단계 |

## 설계

### 화면별 작업
| T · L 한 쌍 | 따른 케이스 | 요건 번호 | 섹션 | 기획 프레임 | 상태 · 케이스 프레임 |
| --- | --- | --- | --- | --- | --- |
| TI-TMG-01 / LI-TMG-01 | 3 | 1 | [TI-TMG-01](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4531-31587) · [LI-TMG-01](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4531-31593) | [TI-TMG-01](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4537-28970) · [LI-TMG-01](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4585-3023) | 작업 중 · [TI-TMG-01/Case](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4539-1049) · [LI-TMG-01/Case](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4588-2486) |
| TI-TMG-01-P / - (짝 없음) | 3 | 1 | [TI-TMG-01-P](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4531-31588) | [TI-TMG-01-P](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4537-29882) | 작업 중 · 케이스 없음 |

### 컴포넌트 없이 그린 요소
| 요소 이름 (종류) | 하는 일 | 쓴 곳 (CID · 디스크립션 번호) | 어디서 (후보 ID / 신규로 만듦 / 기존 화면에서 따옴) | 원본 요약 (기존 화면에서 따옴만: 크기 · 모서리 · 줄 × 칸 · 도형 · 글자 · 인스턴스) | Figma 링크 |
| --- | --- | --- | --- | --- | --- |
| 콘텐츠 영역 바탕 (바탕 도형) | 화면 콘텐츠 바탕 | TI-TMG-01 · LI-TMG-01 #0 | 기존 화면에서 따옴 | 1701×983 · r0 · 도형 1 · 글 0 · 인스턴스 0 (TI y 48 · LI y 49, 원본 Rectangle 39592584) | [TI](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4537-28971) · [LI](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4585-3024) |
| 검색 영역 바탕 (영역 틀) | 검색 조건 묶음 바탕 | TI-TMG-01 · LI-TMG-01 #1 | 기존 화면에서 따옴 | TI 1639×120 · LI 1639×68 · r0 · 도형 1 (원본 Rectangle 39592585) | [TI](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4537-28972) |
| 목록 영역 바탕 · 목록 상단 줄 (영역 틀) | 리스트 · 요약 줄 바탕 | TI-TMG-01 · LI-TMG-01 #2 | 기존 화면에서 따옴 | 바탕 TI 1639×706 · LI 1639×746, 상단 줄 1639×56 · r0 · 도형 0 · 글 0 (원본 table/row-base 틀) | [TI](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4537-29220) |
| Items (건수 글) | 조회 건수 표시 | TI-TMG-01 · LI-TMG-01 #2 | 기존 화면에서 따옴 | 75×20 · r0 · 도형 0 · 글 2 · 인스턴스 0 (원본 Frame 77) | [TI](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4537-29265) |
| 검사 오더 정보 요약 (요약 줄 틀) | Total Samples · STAT · Total Products 표시 | TI-TMG-01 · LI-TMG-01 #3 | 기존 화면에서 따옴 | 402×40 · r8 · 1줄 × 3칸 · 도형 2 · 글 6 · 인스턴스 0 (원본 Title 프레임) | [TI](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4537-29268) |
| Canceled Only · STAT Only 글 (Checkbox 옆 글) | Checkbox 이름 | TI-TMG-01 #1-7 · #1-8, LI-TMG-01 #1-6 · #1-7 | 기존 화면에서 따옴 (Checkbox 컴포넌트에 글 칸 없음) | 105×20 · 74×20 · 글 1씩 | [TI](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4537-29195) |
| Product Tag (원격 라이브러리 Tag Status) | 검사 항목 약어 칩 | TI-TMG-01 · LI-TMG-01 #2-1 Product, TI-TMG-01-P #2 | 기존 화면에서 따옴 (원본과 같은 컴포넌트, Common UX에 없음) | 칩 1개 · 글 1 · 행마다 1 (10행) | [TI 목록](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4537-29340) |
| STAT 점 (원격 라이브러리 Frame/Instrument_Status) | 응급 Sample 표시 | TI-TMG-01 · LI-TMG-01 #2-1 STAT | 기존 화면에서 따옴 (원본과 같은 컴포넌트, Common UX에 없음) | 24×24 · 원 1 · TI 7행 · LI 6행 (L 원본대로) | [LI 목록](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4585-3023) |
| Popup 틀 · Dim (프레임) | 재전송 대상 선택 Popup 틀 | TI-TMG-01-P #0 | 기존 화면에서 따옴 (Common UX에 Popup 틀 컴포넌트 없음) | Popup 1440×917 · r0 · 도형 27 · 글 83 · 인스턴스 101, Dim 1920×1031 | [TI-TMG-01-P](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4537-29884) |
| Sample 상태값 표 (맞는 Variant 없음: Status 칸에 상태 칩과 설명 글이 함께, 여러 줄 셀) | Sample 상태값 · case · Run Flow 표 | LI-TMG-01 Case 2 (#2-1) | 기존 화면에서 따옴 (원본 `3543:97944`). Table/Header Cell · Table/Cell로 바꿀 여지: case · Run Flow 글 칸 | 1567×376 · r0 · 7줄(머리 포함) × 3칸 · 도형 6 · 글 28 · 인스턴스 47 (Table×9, Table/Filled Table Cell×6, Icon×4, Title×4 - 원격 라이브러리 그대로) | [조각 2-1](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4588-2893) |
| Import / Export Popup (COMM-5-m(2/4), Common UX에 컴포넌트 없음) | 저장 위치 선택 Popup | LI-TMG-01 Case 3 (#4) | 기존 화면에서 따옴 (원본 `3543:97870` · `3543:97907`) | 500×384 · r16 · 도형 13 · 글 6 · 인스턴스 0 (각각) | [조각 3-1](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4588-3134) · [조각 3-2](https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4588-3174) |

### 근거로 풀린 것
| 질문 | 푼 근거 |
| --- | --- |
| [Resend Selected]를 누를 때 다시 묻는 Confirm이 없음 (뒤 단계 4) | Alert_047 카탈로그: [Resend Selected] 선택 시 바로 Alert_047 |

### 찾은 것
- 화면 MD 3개를 asis에서 tobe로 씀 (2026-12-01). 디스크립션 번호는 기존 그대로, 제거된 요소 · 제거된 문구 없음
- 공통 UX 참고 번호를 새 번호로 바꿈 (변경 확인 없음, 케이스 3 3-3): COMM-5-s → 5-p, 5-f(1/2) · (2/2) → 5-h(1/2), 5-d(1/5) → 5-h(2/2) · 5-d, 5-m → 5-g, 5-i → 5-l, 5-j(4/4) → 5-m(2/4), 상태 값 COMM-4-a → 4-a(4/4). 기존에 참고 줄이 없던 1-1 · 1-7 · 1-8(L 1-6 · 1-7) · TI-TMG-01-P 2 · 2-1 · 2-2에 그 요소의 공통 UX 참고를 적음
- 규칙에 없어 판단한 곳: TI-TMG-01-P #2 "T-IOS에서 수신되는"은 TI-TMG-01-R01과 같은 문제로 보이나 이 화면에는 반영 대기 항목이 없어 기존대로 둠 (5단계 반영 대기 후보)
- 기존 원본 확인(3단계, Figma 읽기만): TI · LI-TMG-01 표 머리에 정렬 아이콘 없음, TI-TMG-01-P는 Order Date · Start · End Date/Time 머리에 숨긴 정렬 아이콘만 있음. TI-TMG-01에 노출 개수 Dropdown 없음
- 3단계 그리기 (2026-12-01, 이어 받은 세션): TI-TMG-01-P 패널 · 라벨(C2 · C3) · 사용자 확인 목록, LI-TMG-01(T 복제 뒤 L 차이: L-IOS LNB · GNB, 검색 한 줄(LIS Transmission 없음), Send Results (LIS) 열 · 노출 개수 Dropdown · [Resend Results] 없음, 열 너비 원본대로, STAT 점 1 ~ 6행) · LI-TMG-01/Case(Case 1은 T 케이스 복제 뒤 STAT 점을 L 원본대로, Case 2 · 3은 L 원본 조각을 따와 Inter로)를 그림. TI-TMG-01/Case가 기획 프레임과 겹쳐(y 2240) 기획 프레임 아래 100px로 옮김
- LI-TMG-01 화면 MD #2-1에 `케이스 참고 : LI-TMG-01/Case > Case 2` 줄을 더함 (Case 2의 디스크립션 번호가 2-1인데 참고 줄이 없었음, 마침 점검 5)
- LI-TMG-01 Date(1-4): 원본 너비 403에서 기간 글자가 잘려(Inter) 407로 넓히고 뒤 요소(Status · Checkbox)를 4px 옮김. Case 3 Popup 조각의 설명 글 칸도 Inter 글 폭에 맞춰 넓힘 (공통 3-10)
- 용어 점검(3단계 절차 3): TI-TMG-01-P #5 "체크박스" → Checkbox. LI-TMG-01 Case 2 조각(따온 표)의 글을 화면 MD 케이스 블록 표기로 맞춤(검체 → Sample, Prep 장비 → Prep 시스템, 바코드 → Barcode)
- 4단계 절차 1 (2026-12-02, 정다예 답 HVT8-R011): TI-TMG-01 화면 MD #2 「정렬 가능한 컬럼 항목 : Order Date, Start Date/Time, End Date/Time, Canceled Date」가 C13(없음 · 기존 화면에 정렬 아이콘 없음)과 달라 C13대로 「없음」으로 고침(LI · TI-TMG-01-P는 이미 없음). Q2는 다른 tobe 화면처럼 디스크립션 줄로만 적음(No Data 케이스 프레임은 더하지 않음). 화면 MD를 변경 확인 줄보다 먼저 고침(같은 차례 안)
- asis 페이지 업데이트 메모 자리 (그릴 때 옮김): TI-TMG-01 옆 `Frame 2095591101` (3543:102227, 230×154, 메모로 보임 - 그릴 때 확인), LI-TMG-01 옆 `ver` 3543:97643 · 3543:98012, TI-TMG-01-P 옆 `ver` 3543:102677. 진행상태-기획 3543:97268 (T 줄) · 3543:98011, 메뉴 보드는 Group 15 / Group 10 근처 - 그릴 때 확인

## 질문 대기

| 번호 (Q) | 질문 | 관련된 곳 (CID · 디스크립션 번호) | 논의 대상 | T · L 같음 | 풀린 날 · 어떻게 |
| --- | --- | --- | --- | --- | --- |
| Q1 | [Import]로 파일을 고른 뒤 검사 오더를 일괄 등록하기 전에 다시 묻는 Confirm을 둘지 (Alert 카탈로그에 해당 Confirm 없음) | TI-TMG-01 · LI-TMG-01 #4 | | O | 2026-12-02 · 두지 않음 - 기존 화면대로 (정다예) |
| Q2 | 조회 결과가 없을 때 리스트 안내 문구 (Common UX No Data는 문구를 화면에서 정함, 기존 화면에 없음) | TI-TMG-01 · LI-TMG-01 #2 | | O | 2026-12-02 · No results found. → C18 (정다예) |
| Q3 | Canceled · STAT 열에 값이 있을 때의 표기 (기존 디스크립션에 없음, 예시 행은 모두 `-`) | TI-TMG-01 · LI-TMG-01 #2-1 | | O | 2026-12-02 · 그린 대로 → C19 (정다예) |
| Q4 | Sample Type 드롭다운 순서 (Common UX 4-a(1/4)는 검체 유형 풀네임 알파벳 오름차순, 풀네임 자료가 없어 기존 순서로 둠) | TI-TMG-01 · LI-TMG-01 #1-3 | | O | 2026-12-02 · 지금 표기가 풀네임, 표기 알파벳순 → C17 (정다예) |
| Q5 | Send Results (LIS) 값 Success · Failed 칩 색 (상태값 표에 없음, Status Base Green · Red로 그림) | TI-TMG-01 #2-1 | | X (TI만) | 2026-12-02 · Green · Red 그대로 (정다예) |

## 변경 확인

| 번호 (C) | 기존 화면 | 바꿔 그린 것 | 화면 표기 글자 (기존 → 새) | 관련된 곳 (CID · 디스크립션 번호) | 근거 | T · L 같음 | 업데이트 메모 (O / -) | 확인한 날 · 답 (맞음 / 되돌림) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| C1 | Status 드롭다운 All, Ordered, Ready, Not Tested, Running, Completed, Failed | 상태값 표 순서 All, Ordered, Ready, Running, Completed, Failed, Not Tested로 씀 (status-values.csv) | | TI-TMG-01 · LI-TMG-01 #1-5 | `glossary/status-values.csv` Sample 상태 | O | O | 맞음 (2026-12-02) |
| C2 | D.A.PC | D.A PC로 씀 (용어집) | | TI-TMG-01 · LI-TMG-01 #2-1, TI-TMG-01-P #2 | `glossary/terms.csv` D.A PC | O | - | 맞음 (2026-12-02) |
| C3 | Start Date/Time "Prep 장비에서 바코드 찍은 시간 시점" | Prep 시스템에서 Sample Barcode를 읽은 시점으로 씀 (POL-SMP-002) | | TI-TMG-01 · LI-TMG-01 #2-1, TI-TMG-01-P #2 | POL-SMP-002 정의, 반영 대기 LI-TMG-01-R03 · TI-TMG-01-R03 (요청자 답 Q6) | O | - | 맞음 (2026-12-02) |
| C4 | #2 "Test order 리스트", "응급 서랍" | Test Order 리스트로 씀 ("응급 서랍" 글은 C5로 정의 문장이 바뀌어 없어짐) | | TI-TMG-01 · LI-TMG-01 #2 | `glossary/terms.csv`, 반영 대기 LI-TMG-01-R04 · TI-TMG-01-R02 · R06 | O | - | 맞음 (2026-12-02) |
| C5 | #2 정의 "도킹된 상태의 검체 리스트" | 검사 접수된 Sample 전체 리스트(Ordered 포함, 검사 항목 단위)로 씀 | | TI-TMG-01 · LI-TMG-01 #2 | 반영 대기 LI-TMG-01-R06 · TI-TMG-01-R07 (요청자 답 Q8), POL-SMP-001 규칙 1 | O | O | 맞음 (2026-12-02) |
| C6 | #0 "T-IOS를 통해 접수 받은", #2-1 "T-IOS에서 수신되는" | LIS에서 접수 · 수신되는 정보로 씀 | | TI-TMG-01 #0 · #2-1 | 반영 대기 TI-TMG-01-R01 (요청자 답 Q5) | X (TI만) | O | 맞음 (2026-12-02) |
| C7 | [Import] 형식 CSV (L은 .CVS) | .csv와 엑셀 파일을 모두 받음 (POL-COM-006 규칙 5) | | TI-TMG-01 · LI-TMG-01 #4 | POL-COM-006 규칙 5, 반영 대기 TI-TMG-01-R04 · LI-TMG-01-R02 (요청자 답 Q3) | O | O | 맞음 (2026-12-02, 처음 「되돌림」 답이 POL-COM-006 규칙 5와 부딪쳐 다시 물어 「맞음 - 그대로」) |
| C8 | [Export] 윈도우 탐색기로 경로 지정 | 웹 브라우저 다운로드로 바로 내려받음(저장 경로 고르지 않음), 파일 형식 .csv (POL-COM-006 규칙 1 · 3) | | TI-TMG-01 #4 | POL-COM-006 규칙 1 · 3, DS-0019, 반영 대기 TI-TMG-01-R04 · R08 · R09 (요청자 답 Q2) | X (TI만) | O | 맞음 (2026-12-02) |
| C9 | [Import] · [Export] ".CVS", Export 형식 없음 | 파일 형식 .csv, [Export]는 경로 · USB 저장 Popup 그대로 (POL-COM-006 규칙 1 · 4) | | LI-TMG-01 #4 | POL-COM-006 규칙 1 · 4, 반영 대기 LI-TMG-01-R01 · R02 · R07 (요청자 답 Q4) | X (LI만) | - | 맞음 (2026-12-02) |
| C10 | #1-2 Product 드롭다운 목록 11개 고정 | Assay Pack Setting에서 등록된 검사 항목 목록을 불러옴, 검사 항목 약어 알파벳 오름차순 (POL-TST-010 규칙 1, Common UX 4-a(1/4)) | | TI-TMG-01 · LI-TMG-01 #1-2 | POL-TST-010 규칙 1, 반영 대기 TI-TMG-01-R05 · LI-TMG-01-R05 (요청자 답 Q7) | O | O | 맞음 (2026-12-02) |
| C11 | #0 User Type 없음 | User Type : Service, Admin, User (Test Management 메뉴 줄) | | TI-TMG-01-P #0 | `policy/permission-matrix.csv` Test Management | X (TI 단독) | - | 맞음 (2026-12-02) |
| C12 | 노출 개수 Dropdown 없음 | 2-2 노출 개수 Dropdown 추가 (Common UX Basic Table, T-IOS는 노출 개수 선택) | 없음 → {n} Items | TI-TMG-01 #2-2 | Common UX COMM-5-g | X (TI만) | O | 맞음 (2026-12-02) |
| C13 | 정렬 가능한 컬럼 정의 없음 | 정렬 가능한 컬럼 항목 : 없음 (기존 화면에 정렬 아이콘 없음) | | TI-TMG-01 · LI-TMG-01 #2, TI-TMG-01-P #2 | 기존 화면 (3단계 Figma 확인) | O | - | 맞음 (기존 화면, 2026-12-01) |
| C14 | 페이지네이션 유형 없음 | 유형 : Type 1 Number (기존 화면 Number Pagination) | | TI-TMG-01 · LI-TMG-01 #5, TI-TMG-01-P #3 | 기존 화면, Common UX COMM-5-l | O | - | 맞음 (기존 화면, 2026-12-01) |
| C15 | "Sen Results (LIS)", "[Resend] 버튼", "Thinprep Surepath" | Send Results (LIS), [Resend Results] 버튼, Thinprep, Surepath (오타 · 쉼표) | | TI-TMG-01 #2-1 · #1-3, LI-TMG-01 #1-3, TI-TMG-01-P #0 | 화면 글자 · `glossary/sample-types.csv` | O | - | 맞음 (오타, 2026-12-01) |
| C16 | LI-TMG-01/Case의 번호 없는 두 조각 (Sample 상태값 표, Import/Export Popup) | Case 2. Sample 상태값 · Case 3. Import / Export 기능 선택 시 노출 Popup으로 번호를 붙임 (끝 번호 다음 번호) | | LI-TMG-01 Case 2 · Case 3 (#2-1 · #4 케이스 참고) | 케이스 3 3-2 번호 규칙 | X (LI만) | - | 맞음 (2026-12-02) |
| C17 | #1-3 Sample Type 드롭다운 All, Swab, Aspirate, BAL, Saliva, Sputum, Raw stool, Cary-blair, eNAT stool, Fecal swab, Thinprep, Surepath, Cellpreserv, Urine, Semen | All 다음 알파벳 오름차순 (Aspirate ~ Urine) | | TI-TMG-01 · LI-TMG-01 #1-3 | Q4의 답 | O | O | 맞음 (2026-12-02) |
| C18 | #2 조회 결과가 없을 때 안내 없음 | 'No results found.' 노출 (디스크립션) | 없음 → No results found. | TI-TMG-01 · LI-TMG-01 #2 | Q2의 답 | O | O | 맞음 (2026-12-02) |
| C19 | #2-1 Canceled · STAT 값 표기 설명 없음 | Canceled 아이콘 / '-', STAT 점 / 빈 칸으로 적음 (그린 대로) | | TI-TMG-01 · LI-TMG-01 #2-1 | Q3의 답 | O | - | 맞음 (2026-12-02) |
| C20 | #4 [Resend Results] 버튼 | 버튼 글자를 언어셋 DB 글자 Resend로 고침 (UX 확정 뒤) | Resend Results → Resend | TI-TMG-01 #4, TI-TMG-01-P #0 (호출되는 곳) | 요청자 확인 13의 답 | X (TI만, L에는 버튼 없음) | O | 맞음 (2026-12-07) |
| C21 | Import / Export Popup 서브 문구 마침표 없음 | 공통 글자 규칙대로 Popup 서브 문구 끝에 마침표를 붙임 (UX 확정 뒤) | Choose where you want to load your file from → Choose where you want to load your file from. · Choose where you want to save your file → Choose where you want to save your file. | LI-TMG-01 케이스 Case 3-1 · 3-2 | 요청자 확인 14의 답 | X (LI만, T는 웹 브라우저 다운로드 · OS 파일함) | O | 맞음 (2026-12-07) |

## 검토 질의

## 언어셋

(4단계 절차 4, 2026-12-07. 기준: `language-set/db/test-management.md`의 CID 칸에 이 화면이 있는 `사용` 줄. 공통 영역(LNB) 글자 LID-TMG-001 · 022는 보지 않음)

| 변경 상태 | CID · 출처 | Language ID | English (변경은 변경 전 → 변경 후) | 번역 대상 (O / - 이유) | 언어셋 DB 대조 |
| --- | --- | --- | --- | --- | --- |
| 신규 | TI-TMG-01 화면 2-2 (n = 10 · 30 · 50 · 100) | LID-STN-006 | {n} Items | O | 있음 (`{n} Items` = `Items` 같은 글자) |
| 신규 | TI-TMG-01 · LI-TMG-01 디스크립션 2 | LID-STN-015 | No results found. | O | 있음 |
| DB 맞춤 (CID 추가) | TI-TMG-01 · LI-TMG-01 디스크립션 1-4 | LID-SPT-037 · LID-SPT-038 | 2개 (Start Date · End Date) | DB 그대로 | 있음 |
| DB 맞춤 (CID 추가) | TI-TMG-01 화면 2 | LID-STN-006 | 1개 (Items) | DB 그대로 | 있음 |
| DB 맞춤 (CID 추가) | TI-TMG-01-P | LID-RUN-019 · LID-RUN-023 · LID-STN-023 · LID-RUN-020 · LID-TMG-004 · LID-TMG-005 · LID-STN-006 · LID-STN-021 | 8개 (Items · {n} Items는 같은 글자) | DB 그대로 | 있음 |
| DB 맞춤 (추가) | TI-TMG-01 화면 1-6 | | LIS Transmission | O | 없음 |
| DB 맞춤 (추가) | LI-TMG-01 케이스 Case 2-1 | | Run Flow | O | 없음 |
| DB 맞춤 (추가) | TI-TMG-01-P 화면 1 | | Resend Results to LIS | O | 없음 |
| DB 맞춤 (추가) | TI-TMG-01-P 화면 1 | | The test results below failed to send to the LIS. Select the results to resend. | O | 없음 |
| DB 맞춤 (추가) | TI-TMG-01-P 디스크립션 1 | | No failed results to resend. | O | 없음 |
| DB 맞춤 (추가) | TI-TMG-01-P 화면 5 | | Resend All | O | 없음 |
| DB 맞춤 (추가) | TI-TMG-01-P 화면 6 | | Resend Selected | O | 없음 |
| DB 맞춤 (제거) | TI-TMG-01 (DB 비고: 목록 총 개수) | LID-EVT-044 | {N} of {M} Items | - (제거) | 있음 |
| 신규 | TI-TMG-01 화면 4 | LID-TMG-040 | Resend (C20, 요청자 확인 13의 답. 기존 글자 Resend Results는 메뉴 파일에 없음) | O | 있음 |
| 변경 | LI-TMG-01 케이스 Case 3-1 | LID-TMG-013 | Choose where you want to load your file from → Choose where you want to load your file from. (표기 규칙) | O | 없음 - 마침표만 다른 LID-TMG-013 줄을 고침 (C21, 요청자 확인 14의 답) |
| 변경 | LI-TMG-01 케이스 Case 3-2 | LID-TMG-019 | Choose where you want to save your file → Choose where you want to save your file. (표기 규칙) | O | 없음 - 마침표만 다른 LID-TMG-019 줄을 고침 (C21, 요청자 확인 14의 답) |

**새로 넣을 줄**

| English | Type | German | Portuguese | Spanish | Italian | French | 검증 상태 | 가장 긴 언어 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| LIS Transmission | txt | LIS-Übertragung | Transmissão LIS | Transmisión LIS | Trasmissione LIS | Transmission LIS | AI 번역 | IT · FR (16자) |
| Run Flow | txt | Run-Ablauf | Fluxo do Run | Flujo del Run | Flusso del Run | Déroulement du Run | AI 번역 | FR (18자) |
| Resend Results to LIS | title | Ergebnisse erneut an LIS senden | Reenviar Resultados ao LIS | Reenviar Resultados al LIS | Reinvia Risultati al LIS | Renvoyer les résultats au LIS | AI 번역 | DE (31자) |
| The test results below failed to send to the LIS. Select the results to resend. | txt | Die folgenden Testergebnisse konnten nicht an das LIS gesendet werden. Wählen Sie die erneut zu sendenden Ergebnisse aus. | Os resultados de teste abaixo não foram enviados ao LIS. Selecione os resultados a reenviar. | Los resultados de prueba siguientes no se enviaron al LIS. Seleccione los resultados que desea reenviar. | I risultati dei test seguenti non sono stati inviati al LIS. Selezionare i risultati da reinviare. | Les résultats de test ci-dessous n'ont pas pu être envoyés au LIS. Sélectionnez les résultats à renvoyer. | AI 번역 | DE (121자) |
| No failed results to resend. | txt | Keine fehlgeschlagenen Ergebnisse zum erneuten Senden. | Não há resultados com falha para reenviar. | No hay resultados fallidos para reenviar. | Nessun risultato non riuscito da reinviare. | Aucun résultat en échec à renvoyer. | AI 번역 | DE (54자) |
| Resend All | btn | Alle erneut senden | Reenviar Todos | Reenviar Todos | Reinvia Tutti | Tout renvoyer | AI 번역 | DE (18자) |
| Resend Selected | btn | Auswahl erneut senden | Reenviar Selecionados | Reenviar Seleccionados | Reinvia Selezionati | Renvoyer la sélection | AI 번역 | ES (22자) |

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
| 10 | 2026-12-01 | 3단계 · 예외 | 노출 개수 Dropdown 글자를 화면 표기 글자로 `{n} Items`로 적을지 (Common UX 예시는 `10 items`, 기존 Popup은 `10 Items`. 컴포넌트 글 · 값이 한 줄로 이어진 글이라 틀이 정하지 않음) | TI-TMG-01 #2-2, TI-TMG-01-P #2-1 | 기존 Popup대로 `{n} Items`로 적음 | {n} Items 그대로 (2026-12-02, 정다예) |
| 11 | 2026-12-02 | 4단계 · 절차 3 (언제) | 사용자 확인 목록과 질의가 모두 풀림 - 최종으로 UX 확정을 할지: 확정 / 아직 (고객 UX 검토 기다림) | TI-TMG-01 · LI-TMG-01 · TI-TMG-01-P | | 확정 (2026-12-07, 정다예) |
| 12 | 2026-12-02 | 4단계 · 절차 3 순서 3 | 요건 1 UI 작업 줄: 대상 (TI-TMG-01 #2-2 노출 개수 Dropdown 추가 · 화면 표기 글자 `{n} Items` 신규, TI · LI-TMG-01 #2 `No results found.` 신규) / 대상 아님. 디자인 화면은 읽지 않아 그 글자를 쓰는 디자인 화면은 보지 못함 (11이 아직이면 답하지 않아도 됨) | 요건 1 | | 대상 아님 (2026-12-07, 정다예) |
| 13 | 2026-12-07 | 4단계 · 절차 4 (비슷한 글자) | TI-TMG-01 #4 버튼 화면 글자 `Resend Results`(asis와 같음)와 언어셋 DB `Resend`(LID-TMG-040, CID TI-TMG-01): 화면 글자로 / DB 글자로 / 다른 글자 / 직접 적음 | TI-TMG-01 #4, LID-TMG-040 | | DB 글자로 - Resend (2026-12-07, 정다예) → C20 |
| 14 | 2026-12-07 | 4단계 · 절차 4 (규칙과 다른 화면 글자) | Import / Export Popup 서브 문구 `Choose where you want to load your file from` · `Choose where you want to save your file`: 공통 글자 규칙(Popup 서브 문구는 마침표 찍음)과 다름. Common UX 5-m(2/4)은 이 글자를 마침표 없이 "예시대로 고정 노출"로 적음: 규칙대로 고침(마침표 붙임) / 화면 그대로 | LI-TMG-01 케이스 Case 3-1 · 3-2, LID-TMG-013 · LID-TMG-019 | | 규칙대로 고침 - 마침표 붙임 (2026-12-07, 정다예) → C21 |
## 이 작업의 논의 대상

| 논의 대상 | 상태 (논의 중 / 결정) | 내용 한 줄 | 5단계 반영 |
| --- | --- | --- | --- |

## 이 작업이 남긴 것

- 다른 화면의 반영 대기 항목: LI-SPT-01-R08 · LI-SPT-02-R06 · LI-SPT-03-R07 (점검 발견, Export Popup 서브 문구 마침표 - 언어셋 LID-TMG-019 표기 규칙 변경의 다른 사용 화면)
- 고친 카탈로그 줄: 없음
