---
cid: LI-TSS-DXI-07
pair_cid:
tl_relation: 단독
title: Sealer Film Storage
path: Load Materials > Sealer Film Storage
type: Popup
version: 2.0
date: 2026-06-15
author: BREX
client_mode: [Console Mode]
user_type: [Service, Admin, User]
policies: []
rules_version:
provisional: []
flags: []
source: asis
figma: https://www.figma.com/design/eCzV8BJIXt1MGdKr3S4fgI/?node-id=365-352852
---
# LI-TSS-DXI-07 Sealer Film Storage

> 기존 화면(작업방 `MS_Prepare Carrier(Load PCR Reagents)` 페이지, Ver 2.0)을 2026-12-03에 옮긴 것입니다. 디스크립션은 원문 그대로이며 정책 정리 전 내용입니다.

- 작업방에는 Load Materials 전용 페이지가 없고, Load Materials(DXI) 프레임 · 플로우가 `MS_Prepare Carrier(Load PCR Reagents)` 페이지에 함께 있음
- L-IOS 전용. L-IOS Client Mode: Console Mode. Plate Sealing의 Sealer 1·2에 넣은 Sealing Film 수를 입력 (스캔 없음). LI-TSS-DXI의 [Load Sealing Film]으로 들어옴
- 관련 정책: POL-MAT-002, POL-LOD-004
- 호출하는 화면: LI-TSS-DXI (Done), MS_Confirm_018, MS_Confirm_019, MS_Confirm_020, MS_Confirm_024, MS_Toast_015, MS_Toast_016, MS_Alert_032, MS_Alert_034
- 다른 프레임: 없음. Required Quantity 버튼 세부 정의는 LI-TSS-DXI-02 (Sealing Film 100 ea)
- 패널 디스크립션에 「#」 행이 없고, 1번 칸 맨 위에 「데이터 저장 X & 메뉴 이탈 / MS_Confirm_024 팝업 노출」이 있고 그 아래에 Plate Sealing 인덱스 영역 정의가 이어짐
- 디스크립션이 가리키지 않는 섹션: `DXI 플로우 (Load Materials)` ([365:350026](https://www.figma.com/design/eCzV8BJIXt1MGdKr3S4fgI/?node-id=365-350026))

## 기존 화면

### 화면 글자

- (GNB) Network Status | Instrument | T-IOS | D.A PC | Running | Event | Error | 3 | Warning | 2 | 2026-04-10 11:30 | Load Materials
- (LNB) LIOS | Dashboard | Equipment | RUN | Sample | Material Setup | Group Lots | Prepare Carrier | Load Materials | Setting | Contact us | Terms & Conditions | Keira Knightley
- Check required quantities for each module. | Required Quantity (Accordion)
- Plate Sealing (N) > Sealer Film Storage | (드롭다운) Label | Plate Sealing (1) / (2) / (3)
- Unload the film tray. / Remove the film packaging while the yellow sticker is facing downwards then fill the film into the film tray. / Make sure the film is properly loaded and insert the film tray. / Enter the number of Sealing Films loaded in the field below. / Close the Sealer door and check the lock. / Click [Done] to go to the Load Materials manual.
- STEP 1. | STEP 2. | STEP 3. | STEP 4.
- Number of films loaded | Apply
- Sealer 1 | 100 | Remaining: 20 / Total films: 120 | Reset
- Sealer 2 | Input quantity | Remaining: N / Total films: N | Reset
- (Toast) Applied film count for Plate Sealing (1) / Select [Done] to complete saving.
- Done
- (주석) ① 인덱스 개수 = N인 경우, 해당 모듈 인덱스명 출력 (1-1 드롭다운) | ① 인덱스 개수 = 1인 경우, 해당 모듈 인덱스명 출력 (1-2 "Label | Plate Sealing")

### 사용 컴포넌트

Description Number (10), Icon/Sample (6), Button/Secondary_1Button_44 (5), Arrow/Chevron_Down (4), Overflow/Item_Dropdown List (4), Button/Tertiary_1Button_28 (3), layout/spacing (2), Text Field_Login/Default (2), Dropdown/Item_Icon (2), Frame (1), Arrow/Chevron_Up (1), Interface/Lock_Off_Outlined (1), profile (1), Layout/Align_Right_05_Solid (1), Tool Tip/Default (1), Divider (1), Accordion (1), Toast (1)

### 디스크립션 (원문)

#### 1. 데이터 저장 X & 메뉴 이탈 / Plate Sealing 인덱스 영역

- 데이터 저장 X & 메뉴 이탈
  - MS_Confirm_024 팝업 노출
- Plate Sealing 인덱스 영역
  - 노출 정의:
    - 인덱스 개수 > 1인 경우, 드롭다운 UI 노출
    - 인덱스 개수 = 1인 경우, 해당 모듈 인덱스명 출력_(1-2) 참고
  - 디폴트:
    - 접힘
    - 정렬 중 낮은 번호 인덱스 선택
  - 선택 시: (1-1) Plate Sealing 모듈 인덱스 목록 노출
- (1-1) 모듈 인덱스 목록
  - 노출: 모듈 인덱스 모두 노출
  - 정렬: 모듈 인덱스 오름차순
  - 인덱스 선택 시:
    - Case 1) 해당 모듈 Apply 버튼 선택 완료 시
      - ㄴ 필름 개수 입력값 반영 & 선택 인덱스 가이드 화면 전환
    - Case 2) 입력값이 있고 해당 모듈 Apply 버튼 선택 미완료
      - ㄴ MS_Confirm_018 팝업 노출

#### 2. 필름 개수

- Input field
  - 플레이스 홀더 : Input quantity
  - 최대 입력 개수 : 100 (Only 숫자 입력)
  - 디폴트 : null
- Remaining : 현재 Sealer 내부 필름 개수 출력
- Total films : Input field 입력 값 + Remaining 합산 개수 출력

#### 3. [Apply] 버튼

- 디폴트 : 비활성화
- 활성화 조건 : Sealer 1 or 2 입력값 있을 경우, 활성화
- 선택 시 → 아래 항목 정의에 따름
  - 입력한 값, ② Remaining 반영
  - Input field 초기화 & [Apply] 버튼 비활성화
  - (3-1) MS_Toast_016 노출

#### 4. [Reset] 버튼

- 선택 시 → MS_Confirm_020 팝업 노출

#### 5. [Done] 버튼

- 디폴트 : 비활성화
- 활성화 조건 : 모듈 인덱스 중, ‘Apply’된 항목이 있을 경우, 활성화
- 선택 시 → [LI-TSS-DXI] 화면으로 이동 & MS_Toast_015 노출
  - Case 1) 모든 모듈 인덱스가 Apply된 경우
    - ㄴ Apply 한 모든 실러 필름 개수 저장
  - Case 2) Apply하지 않은 모듈 인덱스가 있는 경우
    - ㄴ MS_Confirm_019 팝업 노출
    - ㄴ Proceed 선택 시 → Apply한 모듈 인덱스 필름 개수만 저장
- 저장 실패 시
  - MS_Alert_032 팝업 노출
- ※ 추가 정책
  - 사용자가 물리적으로 Storage unit을 닫을 경우, [Done] 선택과 동일한 액션을 가짐
    - 변경 사항 없이 닫은 경우
      - ㄴ 저장 없이 [LI-TSS-DXI] 화면 이동 & MS_Toast_015 미노출
    - Apply한 모듈 인덱스가 있는 채 닫은 경우
      - ㄴ [LI-TSS-DXI] 화면 이동 & MS_Toast_015 노출
    - 변경 사항 있음 & Apply하지 않은 채 닫은 경우
      - ㄴ [LI-TSS-DXI] 화면 이동 & MS_Alert_034 팝업 노출

#### 6. 모듈명

- 경로 : [LI-TSS-DXI] 화면에서 스캔한 모듈명 스캔 시, 노출
- 노출 : Common UX > Module명 표기 방식에 따름

#### 7. [Required Quantity] 버튼

- 디폴트: Accordion 닫힘
- 선택 시 → Accordion 펼침
- 관련 정의 및 노출 항목 → Required Quantity 버튼 기능 정의 참고

### 케이스

- 없음

### 버전 메모

- v2.1.06 update / Sealer Film Storage 가이드 화면 수정 / - 모듈 인덱스 노출 & Reset rlsmd & Apply 기능 추가
- v2.1.12 update / DX 필요수량 추가 / Module index 표기
