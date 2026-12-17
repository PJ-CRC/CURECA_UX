# 일정/작업: 회의록 · 화면설계서 작업대기 · 논의 대상 · 작업 기록 (`minutes` · `plan`)

> 이 문서는 `CLAUDE.md`에서 나눈 것이다. `CLAUDE.md`의 범위 · 공통 규칙(팀 · 중복 처리 금지 · 사용량 · UTF-8 전송 · 주의)을 함께 따른다. 다른 종류의 일이 이어지면 `CLAUDE.md` 「작업별 문서」 표의 그 문서를 읽는다.

작업 note는 `jobs.md` 「note 쓰는 법」대로 쓴다(첫 줄 결과 · 머리표 덩어리 · 보류면 질문 모양).

**보류 · 다시 꺼내기 · 다시 열기 · 작업 기록 떼기**(화면이 보내는 sub, 2026-12-14 문서로 적음): `ds-hold`(보류로 미루기) · `ds-unhold`(다시 꺼내기) · `ds-reopen`(종료를 다시 열기)은 plan `{reason, date, by}` - 그 DS 파일의 상태를 바꾸고 4절 기록에 `{date} · {by}: {보류|다시 꺼냄|다시 엶} - {reason}` 한 줄, `list.md` 상태 칸을 맞춘다(그 팀 `discussions.md`에 다른 절차가 있으면 그것대로). `answer` · `answer-apply`에 `plan.release`(작업 기록 이름)가 있으면 그 DS 머리말의 `work`를 비우고(멈춘 · 끝난 작업 기록을 떼기) 5절 맨 아래 결정대로 반영한다.

**회의록 요약 · 뽑기 · 주간 보고용 글의 보류 뒤 답**(2026-12-14): 사람이 골라 답하면 같은 일(`minutes` · `weekly`)이 새로 오고 `text` 끝에 `(J0xx 질문에 답 · 이름)` 줄과 답(`Q1: 값`)이 붙는다 - 앞 작업 note의 질문과 그 답대로 이어 한다.

**새 논의 대상(ds-new) 완료 note**는 첫 줄에 만든 DS ID를 먼저 쓴다(화면이 note의 첫 DS ID로 「보기」를 단다).

**보류 뒤 답**(2026-12-14): 논의 대상 작업을 「보류」(질문은 `ask.items`)로 두면 사람이 일정/작업 화면에서 골라 답한다. 그러면 같은 `sub` · 같은 `plan`에 `plan.reply`(답, `Q1: 값` 줄) · `plan.retry`(앞 작업 ID)를 붙인 작업이 새로 온다 - 앞 작업 note의 질문과 `plan.reply`를 함께 읽고(두 번째 답부터는 `plan.reply`에 앞 답들이 줄로 이어 붙어 있다) 그 답대로 이어서 한다(같은 질문을 다시 하지 않는다).

## 일정/작업 · 회의록

- 회의록은 md 파일 `.history/minutes/{id}.md`(id `m{YYYYMMDD}-{6자}`)로 저장되고 작업 이력과 함께 깃으로 모든 PC에 공유된다. 머리말 `id · date(YYYY-MM-DD HH:MM) · title · attendees(회사마다 「 / 」로 이음) · by · createdAt · updatedBy · updatedAt`, 그 아래 본문(내용, `## 소제목` · `[주제]` 줄).
- API: `GET /api/minutes`(최신순) · `POST /api/minutes {action:'save', id?, date, title, attendees, body}` · `{action:'delete', id}`. 읽기 = `plan` 읽기, 쓰기 = `plan` 쓰기.
- 화면(회의록 탭): 왼쪽 월별 목록(최신이 위, 두 번째 줄은 본문의 [주제] 또는 참석 요약), 오른쪽 보기 · 작성 · 수정. 시트 「0.회의록」에서 md로 옮기는 [시트 회의록 가져오기]는 쓰지 않아 주석 처리했다(2026-11-27, `pages/Work.html`). 주간 진행 현황의 회의 내역은 md + 아직 옮기지 않은 시트 회의.
- **복사본 만들기(2026-12-16)**: 회의록 보기 위 [복사본 만들기](쓰기 권한)는 그 회의록의 제목(뒤에 「 (복사본)」) · 참석자 · 정리본을 채운 새 회의록 작성 화면을 연다. 일시는 지금, 각자 작성분 · 요약 기록 · 연결 항목은 옮기지 않는다. 화면에서만 채우고 [저장]해야 `save`(id 없이)로 새 파일이 생긴다 - 서버 API는 따로 없다.
- **BREX HUB 추가(2026-12-08)**: 회의록 보기 위 [BREX HUB 추가]는 팀이 연결한 BREX Hub(`brex.kr/hub`, 회사 계정 전용 Apps Script, 우리가 고치지 못함) 프로젝트에 회의록을 넣는다.
  - 연결: 팀마다 허브 프로젝트 하나 - `{팀}/config/hub.json {base, project(PRJ-… · SPC-…), by, at}`. `POST /api/minutes {action:'hub', url}`(허브에서 그 프로젝트를 연 주소, 빈 값 = 끊기, `plan` 쓰기), `GET /api/minutes`의 `hub`. 연결 전에 누르면 주소 입력 창(쓰기 권한), 회의록 아래 줄에 [바꾸기].
  - 보내기: 누르는 순간 본문을 복사하고 허브 창을 `{base}?p={project}&pt=meetings&t=projects&wbImport=1`로 연다. 허브 `meeting.html` 끝의 받기 스크립트가 `brexhub-ready`를 보내면 `{type:'wb-meeting', meeting:{title, date(YYYY-MM-DD), time(일시의 시각 HH:MM, 2026-12-09 — 허브는 「14:00」 · 「14:00-15:30」을 받고 없으면 시간 없이 저장. 회의록에 끝 시각 칸이 없어 시작 시각만), type(회의록 유형 내부 · 고객), tags(회의록 태그, 쉼표 구분), body, wbId}}`를 넘긴다 → 허브 확인 창 → `createWebMeeting` → 편집 화면. 결과 `brexhub-received · done · cancel · error`. 저장은 누른 사람 브라우저의 brex.kr 계정 권한이다(웹 앱 공개 · 비밀값 없음). 45초 안에 응답이 없으면(허브에 받기 스크립트가 없음 · 로그인 필요) 복사해 둔 본문을 붙여 넣으라고 알린다.
  - 본문 = 맨 위 `## 참석자`(회사마다 `- ` 한 줄, 본문에 이미 있으면 안 붙임) + 정리본(없으면 각자 작성분을 `## {이름} 작성`으로).
  - 허브 쪽 받기 스크립트는 허브 담당자가 `meeting.html` 끝에 넣고 기존 배포를 「새 버전」으로 다시 배포해야 한다(2026-12-08 요청, 넣었는지는 사용자에게 확인).
- **태그(2026-12-17)**: 회의록 머리말 `tags: Admin, 검사실`(쉼표 구분, 앞의 `#`은 뗌, 12개까지). `save`에 `tags`를 보내면 바꾸고, 안 보내면 원래 값을 둔다. 작성 화면에 [태그] 칸과 이 팀이 자주 쓴 태그 단추(눌러 넣고 빼기), 보기 화면 제목 아래 태그. [BREX HUB 추가] 때 `tags`로 함께 보낸다.
- **유형(2026-12-17)**: 머리말 `mtype: 내부|고객`(허브 회의록 유형). `save`의 `mtype`, 안 보내면 원래 값(처음이면 내부). 작성 화면 일시 옆 [유형], 보기 화면 태그 앞, 허브로 `type`.
- **BREX HUB 주고받기 v2(2026-12-17)**: 허브 규격 「AI RUN ↔ BREX Hub 회의록 연동 규격 v2」(허브는 BREX가 구현, 허브 파일은 주고받지 않음). 보내기 · 가져오기 모두 허브 창 `…&wbImport=1` 하나(Work.html `hubOpen` · `hubOp`).
  - 허브 준비 `brexhub-ready {version:2, features:['create','update','get']}`. version이 없으면 예전 허브 - 가져오기는 막고, 허브 ID가 있는 회의록 보내기도 막는다(허브에 같은 회의록이 하나 더 생기므로).
  - [BREX HUB 추가]: `wb-meeting {meeting:{title, date, time, type, tags, body}}`. 회의록에 허브 ID(`hubId`, MTG-…)가 있으면 `id` · `updatedAt`(`hubAt`)을 넣어 그 허브 회의록을 고친다(본문은 통째로 바뀜). 응답 `brexhub-done {mode, id, updatedAt}` → `{action:'hubid', id, hubId, hubAt}`로 남김.
  - [BREX HUB 가져오기]: `wb-get`(허브에서 회의록을 고름, `{id}`면 그 회의록) → `brexhub-meeting {meeting:{id, title, date, time, type, tags[], body, updatedAt}}` → `save`에 `hubId` · `hubAt`. 참석자는 본문 「## 참석자」 목록에서. 여러 건(허브에 요청 중, `features`에 `'get-many'`): `meetings:[…]`도 받고, 크면 `part` · `parts`로 나눠 온 것을 마지막까지 모아 저장한 뒤 「새로 · 내용 고침 · 그대로」 건수를 알린다(요청서 `workbench/tmp/brexhub/hub-request-multi-get.md`, 이 PC에만).
  - 저장(`save`, id 없이 `hubId`): 같은 `hubId` 회의록이 있으면(없으면 허브 ID가 없거나 `HUBMD-`인 같은 날짜 · 같은 제목) 그 회의록을 고친다 - 바뀐 것이 없으면 `{unchanged:true}`(hubAt만 바뀌면 hubAt만 고침), 고쳤으면 `{updated:true}`. 등록자 · 등록 시각 · 요약 기록 · 각자 작성분은 그대로.
  - 그 밖의 응답: `brexhub-received`(받음) · `-conflict`(허브에서 그사이 고침 → [최신 내용 가져오기]로 `wb-get {id}`) · `-busy` · `-cancel` · `-error {code:'cowrite'|…, message}`. 창을 연 프로젝트 회의록만 다룬다.
  - 보안 메모(허브): 씨젠은 NDA 고객 - 가져온 회의록의 [요약 정리] · [정책 · 논의 뽑기]는 이 PC의 Claude로 보낸다(정할 일).
- Claude가 회의록을 쓰거나 고칠 때도 이 API를 쓴다.
- **각자 작성**: 참석자마다 자기 내용을 `.history/minutes/{id}.notes/{작성자 ID}.md`(머리말 author · authorId · updatedAt + 본문)에 쓴다. `POST /api/minutes {action:'note', id, body}`(로그인 계정 ID, 없으면 PC 이름. 빈 글이면 지움). `GET /api/minutes`의 item마다 `notes:[{author, authorId, updatedAt, body}]`, 맨 위 `me`.
- **요약 정리(작업 대기열 kind `minutes`)**: 화면의 [요약 정리]가 `{kind:'minutes', minute:{회의록 ID}, name, text, by}` 작업을 쌓는다(`JOBS`에 나온다). 처리:
  1. 「진행 중」으로. `GET /api/minutes`에서 그 회의록(`id === minute`)의 `notes`와 지금 정리본(`body`)을 읽는다.
  2. 모든 작성분을 합쳐 **정리본 하나**로 쓴다: 같은 내용은 하나로, 서로 다르면 둘 다 남기고 누가 말했는지 `(이름)`을 붙인다. 회의 흐름대로 `[주제]` 줄로 묶고 그 아래 `- ` 항목, 결정 · 할 일은 `ㄴ 결정:` · `ㄴ 할 일(담당, 기한):`처럼 드러나게, 맨 끝에 필요하면 `## 기타`. 작성분에 없는 내용은 만들지 않는다. 지금 정리본이 있으면 거기 있던 내용도 빠뜨리지 않는다.
  3. `POST /api/minutes {action:'save', id, date, title, attendees(줄마다), body:{정리본}, summary:'{작성자 이름들}', by:'Claude'}`(UTF-8 파일로) → 머리말 `summary`에 「시각 · 이름들」이 남는다.
  4. `POST /api/jobs {action:'update', id, status:'완료', note:'작성 N건 → 정리본'}`.
- **정책 · 논의 뽑기(kind `minutes` + `mode:'extract'`)**: 회의록 화면 「이 회의에서 나온 논의 대상」의 [정책 · 논의 뽑기]가 `{kind:'minutes', mode:'extract', minute:{회의록 ID}, name, text, by}` 작업을 쌓는다. 각자 작성분이 없어도(직접 쓴 · 시트에서 가져온 회의록) 된다. **정리본은 고치지 않는다**(요약하지 않는다).
  1. 「진행 중」으로. `GET /api/minutes`에서 그 회의록의 정리본(`body`)과 작성분(`notes`, 있으면)을 읽는다.
  2. 아래 「회의록 · Workbench에서 생기는 항목」대로 **정해진 것 · 논의가 남은 것**을 찾아 논의 대상(DS)으로 올린다. 본문에 `[DS-0003 제목]`처럼 항목 ID가 적힌 주제는 그 항목의 논의 기록 · 결정으로 적는다(새로 만들지 않는다). 그 항목이 「후속 확인 필요」(`종료` + 후속 확인 줄)면 아래 `sub:'follow'`와 같이 처리한다 - 그대로 맞으면 그 줄을 바로 고치고, 바뀌었으면 고치지 말고 note에 「확인 필요: {DS} 후속 확인 답이 바뀜 - 논의 대상 탭 [후속 확인 답하기] · 바뀜으로 보내 주세요」. 회의에서 정해지지 않은 이야기 · 단순 공유는 올리지 않는다. 올릴지 애매하면 올리지 말고 note에 「확인 필요」로 적는다.
  3. **회의록 ID를 반드시 적는다**(화면이 이 ID로 회의록과 항목을 잇는다): DS의 `## 4. 논의 기록`(또는 `## 5. 결정`) 줄에 `{날짜} 회의록 {회의록 ID}`. 요약 정리 때 올리는 항목도 같다.
  4. `POST /api/jobs {action:'update', id, status:'완료', note:'새로 올림: DS-0003 · 기록 더함: DS-0001 · 확인 필요: …'}`(올린 것이 없으면 「올릴 항목 없음」과 이유). 사용량 제목은 「회의록 요약: {제목} 정책 · 논의 뽑기」.
- **작성 화면 「열린 논의 대상을 안건으로 넣기」**: 사람이 논의 중 · 보류 · 후속 확인 필요인 DS를 누르면 내용에 `[{ID} {제목}]` 주제 줄이 들어간다. 그 아래 적힌 내용이 그 항목의 회의 결과다.

## 일정/작업 · 화면설계서 작업대기 · 논의 대상 · 작업 기록 (새 흐름, 2026-11-12)

**기준 규칙은 규칙 저장소에 있다**(CURECA = `.history/guides/`, 다른 팀 `.history/teams/{team}/guides/`): 논의 대상 `reference-rules/discussions.md`, 반영 대기 목록 `reference-rules/pending-changes.md`, 작업 기록 `reference-rules/work-log.md`, 정책서 쓰는 법 `reference-rules/policy-writing.md`(CURECA는 2026-11-25 기준 「아직 채우지 않음」 — 그때는 `templates/policy.md` 틀과 기존 정책 파일 모양을 따른다), 헌법 `constitution.md`(4 · 5조). **이 문서는 프로그램과 이어지는 부분만 적는다. 절차는 위 문서를 Read하고 그대로 따른다.** 임시 정책(PV) · 승인 · 내부 논의(PD) · 고객 논의(CA)는 없어졌다(헌법 v1.9 · v1.7, 옛 파일은 `old-provisional/` · `old-pending/` · `old-customer-agenda/`로 무엇이 정해지지 않았는지 확인하는 용도로만 읽는다).

- **고치는 곳**: 규칙 저장소 파일(`discussions/` · `screens/` · `policy/` · `work-logs/` 등)을 **직접 고친다**(UTF-8). UX 문서 수정본 API(`/api/guides save`)는 쓰지 않는다(이 문서의 plan 작업 · 화면설계 흐름 기준. 사람이 UX 문서 화면에서 보낸 수정 요청 guide-edit은 `ux-docs.md`대로 save). `.history`는 서버가 자동으로 공유한다. 직접 고친 것도 서버가 자동 수정본으로 남기며 메모는 그 문서 「변경 이력」 표의 새 줄에서 가져오니, 정책서를 고치면 그 줄(내용 · 근거 DS)을 꼭 더한다(`ux-docs.md` 「직접 고쳐도 수정본이 남는다」).
- **화면설계서 작업대기 탭**: 규칙 저장소 `pending/open.md`(2026-11-24 CURECA부터 — 모든 화면이 한 표 `| ID | 메뉴 | 화면 (CID) | 타입 | 변경 전 | 변경 후 | 근거 | 상태 |`, 끝난 항목은 `pending/closed.md`로 옮겨 읽지 않음)를 화면(CID)마다 묶어 보인다. 화면 MD(머리말 figma · 작성자)는 화면 정의서에서 파일 이름 = CID로 찾고, asis · tobe 둘 다 있으면 tobe. `pending/open.md`가 없는 팀은 예전처럼 화면 정의서 파일마다 `## 반영 대기 목록` 절(칸 `ID · 타입 · 변경 전 · 변경 후 · 근거 · 상태`, 예전 `# · 구분 · 지금 · 바꿀 것`)을 읽는다. 서버 `readPendingTable` · `readOpenBacklog`(api.js), UX 문서 화면 정의서 보기도 같다. 「대기」로 시작하는 항목을 세고, 「작업 중 (작업 기록)」은 따로 보인다. 메뉴 = 메뉴 폴더(2026-11-20 원본부터 `screens/asis/{메뉴}/` · `screens/tobe/{메뉴}/`, 메뉴 파일 `_menu.md` 없음 — 예전 구조 `screens/{메뉴}/` · `_menu.md` owner도 읽음).
  - **읽는 화면 정의서(2026-11-19)**: 이 PC가 그 팀에서 「내 작업 기준」으로 적용한 화면 정의서(서버 `specDoc` — `GET /api/guides`의 `specDoc`, `GET /api/backlog`의 `doc`). 적용한 것이 없으면 CURECA는 원래의 `screens`, 다른 팀은 비우고 「이 팀에서 적용한 화면 정의서가 없습니다」를 보인다(예전에는 팀과 상관없이 늘 `screens`를 읽어, CURECA에서 복사해 온 사본이 있는 STAgora에 CURECA 항목이 보였다). 문서 폴더 바로 아래와 한 단계 아래 폴더의 md를 읽고, `asis/` · `tobe/` 아래는 한 단계 더(메뉴 폴더) 읽는다. 작업대기에서 만든 요청의 `fixRows.doc`도 그 문서 ID.
  - **Workbench에도 보인다**(2026-11-16): `GET /api/backlog?team=`(서버가 위 반영 대기 목록의 대기 · 작업 중 항목만 화면마다 모음, 화면 MD 머리말 `figma:` 링크의 파일 키 · 노드 ID 포함)으로 요청 칸 위에 「이 화면(CID)에 반영할 항목 대기 n」을 보인다(페이지 전체면 그 페이지 화면 모두). 프레임 ↔ 화면: 지금 Workbench 파일의 화면 정의서만(`figma:` 링크의 파일 키가 같거나 링크가 없는 것) — `figma:` 링크 노드가 그 프레임이거나, 프레임 이름 첫 낱말이 CID(아니면 「CID-」로 시작하는 가장 긴 CID). 「작업대기에서 보기」 = `Work.html?tab=backlog&s={CID}`. 그래서 반영 대기 항목을 더할 때 **표 칸 안에 「|」를 쓰지 않는다**(쓰면 서버는 남는 칸을 「변경 전」에 붙여 읽는다).
  - **[고른 항목으로 화면설계 작업 요청]**: 대기 항목을 골라 Workbench 요청을 만든다(`work` 빈 값 = 새 작업, 케이스는 붙이지 않음 — 작업규칙이 1단계에서 정함(2026-11-25), 위치 = 화면 머리말 `figma:` 링크, `fixRows:[{doc:'screens', file, n, cid}]` — `file`은 `pending/open.md`(예전 구조면 화면 MD), `n`은 항목 ID). 처리는 `requests.md` 「작업 흐름은 그 팀 작업규칙이 정한다」대로 새 작업(1단계)부터: **1단계 요청자 확인에서 `fixRows` 항목을 「이번에 반영」으로 골라 상태를 `작업 중 ({작업 기록 이름})`으로**, 5단계 완료(화면 컨펌) 때 `반영 완료 ({날짜})`로 바꾼다(`pending-changes.md` 4절). 「테스트로」면 상태를 바꾸지 않는다.
- **논의 대상 탭**(`discussions/DS-*.md` + `list.md`): 상태 넷(논의 중 · 결정 · 보류 · 종료), 묶음 여섯(결정 · 반영할 것 / 논의 중 · 고객 / 논의 중 · 내부 / 결정 · 작업 중 / 보류 / 후속 확인 필요). 버튼은 작업 대기열 kind **`plan`**으로 쌓인다(`{sub, target, plan}`). 항목을 만들거나 상태를 바꿀 때마다 `discussions/list.md`를 다시 만든다(손으로 고치지 않는 보기) - `node node/ds-list.js --dir {팀 guides}/discussions`(먼저 `--check`로 바뀌는 줄 수만 봄). 이미 있던 줄의 칸(줄여 쓴 걸린 화면 등)은 그대로 두고 상태 · 묶음만 다시 가른다(2026-11-30).
  - `sub:'ds-new'`(plan `{title, question, decider, from, policies, cids, basis, by, date}`): `discussions.md` 2절대로 — **먼저 같은 정책 · 규칙을 다루는 열린 항목을 찾아** 같은 질문이면 그 항목에 잇는다(안이 다르면 3절 제안 표에 더함). 아니면 번호 = 가장 큰 DS 번호 + 1, 3절 템플릿으로 `discussions/DS-{0000}.md`를 만든다(`status: 논의 중`, 2절 논의 전 상태에 `basis`). → 「완료」, note에 DS ID(이어 적었으면 그 ID와 「이어 적음」).
  - `sub:'answer'`(target DS ID, plan `{answer, date, basis, by, kind:'ds', apply}`): **파일을 고치지 않는다.** `discussions.md`의 결정 반영 순서대로 정리안을 만들어 job note에 마크다운으로 쓰고 상태를 **「확인 대기」**로: `**결정 문장**`(5절에 더할 줄) · `**영향 범위**`(정책서 + 화면 / 화면 / 없음, 4절 — 사람이 고르지 않고 Claude가 정책서 · 화면과 대조해 정함) · `**바뀌는 것**`(상태, 정책서 규칙 n 고침 · 추가, 반영 대기 항목을 만들 화면 · 함께 고칠 화면, `work`가 있으면 「그 작업 5단계(완료) 때 반영」) · `**후속 확인 필요**`(있으면) · `**확인 필요**`. `apply:true`(「반영 정리안」, 상태 `결정` · `work` 없음)는 답 없이 5절 맨 아래 결정으로 같은 정리안을 만든다. 답이 모호하면 「보류」와 질문.
  - 사람이 [확인 · 반영]을 누르면 `sub:'answer-apply'`(plan `{from, proposal, answer, date, basis, apply, by}`) → 정리안대로 DS 파일(4절 논의 기록 · 5절 결정 줄 · 상태 · 6절 반영), 정책서(쓰는 법은 위 「기준 규칙」의 정책서 쓰는 법), 영향 화면 반영 대기 항목(`pending-changes.md` 3절 칸, 타입 `논의 결정`, 근거 맨 앞 DS ID)을 고치고 `list.md`를 다시 만든 뒤 「완료」, note에 바꾼 파일 · 항목 수. **`work`가 있는 결정(화면 작업이 있는 결정)은 정책서 · 다른 화면을 지금 고치지 않는다** — 상태 `결정` 그대로, 그 작업 5단계(완료) 때 반영(헌법 4조). [다시 답하기]는 새 `answer`.
  - `sub:'follow'`(2026-12-04, 6번 묶음 「후속 확인 필요」 항목의 [후속 확인 답하기], target DS ID, plan `{result:'same'|'changed', answer, date, basis, by, kind:'ds'}`): `discussions.md` 7절대로.
    - `same`(그대로 맞음): 정리안 없이 바로 고친다. 5절의 `- 후속 확인 필요: {내용}` 줄을 `- 후속 확인 끝 ({date} · {by}): 그대로 - {내용}`으로 바꾸고(근거 · 덧붙인 답이 있으면 줄 끝에 ` · 근거 {basis} · {answer}`), 4절 논의 기록에 같은 날짜로 한 줄 더한다. 상태는 `종료` 그대로. `list.md`를 다시 만들고 「완료」, note에 고친 줄.
    - `changed`(바뀜): `answer`와 같이 **파일을 고치지 않고** 정리안을 job note에 써서 「확인 대기」로. 정리안 `**바뀌는 것**` 첫 줄은 「후속 확인 줄 → `- 후속 확인 끝 ({date} · {by}): 바뀜`, 상태 `종료` → `결정`」. 사람이 [확인 · 반영]을 누르면 `answer-apply`(plan에 `follow:'changed'`)로 그 줄을 고치고 5절에 결정 줄을 더해 상태를 `결정`으로 되돌린 뒤 결정 반영(정책서 · 영향 화면 반영 대기 항목, `pending-changes.md` 타입 `논의 결정`). 이미 전달한 화면은 다음 Ver에서 반영한다. [다시 답하기]는 새 `follow`.
    - 고객이 확인할 항목인데 근거가 없거나, 답이 「그대로」인지 「바뀜」인지 모호하면 고치지 말고 「보류」와 질문.
- **작업 기록 탭**(`work-logs/*.md`, `GET /api/worklogs`): 머리말 · 「단계」 표 · `이어서 작업할 곳:` 줄을 보여 준다(예전 기록의 `다음:` 줄도 읽음). 작업 기록은 화면설계 요청(케이스)을 처리하는 Claude가 쓴다(`requests.md`).
  - **[멈추기] · [다시 시작]**(2026-11-20, 일정/작업 쓰기 권한, `POST /api/worklogs {action: stop|resume|end, name, reason}`): 사람이 화면에서 작업을 그만두거나 되살린다(규칙 저장소 `reference-rules/work-log.md` 「작업을 그만두면」 · `pending-changes.md` 「멈추면 작업 중 항목을 모두 대기로」대로).
    - 멈추기: 머리말 `status: 멈춤`, `이어서 작업할 곳:` 줄 앞에 `멈춤 ({날짜} · {누구}): {이유}. …` 줄을 넣고 원래 줄은 `(멈추기 전) 이어서 작업할 곳: …`으로 남긴다. 그 팀 규칙 저장소의 반영 대기 `작업 중 ({작업 기록 이름})` → `대기`(`work-logs` · `old-…` · `archive` · `rev`는 빼고 두 단계 아래 폴더까지). **이 PC**의 열린 요청(대기 · 진행 중 · 보류, `work` = 그 이름)은 사람이 멈춘 요청(`stopped`)으로 바꾼다 — 다른 PC 요청은 그 PC의 Claude가 작업 기록의 `멈춤`을 보고 멈춘다(`requests.md`).
    - 다시 시작: `status: 진행 중`, `멈춤 (…)` 줄을 `멈췄음 (…): … → 다시 시작 ({날짜} · {누구})`로, `(멈추기 전) ` 표시를 떼어 이어 갈 곳을 되살린다. `대기`로 되돌린 반영 대기 항목은 그대로 둔다(이어 할 때 1단계 겹침 확인에서 다시 고른다). 멈췄던 요청은 사람이 「다시 진행」을 눌러야 풀린다.
    - **끝내기**(2026-11-30, `action: end`, 멈춘 기록만): 다시 하지 않고 닫는다. `status: 끝남`, `멈춤 (…)` 줄 끝의 「다시 하려면 …」을 떼고 그 아래에 `끝냄 (멈춘 채, {날짜} · {누구}): 다시 하지 않고 닫음. 5단계(완료)는 하지 않았음`을 넣는다(`멈춤 (…)` 줄이 없는 기록은 `이어서 작업할 곳:` 줄 앞에 넣고 그 줄을 `(끝내기 전) 이어서 작업할 곳: …`으로 남긴다). 반영 대기 · 요청은 멈출 때 이미 되돌렸으니 그대로. 화면은 이 줄(`endStopped`)로 5단계까지 마친 기록과 구분한다(목록 「끝남 · 멈춘 채」, 단계 막대는 멈춘 단계 앞까지만). Claude는 이런 기록을 끝난 작업으로 보되 반영된 것으로 보지 않는다.
    - Claude가 채팅으로 작업을 멈출 때도 같은 모양으로 쓴다.
- **회의록 · Workbench에서 생기는 항목**:
  - 회의록 요약 정리 · 정책 · 논의 뽑기 때 정리본에서 **정해진 것 · 논의가 남은 것**을 찾아 논의 대상으로 올린다(`discussions.md` 2절 「생기는 곳 · 회의」): 정할 사람이 고객이면 `decider: 고객`, 우리끼리면 `내부`. 회의에서 이미 정해졌으면 `결정`(5절에 결정 줄 · 회의록 ID), 화면 영향 없이 알아 둘 것이면 4절 「가」(바로 `종료`). 이미 있는 DS면 새로 만들지 않고 그 파일의 논의 기록 · 결정에 적는다. job note에 만든 · 고친 ID를 적는다.
  - Workbench 수정 요청을 처리하다 정책을 정해야 하면 `flow/` 단계 문서대로(질문 대기 · 논의 대상) 하고, 정할 수 없어 「보류」하는 요청은 DS로 올려 요청 note에 ID를 적는다(헌법 2조: 저장소에 기록해야 효력).

## 일정/작업 · 주간 변경 요약 (`weekly`, 2026-12-03)

- **화면**: 일정/작업 › 주간 진행 현황의 「이번 주 변경 요약」 칸. 서버가 그 주(월 ~ 일)에 바뀐 것을 모아 보인다(`GET /api/weekly?team=&week=`, `node/server/weekly.js`, Claude 안 씀): 끝난 요청(변경 이력), 「끝남」이 된 작업 기록, 화면 변경 이력(`screen-history.md`), 언어셋 이력(`language-set/db/history.md`), 바뀐 정책서 파일(깃 기록), 남은 「보류」 수. 금요일 16시 뒤 처음 켜진 서버가 팀마다 알림을 한 번 남긴다.
- **작업 `weekly`**(사람이 [보고용 글 만들기]): 작업에 `week`(그 주 월요일 `YYYY-MM-DD`)가 온다.
  1. 「진행 중」으로 바꾸고 `GET /api/weekly?team={team}&week={week}`를 한 번 받는다. 그 값만 근거로 쓴다(빠진 것은 지어내지 않는다). 화면 변경 · 작업 기록이 더 필요하면 그 줄이 가리키는 작업 기록의 머리말 · 단계 표만 읽는다.
  2. 보고용 글을 그 팀 UX 문서 폴더의 `weekly/{week}.md`(CURECA `.history/guides/weekly/`, 다른 팀 `.history/teams/{team}/guides/weekly/`)에 쓴다(있으면 새로 덮어씀). 모양: `# 주간 변경 요약 ({from} ~ {to})` → `## 한눈에`(숫자 한 줄 + 가장 큰 변경 3개) → `## 화면 변경`(메뉴별 묶음, 화면 ID · 무엇) → `## 끝난 작업` → `## 언어셋 · 정책` → `## 남은 일`(보류 수 · 기다리는 것). 짧은 문장, 글머리표, 한 줄에 한 가지. 사람 이름은 데이터에 있는 그대로.
  3. 「완료」 + note에 파일 경로와 한 줄 요약. 사용량은 서버가 「주간 요약」으로 남긴다.
