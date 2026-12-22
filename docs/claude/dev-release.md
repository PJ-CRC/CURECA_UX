# 버전 · 배포 (「배포해줘」, 자동 업데이트를 고칠 때)

> 프로그램 문서 목차는 `dev.md`. 이 문서는 `CLAUDE.md`에서 나눈 것이다. `CLAUDE.md`의 범위 · 공통 규칙(팀 · 중복 처리 금지 · 사용량 · UTF-8 전송 · 주의)을 함께 따른다. 다른 종류의 일이 이어지면 `CLAUDE.md` 「작업별 문서」 표의 그 문서를 읽는다.

## 버전 · 배포 (자동 업데이트)

- 지금 버전은 `VERSION`(예: `0.1.0`). 상단 메뉴에 `v0.1.0`으로 보인다.
- 작업자 PC는 Figma AI Run을 실행할 때마다 `workbench/git_remote.txt` 저장소의 **`release` 브랜치**를 확인해, 새 버전이면 프로그램 파일만 바꾼다(`workbench/update.ps1` · `update.sh`).
  - 개인 데이터(`workbench/edit_requests.json` · `jobs.json`, `projects/`, `.claude/`)는 이미 있으면 그대로 둔다.
  - 깃 작업 폴더(개발용 clone, 이 폴더)는 자동 업데이트하지 않는다.
  - **켜 둔 채 업데이트**(2026-11-30, `node/server/selfupdate.js`): 화면(appnav.js)이 5분마다 · 탭으로 돌아올 때 `GET /api/update`로 묻고(서버는 3분에 한 번까지만 `git ls-remote` — 2026-12-01, 10분 · 10분이면 막 최신으로 맞춘 PC에 버튼이 최대 20분 늦게 떴다, 새 버전이면 `.update`에 그 커밋만 받아 VERSION을 읽음), 새 버전이 있으면 위쪽 메뉴에 [업데이트 v…] 버튼을 띄운다. **저절로 업데이트하지 않고 사람이 누를 때만**(`POST /api/update {action:'apply'}`) 같은 스크립트(update.ps1 · update.sh)로 파일을 바꾼 뒤, 작은 도우미가 이 서버가 꺼지기를 기다렸다 같은 Node · 같은 인자로 새 서버를 띄운다(창 없음, 몇 초). Claude가 처리 중(감시 working · 「진행 중」 요청 · 작업)이면 거절한다. 감시는 서버가 예전 코드를 알아보고 새 코드로 다시 켠다(`.agent_restart`). 열린 화면은 저절로 새로고침하지 않고 「업데이트했습니다 · [새로고침]」 알림만. `node/NODE_VERSION`이 바뀐 배포는 파일만 받고 「Figma AI Run을 다시 실행」하라고 알린다(버튼은 「다시 실행 필요」로 멈추고 안내 띠는 [닫기]로 닫음, 2026-12-04). 처리 중이면 버튼 글이 「처리 끝나면 업데이트」이고, 누르면 확인 대신 그 이유를 알린다(누를 때 `GET /api/update`로 다시 확인).
- **배포는 사용자가 「배포해줘」(버전 포함)라고 할 때만** 한다. 「배포해줘」는 **develop 커밋 · 푸시까지 포함한 요청**이다(develop이 먼저, 배포본은 그 커밋으로 만든다).
  1. **`RELEASE_NOTES.md`**(Workbench 릴리즈 노트) 에 `### v{버전} · 날짜 · 요약` 항목을 쓰고(미배포 항목은 「v{버전}에 포함」으로), `VERSION`을 `{버전}`으로 고친다.
     - 릴리즈 노트는 **가운데 자리마다 하나로 묶는다**(2026-11-10): `## v0.17 · 기간 · 요약` 아래에 `### v0.17.0` … `### v0.17.7`(최신이 위). 같은 묶음이면 그 묶음 맨 위에 `###` 항목을 더하고 묶음 제목 · 맨 위 표(묶음 · 기간 · 버전 · 주요 내용)의 기간 · 버전을 늘린다. 가운데 자리가 바뀌면(0.17.x → 0.18.0) 맨 위에 새 `## v0.18` 묶음과 표 줄을 만든다(묶음 요약 = x.y.0 요약).
  2. 작업 폴더의 변경을 모두 **develop에 커밋하고 푸시**한다(`origin` = PJ-CRC/CURECA_UX, Deploy key).
  3. `powershell -ExecutionPolicy Bypass -File tools\release.ps1 -Version {버전} -Publish` — 커밋 안 한 변경이 있거나, VERSION이 다르거나, 푸시 안 한 커밋이 있으면 스크립트가 멈춘다(그때는 2번부터 다시).
     - release 브랜치에 올리고 태그 `v{버전}`을 단다. **설치용 압축은 만들지 않는다**(2026-11-30 사용자 결정) - 새 사람에게 줄 압축이 필요하다고 할 때만 `-Zip`을 붙여 `dist\UX_AI_TEST_Workbench_v{버전}_Windows.zip` · `_Mac.zip`을 만든다.
  4. 버전 규칙: 고침은 끝자리(0.1.0 → 0.1.1), 기능 추가는 가운데(0.1.x → 0.2.0). 이미 배포한 버전은 다시 쓸 수 없다.
- 새 사람에게는 요청을 받아 그 버전으로 압축을 만들어 준다(`tools\release.ps1 -Version {지금 버전} -Zip`, VERSION이 같으면 압축만 만든다). 이미 쓰는 사람은 다시 실행하거나 [업데이트] 버튼으로 바뀐다.
- **외부 체험판**(2026-12-01, 요청 시): `tools\release.ps1 -Version {지금 버전} -Demo [-DemoUser brex -DemoPw …]` → `dist\UX_AI_TEST_Workbench_Demo_v{버전}_Windows.zip` · `_Mac.zip`. VERSION · 배포는 건드리지 않는다. `workbench/git_remote.txt`를 빼고 `workbench/demo.flag`를 넣어(서버 `C.demo`) 깃 동기화 · 깃허브 연결 · 자동 업데이트가 없고(시작 안내 6단계도 숨김), PC별 설정 폴더는 `UX_AI_TEST_Workbench_Demo`, 포트는 8766(플러그인 이름도 「Common UX Sync (체험판)」)이라 같은 PC의 실제 Workbench(8765)와 동시에 켜도 섞이지 않는다. 개발 PC에서는 작업 폴더의 `Figma AI Run 체험판.bat`(→ `tools\demo_run.ps1`, 배포에 없음)이 지금 VERSION의 체험판 압축(없거나 프로그램 파일보다 옛것이면 먼저 만듦)을 `%LOCALAPPDATA%\UX_AI_TEST_Workbench_Demo\app`에 풀어 실행한다. 풀린 체험판이 8766이 아니면 실행하지 않는다(실제 서버를 끄지 않게). 회사 · 사람 이름은 글자를 바꿔 넣고(`$demoRep`: CURECA → DEMO 등), 변경 이력 · 릴리즈 노트 · README는 체험판 안내, 최고관리자 계정 하나(`.history/accounts`)와 예시 데이터(가상 제품 Brex - UX 문서 5개 · 변경 이력 5건 · 사용량 · 회의록 2건 · 프로토타입 1개)를 넣는다. 예시 데이터는 `tools/demo_seed/make.js`가 압축 만들 때마다 날짜를 그날 기준으로 다시 만든다(`files/`는 깃에 넣지 않음, UX 문서 원본은 `guides_base/`). 매뉴얼 · 소개 그림(`docs/manual` · `docs/introduction`)은 실제 화면이라 직원 · 고객 정보가 보여 넣지 않고 시작 안내의 매뉴얼 버튼도 숨긴다(2026-12-22). <!-- DEMO-ONLY: 체험판은 배포하지 않는다 - 이 줄은 배포본에서 빠진다 -->
