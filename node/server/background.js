// 백그라운드 일(3단계) — 기존 guide_server.ps1의 켤 때 할 일 · 1초마다 확인과 같게
//  켤 때: 새 설치 표시(예전 작업 링크 비우기) · 이력 채우기(Hist-Backfill) · 작업 페이지 맞추기(Fix-EditablePages) · 윈도우 바로가기(Ensure-Shortcuts)
//  1초마다: 깃 동기화 반복 프로세스 띄우기(죽으면 30초 뒤 다시, Sync-Tick) · 감시 자동 시작(켠 지 5초, 그 뒤 2분마다, Auto-Watch) · 탭이 모두 닫히면 끄기(Idle-Check)
//  --readonly면 아무것도 하지 않는다
'use strict';
const fs = require('fs');
const path = require('path');
const { spawn, spawnSync } = require('child_process');
const core = require('./core');
const { C } = core;

module.exports = function start(h) {
  if (C.readonly) return;
  const log = (s) => console.log(`  [${core.now().replace('T', ' ').slice(0, 19)}] ${s}`);
  const errLog = (where, e) => console.error(`  [${core.now().replace('T', ' ').slice(0, 19)}] 오류(${where}): ${e && e.message ? e.message : e}`);

  // ── 새로 설치한 폴더(처음 켬 · projects 없음): PC에 남은 시작 안내의 예전 작업 링크 · 완료 표시를 비운다(이름 · 로그인 · 체크는 그대로) ──
  try {
    const flag = path.join(C.root, 'workbench', '.installed');
    if (!core.exists(flag)) {
      if (!core.exists(C.projRoot) && core.exists(C.setupFile)) {
        const s = core.readSetup();
        if (s.figmaUrl) { s.figmaUrl = ''; s.done = false; s.updatedAt = core.now(); core.writeJson(C.setupFile, s); log('새 설치: 예전 작업 링크를 비웠습니다. 시작 안내 3단계에서 작업할 Figma 링크를 넣으세요.'); }
      }
      core.writeText(flag, new Date().toISOString());
    }
  } catch (e) { errLog('새 설치 확인', e); }

  // ── 작업 내역 초기화(2026-11-24): 공유 신호(.history/config/reset.json)가 있으면 이 PC 요청 · 작업 목록을 한 번 비우고, 초기화 앞의 변경 이력을 지운다(1분마다도) ──
  try { h.resetLocal(); h.resetSweep(); } catch (e) { errLog('작업 내역 초기화', e); }
  // ── 이력 채우기(Hist-Backfill): 이 PC의 요청 중 이력이 없거나 상태 · 시각이 다른 것을 다시 남긴다 ──
  try {
    const r = core.readJson(C.reqFile);
    for (const i of core.arr(r && r.items).filter(Boolean)) {
      const e = core.readJson(path.join(C.histEntries, `${C.pcSlug}_${i.id}.json`));
      if (!e || e.status !== i.status || e.at !== i.updatedAt || (i.createdAt && !e.createdAt && i.status !== '완료')) h.histFromRequest(i);
    }
  } catch (e) { errLog('이력 채우기', e); }
  // ── 작업 페이지 맞추기(Fix-EditablePages): 프로젝트마다 작업 링크로 수정 가능 페이지를 다시 정한다 ──
  try { for (const d of fs.readdirSync(C.projRoot, { withFileTypes: true })) { if (!d.isDirectory()) continue; const p = h.readProj(d.name); if (p && p.link) h.setEditablePage(d.name, p.link); } } catch (e) {}

  // ── 윈도우 바로가기(Ensure-Shortcuts): 설치 폴더 · 바탕 화면에 아이콘 붙은 「Figma AI Run」(누르면 Figma AI Run.bat) ──
  //  시험용으로 띄운 서버(환경 변수 WB_NO_SHORTCUT=1)는 건드리지 않는다 — 바탕 화면 바로가기가 시험 폴더를 가리키게 바뀌던 일(2026-11-11)
  let noLnk = process.env.WB_NO_SHORTCUT === '1';
  if (C.demo) noLnk = true;   // DEMO-ONLY 체험판은 바로가기를 만들지 않는다(2026-12-02: 같은 PC의 실제 Workbench 바탕 화면 바로가기를 체험판으로 덮어쓰던 일)
  if (process.platform === 'win32' && !noLnk) {
    const bat = path.join(C.root, 'Figma AI Run.bat'), ico = path.join(C.root, 'tools', 'app_icon', 'FigmaAIRun.ico');
    if (core.exists(bat) && core.exists(ico)) {
      const ps = `$sh = New-Object -ComObject WScript.Shell; $places = @($env:WB_ROOT); try { $d = [Environment]::GetFolderPath('Desktop'); if ($d) { $places += $d } } catch {}
foreach ($dir in $places) { $lnk = Join-Path $dir 'Figma AI Run.lnk'; try { if (Test-Path $lnk) { $o = $sh.CreateShortcut($lnk); if ($o.TargetPath -eq $env:WB_BAT -and $o.IconLocation -like ($env:WB_ICO + '*')) { continue } }
  $s = $sh.CreateShortcut($lnk); $s.TargetPath = $env:WB_BAT; $s.WorkingDirectory = $env:WB_ROOT; $s.IconLocation = $env:WB_ICO + ',0'; $s.WindowStyle = 7; $s.Description = 'UX AI TEST Workbench 실행'; $s.Save(); Write-Output "바로가기를 만들었습니다: $lnk" } catch { Write-Output "바로가기를 만들지 못했습니다($lnk): $($_.Exception.Message)" } }`;
      try { const r = spawnSync('powershell', ['-NoProfile', '-NonInteractive', '-Command', ps], { encoding: 'utf8', timeout: 30000, windowsHide: true, env: Object.assign({}, process.env, { WB_ROOT: C.root, WB_BAT: bat, WB_ICO: ico }) });
        for (const l of String(r.stdout || '').split(/\r?\n/).filter(Boolean)) log(l); } catch (e) { errLog('바로가기', e); }
    }
  }

  // ── 깃 동기화(Sync-Tick): 2026-11-16부터 서버 안에서 돈다(sync.js — 예전 history_sync.ps1 · .sh 반복 프로세스 대신, 윈도우 · 맥 같은 코드).
  //  .history_sync_off(이 PC만 끔) · .history_sync_now(바로) · .history_sync.lock(대화형 연결 중 쉼)은 sync.js가 본다
  // ── 직접 고친 UX 문서 자동 수정본(2026-12-07, policy.js): 켠 지 30초 뒤, 그 뒤 1분마다 ──
  try { if (h.autoRevStart) h.autoRevStart(log); } catch (e) { errLog('자동 수정본', e); }

  let syncStarted = false;
  function syncTick() {
    if (syncStarted) return; syncStarted = true;
    try { require('./sync').start(log); } catch (e) { log('깃 동기화를 시작하지 못했습니다: ' + e.message); }
  }

  // ── 감시 자동 시작(Auto-Watch): 켠 지 5초 뒤, 그 뒤 2분마다. 사용자가 끈 것 · 중지 신호 · 대화형 감시(60초 안)는 건너뛴다 ──
  let watchAt = Date.now() + 5000, watchFirst = true;
  // 떠 있는 에이전트가 예전 코드 · 다른 CLI 경로면(업데이트 · 「경로 저장」 뒤) 처리 중이 아닐 때 끄고 다시 띄운다(2026-11-18 — 서버만 새로 뜨고 에이전트는 예전 것으로 남던 것)
  //  다시 띄울 표시는 파일(workbench/.agent_restart)에 둔다(2026-11-30 — 메모리에만 두어, 끄는 사이 서버가 다시 뜨면 표시가 사라져
  //  「사람이 멈춘 것」으로 보고 다시 켜지 않았다: BREX_01 11/30 09:47 업데이트 뒤 감시가 꺼진 채로 남음)
  const RESTART = path.join(C.root, 'workbench', '.agent_restart');
  const restartWanted = () => core.exists(RESTART);
  const agentVer = () => { try { return require('crypto').createHash('sha1').update(fs.readFileSync(path.join(C.root, 'node', 'agent.js'))).digest('hex').slice(0, 12); } catch (e) { return ''; } };
  function agentStale(a) {
    if (!a.alive || a.status === 'working' || a.stopping) return false;
    const v = agentVer(), cc = h.findClaudeCode() || '';
    return (a.ver !== v && !!v) || (!!cc && !!a.claude && path.resolve(a.claude).toLowerCase() !== path.resolve(cc).toLowerCase());
  }
  // 예비 서버가 띄운 예전 감시(agent.ps1 · agent.pl)가 Node 서버로 돌아온 뒤에도 남아, 새 감시와 상태 파일을 번갈아 쓰던 것(2026-12-22, BREX_GRAM_2):
  //  예전 감시는 상태에 ver가 없어 「예전 코드」로 보이고, 중지 신호는 새 감시가 먼저 가져가 2분마다 새 감시만 껐다 켜졌다 → 상태에 적힌 그 프로세스를 바로 끈다(처리 중이면 끝난 뒤)
  let oldAt = 0;
  function dropOldAgent() {
    if (Date.now() < oldAt) return; oldAt = Date.now() + 3000;
    if (!core.exists(path.join(C.root, 'node', 'agent.js'))) return;
    const o = core.readJson(path.join(C.root, 'workbench', '.agent.json')); if (!o || o.ver || !(o.pid > 0) || o.status === 'working' || o.status === 'stopped') return;
    if (!(Date.now() - Date.parse(o.at) < 90000)) return;   // 방금 쓴 것만(지난 번호를 다른 프로그램이 쓰고 있을 수 있다)
    try { process.kill(o.pid); } catch (e) { return; }
    log('예비 서버가 띄운 예전 감시(pid ' + o.pid + ')를 껐습니다.');
    setTimeout(() => { try { if (!h.agentInfo().alive) { core.writeText(RESTART, new Date().toISOString()); watchAt = Date.now(); } } catch (e) {} }, 20000);   // 새 감시가 없을 때만 띄운다(있으면 그사이 상태를 쓴다)
  }
  function autoWatch(first) {
    const s = core.readSetup(); if (s.autoWatch === false && !restartWanted()) return;
    const a = h.agentInfo(), way = h.claudeWay ? h.claudeWay() : String(s.claudeWay || '');
    // 앱으로 연결한 PC인데(안 고름 → 앱) 예전에 띄운 백그라운드 감시가 앱 안의 CLI 로그인에 막혀 있으면 끈다(2026-12-22). 사람이 cli를 고른 PC는 그대로
    if (a.alive && way === 'app' && !s.claudeWay && a.status === 'login' && !core.exists(path.join(C.root, 'workbench', '.agent_stop'))) {
      core.writeText(path.join(C.root, 'workbench', '.agent_stop'), 'app ' + new Date().toISOString()); log('Claude 앱으로 연결한 PC라 로그인에 막힌 백그라운드 감시를 끕니다(앱 Code 탭이 감시).'); return;
    }
    if (a.alive) {
      // 중지 파일 내용 「update …」 = 서버가 업데이트로 끔(에이전트가 「중지 (업데이트)」로 기록). 사람이 [중지]를 누르면 「person …」
      if (agentStale(a)) { core.writeText(RESTART, new Date().toISOString()); core.writeText(path.join(C.root, 'workbench', '.agent_stop'), 'update ' + new Date().toISOString()); log('백그라운드 감시가 예전 코드 · 다른 Claude Code 경로라 새로 띄웁니다.'); }
      // 다시 띄우는 중이면 2분을 기다리지 않고 5초마다 보다가, 예전 것이 꺼지면 바로 띄운다(2026-11-24 — 꺼지고 다음 확인까지 최대 4분 감시가 비었다)
      if (restartWanted()) watchAt = Date.now() + 5000;
      return;
    }
    if (restartWanted()) { try { fs.rmSync(RESTART, { force: true }); } catch (e) {} try { h.startAgent(); log('백그라운드 감시를 새 코드로 다시 시작했습니다.'); } catch (e) { log('백그라운드 감시 다시 시작 못 함: ' + e.message); } return; }
    if (way === 'app') return;   // 안 골랐어도 앱으로 보면 같게(2026-12-22) · 5단계에서 「Claude 앱」을 고른 PC는 백그라운드를 저절로 띄우지 않는다(앱 Code 탭이 감시, 2026-11-18)
    if (!first && (a.status === 'stopped' || a.stopping)) return;
    if (!first && core.exists(path.join(C.root, 'workbench', '.agent_stop'))) return;
    if (!h.findClaudeCode()) return;
    const hb = core.readJson(path.join(C.root, 'workbench', '.watcher.json')); const age = hb && hb.at ? (Date.now() - Date.parse(hb.at)) / 1000 : null;
    if (age != null && age < 60 && a.status !== 'stopped') return;   // 감시 자신이 남긴 소식이므로, 이미 멈춘 감시면 보지 않는다(처음 확인에서 막혀 그 뒤 「멈춤」으로 남던 것)
    try { h.startAgent(); log('요청 감시를 백그라운드로 시작했습니다(창 없음). 상태는 시작 안내 5단계(CLI)에서 봅니다.'); } catch (e) { log('백그라운드 감시 시작 못 함: ' + e.message); }
  }

  // ── 탭이 모두 닫히면 끄기(Idle-Check): 20초마다 알리던 탭이 150초 동안 소식이 없으면 닫힌 것. 마지막이 닫히고 3초 뒤, 감시가 동작 중이면 끄지 않는다 ──
  function idleCheck() {
    for (const k of Object.keys(C.pages || {})) if (Date.now() - C.pages[k] > 150000) delete C.pages[k];
    if (Object.keys(C.pages || {}).length || !C.anyPage) { C.emptySince = null; return; }
    if (!C.emptySince) C.emptySince = Date.now();
    if (Date.now() - C.emptySince < 3000) return;
    if (h.agentInfo().alive) return;
    if (C.exiting) return; C.exiting = true;   // 깃 동기화가 합치는 중이면 끝난 뒤 끈다(2026-12-08 점검)
    log('Workbench 탭을 모두 닫아 서버를 껐습니다.');
    // 「꺼짐」을 남기고 한 번 올린 뒤 끈다(2026-12-16, 감시 상태에서 꺼진 PC를 「확인 필요」와 나누려고) - 올리기는 20초까지만 기다린다
    const sy = require('./sync'), cap = (p, ms) => Promise.race([p, new Promise((r) => setTimeout(r, ms))]);
    try { require('./agents').reportClosed('Workbench 탭을 모두 닫아 꺼짐'); } catch (e) {}
    sy.waitIdle(30000).then(() => cap(sy.runSync(), 20000)).then(() => setTimeout(() => process.exit(0), 100));
  }

  // ── 멈춘 「진행 중」 되돌리기(2026-11-13 점검 F1): 처리하던 Claude가 끊기면 요청 · 작업이 「진행 중」으로 영영 남았다(감시는 대기 · 보류만 본다)
  //  10분 동안 움직임이 없으면 「대기」로 되돌려 다시 처리되게 한다. 움직임 = 그 항목의 updatedAt(상태 · 메모 갱신),
  //  또는 백그라운드 에이전트가 지금 그 항목을 처리 중(.agent.json 상태 working, 메시지에 그 ID). 오래 걸리는 단계 작업은 Claude가 몇 분마다 메모를 갱신한다(requests.md)
  const STALE_MS = 10 * 60 * 1000;
  function freeStale() {
    const ag = h.agentInfo(), busy = ag.alive && ag.status === 'working' ? ag.msg : '';
    const old = (x) => { const t = Date.parse(x.updatedAt || x.startedAt || ''); return !isNaN(t) && Date.now() - t > STALE_MS && !(busy && new RegExp('\\b' + String(x.id).replace(/[^\w]/g, '') + '\\b').test(busy)); };
    const note = '10분 동안 움직임이 없어 「대기」로 되돌림(다시 처리)';
    const r = core.readJson(C.reqFile);
    if (r && core.arr(r.items).some((x) => x && x.status === '진행 중' && old(x))) {
      const now = core.now(), done = [];
      for (const x of core.arr(r.items)) if (x && x.status === '진행 중' && old(x)) { if (x.startedAt) h.closeRun(x, now); x.status = '대기'; x.note = note; x.updatedAt = now; done.push(x); }
      r.version = (parseInt(r.version, 10) || 0) + 1; core.writeJson(C.reqFile, r);
      for (const x of done) { try { h.histFromRequest(x); } catch (e) {} }
      log('멈춘 요청을 대기로 되돌림: ' + done.map((x) => x.id).join(', '));
    }
    const jj = core.readJson(C.jobFile);
    // 예전 다시 그리는 옮기기(mode copy) 작업이 남아 있으면 「실패」로 — 플러그인이 더는 받지 않는다(2026-11-20 없앰)
    const legacy = (x) => x && x.kind === 'transfer' && !['check', 'paste'].includes(x.mode) && ['대기', '진행 중'].includes(x.status);
    if (jj && core.arr(jj.items).some(legacy)) {
      const now = core.now();
      for (const x of core.arr(jj.items)) if (legacy(x)) { x.status = '실패'; x.note = '다시 그리는 옮기기는 없앴습니다 — 비교 창에서 화면을 골라 「복사해 붙여넣기」로 옮기세요'; x.updatedAt = now; }
      jj.version = (parseInt(jj.version, 10) || 0) + 1; core.writeJson(C.jobFile, jj);
    }
    if (jj && h.xferToClaude) { const go = core.arr(jj.items).filter((x) => h.xferToClaude(x)).map((x) => x.id); if (go.length) { jj.version = (parseInt(jj.version, 10) || 0) + 1; core.writeJson(C.jobFile, jj); log('플러그인이 받지 않아 Claude로: ' + go.join(', ')); } }
    // 오래 기다린 붙여넣기(2026-12-04): 「대기」는 시간이 가도 그대로라 며칠 뒤 플러그인이 켜지면 갑자기 Ctrl+V가 들어갔다 - 30분 넘게 대기면 「실패」로
    // 플러그인이 하는 채우기 · 글 수정(fill · text, 2026-12-14)도 오래 기다리면 며칠 뒤 파일을 열 때 옛 내용이 들어간다 - 30분 넘게 대기면 「실패」로
    const pasteOld = (x) => x && ((x.kind === 'transfer' && x.mode === 'paste') || x.kind === 'fill' || x.kind === 'text') && x.status === '대기' && (Date.now() - (Date.parse(x.updatedAt || x.createdAt) || Date.now())) > 30 * 60000;
    if (jj && core.arr(jj.items).some(pasteOld)) {
      const now = core.now(), done = [];
      for (const x of core.arr(jj.items)) if (pasteOld(x)) { x.status = '실패'; x.note = x.claude ? '30분 넘게 Claude가 시작하지 못해 멈췄습니다(감시가 꺼져 있거나 사용 한도가 참). 플러그인을 켜고 옮기거나 나중에 다시 옮기세요' : x.kind === 'transfer' ? '30분 넘게 붙여넣기를 시작하지 못해 멈췄습니다(받는 파일을 연 플러그인이 없었음). 받는 파일을 Figma에서 열고 플러그인을 켠 뒤 비교 창에서 다시 보내세요' : '30분 넘게 시작하지 못해 멈췄습니다(그 파일을 연 플러그인이 없었음). Figma에서 파일을 열고 플러그인을 켠 뒤 다시 요청하세요'; x.updatedAt = now; done.push(x.id); }
      jj.version = (parseInt(jj.version, 10) || 0) + 1; core.writeJson(C.jobFile, jj);
      log('오래 기다린 붙여넣기를 실패로: ' + done.join(', '));
    }
    if (jj && core.arr(jj.items).some((x) => x && x.status === '진행 중' && old(x))) {
      const now = core.now(), done = [];
      for (const x of core.arr(jj.items)) if (x && x.status === '진행 중' && old(x)) {
        // 옮기기 「만들기」는 되돌려 다시 하면 프레임이 두 번 생긴다 → 실패로(사람이 받는 파일을 확인하고 다시 보내기, 2026-11-17)
        if (x.kind === 'transfer' && ['build', 'pasting', 'keying', 'place'].includes(x.phase)) { x.status = '실패'; x.note = '만들다 10분 동안 소식이 없어 멈춤 — 받는 파일 작업 페이지에 일부가 만들어졌을 수 있습니다. 확인한 뒤 다시 보내세요'; }
        // 채우기(fill)도 되돌려 다시 하면 행이 두 번 생긴다 → 실패로(2026-12-14 점검)
        else if (x.kind === 'fill') { x.status = '실패'; x.note = '채우다 10분 동안 소식이 없어 멈춤 - 일부 행이 채워졌을 수 있습니다. Figma에서 확인한 뒤 다시 요청하세요.'; }
        else { x.status = '대기'; x.takenBy = ''; x.note = note; }
        if (x.startedAt && h.closeRun) { h.closeRun(x, now); x.startedAt = ''; }   // 그때까지 쓴 사용량 구간을 남긴다(요청과 같게)
        x.updatedAt = now; done.push(x.id);
      }
      jj.version = (parseInt(jj.version, 10) || 0) + 1; core.writeJson(C.jobFile, jj);
      log('멈춘 작업을 대기로 되돌림: ' + done.join(', '));
    }
    // 옮기기 임시 폴더(workbench/transfer/{작업 ID}): 끝났거나 목록에서 사라진 작업 것은 지운다(실패 · 오래된 작업에 남던 것, 2026-11-17)
    try {
      const xd = path.join(C.root, 'workbench', 'transfer'), live = new Set(core.arr((core.readJson(C.jobFile) || {}).items).filter((x) => x && x.kind === 'transfer' && ['대기', '진행 중'].includes(x.status)).map((x) => x.id));
      if (core.exists(xd)) for (const d of fs.readdirSync(xd)) if (/^J\d{3,}$/.test(d) && !live.has(d)) fs.rmSync(path.join(xd, d), { recursive: true, force: true });
    } catch (e) {}
  }
  let staleAt = Date.now() + 30000;

  // ── 절전에서 깨어남(2026-11-13): 1초마다 도는 확인 사이가 30초 넘게 벌어지면 PC가 멈췄다가(절전 · 최대 절전) 깨어난 것.
  //  그대로 두면 탭 신호가 「150초 넘게 없음」이라 깨어나자마자 탭이 모두 닫힌 것으로 보고 서버가 꺼졌다 → 탭 시각을 지금으로 돌려 다시 신호를 보낼 시간을 준다.
  //  에이전트 상태 기록도 멈춰 있었으니 멈춘 「진행 중」 되돌리기는 2분 미룬다(처리 중인 것을 끊긴 것으로 보지 않게)
  let lastTick = Date.now();
  function wakeCheck() {
    const now = Date.now(), gap = now - lastTick; lastTick = now;
    if (gap < 30000) return;
    for (const k of Object.keys(C.pages || {})) C.pages[k] = now;
    C.emptySince = null; staleAt = Math.max(staleAt, now + 120000);
    log(`절전에서 깨어남(${Math.round(gap / 1000)}초 멈춤) — 탭 · 진행 중 확인을 잠시 미룹니다.`);
  }

  let chatAt = Date.now() + 120000, chatBusy = false;
  let handAt = Date.now() + 20000, agAt = Date.now() + 15000, azAt = Date.now() + 90000, azBusy = false, spAt = Date.now() + 120000, spBusy = false;
  setInterval(() => {
    try { wakeCheck(); } catch (e) {}
    if (Date.now() >= staleAt) { staleAt = Date.now() + 60000; try { freeStale(); } catch (e) { errLog('멈춘 진행 중 확인', e); } }
    try { syncTick(); } catch (e) { errLog('이력 동기화', e); }
    try { dropOldAgent(); } catch (e) { errLog('예전 감시 끄기', e); }
    if (Date.now() >= watchAt) { watchAt = Date.now() + 120000; const f = watchFirst; watchFirst = false; try { autoWatch(f); } catch (e) { errLog('감시 자동 시작', e); } }
    try { idleCheck(); } catch (e) { errLog('탭 확인', e); }
    if (Date.now() >= handAt) { handAt = Date.now() + 60000; try { h.resetLocal(); h.resetSweep(); } catch (e) { errLog('작업 내역 초기화', e); } try { if (h.handoffTick) h.handoffTick(); } catch (e) { errLog('이어 받기 확인', e); } }   // 다른 PC가 내 작업을 이어 받았는지(2026-11-18)
    // Azure 일정(2026-11-19, 시트로 보내기도 이때): 이 PC에 토큰이 있는 팀은 30분마다 새로 받아 팀 공유 사본을 갱신 — 토큰 없는 팀원도 화면을 열지 않아도 최신에 가깝게 본다
    if (Date.now() >= azAt && !azBusy) {
      azAt = Date.now() + 30 * 60000; azBusy = true;
      (async () => {
        try {
          const api = require('./api'), core = require('./core'), path = require('path');
          const pats = core.readJson(path.join(core.C.setupDir, 'azure_pat.json')) || {};
          for (const tid of Object.keys(pats)) {
            if (!String(pats[tid] || '')) continue;
            const T = core.teamCtx(tid); if ((core.readJson(T.sheetConf) || {}).provider !== 'azure') continue;
            try { await api.azureRefresh(T); } catch (e) { errLog('Azure 일정 받기(' + tid + ')', e); }
          }
        } catch (e) { errLog('Azure 일정 받기', e); }
        azBusy = false;
      })();
    }
    // 토큰 없는 PC도 시트로 보내기(2026-12-21): 10분마다 팀 공유 일정 사본이 시트에 아직 안 들어갔으면 보낸다(api.azureSharedPush)
    if (Date.now() >= spAt && !spBusy) {
      spAt = Date.now() + 10 * 60000; spBusy = true;
      (async () => {
        try { const api = require('./api'), core = require('./core');
          for (const tid of core.teamIds()) { try { await api.azureSharedPush(core.teamCtx(tid)); } catch (e) { errLog('시트로 보내기(' + tid + ')', e); } }
        } catch (e) { errLog('시트로 보내기', e); }
        spBusy = false;
      })();
    }
    // 채팅 작업 사용량(2026-11-26): 10분마다 Claude 앱 대화 중 Figma AI Run에 영향을 준 차례만 사용량으로 남긴다(chatusage.js)
    if (Date.now() >= chatAt && !chatBusy) { chatAt = Date.now() + 10 * 60000; chatBusy = true; require('./chatusage').sweep().catch((e) => errLog('채팅 사용량', e)).then(() => { chatBusy = false; }); }
    if (Date.now() >= agAt) { agAt = Date.now() + 60000; try { require('./agents').report(h.agentInfo, h.claudeWay); } catch (e) { errLog('감시 상태 남기기', e); }   // PC별 감시 상태 → .history/agents(2026-11-19)
      try { require('./agents').noticeTick(); } catch (e) { errLog('감시 알림', e); }   // 개발 PC: 업데이트 필요 · 감시 멈춤 알림(2026-12-03)
      try { require('./weekly').tick(); } catch (e) { errLog('주간 요약 알림', e); } }   // 금요일 16시 뒤: 팀마다 주간 요약 알림 한 번(2026-12-03)
  }, 1000);
};
