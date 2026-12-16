/* Hairline 그림(2026-12-16): tray.js - 원본은 hairline-create 스킬로 만들고 점검한 것. 한 페이지에 그림 하나라도 이름이 겹치지 않게 함수로 감쌌다 */
(function(){
/**
 * Tray: a cabinet of three stacked letter trays, all of them empty. The tray
 * nearest the pointer slides out toward the viewer, the others slide home,
 * staggered outwards from it on the 700ms lift curve, and its open rim takes
 * the bright stroke: nothing inside. At rest the middle tray is half out and
 * its rim is the bright mark. The slider is how far the chosen tray comes out.
 */
const {
  Cam, facing, fit, hull, open, poly, proj, ringAt, rrect, run,
  tdone, tset, tval, tween, disposer, mk, pointer, register,
} = HL;

const N = 3, L = 92, D = 62, H = 16, WT = 2.6, R = 6;
const REST = [5, 18, 0], STEP = 45;

/** Tray k pulled out by o, as [d, class] paths, back to front. */
function trayPaths(P, front, k, o) {
  const z0 = k * H, z1 = z0 + H, y0 = o, y1 = D + o;
  const outer = rrect(0, y0, L, y1, R, 6), inner = rrect(WT, y0 + WT, L - WT, y1 - WT, R - WT, 6);
  const hx = L / 2, onFront = (ring) => ring.map((q) => P(q.u, y1, q.v));
  return {
    sil: poly(hull(ringAt(P, outer, z0).concat(ringAt(P, outer, z1)))),
    edge: open(ringAt(P, run(outer, front), z1)),
    rim: poly(ringAt(P, inner, z1)),
    seam: open(ringAt(P, run(inner, (q) => !front(q)), z0 + 2.2)),
    pull: poly(onFront(rrect(hx - 12, z0 + 4, hx + 12, z0 + 10.5, 3, 5))),
    pullIn: poly(onFront(rrect(hx - 10.4, z0 + 5.6, hx + 10.4, z0 + 8.9, 1.6, 5))),
  };
}

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let out = value;

  const C = Cam(45, 0.5, 1.72);
  fit(C, [[0, 0, 0], [L, 0, 0], [0, D + 34, 0], [L, D + 34, 0], [0, 0, N * H], [L, 0, N * H], [0, D + 34, N * H]], 200, 166);
  const P = proj(C), front = facing(C);

  const g = mk("g", {}, svg);
  // bottom tray first: each tray above covers the one below
  const trays = [];
  for (let k = 0; k < N; k++) {
    const grp = mk("g", {}, g);
    const el = {
      sil: mk("path", { class: "sil" }, grp),
      seam: mk("path", { class: "nf lo" }, grp),
      edge: mk("path", { class: "nf lo" }, grp),
      rim: mk("path", { class: "nf" }, grp),
      pull: mk("path", { class: "nf" }, grp),
      pullIn: mk("path", { class: "nf lo" }, grp),
    };
    trays.push({ k, el, tw: tween(REST[k]), drawn: NaN });
  }

  function draw(t, o) {
    if (o === t.drawn) return;
    t.drawn = o;
    const q = trayPaths(P, front, t.k, o);
    for (const key in t.el) t.el[key].setAttribute("d", q[key]);
  }

  const B = register(stage, (_dt, now) => {
    let moving = false;
    for (const t of trays) { draw(t, Math.round(tval(t.tw, now) * 100) / 100); if (!tdone(t.tw, now)) moving = true; }
    return moving;
  });
  bag.add(B.unregister);

  // hit: the nearest tray by its front face in the home pose, which never moves
  const homes = trays.map((t) => P(L / 2, D, t.k * H + H / 2));
  function hit([x, y]) {
    let best = -1, bd = 64;
    homes.forEach((h, k) => { const d = Math.hypot(x - h[0], (y - h[1]) * 1.6); if (d < bd) { bd = d; best = k; } });
    return best;
  }

  let act = -2;
  function setActive(a) {
    if (a === act) return;
    const now = performance.now(), from = a >= 0 ? a : act >= 0 ? act : 1;
    act = a;
    trays.forEach((t, k) => {
      tset(t.tw, a < 0 ? REST[k] : k === a ? out : 0, now, Math.abs(k - from) * STEP);
      t.el.rim.classList.toggle("hi", a < 0 ? k === 1 : k === a);
    });
    read.textContent = a < 0 ? "rest" : "tray " + (N - a) + " · 0";
    B.wake();
  }
  setActive(-1);

  bag.add(pointer(stage, { move: (p) => setActive(hit(p)), leave: () => setActive(-1) }));
  bag.add(() => svg.replaceChildren());

  return {
    set: (v) => { out = v; if (act >= 0) { const a = act; act = -2; setActive(a); } },
    destroy: bag.dispose,
  };
}

hairline({
  name: "tray",
  means: "Three stacked letter trays, all empty: the one under the pointer slides out to show there is nothing in it.",
  rules: [1, 2, 5, 10],
  range: [14, 26, 34],
  tour: [[183, 151], [183, 198], null],
  mount,
});

})();
