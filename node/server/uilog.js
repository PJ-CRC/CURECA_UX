'use strict';
// 메뉴 이용 기록(2026-12-21 사용자 요청 「로그만 남기게 하고 그 데이터를 보고 어떻게 할 지 정해야지」): 유저 플로우를 고치려고
//  어떤 화면에서 어떤 버튼을 많이 누르고 어디로 옮겨 가는지만 남긴다. 화면에 머문 시간은 재지 않는다(Workbench는 기다리는 시간이 길어 뜻이 없음).
//  기록만 한다 - 이 기록으로 화면 · 메뉴 순서가 저절로 바뀌는 일은 없다. 보는 화면도 아직 없다(데이터를 보고 정한다).
//  - 화면(appnav.js)이 모아 POST /api/uilog {items:[…]}로 보낸다(10초마다 · 떠날 때 sendBeacon)
//  - 저장: .history/uilog/{YYYY-MM-DD}_{PC}.jsonl 한 줄에 한 건(PC마다 · 날마다 다른 파일이라 깃 동기화에서 겹치지 않음)
//    {at, pc, team, sid, t, page, tab, from, fromTab, via, label, key, el, area}
//    t: view(페이지 열기) · tab(같은 페이지 안 탭 바꾸기) · click(버튼 · 링크 · 탭 누르기)
//  - 사람 이름 · 계정은 남기지 않는다(PC · 팀 단위). 입력한 글 · 문서 내용도 남기지 않는다(버튼 · 링크 글자만, 숫자는 #으로)
const fs = require('fs');
const path = require('path');
const core = require('./core');
const { C } = core;

const DIR = () => path.join(C.histDir, 'uilog');
const T = ['view', 'tab', 'click'];
const cut = (v, n) => String(v == null ? '' : v).replace(/[\r\n\t]+/g, ' ').trim().slice(0, n);
const day = (d) => { const p = (n) => String(n).padStart(2, '0'); return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`; };

function add(items) {
  if (C.readonly || !core.exists(C.histDir) || !Array.isArray(items)) return 0;
  const now = Date.now(), team = core.currentTeam() || 'cureca', pc = C.pcSlug || '';
  const lines = [];
  for (const x of items.slice(0, 200)) {
    if (!x || !T.includes(x.t)) continue;
    let at = Date.parse(x.at); if (!(at > now - 864e5 && at < now + 6e4)) at = now;   // 하루 넘게 묵었거나 앞선 시각은 받은 때로
    const o = { at: new Date(at).toISOString(), pc, team, sid: cut(x.sid, 16), t: x.t, page: cut(x.page, 40), tab: cut(x.tab, 40) };
    if (x.t !== 'click') { o.from = cut(x.from, 40); o.fromTab = cut(x.fromTab, 40); o.via = cut(x.via, 12); }
    else { o.label = cut(x.label, 60); o.key = cut(x.key, 60); o.el = cut(x.el, 12); o.area = cut(x.area, 12); o.to = cut(x.to, 40); }
    lines.push(JSON.stringify(o));
  }
  if (!lines.length) return 0;
  fs.mkdirSync(DIR(), { recursive: true });
  const f = path.join(DIR(), `${day(new Date())}_${pc.replace(/[^A-Za-z0-9_-]/g, '') || 'pc'}.jsonl`);
  if (!core.plainIn(f)) return 0;   // 깃으로 온 링크를 따라 다른 파일에 덧붙이지 않게
  fs.appendFileSync(f, lines.join('\n') + '\n', 'utf8');
  return lines.length;
}

module.exports = { add };
