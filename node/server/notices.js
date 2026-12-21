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
/* 알림 링크는 이 사이트의 페이지(「이름.html」 · 「이름.html?…」 · 「#…」)만(2026-12-18 보안 점검 4번 F1): 깃으로 받은 다른 PC 알림에
   javascript: 같은 주소가 있으면 누를 때 Workbench 안에서 스크립트가 돌았다. 아니면 링크를 비운다 */
const safeLink = (v) => { const s = String(v == null ? '' : v).trim(); return /^[A-Za-z0-9_\-]+\.html(?:[?#][^\s<>"'`\\]*)?$/.test(s) ? s : ''; };
let seq = 0;
/* 메시지 이미지(2026-12-21 사용자 요청 「메시지에 이미지 복사 붙여넣기 되게」): 보내는 칸에 붙여 넣은 그림을 .history/notices/img/에 두고
   메시지에는 파일 이름만(img). 볼 때는 GET /api/notices/img?f= - 그 메시지를 받은 사람 · 보낸 사람만 */
const IMG_DIR = () => path.join(DIR(), 'img');
const IMG_EXT = { png: 'png', jpeg: 'jpg', gif: 'gif', webp: 'webp' };
const IMG_MAX = 5 * 1024 * 1024, IMG_N = 4;
const imgName = (v) => { const x = String(v == null ? '' : v); return /^[A-Za-z0-9_-]+\.(png|jpg|gif|webp)$/.test(x) ? x : ''; };
function saveImgs(list) {
  const arr = core.arr(list); if (!arr.length) return [];
  if (arr.length > IMG_N) throw new Error('이미지는 한 번에 ' + IMG_N + '장까지 보낼 수 있습니다.');
  const d = new Date(), p = (n) => String(n).padStart(2, '0'), st = `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}-${p(d.getHours())}${p(d.getMinutes())}${p(d.getSeconds())}`;
  const out = [];
  arr.forEach((u, k) => {
    const m = /^data:image\/(png|jpeg|gif|webp);base64,([A-Za-z0-9+/=]+)$/.exec(String(u || '')); if (!m) throw new Error('이미지 형식이 아닙니다(PNG · JPG · GIF · WEBP).');
    const buf = Buffer.from(m[2], 'base64'); if (!buf.length || buf.length > IMG_MAX) throw new Error('이미지는 한 장에 5MB 이하만 보낼 수 있습니다.');
    const nm = `${st}-${String(C.pcSlug || 'pc').replace(/[^A-Za-z0-9_-]/g, '')}-${++seq}-${k}.${IMG_EXT[m[1]]}`;
    fs.mkdirSync(IMG_DIR(), { recursive: true }); fs.writeFileSync(path.join(IMG_DIR(), nm), buf); out.push(nm);
  });
  return out;
}
// 이 사람이 볼 수 있는 그림인지(받은 메시지 · 보낸 메시지에 있는 것만) → 파일 경로
function imgFile(f) {
  const nm = imgName(f); if (!nm) return '';
  const ok = mine().items.some((o) => core.arr(o.img).includes(nm)) || sent().some((o) => core.arr(o.img).includes(nm));
  const p = path.join(IMG_DIR(), nm); return ok && fs.existsSync(p) ? p : '';
}

function all() {
  let fs0 = []; try { fs0 = fs.readdirSync(DIR()).filter((f) => /\.json$/i.test(f)); } catch (e) {}
  const since = Date.now() - KEEP_DAYS * 86400000;
  const list = fs0.map((f) => core.readJson(path.join(DIR(), f))).filter((o) => o && o.id && (Date.parse(o.at) || 0) >= since)
    .sort((x, y) => String(y.at).localeCompare(String(x.at)));
  // 같은 key는 가장 먼저 만든 것 하나만(2026-12-14): 여러 PC가 같은 시각(금 16시 주간 요약)에 각자 만들면 깃으로 서로 받기 전이라 has()가 막지 못해 두 건이 됐다
  const first = {}; for (const o of list) if (o.key) first[o.key] = o.id;   // 새것 → 옛것 순이라 마지막에 남는 것이 가장 먼저 만든 것
  return list.filter((o) => !o.key || first[o.key] === o.id);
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
    link: safeLink(cut(o.link, 300)), from: cut(o.from || core.meName() || C.pcName, 60), key };
  // 2026-12-04: 계정 아이디도 남긴다 - 이름을 바꿔도 받는 사람 · 보낸 사람을 찾게(이름만 있으면 이름을 바꾼 계정에 안 보였다)
  if (o.toId) n.toId = cut(o.toId, 40);
  if (o.fromId) n.fromId = cut(o.fromId, 40);
  if (o.grp) { n.grp = cut(o.grp, 40); n.cc = core.arr(o.cc).slice(0, 50).map((x) => cut(x, 60)); }   // 여러 명에게 보낸 메시지(2026-12-07)
  if (o.pc) n.pc = cut(o.pc, 80);
  const im = core.arr(o.img).map(imgName).filter(Boolean).slice(0, IMG_N); if (im.length) n.img = im;   // 2026-12-04: 이 PC(slug)에서만 보이는 알림(이름 없는 PC가 남긴 개발 요청의 결과)
  try { fs.mkdirSync(DIR(), { recursive: true }); core.writeJson(path.join(DIR(), id + '.json'), n); core.syncWant(); } catch (e) { return null; }
  return n;
}
// 이 PC 로그인 사용자에게 보이는 것: to가 '*' · 내 이름 · (관리자면) 'admin', 팀은 내 팀(빈 팀 = 모두)
// 주간 요약은 팀마다 한 건이라 제목에 팀 이름을 붙인다(2026-12-14: 두 팀 계정에 같은 제목이 둘씩 보였다)
function teamTitle(o) { const tm = core.teamList([String(o.team)])[0], nm = tm && tm.name ? tm.name : String(o.team); return String(o.title).includes(nm) ? o.title : o.title + ' · ' + nm; }
/* 같이 받는 계정(2026-12-21 사용자 요청 「이상헌한테 오는 메시지는 최고관리자도 같이 확인」): 받는 계정 아이디 → 함께 보는 계정 아이디.
   함께 보는 사람에게는 「→ 받는 사람」을 붙여 누구에게 온 것인지 알게 한다 */
const ALSO = { brex_sh: ['brex'] };
function mine() {
  const me = core.meInfo(), u = me.user, teams = (me.teams || []).map((t) => String(t.id || t).toLowerCase());
  const name = u ? String(u.name || '') : String(core.meName() || ''), admin = u ? !!u.admin : true, uid = u ? String(u.id || '') : '';
  const rd = new Set((core.readJson(READ()) || {}).ids || []);
  // 아이디가 있으면 아이디로, 없으면(예전 알림) 이름으로 맞춘다(2026-12-04)
  const isMe = (id, nm) => (uid && id ? id === uid : !!name && nm === name);
  const viaAlso = (o) => o.kind === 'message' && !!uid && !!o.toId && (ALSO[o.toId] || []).includes(uid);
  // 답장할 수 있는 사람(2026-12-04): 보낸 사람이 같은 팀 계정 목록에 없으면 [답장] 대신 안내(예전에는 누르면 「받는 사람을 찾지 못했습니다」)
  const ppl = people(), reach = (o) => ppl.some((p) => (o.fromId ? p.id === o.fromId : p.name === o.from));
  const items = all().filter((o) => (!o.pc || o.pc === C.pcSlug) && !(o.kind === 'message' && isMe(o.fromId, o.from)) && (o.to === '*' || isMe(o.toId, o.to) || viaAlso(o) || (admin && o.to === 'admin')) &&
    (!o.team || !teams.length || teams.includes(String(o.team).toLowerCase())))
    .map((o) => Object.assign({}, o, { read: rd.has(o.id), link: safeLink(o.link) }, o.kind === 'message' ? { canReply: reach(o) } : {}, viaAlso(o) ? { title: o.title + ' → ' + o.to } : {}, o.kind === 'weekly' && o.team ? { title: teamTitle(o) } : {}));
  return { items, unread: items.filter((o) => !o.read).length };
}
/* 메시지(2026-12-03): 알림 창에서 사람끼리 짧은 글을 보낸다. 받는 사람 = 같은 팀 계정 이름 또는 '*'(지금 보는 팀 전체)
   people: 보낼 수 있는 사람(나와 팀이 하나라도 겹치는 쓰는 계정, 나는 뺌). 계정을 쓰지 않는 PC는 빈 목록(팀 전체만) */
function myNameNow() { const u = core.meInfo().user; return u ? String(u.name || '') : String(core.meName() || ''); }
function people() {
  if (!core.authRequired()) return [];
  const me = myNameNow(), mine = core.myTeams().map(String);
  return core.readAccounts().filter((a) => a.active !== false && a.name && a.name !== me && core.userTeams(a).some((t) => mine.includes(String(t))))
    .map((a) => ({ id: String(a.id), name: String(a.name) })).sort((x, y) => x.name.localeCompare(y.name, 'ko'));
}
function send(b) {
  const me = myNameNow(), body = cut(b.body, 1000), u = core.meInfo().user;
  let to = cut(b.to, 60);
  if (!body && !core.arr(b.images).length) throw new Error('보낼 글을 적거나 이미지를 붙여 넣어 주세요.');
  const img = saveImgs(b.images);
  // 여러 명에게(2026-12-07): toIds = 계정 아이디 목록. 사람마다 한 건씩 남기고(받는 사람 · 읽음이 사람마다 따로), 같은 grp로 묶어 받는 사람 모두(cc)를 함께 적는다
  if (Array.isArray(b.toIds) && b.toIds.length > 1) {
    const ps = people(), ids = [...new Set(b.toIds.map(String))].slice(0, 50);
    const got = ids.map((id) => ps.find((x) => x.id === id));
    const miss = ids.filter((id, i) => !got[i]);
    if (miss.length) throw new Error('받는 사람을 찾지 못했습니다: ' + miss.join(', ') + '. 같은 팀 계정이 아니거나 사용 중지됐을 수 있습니다.');
    const grp = 'g' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), cc = got.map((p) => p.name);
    const out = got.map((p) => add({ to: p.name, toId: p.id, team: '', kind: 'message', title: `${me || C.pcName}님의 메시지 (${cc.length}명에게)`, body, from: me || C.pcName, fromId: u ? u.id : '', grp, cc, img }));
    if (out.some((n) => !n)) throw new Error('일부를 보내지 못했습니다(이력 공유 폴더를 쓸 수 없음).');
    return out[0];
  }
  if (Array.isArray(b.toIds) && b.toIds.length === 1) b = Object.assign({}, b, { toId: String(b.toIds[0]), to: '' });
  // 받는 사람: 아이디(toId)를 먼저, 없으면 이름(2026-12-04)
  const p = to === '*' && !b.toId ? null : people().find((x) => (b.toId ? x.id === String(b.toId) : x.name === to));
  if ((to !== '*' || b.toId) && !p) throw new Error('받는 사람을 찾지 못했습니다' + (to ? ': ' + to : '') + '. 같은 팀 계정이 아니거나 이름이 바뀌었을 수 있습니다.');
  if (p) to = p.name;
  const team = to === '*' ? core.currentTeam() : '';
  const n = add({ to, toId: p ? p.id : '', team, kind: 'message', title: `${me || C.pcName}님의 메시지` + (to === '*' ? ' (팀 전체)' : ''), body, from: me || C.pcName, fromId: u ? u.id : '', img });
  if (!n) throw new Error('보내지 못했습니다(이력 공유 폴더를 쓸 수 없음).');
  return n;
}
// 보낸 메시지(2026-12-03, 내 정보): 내가 보낸 메시지(최근 30일, 새것이 위). 받는 사람이 읽었는지는 PC마다 따로 남아 알 수 없다
function sent() {
  const me = myNameNow(); if (!me) return [];
  const u = core.meInfo().user, uid = u ? String(u.id || '') : '';
  const seen = new Set();   // 여러 명에게 보낸 것은 한 줄로(2026-12-07, to = 「이름, 이름」)
  return all().filter((o) => o.kind === 'message' && (uid && o.fromId ? o.fromId === uid : o.from === me)).filter((o) => !o.grp || (!seen.has(o.grp) && seen.add(o.grp)))
    .map((o) => ({ id: o.id, at: o.at, to: o.grp && o.cc && o.cc.length ? o.cc.join(', ') : o.to, team: o.team, body: o.body, img: o.img || [] }));
}
function markRead(ids) {
  const f = READ(), cur = new Set((core.readJson(f) || {}).ids || []), live = new Set(all().map((o) => o.id));
  for (const id of core.arr(ids)) cur.add(String(id));
  const keep = [...cur].filter((id) => live.has(id));   // 지난 알림의 읽음 표시는 버린다
  core.writeJson(f, { ids: keep }); return keep.length;
}
/* 계정 이름 바꾸기(2026-12-04, 계정 관리에서 부른다): 아이디가 없는 예전 알림의 받는 사람 · 보낸 사람 이름을 새 이름으로.
   알림은 한 건에 파일 하나라 다른 PC와 겹쳐 고칠 일이 거의 없다 */
function rename(id, from, to) {
  from = String(from || ''); to = String(to || ''); if (!from || !to || from === to || C.readonly) return 0;
  let n = 0;
  for (const o of all()) {
    let ch = false;
    if (o.to === from && (!o.toId || o.toId === id)) { o.to = to; if (id) o.toId = id; ch = true; }
    if (o.from === from && (!o.fromId || o.fromId === id)) { o.from = to; if (id) o.fromId = id; ch = true; }
    if (ch) { try { core.writeJson(path.join(DIR(), o.id + '.json'), o); n++; } catch (e) {} }
  }
  if (n) core.syncWant();
  return n;
}
module.exports = { add, has, all, mine, markRead, people, send, sent, rename, imgFile };
