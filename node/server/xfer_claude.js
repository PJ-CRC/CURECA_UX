'use strict';
// 플러그인 없이 옮기기(2026-12-23): 옮기기를 맡겼는데 ① · ② 파일의 플러그인이 꺼져 있으면 백그라운드 Claude가 한다.
//  Figma는 파일끼리 복사하는 API가 없어 복사 · 붙여넣기는 이 PC가 키로 하고(keys.js pasteNoPlug - 화면은 node-id 링크로 고른다),
//  플러그인이 하던 나머지(붙은 화면 찾기 · 제자리에 놓기 · 바꿔 끼우기)는 Claude가 use_figma로 아래 코드를 그대로 돌린다.
//  규칙은 플러그인 code.js xferPastePlace와 같게 둔다(한쪽을 고치면 같이). 차례 · 명령은 docs/claude/transfer-claude.md
const MAX = 10;   // 화면마다 약 20초씩 키보드 · 마우스를 못 쓰므로
const js = (o) => JSON.stringify(o).replace(/[\u2028\u2029]/g, ' ');
const HEAD = "const P=await figma.getNodeByIdAsync(D.page);if(!P||P.type!=='PAGE')return {error:'받는 작업 페이지를 찾지 못함'};await figma.setCurrentPageAsync(P);const N=s=>String(s).normalize('NFC').trim().slice(0,120),nm=new Set(D.frames.map(f=>N(f.name)));\n";
// 붙이기 전: 같은 이름으로 이미 있던 맨 위 노드(붙은 것과 헷갈리지 않게)
const beforeCode = (page, frames) => `const D=${js({ page, frames: frames.map((f) => ({ name: f.name })) })};\n${HEAD}return {before:P.children.filter(c=>nm.has(N(c.name))).map(c=>c.id).join(',')||'-'};`;
// 붙인 뒤: 새로 생긴 같은 이름 노드를 원본과 짝짓고 놓는다
const placeCode = (page, frames, before) => `const D=${js({ page, frames, before })};
${HEAD}const id=n=>n.id.split(':').map(Number),had=new Set(D.before);
const got=P.children.filter(c=>!had.has(c.id)&&nm.has(N(c.name))).sort((a,b)=>id(a)[0]-id(b)[0]||id(a)[1]-id(b)[1]);
const used=new Set(),pair=[],missing=[],kept=[];
for(const f of D.frames){const n=got.find(c=>!used.has(c.id)&&N(c.name)===N(f.name));if(n){used.add(n.id);pair.push({f,n});}else missing.push(f.name);}
let minX=Infinity,maxY=-Infinity;for(const c of P.children)if(!used.has(c.id)){minX=Math.min(minX,c.x);maxY=Math.max(maxY,c.y+c.height);}
const has=isFinite(minX);if(!has){minX=0;maxY=-400;}
const onPage=n=>{while(n&&n.type!=='PAGE')n=n.parent;return !!n&&n.id===P.id;};
for(const x of pair)if(x.f.old){const o=await figma.getNodeByIdAsync(x.f.old);if(o&&!o.removed&&onPage(o)&&!used.has(o.id)){if(o.type!=='SECTION'&&o.type===x.n.type&&N(o.name)===N(x.n.name))x.old=o;else kept.push(o.name);}}
const fresh=pair.filter(x=>!x.old),rel=fresh.every(x=>x.f.x!=null),sx=Math.min(...fresh.map(x=>x.f.x)),sy=Math.min(...fresh.map(x=>x.f.y));let nx=minX;
const made=[];
for(const {f,n,old} of pair){
if(old){const h=old.parent,a=old.x,b=old.y;h.insertChild(h.children.indexOf(old),n);n.x=a;n.y=b;old.remove();}
else if(rel){n.x=minX+f.x-sx;n.y=maxY+400+f.y-sy;}else{n.x=nx;n.y=maxY+400;nx+=n.width+100;}
made.push({from:f.from,to:n.id,name:n.name,replaced:!!old});}
return {made,missing,kept};`;
module.exports = { MAX, beforeCode, placeCode };
