// Claude 채팅(2026-12-17): 모든 페이지 우측 하단 버튼(appnav.js)에서 화면 안 「빠른 찾기」로 못 알아들은 말만 여기로 온다.
//  이 PC의 Claude Code를 한 번(-p, haiku, 도구 · MCP 없이) 불러 「답 + 이동할 페이지」를 JSON으로 받는다. 아무것도 바꾸지 않는다.
//  프로그램 전용(2026-12-17): 질문마다 「지금 데이터」(snapshot)를 함께 넘겨 데이터로 먼저 답하고, 프로그램과 상관없는 질문은 답하지 않는다.
'use strict';
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawn } = require('child_process');
const core = require('./core');
const { C } = core;

const PAGES = [
  ['Home.html', '홈', '지금 내 할 일, 2주 일정 달력 · 메모, 지금 상태'],
  ['Work.html', '일정/작업', '팀 일정(구글 시트) 보기 · 칸 수정, 주간 진행, 회의록(?tab=minutes), 일정(?tab=schedule)'],
  ['Common_UX_Guide.html', 'UX 문서', '작업규칙(?doc=rule) · 정책서(?doc=policy) · UX가이드(?doc=guide) · 기준데이터(?doc=data) · 화면 정의서(?doc=spec) · 문서 변경이력(?doc=log). 새 문서 만들기, 항목 수정 요청, 연관 항목 찾기'],
  ['Figma_Workbench.html', 'Figma Workbench', 'Figma 화면을 골라 Claude에게 수정 요청 등록 · 답하기 · 다시 진행, 캡처 · 목록 요청, 프로젝트(Figma 파일) 추가'],
  ['Change_History.html', '변경 이력', '모든 작업자의 작업 이력 · 내 요청. 검색, 이력 종류, 작업자, 처리 상태, 메뉴(화면 정의서 메뉴)로 거르기. 보류 요청 다시 진행, Claude 질문에 답하기'],
  ['Usage_Stats.html', '사용량 통계', 'Claude 사용량 · 비용을 사람 · 요청 유형 · 기간별로'],
  ['Prototypes.html', '프로토타입', '프로토타입 만들기 · 수정 요청 · Figma 맞추기'],
  ['Projects.html', '관리', '팀별 주간 진행 · 진척도 · 최근 작업(팀 관리자만)'],
  ['Agents.html', '감시 상태', '백그라운드 감시(Claude가 요청을 자동 처리) 켜기 · 끄기 · 상태'],
  ['Accounts.html', '계정 관리', '계정 · 권한, 팀, 팀 관리자 지정, 팀 프로젝트 링크(최고관리자)'],
  ['Account.html', '내 계정', '내 이름 · 비밀번호'],
  ['Setup.html', '시작 안내 · 설정', '처음 설치 단계, 작업 링크(Figma 파일) 정하기, Claude 로그인 · Figma 연결']
];
const OK_HREF = new RegExp('^(' + PAGES.map((p) => p[0].replace('.', '\\.')).join('|') + ')(\\?[\\w=&%.-]*)?$');

/* 지금 데이터(2026-12-17): 질문마다 이 사람이 화면에서 볼 수 있는 것만 짧게 추려 함께 넘긴다(Claude는 도구 없이 이것만 봄).
   - 팀: 소속 팀(최고관리자는 모든 팀). 일정 미완료는 소속 팀 일정(일정/작업 화면과 같은 해석)
   - 관리 숫자(진척도 · 이번 주 요청 · 완료 · 보류 · 최근 작업)는 관리 화면과 같은 권한(/api/projsum: 맡은 팀, 최고관리자는 전체)
   - 요청: 공유 변경 이력의 요청 중 끝나지 않은 것(대기 · 진행 중 · 보류) 목록과 상태별 수. 일정 내용은 이름 · 상태 · 마감 · 담당만 */
const day = (v) => { if (v == null || v === '' || v === 0) return ''; const d = new Date(v); return isNaN(d) || d.getFullYear() < 2000 ? '' : d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };   // 빈 마감(0)이 1970-01-01로 나가던 것(2026-12-18)
const cut = (v, n) => { v = String(v || '').replace(/\s+/g, ' ').trim(); return v.length > n ? v.slice(0, n) + '…' : v; };
function snapshot(req, h) {
  const L = [], admin = core.isAdmin(req), u = core.currentUser();
  const teams = core.readTeams(), tname = (id) => { const t = teams.find((x) => String(x.id) === String(id)); return t ? String(t.name || id) : String(id || 'cureca'); };
  const mine = admin ? teams.map((t) => String(t.id)) : core.myTeams().map(String);
  const today = new Date(); today.setHours(0, 0, 0, 0);
  // 메뉴 권한이 없는 자료는 넣지 않는다(2026-12-24, 보안 점검 8번 F15): 일정 메뉴가 없는 사람도 채팅으로 일정을 볼 수 있었다
  const see = (...k) => core.canSee(req, k), sPlan = see('plan'), sHist = see('history'), sReq = see('history', 'workbench'), sProj = see('projects');
  L.push('오늘: ' + day(today) + ' · 사용자: ' + (u ? String(u.name || u.id) : '알 수 없음') + (admin ? ' (최고관리자)' : '') + ' · 볼 수 있는 팀: ' + mine.map(tname).join(', '));
  let ps = null; try { ps = h.projSum ? h.projSum(req) : null; } catch (e) {}
  const sum = {}; core.arr(ps && ps.items).forEach((p) => { sum[p.team] = p; });
  const OUT = /범위\s*제외|제외|drop|cancel|취소/i;
  for (const tid of mine) {
    L.push('', '## 팀 ' + tname(tid));
    const p = sum[tid];
    if (p) {
      const pr = p.progress, w = p.week;
      if (pr && (sPlan || sProj)) L.push('진척도(관리 화면): ' + pr.pct + '% = 일정 ' + pr.total + '건 중 ' + pr.done + '건 완료 (업무 범위 제외 ' + pr.out + '건 빼고), 마감 지남 ' + pr.late + '건, 일정 사본 ' + day(pr.at));
      if (sReq || sProj) L.push('이번 주(' + ps.from + ' ~ ' + ps.to + ', 관리 화면과 같음): 새로 들어온 요청 ' + w.req + '건 · 끝낸 요청 ' + w.doneN + '건(지난주 끝낸 요청 ' + w.prevDone + '건) · 채팅으로 바로 고친 작업 ' + w.work + '건 · 지금 보류 ' + p.hold + '건 · 대기/진행 중 ' + p.wait + '건');
      if (sReq || sProj) core.arr(p.recent).forEach((r) => L.push('- 최근: ' + day(r.at) + ' ' + (r.uid || r.kind) + ' [' + r.status + '] ' + cut(r.project, 30) + ' · ' + cut(r.text, 60) + (r.by ? ' (' + r.by + ')' : '')));
    }
    let sc = null; try { sc = sPlan && h.teamSchedule ? h.teamSchedule(tid) : null; } catch (e) {}
    if (sc) {
      const isLate = (r) => !!day(r.end) && new Date(r.end).getTime() < today.getTime();
      const open = sc.items.filter((r) => r.cat !== 'done' && !OUT.test(String(r.status || '')))
        .sort((a, b) => (isLate(b) - isLate(a)) || String(day(a.end) || '9').localeCompare(String(day(b.end) || '9')));   // 마감 지난 것 먼저, 마감 빠른 순
      const nLate = open.filter(isLate).length, nNoEnd = open.filter((r) => !day(r.end)).length;
      L.push('일정 미완료 ' + open.length + '건 = 마감 지남 ' + nLate + '건 + 마감 전 ' + (open.length - nLate - nNoEnd) + '건 + 마감 없음 ' + nNoEnd + '건 (일정/작업 화면 기준, 마감 지난 것부터 ' + Math.min(25, open.length) + '줄):');
      open.slice(0, 25).forEach((r) => { const late = isLate(r); L.push('- ' + cut(r.task, 70) + (r.menu ? ' (' + cut(r.menu, 30) + ')' : '') + ' · ' + (r.status || '-') + ' · 마감 ' + (day(r.end) || '-') + (late ? ' (지남)' : '') + ' · ' + cut(r.owner || r.uxOwner, 30)); });
      if (open.length > 25) L.push('- …외 ' + (open.length - 25) + '건');
    } else L.push(sPlan ? '일정: 연결된 일정이 없거나 아직 받지 않음' : '일정: 이 사용자는 「일정/작업」 메뉴 권한이 없어 보여 줄 수 없음');
  }
  /* 달별 변경 이력(2026-12-18): 변경 이력 화면 · 빠른 찾기와 같은 기준(그 팀 기록 전체 = 요청 + 채팅 작업). 이번 달 · 지난달, 사람별 수 */
  const allE = core.listJson(C.histEntries).map((n) => core.readJson(path.join(C.histEntries, n))).filter((e) => e && !core.preReset(e) && (e.kind === 'request' || e.kind === 'work'));
  const ym = (d) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0'), m0 = ym(today), m1 = ym(new Date(today.getFullYear(), today.getMonth() - 1, 1));
  L.push('', '## 달별 변경 이력 (변경 이력 화면 · 빠른 찾기와 같은 기준: 그 팀 기록 = 요청 + 채팅 작업, 기록 시각 기준)');
  if (!sHist) L.push('- 이 사용자는 「변경 이력」 메뉴 권한이 없어 보여 줄 수 없음');
  if (sHist) for (const tid of mine) for (const mo of [m0, m1]) {
    const es = allE.filter((e) => String(core.itemTeam(e)) === tid && String(e.at || '').slice(0, 7) === mo);
    if (!es.length) { L.push('- ' + tname(tid) + ' ' + mo + ': 0건'); continue; }
    const rq = es.filter((e) => e.kind === 'request'), who = {};
    es.forEach((e) => { const k = String(e.by || e.author || '(이름 없음)'); who[k] = (who[k] || 0) + 1; });
    L.push('- ' + tname(tid) + ' ' + mo + ': ' + es.length + '건 (요청 ' + rq.length + ' · 채팅 작업 ' + (es.length - rq.length) + ') · 사람별: ' + Object.keys(who).sort((a, b) => who[b] - who[a]).map((k) => k + ' ' + who[k]).join(', '));
  }
  // 요청은 공유 변경 이력(.history/entries, 모든 PC)에서 - 이 PC의 요청 파일은 이 PC 것만 있다
  const reqs = core.listJson(C.histEntries).map((n) => core.readJson(path.join(C.histEntries, n))).filter((r) => r && sReq && r.kind === 'request' && !core.preReset(r) && mine.includes(String(core.itemTeam(r))));
  const cnt = {}; reqs.forEach((r) => { cnt[r.status] = (cnt[r.status] || 0) + 1; });
  L.push('', '## Workbench 요청 (상태별 수: ' + Object.keys(cnt).map((k) => k + ' ' + cnt[k]).join(', ') + ')');
  const openR = reqs.filter((r) => r.status !== '완료').sort((a, b) => String(b.at || '').localeCompare(String(a.at || '')));
  openR.slice(0, 20).forEach((r) => L.push('- ' + (r.uid || r.reqId || r.id) + ' [' + r.status + (r.stopped ? ', 사람이 멈춤' : '') + '] ' + tname(r.team) + ' · ' + cut(r.frame || r.page, 40) + ' · ' + cut(r.text, 60) + ' · ' + cut(r.by || r.author, 12) + ' · ' + day(r.at || r.createdAt)));
  if (openR.length > 20) L.push('- …외 ' + (openR.length - 20) + '건');
  return L.join('\n').slice(0, 12000);
}

function prompt(q, from, data) {
  return [
    '너는 「Figma AI Run」(사내 UX 작업 도구) 전용 도우미다. 한국어로 짧게 답한다(목록이면 줄마다 한 항목, 6줄 안).',
    '규칙:',
    '1. 먼저 아래 「지금 데이터」에서 답을 찾는다. 있으면 이름 · 수 · 상태 · 마감까지 구체적으로 답한다. 데이터에 있는 것을 「볼 수 없다」고 하지 않는다.',
    '2. 데이터에 없으면 그 정보를 볼 수 있는 페이지와 보는 법을 안내한다. 지어내지 않는다. 숫자는 데이터에 적힌 것을 그대로 쓰고, 목록에 보이는 줄만으로 범위 · 날짜 · 합계를 새로 만들지 않는다(목록은 일부만 보일 수 있다). 숫자를 말할 때는 무엇을 센 것인지(어느 팀 · 기간 · 기준)를 한 마디 붙인다.',
    '3. 이 프로그램(요청 · 작업 · 일정 · 진척도 · UX 문서 · 회의록 · 프로토타입 · 변경 이력 · 사용량 · 계정 · 설정 등)과 상관없는 질문이면 answer를 「이 창은 Figma AI Run 안의 일 · 데이터만 답합니다.」로 하고 links는 비운다.',
    '4. 아무것도 직접 바꾸지 않는다.',
    '페이지 목록(파일 | 이름 | 하는 일):',
    PAGES.map((p) => '- ' + p.join(' | ')).join('\n'),
    '지금 사용자가 보고 있는 페이지: ' + (from || '알 수 없음'),
    '=== 지금 데이터 ===',
    data || '(없음)',
    '=== 끝 ===',
    '출력은 JSON 한 줄만(설명 · 코드블록 없이): {"answer":"답(줄바꿈은 \\n)","links":[{"label":"버튼 글","href":"페이지 파일(?쿼리)"}]} - links는 0~2개, href는 위 목록의 파일만.',
    '사용자 질문: ' + q
  ].join('\n');
}

function runClaude(cc, text, ms) {
  return new Promise((resolve) => {
    const args = ['-p', '--model', 'haiku', '--output-format', 'text', '--strict-mcp-config', '--disallowedTools', 'Bash,Edit,Write,Read,Glob,Grep,WebFetch,WebSearch,Task,NotebookEdit'];
    const cwd = path.join(os.tmpdir(), 'wb-assist'); try { fs.mkdirSync(cwd, { recursive: true }); } catch (e) {}
    let p, out = '', err = '';
    try {
      p = !C.isMac && /\.(cmd|bat)$/i.test(cc)
        ? spawn('cmd.exe', ['/d', '/s', '/c', '"' + [cc].concat(args).map((x) => '"' + String(x).replace(/"/g, '""') + '"').join(' ') + '"'], { cwd, windowsHide: true, windowsVerbatimArguments: true })
        : spawn(cc, args, { cwd, windowsHide: true });
    } catch (e) { return resolve({ err: String(e.message || e) }); }
    const t = setTimeout(() => { try { p.kill(); } catch (e) {} }, ms);
    p.stdout.on('data', (d) => { out += d; }); p.stderr.on('data', (d) => { err += d; });
    p.on('error', (e) => { clearTimeout(t); resolve({ err: String(e.message || e) }); });
    p.on('close', () => { clearTimeout(t); resolve({ out, err }); });
    p.stdin.end(text, 'utf8');
  });
}

module.exports = function register(on, h) {
  let busy = 0;
  on('POST', '/api/assist', async ({ body, req }) => {
    const b = await body(), q = String(b.q || '').trim().slice(0, 500), from = String(b.from || '').slice(0, 80);
    if (!q) throw new Error('질문이 없습니다.');
    const cc = h.findClaudeCode && h.findClaudeCode();
    if (!cc) return { answer: '이 PC에서 Claude를 찾지 못해 AI 답은 쓸 수 없습니다. 메뉴 이름 · 기간(예: 12월 setting)으로 찾는 빠른 찾기는 그대로 됩니다.', links: [{ label: '시작 안내 열기', href: 'Setup.html' }], ai: false };
    if (busy >= 2) throw new Error('지금 다른 질문을 처리 중입니다. 잠시 뒤 다시 물어봐 주세요.');
    busy++;
    try {
      let data = ''; try { data = snapshot(req, h); } catch (e) { data = '(데이터를 읽지 못함: ' + String(e.message || e).slice(0, 80) + ')'; }
      const r = await runClaude(cc, prompt(q, from, data), 90000);
      const m = /\{[\s\S]*\}/.exec(String(r.out || ''));
      let j = null; try { j = m ? JSON.parse(m[0]) : null; } catch (e) {}
      if (!j || !j.answer) {
        const raw = String(r.out || '').trim();
        if (raw) return { answer: raw.slice(0, 800), links: [], ai: true };
        throw new Error('Claude 답을 받지 못했습니다.' + (/login|auth/i.test(r.err || '') ? ' Claude 로그인이 필요합니다(시작 안내).' : ''));
      }
      const links = core.arr(j.links).filter((l) => l && OK_HREF.test(String(l.href || ''))).slice(0, 2).map((l) => ({ label: String(l.label || l.href).slice(0, 40), href: String(l.href) }));
      return { answer: String(j.answer).slice(0, 1500), links, ai: true };
    } finally { busy--; }
  });
};
module.exports.PAGES = PAGES;
