# 플러그인 없이 옮기기 (`JOBS J0xx`, `kind: 'transfer'`, `claude: true`, 2026-12-23)

> 옮기기를 맡겼는데 두 파일의 플러그인이 꺼져 있을 때만 온다. 복사 · 붙여넣기는 이 PC 서버가 키로 하고, Claude는 앞뒤(받는 파일 확인 · 자리 잡기 · 기록)만 한다. **화면을 새로 그리지 않는다.** 이 문서만 읽으면 된다(`transfer.md`는 읽지 않음). 코드는 서버가 만들어 주니 고치지 않고 그대로 `use_figma`에 넣는다.

`node`는 지시에 온 경로로 부른다. `J123`은 작업 ID.

1. 「진행 중」: `node node/wb.js job J123 status=run`. 「이미 진행 중」이면 건너뛴다.
2. `node node/wb.js xfer J123 before` → 나온 `fileKey`와 코드를 `use_figma`로 돌린다(받는 파일. 읽기만). `before` 값을 기억한다.
   - 파일을 열 수 없거나 편집 권한이 없으면 **키를 누르지 않고** `job J123 status=fail`로 끝낸다. note: `Claude의 Figma 연결로 받는 파일을 고칠 수 없습니다 - 그 Figma 계정에 편집 권한을 주거나, 플러그인을 켜고 옮기세요`.
3. `node node/wb.js xfer J123 keys` — 이 PC가 화면마다 복사 · 붙여넣기를 한다(화면마다 약 20초, 10개까지). **시간 제한을 600000ms로** 주고 앞에서 끝날 때까지 기다린다. 두 번 부르지 않는다(두 번 붙는다).
   - `ok`로 시작하면 다음으로. `실패` · `취소`면 서버가 이미 적었으니 그대로 끝낸다.
4. `node node/wb.js xfer J123 place {before 값}` → 나온 코드를 `use_figma`로 **한 번만** 돌린다. 붙은 화면을 찾아 예전에 옮긴 화면이면 그 자리에서 바꿔 끼우고, 새 화면이면 기존 내용 아래에 놓는다.
   - 오류가 나면 받는 파일을 먼저 읽어 어디까지 됐는지 보고 나머지만 한다.
5. 돌려받은 `{made, missing, kept}`를 그대로 `workbench/tmp/J123.json`에 쓰고 `node node/wb.js xfer J123 done workbench/tmp/J123.json`. 기록 · 「완료」 · 사용량은 서버가 한다(`job … status=done`을 따로 부르지 않는다).
