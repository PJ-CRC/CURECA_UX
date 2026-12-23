'use strict';
// 엑셀 도구가 함께 쓰는 경로 · 값 확인(2026-12-23 보안 점검 7번 F2 · F4 · F8 ~ F11 · F13).
//  받은 xlsx와 meta.json(깃으로 다른 PC에서 옴)은 믿지 않는다: 그 안의 경로가 풀린 폴더 · 문서 폴더 밖을 가리키면 이 PC의 다른 파일을 복사 · 지우기 · 덮어쓰기했다
const fs = require('fs'), path = require('path');
const IMG = { '.png': (b) => b.readUInt32BE(0) === 0x89504e47, '.jpg': (b) => b[0] === 0xff && b[1] === 0xd8, '.jpeg': (b) => b[0] === 0xff && b[1] === 0xd8,
  '.gif': (b) => b.toString('latin1', 0, 3) === 'GIF', '.webp': (b) => b.toString('latin1', 0, 4) === 'RIFF' && b.toString('latin1', 8, 12) === 'WEBP' };
const inside = (root, f) => { const r = path.relative(root, f); return !!r && !r.startsWith('..') && !path.isAbsolute(r); };
// 있는 파일: 링크를 따라간 실제 자리가 root 안이고 링크가 아닌 보통 파일
function realIn(root, rel) {
  try { const f = path.join(root, rel); if (!fs.lstatSync(f).isFile()) return ''; const r = fs.realpathSync(f); return inside(fs.realpathSync(root), r) ? r : ''; } catch (e) { return ''; }
}
// 문서 폴더 기준 상대 경로 글이 안전한지(.. · 드라이브 · \ · 제어 문자 없음)
const relOk = (rel, re) => typeof rel === 'string' && rel.length < 300 && !/[\\:\0-\x1f]/.test(rel) && !rel.startsWith('/') && !rel.split('/').some((s) => s === '..' || s === '.' || s === '' || s.startsWith('.')) && re.test(rel);
// 쓸 자리: 이미 있는 가장 가까운 폴더의 실제 자리가 root 안이고, 그 파일이 링크가 아닌지
function outPath(root, rel, re) {
  if (!relOk(rel, re)) return '';
  const f = path.join(root, rel), rr = fs.realpathSync(root); let d = path.dirname(f);
  while (!fs.existsSync(d)) d = path.dirname(d);
  const rd = fs.realpathSync(d); if (rd !== rr && !inside(rr, rd)) return '';
  try { if (!fs.lstatSync(f).isFile()) return ''; } catch (e) {}
  return f;
}
// 풀린 xlsx 안의 글 파일
const readIn = (root, rel) => { const f = realIn(root, rel); if (!f) return ''; try { return fs.readFileSync(f, 'utf8'); } catch (e) { return ''; } };
// 엑셀 그림: xl/media 바로 아래의 그림 파일만(내용의 앞부분도 그림이어야 한다)
function media(root, rel) {
  if (!/^xl\/media\/[^/\\]+$/.test(rel)) return ''; const ext = path.extname(rel).toLowerCase(); if (!IMG[ext]) return '';
  const f = realIn(root, rel); if (!f) return '';
  const b = Buffer.alloc(12); try { const fd = fs.openSync(f, 'r'); fs.readSync(fd, b, 0, 12, 0); fs.closeSync(fd); } catch (e) { return ''; }
  return IMG[ext](b) ? f : '';
}
const CSV = /\.csv$/i, STY = /\.styles\.json$/i, PIC = /(^|\/)images\/[^/]+_\d+\.(png|jpe?g|gif|webp)$/i;
function stop(msg) { console.error('멈춤: ' + msg + ' (아무것도 바꾸지 않았습니다)'); process.exit(1); }
const VA = { top: 'top', center: 'center', bottom: 'bottom', justify: 'top', distributed: 'center' };
const fontName = (n) => { n = String(n || '').trim(); return /^[\p{L}\p{N} ._-]{1,60}$/u.test(n) ? n : ''; };
module.exports = { realIn, relOk, outPath, readIn, media, stop, CSV, STY, PIC, VA, fontName };
