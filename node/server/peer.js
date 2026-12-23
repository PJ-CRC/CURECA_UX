'use strict';
// 이 PC의 다른 계정이 보낸 요청 막기(2026-12-23 보안 점검 7번 F3 · F15, 예비 서버의 UxPeer · peer_mine과 같은 뜻):
//  127.0.0.1은 이 PC의 모든 계정이 닿고, 로그인은 PC에 하나이고, 머리글(Sec-Fetch-Site)은 보내는 쪽 마음이라 다른 계정이 내 Claude에게 일을 시키거나 자료를 볼 수 있었다.
//  → 연결마다 한 번, 연결한 프로그램이 이 서버와 같은 계정의 것인지 운영체제에 묻는다(윈도우: peer.ps1 도우미, 맥: lsof).
//  - 켤 때 자기 자신에게 연결해 시험한다: 내 연결은 「내 것」, 없는 연결은 「아님」이 나와야 켠다. 이 PC에서 제대로 판정되지 않으면 끄고 기록만 남긴다
//    (판정이 틀린 PC에서 Workbench 전체가 막히지 않게). 켜진 뒤에는 답을 못 받으면 막는다
const net = require('net');
const path = require('path');
const { spawn, execFile } = require('child_process');
const W = process.platform === 'win32';
let port = 0, log = () => {}, state = 'start', ready = null, child = null, up = null, seq = 0, buf = '', LSOF = '/usr/sbin/lsof';
const wait = new Map();

function helper() {
  if (up) return up;
  up = new Promise((res) => {
    let done = false; const fin = (v) => { if (!done) { done = true; res(v); } };
    const ps = path.join(process.env.SystemRoot || 'C:\\Windows', 'System32', 'WindowsPowerShell', 'v1.0', 'powershell.exe');
    let p; try { p = spawn(ps, ['-NoProfile', '-NonInteractive', '-ExecutionPolicy', 'Bypass', '-File', path.join(__dirname, 'peer.ps1')], { windowsHide: true, stdio: ['pipe', 'pipe', 'ignore'] }); } catch (e) { return fin(false); }
    child = p; buf = '';
    p.stdin.on('error', () => {});
    p.stdout.on('data', (d) => {
      buf += d; let i;
      while ((i = buf.indexOf('\n')) >= 0) {
        const l = buf.slice(0, i).trim(); buf = buf.slice(i + 1);
        if (l === 'ready') fin(true); else if (l === 'fail') fin(false);
        else { const a = l.split(' '), f = wait.get(a[0]); if (f) { wait.delete(a[0]); f(a[1] === '1'); } }
      }
    });
    const gone = () => { fin(false); if (child === p) { child = null; up = null; } for (const f of wait.values()) f(false); wait.clear(); };
    p.on('error', gone); p.on('exit', gone);
    setTimeout(() => fin(false), 30000).unref();
  });
  return up;
}
async function ask(v6, from) {
  if (!W) return new Promise((res) => {
    execFile(LSOF, ['-nP', '-a', '-u', String(process.getuid()), '-iTCP:' + from, '-Fn'], { timeout: 5000 }, (e, out) =>
      res(String(out || '').split('\n').some((l) => new RegExp(`^n\\S*:${from}->\\S*:${port}$`).test(l.trim()))));   // 서버 쪽 소켓(8765 → 상대)은 세지 않는다
  });
  if (!(await helper()) || !child) return false;
  return new Promise((res) => {
    const id = String(++seq), t = setTimeout(() => { wait.delete(id); res(false); }, 5000);
    wait.set(id, (v) => { clearTimeout(t); res(v); });
    try { child.stdin.write(`${id} ${v6 ? 1 : 0} ${from} ${port}\n`); } catch (e) { clearTimeout(t); wait.delete(id); res(false); }
  });
}
function selfTest() {
  return new Promise((res) => {
    const c = net.connect({ port, host: '127.0.0.1' }); const end = (v) => { c.destroy(); res(v); };
    c.on('error', () => end(false));
    c.on('connect', async () => { const from = c.localPort; let ok = false; for (let i = 0; i < 2 && !ok; i++) ok = await ask(false, from); end(ok && !(await ask(false, 1))); });
  });
}
// 서버가 포트를 잡은 뒤 부른다
function start(p, logFn) {
  port = p; log = logFn || log;
  ready = selfTest().then((ok) => {
    state = ok ? 'on' : 'off';
    log(ok ? '다른 계정 요청 막기: 켜짐' : '다른 계정 요청 막기: 이 PC에서 확인이 되지 않아 끔(같은 PC를 여러 계정이 함께 쓰면 담당자에게 알려 주세요)');
    if (!ok && child) { try { child.kill(); } catch (e) {} }
  });
  return ready;
}
const seen = new WeakMap();
async function mine(sock) {
  if (state === 'off') return true;
  if (state === 'start') { if (!ready) return true; await ready; if (state === 'off') return true; }
  let v = seen.get(sock);
  if (!v) { v = ask(/^::/.test(sock.remoteAddress || '') && !/^::ffff:/i.test(sock.remoteAddress), sock.remotePort).then((x) => x || (sock.destroyed ? false : ask(/^::/.test(sock.remoteAddress || ''), sock.remotePort))); seen.set(sock, v); }
  return v;
}
module.exports = { start, mine, get state() { return state; }, _lsof: (f) => { LSOF = f; } };
