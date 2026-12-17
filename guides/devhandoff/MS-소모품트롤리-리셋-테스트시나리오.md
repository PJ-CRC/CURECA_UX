# MS 소모품 Trolley · 리셋 기준 초안 (테스트용)

> 상태: 테스트 초안 (2026-12-17). 고객 답을 받기 전, **리셋으로 간다는 가정**의 초안. 확정이 아니므로 정책서 · 화면 정의서 · 작업 기록에 반영하지 않음.
> 초안 본문은 사용자가 준 글. 질문은 각 절 아래 「질문」에 두고, 답을 받으면 본문에 반영함. 최종 확인: 서보경.

---

## 1. 소모품 Trolley가 구성된 검체 Trolley 수정

- 소모품 Trolley가 구성된 검체 Trolley 스캔 시, Confirm 노출 필요
  - 수정 여부를 묻는 Confirm 노출
  - 수정 시, 관련 소모품 Trolley 전체 Reset
- 소모품 Trolley가 구성된 검체 Trolley 간의 교체도 불가
- 대상 carrier (Q1-1 · Q1-5 답)
  - 검체가 적재된 모든 carrier: Socket에 Tube, Tray에 검체 Socket, Trolley에 검체 Tray를 추가하거나 변경할 때
  - 교체 불가도 Tube · Socket · Tray 모두 해당
- Reset 범위 (Q1-3 답)
  - 소모품 Trolley에 적재되는 것 모두: 소모품 · PK/IC
- 교체 불가 시 Alert로 막음 (Q1-6 답)
- STAT Storage도 같은 규칙 (Q1-7 답)
- 검체 Remove
  - 기존 소모품 Trolley에 필요 항목만 충족되면 장비를 돌릴 수 있으므로 우선 관련 없음으로 봄
  - 현업 답변 오면 확정

**질문**

- Q1-2. Confirm에서 OK를 누르면 Reset이 바로 되나요, [Done]을 눌러야 되나요? (기존 Remove · Group Lots Reset Confirm은 OK 때 기록, [Done] 때 반영)
- Q1-3-2. PCR 시약은 소모품 Trolley가 아니라 PCR Socket으로 Cold Storage에 들어가요. Reset 범위에서 빼면 되나요?
- Q1-4-2. 「수정」(Confirm → Reset)과 「교체」(불가)를 아래처럼 나누면 맞나요?
  - 수정: 구성된 검체 Trolley 쪽에 빈 자리로 Tube · Socket · Tray를 **추가**
  - 교체: 구성된 검체 Trolley에 있던 Tube · Socket · Tray를 다른 곳으로 **옮기거나**, 자리를 **바꿔 끼움**(slot · floor 교체)
  - 구성 안 된 검체 Trolley에 있던 것을 구성된 쪽으로 옮겨 오면 → 수정(Reset)인가요, 교체(불가)인가요?

## 2. STAT Storage

- 검체 Trolley 선택 팝업에 노출
  - 시점 : STAT Storage Door 열고 닫을 때 노출
  - 검체 Trolley 선택 팝업에서 STAT의 필요 소모품/시약 개수 확인 및 파악 가능
- Run Start 선택 시, 현재 장착된 소모품 Trolley 바로 다음 순번에 STAT 소모품 Trolley 위치
  - 기존 소모품 Trolley 순번에서 [In Use] 상태인 Trolley 바로 다음 순번으로 배치됨
- Run Start 버튼 선택 시 → STAT Storage는 투입된 검체가 모두 반환되기 전까지 Unlock 불가
- 논리적 점유 정책 삭제
  - 장비 사용 중 & 적재된 위치에 없음 상태를 뜻함 = 케이스 발현 불가로 삭제

**질문**

- Q2-1. 「Door 열고 닫을 때 노출」은 Door를 닫아 적재가 저장된 뒤에 선택 팝업에 STAT이 보인다는 뜻인가요? 열려 있는 동안은 안 보이나요?
- Q2-2. STAT에 검체가 없으면 선택 팝업에 STAT을 안 보이게 하나요, 빈 상태로 보이나요?
- Q2-3. Run Start 때 [In Use]인 소모품 Trolley가 없으면 STAT 소모품 Trolley는 몇 번째에 놓이나요?
  - 예: 교체 대기 중이거나, Run 전에 함께 넣은 경우
- Q2-4. Unlock 불가 중에 STAT Storage QR을 스캔하면 Alert로 막나요?
- Q2-5. 「논리적 점유 정책」은 POL-LOD-003의 그 내용(STAT은 검체만, 논리적 점유)을 가리키나요?

## 3. DX 적재

- MB Tube, Buffer Cartridge, PCR 시약은 잔여 소모품 및 시약의 재장착 허용함
- 그 외 소모품/시약은 신규 물품만 장착 허용함
  - Tip은 기능장치 버퍼 공간에 거치하여 사용하며, 사용 완료 후 자동 폐기 처리됨

**질문**

- Q3-1. 「DX 적재」는 어느 메뉴 · 장치인가요? Load Materials(LI-TSS-DXI)의 Dx 쪽 Storage를 말하나요?
- Q3-2. 「MB Tube」가 맞는 이름인가요? 기준데이터의 품목 이름과 맞추려고 여쭤봐요.
- Q3-3. 신규만 허용하는 품목에 사용한 것을 스캔하면 Alert로 막나요?
- Q3-4. 신규인지 사용한 것인지는 무엇으로 가리나요? L-IOS의 사용 정보(잔여량 · 사용 횟수)로 보나요?
- Q3-5. 개선안 1장은 반환된 품목을 모두 다시 쓴다고 되어 있어요(고객 운영 정책서 3.8-2). 이 초안은 세 품목만 다시 쓰는데, 소모품 Trolley로 반환된 품목에도 이 제한이 걸리나요?
- Q3-6. Tip은 자동 폐기되니 소모품 Trolley 1F로 반환되지 않나요?
