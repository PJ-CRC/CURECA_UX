// 논의 리스트(discussions/list.md) 다시 만들기 (2026-11-30, R014 개선)
// list.md는 「손으로 고치지 않는 보기」라 DS 파일을 만들거나 상태를 바꿀 때마다 이것으로 다시 만든다.
// 쓰기: node node/ds-list.js --dir .history/guides/discussions [--check]
//   (다른 팀은 .history/teams/{팀}/guides/discussions)
//   --check: 파일을 쓰지 않고 바뀌는 줄 수와 묶음별 개수만 출력
// 묶음: 상태 · 칸으로 나눔 (`reference-rules/discussions.md` "논의 리스트 보여 줘")
//   1 결정 · 반영할 것 = 결정 + work 없음 / 4 결정 · 작업 중 = 결정 + work 있음
//   2 논의 중 · 고객 = 논의 중 + 누가 정하나가 내부가 아님 / 3 논의 중 · 내부
//   5 보류 / 6 후속 확인 필요 = 종료 + 5절에 「- 후속 확인 필요:」 줄 / 종료
// 이미 리스트에 있던 줄은 제목 ~ 생긴 날 칸을 그대로 둔다(사람이 줄여 쓴 걸린 화면 등). 새 항목만 머리말에서 만든다.
'use strict';
const fs = require('fs'), path = require('path');
const a = process.argv.slice(2), o = {};
for (let i = 0; i < a.length; i++) { const k = a[i].replace(/^-+/, ''); if (k === 'check') o.check = true; else o[k] = a[++i]; }
if (!o.dir) { console.error('필요: --dir {guides}/discussions [--check]'); process.exit(1); }
const dir = o.dir, listPath = path.join(dir, 'list.md');
const cells = (l) => l.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map((c) => c.trim());
const old = fs.existsSync(listPath) ? fs.readFileSync(listPath, 'utf8') : '';
const prev = {};
for (const l of old.split(/\r?\n/)) { const m = /^\| \[(DS-\d+)\]/.exec(l); if (m) prev[m[1]] = cells(l); }

const items = [];
for (const n of fs.readdirSync(dir).filter((x) => /^DS-\d+\.md$/.test(x)).sort()) {
  const s = fs.readFileSync(path.join(dir, n), 'utf8').replace(/^﻿/, '');
  const fm = /^---\r?\n([\s\S]*?)\r?\n---/.exec(s); if (!fm) continue;
  const h = {};
  for (const l of fm[1].split(/\r?\n/)) { const m = /^(\w+):\s*(.*)$/.exec(l); if (m) h[m[1]] = m[2].replace(/\s+#.*$/, '').trim(); }
  const list = (v) => (v || '').replace(/^\[|\]$/g, '').split(',').map((x) => x.trim()).filter(Boolean);
  const follow = /^- 후속 확인 필요:/m.test(s);
  items.push({ id: h.id || n.replace(/\.md$/, ''), title: h.title || '', decider: h.decider || '', status: h.status || '', work: h.work || '', policies: list(h.policies), cids: list(h.cids), date: h.date || '', follow });
}
const sec = (it) => {
  if (it.status === '결정') return it.work ? 4 : 1;
  if (it.status === '논의 중') return /내부/.test(it.decider) ? 3 : 2;
  if (it.status === '보류') return 5;
  if (it.status === '종료') return it.follow ? 6 : 9;
  return 3;
};
const row = (it) => {
  const p = prev[it.id];
  if (p && p.length >= 7) { const c = p.slice(0, 7); c[6] = it.status; return '| ' + c.join(' | ') + ' |'; }
  const cid = it.cids.length > 8 ? `${it.cids.slice(0, 3).join(', ')} 외 ${it.cids.length - 3}개` : (it.cids.join(', ') || '-');
  return `| [${it.id}](${it.id}.md) | ${it.title} | ${it.decider} | ${it.policies.join(', ') || '-'} | ${cid} | ${it.date} | ${it.status} |`;
};
const names = { 1: '1. 결정 · 반영할 것', 2: '2. 논의 중 · 고객', 3: '3. 논의 중 · 내부', 4: '4. 결정 · 작업 중', 5: '5. 보류', 6: '6. 후속 확인 필요', 9: '종료 (따로 요청할 때만 보여 줌)' };
const head = '| ID | 제목 | 누가 정하나 | 걸린 정책 | 걸린 화면 | 생긴 날 | 상태 |\n| --- | --- | --- | --- | --- | --- | --- |';
const today = new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10);
const out = ['# 논의 리스트', '', `> 항목 머리말에서 다시 만드는 보기입니다. 손으로 고치지 않습니다(\`node/ds-list.js\`). 마지막으로 만든 날: ${today}`, '', '각 줄: ID | 제목 | 누가 정하나 | 걸린 정책 | 걸린 화면 | 생긴 날 | 상태', ''];
const count = {};
for (const k of [1, 2, 3, 4, 5, 6, 9]) {
  let its = items.filter((it) => sec(it) === k);
  // 종료는 최근 것이 위로(생긴 날 내림차순, 같으면 번호 내림차순), 나머지는 번호 순
  its = k === 9 ? its.sort((x, y) => (y.date.localeCompare(x.date)) || y.id.localeCompare(x.id)) : its.sort((x, y) => x.id.localeCompare(y.id));
  count[names[k]] = its.length;
  out.push(`## ${names[k]}`, '');
  if (its.length) { out.push(head); for (const it of its) out.push(row(it)); } else out.push('없음');
  out.push('');
}
const text = out.join('\n');
const oldL = old.split(/\r?\n/), newL = text.split('\n');
const changed = newL.filter((l) => !oldL.includes(l)).length + oldL.filter((l) => !newL.includes(l)).length;
console.log(`items=${items.length} changedLines=${changed} ` + Object.entries(count).map(([k, v]) => `${k.split(' ')[0]}=${v}`).join(' '));
if (!o.check) fs.writeFileSync(listPath, text);
