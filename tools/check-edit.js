// 개발 PC 전용 훅(2026-12-16): Claude가 pages/*.html · *.js · node/**/*.js를 고친 직후 문법만 점검한다.
//  .claude/settings.local.json의 PostToolUse(Edit|Write)가 부른다. 배포 목록에 없다.
//  오류가 있으면 종료 코드 2로 stderr에 알려 Claude가 바로 고친다. 문제없으면 아무것도 출력하지 않는다.
'use strict';
const fs = require('fs'), vm = require('vm'), path = require('path');
let raw = '';
process.stdin.on('data', (d) => { raw += d; }).on('end', () => {
  let f = '';
  try { const j = JSON.parse(raw); f = (j.tool_input && (j.tool_input.file_path || j.tool_input.path)) || ''; } catch (e) { return; }
  const p = f.replace(/\\/g, '/');
  if (!/\/(pages|node)\/[^]*\.(html|js)$/i.test(p) || !fs.existsSync(f)) return;
  const src = fs.readFileSync(f, 'utf8'), errs = [];
  const check = (code, label, line0) => {
    try { new vm.Script(code, { filename: label, lineOffset: line0 }); }
    catch (e) {
      const m = /:(\d+)\s*$/m.exec(String(e.stack).split('\n')[0]);
      errs.push(`${path.basename(f)}${m ? ':' + m[1] : ''} ${e.message}`);
    }
  };
  if (/\.js$/i.test(p)) {
    // 서버 · 도구 js(CommonJS)는 함수로 감싸 require · module · return을 받게 한다. #! 줄은 뺀다
    check('(function(exports,require,module,__filename,__dirname){' + src.replace(/^#!.*/, '') + '\n})', f, 0);
  } else {
    const re = /<script(\s[^>]*)?>([\s\S]*?)<\/script>/gi; let m;
    while ((m = re.exec(src))) {
      const attrs = m[1] || '';
      if (/\ssrc=/i.test(attrs) || (/\stype=/i.test(attrs) && !/type=["']?text\/javascript/i.test(attrs))) continue;
      const line0 = src.slice(0, m.index).split('\n').length - 1;
      check(m[2], f, line0);
    }
  }
  if (errs.length) { process.stderr.write('문법 오류 - 바로 고친다:\n' + errs.join('\n') + '\n'); process.exit(2); }
});
