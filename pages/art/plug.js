/* Hairline 그림(2026-12-16): plug.js - 원본은 hairline-create 스킬로 만들고 점검한 것. 한 페이지에 그림 하나라도 이름이 겹치지 않게 함수로 감쌌다 */
(function(){
/**
 * Plug: a wall socket and a plug on its cable, waiting a hand's width apart.
 * The pointer is put on the ground; the plug slides along the cable's line
 * toward it on a spring, never closer than the slider's gap, so it hovers just
 * short of plugging in. At rest the socket's two holes are bright; while the
 * pointer moves the plug, its prongs take the bright. The slider is the
 * closest gap, in world units.
 */
const {
  Cam, clamp, facing, fit, open, poly, prism, proj, rings, ringAt, rrect, unproj,
  spring, stepS, mk, pointer, put, register, disposer, solid,
} = HL;

const SX1 = 20, SY0 = 0, SY1 = 50, SH = 50;        // the wall box, its face at x = SX1
const HZ = 25, HY = [19, 31], HR = 2.6, HC = 25;    // the holes: height, their y, radius; the recess centre
const PR = 14, PL = 20, CL = 10, PH = 12;           // prong length, plug body and collar length, body half-height
const REST = 32, GMAX = 40, END = [140, 112];       // the gap at rest, the farthest, where the cable ends

/** A ring of samples drawn on the socket's face plane, u along y and v up. */
const onFace = (P, ring, x) => ring.map((q) => P(x, q.u, q.v));

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let gmin = value, over = null;

  const C = Cam(45, 0.5, 1.75);
  fit(C, [[0, SY0, 0], [SX1, SY1, 0], [0, SY0, SH], [0, SY1, SH], [SX1 + PR + GMAX + PL + CL, HC + PH, 0], [END[0], END[1], 0], [SX1 + PR + GMAX + PL, HC - PH, HZ + PH]], 200, 166);
  const P = proj(C), front = facing(C);

  const g = mk("g", {}, svg);
  // the socket, then its face plate and two holes, painted on its face
  const [sr, si] = rings(0, SY0, SX1, SY1, 6, 1.6);
  put(solid(g), prism(P, front, sr, si, 0, SH));
  mk("path", { d: poly(onFace(P, rrect(SY0 + 5, 5, SY1 - 5, SH - 5, 6, 5), SX1)), class: "nf lo" }, g);
  mk("path", { d: poly(onFace(P, rrect(HC - 13, HZ - 13, HC + 13, HZ + 13, 13, 6), SX1)), class: "nf" }, g);
  const holes = HY.map((y) => {
    const ring = rrect(y - HR, HZ - HR, y + HR, HZ + HR, HR, 5);
    return mk("path", { d: poly(onFace(P, ring, SX1)), class: "nf hi" }, g);
  });

  // prongs (far one first), the plug body with three grip ridges, the cable: all ride px
  const prongs = HY.map(() => solid(g));
  const body = solid(g), collar = solid(g);
  const cable = mk("path", { class: "nf" }, g);
  const sp = spring(SX1 + PR + REST);
  let drawn = NaN;

  function draw() {
    const px = Math.round(sp.x * 100) / 100;
    if (px === drawn) return;
    drawn = px;
    HY.forEach((y, k) => {
      const [r, i] = rings(px - PR, y - 1.9, px + 2, y + 1.9, 1.9, 0.6);
      put(prongs[k], prism(P, front, r, i, HZ - 1.9, HZ + 1.9));
    });
    const [br, bi] = rings(px, HC - PH, px + PL, HC + PH, 8, 1.8);
    put(body, prism(P, front, br, bi, HZ - PH, HZ + PH));
    const [cr, ci] = rings(px + PL - 2, HC - 6, px + PL + CL, HC + 6, 5, 1.2);
    put(collar, prism(P, front, cr, ci, HZ - 6, HZ + 6));
    // the cable leaves the back of the plug and sags to the floor, then runs off to its end
    const pts = [];
    for (let k = 0; k <= 24; k++) {
      const t = k / 24, a = 1 - t;
      const x0 = px + PL + CL, x = a * a * a * x0 + 3 * a * a * t * (x0 + 26) + 3 * a * t * t * (x0 + 12) + t * t * t * END[0];
      const y = a * a * a * HC + 3 * a * a * t * HC + 3 * a * t * t * (END[1] - 14) + t * t * t * END[1];
      const z = Math.max(0, HZ * a * a * (1 + 2 * t) - 8 * t * a);
      pts.push(P(x, y, z));
    }
    cable.setAttribute("d", open(pts));
  }

  const B = register(stage, (dt) => { const m = stepS(sp, dt); draw(); return m; });
  bag.add(B.unregister);

  function retarget() {
    const lo = SX1 + PR + gmin, hi = SX1 + PR + GMAX;
    sp.t = over ? clamp(over[0] - PL / 2, lo, hi) : SX1 + PR + REST;
    const on = over !== null;
    holes.forEach((h) => h.classList.toggle("hi", !on));
    prongs.forEach((s) => s.sil.classList.toggle("hi", on));
    read.textContent = on ? "gap " + Math.round(sp.t - SX1 - PR) : "rest";
    B.wake();
  }

  bag.add(pointer(stage, {
    move: (p) => { over = unproj(C, p[0], p[1], 0); retarget(); },
    leave: () => { over = null; retarget(); },
  }));
  bag.add(() => svg.replaceChildren());

  return {
    set: (v) => { gmin = v; retarget(); },
    destroy: bag.dispose,
  };
}

hairline({
  name: "plug",
  means: "A plug waits beside its socket: bring the pointer near and it slides in, stopping just short.",
  rules: [1, 3, 5, 8],
  range: [12, 5, 1],
  tour: [[300, 196], [232, 126], [266, 160], null],
  mount,
});

})();
