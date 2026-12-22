---
cid: LI-TSS-DXI-08
pair_cid:
tl_relation: 단독
title: Buffer Cartridge cap refill
path: Load Materials > Buffer Cartridge cap refill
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
figma: https://www.figma.com/design/eCzV8BJIXt1MGdKr3S4fgI/?node-id=365-353127
---
# LI-TSS-DXI-08 Buffer Cartridge cap refill

> 기존 화면(작업방 `MS_Prepare Carrier(Load PCR Reagents)` 페이지, Ver 2.0)을 2026-12-03에 옮긴 것입니다. 디스크립션은 원문 그대로이며 정책 정리 전 내용입니다.

- 작업방에는 Load Materials 전용 페이지가 없고, Load Materials(DXI) 프레임 · 플로우가 `MS_Prepare Carrier(Load PCR Reagents)` 페이지에 함께 있음
- L-IOS 전용. L-IOS Client Mode: Console Mode. LI-TSS-DXI의 [Refill Cartridge Cap]으로 여는 Popup. Flexible Extraction Module마다 Spare Cap 5개 보충을 확인
- 관련 정책: POL-LOD-004
- 관련 논의: DS-0016 (2026-11-27 고객 결정) - 버튼 Confirm refill → Confirm, 안내 문구 [Confirm]. 언어셋 v0.06 LID-MAS-436 · 438
- 호출하는 화면: MS_Confirm_021, MS_Alert_032
- 다른 프레임: 세부 정의 [365:353078](https://www.figma.com/design/eCzV8BJIXt1MGdKr3S4fgI/?node-id=365-353078) (Module N대 / 1대 Case)
- 프레임 뒤 화면 LNB에 「Empty Waste Bin」 메뉴가 더 있음
- 디스크립션이 가리키지 않는 섹션: `DXI 플로우 (Load Materials)` ([365:350026](https://www.figma.com/design/eCzV8BJIXt1MGdKr3S4fgI/?node-id=365-350026))

## 기존 화면

### 화면 글자

- (LNB, 뒤 화면) LIOS | Dashboard | Equipment | RUN | Sample | Material Setup | Group Lots | Prepare Carrier | Load Materials | Empty Waste Bin | Setting | Contact us | Terms & Conditions | Keira Knightley
- Buffer Cartridge Cap Refill
- Flexible Extraction (1) | Confirm
- Flexible Extraction (2) | Confirm
- Flexible Extraction (3) | Confirm
- Open the module storage and refill the five Spare Caps. / After refilling, click [Confirm].
- Spare Caps (이미지)

### 사용 컴포넌트

Icon/Sample (6), Arrow/Chevron_Down (4), Popup/Data Popup (3), Square (3), layout/spacing (2), Description Number (2), Arrow/Chevron_Up (1), Interface/Lock_Off_Outlined (1), profile (1), Layout/Align_Right_05_Solid (1), Tool Tip/Default (1)

### 디스크립션 (원문)

#### 1. 목록

- 노출: 설치된 Flexible Extraction 모듈 대수 모두 노출
- 출력:
  - 1대 or N대일 경우, Common UX > Module명 표기 방식에 따름
- (1-1) [Confirm] 버튼
  - 활성화 조건 : 아래 정의 중 한 개 이상 만족 시, 활성화
    - Cartridge 사용 후 Storage로 반환한 경우
    - FEM 장비 내부에서 Cap 흡착 시, Cap이 없을 경우
  - 선택 시 → MS_Confirm_021 팝업 노출
    - OK 선택 시 → 해당 모듈(or 모듈 인덱스) Cap refill 완료 & 해당 버튼 비활성화
  - 저장 실패 시
    - MS_Alert_032 팝업 노출

### 세부 정의 (원문)

365:353078 "LI-TSS-DXI-08 / 세부정의"

- Flexible Extraction N대인 경우 노출 Case: Buffer Cartridge Cap Refill / Flexible Extraction (1)·(2)·(3) 각 Confirm / Open the module storage and refill the five Spare Caps. After refilling, click [Confirm]. / Spare Caps
- Flexible Extraction 1대인 경우 노출 Case: Buffer Cartridge Cap Refill / Flexible Extraction | Confirm / 같은 안내 문구 / Spare Caps

### 케이스

- Module N대 / 1대: 세부 정의 365:353078

### 버전 메모

- v2.1.12 update / Buffer Cartridge Cap 보충(컨펌 버튼 추가) / Alert / Confirm 업데이트
- v2.1.14 update / 대소문자 변경 (spare caps → Spare Caps)
