'use strict';
// 켜 둔 채 업데이트(2026-11-30): 새 버전이 배포됐는지 확인하고, 사람이 위쪽 메뉴의 [지금 업데이트]를 누르면
//  실행할 때와 같은 스크립트(workbench/update.ps1 · update.sh)로 프로그램 파일을 바꾼 뒤 서버를 같은 설정으로 다시 띄운다.
//  - 저절로 업데이트하지 않는다(사람이 누를 때만). 확인은 화면이 물을 때 3분에 한 번까지(git ls-remote, 받는 것 없음)
//  - Claude가 요청 · 작업을 처리하는 중(감시 working · 「진행 중」 요청 · 작업)이면 하지 않는다
//  - 깃 작업 폴더(개발용, .git 있음)는 하지 않는다(update 스크립트도 건너뛴다)
//  - 감시(에이전트)는 서버가 예전 코드를 알아보고 새 코드로 다시 켠다(background.js 「.agent_restart」)
//  - 열린 화면은 저절로 새로고침하지 않는다(appnav.js가 「새로고침」 알림을 띄움)
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');
const core = require('./core');
const { C } = core;

const STAT = () => path.join(C.root, 'workbench', '.update.json');
const U = () => path.join(C.root, '.update');
// 실제 확인(git ls-remote, 받는 것 없음)은 3분에 한 번까지(2026-12-01: 10분이면 막 최신으로 맞춘 PC는 배포 뒤 화면 간격과 겹쳐 버튼이 최대 20분 늦게 떴다)
const EVERY = 3 * 60 * 1000;
let cache = null, checking = null, applying = false;

const isDev = () => core.exists(path.join(C.root, '.git'));
const ver = () => String(core.readText(path.join(C.root, 'VERSION')) || '').trim();
const remote = () => String(core.readText(path.join(C.root, 'workbench', 'git_remote.txt')) || '').trim();

async function check(force) {
  if (isDev()) return { dev: true, current: ver() };
  if (!force && cache && Date.now() - cache.t < EVERY) return cache.v;
  if (checking) return checking;
  checking = (async () => {
    const git = require('./sync').git, url = remote(), st = core.readJson(STAT()) || {};
    const v = { dev: false, current: ver(), available: false, latest: '', sha: '', message: '', checkedAt: core.now() };
    if (!url) { v.message = '업데이트 저장소 주소가 없습니다.'; return v; }
    const r = await git(['ls-remote', url, 'refs/heads/release'], { cwd: C.root, timeout: 30000 });
    const sha = r.code === 0 ? (r.out.split(/\s+/)[0] || '') : '';
    if (!sha) { v.message = '업데이트를 확인하지 못했습니다.'; return v; }
    v.sha = sha;
    if (sha === st.appliedSha) return v;
    v.available = true;
    // 새 버전 번호: 받은 저장소(.update)에 그 커밋만 가볍게 받아 VERSION을 읽는다(실행할 때 업데이트가 쓰는 저장소와 같음)
    //  처음 설치한 PC는 .update가 아직 없으니 update 스크립트와 같은 모양으로 만들어 둔다(받은 것은 그 스크립트가 이어 쓴다)
    if (!core.exists(path.join(U(), '.git'))) { try { fs.mkdirSync(U(), { recursive: true }); } catch (e) {} await git(['-C', U(), 'init', '-q'], { cwd: C.root, timeout: 15000 }); await git(['-C', U(), 'remote', 'add', 'origin', url], { cwd: C.root, timeout: 15000 }); }
    if (core.exists(path.join(U(), '.git'))) {
      // 이름을 다 적는다(refs/heads/…): 짧은 이름은 같은 이름의 태그가 있으면 태그를 먼저 받는다(2026-12-22 보안 점검 5번 F7)
      const f = await git(['-C', U(), 'fetch', '-q', '--no-tags', '--depth', '1', 'origin', 'refs/heads/release'], { cwd: C.root, timeout: 120000 });
      if (f.code === 0) { const s = await git(['-C', U(), 'show', 'FETCH_HEAD:VERSION'], { cwd: C.root, timeout: 15000 }); if (s.code === 0) v.latest = s.out.trim(); }
    }
    return v;
  })();
  try { const v = await checking; cache = { t: Date.now(), v }; return v; } finally { checking = null; }
}

// Claude가 처리 중이면 업데이트하지 않는다(서버가 다시 뜨는 동안 처리가 끊기지 않게)
function busy(h) {
  try { const a = h.agentInfo(); if (a && a.alive && a.status === 'working') return 'Claude가 요청 · 작업을 처리하는 중입니다.'; } catch (e) {}
  const open = (f) => core.arr((core.readJson(f) || {}).items).filter((x) => x && x.status === '진행 중').map((x) => x.id);
  const ids = open(C.reqFile).concat(open(C.jobFile));
  return ids.length ? `「진행 중」인 요청 · 작업이 있습니다(${ids.slice(0, 5).join(', ')}).` : '';
}

function runScript() {
  return new Promise((res) => {
    const W = process.platform === 'win32';
    const f = path.join(C.root, 'workbench', W ? 'update.ps1' : 'update.sh');
    if (!core.exists(f)) return res(false);
    const p = W ? spawn('powershell', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', f], { cwd: C.root, windowsHide: true, stdio: 'ignore' })
      : spawn('/bin/bash', [f], { cwd: C.root, stdio: 'ignore' });
    // 5분(launch_win.ps1과 같게, 2026-12-08 점검 - 3분에 끊겨 파일이 반만 바뀐 채 남을 수 있었다). 윈도우는 자식 git까지 끈다
    let late = false;
    const t = setTimeout(() => { late = true; try { if (W) spawn('taskkill', ['/T', '/F', '/PID', String(p.pid)], { windowsHide: true, stdio: 'ignore' }); else p.kill(); } catch (e) {} }, 300000);
    p.on('error', () => { clearTimeout(t); res(false); });
    p.on('close', () => { clearTimeout(t); res(!late); });
  });
}

// 같은 Node · 같은 인자로 새 서버를 띄우고 이 서버는 끈다. 새 서버는 포트가 빌 때까지 잠깐 다시 시도한다(main.js UXAI_RESTART)
//  새로 받은 main.js에 포트 다시 시도가 없을 수도 있으니(예전 버전으로 되돌린 배포 등), 작은 도우미가 이 서버가 꺼질 때까지(최대 15초) 기다렸다가 띄운다
function relaunch() {
  const code = `const {spawn}=require('child_process');const pid=${process.pid};const a=${JSON.stringify(process.argv.slice(1))};let n=0;
const alive=()=>{try{process.kill(pid,0);return true}catch(e){return false}};
const go=()=>{if(alive()&&n++<60)return setTimeout(go,250);setTimeout(()=>{const p=spawn(process.execPath,a,{cwd:${JSON.stringify(C.root)},detached:true,stdio:'ignore',windowsHide:true,env:Object.assign({},process.env,{UXAI_RESTART:'1'})});p.unref();process.exit(0)},500)};go();`;
  const p = spawn(process.execPath, ['-e', code], { cwd: C.root, detached: true, stdio: 'ignore', windowsHide: true });
  p.on('error', () => {}); p.unref();
  // 깃 동기화가 합치는 중이면 끝나기를 잠깐 기다린다(도우미는 15초까지 이 서버가 꺼지기를 기다리므로 10초까지만, 2026-12-08 점검)
  require('./sync').waitIdle(10000).then(() => setTimeout(() => process.exit(0), 400));
}

module.exports = function register(on, h) {
  // GET /api/update — {dev, current, available, latest, sha, message, checkedAt, busy}. ?force=1이면 10분을 기다리지 않고 다시 확인
  on('GET', '/api/update', async ({ q }) => {
    const v = await check(q && (q.get ? q.get('force') : q.force) === '1');
    return Object.assign({}, v, { busy: v.available ? busy(h) : '' });
  }, { readSafe: true });
  // POST /api/update {action:'apply'} — 사람이 [지금 업데이트]를 눌렀을 때
  on('POST', '/api/update', async ({ req, body }) => {
    const b = (await body()) || {};
    if (b.action !== 'apply') throw new Error('알 수 없는 동작입니다.');
    if (req && core.anyWrite && !core.anyWrite(req)) throw new Error('읽기 권한만 있는 계정은 업데이트할 수 없습니다.');
    if (isDev()) throw new Error('개발용 깃 작업 폴더는 자동 업데이트하지 않습니다.');
    if (applying) throw new Error('이미 업데이트하는 중입니다.');
    const why = busy(h); if (why) throw new Error(why + ' 끝난 뒤 다시 눌러 주세요.');
    const before = ver(), nodeBefore = String(core.readText(path.join(C.root, 'node', 'NODE_VERSION')) || '').trim();
    applying = true;
    try {
      const t0 = Date.now(), ran = await runScript();
      const st = core.readJson(STAT()) || {}, after = ver();
      cache = null;
      // 시간이 넘어 끊겼거나 결과 파일이 이번 실행 것이 아니면(지난 실행의 ok가 남음) 실패로 본다(2026-12-08 점검: 반쯤 바뀐 채 「이미 최신」으로 끝났다)
      const fresh = Date.parse(st.checkedAt || '') >= t0 - 2000;
      if (!ran || !fresh) throw new Error('업데이트가 끝나지 않았습니다(시간 초과 또는 중단). Figma AI Run을 다시 실행하면 이어서 받습니다.');
      if (!st.ok) throw new Error(st.message || '업데이트하지 못했습니다.');
      if (after === before) return { ok: true, updated: false, message: st.message || '이미 최신 버전입니다.', version: after };
      // Node 버전이 바뀌면 새 Node를 받아야 해서 여기서 다시 띄울 수 없다 — Figma AI Run을 다시 실행하게 안내
      const nodeAfter = String(core.readText(path.join(C.root, 'node', 'NODE_VERSION')) || '').trim();
      if (nodeAfter && nodeBefore && nodeAfter !== nodeBefore) return { ok: true, updated: true, relaunch: false, from: before, to: after, message: `v${after} 파일을 받았습니다. 실행 환경(Node)이 바뀌어 Figma AI Run을 한 번 다시 실행해야 적용됩니다.` };
      setTimeout(relaunch, 300);
      return { ok: true, updated: true, relaunch: true, from: before, to: after, message: `업데이트했습니다 (v${before} → v${after}). 서버를 다시 띄우는 중입니다.` };
    } finally { applying = false; }
  });
};
