// 공통: 경로 · 파일 읽기 · PC별 설정(setup.json) · 계정 · 메뉴 권한 · 팀 · 요청마다의 팀 위치
//  기존 guide_server.ps1의 같은 이름 함수와 똑같이 동작하게 옮긴다(옮긴 함수 이름을 주석에 적는다)
'use strict';
const fs = require('fs');
const path = require('path');
const os = require('os');
const crypto = require('crypto');

const C = {};   // 서버 설정: main.js가 init으로 채운다 { root, port, readonly, setupDir }
function init(o) {
  Object.assign(C, o);
  const R = C.root;
  C.isMac = process.platform === 'darwin';
  C.demo = fs.existsSync(path.join(R, 'workbench', 'demo.flag'));   // DEMO-ONLY 체험판(tools/release.ps1 -Demo): 깃 동기화 · 깃허브 연결 없음. 「DEMO-ONLY」 줄은 배포(release.ps1)에서 뺀다
  C.setupDir = o.setupDir || (C.isMac ? path.join(os.homedir(), 'Library', 'Application Support', 'UX_AI_TEST_Workbench')
    : path.join(process.env.LOCALAPPDATA || path.join(os.homedir(), 'AppData', 'Local'), 'UX_AI_TEST_Workbench'));
  C.setupFile = path.join(C.setupDir, 'setup.json');
  C.reqFile = path.join(R, 'workbench', 'edit_requests.json');
  C.jobFile = path.join(R, 'workbench', 'jobs.json');
  C.projRoot = path.join(R, 'projects');
  C.protoRoot = path.join(R, 'prototypes');
  C.histDir = path.join(R, '.history');
  C.histEntries = path.join(C.histDir, 'entries');
  C.histUsage = path.join(C.histDir, 'usage');
  C.acctDir = path.join(C.histDir, 'accounts');
  C.teamsFile = path.join(C.histDir, 'config', 'teams.json');
  C.syncStat = path.join(R, 'workbench', '.history_sync.json');
  // PC 이름: 윈도우는 기존 서버([Environment]::MachineName)와 같게 대문자 NetBIOS 이름(COMPUTERNAME). 이력 · 사용량 기록에 남는다
  C.pcName = (process.platform === 'win32' && process.env.COMPUTERNAME) || os.hostname();
  C.pcSlug = C.pcName.toLowerCase().replace(/[^a-z0-9-]/g, '-');
  return C;
}

// ── 파일 ──
function readText(f) { try { return fs.readFileSync(f, 'utf8').replace(/^﻿/, ''); } catch (e) { return null; } }
// 요청 · 작업 목록(2026-12-04 점검): 읽기가 잠깐 실패(OneDrive · 백신 잠금, 반쯤 쓴 파일)하면 예전에는 빈 목록으로 보고 새 항목 하나만 남긴 채 덮어써
//  목록이 통째로 날아갈 수 있었다. 파일이 있는데 읽거나 풀지 못하면 잠깐씩 세 번 다시 읽고, 그래도 안 되면 그 파일을 .bad-{시각}으로 남기고 오류를 낸다(덮어쓰지 않게)
const STRICT = () => [C.reqFile, C.jobFile].filter(Boolean).map((x) => path.resolve(x).toLowerCase());
const nap = (ms) => { try { Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms); } catch (e) {} };
// 깨진 채로 그대로인 파일(같은 수정 시각 · 크기)은 다시 기다리거나 .bad 사본을 또 만들지 않는다(2026-12-08 점검: 400ms · 3초마다 읽는 곳이 있어
//  깨진 jobs.json 하나로 매번 약 200ms씩 서버가 멈추고 .bad 파일이 끝없이 쌓였다)
const badSeen = new Map();
function readJson(f) {
  const strict = STRICT().includes(path.resolve(f).toLowerCase());
  let sig = ''; if (strict) { try { const s = fs.statSync(f); sig = s.mtimeMs + ':' + s.size; } catch (e) {} }
  const known = strict && sig && badSeen.get(f) === sig;
  for (let i = 0; ; i++) {
    let t = null, err = null;
    try { t = fs.readFileSync(f, 'utf8').replace(/^﻿/, ''); } catch (e) { if (e.code === 'ENOENT') return null; err = e; }
    if (t != null) { if (!t.trim()) return null; try { return JSON.parse(t); } catch (e) { err = e; } }   // 빈 파일은 잃을 것이 없으니 없는 것으로
    if (!strict) return null;
    if (i < 3 && !known) { nap(60); continue; }
    if (!known) { try { fs.copyFileSync(f, f + '.bad-' + Date.now()); } catch (e) {} if (sig) badSeen.set(f, sig); }
    throw new Error(`${path.basename(f)}를 읽지 못했습니다(${err && err.code ? err.code : '형식 오류'}). 잠시 뒤 다시 해 주세요.`);
  }
}
function exists(f) { try { fs.accessSync(f); return true; } catch (e) { return false; } }
/* 깃으로 받은 폴더(.history)에 든 링크를 따라가지 않기(2026-12-22 보안 점검 5번). 동기화가 링크를 만들지 않지만(sync.js SAFE), 읽고 쓰는 곳에서도 한 번 더 본다
   inHist: 있는 조상까지 올라가 본 실제 위치가 .history 안인지. plainIn: 거기에 더해 그 파일이 링크가 아닌지(아직 없는 파일은 됨) */
function inHist(p) {
  let root; try { root = fs.realpathSync(C.histDir); } catch (e) { return false; }
  let cur = path.resolve(p), tail = '';
  for (;;) {
    let there = false; try { fs.lstatSync(cur); there = true; } catch (e) {}
    if (there) { try { const r = path.relative(root, path.join(fs.realpathSync(cur), tail)); return !r.startsWith('..') && !path.isAbsolute(r); } catch (e) { return false; } }   // 있는데 실제 위치를 모름 = 끊긴 링크
    const up = path.dirname(cur); if (up === cur) return false; tail = path.join(path.basename(cur), tail); cur = up;
  }
}
function plainIn(p) { try { if (!fs.lstatSync(p).isFile()) return false; } catch (e) { if (e.code !== 'ENOENT') return false; } return inHist(p); }
/* 시트 웹 앱 주소는 깃으로 공유하는 설정(sheet.json)에서 온다 - 저장할 때만이 아니라 부를 때마다 모양을 본다(보안 점검 5번 F30: 이 PC · 사내 주소로 요청을 보내게 할 수 있었다) */
const WEBAPP_RE = /^https:\/\/script\.google\.com\/(a\/macros\/[A-Za-z0-9.-]+|macros)\/s\/[A-Za-z0-9_-]+\/exec$/;
const okWebapp = (u) => WEBAPP_RE.test(String(u || ''));
/* Claude Code 경로로 받는 것(보안 점검 5번 F38 · F42 ~ F44): 이름이 claude이고, 이 PC의 다른 계정이 파일을 놓을 수 없는 자리(내 폴더 · 프로그램 폴더)에 있는 파일만.
   서버는 이 PC의 다른 계정이 부른 요청을 가리지 못해, 아무 프로그램이나 적으면 Workbench를 켠 사람 권한으로 실행됐다 */
function okClaudePath(p) {
  p = String(p || ''); if (!path.isAbsolute(p) || /^[\\/]{2}/.test(p) || /[\0-\x1f"]/.test(p)) return false;
  if (!(C.isMac ? /^claude$/ : /^claude\.(exe|cmd|bat)$/i).test(path.basename(p))) return false;
  let rp; try { rp = fs.realpathSync(path.dirname(p)); } catch (e) { return false; }
  // 이 작업 폴더 안(올린 파일 · 공유로 받은 파일이 있는 곳)은 안 된다(보안 점검 6번 F3)
  try { const d = path.relative(fs.realpathSync(C.root), rp); if (!d.startsWith('..') && !path.isAbsolute(d)) return false; } catch (e) { return false; }
  const E = process.env, roots = C.isMac ? [os.homedir(), '/usr/local', '/opt/homebrew', '/opt/local', '/Applications']
    : [os.homedir(), E.LOCALAPPDATA, E.APPDATA, E.ProgramFiles, E['ProgramFiles(x86)'], E.ProgramW6432];
  return roots.filter(Boolean).some((r) => { let x = r; try { x = fs.realpathSync(r); } catch (e) {} const d = path.relative(x, rp); return !d.startsWith('..') && !path.isAbsolute(d); });
}
function listJson(dir) { try { return fs.readdirSync(dir).filter((n) => n.toLowerCase().endsWith('.json')); } catch (e) { return []; } }
// 기존 서버의 Now: yyyy-MM-ddTHH:mm:ss+09:00(지역 시간)
function now() {
  const d = new Date(), p = (n) => String(n).padStart(2, '0'), off = -d.getTimezoneOffset(), s = off >= 0 ? '+' : '-', a = Math.abs(off);
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}${s}${p(Math.floor(a / 60))}:${p(a % 60)}`;
}

// 쓰기: UTF-8(BOM 없음). JSON은 들여쓰기 2칸(기존 서버의 ConvertTo-Json과 모양은 달라도 읽는 쪽은 같다)
// 임시 파일에 다 쓴 뒤 바꿔 넣는다(2026-12-04 점검: 쓰는 도중 끊기면 파일이 비거나 반쯤 남았다). 윈도우에서 바꿔 넣기가 잠깐 막히면 몇 번 다시, 끝내 안 되면 바로 쓴다
function writeText(f, t) {
  fs.mkdirSync(path.dirname(f), { recursive: true });
  // .history(깃으로 공유) 안에는 임시 파일을 두지 않는다 — 동기화가 그 순간 집어 올리지 않게 workbench/.wtmp에서 쓰고 옮긴다
  const rf = path.relative(C.histDir || '', f), inHist = C.histDir && rf && !rf.startsWith('..') && !path.isAbsolute(rf);
  const td = inHist ? path.join(C.root, 'workbench', '.wtmp') : path.dirname(f); if (inHist) fs.mkdirSync(td, { recursive: true });
  const tmp = path.join(td, path.basename(f) + '.tmp-' + process.pid + '-' + Math.random().toString(36).slice(2, 8));
  try { fs.writeFileSync(tmp, t, 'utf8'); } catch (e) { try { fs.rmSync(tmp, { force: true }); } catch (x) {} fs.writeFileSync(f, t, 'utf8'); return; }
  for (let i = 0; ; i++) {
    try { fs.renameSync(tmp, f); return; } catch (e) {
      if (i < 4 && /EPERM|EBUSY|EACCES/.test(e.code || '')) { nap(40); continue; }
      try { fs.rmSync(tmp, { force: true }); } catch (x) {} fs.writeFileSync(f, t, 'utf8'); return;
    }
  }
}
function writeJson(f, o) { writeText(f, JSON.stringify(o, null, 2)); }
function rmGlob(dir, test) { let n = 0; for (const x of (() => { try { return fs.readdirSync(dir); } catch (e) { return []; } })()) if (test(x)) { try { fs.rmSync(path.join(dir, x), { force: true, recursive: true }); n++; } catch (e) {} } return n; }
// 깃 동기화를 바로 하라는 신호(기존 서버의 SyncWant → .history_sync_now)
function syncWant() { try { writeText(path.join(C.root, 'workbench', '.history_sync_now'), now()); } catch (e) {} }

// ── PC별 설정(Read-Setup) ──
function readSetup() { return readJson(C.setupFile) || { done: false, user: '', figmaUrl: '', checks: {}, updatedAt: '' }; }

// ── 계정(Read-Accounts · Read-Account · Test-Pw) ──
//  .history/accounts/{id}.json — 비밀번호는 PBKDF2-SHA256(iter회, 32바이트, base64)
function readAccounts() { return listJson(C.acctDir).map((n) => readJson(path.join(C.acctDir, n))).filter((a) => a && a.id); }
function readAccount(id) {
  id = String(id || ''); if (!/^[A-Za-z0-9._-]{3,32}$/.test(id)) return null;
  return readJson(path.join(C.acctDir, id.toLowerCase() + '.json'));
}
function pwHash(pw, saltB64, iter) { return crypto.pbkdf2Sync(Buffer.from(String(pw), 'utf8'), Buffer.from(saltB64, 'base64'), iter, 32, 'sha256').toString('base64'); }
function testPw(a, pw) {
  if (!a || !a.salt || !a.hash) return false;
  const h = Buffer.from(pwHash(pw, String(a.salt), parseInt(a.iter, 10))), x = Buffer.from(String(a.hash));
  return h.length === x.length && crypto.timingSafeEqual(h, x);
}
function hasAccounts() { return listJson(C.acctDir).length > 0; }
function histReady() { if (listJson(C.histEntries).length) return true; const s = readJson(C.syncStat); return !!(s && s.ok); }
function authRequired() { return hasAccounts() || !histReady(); }
function needSync() { return !hasAccounts() && !histReady(); }
function currentUser() {
  const s = readSetup(); if (!s.login || !s.login.id) return null;
  const a = readAccount(s.login.id);
  if (!a || a.active === false || String(a.pwAt || '') !== String(s.login.pwAt || '')) return null;
  return a;
}

// 로그인 기록(Write-Login): 이 PC에 로그인한 계정(비밀번호가 바뀌면 다시 로그인). null이면 로그아웃
function writeLogin(a) {
  const s = readSetup();
  if (a) { s.login = { id: a.id, pwAt: a.pwAt === undefined ? null : a.pwAt, at: now() }; s.user = String(a.name || ''); } else delete s.login;
  writeJson(C.setupFile, s);
}
// 비밀번호 바꾸기(Set-Pw): 소금 16바이트 · PBKDF2-SHA256 100000회
function setPw(a, pw) { const salt = crypto.randomBytes(16).toString('base64'); a.salt = salt; a.iter = 100000; a.hash = pwHash(pw, salt, 100000); a.pwAt = now(); }
function saveAccount(a) { a.updatedAt = now(); writeJson(path.join(C.acctDir, String(a.id).toLowerCase() + '.json'), a); syncWant(); }
function saveTeams(items) { writeJson(C.teamsFile, { items }); syncWant(); }
function setMyTeam(tid) { if (!myTeams().includes(tid)) throw new Error('소속된 팀이 아닙니다.'); const s = readSetup(); s.team = tid; writeJson(C.setupFile, s); }
function meName() { const u = currentUser(); return u ? String(u.name || '') : String(readSetup().user || ''); }

// ── 메뉴 · 권한($Menus · User-Writes · User-Approves · User-Menus) ──
const MENUS = [
  { key: 'setup', label: '시작 안내', pages: ['Setup.html'], always: true },
  { key: 'plan', label: '일정/작업', pages: ['Work.html'], write: '일정(구글 시트) 칸 수정, 시트 연결 설정' },
  { key: 'guide', label: 'UX 문서', pages: ['Common_UX_Guide.html', 'UX_Guide.html'], write: '새 가이드 · 정의서 만들기, 항목 수정 요청, 연관 항목 찾기 · 반영 요청' },
  { key: 'workbench', label: 'Figma Workbench', pages: ['Figma_Workbench.html'], write: '수정 요청 등록 · 답하기 · 다시 진행, 캡처 · 목록 요청, 프로젝트 추가 · 작업 페이지 바꾸기' },
  // 프로젝트(2026-12-16): 팀 관리자(teams.json의 팀 managers)만 보는 메뉴 - 계정 관리의 메뉴 권한으로 고르지 않는다(managed)
  { key: 'projects', label: '관리', pages: ['Projects.html'], managed: true },
  { key: 'history', label: '변경 이력', pages: ['Change_History.html'], write: '보류 요청 다시 진행, Claude 질문에 답하기' },
  { key: 'usage', label: '사용량 통계', pages: ['Usage_Stats.html'] },
  { key: 'proto', label: '프로토타입', pages: ['Prototypes.html', 'Prototype.html'], write: '만들기 · 수정 요청, Figma 맞추기, 지우기' },
  { key: 'accounts', label: '계정 관리', pages: ['Accounts.html'], admin: true },
];
const MENU_KEYS = MENUS.filter((m) => !m.admin && !m.always && !m.managed).map((m) => m.key);
const ALWAYS_KEYS = MENUS.filter((m) => m.always).map((m) => m.key);
const WRITE_KEYS = MENUS.filter((m) => m.write).map((m) => m.key);
const TEAM_MENUS = ['plan', 'guide', 'history', 'usage'];
// 승인 항목: 새 흐름(2026-11-12)에서 임시 정책(PV) 승인을 없애 비어 있다(논의 대상의 결정은 정한 사람이, 반영은 [확인 · 반영]). 승인할 것이 다시 생기면 { key, label, menu, where }를 더한다
const APPROVALS = [];
const APPROVE_KEYS = APPROVALS.map((a) => a.key);
// 관리 권한(메뉴 · 승인 권한과 따로, 2026-11-16): 계정의 manages. teamProjects = 자기 소속 팀의 프로젝트(Figma 링크) 목록 · 순서 고치기.
//  이 권한이 있으면 최고관리자가 아니어도 계정 관리 화면에 들어가지만 「팀 프로젝트」 칸만 보인다
const MANAGES = [{ key: 'teamProjects', label: '팀 프로젝트 링크 관리', where: '계정 관리 › 팀 프로젝트 - 자기 소속 팀의 Figma 링크 추가 · 순서 · 지우기' }];
const MANAGE_KEYS = MANAGES.map((m) => m.key);
const arr = (v) => (v == null ? [] : Array.isArray(v) ? v : [v]);

function pickMenus(a) { return arr(a.menus).filter((k) => MENU_KEYS.includes(k)); }
function userWrites(a) {
  if (!a) return [];
  if (a.admin) return WRITE_KEYS.slice();
  let p = pickMenus(a); if (!userTeams(a).length) p = p.filter((k) => !TEAM_MENUS.includes(k));
  if (Object.prototype.hasOwnProperty.call(a, 'writes')) return arr(a.writes).filter((k) => WRITE_KEYS.includes(k) && p.includes(k));
  return p.filter((k) => WRITE_KEYS.includes(k) && (k !== 'guide' || arr(a.menus).includes('guideEdit')));
}
function userApproves(a) { if (!a) return []; if (a.admin) return APPROVE_KEYS.slice(); return arr(a.approves).filter((k) => APPROVE_KEYS.includes(k)); }
function userManages(a) { if (!a) return []; if (a.admin) return MANAGE_KEYS.slice(); return arr(a.manages).filter((k) => MANAGE_KEYS.includes(k)); }
function userMenus(a) {
  if (!a) return []; if (a.admin) return MENUS.map((m) => m.key);
  let p = pickMenus(a); if (!userTeams(a).length) p = p.filter((k) => !TEAM_MENUS.includes(k));
  if (userManages(a).includes('teamProjects') && userTeams(a).length) p = p.concat(['accounts']);   // 팀 프로젝트 칸만 보는 계정 관리
  if (managedTeams(a).length) p = p.concat(['projects']);   // 팀 관리자로 지정된 사람(2026-12-16) - 프로젝트가 아직 없어도 메뉴는 보인다
  return MENUS.filter((m) => m.always || p.includes(m.key)).map((m) => m.key);
}
// 요청이 브라우저 화면에서 온 것인지(권한 검사는 이것만). Claude(curl) · Figma 플러그인(Origin null)은 그대로
function isBrowser(req) { return !!req.headers['sec-fetch-site'] && String(req.headers.origin || '') !== 'null'; }
function canWrite(req, keys) {
  if (!isBrowser(req) || !authRequired()) return true;
  const u = currentUser(); if (!u) return false;
  const w = userWrites(u); return arr(keys).some((k) => w.includes(k));
}
// 쓰기 권한이 하나라도 있는지(메뉴와 상관없는 동작: 작업 집기 · 감시 순서 고르기 · 서버 끄기). Claude · 플러그인 · 로그인 안 쓰는 PC는 늘 참
// 이 메뉴 가운데 하나라도 볼 수 있는지(2026-12-24): 여러 메뉴의 자료를 모아 주는 API(채팅 도우미 · 메시지에 붙일 것)가 메뉴 권한을 비켜 가지 않게
function canSee(req, keys) { if (!isBrowser(req) || !authRequired()) return true; const u = currentUser(); if (!u) return false; const m = userMenus(u); return arr(keys).some((k) => m.includes(k)); }
// Figma 링크만 남긴다: 링크 뒤에 붙은 빈칸 · 다른 글은 뺀다(보안 점검 8번 F32). 링크가 아니면 그대로
function cleanFig(u) { const m = /^\s*((?:https?:\/\/)?(?:www\.)?figma\.com\/(?:design|file|proto)\/[A-Za-z0-9]+[^\s"'<>`\u0000-\u001f]*)/i.exec(String(u == null ? '' : u)); return m ? m[1] : u; }
function anyWrite(req) { if (!isBrowser(req) || !authRequired()) return true; const u = currentUser(); return !!u && userWrites(u).length > 0; }
function canApprove(req, key) {
  if (!isBrowser(req) || !authRequired()) return true;
  const u = currentUser(); if (!u) return false;
  return userApproves(u).includes(key);
}
// 관리 권한: 브라우저가 아니면(Claude · curl) 그대로, 로그인을 쓰지 않으면 그대로
function canManage(req, key) {
  if (!isBrowser(req) || !authRequired()) return true;
  const u = currentUser(); if (!u) return false;
  return userManages(u).includes(key);
}
function isAdmin(req) { if (!isBrowser(req) || !authRequired()) return true; const u = currentUser(); return !!(u && u.admin); }
function roMsg(key) { const m = MENUS.find((x) => x.key === key); const l = m ? m.label : key; return `「${l}」 메뉴는 읽기 권한만 있습니다(보기만 가능). 최고관리자에게 「${l} · 쓰기」 권한을 요청하세요.`; }

// ── 팀(Read-Teams · Fill-TeamColors · User-Teams · Current-Team · Set-TeamCtx) ──
const TEAM_COLORS = 8;
function readTeams() {
  const d = readJson(C.teamsFile);
  if (d && Array.isArray(d.items)) return d.items.filter((t) => t && t.id);
  return [{ id: 'cureca', name: 'CURECA', legacy: true, createdAt: '2026-11-06T00:00:00+09:00', by: 'system' }];
}
function fillTeamColors(teams) {
  const used = {}; teams.forEach((t) => { if (t.color != null && /^\d+$/.test(String(t.color))) used[parseInt(t.color, 10)] = 1; });
  teams.forEach((t) => {
    if (t.color != null && /^\d+$/.test(String(t.color))) return;
    let c = 0; while (used[c] && c < TEAM_COLORS) c++; if (c >= TEAM_COLORS) c = Object.keys(used).length % TEAM_COLORS;
    used[c] = 1; t.color = c;
  });
  return teams;
}
function teamIds() { return readTeams().map((t) => String(t.id)); }
function userTeams(a) {
  if (!a) return [];
  const all = teamIds(); if (a.admin) return all;
  if (!Object.prototype.hasOwnProperty.call(a, 'teams')) return all.filter((t) => t === 'cureca');
  return arr(a.teams).filter((t) => all.includes(t));
}
function myTeams() { return authRequired() ? userTeams(currentUser()) : teamIds(); }
function currentTeam() { const ids = myTeams(), t = String(readSetup().team || ''); return ids.includes(t) ? t : ids.length ? ids[0] : ''; }
function teamList(ids) { return fillTeamColors(readTeams()).filter((t) => ids.includes(String(t.id))).map((t) => ({ id: String(t.id), name: String(t.name || ''), color: parseInt(t.color, 10) })); }
// 요청마다의 팀 위치: CURECA는 .history 바로 아래, 다른 팀은 .history/teams/{id}/
function teamCtx(tid) {
  // 팀 아이디 모양이 아니면(예: '../../x' - 요청 · 작업 본문의 team을 그대로 저장한 값) CURECA로 본다(2026-12-08 점검: .history 밖에 폴더 · 파일을 만들 수 있었다)
  if (!tid || !/^[a-z][a-z0-9-]{1,31}$/.test(String(tid))) tid = 'cureca';
  const rel = tid === 'cureca' ? '' : `teams/${tid}/`;
  const th = rel ? path.join(C.histDir, 'teams', tid) : C.histDir;
  return { team: tid, rel, hist: th, guideRoot: path.join(th, 'guides'), guideRel: `.history/${rel}guides`, minDir: path.join(th, 'minutes'),
    sheetConf: path.join(th, 'config', 'sheet.json'),
    sheetCache: rel ? path.join(C.root, 'workbench', '.sheet_cache', '_team_' + tid) : path.join(C.root, 'workbench', '.sheet_cache'),
    guideApply: rel ? path.join(C.root, 'workbench', `guide_apply.${tid}.json`) : path.join(C.root, 'workbench', 'guide_apply.json') };
}
function itemTeam(e) { return (e && e.team) ? String(e.team) : 'cureca'; }
/* 팀 프로젝트(2026-11-16): 팀이 함께 쓰는 Figma 파일(프로젝트) 목록과 순서 — 작업물을 1 → 2 → 3 순서로 옮겨 가며 쓴다.
   CURECA = .history/config/projects.json, 다른 팀 = .history/teams/{id}/config/projects.json (깃 공유, 웹으로 내보내지 않음)
   {items:[{key, name, link, group, addedAt, by}]} — 배열 순서가 곧 (구분 안) 작업 순서. 작업 페이지는 PC마다(projects/{key}/project.json) 담당자가 고른다 */
function teamProjFile(tid) { return path.join(teamCtx(tid).hist, 'config', 'projects.json'); }
/* 구분(2026-12-23): 항목의 group(예: 제품 · 서비스 이름, 없으면 구분 없음). 같은 구분끼리 모아 돌려주고, 작업 순서 번호(step)는 구분마다 1부터 센다 - 다음 단계로 옮기기 · 비교도 같은 구분 안에서만 */
function projGroup(x) { return String((x && x.group) || '').trim(); }
function readTeamProjects(tid) {
  const d = readJson(teamProjFile(tid)), items = arr(d && d.items).filter((x) => x && x.key).map((x) => Object.assign(x, x.link ? { link: cleanFig(x.link) } : {})), gs = [...new Set(items.map(projGroup))];
  return gs.flatMap((g) => items.filter((x) => projGroup(x) === g));
}
function projSteps(items) { const n = {}; return arr(items).map((x) => { const g = projGroup(x); n['g:' + g] = (n['g:' + g] || 0) + 1; return n['g:' + g]; }); }
/* 팀 관리자(2026-12-16, teams.json의 팀 managers): 관리자로 지정된 팀의 프로젝트 전체 [{team, item, step}] - 최고관리자도 지정된 팀만(「전체」 보기는 화면에서 따로) */
function managedTeams(a) { if (!a) return []; const id = String(a.id || '').toLowerCase(); return readTeams().filter((t) => arr(t.managers).some((m) => String(m).toLowerCase() === id)).map((t) => String(t.id)); }
function managedProjects(a) {
  const out = []; for (const tid of managedTeams(a)) { const L = readTeamProjects(tid), st = projSteps(L); L.forEach((x, i) => out.push({ team: tid, item: x, step: st[i] })); }
  return out;
}
/* 구분별 담당자(2026-12-23): projects.json groups {구분: {viewers:[계정 id]}}. 정한 구분은 그 사람에게만 Workbench 탭 · 자동 등록,
   정하지 않은 구분(· 구분 없음)은 팀 전체. 최고관리자 · 「팀 프로젝트 링크 관리」(그 팀 소속) · 그 팀 관리자는 늘 모두 본다 */
function readTeamGroups(tid) { const d = readJson(teamProjFile(tid)), g = d && d.groups; return g && typeof g === 'object' && !Array.isArray(g) ? g : {}; }
function groupViewers(groups, g) { return arr(((groups || {})[g] || {}).viewers).map((x) => String(x).toLowerCase()); }
function seesAllTeamProjects(a, tid) { return !!a && (!!a.admin || managedTeams(a).includes(tid) || (userManages(a).includes('teamProjects') && userTeams(a).includes(tid))); }
/* 이 PC 로그인 계정이 볼 수 있는 팀 프로젝트: [{item, step}] (step은 구분 전체 기준 그대로) */
function visibleTeamProjects(tid) {
  const L = readTeamProjects(tid), st = projSteps(L), gs = readTeamGroups(tid), u = authRequired() ? currentUser() : null;
  const all = !authRequired() || seesAllTeamProjects(u, tid), me = u ? String(u.id).toLowerCase() : '';
  return L.map((item, i) => ({ item, step: st[i] })).filter((x) => { if (all) return true; const v = groupViewers(gs, projGroup(x.item)); return !v.length || (!!me && v.includes(me)); });
}
function saveTeamProjects(tid, items, groups) {
  const used = new Set(arr(items).map(projGroup).filter(Boolean)), src = groups || readTeamGroups(tid), g = {};
  for (const k of Object.keys(src)) if (used.has(k) && groupViewers(src, k).length) g[k] = { viewers: groupViewers(src, k) };   // 프로젝트가 없는 구분 · 빈 목록은 지운다
  writeJson(teamProjFile(tid), Object.keys(g).length ? { items, groups: g } : { items }); syncWant();
}
/* 팀 프로젝트 이름을 Figma 파일 이름으로(2026-12-14): 등록 때 적은 이름이 남아 Figma에서 파일 이름을 바꿔도 탭에 옛 이름이 보였다 - 프레임 목록을 받을 때 맞춘다 */
/* 질문 데이터(2026-12-14): Claude가 묻는 것은 모두 ask.items(질문마다 고를 값 2 ~ 6개)로 받는다. 예전에는 Claude가 note에 질문을 글로 적고
   화면이 글 모양을 짐작해 고르기 버튼을 만들어, 모양이 조금만 달라도(값 사이에 표 등) 글로만 보였다.
   askCheck: items를 검사 · 정리(틀리면 오류 - Claude가 고쳐 다시 보낸다), askMd: note의 질문 칸(「답해 주실 것」 · 「질문 대기」 머리표 아래)을 빼고
   items로 정해진 한 모양의 질문 칸을 붙인다(pages/mdview.js가 늘 고르기 카드로 그리는 모양). 요청(R) · 작업(J)이 같이 쓴다 */
function askCheck(ask, note) {
  if (!ask || typeof ask !== 'object') return ask || null;
  const cl = (t) => String(t == null ? '' : t).replace(/\s*\n\s*/g, ' ').trim();
  const its = Array.isArray(ask.items) ? ask.items : [];
  const qLine = /^\s*\**\s*Q\d{1,3}[.:]?\s+\S/m;
  if (!its.length) {
    if (qLine.test(String(ask.q || '')) || askInNote(note)) throw new Error('질문(Q○)은 ask.items로 보내세요: [{no, q, table?, options:[{t, rec?, why?, then?}] 2 ~ 6개, note?, basis?}]. note에 질문을 글로 적지 않습니다(docs/claude/requests.md 「요청마다」 4 「질문(ask)」).');
    return ask;
  }
  const seen = new Set();
  const items = its.map((x, k) => {
    if (!x || !cl(x.q)) throw new Error(`ask.items[${k}]에 질문(q)이 없습니다.`);
    const no = /^Q?\d{1,3}$/i.test(cl(x.no)) ? 'Q' + cl(x.no).replace(/\D/g, '') : 'Q' + (k + 1);
    if (seen.has(no)) throw new Error(`ask.items 질문 번호가 겹칩니다: ${no}`); seen.add(no);
    const opts = (Array.isArray(x.options) ? x.options : []).map((o) => typeof o === 'string' ? { t: o } : (o || {}))
      .map((o) => ({ t: cl(o.t || o.label).replace(/\s*[(（]\s*추천[^)）]*[)）]\s*$/, ''), rec: !!o.rec, why: cl(o.why).replace(/[()（）]/g, ' ').replace(/\s+/g, ' ').trim(), then: cl(o.then) })).filter((o) => o.t);
    if (opts.length < 2 || opts.length > 6) throw new Error(`${no}: 고를 값(options)은 2 ~ 6개여야 합니다(지금 ${opts.length}개). 값을 정할 수 없는 질문도 예상 답을 값으로 두세요 - 화면에 직접 입력 칸은 늘 있습니다.`);
    if (opts.filter((o) => o.rec).length > 1) throw new Error(`${no}: 추천(rec)은 하나만 둡니다.`);
    if (opts.some((o) => /^[A-Z]{1,2}\d{1,3}[.:]?\s/.test(o.t))) throw new Error(`${no}: 고를 값은 「Q1 」 · 「C2 」처럼 번호로 시작하지 않습니다.`);
    const tb = String(x.table || '').trim();
    if (tb && !tb.split('\n').every((l) => /^\|.*\|$/.test(l.trim()))) throw new Error(`${no}: table은 「| … |」 줄로만 씁니다.`);
    return { no, q: cl(x.q), table: tb || undefined, options: opts, note: cl(x.note) || undefined, basis: cl(x.basis) || undefined };
  });
  // 번호 순서대로(작업규칙 「질문은 번호 순서대로」)
  items.sort((a, b) => +a.no.slice(1) - +b.no.slice(1));
  return Object.assign({}, ask, { items, q: cl(ask.q) || (items.length > 1 ? `${items[0].no} ~ ${items[items.length - 1].no}에 답해 주세요` : `${items[0].no}에 답해 주세요`) });
}
const ASK_HEAD = /^(?:#{1,4}\s+)?\**\s*(?:\[([^\]\n]{1,40})\]|(질문 대기|변경 확인|확인 필요|요청자 확인|사용자 확인 목록|결정할 것))/;
function askSecOf(t) { const m = ASK_HEAD.exec(t); if (!m) { const b = /^\*\*([^*]+)\*\*:?$/.exec(t) || /^#{1,4}\s+(.+)$/.exec(t); return b ? /질문|답해|답할|물을/.test(b[1]) : null; } return /질문|답해|답할|물을/.test(m[1] || m[2] || ''); }
// note 질문 칸 안에 「Q1 …」 줄이 있나(질문을 글로만 적었나)
function askInNote(note) { let on = false; for (const l of String(note || '').replace(/\r/g, '').split('\n')) { if (!/^\s/.test(l)) { const sc = askSecOf(l.trim()); if (sc !== null) { on = sc; continue; } } if (on && (/^\s*\**\s*Q\d{1,3}[.:]?\s+\S/.test(l) || /^\|\s*\**\s*Q\d{1,3}\b/.test(l.trim()))) return true; } return false; }
function askMd(note, ask) {
  const its = ask && Array.isArray(ask.items) ? ask.items : []; note = String(note || ''); if (!its.length) return note;
  const out = []; let drop = false;
  for (const l of note.replace(/\r/g, '').split('\n')) { if (!/^\s/.test(l)) { const sc = askSecOf(l.trim()); if (sc !== null) drop = sc; } if (!drop) out.push(l); }
  const md = ['**[답해 주실 것]**'];
  for (const x of its) {
    md.push(x.no + ' ' + x.q);
    if (x.table) md.push('', x.table, '');
    for (const o of x.options) { md.push('  - ' + o.t + (o.rec ? ' (추천' + (o.why ? ', ' + o.why : '') + ')' : '')); if (o.then) md.push('      고르면: ' + o.then); }
    if (x.note) md.push('  ' + x.note);
    if (x.basis) md.push('  근거: ' + x.basis);
  }
  return out.join('\n').replace(/\s+$/, '') + '\n\n' + md.join('\n');
}

function syncTeamProjName(key, name) {
  name = String(name || '').trim(); if (!key || !name) return;
  for (const tid of teamIds()) { const items = readTeamProjects(tid), it = items.find((x) => x.key === key); if (it && it.name !== name) { it.name = name; saveTeamProjects(tid, items); } }
}

// ── 내 정보(Me-Info) ──
function meInfo() {
  const req = authRequired(); const u = req ? currentUser() : null;
  const allowed = req ? userMenus(u) : MENU_KEYS.concat(ALWAYS_KEYS);
  let first = ''; for (const m of MENUS) { if (!m.always && m.pages.length && allowed.includes(m.key)) { first = m.pages[0]; break; } }
  if (!first) for (const m of MENUS) { if (m.pages.length && allowed.includes(m.key)) { first = m.pages[0]; break; } }
  const ns = needSync(); const hs = ns ? readJson(C.syncStat) : null;
  return { required: req, needSync: ns, syncMsg: hs ? String(hs.message || '') : '', syncBusy: hs ? !!hs.busy : false,
    user: u ? { id: u.id, name: u.name, admin: !!u.admin, menus: allowed, writes: userWrites(u), approves: userApproves(u), manages: userManages(u) } : null,
    manages: req ? userManages(u) : MANAGE_KEYS.slice(),
    approves: req ? userApproves(u) : APPROVE_KEYS.slice(),
    menus: MENUS.map((m) => ({ key: m.key, label: m.label, page: m.pages[0], pages: m.pages, admin: !!m.admin, write: String(m.write || '') })),
    allowed, writes: req ? userWrites(u) : WRITE_KEYS.slice(), first: 'Home.html', firstMenu: first || 'Account.html',   // 첫 화면 = 홈(2026-12-15, 메뉴가 아니라 로그인한 누구나)
    teams: teamList(myTeams()), team: currentTeam(), teamMenus: TEAM_MENUS.slice(),
    dev: exists(path.join(C.root, 'workbench', 'dev.flag')),   // 개발 PC만 「감시 상태」 메뉴(2026-11-19)
    pc: C.pcName };   // 이 PC 이름(2026-12-07): 수정본 기록의 pc와 맞춰 「이 PC에서 고친 문서」를 가린다(UX_Guide chgShow)
}

// ── 작업 내역 초기화(2026-11-24, v1.0.0 전) ──
//  공유 이력의 .history/config/reset.json {at, by, pc}이 「이 시각 앞의 작업 내역은 없는 것」이라는 신호다.
//  - 모든 PC 서버가 한 번씩 자기 요청 · 작업 목록에서 그 시각 앞의 것을 비운다(background.js resetTick → writes.js resetLocal)
//  - 그 시각 앞의 변경 이력(entries)은 보이지 않게 거르고, 다른 PC(예전 버전)가 다시 올려도 새 버전 서버가 지운다
let resetCache = { m: -1, at: 0, info: null };
function resetFile() { return path.join(C.histDir, 'config', 'reset.json'); }
function resetInfo() {
  let m = 0; try { m = fs.statSync(resetFile()).mtimeMs; } catch (e) { m = 0; }
  if (m !== resetCache.m) { const j = m ? readJson(resetFile()) : null; resetCache = { m, info: j, at: j && j.at ? (Date.parse(j.at) || 0) : 0 }; }
  // 앞날로 적힌 초기화 신호는 따르지 않는다(2026-12-22 보안 점검 5번 F24: 앞날이면 새로 만드는 요청까지 계속 「초기화 앞」이 된다). PC 시계 차이 10분까지는 됨
  if (resetCache.at > Date.now() + 600000) return null;
  return resetCache.info;
}
function resetAt() { return resetInfo() ? resetCache.at : 0; }
// 변경 이력 하나가 초기화 앞의 것인지(만든 시각, 없으면 마지막 시각)
function preReset(e) { const t = resetAt(); if (!t || !e) return false; const x = Date.parse(e.createdAt || e.at || '') || 0; return x > 0 && x < t; }

/* ── PC 코드(2026-11-27): 요청 번호(R001)는 PC마다 따로 세니, 변경 이력에서 겹치지 않게 PC마다 무작위 4자리 코드를 붙여 고유 ID(K7M2-R001)로 보인다.
   PC마다 파일 하나(.history/config/pc-codes/{pcSlug}.json {code, pc, at}) — 여러 PC가 같은 파일을 고치지 않아 깃 동기화가 부딪치지 않는다.
   코드는 그 PC가 처음 쓸 때 스스로 만든다(헷갈리는 0 · O · 1 · I 빼고 32자, 이미 있는 코드와 겹치지 않게) */
const pcCodeDir = () => path.join(C.histDir, 'config', 'pc-codes');
const PCC = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
let pcCodeMine = '';
function pcCodes() {
  const out = {};
  for (const n of listJson(pcCodeDir())) { const j = readJson(path.join(pcCodeDir(), n)); if (j && /^[A-Z0-9]{4}$/.test(String(j.code || ''))) out[n.slice(0, -5)] = String(j.code); }
  return out;
}
//  코드는 PC 이름에서 뽑은 무작위처럼 보이는 4자리(해시) — 예전 버전 PC(아직 파일이 없음)의 기록도 모든 PC가 같은 코드로 보인다.
//  다른 PC 코드와 겹치면 그때만 소금을 더해 다시 뽑는다
function slugCode(slug, salt) { const b = crypto.createHash('sha256').update(String(slug) + (salt ? '#' + salt : '')).digest(); let c = ''; for (let i = 0; i < 4; i++) c += PCC[b[i] % 32]; return c; }
function pcCode() {
  if (pcCodeMine) return pcCodeMine;
  const f = path.join(pcCodeDir(), C.pcSlug + '.json'), j = readJson(f);
  if (j && /^[A-Z0-9]{4}$/.test(String(j.code || ''))) return (pcCodeMine = String(j.code));
  const all = pcCodes(); delete all[C.pcSlug]; const used = new Set(Object.values(all));
  let code = slugCode(C.pcSlug), k = 0; while (used.has(code)) code = slugCode(C.pcSlug, ++k);
  writeJson(f, { code, pc: C.pcName, at: now() }); syncWant();
  return (pcCodeMine = code);
}
// 요청의 고유 ID: 그 PC 코드(파일, 없으면 PC 이름 해시) + 번호
function reqUid(slug, rid, codes) { if (!slug || !rid) return ''; const c = (codes || pcCodes())[String(slug)] || slugCode(slug); return c + '-' + rid; }

// 목차 지문(2026-12-08 점검): meta.json에서 목차를 정하는 값(순서 · 이름 · 묶음)만 모아 만든다. 화면이 연 때의 지문과 저장할 때의 지문이 다르면
//  (그사이 다른 PC · Claude가 목차를 바꿈) 목차 저장을 거절한다 - 예전에는 옛 목차로 통째로 덮어써 남의 변경이 조용히 되돌아갔다
function tocSig(m) {
  m = m || {}; const pick = {}; for (const k of ['files', 'titles', 'tocGroups', 'fileGroups', 'bookGroups', 'layout']) pick[k] = m[k] === undefined ? null : m[k];
  return crypto.createHash('sha1').update(JSON.stringify(pick)).digest('hex').slice(0, 16);
}
module.exports = { canSee, cleanFig, C, init, inHist, plainIn, okWebapp, okClaudePath, tocSig, readText, resetInfo, resetAt, preReset, resetFile, pcCode, pcCodes, reqUid, readJson, exists, listJson, now, arr, writeText, writeJson, rmGlob, syncWant, writeLogin, setPw, saveAccount, saveTeams, setMyTeam, meName, readSetup, readAccounts, readAccount, pwHash, testPw, hasAccounts, histReady,
  authRequired, needSync, currentUser, MENUS, MENU_KEYS, ALWAYS_KEYS, WRITE_KEYS, TEAM_MENUS, APPROVALS, APPROVE_KEYS, userWrites, userApproves, userMenus,
  isBrowser, canWrite, anyWrite, canApprove, roMsg, readTeams, fillTeamColors, teamIds, userTeams, myTeams, currentTeam, teamList, teamCtx, itemTeam, meInfo,
  MANAGES, MANAGE_KEYS, userManages, canManage, isAdmin, readTeamProjects, projGroup, projSteps, saveTeamProjects, readTeamGroups, groupViewers, seesAllTeamProjects, visibleTeamProjects, managedProjects, managedTeams, askCheck, askMd, askInNote, syncTeamProjName };
