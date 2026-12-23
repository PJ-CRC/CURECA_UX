---
author: 서보경
authorId: bkseo
updatedAt: 2026-12-23T13:23:34+09:00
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
