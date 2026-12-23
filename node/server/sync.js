'use strict';
// 작업 이력 공유(2026-11-16, workbench/history_sync.ps1 · history_sync.sh의 반복 동기화를 Node로 — 서버 안에서 돈다):
//  .history 폴더(깃 history 브랜치)를 받고(pull) 이 PC의 새 이력을 올린다(push). 윈도우 · 맥 같은 코드.
//  - 5초마다 원격이 바뀌었는지만 가볍게 묻고(ls-remote), 바뀌었거나 이 PC에 새 이력이 있을 때만 받고 올린다.
//    서버가 workbench/.history_sync_now를 만들면(이력이 생김 · [깃 동기화]) 기다리지 않고 바로 맞춘다
//  - 원격 주소: workbench/git_remote.txt(없을 때만 작업 폴더의 origin). 상태: workbench/.history_sync.json {at, checkedAt, ok, message, busy, retrying, fails}
//  - 잠깐 실패는 5초 뒤 다시(3번 연달아 실패해야 「실패」), 로그인 · 권한 · 주소 문제는 바로 「실패」(그 뒤 1분마다 다시)
//  - 받기는 fetch + merge(2026-11-27, rebase는 커밋 전 수정을 버릴 수 있어 쓰지 않음 — pullMerge)
//  - 충돌(두 PC가 같은 파일을 고침): 충돌한 파일은 **파일 통째로** 나중에 저장한 쪽 것,
//    이름 바뀜 짐작 끔(no-renames), 진 쪽 파일은 conflicts/kept/{시각}_{PC}/{경로}, 파일마다 conflicts/{PC}.log
//  - workbench/.history_sync_off가 있으면 이 PC는 받지도 올리지도 않는다. workbench/.history_sync.lock이 있으면(시작 안내 「깃허브 연결」이
//    history_sync.ps1 · .sh -Interactive로 로그인 창을 띄워 맞추는 중) 쉰다 — 로그인 창이 필요한 처음 연결은 예전 스크립트가 한다
const fs = require('fs');
const path = require('path');
const { spawn, spawnSync } = require('child_process');
const core = require('./core');

const C = core.C;
let st = null, busy = false, timer = null, log = () => {};
const WB = () => path.join(C.root, 'workbench');
const F = { stat: () => path.join(WB(), '.history_sync.json'), now: () => path.join(WB(), '.history_sync_now'), lock: () => path.join(WB(), '.history_sync.lock'), off: () => path.join(WB(), '.history_sync_off') };
const H = () => C.histDir;
const MAX_FAILS = 3, EVERY = 5000;
// 충돌 때 파일 종류(2026-12-08): GEN = PC가 저절로 다시 만드는 파일(감시 상태 · Azure 일정 연결 정보), HUMAN = 사람이 쓴 문서(UX 문서 · 회의록, 팀 경로 포함)
const GEN = /^(agents\/[^/]+\.json|(teams\/[a-z][a-z0-9-]{1,31}\/)?config\/azure_shared\.json)$/;
// VIEW = 규칙 저장소의 다시 만드는 보기(논의 리스트 discussions/list.md, 2026-12-10): 겹치면 알림 · 진 쪽 사본 없이 합친 뒤 DS 파일에서 다시 만든다
const VIEW = /^((?:teams\/[a-z][a-z0-9-]{1,31}\/)?guides\/discussions)\/list\.md$/;
const HUMAN = /^(?:teams\/([a-z][a-z0-9-]{1,31})\/)?(guides|minutes)\/(.+)$/;
class Done extends Error {}

/* 깃으로 받은 내용은 다른 PC가 쓴 것이다(2026-12-22 보안 점검 5번). 모든 git 호출에 아래 설정을 환경 변수로 붙이고(gitEnv), .history 저장소 설정에도 적어 둔다(harden)
   - core.symlinks=false: 올라온 심볼릭 링크를 실제 링크로 만들지 않는다(맥에서 링크를 따라 프로그램 파일을 덮어쓰거나 토큰 파일을 읽어 올릴 수 있었다)
   - core.hooksPath · core.fsmonitor: 저장소 안에 놓인 훅 · 프로그램을 실행하지 않는다
   - filter.lfs.*: history는 LFS를 쓰지 않는다. 받은 .lfsconfig가 정한 주소로 요청이 나가지 않게 끈다 */
const SAFE = [['core.symlinks', 'false'], ['core.hooksPath', '/dev/null'], ['core.fsmonitor', 'false'],
  ['filter.lfs.smudge', ''], ['filter.lfs.clean', ''], ['filter.lfs.process', ''], ['filter.lfs.required', 'false']];
function gitEnv() {
  const env = Object.assign({}, process.env, { GIT_TERMINAL_PROMPT: '0', GCM_INTERACTIVE: 'Never',
    GIT_CONFIG_PARAMETERS: [process.env.GIT_CONFIG_PARAMETERS || ''].concat(SAFE.map(([k, v]) => `'${k}=${v}'`)).join(' ').trim() });   // git -c와 같은 값(옛 git도 읽는다)
  if (process.platform === 'win32') {
    const add = [path.join(process.env.ProgramFiles || 'C:\\Program Files', 'Git', 'cmd'), path.join(process.env.LOCALAPPDATA || '', 'Programs', 'Git', 'cmd')].filter((d) => core.exists(path.join(d, 'git.exe')));
    if (add.length) env.PATH = add.join(';') + ';' + (env.PATH || env.Path || '');
  }
  return env;
}
let ENV = null;
/* git 실행 파일의 절대 경로: 이름만으로 띄우면 윈도우가 작업 폴더(.history)를 PATH보다 먼저 찾아, history 브랜치에 올라온 git.exe가 실행될 수 있었다(보안 점검 5번 F9).
   PATH의 절대 경로 폴더에서 찾는다. 아직 없으면(나중에 설치) 다음에 다시 찾는다 */
let BIN = '';
function gitBin() {
  if (process.platform !== 'win32') return 'git';
  if (BIN && core.exists(BIN)) return BIN;
  ENV = gitEnv(); BIN = '';
  for (const d of String(ENV.PATH || ENV.Path || '').split(';').map((x) => x.trim().replace(/^"|"$/g, ''))) {
    if (!/^[A-Za-z]:[\\/]/.test(d)) continue;
    const r = path.relative(C.histDir, d); if (!r || (!r.startsWith('..') && !path.isAbsolute(r))) continue;
    const f = path.join(d, 'git.exe'); if (core.exists(f)) return (BIN = f);
  }
  return '';
}
// git 실행: {code, out(표준 + 오류, 앞뒤 공백 뺌)}. 기본 2분에서 끊는다
function git(args, o) {
  o = o || {};
  return new Promise((res) => {
    let out = '', done = false;
    const bin = gitBin(); if (!bin) return res({ code: -1, out: 'git이 설치돼 있지 않습니다.' });
    let p; try { p = spawn(bin, args, { cwd: o.cwd || H(), env: ENV || (ENV = gitEnv()), windowsHide: true }); } catch (e) { return res({ code: -1, out: e.message }); }
    const t = setTimeout(() => { if (!done) { try { p.kill(); } catch (e) {} } }, o.timeout || 120000);
    p.stdout.on('data', (d) => { out += d.toString('utf8'); }); p.stderr.on('data', (d) => { out += d.toString('utf8'); });
    p.on('error', (e) => { if (done) return; done = true; clearTimeout(t); res({ code: -1, out: e.message }); });
    p.on('close', (c) => { if (done) return; done = true; clearTimeout(t); res({ code: c == null ? -1 : c, out: out.trim() }); });
  });
}
// 마지막 줄(git의 hint: 안내 줄은 빼고 - 2026-12-22, 「hint: See the 'Note about fast-forwards'…」만 보여 원인을 알 수 없었다)
const last = (s) => { const a = String(s || '').split('\n').map((x) => x.trim()).filter(Boolean), l = a.filter((x) => !/^hint:/i.test(x)); return l.length ? l[l.length - 1] : a.length ? a[a.length - 1] : ''; };
/* 실패 까닭을 우리말로(2026-12-23): 영어 git 글만 보여 로그인 문제로 읽혔다. 로그인 안내는 로그인 문제일 때만. 원래 글은 뒤에 (git: …)로 남긴다
   history_sync.ps1 Why · history_sync.sh why와 같은 글 */
function why(stage, out) {
  const s = String(out || ''), l = last(s);
  const m = /Authentication failed|could not read Username|terminal prompts disabled|Invalid username|\b401\b/i.test(s) ? '깃허브 로그인이 필요합니다. 시작 안내 6단계의 [깃허브 연결]을 누르세요.'
    : /repository not found|\b403\b|access denied|not have permission/i.test(s) ? '저장소를 쓸 권한이 없습니다. 저장소 관리자에게 깃허브 아이디를 알려 초대를 받으세요.'
    : /could not resolve host|failed to connect|timed out|connection (was )?(reset|closed|refused)|unable to access|network|early EOF|hung up/i.test(s) ? '인터넷이나 깃허브에 연결하지 못했습니다. 연결되면 저절로 다시 합니다.'
    : /no space left|disk full|not enough space/i.test(s) ? '이 PC의 저장 공간이 부족합니다. 공간을 비우면 저절로 다시 합니다.'
    : /permission denied|unable to create|unable to unlink|being used by another/i.test(s) ? '이 PC의 다른 프로그램이 파일을 쓰고 있습니다. 잠시 뒤 저절로 다시 합니다.'
    : /corrupt|bad object|invalid sha1|bad ?ref|unable to update|loose object|packfile|unable to read|missing (blob|tree|commit)/i.test(s) ? '이 PC의 이력 공유 파일이 깨졌습니다(로그인 문제가 아닙니다). 계속되면 담당자에게 알려 주세요.' : '';
  return `${stage} 못했습니다. ${m}`.trim() + (l ? ` (git: ${l})` : '');
}
/* 깨진 위치 파일 되살리기(2026-12-23): PC가 갑자기 꺼지면(블루스크린 · 정전) git이 막 쓴 작은 파일이 0으로만 채워져 남는다. 그대로면 받기가 계속 실패했다.
   - 원격 위치(refs/remotes): 옮겨 두면 다음 받기가 다시 만든다
   - 이 PC 위치(refs/heads): 기록(logs)의 마지막 정상 커밋으로 되돌린다. 못 찾으면 멈춘다 - 「처음 받는 PC」로 보고 원격 것으로 덮으면 아직 못 올린 변경이 사라진다
   - index: 옮겨 두면 git add가 다시 만든다
   깨진 파일은 .git/broken/에 남긴다 */
async function heal() {
  const g = path.join(H(), '.git'), bin = (f) => { try { return fs.readFileSync(f, 'latin1'); } catch (e) { return null; } };
  const okRef = (s) => /^(?:[0-9a-f]{40}|[0-9a-f]{64}|ref: \S+)$/.test(s.trim());
  const aside = (f) => { const d = path.join(g, 'broken'); fs.mkdirSync(d, { recursive: true }); fs.renameSync(f, path.join(d, stamp() + '_' + path.relative(g, f).replace(/[\\/]/g, '-'))); };
  const walk = (d) => { let o = []; try { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const f = path.join(d, e.name); if (e.isDirectory()) o = o.concat(walk(f)); else if (e.isFile() && !/\.lock$/.test(e.name)) o.push(f); } } catch (e) {} return o; };
  for (const f of walk(path.join(g, 'refs', 'remotes'))) { const s = bin(f); if (s != null && !okRef(s)) { aside(f); log('깃 동기화: 깨진 위치 파일을 치웠습니다(다시 받습니다): ' + path.relative(g, f)); } }
  const hf = path.join(g, 'refs', 'heads', 'history'), hs = bin(hf);
  if (hs != null && !okRef(hs)) {
    let sha = '';
    for (const l of (bin(path.join(g, 'logs', 'refs', 'heads', 'history')) || '').split('\n').reverse()) {
      const m = /^[0-9a-f]{40,64} ([0-9a-f]{40,64}) /.exec(l); if (m && !/^0+$/.test(m[1]) && !(await git(['cat-file', '-e', m[1] + '^{tree}'])).code) { sha = m[1]; break; }
    }
    if (!sha) done(false, '이 PC의 이력 공유 파일이 깨졌습니다(로그인 문제가 아닙니다). 아직 못 올린 변경을 지키려고 멈췄습니다. 담당자에게 알려 주세요.', true);
    aside(hf); fs.writeFileSync(hf, sha + '\n'); log('깃 동기화: 깨진 이력 위치를 마지막 정상 기록으로 되돌렸습니다: ' + sha.slice(0, 10));
  }
  const ix = path.join(g, 'index'); let b = null; try { const fd = fs.openSync(ix, 'r'); b = Buffer.alloc(4); fs.readSync(fd, b, 0, 4, 0); fs.closeSync(fd); } catch (e) { b = null; }
  if (b && b.toString('latin1') !== 'DIRC') { aside(ix); log('깃 동기화: 깨진 index를 치웠습니다(다시 만듭니다).'); }
}
function hasGit() {
  if (C.isMac) { try { if (String(spawnSync('/usr/bin/xcode-select', ['-p'], { encoding: 'utf8' }).stdout || '').trim()) return true; } catch (e) {} try { return spawnSync('which', ['brew']).status === 0; } catch (e) { return false; } }
  const bin = gitBin(); if (!bin) return false;
  try { return spawnSync(bin, ['--version'], { env: ENV || (ENV = gitEnv()), windowsHide: true }).status === 0; } catch (e) { return false; }
}

function loadSt() {
  st = { at: '', checkedAt: '', ok: false, message: '', busy: false, retrying: false, fails: 0 };
  const o = core.readJson(F.stat()); if (o) for (const k of ['at', 'checkedAt', 'ok', 'message', 'retrying', 'fails']) if (o[k] != null) st[k] = o[k];
}
function saveSt() { const t = F.stat() + '.tmp'; try { fs.writeFileSync(t, JSON.stringify(st, null, 2), 'utf8'); fs.renameSync(t, F.stat()); } catch (e) { try { core.writeJson(F.stat(), st); } catch (x) {} } }
function done(ok, msg, hard, race) {
  st.busy = false; st.checkedAt = core.now();
  // race(2026-12-22): 다른 PC가 먼저 올려 거절된 것은 고장이 아니다 - 실패로 세지 않고 곧 다시 받아 올린다(PC가 10대로 늘어 3번 연달아 지면 「실패」로 보였다)
  if (race) Object.assign(st, { ok: true, retrying: true, message: msg });   // 올리기까지 닿았으니 연결 · 권한은 정상
  else if (ok) Object.assign(st, { ok: true, message: msg, at: st.checkedAt, retrying: false, fails: 0 });
  else {
    st.fails = (parseInt(st.fails, 10) || 0) + 1;
    if (hard || st.fails >= MAX_FAILS || !st.ok) Object.assign(st, { ok: false, retrying: false, message: msg });
    else Object.assign(st, { retrying: true, message: `다시 시도 중(${st.fails}/${MAX_FAILS}): ${msg}` });
  }
  saveSt(); throw new Done();
}
function who() {
  const id = [];
  return Promise.all([git(['config', 'user.name']), git(['config', 'user.email'])]).then(([n, m]) => {
    if (!n.out || n.code) id.push('-c', 'user.name=' + (String(core.readSetup().user || '') || C.pcName));
    if (!m.out || m.code) id.push('-c', 'user.email=workbench@localhost');
    return id;
  });
}
const slug = () => String(C.pcName).replace(/\.local$/i, '').toLowerCase().replace(/[^a-z0-9-]/g, '-');
/* .history 저장소에 안전 설정을 적어 두고(Claude · 사람이 그 폴더에서 git을 바로 써도 같게), 예전에 실제 링크로 풀린 것이 있으면 글 파일로 되돌린다. 서버를 켠 뒤 한 번 */
let hardened = false;
async function harden() {
  if (hardened) return;
  for (const [k, v] of SAFE) { if ((await git(['config', '--local', k, v])).code) return; }
  const ls = await git(['-c', 'core.quotePath=false', 'ls-files', '-s', '-z']); if (ls.code) return;
  for (const l of ls.out.split('\0')) {
    const m = /^120000 \S+ \d\t([\s\S]+)$/.exec(l); if (!m) continue;
    const f = path.join(H(), ...m[1].split('/')); let lk = false; try { lk = fs.lstatSync(f).isSymbolicLink(); } catch (e) {}
    if (!lk) continue;
    try { fs.unlinkSync(f); await git(['checkout', '--', m[1]]); log('깃 동기화: 공유된 심볼릭 링크를 풀었습니다: ' + m[1]); } catch (e) { return; }
  }
  hardened = true;
}
function stamp() { return core.now().slice(0, 19).replace(/[-:]/g, '').replace('T', '-'); }

// 받아 합치기(2026-11-27): pull --rebase 대신 fetch + merge. rebase는 도중에 작업 폴더의 파일을 잠깐 예전 모양으로 바꾸고,
//  실패하면 rebase --abort가 커밋 전 수정(Claude가 그 1초 사이에 고친 것)을 버렸다(R009 작업 기록 줄이 사라짐).
//  merge는 받은 쪽이 바꾼 파일만 건드리고, 이 PC에서 고치는 중인 파일과 겹치면 아무것도 바꾸지 않고 멈춘다 → 다음 차례에 그 파일을 먼저 커밋하고 다시 받는다.
//  충돌(두 PC가 같은 파일의 줄을 고침)은 파일 통째로 나중에 저장한 쪽 것, 진 쪽 파일은 conflicts/kept에
async function pullMerge(id) {
  let r = await git(['fetch', '-q', 'origin', 'refs/heads/history']); if (r.code) done(false, why('받지', r.out));
  const lt = parseInt((await git(['log', '-1', '--format=%ct', 'HEAD'])).out, 10) || 0, rt = parseInt((await git(['log', '-1', '--format=%ct', 'FETCH_HEAD'])).out, 10) || 0;
  const mine = lt >= rt, win = mine ? 2 : 3, lose = 5 - win, whoWin = mine ? '이 PC' : '다른 PC';   // merge에서 2 = 이 PC, 3 = 받은 쪽
  r = await git(id.concat(['-c', 'merge.renames=false', 'merge', '-q', '-X', 'no-renames', '-m', `history: 받아 합침 ${C.pcName} ${core.now().slice(0, 16).replace('T', ' ')}`, 'FETCH_HEAD']));
  if (!r.code) return;   // 앞으로 감기 · 줄이 부딪치지 않은 합침
  if (/would be overwritten|commit your changes or stash|untracked working tree files/i.test(r.out)) done(false, '이 PC에서 고치는 중인 파일과 겹쳐 다음 차례에 받습니다');   // 아무것도 바뀌지 않음
  const files = (await git(['-c', 'core.quotePath=false', 'diff', '--name-only', '--diff-filter=U'])).out.split('\n').map((x) => x.trim()).filter(Boolean);
  if (!files.length) { await git(['merge', '--abort']); done(false, why('받은 것을 합치지', r.out)); }
  const tag = stamp() + '_' + slug(), lines = [], human = [], views = [];
  for (const f of files) {
    let kept = '';
    // PC가 다시 만드는 파일(GEN)은 진 쪽 사본 · 충돌 기록을 남기지 않는다 - 다음 갱신 때 다시 만들어지고, 쌓이던 사본이 전부 이것이었다(2026-12-08)
    const vm = VIEW.exec(f); if (vm) views.push(vm[1]);
    const gen = GEN.test(f) || !!vm;
    const t = gen ? { code: 1 } : await git(['checkout-index', '--stage=' + lose, '--temp', '--', f]);
    if (!t.code && t.out) {
      const tmp = path.join(H(), t.out.split('\t')[0]), dst = path.join(H(), 'conflicts', 'kept', tag, ...f.split('/'));
      try { if (!core.inHist(dst)) throw new Error('링크'); fs.mkdirSync(path.dirname(dst), { recursive: true }); fs.renameSync(tmp, dst); kept = `, 진 쪽: conflicts/kept/${tag}/${f}`; } catch (e) { try { fs.rmSync(tmp, { force: true }); } catch (x) {} }
    }
    let how;
    if ((await git(['cat-file', '-e', `:${win}:${f}`])).code) { await git(['rm', '-q', '-f', '--', f]); how = '지움'; }
    else { await git(['checkout', mine ? '--ours' : '--theirs', '--', f]); await git(['add', '--', f]); how = '파일 통째로'; }
    if (gen) continue;
    lines.push(`  - ${f} → ${whoWin} 것(${how})${kept}`);
    const hm = HUMAN.exec(f); if (hm) human.push({ f, team: hm[1] || 'cureca', area: hm[2], rest: hm[3], how, kept: kept ? `conflicts/kept/${tag}/${f}` : '' });
  }
  r = await git(id.concat(['commit', '-q', '-m', `history: 충돌 맞춤 ${C.pcName} ${core.now().slice(0, 16).replace('T', ' ')}`]));
  if (r.code) { await git(['merge', '--abort']); done(false, why('받은 것을 합치지', r.out)); }
  if (lines.length) {
    try {
      const lf = path.join(H(), 'conflicts', slug() + '.log'); fs.mkdirSync(path.dirname(lf), { recursive: true });
      if (core.plainIn(lf)) fs.appendFileSync(lf, `[${core.now()}] 충돌 → 나중에 저장한 ${whoWin} 내용으로 맞춤(파일 ${lines.length}개)\n${lines.join('\n')}\n`, 'utf8');
      core.syncWant();   // 기록 · 진 쪽 파일을 바로 올리게
    } catch (e) {}
  }
  // 다시 만드는 보기는 합친 DS 파일로 다시 만든다(다음 동기화 때 올라감)
  for (const d of views) { try { spawnSync(process.execPath, [path.join(__dirname, '..', 'ds-list.js'), '--dir', path.join(H(), ...d.split('/'))], { windowsHide: true, timeout: 30000 }); core.syncWant(); } catch (e) {} }
  if (human.length) conflictNotice(human, whoWin, tag);
  log(`깃 동기화 충돌 ${files.length}개 → ${whoWin} 것으로 맞춤` + (human.length ? ` (사람이 쓴 문서 ${human.length}개 - 알림을 남김)` : ''));
}
/* 사람이 쓴 문서(UX 문서 · 회의록)가 다른 PC와 동시에 고쳐져 한쪽이 진 쪽(conflicts/kept)으로 갔으면 그 팀에 알린다(2026-12-08).
   자동으로 합치지는 않는다(md 표 · 상태 줄을 줄 단위로 합치면 같은 항목이 두 줄이 되거나 표가 어긋남) - 사람이 진 쪽을 보고 합친다 */
function conflictNotice(list, whoWin, tag) {
  let nt; try { nt = require('./notices'); } catch (e) { return; }
  const byTeam = new Map(); for (const x of list) { if (!byTeam.has(x.team)) byTeam.set(x.team, []); byTeam.get(x.team).push(x); }
  for (const [team, xs] of byTeam) {
    const g = xs.find((x) => x.area === 'guides'), doc = g ? g.rest.split('/')[0] : '';
    // 규칙 저장소 중 일정/작업 탭에서 보는 폴더(논의 대상 · 작업대기 · 작업 기록)는 그 탭으로 - UX 문서 화면에는 없어 「찾지 못함」이 됐다(2026-12-10)
    const TAB = { discussions: 'decisions', pending: 'backlog', 'work-logs': 'worklogs' };
    const link = g ? (TAB[doc] ? 'Work.html?tab=' + TAB[doc] : 'UX_Guide.html?g=' + encodeURIComponent(doc)) : 'Work.html?tab=minutes';
    const winner = whoWin === '이 PC' ? `${C.pcName}에서 고친 내용` : `다른 PC에서 고친 내용(${C.pcName}이 받음)`;   // 모든 PC가 보는 알림이라 「이 PC」 대신 PC 이름
    const body = xs.slice(0, 10).map((x) => `- ${x.area}/${x.rest}: ${winner}으로 맞춤` + (x.kept ? ` · 진 쪽 내용: .history/${x.kept}` : x.how === '지움' ? ' · 한쪽에서 지운 파일' : '')).join('\n')
      + (xs.length > 10 ? `\n- 그 밖 ${xs.length - 10}개` : '') + '\n\n두 PC가 거의 같은 때 같은 파일을 고쳐 한쪽 내용만 남았습니다. 진 쪽 내용을 열어 보고 빠진 것이 있으면 다시 넣어 주세요.';
    try { nt.add({ key: `conflict:${tag}:${team}`, to: '*', team, kind: 'conflict', link, from: C.pcName, title: `문서가 다른 PC와 동시에 고쳐졌습니다 (${xs.length}개)`, body }); } catch (e) {}
  }
}

async function syncOnce() {
  for (const d of [H(), path.join(H(), 'entries'), path.join(H(), 'shots')]) fs.mkdirSync(d, { recursive: true });
  if (C.demo) done(true, '체험판: 작업 이력을 이 PC에만 저장합니다(공유하지 않음).', true);   // DEMO-ONLY
  if (!hasGit()) done(false, C.isMac ? 'git(개발자 도구)이 설치돼 있지 않아 이 PC에만 저장합니다.' : 'git이 설치돼 있지 않아 이 PC에만 저장합니다.', true);
  let url = String(core.readText(path.join(WB(), 'git_remote.txt')) || '').trim();
  if (!url) { const o = await git(['remote', 'get-url', 'origin'], { cwd: C.root }); url = o.code ? '' : o.out.trim(); }
  if (!url) done(false, '공유할 깃 저장소 주소가 없어 이 PC에만 저장합니다. (workbench/git_remote.txt)', true);
  if (!core.exists(path.join(H(), '.git'))) { await git(['init', '-q']); await git(['remote', 'add', 'origin', url]); await git(['symbolic-ref', 'HEAD', 'refs/heads/history']); }
  else if ((await git(['remote', 'get-url', 'origin'])).out.trim() !== url) await git(['remote', 'set-url', 'origin', url]);
  await harden();
  // 지난 합치기가 도중에 멈췄으면(merge 뒤 충돌 맞춤 전에 서버가 꺼짐 - 업데이트 다시 띄우기 · 종료) 먼저 되돌린다(2026-12-08 점검):
  //  그대로 두면 아래 add -A · commit이 충돌 표시(<<<<<<<)가 든 파일을 올려 모든 PC의 teams.json · 계정 파일이 깨질 수 있었다
  // git 자체 잠금(index.lock)이 10분 넘게 남았으면 끊긴 git이 남긴 것 - 지운다(그대로면 add가 조용히 실패하고 계속 「실패」였다)
  try { const il = path.join(H(), '.git', 'index.lock'); if (Date.now() - fs.statSync(il).mtimeMs > 10 * 60000) { fs.rmSync(il, { force: true }); log('깃 동기화: 오래 남은 index.lock을 지웠습니다.'); } } catch (e) {}
  await heal();
  if (core.exists(path.join(H(), '.git', 'MERGE_HEAD'))) {
    const a = await git(['merge', '--abort']); if (a.code) await git(['reset', '-q', '--merge']);
    log('깃 동기화: 끝나지 않은 합치기를 되돌렸습니다(다시 받아 합칩니다).');
  }
  // 원격에 history 브랜치가 있는지(0 있음, 2 없음, 그 밖 연결 실패)
  const ls = await git(['ls-remote', '--exit-code', '--heads', 'origin', 'history']);
  let remote = ls.code;
  if (remote !== 0 && remote !== 2) {
    if (/not found|403|denied/i.test(ls.out)) done(false, '저장소에 접근할 수 없습니다. 저장소 관리자에게 깃허브 아이디를 알려 초대를 받고, 메일 · 깃허브 알림에서 수락한 뒤 [깃허브 연결]을 다시 누르세요.', true);
    if (/Authentication|could not read Username|terminal prompts disabled/i.test(ls.out)) done(false, '깃허브 로그인이 필요합니다. 시작 안내 6단계의 [깃허브 연결]을 누르세요.', true);
    done(false, why('깃 서버에 연결하지', ls.out));
  }
  let hasHead = (await git(['rev-parse', '-q', '--verify', 'HEAD'])).code === 0;
  if (remote === 0) {
    const f = await git(['fetch', '-q', 'origin', 'refs/heads/history']); if (f.code) done(false, why('받지', f.out));
    if (!hasHead) { const c = await git(['checkout', '-q', '-f', '-B', 'history', 'FETCH_HEAD']); if (c.code) done(false, why('받지', c.out)); hasHead = true; }
  }
  const id = await who();
  // 이 PC의 새 이력 커밋
  await git(['add', '-A', '.']);
  if ((await git(['diff', '--cached', '--quiet'])).code) {
    const c = await git(id.concat(['commit', '-q', '-m', `history: ${C.pcName} ${core.now().slice(0, 16).replace('T', ' ')}`])); if (c.code && (await git(['diff', '--cached', '--quiet'])).code) done(false, why('이 PC의 변경을 묶지', c.out));   // 그 사이 [깃허브 연결]이 먼저 커밋했으면(nothing to commit) 실패가 아니다(2026-12-22)
    hasHead = true;
  }
  if (!hasHead) done(true, '깃허브에 연결했습니다. 아직 공유된 이력이 없습니다.');
  // 받고(pull) 올린다(push). 그 사이 다른 PC가 먼저 올려 거절되면 다시 받아 올린다(최대 6번, 2026-12-22).
  //  PC마다 1 ~ 3초 사이 다른 간격으로 기다려 같은 PC끼리 계속 부딪치지 않게 한다. 6번 다 지면 실패로 세지 않고 다음 차례(5초 뒤)에 다시
  const RACE = /rejected|fetch first|non-fast-forward|failed to push some refs/i;
  for (let tr = 1; ; tr++) {
    if (remote === 0) await pullMerge(id);
    const ps = await git(['push', '-q', '-u', 'origin', 'refs/heads/history:refs/heads/history']);
    if (!ps.code) break;
    if (RACE.test(ps.out) && !/permission|denied|403|401|authentication|protected/i.test(ps.out)) {
      if (tr < 6) { remote = 0; await new Promise((r) => setTimeout(r, 1000 + Math.floor(Math.random() * 2000))); continue; }
      done(false, '다른 PC가 먼저 올려 다시 받아 올리는 중입니다.', false, true);
    }
    done(false, why('올리지', ps.out));
  }
  done(true, '깃과 맞췄습니다.');
}
async function runSync() {
  if (busy) return; busy = true; st.busy = true; saveSt();
  try { await syncOnce(); } catch (e) { if (!(e instanceof Done)) { try { done(false, '오류: ' + e.message); } catch (x) {} } }
  finally { busy = false; }
}
// 가벼운 확인: 올릴 이력이 있거나 원격 history가 내 것과 다르면 맞춰야 한다
async function needSync() {
  if (!st.ok || st.retrying || !core.exists(path.join(H(), '.git'))) return true;
  const rf = String(core.readText(path.join(WB(), 'git_remote.txt')) || '').trim();
  if (rf && (await git(['remote', 'get-url', 'origin'])).out.trim() !== rf) return true;
  if ((await git(['status', '--porcelain'])).out) return true;
  const r = await git(['ls-remote', 'origin', 'refs/heads/history'], { timeout: 30000 }); if (r.code) return true;
  const head = (await git(['rev-parse', '-q', '--verify', 'HEAD'])).out.trim();
  return r.out.split(/\s+/)[0] !== head;
}
let nextAt = 0;
async function tick() {
  timer = null;
  try {
    if (core.exists(F.off())) return;
    const now = core.exists(F.now());
    if (!now && Date.now() < nextAt) return;
    if (now) { try { fs.rmSync(F.now(), { force: true }); } catch (e) {} }
    if (core.exists(F.lock())) {
      // 15분이 넘은 잠금은 남은 것으로 보고 지운다(2026-12-08 점검: 깃허브 연결 창을 X로 닫으면 잠금이 남아, 서버를 다시 켤 때까지 동기화가 말없이 멈췄다)
      let old = false; try { old = Date.now() - fs.statSync(F.lock()).mtimeMs > 15 * 60000; } catch (e) {}
      if (!old) return;
      try { fs.rmSync(F.lock(), { force: true }); log('깃 동기화: 오래 남은 잠금 파일을 지웠습니다.'); } catch (e) { return; }
    }
    if (busy) return;
    nextAt = Date.now() + (!st.ok && !st.retrying ? 60000 : EVERY);   // 「실패」 뒤에는 1분에 한 번만
    if (now || (await needSync())) await runSync(); else { st.checkedAt = core.now(); saveSt(); }
  } catch (e) { log('깃 동기화 확인 오류: ' + e.message); }
  finally { if (!timer) timer = setTimeout(tick, 500); }
}
function start(logFn) {
  if (logFn) log = logFn;
  loadSt();
  try { fs.rmSync(F.lock(), { force: true }); } catch (e) {}   // 지난 실행이 남긴 잠금(대화형 동기화 중 서버가 꺼진 것)
  timer = setTimeout(tick, 300);
}
// 서버를 끄기 전에 진행 중인 동기화가 끝나기를 기다린다(최대 ms). 합치기 도중에 꺼지지 않게(2026-12-08 점검)
function waitIdle(ms) {
  const until = Date.now() + (ms || 30000);
  return new Promise((res) => { const t = () => (!busy || Date.now() > until ? res(!busy) : setTimeout(t, 200)); t(); });
}
module.exports = { start, runSync, waitIdle, git, gitBin, gitEnv: () => ENV || (ENV = gitEnv()) };
