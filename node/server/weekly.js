'use strict';
// 주간 변경 요약(2026-12-03): 한 주(월 ~ 일) 동안 팀에서 바뀐 것을 서버가 모은다(Claude 안 씀). 일정/작업 › 주간 진행 현황 「이번 주 변경 요약」
//  - 끝난 요청: .history/entries(요청 · 「완료」 · 그 주에 바뀜)
//  - 끝난 작업 기록: work-logs/*.md 머리말 status 끝남 + 「단계」 표 「5. 완료」 끝낸 날이 그 주
//  - 화면 변경 이력: screen-history.md 표(| 버전 | 날짜 | 메뉴 | 바뀐 내용 | L-IOS | T-IOS | 바꾼 사람 | 근거 |)에서 날짜가 그 주
//  - 언어셋: language-set/db/history.md 표(| 날짜 | 버전 | 키 | 메뉴 | CID | 변경 | 변경 전 | 변경 후 | 근거 | 누가 |)
//  - 정책서: 그 주 깃 기록에서 바뀐 policy/*.md(rev/ 빼고)
//  - 보고용 글: Claude 작업(kind weekly)이 쓴 weekly/{그 주 월요일}.md가 있으면 그 글
const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');
const core = require('./core');
const { C } = core;

const p2 = (n) => String(n).padStart(2, '0');
const ymd = (d) => `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`;
function monday(d) { const x = new Date(d.getFullYear(), d.getMonth(), d.getDate()); x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); return x; }
function range(week) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(week || ''));
  const mon = m ? monday(new Date(+m[1], +m[2] - 1, +m[3])) : monday(new Date()), next = new Date(mon); next.setDate(mon.getDate() + 7);
  const sun = new Date(mon); sun.setDate(mon.getDate() + 6);
  return { mon, next, from: ymd(mon), to: ymd(sun) };
}
const cells = (ln) => ln.replace(/^\s*\|/, '').replace(/\|\s*$/, '').split('|').map((c) => c.trim());
const plain = (s) => String(s || '').replace(/<br\s*\/?>/gi, ' ').replace(/&nbsp;/g, ' ').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
function git(a) { try { const r = spawnSync(require('./sync').gitBin() || 'git', a, { encoding: 'buffer', timeout: 15000, windowsHide: true, maxBuffer: 32 * 1024 * 1024 }); return r.status === 0 ? r.stdout.toString('utf8') : ''; } catch (e) { return ''; } }

function data(T, week) {
  const R = range(week), inR = (s) => { const d = String(s || '').slice(0, 10); return d >= R.from && d <= R.to; };
  const inTs = (s) => { const t = Date.parse(s); return !isNaN(t) && t >= +R.mon && t < +R.next; };
  const out = { week: R.from, from: R.from, to: R.to, team: T.team, requests: [], workLogs: [], screens: [], language: [], policy: [], holds: 0, report: null, job: null };
  // 끝난 요청 · 남은 보류
  for (const n of core.listJson(C.histEntries)) {
    const e = core.readJson(path.join(C.histEntries, n));
    if (!e || e.kind !== 'request' || core.itemTeam(e) !== T.team || core.preReset(e)) continue;
    if (String(e.status) === '보류' && Date.now() - (Date.parse(e.at) || 0) < 30 * 86400000) out.holds++;
    if (String(e.status) !== '완료' || !inTs(e.at)) continue;
    out.requests.push({ uid: String(e.uid || e.reqId || ''), by: String(e.by || ''), pc: String(e.pc || ''), frame: String(e.frame || ''), page: String(e.page || ''), at: String(e.at || ''),
      line: plain(String(e.note || '').split('\n')[0]).slice(0, 200), entry: String(e.id || '') });
  }
  out.requests.sort((a, b) => String(a.at).localeCompare(String(b.at)));
  // 끝난 작업 기록
  const wl = path.join(T.guideRoot, 'work-logs');
  let wfs = []; try { wfs = fs.readdirSync(wl).filter((f) => f.endsWith('.md')); } catch (e) {}
  for (const f of wfs) {
    const t = String(core.readText(path.join(wl, f)) || '');
    if (!/^---[\s\S]*?^status:\s*끝남/m.test(t)) continue;
    const done = (/^\|\s*5\.[^|]*\|\s*(\d{4}-\d{2}-\d{2})/m.exec(t) || [])[1] || '';
    if (!inR(done)) continue;
    out.workLogs.push({ name: f.replace(/\.md$/, ''), title: ((/^#\s*작업 기록:\s*(.+)$/m.exec(t) || [])[1] || '').trim(), by: ((/^requester:\s*(.+)$/m.exec(t) || [])[1] || '').trim(), done });
  }
  // 화면 변경 이력
  const sh = String(core.readText(path.join(T.guideRoot, 'screen-history.md')) || '');
  for (const ln of sh.split(/\r?\n/)) {
    if (!/^\|\s*[^|]*\|\s*\d{4}-\d{2}-\d{2}\s*\|/.test(ln)) continue;
    const c = cells(ln); if (c.length < 7 || !inR(c[1])) continue;
    out.screens.push({ ver: c[0], date: c[1], menu: plain(c[2]), change: plain(c[3]).slice(0, 300), cids: [c[4], c[5]].map(plain).filter((x) => x && x !== '-').join(' · '), by: plain(c[6]) });
  }
  // 언어셋
  const lh = String(core.readText(path.join(T.guideRoot, 'language-set', 'db', 'history.md')) || '');
  for (const ln of lh.split(/\r?\n/)) {
    if (!/^\|\s*\d{4}-\d{2}-\d{2}\s*\|/.test(ln)) continue;
    const c = cells(ln); if (c.length < 8 || !inR(c[0])) continue;
    out.language.push({ date: c[0], key: c[2], menu: c[3], kind: c[5], before: plain(c[6]).slice(0, 80), after: plain(c[7]).slice(0, 80) });
  }
  // 정책서(깃 기록)
  const gp = T.rel + 'guides/policy', seen = new Set();
  const lg = git(['-C', C.histDir, '-c', 'core.quotepath=false', 'log', '--name-only', '--pretty=format:', `--since=${R.from}T00:00:00`, `--until=${R.to}T23:59:59`, '--', gp]);
  for (const ln of lg.split(/\r?\n/)) { const f = ln.trim(); if (!f.endsWith('.md') || /\/rev\//.test(f) || seen.has(f)) continue; seen.add(f); out.policy.push(f.slice(gp.length + 1)); }
  // 보고용 글 · 만드는 중인 작업
  const rp = path.join(T.guideRoot, 'weekly', R.from + '.md');
  if (core.exists(rp)) out.report = String(core.readText(rp) || '');
  const jb = core.arr((core.readJson(path.join(C.root, 'workbench', 'jobs.json')) || {}).items).filter((x) => x && x.kind === 'weekly' && x.week === R.from && core.itemTeam(x) === T.team)
    .sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)))[0];
  if (jb) out.job = { id: jb.id, status: jb.status, note: String(jb.note || '').split('\n')[0] };
  return out;
}
// 금요일 16시 뒤 처음: 팀마다 「이번 주 변경 요약을 볼 수 있습니다」 알림 한 번(같은 key가 있으면 건너뜀 - 여러 PC가 켜져 있어도 한 번)
function tick() {
  const d = new Date(); if (d.getDay() !== 5 || d.getHours() < 16 || C.readonly) return;
  const nt = require('./notices'), wk = ymd(monday(d));
  for (const tid of core.teamIds()) {
    const key = `weekly:${tid}:${wk}`; if (nt.has(key)) continue;
    const s = data(core.teamCtx(tid), wk), n = s.requests.length + s.workLogs.length + s.screens.length + s.language.length + s.policy.length;
    if (!n) continue;
    nt.add({ key, to: '*', team: tid, kind: 'weekly', link: 'Work.html?tab=weekly', title: `이번 주 변경 요약 (${s.from} ~ ${s.to})`,
      body: `끝난 요청 ${s.requests.length} · 작업 기록 ${s.workLogs.length} · 화면 변경 ${s.screens.length} · 언어셋 ${s.language.length} · 정책서 ${s.policy.length}. 일정/작업 › 주간 진행 현황에서 보고 보고용 글을 만들 수 있습니다.` });
  }
}
module.exports = { data, tick, range };
