// Claude 채팅(2026-12-17): 모든 페이지 우측 하단 버튼(appnav.js)에서 화면 안 「빠른 찾기」로 못 알아들은 말만 여기로 온다.
//  이 PC의 Claude Code를 한 번(-p, haiku, 도구 · MCP 없이) 불러 「설명 + 이동할 페이지」를 JSON으로 받는다. 찾기 · 안내만 하고 아무것도 바꾸지 않는다.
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

function prompt(q, from) {
  return [
    '너는 「Figma AI Run」(사내 UX 작업 도구, 웹 페이지 모음)의 안내 도우미다. 한국어로 짧게(3문장 안) 답한다.',
    '할 일: 사용자가 찾는 기능 · 정보가 어느 페이지에 있는지, 어떻게 하는지 알려 주고 이동할 페이지를 고른다. 아무것도 직접 바꾸지 않는다. 모르면 모른다고 하고 지어내지 않는다.',
    '페이지 목록(파일 | 이름 | 하는 일):',
    PAGES.map((p) => '- ' + p.join(' | ')).join('\n'),
    '지금 사용자가 보고 있는 페이지: ' + (from || '알 수 없음'),
    '출력은 JSON 한 줄만(설명 · 코드블록 없이): {"answer":"답","links":[{"label":"버튼 글","href":"페이지 파일(?쿼리)"}]} - links는 0~2개, href는 위 목록의 파일만.',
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
  on('POST', '/api/assist', async ({ body }) => {
    const b = await body(), q = String(b.q || '').trim().slice(0, 500), from = String(b.from || '').slice(0, 80);
    if (!q) throw new Error('질문이 없습니다.');
    const cc = h.findClaudeCode && h.findClaudeCode();
    if (!cc) return { answer: '이 PC에서 Claude를 찾지 못해 AI 답은 쓸 수 없습니다. 메뉴 이름 · 기간(예: 12월 setting)으로 찾는 빠른 찾기는 그대로 됩니다.', links: [{ label: '시작 안내 열기', href: 'Setup.html' }], ai: false };
    if (busy >= 2) throw new Error('지금 다른 질문을 처리 중입니다. 잠시 뒤 다시 물어봐 주세요.');
    busy++;
    try {
      const r = await runClaude(cc, prompt(q, from), 90000);
      const m = /\{[\s\S]*\}/.exec(String(r.out || ''));
      let j = null; try { j = m ? JSON.parse(m[0]) : null; } catch (e) {}
      if (!j || !j.answer) {
        const raw = String(r.out || '').trim();
        if (raw) return { answer: raw.slice(0, 800), links: [], ai: true };
        throw new Error('Claude 답을 받지 못했습니다.' + (/login|auth/i.test(r.err || '') ? ' Claude 로그인이 필요합니다(시작 안내).' : ''));
      }
      const links = core.arr(j.links).filter((l) => l && OK_HREF.test(String(l.href || ''))).slice(0, 2).map((l) => ({ label: String(l.label || l.href).slice(0, 40), href: String(l.href) }));
      return { answer: String(j.answer).slice(0, 800), links, ai: true };
    } finally { busy--; }
  });
};
module.exports.PAGES = PAGES;
