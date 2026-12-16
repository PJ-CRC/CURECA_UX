#!/usr/bin/env node
'use strict';
// 큰 문서 부분 읽기(2026-12-16, 토큰 줄이기): 작업 기록 · 흐름 문서 · 규칙 문서를 통째로 읽으면 그 내용이 대화에 남아 차례마다 다시 실린다.
//  목차를 먼저 보고 필요한 절만 꺼낸다. 문서 내용은 바꾸지 않는다(읽기만).
//   node node/wb-read.js 파일...                 목차(제목 · 줄 번호 · 크기). 6KB 아래 파일은 통째로
//   node node/wb-read.js 파일 --head             머리말(---) + 제목 + 처음 두 절(작업 기록이면 「단계」 · 「요청」) + 목차
//   node node/wb-read.js 파일 --sec 근거 --sec 설계   제목에 그 글자가 든 절(아래 하위 절 포함)
//   node node/wb-read.js 파일 --all              통째로(작은 파일이 아닌데 꼭 전부 필요할 때만)
const fs = require('fs');
const args = process.argv.slice(2), files = [], secs = []; let head = false, all = false;
for (let i = 0; i < args.length; i++) {
  if (args[i] === '--sec') secs.push(String(args[++i] || ''));
  else if (args[i] === '--head') head = true;
  else if (args[i] === '--all') all = true;
  else files.push(args[i]);
}
if (!files.length) { console.log('쓰는 법: node node/wb-read.js 파일 [--head] [--sec 제목일부]... [--all]'); process.exit(1); }
const SMALL = 6 * 1024, kb = (n) => (n / 1024).toFixed(1) + 'KB';
for (const f of files) {
  let t; try { t = fs.readFileSync(f, 'utf8').replace(/^﻿/, ''); } catch (e) { console.log(`# ${f}: 읽지 못함 (${e.code || e.message})`); continue; }
  const L = t.split(/\r?\n/), bytes = Buffer.byteLength(t);
  // 제목 줄(코드 블록 안은 뺌)
  const hs = []; let fence = false;
  L.forEach((ln, i) => { if (/^\s*```/.test(ln)) fence = !fence; const m = !fence && /^(#{1,6})\s+(.*)$/.exec(ln); if (m) hs.push({ i, lv: m[1].length, title: m[2].trim() }); });
  const end = (k) => { const h = hs[k]; for (let j = k + 1; j < hs.length; j++) if (hs[j].lv <= h.lv) return hs[j].i; return L.length; };
  const toc = () => hs.map((h, k) => `${'  '.repeat(h.lv - 1)}L${h.i + 1} ${'#'.repeat(h.lv)} ${h.title} (${kb(Buffer.byteLength(L.slice(h.i, end(k)).join('\n')))})`).join('\n');
  console.log(`=== ${f} (${kb(bytes)}, ${L.length}줄)`);
  if (all || (!head && !secs.length && bytes <= SMALL)) { console.log(t); continue; }
  if (head) {
    let stop = L.length, n2 = 0;
    for (const h of hs) if (h.lv === 2 && ++n2 === 3) { stop = h.i; break; }
    console.log(L.slice(0, stop).join('\n'));
    console.log('--- 목차');
    console.log(toc());
  }
  for (const s of secs) {
    const hit = hs.map((h, k) => ({ h, k })).filter((x) => x.h.title.includes(s));
    if (!hit.length) { console.log(`--- 「${s}」 절 없음. 목차:\n${toc()}`); continue; }
    for (const x of hit) { if (hit.some((y) => y.k < x.k && end(y.k) > x.h.i)) continue; console.log(`--- L${x.h.i + 1}`); console.log(L.slice(x.h.i, end(x.k)).join('\n')); }
  }
  if (!head && !secs.length) console.log(toc());
}
