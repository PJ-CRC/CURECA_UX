#!/usr/bin/env node
'use strict';
// Workbench 명령(2026-12-16, 토큰 줄이기): 요청 · 작업 갱신과 Figma 글자 읽기를 한 줄로.
//  예전에는 차례마다 JSON 파일을 만들고 curl을 부르는 명령을 셸마다 다르게 새로 짰다(한글 깨짐 · 변형 수십 가지).
//   node node/wb.js req R012 status=완료 --note-file workbench/tmp/n.md [--json workbench/tmp/x.json]
//   node node/wb.js job J281 status=대기 --note-file n.md
//   node node/wb.js get req R012 | get job J281        지금 상태 · note 한 덩어리
//   node node/wb.js figma {fileKey} {nodeId,nodeId...} [--depth N]   프레임 · 섹션의 글자(Figma 토큰이 있는 PC)
//   node node/wb.js xfer J123 before | keys 파일 | place | done 파일   플러그인 없이 옮기기(docs/claude/transfer-claude.md)
//  status는 한글(완료 · 보류 · 대기 · 진행 중 · 실패 · 취소) 또는 done · hold · wait · run · fail · cancel.
//  한글 글(note 등)은 명령줄에 쓰지 말고 --note-file · --json 파일로(윈도우 명령줄은 한글이 깨질 수 있다).
const fs = require('fs');
const PORT = process.env.UXAI_PORT || 8765, BASE = `http://127.0.0.1:${PORT}`;
const ST = { done: '완료', hold: '보류', wait: '대기', run: '진행 중', fail: '실패', cancel: '취소' };
const [cmd, ...rest] = process.argv.slice(2);
const die = (m) => { console.log('오류: ' + m); process.exit(1); };
const rd = (f) => { try { return fs.readFileSync(f, 'utf8').replace(/^﻿/, ''); } catch (e) { die(`${f} 읽지 못함 (${e.code || e.message})`); } };
async function call(method, p, body) {
  const r = await fetch(BASE + p, { method, headers: body ? { 'Content-Type': 'application/json; charset=utf-8' } : {}, body: body ? JSON.stringify(body) : undefined });
  const t = await r.text(); let j; try { j = JSON.parse(t); } catch (e) { j = { raw: t }; }
  if (!r.ok || j.error) die((j.error || t).toString().slice(0, 300));
  return j;
}
const kindPath = (k) => k === 'req' ? '/api/requests' : k === 'job' ? '/api/jobs' : die('req 또는 job');
(async () => {
  if (cmd === 'req' || cmd === 'job') {
    const id = rest[0]; if (!/^[RJ]\d{3,}$/.test(id || '')) die('ID가 필요합니다(R012 · J281)');
    const body = { action: 'update', id, by: 'Claude' };
    for (let i = 1; i < rest.length; i++) {
      const a = rest[i];
      if (a === '--note-file') body.note = rd(rest[++i]).trim();
      else if (a === '--json') Object.assign(body, JSON.parse(rd(rest[++i])));
      else if (a === '--force') body.force = true;
      else if (/^[\w.]+=/.test(a)) { const k = a.slice(0, a.indexOf('=')), v = a.slice(a.indexOf('=') + 1); body[k] = k === 'status' ? (ST[v] || v) : v; }
      else die('알 수 없는 인자: ' + a);
    }
    const j = await call('POST', kindPath(cmd), body), x = j.item || j.job || j.request || j;
    console.log(`ok ${id} · ${x.status || body.status || ''}${x.updatedAt ? ' · ' + x.updatedAt : ''}`);
  } else if (cmd === 'get') {
    const [k, id] = rest, j = await call('GET', kindPath(k)), x = (j.items || []).find((i) => i && i.id === id);
    if (!x) die(id + ' 없음');
    const o = {}; for (const f of ['id', 'status', 'team', 'kind', 'fileKey', 'nodeId', 'frame', 'page', 'by', 'author', 'text', 'note', 'updatedAt']) if (x[f] != null && x[f] !== '') o[f] = x[f];
    if (x.ask) o.ask = x.ask; if (Array.isArray(x.replies) && x.replies.length) o.replies = x.replies.slice(-3);
    console.log(JSON.stringify(o, null, 1));
  } else if (cmd === 'xfer') {
    const [id, step, arg] = rest; if (!/^J\d{3,}$/.test(id || '')) die('작업 ID가 필요합니다');
    const code = async (s) => { for (const c of (await call('GET', `/api/transfer/code?id=${id}&step=${s}`)).list) console.log(`== ${c.who} fileKey ${c.fileKey}\n${c.code}`); };
    if (step === 'before' || step === 'place') await code(step);
    else if (step === 'keys') {
      await call('POST', '/api/transfer', Object.assign({ action: 'keys', id }, JSON.parse(rd(arg))));
      for (;;) { await new Promise((r) => setTimeout(r, 1500)); const x = ((await call('GET', '/api/jobs?kind=transfer')).items || []).find((i) => i.id === id); if (!x) die(id + ' 없음'); if (x.phase !== 'keying') { console.log((x.phase === 'place' ? 'ok ' : x.status + ' ') + x.note); if (x.phase === 'place') await code('place'); break; } }
    } else if (step === 'done') { const x = (await call('POST', '/api/transfer', Object.assign({ action: 'done', id }, JSON.parse(rd(arg))))).job; console.log(x.status + ' · ' + x.note); }
    else die('before · keys · place · done');
  } else if (cmd === 'figma') {
    const [key, ids] = rest; if (!key || !ids) die('node node/wb.js figma {fileKey} {nodeId,...}');
    const di = rest.indexOf('--depth'), q = `key=${encodeURIComponent(key)}&ids=${encodeURIComponent(ids)}` + (di > 0 ? `&depth=${encodeURIComponent(rest[di + 1])}` : '');
    const j = await call('GET', '/api/figma/texts?' + q);
    if (!j.token) die('이 PC에 Figma 토큰이 없습니다 - use_figma로 읽으세요');
    console.log(j.text);
  } else {
    console.log('쓰는 법: node node/wb.js req|job ID status=… [--note-file f] [--json f] [--force] · get req|job ID · figma fileKey ids [--depth N]');
    process.exit(1);
  }
})().catch((e) => die(e.message));
