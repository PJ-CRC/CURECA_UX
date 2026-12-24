'use strict';
// 플러그인 없이 옮기기(2026-12-23): 옮기기를 맡겼는데 ① · ② 파일의 플러그인이 꺼져 있으면 백그라운드 Claude가 한다.
//  Figma는 파일끼리 복사하는 API가 없어 복사 · 붙여넣기는 이 PC가 키로 하고(keys.js pasteNoPlug - 화면은 node-id 링크로 고른다),
//  플러그인이 하던 나머지(원본 위치 읽기 · 붙은 화면 찾기 · 제자리에 놓기)는 Claude가 use_figma로 아래 코드를 그대로 돌린다.
//  놓는 규칙은 플러그인 code.js의 XPUT 구간을 그대로 읽어 쓴다(두 벌로 두지 않음). 차례 · 명령은 docs/claude/transfer-claude.md
const fs = require('fs'), path = require('path');
const MAX = 10;   // 화면마다 약 20초씩 키보드 · 마우스를 못 쓰므로
const js = (o) => JSON.stringify(o).replace(/[\u2028\u2029]/g, ' ');
const rule = () => { const t = fs.readFileSync(path.join(__dirname, '..', '..', 'figma_plugin', 'code.js'), 'utf8').replace(/\r\n/g, '\n'), a = t.indexOf('/*XPUT:S'), b = t.indexOf('/*XPUT:E*/'); if (a < 0 || b < a) throw new Error('놓는 규칙(XPUT)을 플러그인 파일에서 찾지 못했습니다'); return t.slice(t.indexOf('*/', a) + 2, b).replace(/^\s+/gm, ''); };
const cut = (r, a, b) => { const i = r.indexOf(a), k = r.indexOf(b, i); if (i < 0 || k < 0) throw new Error('놓는 규칙(XPUT)의 모양이 바뀌었습니다: ' + a); return r.slice(i, k); };
const infoFns = () => { const r = rule(); return r.slice(0, r.indexOf('async function xPut')); };
const goalFns = () => cut(rule(), 'const xTexts', '// 바꿔 끼우기 직전');
const page = (id, who) => `const P=await figma.getNodeByIdAsync('${id}');if(!P||P.type!=='PAGE')return {error:'${who} 작업 페이지를 찾지 못함'};await figma.setCurrentPageAsync(P);\n`;
// 붙이기 전 ①(보내는 파일): 옮길 화면의 원본 위치 · 확인값
const srcCode = (pid, ids, key) => infoFns() + goalFns() + page(pid, '보내는') + `const U=xUnits(P),src=[];for(const id of ${js(ids)}){const n=await figma.getNodeByIdAsync(id);if(n)src.push(Object.assign({from:id,name:n.name,goals:await xGoals(n,'${key}')},xInfo(n,U)));}return {src};`;
// 붙이기 전 ②(받는 파일): 같은 이름으로 이미 있던 노드(붙은 것과 헷갈리지 않게)
const beforeCode = (pid, names) => infoFns() + page(pid, '받는') + `const nm=new Set(${js(names)}.map(xN));return {before:xUnits(P).filter(c=>nm.has(xN(c.name))).map(c=>c.id)};`;
// 붙인 뒤 ②: 새로 생긴 같은 이름 노드를 찾아 놓고, 링크를 이 파일의 같은 페이지 · 화면으로 바꾼다
const placeCode = (pid, frames, before, opt) => rule() + page(pid, '받는') + `const F=${js(frames)},had=new Set(${js(before)}),nm=new Set(F.map(f=>xN(f.name))),id=n=>n.id.split(':').map(Number);
const got=xUnits(P).filter(c=>!had.has(c.id)&&nm.has(xN(c.name))&&!had.has(c.parent.id)&&!(c.parent.type==='SECTION'&&nm.has(xN(c.parent.name)))).sort((a,b)=>id(a)[0]-id(b)[0]||id(a)[1]-id(b)[1]);
const O=${js(Object.assign({ ms: 40000 }, opt))},r=await xPut(P,got,F,O);if(r.made.length)try{r.links=await xLink(O);}catch(e){r.links={err:String(e&&e.message||e).slice(0,160)};}return r;`;
module.exports = { MAX, srcCode, beforeCode, placeCode };
