---
author: 서보경
authorId: bkseo
updatedAt: 2026-12-23T13:03:39+09:00
---
기록 저장용
팀즈 / 김의식 차장님 / 소모품 Trolley 운영 정책
1) L-IOS에서 검체 장착이 완료된 검체 Trolley의 정보를 장비 제어 시스템으로 전달하면, 장비 제어 시스템은 DWP 배치 계획을 수립하여 다음의 정보를 L-IOS로 전달한다.
 \- DWP 배치 개수
 \- DWP별 배치 진행 순서
 \- DWP별 필요한 소모품 및 시약의 종류와 수량
2) L-IOS는 장비 제어 시스템으로부터 전달받은 DWP 배치 계획 정보를 기반으로 소모품 Trolley에 장착해야 할 소모품 및 시약의 종류/수량을 사용자에게 안내한다
 \- L\-IOS는 필요한 소모품 및 시약의 Rack 개수를 계산하여 복수의 소모품 Trolley가 필요한 경우\, 소모품 Trolley의 필요 개수와 투입 순서를 추가로 안내한다\.
3) 소모품 Trolley의 준비가 완료되어 장비에 투입되면, L-IOS는 해당 Trolley에 배정된 DWP 수량과 장착된 소모품 및 시약의 종류/수량을 장비 제어 시스템으로 전달한다.
3) Run 시작 후 장착된 소모품 Trolley에 배정된 모든 DWP 배치가 완료되면, PK/IC를 제외한 모든 소모품 및 시약을 Trolley로 반환한 후 반환 완료 알림을 L-IOS로 전달한다.
 \- L\-IOS는 다음 소모품 Trolley의 투입이 필요한 경우\, 사용자에게 소모품 Trolley 교체 알림을 제공한다\.
4) STAT Storage에 검체가 장착되는 경우, L-IOS는 해당 검체 정보를 장비 제어 시스템으로 전달하고, 장비 제어 시스템은 검체 Trolley와 동일한 방식으로 DWP 배치 계획을 수립하여 해당 계획 정보를 L-IOS로 전달한다.
 \- L\-IOS는 STAT Storage에 배정된 DWP 정보를 기반으로 필요한 소모품 및 시약의 종류/수량을 사용자에게 안내하여\, STAT Storage용 소모품 Trolley가 별도로 구성되도록 한다\.
5) Run 진행 중 STAT Storage에 검체가 장착되어 Continuous Run이 시작되는 경우, 현재 장착된 소모품 Trolley에 배정된 DWP의 배치가 모두 완료된 후 검체 Trolley에 배정된 후속 소모품 Trolley가 존재하더라도 STAT Storage용 소모품 Trolley를 우선 투입하여, STAT Storage에 장착된 검체가 우선 처리되도록 한다.
 \- 투입 순서 예시: 1번 Trolley \-\> 2번 Trolley \-\> STAT Storage용 Trolley \-\> 3번 Trolley
