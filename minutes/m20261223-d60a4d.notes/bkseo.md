---
author: 서보경
authorId: bkseo
updatedAt: 2026-12-23T16:39:47+09:00
---
[기타 정책 변경]
구동(Run start)에 영향이 끼치는 Policy 변경에 대한 정의 변경

* 기존: Policy setting & Protocol setting 변경은 통합 구동 상태가 'Running'인 상태 외에서만 가능(Partial Running도 불가)
* 변경: 기존 정책 및 검체 트롤리 기반으로 소모품 트롤리 구성을 시작한 데이터가 있을 경우 수정 불가
    (이유: policy 정책이 변경되면 소모품 트롤리 구성 자체가 변경이 되기 때문에 이미 구성된 소모품 그대로 사용하기에 무리가 있음)
* 수정이나 추가 방식 정리(T-IOS only)
    * 통합 구동 상태가 Running(또는 Partial Running)일 경우, 수정 또는 신규 추가 불가. 모든 버튼이나 기능들 disabled 처리되어 view할 수 있게 제공
    * Running 아닌 상태지만 소모품 트롤리가 구성되어 있을 경우, 알럿으로 Save 불가 또는 소모품 트롤리 모두 리셋 후 저장 가능하다고 안내 필요

이에 따른 화면별 정책 수정

* Run start 화면에서 Run 2단계에서 Porotocol 선택할 수 있는 단계 제거 필요
* Policy setting 메뉴에서 'Allow Protocol Changes Before Test' 항목 제거 필요


고객사 답변(팀즈)
제안 방안

* 1안: Policy나 Protocol 수정 시, 유저에게 선택권한을 줌. 저장하지 않을 지 or 구성된 소모품 트롤리 모두 리셋하고 저장할 지
    (유저 입장에서는 반드시 변경 후 돌려야하는 거면 해당 1안이 제일 간편함)
* 2안: 소모품 구성 메뉴에 '구성 트롤리 전체 리셋' 기능을 추가하여 편의성 제공
    (선택한 검체 기준으로 작업된 소모품 트롤리의 구성된 위치값(트롤리, 층, 트레이 위치) 리셋하는 기능으로 유저가 직접 검체 트롤리를 하나하나 선택하며 연결된 내역 끊어 준 후 정책 변경을 진행함)
* 3안: Remove 기능을 활용하여 일일히 모든 트롤리와 트레이의 값을 제거한 후 Policy나 Protocol 수정

답변

* 네 적어주신 내용 읽어봤는데 유저 입장에서 반드시 변경해서 검사를 시작해야하는 Case가 있으니 1안 방안이 좋아보입니다 Policy, Protocol 수정 시 Policy, Protocol 수정을 하면 구성한 소모품 트롤리가 Reset되는데 계속 할건지 물어보는 Alert이 필요할것 같습니다.
* 참고로 장비 통합 상태 중 NotInitialized와 Ready에서만 설정 변경이 가능합니다.


<br>
