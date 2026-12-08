'use strict';
// 수정본(UX 문서 rev/*.json)의 「요청한 사람」(2026-12-08).
//  수정본의 by는 실제로 고친 주체라 Claude가 고친 것은 모두 「Claude」로 남는다. 화면에는 요청한 사람만 보인다:
//   ① reqBy(2026-12-08부터 저장할 때 남김) ② by가 사람 이름이면 그대로 ③ 작업(J) · 요청(R) 번호로 찾기 -
//      이 PC면 작업 · 요청 목록, 다른 PC면 공유된 사용량 기록(.history/usage/{PC}_{번호}.json)의 by
//   ④ 그래도 없으면(채팅으로 고침 · 예전 작업) 그 PC의 작업자(.history/agents/{PC}.json user) ⑤ 끝까지 없으면 「Claude」
const fs = require('fs');
const path = require('path');
const core = require('./core');
const { C } = core;
const nn = (v) => (v == null ? '' : String(v));
const slugOf = (pc) => nn(pc).toLowerCase().replace(/[^a-z0-9-]/g, '-');

// 파일 내용은 바뀐 시각(mtime)이 같으면 다시 읽지 않는다
const cache = new Map();
function cached(p, read) {
  let m = 0; try { m = fs.statSync(p).mtimeMs; } catch (e) { return null; }
  const c = cache.get(p); if (c && c.m === m) return c.v;
  const v = read(p); cache.set(p, { m, v }); return v;
}
function localBy() {
  const o = {};
  // 목록 파일이 깨져 있어도 UX 문서 · 정책 목록이 실패하지 않게(2026-12-08 점검) - 이름만 못 찾는다
  const safe = (p) => { try { return core.readJson(p); } catch (e) { return null; } };
  const jj = cached(C.jobFile, safe); core.arr(jj && jj.items).forEach((x) => { if (x && x.id) o[nn(x.id)] = nn(x.by); });
  const rr = cached(C.reqFile, safe); core.arr(rr && rr.items).forEach((x) => { if (x && x.id) o[nn(x.id)] = nn(x.author || x.by); });
  return o;
}
function sharedBy(slug, id) {
  if (!/^[a-z0-9-]+$/.test(slug) || !/^[JR]\d+$/.test(id)) return '';
  const e = cached(path.join(C.histUsage, slug + '_' + id + '.json'), core.readJson);
  return e ? nn(e.by) : '';
}
function pcUser(slug) {
  if (!/^[a-z0-9-]+$/.test(slug)) return '';
  const a = cached(path.join(C.histDir, 'agents', slug + '.json'), core.readJson);
  return a ? nn(a.user) : '';
}
/* who(j): 수정본 정보 하나 → 요청한 사람. L = localBy() 결과(여러 개를 볼 때 한 번만 만든다) */
function who(j, L) {
  if (!j) return '';
  if (nn(j.reqBy)) return nn(j.reqBy);
  const by = nn(j.by);
  if (by && by !== 'Claude') return by;
  const id = nn(j.jobId), pc = nn(j.pc), slug = slugOf(pc);
  if (id) {
    if (pc === C.pcName) { const v = (L || localBy())[id]; if (v) return v; }
    const v = sharedBy(slug, id); if (v) return v;
  }
  return pcUser(slug) || by || '';
}
module.exports = { who, localBy };
