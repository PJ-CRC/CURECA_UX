---
cid: LI-TSS-DXI-02
pair_cid:
tl_relation: 단독
title: DWP/Spin Tip storage
path: Load Materials > DWP/Spin Tip storage
type: Page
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
figma: https://www.figma.com/design/eCzV8BJIXt1MGdKr3S4fgI/?node-id=365-350829
---
# LI-TSS-DXI-02 DWP/Spin Tip storage

> 기존 화면(작업방 `MS_Prepare Carrier(Load PCR Reagents)` 페이지, Ver 2.0)을 2026-12-03에 옮긴 것입니다. 디스크립션은 원문 그대로이며 정책 정리 전 내용입니다.

- 작업방에는 Load Materials 전용 페이지가 없고, Load Materials(DXI) 프레임 · 플로우가 `MS_Prepare Carrier(Load PCR Reagents)` 페이지에 함께 있음
- L-IOS 전용. L-IOS Client Mode: Console Mode. High-throughput Extraction의 WB1·WB2·EB·MB·Spin Tip Storage에 DWP/Spin Tip 적재
- 관련 정책: POL-EQP-006 (`cids`에 있음), POL-MAT-002, POL-MAT-004, POL-LOD-002
- 호출하는 화면: LI-TSS-CMP-01 (Remove), LI-TSS-DXI (Done), MS_Confirm_024, MS_Toast_003, MS_Toast_014, MS_Toast_015, MS_Toast_018, MS_Alert_001, MS_Alert_003, MS_Alert_004, MS_Alert_027, MS_Alert_028, MS_Alert_029, MS_Alert_030, MS_Alert_031 (세부 정의), MS_Alert_032
- 다른 프레임: 세부 정의 [365:351630](https://www.figma.com/design/eCzV8BJIXt1MGdKr3S4fgI/?node-id=365-351630), Required Quantity 버튼 세부 정의 [365:351792](https://www.figma.com/design/eCzV8BJIXt1MGdKr3S4fgI/?node-id=365-351792) (CID LI-TSS-DXI-02~07 공통, 여기에 옮김). 공통 정의는 LI-TSS-DXI-01
- 디스크립션이 가리키지 않는 섹션: `DXI 플로우 (Load Materials)` ([365:350026](https://www.figma.com/design/eCzV8BJIXt1MGdKr3S4fgI/?node-id=365-350026))

## 기존 화면

### 화면 글자

- (GNB) Network Status | Instrument | T-IOS | D.A PC | Running | Event | Error | 3 | Warning | 2 | 2026-04-10 11:30 | Load Materials
- (LNB) LIOS | Dashboard | Equipment | RUN | Sample | Material Setup | Group Lots | Prepare Carrier | Load Materials | Setting | Contact us | Terms & Conditions | Keira Knightley
- Check required quantities for each module. | Required Quantity (Accordion)
- High-throughput Extraction (N) > WB1 Storage
- Scan the QR code of the WB1 DWP. / Scan the QR code on the storage slot to load. / Place the WB1 DWP on the scanned location with the barcode facing front. / Repeat the action until you have loaded the required quantity. / Close the door and check the lock. / Click [Done] to go to the Load Materials manual.
- Number of filled slots in the storage | Remove
- 02/12 | N/M
- Done

### 사용 컴포넌트

Description Number (8), Icon/Sample (6), Arrow/Chevron_Down (4), Frame (1), Accordion (1), Tool Tip/Default (1), Arrow/Chevron_Up (1), profile (1), Layout/Align_Right_05_Solid (1), Button/Secondary_1Button_44 (1), Button/Tertiary_1Button_28 (1)

### 디스크립션 (원문)

#### #. 데이터 저장 X & 메뉴 이탈

- MS_Confirm_024 팝업 노출
- 스캔 가능 항목
  - Ht-Extraction 입고 시, 스캔 항목 (세부정의 참고)
  - 해당 항목 외, 스캔 시 → MS_Alert_001 팝업 노출

#### 1. Storage Title

- 정의 : [LI-TSS-DXI] 화면에서 스캔한 storage unit명칭 출력
  - 아래 출력 정의 참고
- 노출 : Common UX > Module명 표기 방식에 따름
- (1-1), (1-2) 메뉴얼 출력 정의
  - 정의 : Storage의 UI 명칭 출력
    - 아래 출력 정의 참고

#### 2. DWP/Spin tip or Storage 내부 스캔

- 정상) MS_Toast_003 노출
  - 연달아 소모품/시약 스캔한 경우 → 마지막에 스캔한 소모품/시약으로 데이터 교체
    - ㄴ MS_Toast_018 노출
  - 항목 스캔 전에 위치 먼저 스캔 시
    - ㄴ MS_Toast_014 노출
- 오류)
  - Case 1) DWP or Spin Tip 스캔 시
    - ㄴ 유효기간이 만료된 시약을 스캔한 경우
    - ㄴ MS_Alert_003 팝업 노출
  - Case 2) 폐기된 소모품/시약 스캔 시
    - ㄴ MS_Alert_004 팝업 노출
  - Case 3) Storage가 열린 상태에서 다른 Storage 코드 스캔 시
    - ㄴ MS_Alert_027 팝업 노출
  - Case 4) 사용 중인 위치값 스캔 시
    - ㄴ MS_Alert_028 팝업 노출
  - Case 5) 이미 적재된 항목 스캔 시
    - ㄴ MS_Alert_029 팝업 노출
    - ㄴ 다른 모듈 storage에 적재된 항목 포함
  - Case 6) storage가 가득 찬 상태에서 새 항목 스캔 시
    - ㄴ MS_Alert_030 팝업 노출

#### 3. Number of filled slots in the storage

- 해당 Storage 적재 개수
- 디폴트 : N/M (투입 시약 개수 모두 동일)
  - 출력 : 적재된 시약 수 / 적재 가능한 시약 수
    - ㄴ 적재 가능한 시약 수: 장비 DB에 따른 자동 출력
- 카운팅 조건 :
  - DWP or Spin Tip & storage 내부 스캔 시, 카운팅 추가
    - ㄴ [LI-TSS-CMP-01] > 항목 Remove 시, 해당 항목 카운팅 차감
- (3-1) [Remove] 버튼
  - 디폴트 : 비활성화
  - 활성화 조건 : DWP or Spin Tip의 적재된 시약 수가 1 이상인 경우, 활성화
  - 선택 시 → [LI-TSS-CMP-01] 팝업 노출

#### 4. [Done] 버튼

- 디폴트 : 비활성화
- 활성화 조건 : (3-1) 활성화 정의와 동일
- 선택 시 → 아래 항목 반영
  - DWP or Spin Tip 데이터 저장
  - [LI-TSS-DXI] 화면으로 이동 & MS_Toast_015 노출
- 저장 실패 시
  - MS_Alert_032 팝업 노출
- ※ 추가 정책
  - 사용자가 물리적으로 storage unit을 닫을 경우, [Done] 선택과 동일한 액션을 가짐
    - 변경 사항 없음 or Done 비활성화에서 storage unit 닫을 경우
      - ㄴ 저장 없이 [LI-TSS-DXI] 화면 이동 & MS_Toast_015 미노출

#### 5. [Required Quantity] 버튼

- 디폴트: Accordion 닫힘
- 선택 시 → Accordion 펼침
- 관련 정의 및 노출 항목 → Required Quantity 버튼 기능 정의 참고

### 세부 정의 (원문)

365:351630 "LI-TSS-DXI-02 / 세부정의"

- High-throughput Extraction 노출 이미지 CASE 정의
  - WB1 / WB2 / EB / MB Storage 스캔 시, 노출 이미지
  - Spin Tip Storage 스캔 시, 노출 이미지
- High-throughput Extraction 출력명 정의

| Stoage Unit 명 | Ht-Extraction 입고 시, 스캔 항목 |
| --- | --- |
| WB1 Storage | WB1 DWP |
| WB2 Storage | WB2 DWP |
| EB Storage | EB DWP |
| MB Storage | MB DWP |
| Spin Tip Storage | Spin Tip |
| Spare Storage | MS_Alert_031 팝업 노출 |

365:351792 "Inventory 버튼 선택 시, 세부정의" (화면 정보 Ver 2.0, 2026.06.15, CID LI-TSS-DXI-02~07, BREX)

- Storage별 Required Quantity 표기 항목 (Common UX > Data Notation Rules for Inventory 정의 참고)

| Module | Storage | 적재 항목명 | 표기 방식 |
| --- | --- | --- | --- |
| High-throughput Extraction | MB Storage | MB DWP | 96T (1 DWP) |
| High-throughput Extraction | WB1 Storage | WB1 DWP | 96T (1 DWP) |
| High-throughput Extraction | WB2 Storage | WB2 DWP | 96T (1 DWP) |
| High-throughput Extraction | EB Storage | EB DWP | 96T (1 DWP) |
| High-throughput Extraction | Spin Tip Storage | Spin Tip | 96T (1 DWP) |
| Flexible Extraction | MB Tube Storage | MB Tube | 96T (1 tube) |
| Flexible Extraction | Buffer Cartridge Storage | BB TUB, WB1 TUB, WB2 TUB, WB3 TUB, EB TUB | 96T (1 tube) |
| Flexible Extraction | Buffer Cartridge Storage | Buffer Cartridge Cap | 5 ea (1 set) |
| PCR Setup | 1000 μL Tip Storage | 1000 μL Tip | 96 ea (1 rack) |
| PCR Setup | 300 μL Tip Storage(1) | 300 μL Tip | 96 ea (1 rack) |
| PCR Setup | 300 μL Tip Storage(2) | 300 μL Tip | 96 ea (1 rack) |
| PCR Setup | PCR Plate Storage | PCR Plate | 1 ea |
| Plate Sealing | Cold Storage | 검사별 시약 | 100T (1 set) |
| Plate Sealing | Cold Storage | MM Tube | 14 ea (1 socket) |
| Plate Sealing | Sealer Film Storage | Sealing Film | 100 ea |

- Required Quantity 버튼 기능 정의
  - 닫힘 상태(디폴트): Inventory (버튼)
  - 펼침 상태_기본 스캔 case: Check required quantities for each module. / Required Quantity / (1-1) MB Tube 96T (1 tube)
  - 펼침 상태_Buffer Cartridge Storage 스캔 case: Check required quantities for each module. / Required Quantity / (1-1) BB TUB, WB1 TUB, WB2 TUB, WB3 TUB, EB TUB 96T (1 tube) / Buffer Cartridge Cap 5 ea (1 set)
  - 펼침 상태_Cold storage 스캔 case: Check required quantities for each module. / Required Quantity / (1-2) MM Tube 14 ea (1 socket) / PCR Reagents: RP1, RP2, RP3, PB, GI-V, GI-P, GI-B1, GI-B2 각 200T (2 sets)
- (패널) # Inventory 버튼 영역 / 노출 정의: [LI-TSS-DXI-02]~[LI-TSS-DXI-07] 화면 노출
- (패널) 1 Inventory 버튼 / 정의: 장비 스케쥴링에 따른 스캔한 storage (인덱스)에서 필요 적재 수량을 노출하기 위함 / 출력: 적재 항목명 & 용량 및 수량 단위 출력
  - (1-1) 적재 항목명 & 표기방식 / 공통 참고 항목 : Common UX > Data Notation Rules for Inventory 정의에 따름 / 노출 : 스캔한 storage에 적재되는 항목명 및 표기 방식 노출
  - (1-2) 정렬 정의 : 공통 참고 항목 참고

### 케이스

- 없음

### 버전 메모

- v2.1.05 update / 디스크립션 수정 항목 / - 빨간 텍스트 & 취소선 참고
- v2.1.06 update / DX storage 닫음 시, Done 버튼 기능과 동일 정의
- v2.1.12 update / DX 필요수량 추가 / Module index 표기
