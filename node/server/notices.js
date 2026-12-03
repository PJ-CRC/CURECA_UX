'use strict';
// 알림(2026-12-03): 모든 PC가 같이 보는 Workbench 안 알림
//  - 저장: .history/notices/{YYYYMMDD-HHmmss}-{PC}-{n}.json 한 건에 파일 하나(깃 공유, 여러 PC가 같은 파일을 고치지 않게 - 개발 요청과 같은 틀)
//    {id, at, to(사용자 이름 | 'admin' | '*'), team, kind, title, body, link, from, key}
//  - 읽음: PC마다 workbench/notice_read.json(로그인이 PC 단위라 PC마다 따로 둬도 된다)
//  - key: 같은 알림을 두 번 만들지 않게(예: 'weekly:cureca:2026-W49'). 같은 key가 이미 있으면 add는 아무것도 하지 않는다
const fs = require('fs');
const path = require('path');
const core = require('./core');
const { C } = core;

const DIR = () => path.join(C.histDir, 'notices');
const READ = () => path.join(C.root, 'workbench', 'notice_read.json');
const KEEP_DAYS = 30;
const cut = (v, n) => String(v == null ? '' : v).replace(/\r\n/g, '\n').trim().slice(0, n);
let seq = 0;

function all() {
  let fs0 = []; try { fs0 = fs.readdirSync(DIR()).filter((f) => /\.json$/i.test(f)); } catch (e) {}
  const since = Date.now() - KEEP_DAYS * 86400000;
  return fs0.map((f) => core.readJson(path.join(DIR(), f))).filter((o) => o && o.id && (Date.parse(o.at) || 0) >= since)
    .sort((x, y) => String(y.at).localeCompare(String(x.at)));
}
function has(key) { return !!key && all().some((o) => o.key === key); }
// 서버 안에서 부른다. 같은 key가 있으면 null
function add(o) {
  if (C.readonly || !core.exists(C.histDir)) return null;
  const key = cut(o.key, 120); if (key && has(key)) return null;
  const title = cut(o.title, 160); if (!title) return null;
  const d = new Date(), p = (n) => String(n).padStart(2, '0');
  const id = `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}-${p(d.getHours())}${p(d.getMinutes())}${p(d.getSeconds())}-${C.pcSlug}-${++seq}`;
  const n = { id, at: core.now(), to: cut(o.to || '*', 60), team: cut(o.team, 40), kind: cut(o.kind, 40), title, body: cut(o.body, 2000),
    link: cut(o.link, 300), from: cut(o.from || core.meName() || C.pcName, 60), key };
  try { fs.mkdirSync(DIR(), { recursive: true }); core.writeJson(path.join(DIR(), id + '.json'), n); core.syncWant(); } catch (e) { return null; }
  return n;
}
// 이 PC 로그인 사용자에게 보이는 것: to가 '*' · 내 이름 · (관리자면) 'admin', 팀은 내 팀(빈 팀 = 모두)
function mine() {
  const me = core.meInfo(), u = me.user, teams = (me.teams || []).map((t) => String(t.id || t).toLowerCase());
  const name = u ? String(u.name || '') : String(core.meName() || ''), admin = u ? !!u.admin : true;
  const rd = new Set((core.readJson(READ()) || {}).ids || []);
  const items = all().filter((o) => !(o.kind === 'message' && name && o.from === name) && (o.to === '*' || (name && o.to === name) || (admin && o.to === 'admin')) &&
    (!o.team || !teams.length || teams.includes(String(o.team).toLowerCase()))).map((o) => Object.assign({}, o, { read: rd.has(o.id) }));
  return { items, unread: items.filter((o) => !o.read).length };
}
/* 메시지(2026-12-03): 알림 창에서 사람끼리 짧은 글을 보낸다. 받는 사람 = 같은 팀 계정 이름 또는 '*'(지금 보는 팀 전체)
   people: 보낼 수 있는 사람(나와 팀이 하나라도 겹치는 쓰는 계정, 나는 뺌). 계정을 쓰지 않는 PC는 빈 목록(팀 전체만) */
function myNameNow() { const u = core.meInfo().user; return u ? String(u.name || '') : String(core.meName() || ''); }
function people() {
  if (!core.authRequired()) return [];
  const me = myNameNow(), mine = core.myTeams().map(String);
  return core.readAccounts().filter((a) => a.active !== false && a.name && a.name !== me && core.userTeams(a).some((t) => mine.includes(String(t))))
    .map((a) => ({ name: String(a.name) })).sort((x, y) => x.name.localeCompare(y.name, 'ko'));
}
function send(b) {
  const me = myNameNow(), to = cut(b.to, 60), body = cut(b.body, 1000);
  if (!body) throw new Error('보낼 글을 적어 주세요.');
  if (to !== '*' && !people().some((p) => p.name === to)) throw new Error('받는 사람을 찾지 못했습니다: ' + to);
  const team = to === '*' ? core.currentTeam() : '';
  const n = add({ to, team, kind: 'message', title: `${me || C.pcName}님의 메시지` + (to === '*' ? ' (팀 전체)' : ''), body, from: me || C.pcName });
  if (!n) throw new Error('보내지 못했습니다(이력 공유 폴더를 쓸 수 없음).');
  return n;
}
// 보낸 메시지(2026-12-03, 내 정보): 내가 보낸 메시지(최근 30일, 새것이 위). 받는 사람이 읽었는지는 PC마다 따로 남아 알 수 없다
function sent() {
  const me = myNameNow(); if (!me) return [];
  return all().filter((o) => o.kind === 'message' && o.from === me).map((o) => ({ id: o.id, at: o.at, to: o.to, team: o.team, body: o.body }));
}
function markRead(ids) {
  const f = READ(), cur = new Set((core.readJson(f) || {}).ids || []), live = new Set(all().map((o) => o.id));
  for (const id of core.arr(ids)) cur.add(String(id));
  const keep = [...cur].filter((id) => live.has(id));   // 지난 알림의 읽음 표시는 버린다
  core.writeJson(f, { ids: keep }); return keep.length;
}
module.exports = { add, has, all, mine, markRead, people, send, sent };
