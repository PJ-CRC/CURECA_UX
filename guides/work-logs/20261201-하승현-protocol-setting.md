---
status: 진행 중            # 진행 중 | 끝남 | 멈춤
requester: 하승현
menu: Setting · Protocol Setting (STN-03)
cids: [TI-STN-03-01, TI-STN-03-01-01, TI-STN-03-01-02, TI-STN-03-01-02-01-V, TI-STN-03-01-02-01-M, TI-STN-03-02, TI-STN-03-02-01, TI-STN-03-02-02-V, TI-STN-03-02-02-M, LI-STN-03-01, LI-STN-03-01-02, LI-STN-03-01-02-01, LI-STN-03-02, LI-STN-03-02-02]
policies: []
cid_system:
figma: https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=4397-17867 (UX AI TEST 「Protocol Setting_tobe(작업중)」 페이지)
test: false
basis_start: 2026-12-01 09:55 · history bd7b041cd
basis:
basis_versions:
  rules:
  policy:
  glossary:
  screens:
  common_ux:
started: 2026-12-01
---
# 작업 기록: Protocol Setting 화면을 Protocol Setting_asis 기준으로 Protocol Setting_tobe 페이지에 다시 그림

## 단계

| 단계 | 끝낸 날 | 마침 점검 | 남긴 것 |
| --- | --- | --- | --- |
| 1. 시작 · 요건 정의 | 2026-12-01 | 요청자 확인 (2026-12-01) | 겹치는 다른 작업: 없음 |
| 2. 근거 · 분석 | | | |
| 3. 화면 설계 | | | |
| 4. 수정 · 확인 | | | |
| 5. 완료 | | | |

이어서 작업할 곳: 2단계 · 처음부터

## 요청

- 요청 글: "https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-538613 / 위 피그마 링크 참고하여 단계별로 진행해줘." (링크 = 같은 파일 「Protocol Setting_asis」 페이지)
- 출처: Workbench 요청 R018 (하승현, 2026-12-01 09:49). 요청 페이지 「Protocol Setting_tobe(작업중)」
- 공유 파일 없음

## 요건 목록

### 요건 1. Protocol Setting 화면을 「Protocol Setting_asis」 기준으로 「Protocol Setting_tobe(작업중)」 페이지에 다시 그림
- 요청 상태: 최초
- 경로 분기 기준 (근거) · 읽는 강도: 8 옮겨 다시 그림 (케이스 3) (요청 글이 asis 페이지 링크와 "단계별로 진행", 바꾸는 요건 없음) · 케이스 3 (다시 그리기)
- 지나가는 단계: 1 → 2 → 3 → 4 → 5
- UI 작업: 대상 아님 (케이스 3 기본, 4단계 UX 확정 때 다시 정함)

| 대상 화면 | 케이스 | 작업 대상 | 근거 |
| --- | --- | --- | --- |
| Pre-Treatment Protocol (TI-STN-03-01) | 3 | O | 요청 글 링크 = asis 페이지 전체 (메뉴 전체) |
| Pre-Treatment Protocol Modify (TI-STN-03-01-01) | 3 | O | 요청 글 링크 = asis 페이지 전체 · T-IOS 단독 화면 |
| Pre-Treatment Protocol Setting (TI-STN-03-01-02) | 3 | O | 요청 글 링크 = asis 페이지 전체 |
| Protocol Details (View) (TI-STN-03-01-02-01-V) | 3 | O | 요청 글 링크 = asis 페이지 전체 |
| Protocol Details (Modify) (TI-STN-03-01-02-01-M) | 3 | O | 요청 글 링크 = asis 페이지 전체 |
| Extraction Protocol (TI-STN-03-02) | 3 | O | 요청 글 링크 = asis 페이지 전체 |
| Extraction Protocol Modify (TI-STN-03-02-01) | 3 | O | 요청 글 링크 = asis 페이지 전체 · T-IOS 단독 화면 |
| Extraction Protocol Setting (View) (TI-STN-03-02-02-V) | 3 | O | 요청 글 링크 = asis 페이지 전체 |
| Extraction Protocol Setting (Modify) (TI-STN-03-02-02-M) | 3 | O | 요청 글 링크 = asis 페이지 전체 |
| Pre-Treatment Protocol (LI-STN-03-01) | 3 | O | 짝 화면 · 함께 고침 (요청 글이 메뉴 전체, 두 화면에 같은 목록 · 검색 기능) |
| Pre-Treatment Protocol Setting (LI-STN-03-01-02) | 3 | O | 짝 화면 · 함께 고침 (요청 글이 메뉴 전체, 두 화면에 같은 하위 프로토콜 목록) |
| Protocol Details (LI-STN-03-01-02-01) | 3 | O | 짝 화면 · 함께 고침 (요청 글이 메뉴 전체, 두 화면에 같은 Process 보기) |
| Extraction Protocol (LI-STN-03-02) | 3 | O | 짝 화면 · 함께 고침 (요청 글이 메뉴 전체, 두 화면에 같은 목록 · 검색 기능) |
| Extraction Protocol Setting (LI-STN-03-02-02) | 3 | O | 짝 화면 · 함께 고침 (요청 글이 메뉴 전체, 두 화면에 같은 Plate · Step 보기) |

- 케이스: `screens/tobe/setting/`에 14개 화면의 To-Be 화면 MD가 없어 케이스 3. 작업방 「Protocol Setting_tobe(작업중)」 페이지는 비어 있음(catalog, 프레임 0)

### 찾았지만 대상 아님

| 찾은 화면 (CID) | 찾은 법 (말 · 번호 · CID) | 대상이 아닌 이유 |
| --- | --- | --- |
| Protocol Info - Pre-Treatment Protocol (TI-SPT-01-02 · LI-SPT-01-02) | CID `TI-STN-03-01-02-01` (호출 관계: 3 참조) | Sample Tracking 화면이 Protocol 값 정의를 참고하라고 가리킬 뿐, 옮겨 다시 그리는 요건으로 그 화면이 바뀌지 않음. 가리키는 CID 오기는 그 화면 반영 대기 TI-SPT-01-02-R02 · LI-SPT-01-02-R01에 이미 있음 |
| Protocol Info - Extraction Protocol (TI-SPT-01-03 · LI-SPT-01-03) | CID `TI-STN-03-02-02-M` · `-V` (호출 관계: 3 참조) | 위와 같음. 그 화면 반영 대기 TI-SPT-01-03-R03 · R05 · LI-SPT-01-03-R02에 이미 있음 |

- 옮겨 다시 그리는 요건이라 같은 글자 · Common UX 번호로 찾을 바뀌는 요소가 없음. `screens/rev/`는 예전 판이라 보지 않음

### 영향 화면

| 화면 (CID) | 작성자 | 영향 (화면 변경 / 디스크립션 변경 / 확인 필요) | 무엇 때문 (요건 번호 · 정책) | 찾은 곳 (1단계 글자 · Common UX 번호 · 호출 관계 / 2단계 정책) | 처리 (반영 대기 항목 ID) |
| --- | --- | --- | --- | --- | --- |

- 1단계: 글자 · Common UX 번호 · 호출 관계로 찾은, 맞춰 고칠 다른 메뉴 화면 없음

작업이 지나가는 단계: 1 → 2 → 3 → 4 → 5

## 읽은 화면

| 화면 (CID) | 읽은 것 (화면 MD / 기획 프레임 / 케이스 프레임 / 호출 화면) | Figma 링크 |
| --- | --- | --- |
| Pre-Treatment Protocol (TI-STN-03-01) | 화면 MD (asis, 2026-11-26 추출, 케이스 절: `TI-STN-03-01 / 세부정의` 검색 결과 없음 · 정렬 · Copy본 명칭) | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-538693 |
| Pre-Treatment Protocol Modify (TI-STN-03-01-01) | 화면 MD (asis, 케이스 절: `TI-STN-03-01-01 / 세부정의` Protocol Name 필드 · Apply) | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-539671 |
| Pre-Treatment Protocol Setting (TI-STN-03-01-02) | 화면 MD (asis, 케이스 · 세부정의 없음, 버전 메모 2개) | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-546424 |
| Protocol Details (View) (TI-STN-03-01-02-01-V) | 화면 MD (asis, 케이스는 -M 세부정의를 따름, 버전 메모) | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-546577 |
| Protocol Details (Modify) (TI-STN-03-01-02-01-M) | 화면 MD (asis, 케이스 절: `TI-STN-03-01-02-01 / 세부정의` Process guide · 순서 변경 · 항목 추가) | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-546761 |
| Extraction Protocol (TI-STN-03-02) | 화면 MD (asis, 케이스는 `TI-STN-03-01 / 세부정의`를 따름) | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-538991 |
| Extraction Protocol Modify (TI-STN-03-02-01) | 화면 MD (asis, 케이스는 `TI-STN-03-01-01 / 세부정의`를 따름) | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-538876 |
| Extraction Protocol Setting (View) (TI-STN-03-02-02-V) | 화면 MD (asis, 케이스는 -M 세부정의를 따름) | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-539175 |
| Extraction Protocol Setting (Modify) (TI-STN-03-02-02-M) | 화면 MD (asis, 케이스 절: `TI-STN-03-02-02-M / 세부정의` Standby · Operation 필드 정의, 버전 메모) | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-540049 |
| Pre-Treatment Protocol (LI-STN-03-01) | 화면 MD (asis, 케이스 절: `LI-STN-03-01 / 세부정의` 검색 결과 없음 · 정렬) | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-540815 |
| Pre-Treatment Protocol Setting (LI-STN-03-01-02) | 화면 MD (asis, 케이스 · 세부정의 없음, 버전 메모 2개) | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-541459 |
| Protocol Details (LI-STN-03-01-02-01) | 화면 MD (asis, 케이스 · 세부정의 없음) | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-541599 |
| Extraction Protocol (LI-STN-03-02) | 화면 MD (asis, 케이스는 `LI-STN-03-01 / 세부정의`를 따름) | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-540983 |
| Extraction Protocol Setting (LI-STN-03-02-02) | 화면 MD (asis, 케이스 · 세부정의 없음, 버전 메모) | https://www.figma.com/design/etCQFF3CTf1EA6C79d4BBf/UX-AI-TEST?node-id=3543-541150 |

- 1단계 읽기는 asis 화면 MD로만 함(케이스 3 (이행 기간) 1). 호출하는 것은 Confirm_009 · 010 · 012 · 033 · 034, Alert_050이라 화면 MD가 없음(카탈로그는 2단계). 호출되는 Sample Tracking 화면은 위 "찾았지만 대상 아님"
- Module · Unit 이름: 화면에 Module · Unit 이름이 없음 (`glossary/modules.csv` 대조 해당 없음). 검체 타입은 `glossary/sample-types.csv`에 대어 봄 → 아래 뒤 단계용 확인 항목 9
- asis 추출 빠짐: 없음 (디스크립션이 가리키는 세부정의 프레임 내용이 모두 케이스 절에 있음)
- To-Be 화면 MD 빈 틀: `screens/tobe/setting/`에 14개 CID의 화면 MD를 `templates/screen.md` 빈 틀로 만듦 (2026-12-01)

## 뒤 단계용 확인 항목(claude)

| # | 무엇 (절차 4번 순서 3 "뒤 단계로 넘김"의 1 ~ 5) | 관련된 곳 (CID · 디스크립션 번호) | 넘기는 곳 (2단계 / 3단계) | 이어진 번호 (Q · C · 논의 대상 ID / 근거로 풀림) |
| --- | --- | --- | --- | --- |
| 1 | 1. 기능 정의가 안 된 요소: Operation conditions의 순서 조정 · 추가 · 삭제 버튼이 버전 메모(v2.1.14)에만 있고 디스크립션에 없음 (카탈로그 Confirm_011 사용 화면에 TI-STN-03-02-02-M) | TI-STN-03-02-02-M #2 | 2단계 (POL-TST-007 · 카탈로그 대조), 못 풀면 3단계 질문 대기 | |
| 2 | 1. 기능 정의가 안 된 요소: Protocol setting 검체별 디폴트 값이 "검체 배치롤 엑셀 파일 참고"로만 적혀 있음 (저장소에 없는 자료) | TI-STN-03-01-02-01-M #3 | 2단계 | |
| 3 | 1. 기능 정의가 안 된 요소: 검색 [Reset]이 T-IOS Extraction Protocol에만 있고 Pre-Treatment Protocol · L-IOS 두 화면에는 없음 | TI-STN-03-02 #2-2, TI-STN-03-01 · LI-STN-03-01 · LI-STN-03-02 #2 | 3단계 (Common UX 검색 영역) | |
| 4 | 2. Alert · Confirm 보완 필요 지점: Extraction Protocol은 최소 1개인데 Modify에서 모두 골라 [Delete]할 때 안내가 없음. Process도 최소 1개인데 같음 | TI-STN-03-02-01 #2, TI-STN-03-01-02-01-M #3-4 | 2단계 | |
| 5 | 2. Alert · Confirm 보완 필요 지점: 적용 중인(Applied) Protocol을 [Delete]할 때 어떻게 되는지 없음 | TI-STN-03-01-01 · TI-STN-03-02-01 #2 | 2단계 | |
| 6 | 4. 요청과 기존 화면이 맞지 않는 곳: Mixing time(min) 범위가 화면 머리는 `0.0 ~ 999.9`, 세부정의 필드 정의는 `0 ~ 60` | TI-STN-03-02-02-V · -M · LI-STN-03-02-02 Operation conditions | 2단계 (POL-TST-007) | |
| 7 | 5. 대상 화면에서 찾은 고칠 점: L-IOS도 `Tap` → `Tab`, `Pagenation` → `Pagination`, 출력 `yyyy-mm-dd hh-mm-ss` → `YYYY-MM-DD hh:mm:ss` (T-IOS는 반영 대기 TI-STN-03-01-R03 · R04, 답대로 L도 맞춤) | LI-STN-03-01 #1 · #4-4 · #5, LI-STN-03-01-02 #4, TI-STN-03-01-02 #4, TI-STN-03-02 · LI-STN-03-02 #6 · #5 | 3단계 | |
| 8 | 5. 대상 화면에서 찾은 고칠 점: `Not use` → `Not Used` (T-IOS -M은 반영 대기 TI-STN-03-02-02-M-R01) | TI-STN-03-02-02-V · LI-STN-03-02-02 Plate 5 · 7 Action | 3단계 | |
| 9 | 5. 대상 화면에서 찾은 고칠 점: 검체 타입 표기 `Raw_stool` → `Raw stool`, `eNAT_stool` → `eNAT stool`, `Fecal_swab` → `Fecal swab` (`glossary/sample-types.csv` UI 표기, 밑줄 글은 코드) | TI-STN-03-01-02 · LI-STN-03-01-02 #2, TI-STN-03-01-02-01-V · -M · LI-STN-03-01-02-01 #1 | 3단계 | |
| 10 | 5. 대상 화면에서 찾은 고칠 점: L-IOS Protocol Type 정의가 체크 · 하이픈(예전 정의)인데 화면은 Standard / Custom (버전 메모 v2.1.17) → T-IOS #3 정의와 같게 Standard / Custom | LI-STN-03-01-02 #3 | 3단계 | |
| 11 | 5. 대상 화면에서 찾은 고칠 점: L-IOS에 Enhanced 라벨 정의가 없음(화면에는 Surepath (Enhanced)) → T-IOS #2-1 정의를 더함 | LI-STN-03-01-02 #2 | 3단계 | |
| 12 | 5. 대상 화면에서 찾은 고칠 점: 패널 화면 이름 `Protocol Details` → `Extraction Protocol Setting` | TI-STN-03-02-02-M 패널 | 3단계 | |
| 13 | 5. 대상 화면에서 찾은 고칠 점: 세부정의 검색 결과 없음 예시 목록 머리가 T-IOS는 `No.` 열, L-IOS는 `Copy` 열(L-IOS에 없는 기능) → 그 화면 목록 머리와 같게 | TI-STN-03-01 · LI-STN-03-01 세부정의 2-3, LI-STN-03-01 정렬 예시 | 3단계 | |
| 14 | 5. 대상 화면에서 찾은 고칠 점: L-IOS Protocol Details Process 7 `Time (min)` · `1,000 sec` (T-IOS -V는 반영 대기 TI-STN-03-01-02-01-V-R01, 답대로 L도 맞춤) | LI-STN-03-01-02-01 Process setting | 3단계 | 근거로 풀림 (요청자 확인 3 바꾸지 않음 → L-IOS도 그대로) |
| 15 | 5. 대상 화면에서 찾은 고칠 점: Process guide Input 입력 정의 예시 `Process 4 > 0~60 (min)` (Process 4는 값 없음 N/A) | TI-STN-03-01-02-01-M 세부정의 2 | 3단계 (예시를 값이 있는 Process로) | |
| 16 | 3. 이번에 넣기로 한 `대기 (확인 필요)` 항목: Pre-Treatment Protocol Items 최대 개수 (TI-STN-03-01-R02, 요청자 답 모름 · 고객 확인) | TI-STN-03-01 #3 (LI-STN-03-01 #3도 같음) | 2단계 (POL-TST-006), 못 풀면 3단계 질문 대기 | |
| 17 | 3. 이번에 넣기로 한 `대기 (확인 필요)` 항목: Process 최대 개수 (TI-STN-03-01-02-01-M-R01, 요청자 답 모름 · 고객 확인) | TI-STN-03-01-02-01-M #3 | 2단계, 못 풀면 3단계 질문 대기 | |
| 18 | 5. 대상 화면에서 찾은 고칠 점: [Delete] 확인 Confirm_009 → 새 삭제 확인 Confirm 번호 (요청자 확인 5, 3단계에서 카탈로그에 새 줄) | TI-STN-03-01-01 #2 · TI-STN-03-01-02-01-M #3-4 (TI-STN-03-02-01도 같은 정의) | 3단계 | |
| 19 | 5. 대상 화면에서 찾은 고칠 점: 패널 CID `TI-STN-03-01-01` → `TI-STN-03-02-01` (IA · 프레임 이름, 요청자 확인 10) | TI-STN-03-02-01 패널 | 3단계 | 요청자 답 (요청자 확인 10) |

## 대상 화면의 반영 대기 항목

| 묶음 (근거) | 화면 (CID) | 항목 ID | 변경 전 | 변경 후 | 반영 / 이번엔 안 함 / 제외 (바꾸지 않음) |
| --- | --- | --- | --- | --- | --- |
| 1 IA CID 맞춤 (IA) | Protocol Details (LI-STN-03-01-02-01) | LI-STN-03-01-02-01-R01 | 오른쪽 패널 CID 칸 "LI-STN-03-01-02" | LI-STN-03-01-02-01 | 반영 (2026-12-01, 요청자 확인 12 IA대로) |
| 1 | Pre-Treatment Protocol Setting (LI-STN-03-01-02) | LI-STN-03-01-02-R01 | 오른쪽 패널 CID 칸 "LI-STN-03-01-01", 상세 이동 "[LI-STN-03-01-02]" | LI-STN-03-01-02, 상세는 LI-STN-03-01-02-01 | 반영 (2026-12-01, 요청자 확인 13 IA대로) |
| 1 | Pre-Treatment Protocol (LI-STN-03-01) | LI-STN-03-01-R01 | 상세 이동 "[LI-STN-03-01-01]", 5-2 Usage "[TI-STN-03-01-01] 화면에서" | LI-STN-03-01-02 (IA), T-IOS에서 설정한 값 | 반영 (2026-12-01, 요청자 확인 14 IA대로 · 15 T-IOS 표시) |
| 1 | Extraction Protocol Setting (LI-STN-03-02-02) | LI-STN-03-02-02-R01 | 오른쪽 패널 CID 칸 "LI-STN-03-02-01", 1 "[TI-STN-03-01]" | LI-STN-03-02-02, LI-STN-03-02 | 반영 (2026-12-01, 요청자 확인 16 IA대로) |
| 1 | Extraction Protocol Setting (View) (TI-STN-03-02-02-V) | TI-STN-03-02-02-V-R01 | 1 "[TI-STN-03-01] 화면에서 선택한" | TI-STN-03-02 | 반영 (2026-12-01, 요청자 확인 17 IA대로) |
| 1 | Extraction Protocol (TI-STN-03-02) | TI-STN-03-02-R01 | 4 [Edit] → "[TI-STN-03-01-01]" | TI-STN-03-02-01 | 반영 (2026-12-01, 요청자 확인 17 IA대로) |
| 2 오타 · 표기 (오타, 다른 화면 날짜 형식) | Pre-Treatment Protocol (TI-STN-03-01) | TI-STN-03-01-R03 | 출력 형식 "yyyy-mm-dd hh-mm-ss" | YYYY-MM-DD hh:mm:ss (다른 화면과 같게) | 반영 (2026-12-01, 요청자 확인 2) |
| 2 | Pre-Treatment Protocol (TI-STN-03-01) | TI-STN-03-01-R04 | Tap, Pagenation | Tab, Pagination | 반영 (2026-12-01, 요청자 확인 2) |
| 3 정책 반영 (POL-TST-006 규칙 3, POL-TST-007, `glossary/sample-types.csv`) | Pre-Treatment Protocol (TI-STN-03-01) | TI-STN-03-01-R01 | Protocol을 바꿀 수 있는 상태 조건이 디스크립션에 없음 | 디스크립션에 넣음: 장비 통합 상태가 Not Initialized 또는 Ready일 때만 추가·복사·수정·삭제 가능, 그 밖의 상태에서는 [Edit]·[Copy]·[Modify] 비활성 | 반영 (2026-12-01, 요청자 확인 18 반영 · [Modify]까지: TI-STN-03-01 #4 · #5-5, TI-STN-03-02 [Edit] · [Copy], TI-STN-03-01-02-01-V #2, TI-STN-03-02-02-V #4) |
| 3 | Extraction Protocol Setting (Modify) (TI-STN-03-02-02-M) | TI-STN-03-02-02-M-R01 | Plate 배치 고정, Plate 8 Spin Tip 전용이 디스크립션에 없음 | 디스크립션에 넣음: Plate 1 LB, 2 WB1, 3 WB2, 4 MB, 5 Not Used, 6 EB, 7 Not Used, 8 Tip으로 고정, 사용자가 바꿀 수 없음. 화면 예시의 "Not use"는 Not Used로 | 반영 (2026-12-01, 요청자 확인 6) |
| 3 | Pre-Treatment Protocol Setting (TI-STN-03-01-02) | TI-STN-03-01-02-R01 | Sample Type 10개 (Swab, Aspirate, BAL, Cellpreserv가 없음) | 검체 타입 14개 전체로: Swab, Aspirate, BAL, Saliva, Sputum, Raw stool, Cary-blair, eNAT stool, Fecal swab, Thinprep, Surepath, Cellpreserv, Urine, Semen | 반영 (2026-12-01, 요청자 확인 6) |
| 항목으로 물음 (변경 후가 바뀔 글이 아님) | Protocol Details (View) (TI-STN-03-01-02-01-V) | TI-STN-03-01-02-01-V-R01 | "Time (min)"에 "1,000 sec" | 단위 통일 → 요청자 확인 3으로 물음 | 제외 (2026-12-01, 바꾸지 않음: 요청자 확인 3) |
| 항목으로 물음 | Protocol Details (Modify) (TI-STN-03-01-02-01-M) | TI-STN-03-01-02-01-M-R02 | [∧] "한 단계 위(Index + 1)", [∨] "한 단계 아래(Index - 1)" (번호 방향 반대) | Index 방향 정리 → 요청자 확인 4로 물음 | 반영 (2026-12-01, 요청자 확인 4 안 1: [∧] 한 단계 위(No. - 1) 이동, [∨] 한 단계 아래(No. + 1) 이동) |
| 항목으로 물음 | Pre-Treatment Protocol Modify (TI-STN-03-01-01) | TI-STN-03-01-01-R01 | [Delete] → Confirm_009 (System Setting에서는 Confirm_009가 로컬 드라이브 경고) | 삭제 확인 알럿 ID로 바꿈 → 요청자 확인 5로 물음 | 반영 (2026-12-01, 요청자 확인 5: 새 삭제 확인 Confirm 번호, 3단계에서 카탈로그에 새 줄) |
| 항목으로 물음 | Protocol Details (Modify) (TI-STN-03-01-02-01-M) | TI-STN-03-01-02-01-M-R03 | [Delete] → Confirm_009 | 삭제 확인 알럿 ID로 바꿈 → 요청자 확인 5로 물음 | 반영 (2026-12-01, 요청자 확인 5: 새 삭제 확인 Confirm 번호, 3단계에서 카탈로그에 새 줄) |
| 항목으로 물음 | Pre-Treatment Protocol Modify (TI-STN-03-01-01) | TI-STN-03-01-01-R02 | SG protocol 삭제·이름 변경 불가가 디스크립션에 없음 | POL-TST-006 참조 → 요청자 확인 7로 물음 | 반영 (2026-12-01, 요청자 확인 19 안 1: #2 SG 행 체크박스 비활성 · #3-1 SG 이름은 글로, TI-STN-03-02-01도 같음) |
| 4 무엇으로 바꿀지 아직 정해지지 않은 항목 (`대기 (확인 필요)`) | Pre-Treatment Protocol (TI-STN-03-01) | TI-STN-03-01-R02 | Items 최대 개수가 없음 (Extraction Protocol은 최대 25개) | 최대 개수 확인 → 요청자 확인 8로 값을 함께 물음 | 반영 (2026-12-01, 요청자 확인 8: 모름 · 고객 확인 → 3단계 질문 대기) |
| 4 | Protocol Details (Modify) (TI-STN-03-01-02-01-M) | TI-STN-03-01-02-01-M-R01 | Process 최대 개수 "N개 (수정 필요)" | 최대 개수 정의 → 요청자 확인 9로 값을 함께 물음 | 반영 (2026-12-01, 요청자 확인 9: 모름 · 고객 확인 → 3단계 질문 대기) |

- 케이스 3 규칙과 부딪혀 뺀 항목 없음
- Alert 코드 참고: 카탈로그 Confirm_009 = `Local storage detected.`(로컬 경로 경고), 삭제 확인 Confirm_011 `Would you like to delete?`는 카탈로그 상태 `삭제`, 다른 메뉴 삭제 확인은 Confirm_015 · Confirm_026 (`Delete the selected files?` 모양)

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
| 1 | 2026-12-01 | 1단계 · 절차 5 (6) | 반영 대기 묶음 1 IA CID 맞춤: 반영 / 이번엔 안 함 | LI-STN-03-01-02-01-R01 · LI-STN-03-01-02-R01 · LI-STN-03-01-R01 · LI-STN-03-02-02-R01 · TI-STN-03-02-02-V-R01 · TI-STN-03-02-R01 | | IA와 CID가 다르면 다시 물어봐 달라 → 요청자 확인 12 ~ 17로 다시 물음 (2026-12-01) |
| 2 | 2026-12-01 | 1단계 · 절차 5 (6) | 반영 대기 묶음 2 오타 · 표기: 반영 / 이번엔 안 함 | TI-STN-03-01-R03 · R04 | | 반영 (2026-12-01) |
| 3 | 2026-12-01 | 1단계 · 절차 5 (6) | TI-STN-03-01-02-01-V Process 7 `Time (min)` · `1,000 sec` 단위: 안 1 `Incubation Time (sec)` · `1,000 sec` / 바꾸지 않음 / 이번엔 안 함 | TI-STN-03-01-02-01-V-R01 | | 바꾸지 않음 (2026-12-01) |
| 4 | 2026-12-01 | 1단계 · 절차 5 (6) | TI-STN-03-01-02-01-M #3-2 순서 변경 번호 방향: 안 1 `[∧] 한 단계 위(No. - 1)` · `[∨] 한 단계 아래(No. + 1)` / 바꾸지 않음 / 이번엔 안 함 | TI-STN-03-01-02-01-M-R02 | | 안 1 (2026-12-01) |
| 5 | 2026-12-01 | 1단계 · 절차 5 (6) | Protocol · Process [Delete] 확인 Confirm 코드: 안 1 새 삭제 확인 Confirm을 3단계에서 카탈로그에 더함 / 안 2 Confirm_011 다시 씀 / 이번엔 안 함 | TI-STN-03-01-01-R01 · TI-STN-03-01-02-01-M-R03 | | 새 Confirm 번호 부여 (안 1, 2026-12-01) |
| 6 | 2026-12-01 | 1단계 · 절차 5 (6) | 반영 대기 묶음 3 정책 반영: 반영 / 이번엔 안 함 | TI-STN-03-01-R01 · TI-STN-03-02-02-M-R01 · TI-STN-03-01-02-R01 | | TI-STN-03-02-02-M-R01 · TI-STN-03-01-02-R01 반영, TI-STN-03-01-R01은 어느 항목인지 다시 말해 달라 → 요청자 확인 18 (2026-12-01) |
| 7 | 2026-12-01 | 1단계 · 절차 5 (6) | SG protocol 삭제 · 이름 변경 불가 표시: 안 1 (#2 SG protocol 행 체크박스 비활성 · #3-1 SG protocol 이름은 입력 필드 없이 글로) / 바꾸지 않음 / 이번엔 안 함 | TI-STN-03-01-01-R02 (TI-STN-03-02-01도 같은 정의를 따름) | | 지금과 안 1이 무엇이 다른지 말해 달라 → 요청자 확인 19 (2026-12-01) |
| 8 | 2026-12-01 | 1단계 · 절차 5 (6) | Pre-Treatment Protocol Items 최대 개수: 25개 / 제한 없음 / 모름 · 고객 확인 / 이번엔 안 함 | TI-STN-03-01-R02 | | 모름 · 고객 확인 (2026-12-01) |
| 9 | 2026-12-01 | 1단계 · 절차 5 (6) | Protocol Details Process 최대 개수: 직접 적음 / 모름 · 고객 확인 / 이번엔 안 함 | TI-STN-03-01-02-01-M-R01 | | 모름 · 고객 확인 (2026-12-01) |
| 10 | 2026-12-01 | 1단계 · 절차 4 순서 3 (IA와 화면이 다른 곳) | TI-STN-03-02-01 패널 CID `TI-STN-03-01-01`을 IA · 프레임 이름대로 `TI-STN-03-02-01`로 맞출지 | TI-STN-03-02-01 패널 | | IA대로 TI-STN-03-02-01 (2026-12-01) |
| 11 | 2026-12-01 | 1단계 · 절차 5 (7) | 위 요건 목록과 흐름대로 진행할지 (2단계로 넘어갈지 함께) | 요건 1 | | 이대로 진행 (2026-12-01, Q12 ~ Q19 답을 받은 뒤 2단계로) |
| 12 | 2026-12-01 | 1단계 · 절차 5 (6, 요청자 확인 1 다시) | LI-STN-03-01-02-01 패널 CID `LI-STN-03-01-02` → `LI-STN-03-01-02-01`: IA대로 / 그대로 | LI-STN-03-01-02-01-R01 | | IA대로 (2026-12-01) |
| 13 | 2026-12-01 | 1단계 · 절차 5 (6, 요청자 확인 1 다시) | LI-STN-03-01-02 패널 CID `LI-STN-03-01-01` → `LI-STN-03-01-02`, #5 `[LI-STN-03-01-02] 팝업` → `[LI-STN-03-01-02-01] 팝업`: IA대로 / 그대로 | LI-STN-03-01-02-R01 | | IA대로 (2026-12-01) |
| 14 | 2026-12-01 | 1단계 · 절차 5 (6, 요청자 확인 1 다시) | LI-STN-03-01 #4-5 `[LI-STN-03-01-01]` → `[LI-STN-03-01-02]`: IA대로 / 그대로 | LI-STN-03-01-R01 | | IA대로 (2026-12-01) |
| 15 | 2026-12-01 | 1단계 · 절차 5 (6, 요청자 확인 1 다시) | LI-STN-03-01 #4-2 Usage `[TI-STN-03-01-01] 화면에서` → `T-IOS [TI-STN-03-01-01] 화면에서`: T-IOS 표시 / 그대로 | LI-STN-03-01-R01 | | T-IOS 표시 (2026-12-01) |
| 16 | 2026-12-01 | 1단계 · 절차 5 (6, 요청자 확인 1 다시) | LI-STN-03-02-02 패널 CID `LI-STN-03-02-01` → `LI-STN-03-02-02`, #1 `[TI-STN-03-01]` → `[LI-STN-03-02]`: IA대로 / 그대로 | LI-STN-03-02-02-R01 | | IA대로 (2026-12-01) |
| 17 | 2026-12-01 | 1단계 · 절차 5 (6, 요청자 확인 1 다시) | TI-STN-03-02-02-V #1 `[TI-STN-03-01]` → `[TI-STN-03-02]`, TI-STN-03-02 #4 `[TI-STN-03-01-01]` → `[TI-STN-03-02-01]`: IA대로 / 그대로 | TI-STN-03-02-02-V-R01 · TI-STN-03-02-R01 | | IA대로 (2026-12-01) |
| 18 | 2026-12-01 | 1단계 · 절차 5 (6, 요청자 확인 6 다시) | TI-STN-03-01 #4 [Edit] · #5-5 [Copy]에 장비 통합 상태 활성화 조건(Not Initialized · Ready만) 더함: 반영 · [Modify]까지(TI-STN-03-01-02-01-V #2 · TI-STN-03-02-02-V #4 · TI-STN-03-02 [Edit] · [Copy]) / TI-STN-03-01만 / 이번엔 안 함 | TI-STN-03-01-R01 | | 반영 · [Modify]까지 (2026-12-01) |
| 19 | 2026-12-01 | 1단계 · 절차 5 (6, 요청자 확인 7 다시) | 지금(#2 SG 행도 체크박스로 고를 수 있음 · #3-1 SG 이름도 입력 필드)과 안 1(#2 SG 행 체크박스 비활성 · #3-1 SG 이름은 글로) 차이를 보이고 다시 물음: 안 1 / 바꾸지 않음 / 이번엔 안 함 | TI-STN-03-01-01-R02 | | 안 1 (2026-12-01) |

## 이 작업의 논의 대상

| 논의 대상 | 상태 (논의 중 / 결정) | 내용 한 줄 | 5단계 반영 |
| --- | --- | --- | --- |

## 이 작업이 남긴 것

- 다른 화면의 반영 대기 항목:
- 고친 카탈로그 줄:
