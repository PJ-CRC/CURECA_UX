# 프로그램 구조 · 배포 (이 폴더에서 프로그램을 고치거나 배포할 때)

> 이 문서는 `CLAUDE.md`에서 나눈 것이다. `CLAUDE.md`의 범위 · 공통 규칙(팀 · 중복 처리 금지 · 사용량 · UTF-8 전송 · 주의)을 함께 따른다. 다른 종류의 일이 이어지면 `CLAUDE.md` 「작업별 문서」 표의 그 문서를 읽는다.

프로그램 문서는 주제마다 나눠 둔다(2026-12-15, 한 파일 4만 8천 자를 늘 통째로 읽지 않게). **할 일에 맞는 문서만 읽는다.**

| 할 일 | 읽을 문서 |
|---|---|
| 배포(「배포해줘」), 버전 · 자동 업데이트 | `dev-release.md` |
| 백그라운드 감시 · 세션 · 탭 닫힘 · 절전, 알림 · 답할 것 · 감시 횟수 · PC 정리 · 계획 먼저 · 주간 요약 | `dev-agent.md` |
| 계정 · 메뉴 권한 · 이어 받기, 팀 구현 | `dev-accounts.md` |
| Workbench 프로젝트 · 작업 페이지, UX 문서 화면, 일정/작업 · 구글 시트 | `dev-screens.md` |
| 준비(대화 세션), 개발 요청, 폴더 · 서버 API, 작업 이력 공유(깃) | 이 문서(아래) |

## 준비 (대화 세션) (CLAUDE.md에서 옮김, 2026-11-26)

1. 로컬 서버가 떠 있는지 확인한다: `http://localhost:8765/api/requests`가 응답하면 된다. 없으면 사용자에게 `Figma AI Run` 실행을 안내한다(윈도우 `Figma AI Run.bat`, 맥 `Figma AI Run.app`. Claude가 직접 띄울 때는 윈도우 `.claude/launch.json`의 `guide-sync`(Node 서버), 맥 `bash node/run_mac.sh --port 8765`).
   - 윈도우의 Claude 앱(스토어 설치판)이 띄운 프로그램은 `%LOCALAPPDATA%`를 따로 된 사본으로 본다. 그래서 Claude가 띄운 서버는 PC별 시작 안내 상태(`setup.json`: 작업자 이름 · 작업 링크)를 옛 값으로 읽을 수 있다. 되도록 사용자가 `Figma AI Run`으로 띄우게 안내하고, Claude도 그 파일을 직접 읽지 말고 `GET /api/setup`으로 확인한다.
2. Figma MCP(`use_figma`, `get_screenshot`)가 연결돼 있는지 확인한다. 안 돼 있으면 사용자에게 Figma 연결(`/mcp` 또는 앱의 커넥터 설정)을 안내한다. 사용자 본인 Figma 계정에 작업 파일 **편집 권한**이 있어야 한다.

## 개발 요청 (다른 PC → 개발 PC, 2026-11-30)

- 규칙은 CLAUDE.md 「프로그램 · 규칙 파일은 개발 PC에서만 고친다」. 배포는 깃 작업 폴더(`release.ps1`)라 개발 PC에서만 된다. 다른 PC의 프로그램 · 규칙 파일 수정은 2026-12-15부터 배포본에만 들어가는 `.claude/settings.json`(원본 `tools/release-claude-settings.json`, `permissions.deny`의 Edit 규칙)이 막는다 - 그 전에는 글 규칙뿐이라 막혀 있지 않았다. Edit · Write만 막으니 Bash로 고치는 것은 CLAUDE.md 규칙으로 막는다. update 스크립트는 `.claude/*`를 없을 때만 놓으므로, 이 파일을 바꾸면 이미 받은 PC에는 다시 들어가지 않는다(바꿀 일이 생기면 update 스크립트에서 이 파일만 덮어쓰게 고친다).
- 저장: `.history/dev-requests/{YYYYMMDD-HHmmss}-{pcSlug}.json` 한 건에 파일 하나(깃 공유, 여러 PC가 같은 파일을 고치지 않게). 항목 `{id, at, pc, user, os, version, team, from, title, problem, fix, files[], status: 열림|반영함|안 함, reply, doneAt, doneBy}`. 코드는 `node/server/agents.js` 「개발 요청」.
- 남기는 본문(CLAUDE.md에서 옮김, 2026-12-16): `{title(한 줄), problem(무슨 일이 있었나), fix(어느 파일을 어떻게), files, team, from(요청 · 작업 번호)}`. 개발 PC가 「감시 상태」에서 보고 고쳐 배포한다.
- API: `POST /api/devreq` 남기기(모든 PC, 보기 전용 PC는 거절), `{action:'set', id, status, reply}` 처리 표시와 `GET /api/devreq` `{items, open}`은 개발 PC(`dev.flag`)만.
- 화면: 개발 PC 「감시 상태」(`pages/Agents.html`) 맨 위 「개발 요청」 — 처리 전(저장 값 `열림`)은 모두, 「처리한 것도 보기」를 켜면 처리한 것(반영함 · 안 함)을 최근 20건씩 [더 보기](2026-11-30). [반영함] · [안 함](이유) · [처리 전으로]. 상단 메뉴 「감시 상태」 옆에 처리 전 수(`appnav.js`).
- 개발 PC에서 처리할 때: 내용을 확인해 고치고(규칙이면 한 규칙은 한 문서에), 배포한 뒤 「반영함」.

## 폴더 · 서버 API (CLAUDE.md에서 옮김)

- **프로그램 폴더**: 화면(html)과 공용 `appnav.js` · `appnav.css` · `common.js`는 `pages/`(주소는 폴더 이름 없이 `http://localhost:8765/Work.html`). 서버는 Node 한 벌 `node/server/`(v0.21.0~, 깃 동기화 `sync.js` · 사용량 `usage.js` 포함), 백그라운드 감시 `node/agent.js`. Figma AI Run이 처음 한 번 공식 Node를 받아 PC별 폴더에 두고 띄운다(`node/run_win.ps1` · `run_mac.sh`). PC별 폴더의 `server_mode.txt` = `ps`면 예전 서버(`guide_server.ps1` · 맥 `guide_server_mac.pl`, 대비용 — 기능은 고치지 않는다. 넘어가는 때 · 돌아오기는 `dev-agent.md` 「예비 서버」). 실행 파일은 맨 위, 업데이트 · 깃허브 연결 스크립트는 `workbench/`, 규칙 문서 `docs/claude/`, 매뉴얼 그림 `docs/manual/`, Figma 플러그인 `figma_plugin/`, 배포 도구 `tools/`.
- **프로젝트 폴더** `projects/{fileKey}/`(PC마다 따로, 저장소 · 배포본에 넣지 않음): `project.json`(key · name · link 작업 링크 · editablePageId/Name · uxGuideLink), `catalog.json`(`pages[].frames: [nodeId, 이름, w, h, x, y, 섹션 이름?, 섹션 id?]`, `frames: null`은 아직 모르는 페이지), `labels.json`(있으면 화면 ID 제목 `titles` · 프레임 라벨 `labels`), `tools/`(Claude 그리기 도우미 스크립트 — `requests-draw.md` 「그리기 빠르게」), `components.md`(Claude가 쓰는 컴포넌트 메모 — `requests-figma.md` 「Figma 호출 · 컴포넌트」의 「컴포넌트 메모」), `shots/{nodeId의 :를 -로}.png|.jpg` + `shots_meta.json` `{nodeId: {at, w, h, by, name, ext}}`.
- **서버 API**(`node/server/api.js` GET · `writes.js` POST): requests · jobs · projects · catalog · shots · history · usage · guides · worklogs · backlog · prototypes · minutes · sheet · plan · figma · transfer · teamprojects · projsum · accounts · setup · storage · attach · upload · files · assist(Claude 채팅 - `assist.js`, `dev-screens.md` 「Claude 채팅」).
  - 쓰기(POST)는 이 서버에서 연 페이지 · Figma 플러그인(Origin `null`) · Origin 없는 호출(Claude · curl)만 받는다. 다른 사이트에서 온 POST는 403.
  - Origin `null`(플러그인, 아무 사이트의 샌드박스 iframe도 같은 값)로 오는 `POST /api/jobs`는 플러그인 종류(capture · catalog · text · fill · transfer) 작업의 `take` · `update`만 받는다(2026-12-08 점검: 외부 페이지가 prototype · guide-edit 작업을 쌓아 감시 Claude에게 지시를 넣을 수 있었다). 작업을 쌓는 것(`add`)은 화면 · Claude 몫.
  - Host 머리글이 `localhost` · `127.0.0.1` · `[::1]`이 아니면 403(2026-12-08, DNS rebinding 막기). 정적 경로의 `.` 칸은 검사 전에 없앤다.
  - **플러그인 연결 키**(2026-12-17 보안 점검 F4): Origin `null` 요청은 `X-WB-Key`가 이 PC의 키 목록(설정 폴더 `plugin_keys.json`, 최근 20개)에 있어야 받는다(없으면 401 `{pair:true}`, OPTIONS는 키 없이). 연결은 PC마다 한 번: 플러그인 원이 파랑 「연결」 → 누르면 8자 코드를 `POST /api/plugin/pair`에 올리고 기본 브라우저로 `PluginPair.html?code=…`를 연다 → 사람이 코드를 확인하고 [허용](`POST /api/plugin/pair/approve`, 이 서버 화면 · Figma Workbench 쓰기 권한) → 플러그인이 `GET /api/plugin/pair?code=`로 키를 받아 Figma `clientStorage`(`wbKey`)에 둔다. 코드는 서버 메모리에 10분.
  - **프로토타입은 샌드박스로**(2026-12-17 보안 점검 F5): `prototypes/` · `.history/prototypes/`의 HTML · SVG도 `Content-Security-Policy: sandbox`로 내보낸다(파일 주소를 바로 열면 스크립트가 돌지 않음). 보기는 `Prototype.html` · 새 창 `ProtoView.html`이 `protoframe.js`로 index.html을 읽어 `sandbox="allow-scripts"` iframe(srcdoc, `<base>`는 그 폴더)에 넣고, 프로토타입의 `fetch`는 부모가 그 프로토타입 폴더 안 파일만 대신 읽어 준다. `localStorage`는 메모리 저장소로 바뀐다. 화면 이동 알림(postMessage)은 그대로. 예전(2026-12-08)에는 다른 호스트(`127.0.0.1`)로 열어 쓰기만 막혔고 API 읽기는 열려 있었다.
  - **깃으로 받은 것은 다른 PC가 쓴 것으로 다룬다**(2026-12-22 보안 점검 5번). 새 코드도 아래를 지킨다.
    - git은 `sync.js`의 `git()` · `gitBin()` · `gitEnv()`로만 부른다(절대 경로로 실행, 심볼릭 링크 · 훅 · LFS 끔 - `SAFE`). `history_sync.ps1` · `.sh`에도 같은 값(`GIT_CONFIG_PARAMETERS`)이 있으니 함께 고친다. 브랜치는 `refs/heads/…`로 다 적는다(같은 이름의 태그를 먼저 받지 않게). 업데이트는 받은 커밋이 `ls-remote`로 본 것과 같을 때만 바꾼다.
    - `.history` 파일을 읽어 옮기거나 덧붙일 때는 `core.plainIn`(링크 아님 · .history 안), 폴더는 `core.inHist`로 확인한다. 받은 객체를 통째로 다시 쓰지 않고 아는 칸만 옮긴다.
    - `.history`에서 웹으로 바로 내보내는 폴더는 `guides` · `minutes` · `prototypes` · `attach` · `shots`(팀 폴더 포함)뿐이다. 그 밖은 API로만 준다.
    - 시트 웹 앱 주소(`core.okWebapp`) · 허브 주소는 저장할 때뿐 아니라 읽을 때도 모양을 본다. Claude Code 경로는 `core.okClaudePath`(내 폴더 · 프로그램 폴더의 claude)만 받는다.
    - 변경 이력에서 되살린 요청(`restored`)은 다른 PC의 답만으로 시작하지 않고 「보류」로 둔다 - 이 PC에서 [다시 진행]을 눌러야 한다.
    - 작업 내역 초기화 신호는 앞날 시각이면 따르지 않고, 비우기 전에 요청 · 작업 목록 · 첨부 원본을 `workbench/.reset_backup/{시각}/`에 남긴다(최근 3번). `POST /api/reset`은 화면에서만.
    - 실행 스크립트는 서버에 이번 실행만의 값(`UXAI_LAUNCH`)을 넘기고, 서버가 포트를 잡은 뒤 PC별 폴더 `server_ready.txt`에 적은 값이 같을 때만 브라우저를 연다. 예비 서버(ps1 · pl)는 Figma 플러그인(Origin `null`)을 받지 않는다.
    - **서버는 같은 계정의 프로그램이 보낸 요청만 받는다**(2026-12-23 보안 점검 6번 F4 · F5, 7번 F3): 연결한 쪽 포트로 프로그램을 찾아 이 서버와 같은 계정인지 본다(윈도우 `node/server/uxpeer.cs` - Node는 `peer.js`가 도우미 `peer.ps1`로, 맥은 lsof). Node · 맥은 켤 때 자기 연결로 시험해 판정이 되지 않으면 끄고 기록에 남긴다(`다른 계정 요청 막기: …`). 머리글(Sec-Fetch-Site)만으로 사람 · Claude를 믿지 않는다. 예비 서버는 다른 사이트에서 온 API GET도 거절한다. 계정 · 팀 바꾸기는 화면이 아닌 호출도 이 PC에 최고관리자가 로그인해 있어야 한다.
    - **플러그인과 서버는 서로 서명으로 확인한다**(2026-12-23 보안 점검 7번 F7): 플러그인은 연결 키를 보내지 않고 `X-WB-Id` · `X-WB-Nonce` · `X-WB-Sig`(HMAC)를 보내고, 답의 `X-WB-Sig`가 맞을 때만 쓴다(`ui.html` `signed`, `main.js` `pluginSigOk` · `send`). 플러그인이 부르는 API를 더할 때 `fetch`만 쓰면 저절로 붙는다. 예전 플러그인(`X-WB-Key`)도 받으니, Figma에서 플러그인을 다시 켜야 새것이 된다.
    - 엑셀 도구(`node/sheetbook`)는 받은 xlsx · meta.json의 경로를 `safe.js`로 확인하고 쓴다. 시트 서식 · 열 너비 · 글꼴은 UX_Guide `styClean`이 정해진 모양만 남긴다. 복사 옮기기에서 예전 화면을 지우는 것은 노드 표시(`wbXfer`)나 종류 · 이름이 맞을 때만.
    - 올린 파일은 저장할 이름의 형식도 본다(`UP_EXT`), Claude Code 경로는 이 작업 폴더 안이면 안 된다. 공유 · 올린 HTML · SVG(`.history` · `projects` · `prototypes` · `workbench`)는 늘 `Content-Security-Policy: sandbox`로 내보낸다(세 서버 같게). HTML은 모두 `frame-ancestors 'self'`(다른 사이트가 끼워 넣지 못함, `PluginPair.html`은 `none`), `figma_plugin/`은 웹으로 내보내지 않는다.
    - 윈도우 PowerShell에서 프로그램에 인자를 글로 넘길 때는 따옴표 앞 · 맨 끝의 `\`를 두 배로 한다(`Git-Utf8`). `meta.json`의 파일 이름은 공유로 온 값이라, 합친 경로가 그 폴더 안인지 보고 쓴다.
    - **갑자기 꺼진 PC의 이력 공유(2026-12-23)**: 블루스크린 · 정전이면 git이 막 쓴 파일이 0으로만 채워져 남는다. 동기화 전에 `heal`(`sync.js`, 스크립트는 `Heal-Repo` · `heal_repo`)이 되살린다 - 원격 위치는 치우고 다시 받기, 이 PC 위치는 기록의 마지막 정상 커밋으로, index는 다시 만들기. 깨진 파일은 `.history/.git/broken/`. 이 PC 위치를 못 찾으면 멈춘다(「처음 받는 PC」로 보고 원격 것으로 덮으면 못 올린 변경이 사라진다).
    - 실패 글은 `why`(스크립트는 `Why` · `why`, 세 곳이 같은 글)로 만든다: 우리말 까닭 + `(git: 원래 글)`. 로그인 안내는 로그인 문제일 때만 보인다.
    - 시험용 서버는 `WB_NO_SHORTCUT=1`로 띄운다(바탕 화면 바로가기를 시험용 폴더로 바꾸지 않게).
  - 권한 표(`API_WRITE`)에 없는 쓰기도 안에서 확인한다: 작업 기록 추가(`/api/history` add, history · workbench 쓰기), 작업 집기(`take`) · 감시 순서 고르기(`/api/agent/hold`) · 서버 끄기(`/api/shutdown`)는 쓰기 권한이 하나라도 있어야, 이미 정한 작업 링크 바꾸기(`/api/setup` figmaUrl)는 workbench 쓰기. 계정 저장은 연 때의 `updatedAt`(`base`)이 다르면 거절.
  - 팀 안전장치: `?team=` 없이 `jobId`를 담은 문서 저장(`/api/guides save`)은 그 작업의 팀 문서로, 이미 있는 회의록 id의 저장 · 지우기는 그 회의록이 있는 팀으로 서버가 맞춘다.

## 사용량 자동 기록 (CLAUDE.md에서 옮김, 2026-12-16)

- Workbench 요청(R0xx)과 작업(J0xx)은 「진행 중」을 벗어날 때마다(작업은 2026-11-26부터), Claude 앱 대화는 Figma AI Run에 영향을 준 차례만 10분마다(`node/server/chatusage.js`) 서버가 남긴다. 제목은 서버가 사용량 통계의 종류 이름으로 붙인다(카테고리 이름 · 연관 항목 찾기 · 고칠 화면 찾기 · 회의록 요약 · 논의 대상 · 프로토타입 · 주간 요약).

## 메뉴 이용 기록 (2026-12-21)

- 유저 플로우를 고치려고 **기록만** 남긴다(보는 화면 없음, 화면 동작 · 메뉴 순서는 바뀌지 않음). 데이터를 보고 무엇을 고칠지는 사람이 정한다.
- `appnav.js` 맨 위 묶음이 모아 `POST /api/uilog {items}`로 보내고(10초마다 · 떠날 때), `node/server/uilog.js`가 `.history/uilog/{YYYY-MM-DD}_{PC}.jsonl`에 한 줄씩 덧붙인다(깃 동기화로 모든 PC 것이 모임).
  - `t:view` 페이지 열기(`from` · `fromTab` · `via`: nav 위쪽 메뉴 · link 화면 안 링크 · back · reload · direct), `t:tab` 같은 페이지 안 탭 바꾸기(일정/작업 `?tab=` · UX 문서 `?doc=`), `t:click` 버튼 · 링크 · 탭 누르기(`label` 숫자는 #, `key` id 등, `area` nav · main · dialog · doc, 다른 페이지로 가면 `to`).
  - `sid`: 30분 넘게 아무것도 안 누르면 새 묶음(한 작업에 몇 페이지를 거쳤나 세는 단위). 머문 시간은 재지 않는다.
  - 사람 이름 · 계정 · 입력한 글은 남기지 않는다(PC · 팀만). 지우는 기간은 아직 없다.
- 분석해 달라고 하면 이 파일들을 node로 모아 화면별 많이 누른 버튼, 자주 이어지는 이동, 탭별 이용 · 탭 순서, 한 묶음의 페이지 이동 수를 보고한다.

## 작업 이력 공유 (깃)

- 작업 이력은 `.history/`(한 건 한 파일: `entries/{PC}_{요청 ID}.json`, `shots/`, 토큰 사용량 `usage/{PC}_{요청 ID}.json`, UX 가이드 `guides/{id}/`(수정본 `rev/`). 작업 기준 가이드 선택은 PC마다 따로라 공유하지 않는다)에 쌓이고, 서버가 `workbench/git_remote.txt`의 저장소(모든 PC가 같은 하나, 지금은 `PJ-CRC/CURECA_UX`, 2026-11-03 `sh94-hub/UX_AI_TEST`에서 옮김) **`history` 브랜치**로 받고 올린다(2026-11-16~ 서버 안 `node/server/sync.js`가 돈다 — 이력이 생기면 바로, 그 밖에는 5초마다 확인. 윈도우 · 맥 같은 코드. 처음 깃허브 연결(로그인 창)만 예전 `workbench/history_sync.ps1` · `.sh -Interactive`가 하고, 그동안 `.history_sync.lock`으로 서버 동기화가 쉰다).
- 다른 작업자의 이력은 「변경 이력」 페이지(작업 이력 (공유))에서 본다.
