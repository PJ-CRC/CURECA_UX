'use strict';
// 일정 메모(2026-12-16): 홈 2주 달력에 적는 메모(일정 추가). 2026-12-17: 같은 팀 사람 모두가 본다(팀 공유) - 고치기 · 지우기는 적은 사람만
//  - 저장: .history/memos/{YYYYMMDD-HHmmss}-{PC}-{n}.json 한 건에 파일 하나(깃 공유 - 다른 PC에서 로그인해도 보이게, 여러 PC가 같은 파일을 고치지 않게. 알림과 같은 틀)
//    {id, at, date(YYYY-MM-DD), text, team, by(이름), byId(계정 아이디), pc}
//  - 팀(2026-12-16): 지금 팀(위쪽 메뉴 팀 고르기) 것만 보이고, 적을 때 지금 팀으로 남긴다. team이 없는 예전 메모는 CURECA
//  - 내 것: 계정 아이디가 있으면 아이디로, 계정이 없으면 이름으로, 이름도 없으면 이 PC 것만
const fs = require('fs');
const path = require('path');
const core = require('./core');
const { C } = core;

const DIR = () => path.join(C.histDir, 'memos');
const cut = (v, n) => String(v == null ? '' : v).replace(/\r\n/g, '\n').trim().slice(0, n);
const team = () => core.currentTeam() || 'cureca';
const teamOf = (o) => String(o.team || 'cureca');
const isDate = (s) => /^\d{4}-\d{2}-\d{2}$/.test(String(s || ''));
let seq = 0;

function who() {
  const me = core.meInfo(), u = me.user;
  return { id: u ? String(u.id || '') : '', name: u ? String(u.name || '') : String(core.meName() || '') };
}
function isMine(o, w) {
  if (w.id) return o.byId === w.id;
  if (w.name) return !o.byId && o.by === w.name;
  return !o.byId && !o.by && o.pc === C.pcSlug;
}
function all() {
  let fs0 = []; try { fs0 = fs.readdirSync(DIR()).filter((f) => /\.json$/i.test(f)); } catch (e) {}
  return fs0.map((f) => core.readJson(path.join(DIR(), f))).filter((o) => o && o.id && isDate(o.date));
}
// 지금 팀 메모 중 from ~ to(둘 다 포함, YYYY-MM-DD). 날짜 · 적은 때 순. mine = 내가 적은 것(고치기 · 지우기 가능)
const out = (o, w) => ({ id: o.id, date: o.date, text: o.text, at: o.at, by: o.by || '', mine: isMine(o, w) });
function list(from, to) {
  const w = who();
  return all().filter((o) => teamOf(o) === team() && (!isDate(from) || o.date >= from) && (!isDate(to) || o.date <= to))
    .sort((a, b) => (a.date + a.at).localeCompare(b.date + b.at))
    .map((o) => out(o, w));
}
function file(id) { return path.join(DIR(), String(id).replace(/[^A-Za-z0-9_-]/g, '') + '.json'); }
function mine(id) { const o = core.readJson(file(id)); if (!o || teamOf(o) !== team()) throw new Error('메모를 찾지 못했습니다.'); if (!isMine(o, who())) throw new Error('다른 사람이 적은 메모는 고치거나 지울 수 없어요.'); return o; }

function add(b) {
  const date = String(b.date || ''), text = cut(b.text, 500);
  if (!isDate(date)) throw new Error('날짜가 올바르지 않습니다.');
  if (!text) throw new Error('메모 내용을 적어 주세요.');
  const w = who(), d = new Date(), p = (n) => String(n).padStart(2, '0');
  const id = `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}-${p(d.getHours())}${p(d.getMinutes())}${p(d.getSeconds())}-${C.pcSlug}-${++seq}`;
  const o = { id, at: core.now(), date, text, team: team(), by: w.name, byId: w.id, pc: C.pcSlug };
  fs.mkdirSync(DIR(), { recursive: true }); core.writeJson(file(id), o); core.syncWant();
  return out(o, w);
}
function edit(b) {
  const o = mine(b.id), text = cut(b.text, 500);
  if (!text) throw new Error('메모 내용을 적어 주세요.');
  if (b.date != null && !isDate(b.date)) throw new Error('날짜가 올바르지 않습니다.');
  o.text = text; if (b.date) o.date = b.date; o.editedAt = core.now();
  core.writeJson(file(o.id), o); core.syncWant();
  return out(o, who());
}
function del(id) { const o = mine(id); fs.unlinkSync(file(o.id)); core.syncWant(); return true; }

module.exports = { list, add, edit, del };
