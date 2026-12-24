// UX AI TEST Workbench 서버 (Node.js) — 기존 guide_server.ps1 · guide_server_mac.pl을 한 벌로 옮기는 중
//  - 기존 서버(8765)와 별개로 돈다(기본 8766). 화면(pages/) · 데이터(projects/ · .history/ · workbench/*.json) 위치와 형식은 기존과 같다
//  - --readonly: 쓰기 API · 깃 동기화 · 감시를 끈다. 옮기는 동안 기존 서버와 같은 데이터를 읽기만 하며 응답을 비교할 때 쓴다
//  - --setup-dir: PC별 설정(setup.json) 폴더를 바꾼다(비교 시험용. 기본 %LOCALAPPDATA% · ~/Library/Application Support 아래 UX_AI_TEST_Workbench)
//  - 옮긴 순서 · 남은 것: node/README.md
'use strict';
const http = require('http');
const fs = require('fs');
const path = require('path');
const core = require('./core');
const peer = require('./peer');

const args = process.argv.slice(2);
const opt = (name, def) => { const i = args.indexOf('--' + name); return i >= 0 ? (args[i + 1] && !args[i + 1].startsWith('--') ? args[i + 1] : true) : def; };
const C = core.init({ port: parseInt(opt('port', '8766'), 10), root: path.resolve(opt('root', path.join(__dirname, '..', '..'))), readonly: !!opt('readonly', false),
  setupDir: typeof opt('setup-dir', '') === 'string' && opt('setup-dir', '') ? opt('setup-dir', '') : '' });
// 기록 파일(--log): 다시 켤 때마다 새로 쓰고, 지난 실행 기록은 .prev.log로 남긴다(왜 꺼졌는지 볼 수 있게). 화면 출력도 그대로 남긴다
const LOG = typeof opt('log', '') === 'string' ? opt('log', '') : '';
if (LOG) {
  try { fs.mkdirSync(path.dirname(LOG), { recursive: true }); if (fs.existsSync(LOG)) fs.renameSync(LOG, LOG.replace(/\.log$/i, '') + '.prev.log'); } catch (e) {}
  const ws = fs.createWriteStream(LOG, { flags: 'a' }); const w = (s) => { try { ws.write(s + '\n'); } catch (e) {} };
  for (const k of ['log', 'error']) { const o = console[k].bind(console); console[k] = (...a) => { const s = a.map(String).join(' '); w(s); try { o(s); } catch (e) {} }; }
}
// 윈도우: 이 서버가 띄우는 프로그램을 작업 폴더에서 먼저 찾지 않게(깃으로 받은 폴더에 같은 이름의 exe가 있어도 실행하지 않음, 2026-12-22 보안 점검 5번 F9)
if (process.platform === 'win32') process.env.NoDefaultCurrentDirectoryInExePath = '1';
// 잡지 못한 오류로 서버가 꺼지지 않게(기록만)
process.on('uncaughtException', (e) => console.error(`  [${core.now()}] 오류(잡지 못함): ${e && e.stack ? e.stack : e}`));
process.on('unhandledRejection', (e) => console.error(`  [${core.now()}] 오류(잡지 못함): ${e && e.stack ? e.stack : e}`));
// 종료 신호(2026-12-16): 맥 종료 · 로그아웃 · kill 때 「꺼짐」을 남기고 짧게 올린 뒤 끈다(감시 상태가 꺼진 PC를 「확인 필요」와 나눔). 한 번만
let closing = false;
for (const sig of ['SIGTERM', 'SIGINT', 'SIGHUP']) process.on(sig, () => {
  if (closing) return; closing = true;
  try { require('./agents').reportClosed('PC 종료 · 서버 꺼짐'); } catch (e) {}
  const sy = require('./sync');
  Promise.race([sy.waitIdle(5000).then(() => sy.runSync()), new Promise((r) => setTimeout(r, 8000))]).then(() => process.exit(0), () => process.exit(0));
});
const apis = require('./api');   // 옮긴 API(읽기 · 쓰기)

const TYPES = { '.html': 'text/html; charset=utf-8', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.gif': 'image/gif', '.webp': 'image/webp',
  '.css': 'text/css', '.js': 'application/javascript', '.json': 'application/json; charset=utf-8', '.md': 'text/plain; charset=utf-8', '.csv': 'text/plain; charset=utf-8',
  '.gs': 'text/plain; charset=utf-8', '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.pdf': 'application/pdf', '.txt': 'text/plain; charset=utf-8' };

// 다른 사이트에서 읽기 막기(2026-11-13 점검 S2): 예전에는 모든 응답에 Access-Control-Allow-Origin: *를 붙여, 로그인한 PC에서 아무 사이트나 API 응답을 읽을 수 있었다.
//  화면은 같은 서버에서 열려 이 머리글이 필요 없고, Figma 플러그인(iframe, Origin 'null')에만 'null'을 돌려준다
function send(res, code, type, body, extra) {
  if (res.headersSent) return;
  const cors = res._acao ? { 'Access-Control-Allow-Origin': res._acao, 'Access-Control-Allow-Headers': 'Content-Type, X-WB-Key, X-WB-Id, X-WB-Nonce, X-WB-Sig', 'Access-Control-Allow-Methods': 'GET, POST, OPTIONS', 'Access-Control-Expose-Headers': 'X-WB-Sig' } : {};
  const h = Object.assign({ 'Content-Type': type, 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' }, cors, extra || {});
  // 다른 사이트가 Workbench 화면을 끼워 넣어 누르게 하지 못하게(2026-12-23 보안 점검 7번 F1 · F6). 플러그인 허용 화면은 어디에도 끼워 넣지 못한다
  if (/^(text\/html|image\/svg)/.test(type)) { const fa = "frame-ancestors " + (res._noframe ? "'none'" : "'self'"); h['Content-Security-Policy'] = h['Content-Security-Policy'] ? h['Content-Security-Policy'] + '; ' + fa : fa; h['X-Frame-Options'] = res._noframe ? 'DENY' : 'SAMEORIGIN'; }
  // 플러그인에게 「진짜 이 PC의 Workbench」임을 보인다(F7): 플러그인이 보낸 한 번 쓰는 값 + 상태 + 내용을 연결 키로 서명
  if (res._sig) h['X-WB-Sig'] = hmac(res._sig.key, 'res|' + res._sig.nonce + '|' + code + '|' + crypto.createHash('sha256').update(body == null ? '' : body).digest('hex'));
  res.writeHead(code, h);
  res.end(body);
}
const sendJson = (res, code, obj) => send(res, code, 'application/json; charset=utf-8', JSON.stringify(obj));
const redirect = (res, to) => send(res, 302, 'text/plain', '', { Location: to });
function readRaw(req, max) {
  return new Promise((ok, no) => { const b = []; let n = 0; req.on('data', (d) => { n += d.length; if (max && n > max) { no(new Error('too large')); req.destroy(); return; } b.push(d); }); req.on('end', () => ok(Buffer.concat(b))); req.on('error', no); });
}
async function readBody(req) { return (await readRaw(req)).toString('utf8').replace(/^﻿/, ''); }
async function bodyJson(req) { const t = (await readBody(req)).trim(); if (!t) return {}; try { return JSON.parse(t); } catch (e) { throw new Error('잘못된 요청 형식입니다.'); } }

// 정적 파일: 기존 서버와 같은 규칙. 폴더 이름 없는 요청은 pages/를 먼저 본다(/Work.html → pages/Work.html), 루트 밖 · 숨김 데이터는 내보내지 않는다
function serveStatic(res, rel) {
  if (rel === '') rel = 'Common_UX_Guide.html';
  if (/(^|\/)\.\.(\/|$)/.test(rel) || rel.includes('\0')) return send(res, 404, 'text/plain', 'not found');
  // 윈도우 짧은 이름(8.3, 예: HISTOR~1 = .history, GIT~1 = .git)으로 아래 숨김 데이터 막기를 비켜 가지 못하게 「~」가 든 경로는 내보내지 않는다(2026-12-04 점검)
  if (rel.includes('~')) return send(res, 404, 'text/plain', 'not found');
  let f = path.join(C.root, rel);
  if (!rel.includes('/')) { const pf = path.join(C.root, 'pages', rel); if (fs.existsSync(pf) && fs.statSync(pf).isFile()) f = pf; }
  if (!path.resolve(f).startsWith(C.root + path.sep)) return send(res, 404, 'text/plain', 'not found');
  // 한 번 더: 실제로 열 파일의 위치로 숨김 데이터인지 본다(대소문자 무시)
  const relN = path.relative(C.root, path.resolve(f)).replace(/\\/g, '/').toLowerCase();
  if (/^(\.git|\.claude|node_modules|figma_plugin)(\/|$)/.test(relN) || /^\.history\/(config|accounts|\.git)(\/|$)/.test(relN) || /^\.history\/teams\/[^/]+\/config(\/|$)/.test(relN)) return send(res, 404, 'text/plain', 'not found');
  // workbench는 화면이 읽는 것만(2026-12-24, 보안 점검 8번 F16): 다른 팀 일정 사본(.sheet_cache) · 감시 기록(.agent.log) · 작업 목록이 메뉴 · 팀 권한 없이 열렸다
  if (/^workbench(\/|$)/.test(relN) && !/^workbench\/(\.(update|plan_usage)\.json|\.launch_progress\.js|(req_images|job_files)\/.+)$/.test(relN)) return send(res, 404, 'text/plain', 'not found');
  // .history는 화면이 바로 읽는 폴더만 내보낸다(2026-12-22 보안 점검 5번 F16 · F50): 사용량 · 메시지 · 메모 · 변경 이력 등은 권한을 보는 API로만 준다.
  //  충돌 사본(conflicts/kept)에는 계정 · 시트 연결 파일의 사본도 들어갈 수 있다
  if (/^\.history(\/|$)/.test(relN) && !/^\.history\/(teams\/[^/]+\/)?(guides|minutes|prototypes|attach|shots)\//.test(relN)) return send(res, 404, 'text/plain', 'not found');
  // 공유된 폴더 안의 링크를 따라 이 폴더 밖 파일을 읽지 않는다
  if (/^(\.history|projects|prototypes)\//.test(relN)) { let ok = false; try { ok = path.relative(fs.realpathSync(C.root), fs.realpathSync(f)).replace(/\\/g, '/').toLowerCase() === relN; } catch (e) {} if (!ok) return send(res, 404, 'text/plain', 'not found'); }
  fs.stat(f, (err, st) => {
    if (err || !st.isFile()) return send(res, 404, 'text/plain', 'not found');
    // 업로드 · 공유된 HTML · SVG(첨부, 문서 폴더의 파일)는 Workbench 주소에서 그대로 열리면 그 안의 스크립트가 로그인한 사람 권한으로 API를
    //  부를 수 있다(2026-12-04 점검) → 스크립트를 막는 샌드박스로 연다. 프로토타입은 빼다: 샌드박스(따로 된 출처)에서는 자기 화면 파일(screens/)을
    //  불러오는 것을 브라우저가 막아 화면이 비었다. 프로토타입은 팀 PC의 Claude가 만든 것만 들어온다
    //  프로토타입도(2026-12-17 보안 점검 F5): 깃으로 다른 PC의 것이 들어온다. 화면에서는 Prototype.html · ProtoView.html이 내용을 읽어 샌드박스 iframe으로 열고
    //  화면 파일을 대신 읽어 준다(protoframe.js) → 파일 주소를 바로 열 때는 스크립트를 막는다
    const ext = path.extname(f).toLowerCase(), shared = /^(\.history|projects|prototypes|workbench)\//.test(relN);   // workbench: 올린 참고 파일(보안 점검 6번 F1)
    const extra = shared && (ext === '.html' || ext === '.htm' || ext === '.svg') ? { 'Content-Security-Policy': 'sandbox' } : {};
    fs.readFile(f, (e2, buf) => e2 ? send(res, 500, 'text/plain', 'read error') : send(res, 200, TYPES[ext] || (ext === '.htm' ? TYPES['.html'] : 'application/octet-stream'), buf, extra));
  });
}

// ── Figma 플러그인 연결 키(2026-12-17 보안 점검 F4) ──
//  Origin 'null'은 아무 웹 페이지의 샌드박스 iframe도 보낼 수 있어 플러그인인지 알 수 없다 → PC마다 한 번 연결해 받은 키(X-WB-Key)가 맞을 때만 플러그인으로 본다.
//  연결: 플러그인이 코드(8자)를 만들어 POST /api/plugin/pair → 브라우저에서 PluginPair.html?code=…를 열어 사람이 [허용](같은 출처 · 로그인한 사람)
//   → 플러그인이 GET /api/plugin/pair?code=…로 키를 받아 Figma에 보관. 키 목록은 이 PC 설정 폴더(plugin_keys.json)에만 있다
const crypto = require('crypto');
const PAIR = new Map();   // 코드 → { at, key } (10분)
const pairFile = () => path.join(C.setupDir, 'plugin_keys.json');
function pluginKeyOk(k) {
  k = String(k || ''); if (k.length < 32) return false;
  const kb = Buffer.from(k);
  return core.arr((core.readJson(pairFile()) || {}).keys).some((x) => { const b = Buffer.from(String(x && x.key || '')); return b.length === kb.length && crypto.timingSafeEqual(b, kb); });
}
const hmac = (key, s) => crypto.createHmac('sha256', String(key)).update(s).digest('hex');
/* 서명한 요청(2026-12-23 보안 점검 7번 F7): 예전 플러그인은 키를 그대로 보내, Workbench가 꺼진 사이 8765를 잡은 다른 프로그램이 키를 받고 서버인 척 작업을 시킬 수 있었다.
   새 플러그인은 키 대신 X-WB-Id(키의 해시 앞 16자) · X-WB-Nonce(시각.무작위, 한 번만) · X-WB-Sig(서명)를 보내고, 서버의 답에 맞는 서명이 있을 때만 믿는다.
   예전 플러그인(X-WB-Key)도 받는다 - Figma에서 플러그인을 다시 켜면 새것이 된다 */
const NONCE = new Map();
function pluginSigOk(req, res) {
  const id = String(req.headers['x-wb-id'] || ''), nonce = String(req.headers['x-wb-nonce'] || ''), sig = String(req.headers['x-wb-sig'] || '');
  if (!/^[0-9a-f]{16}$/.test(id) || !/^\d{13}\.[0-9a-f]{32}$/.test(nonce) || !/^[0-9a-f]{64}$/.test(sig)) return false;
  const k = core.arr((core.readJson(pairFile()) || {}).keys).map((x) => String(x && x.key || '')).find((x) => x.length >= 32 && crypto.createHash('sha256').update(x).digest('hex').slice(0, 16) === id);
  if (!k || !crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(hmac(k, 'req|' + nonce + '|' + req.method + '|' + req.url)))) return false;
  const now = Date.now(); for (const [n, t] of NONCE) if (now - t > 300000) NONCE.delete(n);
  if (Math.abs(now - parseInt(nonce, 10)) > 120000 || NONCE.has(nonce)) return false;
  NONCE.set(nonce, now); res._sig = { key: k, nonce }; return true;
}
function pairGc() { for (const [c, v] of PAIR) if (Date.now() - v.at > 10 * 60000) PAIR.delete(c); }

// 메뉴별 API(읽기 권한 확인) · 쓰기 API(쓰기 권한 확인) — 기존 서버의 $api · $wmap과 같게
const API_MENU = { '/api/usage': 'usage', '/api/prototypes': 'proto', '/api/accounts': 'accounts', '/api/sheet': 'plan', '/api/sheet/data': 'plan', '/api/minutes': 'plan',
  '/api/plan/files': 'plan', '/api/projsum': 'projects', '/api/guides/gitlog': 'guide', '/api/guides/gitfile': 'guide' };
const API_WRITE = { '/api/requests': ['workbench', 'history', 'guide', 'plan'], '/api/answers': ['workbench', 'history'], '/api/attach': ['workbench'], '/api/projects': ['workbench'], '/api/catalog': ['workbench'],
  '/api/shots': ['workbench'], '/api/figma': ['workbench'], '/api/upload': ['guide'], '/api/prototypes': ['proto'], '/api/sheet': ['plan'], '/api/minutes': ['plan'], '/api/worklogs': ['plan'], '/api/transfer': ['workbench'] };

// 본문에 팀을 적어 보내는 등록(작업 · 요청 · 변경 이력): 없는 팀은 누구든, 화면에서는 소속 팀이 아니면 받지 않는다(2026-12-24, 보안 점검 8번 F26)
function teamOk(p, browser, b) {
  const t = b && typeof b.team === 'string' ? b.team : ''; if (!t || !/^\/api\/(jobs|requests|history)$/.test(p)) return b;
  if (!core.teamIds().includes(t)) throw new Error('팀을 찾지 못했습니다: ' + t);
  if (browser && core.authRequired() && !core.myTeams().map(String).includes(t)) throw new Error('소속된 팀에만 등록할 수 있습니다.');
  return b;
}
async function handle(req, res) {
  if (!(await peer.mine(req.socket))) return send(res, 403, 'text/plain; charset=utf-8', '이 PC의 다른 계정에서 온 요청은 받지 않습니다.');
  let u; try { u = new URL(req.url, 'http://localhost'); } catch (e) { return send(res, 400, 'text/plain', 'bad url'); }
  let p; try { p = decodeURIComponent(u.pathname); } catch (e) { p = u.pathname; }
  // 경로 우회 막기(2026-11-13 점검 S1): `\` · 겹친 `/` · 대소문자(윈도우 파일은 대소문자를 가리지 않음)로 `/.History/accounts` · `//.history/config` · `%5C`가
  //  아래 검사를 피해 계정 · 설정 파일이 열렸다 → 한 모양으로 맞춘 뒤 검사한다. 윈도우가 무시하는 끝의 점 · 공백, 스트림 이름(`:`)이 붙은 칸도 막는다
  p = p.replace(/\\/g, '/').replace(/\/{2,}/g, '/');
  // `.` 칸 없애기(2026-12-08 점검): `/.history/.%2Fteams/{팀}/…`(디코드하면 `/./teams`)이 아래 팀 소속 검사 정규식을 비켜 갔다
  if (!p.startsWith('/api/')) { p = p.split('/').filter((s, i) => i === 0 || s !== '.').join('/') || '/'; }
  // Host 확인(2026-12-08 점검, DNS rebinding): 이 PC 주소가 아닌 이름(공격 사이트가 자기 도메인을 127.0.0.1로 다시 푼 것)으로 온 요청은
  //  같은 출처로 보여 로그인한 사람 권한으로 모든 GET을 읽을 수 있었다(로그인이 쿠키가 아니라 PC 단위)
  const host = String(req.headers.host || '').toLowerCase();
  if (host && !/^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/.test(host)) return send(res, 403, 'text/plain', 'forbidden host');
  if (!p.startsWith('/api/') && p.split('/').some((s) => s !== '.' && s !== '..' && (/[. ]$/.test(s) || s.includes(':')))) return send(res, 404, 'text/plain', 'not found');
  if (!p.startsWith('/api/') && p.includes('~')) return send(res, 404, 'text/plain', 'not found');   // 짧은 이름(8.3) 막기 — 팀 폴더 확인보다 먼저
  const pl = p.toLowerCase();
  // Origin 'null' = Figma 플러그인. 그런데 아무 웹 페이지의 샌드박스 iframe도 같은 값을 보낼 수 있어(2026-12-04 점검), 플러그인이 쓰는 API만 받는다.
  //  플러그인(figma_plugin/ui.html)이 부르는 것: projects · setup(읽기), jobs · jobs/wait · shots · transfer · catalog. 그 밖(계정 · 초기화 · 문서 등)은 막고, 정적 파일은 읽을 수 없게(ACAO 없음)
  if (String(req.headers.origin) === 'null') {
    const PLUGIN_GET = ['/api/plugin/hello', '/api/projects', '/api/setup', '/api/jobs', '/api/jobs/wait', '/api/transfer', '/api/catalog'], PLUGIN_POST = ['/api/jobs', '/api/shots', '/api/transfer', '/api/catalog'];
    if (p.startsWith('/api/')) {
      const ok = p === '/api/plugin/pair' || (req.method === 'OPTIONS' ? PLUGIN_POST.includes(p) || PLUGIN_GET.includes(p) : req.method === 'POST' ? PLUGIN_POST.includes(p) : PLUGIN_GET.includes(p));
      if (!ok) return sendJson(res, 403, { error: '허용되지 않은 요청입니다.' });
      res._acao = 'null';
      // 연결 키가 맞아야 플러그인(F4). 사전 확인(OPTIONS)에는 키가 실리지 않는다
      if (req.method !== 'OPTIONS' && p !== '/api/plugin/pair' && !(req.headers['x-wb-sig'] ? pluginSigOk(req, res) : pluginKeyOk(req.headers['x-wb-key']))) return sendJson(res, 401, { error: 'Figma 플러그인 연결이 필요합니다.', pair: true });
    }
  }
  const q = u.searchParams, M = req.method;
  if (pl === '/pluginpair.html' || pl === '/pages/pluginpair.html') res._noframe = true;
  if (p === '/api/plugin/hello' && M === 'GET' && res._sig) return sendJson(res, 200, { ok: true });   // 플러그인이 올리기 전에 서버를 확인
  if (M === 'OPTIONS') return send(res, 204, 'text/plain', '');
  // 플러그인 연결(F4): 코드 올리기 · 키 받기는 플러그인(Origin null)만, 허용은 이 서버에서 연 화면(로그인한 사람)만
  if (p === '/api/plugin/pair' && String(req.headers.origin) === 'null') {
    pairGc();
    if (M === 'POST') {
      const b = await bodyJson(req).catch(() => ({})), code = String(b.code || '');
      if (!/^[A-Z0-9]{8}$/.test(code)) return sendJson(res, 400, { error: '연결 코드가 잘못되었습니다.' });
      if (PAIR.size >= 20) PAIR.delete(PAIR.keys().next().value);
      if (!PAIR.has(code)) PAIR.set(code, { at: Date.now() });
      return sendJson(res, 200, { ok: true });
    }
    const e = PAIR.get(String(q.get('code') || ''));
    if (!e) return sendJson(res, 200, { gone: true });
    if (!e.key) return sendJson(res, 200, { wait: true });
    PAIR.delete(String(q.get('code'))); return sendJson(res, 200, { key: e.key });
  }
  // Figma 플러그인(iframe)은 Origin이 'null'로 온다 → 플러그인이 마지막으로 닿은 시각(자동 캡처 · 시작 안내 4단계)
  if (String(req.headers.origin) === 'null' && p.startsWith('/api/')) C.pluginSeen = Date.now();
  // 쓰기(POST)는 이 서버에서 연 페이지 · Figma 플러그인(Origin null) · Origin 없는 호출(Claude · curl)만
  if (M === 'POST' && p.startsWith('/api/')) { const o = String(req.headers.origin || ''); if (o && o !== 'null' && o !== `http://localhost:${C.port}`) return sendJson(res, 403, { error: '허용되지 않은 요청입니다(다른 사이트).' }); }
  if (p === '/api/node') return sendJson(res, 200, { ok: true, server: 'node', node: process.version, port: C.port, root: C.root, readonly: C.readonly, setupDir: C.setupDir });

  // ── 로그인 · 메뉴 권한(기존 서버 순서 그대로) ──
  if (/^\/(\.git|\.claude|node_modules)(\/|$)/.test(pl) || /^\/\.history\/(config|accounts|\.git)(\/|$)/.test(pl)) return send(res, 404, 'text/plain', 'not found');
  if (p === '/api/me' && M === 'GET') return sendJson(res, 200, core.meInfo());
  if (p === '/api/login' && M === 'POST') {
    const b = await bodyJson(req); const a = core.readAccount(b.id);
    if (!a || !core.testPw(a, b.pw)) { await new Promise((r) => setTimeout(r, 600)); return sendJson(res, 400, { error: '아이디 또는 비밀번호가 맞지 않습니다.' }); }
    // 2026-12-04: 비밀번호가 맞는데 사용 중지면 그렇다고 알린다(예전에는 「비밀번호가 맞지 않습니다」라 비밀번호만 다시 쳤다)
    if (a.active === false) return sendJson(res, 400, { error: '사용 중지된 계정입니다 - 최고관리자에게 문의하세요.' });
    if (C.readonly) return sendJson(res, 400, { error: '읽기 전용 PC라 로그인 상태를 저장하지 않습니다(비밀번호 확인은 맞음).' });
    core.writeLogin(a); return sendJson(res, 200, core.meInfo());
  }
  if (p === '/api/logout' && M === 'POST') { if (!C.readonly) core.writeLogin(null); return sendJson(res, 200, { ok: true }); }
  // 지금 보는 팀 바꾸기(이 PC만, 소속 팀만)
  if (p === '/api/me/team' && M === 'POST') {
    if (core.authRequired() && !core.currentUser()) return sendJson(res, 401, { error: '로그인이 필요합니다.', login: true });
    const b = await bodyJson(req);
    try { if (C.readonly) throw new Error('읽기 전용 PC입니다.'); core.setMyTeam(String(b.team || '')); } catch (e) { return sendJson(res, 400, { error: e.message }); }
    return sendJson(res, 200, core.meInfo());
  }
  const browser = core.isBrowser(req);
  // 요청의 팀: 화면 = 이 PC에서 고른 팀, Claude · curl은 ?team=
  let tctx = core.currentTeam(); const qTeam = String(q.get('team') || '');
  if (qTeam && core.teamIds().includes(qTeam) && (!browser || !core.authRequired() || core.myTeams().includes(qTeam))) tctx = qTeam;
  const T = core.teamCtx(tctx);
  // 2026-12-04: 화면이 보던 팀(X-WB-Team, common.js)과 이 PC의 지금 팀이 다르면(다른 탭에서 팀을 바꿈) 쓰기를 막는다 - 팀 A 화면에서 한 일이 팀 B에 저장되지 않게.
  //  팀과 상관없는 것(탭 신호 · 로그인 · 팀 바꾸기 · 계정 · 업데이트 · 알림 읽음 등)과 ?team=을 붙인 호출은 그대로
  const hTeam = String(req.headers['x-wb-team'] || '');
  if (M === 'POST' && browser && hTeam && !qTeam && p.startsWith('/api/') && hTeam !== core.currentTeam() &&
    !/^\/api\/(alive|bye|login|logout|me\/team|me\/password|accounts|teamprojects|update|agent\/hold|setup(\/launch)?|figma)$/.test(p))
    return sendJson(res, 409, { error: '다른 탭에서 보는 팀을 바꿔 이 화면의 팀과 다릅니다. 새로고침한 뒤 다시 해 주세요.', teamChanged: true });
  if (/^\/\.history\/teams\/[^/]+\/config(\/|$)/.test(pl)) return send(res, 404, 'text/plain', 'not found');
  let m = /^\/\.history\/teams\/([^/]+)\//i.exec(p);
  if (browser && core.authRequired() && m && !core.myTeams().map((x) => String(x).toLowerCase()).includes(m[1].toLowerCase())) return send(res, 404, 'text/plain', 'not found');
  m = /^\/\.history\/(guides|minutes)(\/.*)?$/i.exec(p);
  if (m) m[1] = m[1].toLowerCase();
  if (browser && T.team !== 'cureca' && m) p = `/.history/teams/${T.team}/${m[1]}${m[2] || ''}`;
  if (p === '/start' && core.authRequired()) {
    const mi = core.meInfo(); let to = '/Login.html';
    if (mi.user) { to = '/' + mi.first; if (!core.readSetup().done && mi.allowed.includes('setup')) to = '/Setup.html'; }
    return redirect(res, to);
  }
  if ((browser || p.startsWith('/api/accounts') || p === '/api/me/password') && core.authRequired()) {
    const rel0 = p.replace(/^\/+/, '') || 'Common_UX_Guide.html';
    // 윈도우 · 맥은 파일 이름의 대소문자를 가리지 않는다 → 소문자로, pages/를 떼고 견준다(보안 점검 8번 F17: /Prototypes/…가 메뉴 권한을 비켜 갔다)
    const relL = rel0.toLowerCase().replace(/^pages\//, ''), isProto = /^(\.history\/)?prototypes\//.test(relL);
    const open = ['Login.html', 'appnav.css', 'appnav.js', 'VERSION'].includes(rel0) || ['/api/alive', '/api/bye'].includes(p) || (p === '/api/setup/launch' && core.needSync()) ||
      (/\.(css|js|png|jpe?g|svg|ico|woff2?)$/i.test(rel0) && !isProto);   // 팀에 공유한 프로토타입도 프로토타입 메뉴 권한으로(2026-11-30)
    if (!open) {
      const usr = core.currentUser();
      if (!usr) { if (p.startsWith('/api/')) return sendJson(res, 401, { error: '로그인이 필요합니다.', login: true }); return redirect(res, '/Login.html?next=' + encodeURIComponent(u.pathname + u.search)); }
      const allowed = core.userMenus(usr); let need = null;
      for (const mm of core.MENUS) { if (mm.pages.some((x) => x.toLowerCase() === relL) || (mm.key === 'proto' && isProto)) { need = mm.key; break; } }
      if (API_MENU[p]) need = API_MENU[p];
      if (need && !allowed.includes(need)) { if (p.startsWith('/api/')) return sendJson(res, 403, { error: '이 메뉴를 쓸 권한이 없습니다.' }); return redirect(res, '/' + core.meInfo().first); }
      if (M === 'POST' && browser && API_WRITE[p] && !core.canWrite(req, API_WRITE[p])) return sendJson(res, 403, { error: core.roMsg(API_WRITE[p][0]) });
    }
  }
  // 계정을 쓰지 않는 곳: 시작 안내를 마쳤으면 홈(2026-12-15, 예전 UX 문서), 아니면 시작 안내
  if (p === '/start') return redirect(res, core.readSetup().done ? '/Home.html' : '/Setup.html');
  // 플러그인 연결 허용(F4): PluginPair.html의 [허용]. 같은 출처 화면에서만(위 POST Origin 확인), Figma Workbench 쓰기 권한이 있는 사람만
  if (p === '/api/plugin/pair/check' && M === 'GET') { pairGc(); return sendJson(res, 200, { pending: PAIR.has(String(q.get('code') || '')) }); }
  if (p === '/api/plugin/pair/approve' && M === 'POST') {
    if (!browser) return sendJson(res, 403, { error: '화면에서만 허용할 수 있습니다.' });
    if (!core.canWrite(req, ['workbench'])) return sendJson(res, 403, { error: core.roMsg('workbench') });
    pairGc();
    const b = await bodyJson(req), code = String(b.code || ''), e = PAIR.get(code);
    if (!e) return sendJson(res, 400, { error: '이 연결 코드를 찾지 못했습니다(10분이 지났거나 이미 연결됨). Figma 플러그인에서 다시 눌러 주세요.' });
    if (!e.key) {
      const key = crypto.randomBytes(24).toString('hex'), usr = core.currentUser();
      const keys = core.arr((core.readJson(pairFile()) || {}).keys).concat([{ key, at: core.now(), by: usr ? String(usr.name || usr.id || '') : '' }]).slice(-20);
      core.writeJson(pairFile(), { keys }); e.key = key;
    }
    return sendJson(res, 200, { ok: true });
  }
  if (p.startsWith('/api/')) {
    const h = apis.find(p, M);
    if (!h) return sendJson(res, 501, { error: '아직 Node 서버로 옮기지 않은 기능입니다: ' + M + ' ' + p });
    if (M === 'POST' && C.readonly && !h.readSafe) return sendJson(res, 403, { error: '읽기 전용 PC(--readonly)라 바꾸는 요청은 받지 않습니다.' });
    try { const out = await h.fn({ req, res, q, T, body: M === 'POST' ? async () => teamOk(p, browser, await bodyJson(req)) : null, raw: (max) => readRaw(req, max), browser, qTeam, send, sendJson });
      if (out !== undefined && !res.headersSent) sendJson(res, 200, out); }
    catch (e) { if (!res.headersSent) sendJson(res, 400, { error: e.message }); }
    return;
  }
  return serveStatic(res, p.replace(/^\/+/, ''));
}

/* 실행 스크립트가 준 값(UXAI_LAUNCH)을 이 PC 설정 폴더(다른 계정은 못 쓰는 곳)에 적어 「내가 띄운 서버가 포트를 잡았다」는 것을 알린다(2026-12-22 보안 점검 5번 F52 ~ F54):
   예전에는 8765에서 정해진 글자만 답하면 Workbench로 보고 브라우저를 열어, 같은 PC의 다른 계정이 가짜 로그인 화면을 띄울 수 있었다 */
function launched() {
  const v = String(process.env.UXAI_LAUNCH || ''); if (!/^[A-Za-z0-9-]{16,64}$/.test(v)) return;
  const t = () => { if (!server6.listening && !no6) return void setTimeout(t, 100);   // ::1까지 잡아야 준비된 것
    try { fs.mkdirSync(C.setupDir, { recursive: true }); fs.writeFileSync(path.join(C.setupDir, 'server_ready.txt'), v, 'utf8'); } catch (e) {} }; t();
}
const server = http.createServer((req, res) => { handle(req, res).catch((e) => { try { sendJson(res, 400, { error: e.message }); } catch (x) {} }); });
// 켜 둔 채 업데이트로 다시 띄운 서버(UXAI_RESTART, selfupdate.js)는 예전 서버가 포트를 놓을 때까지 0.25초마다 최대 20초 다시 시도한다
let portTries = 0;
server.on('error', (e) => { if (e.code === 'EADDRINUSE' && process.env.UXAI_RESTART && portTries++ < 80) { setTimeout(() => { server.listen(C.port, '127.0.0.1'); if (!server6.listening) try { server6.listen(C.port, '::1'); } catch (x) {} }, 250); return; } console.error(e.code === 'EADDRINUSE' ? `  포트 ${C.port}를 이미 다른 프로그램이 쓰고 있습니다.` : '  서버 오류: ' + e.message); process.exit(1);});
// 브라우저가 응답 도중 끊어도 서버는 계속(그 연결만 닫힌다)
server.on('clientError', (err, sock) => { try { sock.destroy(); } catch (e) {} });
// 내 PC 안에서만(127.0.0.1). localhost가 IPv6(::1)로 먼저 풀리는 브라우저 · 도구도 바로 닿게 ::1에도 같은 서버를 연다(없으면 그냥 넘어감)
const server6 = http.createServer((req, res) => { handle(req, res).catch((e) => { try { sendJson(res, 400, { error: e.message }); } catch (x) {} }); });
/* ::1을 다른 프로그램이 먼저 잡고 있으면 localhost로 연 브라우저가 그쪽으로 붙어, 로그인 비밀번호 · 토큰이 넘어갈 수 있다(2026-12-22 보안 점검 5번 F56)
   → IPv4와 같게 잠깐(5초) 다시 해 보고 안 되면 알리고 끝낸다. IPv6가 없는 PC(다른 오류)는 그냥 넘어간다 */
let port6Tries = 0, no6 = false;
server6.on('error', (e) => {
  if (e.code !== 'EADDRINUSE') { no6 = true; return; }
  if (port6Tries++ < (process.env.UXAI_RESTART ? 80 : 20)) { setTimeout(() => { if (!server6.listening) try { server6.listen(C.port, '::1'); } catch (x) {} }, 250); return; }
  // 정말 다른 프로그램이 받고 있을 때만 끝낸다(까닭 없이 못 여는 PC가 있어, 붙어 보고 받는 것이 없으면 그냥 넘어간다)
  const s = require('net').connect({ port: C.port, host: '::1', timeout: 1500 });
  s.on('connect', () => { s.destroy(); console.error(`  포트 ${C.port}(IPv6 localhost)를 이미 다른 프로그램이 쓰고 있어 끝냅니다. 그 프로그램을 끄고 다시 실행하세요.`); process.exit(1); });
  s.on('error', () => { no6 = true; }); s.on('timeout', () => { s.destroy(); no6 = true; });
});
server6.on('clientError', (err, sock) => { try { sock.destroy(); } catch (e) {} });
server6.listen(C.port, '::1');
server.listen(C.port, '127.0.0.1', () => {
  peer.start(C.port, (s) => console.log(`  [${core.now().slice(0, 19).replace('T', ' ')}] ${s}`));   // 다른 계정 요청 막기(보안 점검 7번 F3)
  launched();
  console.log(`\n  UX AI TEST Workbench (Node ${process.version}) — http://localhost:${C.port}/`);
  console.log(`  데이터 폴더: ${C.root}${C.readonly ? '  (읽기 전용: 쓰기 · 깃 동기화 · 감시 꺼짐)' : ''}`);
  console.log(`  PC별 설정: ${C.setupFile}\n`);
  require('./background')(apis.helpers);   // 켤 때 할 일 · 깃 동기화 · 감시 자동 시작 · 탭 닫힘 끄기(--readonly면 안 함)
});
