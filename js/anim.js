/* FITNESS OS V2 — Exercise animation engine
 * Custom SVG skeleton driven by per-exercise joint-angle keyframes.
 * Angles are in degrees, math convention: 0 = forward (right), 90 = up, 180 = back, -90 = down.
 * Side view faces right. A few motions (lateral raise, shrug, side bend, jacks...) use a front view.
 */
(function (G) {
  'use strict';
  const FOS = (G.FOS = G.FOS || {});
  const L = { torso: 58, neck: 9, thigh: 42, shin: 42, ua: 30, fa: 28, foot: 15 };
  const GROUND = 188, W = 300, H = 244, VY = -24;
  const rad = d => d * Math.PI / 180;
  const C = (en, ms) => [en, ms];
  const cue = {
    start: C('Starting position', 'Posisi permulaan'),
    down: C('Lower with control', 'Turun dengan terkawal'),
    bottom: C('Bottom position', 'Posisi bawah'),
    up: C('Drive up', 'Tolak ke atas'),
    top: C('Top – squeeze', 'Atas – kuncikan otot'),
    ret: C('Return to start', 'Kembali ke permulaan'),
    pull: C('Pull', 'Tarik'),
    ext: C('Extend', 'Luruskan'),
    curl: C('Curl up', 'Gulung ke atas'),
    contract: C('Peak contraction', 'Kontraksi puncak'),
    hold: C('Hold the position', 'Kekalkan posisi'),
    hinge: C('Hinge at the hips', 'Condong dari pinggul'),
    stand: C('Stand tall', 'Berdiri tegak'),
    lift: C('Lift', 'Angkat'),
    cycle: C('Continuous motion', 'Gerakan berterusan')
  };
  const P = (t, th, sh, ua, fa, x) => Object.assign({ t, th, sh, ua, fa }, x || {});
  const F = (pose, c) => Object.assign({}, pose, { cue: cue[c] || c });

  /* ---------- Motion library ---------- */
  const STAND = { t: 90, th: -90, sh: -90 };
  const M = {};
  const mk = (key, def) => (M[key] = Object.assign({ view: 'side', mode: 'stand', loop: 'pp', dur: 3600 }, def));

  // SQUAT FAMILY
  mk('squat', { frames: [F(P(90, -90, -90, 0, 0), 'start'), F(P(55, -5, -105, 0, 0), 'bottom')], hl: ['quads', 'glutes'], dur: 4000 });
  mk('squat_back', { prop: 'bb', frames: [F(P(88, -90, -90, -110, 70), 'start'), F(P(52, -5, -105, -110, 70), 'bottom')], dur: 4200 });
  mk('squat_goblet', { prop: 'kb', frames: [F(P(90, -90, -90, -80, 60), 'start'), F(P(68, -5, -105, -80, 60), 'bottom')], dur: 4200 });
  mk('squat_front', { prop: 'bb', frames: [F(P(90, -90, -90, 0, 170), 'start'), F(P(70, -5, -105, 0, 170), 'bottom')], dur: 4200 });
  mk('lunge', { prop: 'db', frames: [F(P(90, -66, -66, -90, -90, { th2: -114, sh2: -114 }), 'start'), F(P(88, 0, -95, -90, -90, { th2: -100, sh2: -175 }), 'bottom')], dur: 4200 });
  // HINGE FAMILY
  mk('hinge_dl', { prop: 'bb', frames: [F(P(40, -30, -100, -90, -90), 'start'), F(P(90, -90, -90, -90, -90), 'top')], dur: 4200 });
  mk('hinge_rdl', { prop: 'bb', frames: [F(P(90, -90, -90, -90, -90), 'stand'), F(P(25, -75, -95, -130, -130), 'hinge')], dur: 4200 });
  mk('hinge_gm', { prop: 'bb', frames: [F(P(90, -90, -90, -110, 70), 'stand'), F(P(28, -75, -95, -110, 70), 'hinge')], dur: 4200 });
  mk('kb_swing', { prop: 'kb', frames: [F(P(38, -55, -95, -125, -125), 'hinge'), F(P(90, -85, -90, 0, 0), 'up')], dur: 2200, loop: 'pp' });
  // ARMS
  mk('curl', { prop: 'db', frames: [F(P(90, -90, -90, -92, -95), 'start'), F(P(90, -90, -90, -92, 50), 'curl')], dur: 3400 });
  mk('pushdown', { cable: [175, 24], prop: 'bar', frames: [F(P(86, -90, -90, -85, 20), 'start'), F(P(86, -90, -90, -85, -82), 'ext')], dur: 3200 });
  mk('oh_ext', { prop: 'db', frames: [F(P(90, -90, -90, 92, 240), 'bottom'), F(P(90, -90, -90, 92, 90), 'ext')], dur: 3600 });
  mk('skull', { mode: 'lying', prop: 'bb', frames: [F(P(180, 0, -90, 95, 95), 'start'), F(P(180, 0, -90, 95, 170), 'down')], dur: 3600, lie: { hip: [175, 146] } });
  mk('raise_front', { prop: 'db', frames: [F(P(90, -90, -90, -90, -90), 'start'), F(P(90, -90, -90, 5, 5), 'top')], dur: 3400 });
  // PRESSES
  mk('press_ohp', { prop: 'db', frames: [F(P(90, -90, -90, -60, 95), 'start'), F(P(90, -90, -90, 88, 92), 'top')], dur: 3600 });
  mk('press_seated', { mode: 'seat', prop: 'db', seat: { hip: [120, 140], back: 92 }, frames: [F(P(92, 0, -90, -60, 95), 'start'), F(P(92, 0, -90, 88, 92), 'top')], dur: 3600 });
  mk('bench', { mode: 'lying', prop: 'bb', frames: [F(P(180, 0, -90, 80, 88), 'start'), F(P(180, 0, -90, -35, 80), 'bottom')], dur: 3800, lie: { hip: [175, 146] }, order: 'topfirst' });
  mk('bench_incline', { mode: 'lying', prop: 'db', frames: [F(P(145, 0, -90, 75, 85), 'start'), F(P(145, 0, -90, -45, 75), 'bottom')], dur: 3800, lie: { hip: [175, 146] } });
  mk('fly', { mode: 'lying', prop: 'db', frames: [F(P(180, 0, -90, 88, 88), 'start'), F(P(180, 0, -90, -15, -25), 'bottom')], dur: 3800, lie: { hip: [175, 146] } });
  mk('pushup', { mode: 'ankle', ax: 52, frames: [F(P(22, 202, 202, -90, -90, { hand: [188, GROUND] }), 'start'), F(P(10, 190, 190, -90, -90, { hand: [188, GROUND] }), 'bottom')], dur: 3600, bend: -1 });
  mk('plank', { mode: 'ankle', ax: 60, hold: true, frames: [F(P(11.5, 191.5, 191.5, -90, 0), 'hold')], dur: 3000 });
  // PULLS
  mk('row_bent', { prop: 'bb', frames: [F(P(35, -55, -100, -95, -95), 'start'), F(P(35, -55, -100, -165, -100), 'pull')], dur: 3400 });
  mk('row_cable', { mode: 'seat', cable: [262, 150], prop: 'bar', seat: { hip: [105, 140], back: 80, noBack: true }, frames: [F(P(80, 0, -90, 5, 5), 'start'), F(P(95, 0, -90, -170, -5), 'pull')], dur: 3600 });
  mk('pulldown', { mode: 'seat', cable: [150, 12], prop: 'bar', seat: { hip: [120, 142], back: 98 }, frames: [F(P(95, 0, -90, 80, 80), 'start'), F(P(106, 0, -90, -95, 60), 'pull')], dur: 3800 });
  mk('pullup', { mode: 'hang', hang: [150, -8], frames: [F(P(92, -85, -100, 90, 90), 'start'), F(P(96, -80, -115, -100, 50), 'pull')], dur: 4200, bar: true });
  mk('knee_raise', { mode: 'hang', hang: [150, -8], frames: [F(P(92, -85, -95, 90, 90), 'start'), F(P(80, 5, -85, 90, 90), 'top')], dur: 3400, bar: true });
  mk('leg_raise_hang', { mode: 'hang', hang: [150, -8], frames: [F(P(92, -88, -88, 90, 90), 'start'), F(P(80, 3, 3, 90, 90), 'top')], dur: 3600, bar: true });
  // LEGS (machines / bench)
  mk('leg_ext', { mode: 'seat', seat: { hip: [105, 140], back: 100 }, frames: [F(P(100, -5, -95, -80, -20), 'start'), F(P(100, -5, 0, -80, -20), 'ext')], dur: 3400 });
  mk('leg_curl', { mode: 'lying', lie: { hip: [100, 146], under: -1 }, frames: [F(P(0, 180, 180, -30, 0), 'start'), F(P(0, 180, 100, -30, 0), 'contract')], dur: 3400 });
  mk('leg_press', { mode: 'lying', lie: { hip: [100, 150] }, platform: true, frames: [F(P(135, 40, 40, -80, -20), 'start'), F(P(135, 82, -15, -80, -20), 'bottom')], dur: 4000, order: 'topfirst' });
  mk('hip_thrust', { mode: 'shoulder', sho: [78, 160], bench: 'upper', prop: 'bb', frames: [F(P(160, 50, -75, 0, 0), 'bottom'), F(P(195, 5, -90, 0, 0), 'top')], dur: 3600 });
  mk('calf_raise', { prop: 'db', frames: [F(P(90, -90, -90, -90, -90, { ft: 0 }), 'bottom'), F(P(90, -90, -90, -90, -90, { ft: 50 }), 'top')], dur: 3000 });
  mk('glute_kick', { cable: [40, 150], frames: [F(P(55, -80, -92, 5, 5, { th2: -95, sh2: -95 }), 'start'), F(P(55, -80, -92, 5, 5, { th2: -140, sh2: -150 }), 'top')], dur: 3200, kick: true });
  // CORE
  mk('crunch', { mode: 'floor', frames: [F(P(180, 45, -70, 100, 190), 'start'), F(P(150, 45, -70, 100, 190), 'contract')], dur: 3000 });
  mk('situp', { mode: 'floor', frames: [F(P(180, 45, -70, 100, 190), 'start'), F(P(100, 45, -70, 100, 190), 'top')], dur: 3600 });
  mk('leg_raise_lying', { mode: 'floor', frames: [F(P(180, 2, 2, -60, -60), 'start'), F(P(180, 88, 88, -60, -60), 'top')], dur: 3600 });
  mk('superman', { mode: 'floor', frames: [F(P(0, 180, 180, 5, 5), 'start'), F(P(24, 165, 160, 28, 28), 'top')], dur: 3600, lie: { hip: [110, 180] } });
  // STRETCH / MOBILITY HOLDS
  mk('quad_stretch', { hold: true, frames: [F(P(90, -90, -90, -90, -90, { th2: -95, sh2: 165, handTo: 'an2' }), 'hold')], dur: 3000 });
  mk('hip_flexor', { hold: true, frames: [F(P(95, 0, -95, -60, 150, { th2: -100, sh2: -175 }), 'hold')], dur: 3000 });
  mk('ham_stretch', { hold: true, frames: [F(P(8, -90, -90, -80, -80), 'hold')], dur: 3000 });
  // CARDIO (procedural)
  mk('walk', { mode: 'treadmill', proc: 'walk', loop: 'cycle', dur: 1800, frames: [], hl: ['quads', 'glutes', 'calves'] });
  mk('run', { mode: 'treadmill', proc: 'run', loop: 'cycle', dur: 900, frames: [], hl: ['quads', 'hamstrings', 'calves'] });
  mk('incline_walk', { mode: 'treadmill', proc: 'walk', tilt: 10, loop: 'cycle', dur: 1900, frames: [], hl: ['glutes', 'calves', 'hamstrings'] });
  mk('bike', { mode: 'bike', proc: 'bike', loop: 'cycle', dur: 1600, frames: [], hl: ['quads', 'hamstrings', 'glutes'] });
  // FRONT VIEW
  mk('raise_lat', { view: 'front', prop: 'db', frames: [{ a: 6, e: 8, cue: cue.start }, { a: 88, e: 8, cue: cue.top }], dur: 3400, hl: ['shoulders'] });
  mk('shrug', { view: 'front', prop: 'db', frames: [{ a: 4, sh: 0, cue: cue.start }, { a: 4, sh: 9, cue: cue.top }], dur: 2600, hl: ['traps'] });
  mk('side_bend', { view: 'front', prop: 'db1', frames: [{ a: 4, lean: 0, cue: cue.start }, { a: 4, lean: 18, cue: C('Side bend', 'Bengkok sisi') }], dur: 3400, hl: ['obliques'] });
  mk('hip_abd', { view: 'front', frames: [{ a: 4, g1: 2, g2: 2, cue: cue.start }, { a: 4, g1: 2, g2: 34, cue: C('Leg out to the side', 'Kaki ke sisi') }], dur: 3200, hl: ['hips', 'glutes'], one: true });
  mk('jacks', { view: 'front', frames: [{ a: 6, g1: 3, g2: 3, hop: 0, cue: cue.start }, { a: 160, g1: 20, g2: 20, hop: 8, cue: C('Arms up, feet apart', 'Tangan naik, kaki dibuka') }], dur: 1200, hl: ['shoulders', 'calves', 'quads'] });
  // alias friendly family names
  M.press_incdb = M.bench_incline;

  /* ---------- Geometry ---------- */
  const lerp = (a, b, u) => a + (b - a) * u;
  const smooth = u => u * u * (3 - 2 * u);
  function interp(a, b, u) {
    const o = {};
    const keys = new Set([...Object.keys(a), ...Object.keys(b)]);
    keys.forEach(k => {
      if (k === 'cue') return;
      const x = a[k], y = b[k];
      if (Array.isArray(x) || Array.isArray(y) || typeof (x ?? y) === 'string') o[k] = u < 0.5 ? (x ?? y) : (y ?? x);
      else o[k] = lerp(x ?? y, y ?? x, u);
    });
    return o;
  }

  function procPose(m, p) {
    const f = 2 * Math.PI * p;
    if (m.proc === 'walk') {
      const s = Math.sin(f), s2 = Math.sin(f + Math.PI);
      const flex = x => 38 * Math.max(0, Math.cos(x));
      const th = -90 + 24 * s, th2 = -90 + 24 * s2;
      return { t: 90 + (m.tilt ? 6 : 0), th, sh: th - flex(f), th2, sh2: th2 - flex(f + Math.PI), ua: -90 - 22 * s, fa: -90 - 22 * s + 20, ua2: -90 - 22 * s2, fa2: -90 - 22 * s2 + 20, bob: 1.5 * Math.cos(2 * f) };
    }
    if (m.proc === 'run') {
      const s = Math.sin(f), s2 = Math.sin(f + Math.PI);
      const flex = x => 25 + 85 * Math.max(0, Math.cos(x));
      const th = -80 + 48 * s, th2 = -80 + 48 * s2;
      return { t: 80, th, sh: th - flex(f), th2, sh2: th2 - flex(f + Math.PI), ua: -70 - 45 * s, fa: -70 - 45 * s + 85, ua2: -70 - 45 * s2, fa2: -70 - 45 * s2 + 85, bob: 4 * Math.abs(Math.cos(f)) };
    }
    if (m.proc === 'bike') return { t: 50, th: -60, sh: -90, ua: -20, fa: -20, bob: 0 };
    return {};
  }

  function ik(a, b, l1, l2, side) {
    let dx = b[0] - a[0], dy = b[1] - a[1];
    let d = Math.hypot(dx, dy);
    const dd = Math.min(Math.max(d, Math.abs(l1 - l2) + 0.5), l1 + l2 - 0.5);
    const base = Math.atan2(dy, dx);
    const cosA = (l1 * l1 + dd * dd - l2 * l2) / (2 * l1 * dd);
    const A = Math.acos(Math.max(-1, Math.min(1, cosA)));
    const e1 = [a[0] + Math.cos(base + A) * l1, a[1] + Math.sin(base + A) * l1];
    const e2 = [a[0] + Math.cos(base - A) * l1, a[1] + Math.sin(base - A) * l1];
    const pick = side >= 0 ? (e1[0] >= e2[0] ? e1 : e2) : (e1[0] <= e2[0] ? e1 : e2);
    return pick;
  }

  // Forward kinematics + anchoring. Returns world points (svg coords, y down).
  function solve(m, p) {
    const o = (pt, a, l) => [pt[0] + Math.cos(rad(a)) * l, pt[1] + Math.sin(rad(a)) * l]; // y-up
    const hip = [0, 0];
    const sho = o(hip, p.t, L.torso);
    const head = o(sho, p.t, L.neck + 9);
    const kn = o(hip, p.th, L.thigh), an = o(kn, p.sh, L.shin);
    const th2 = p.th2 ?? p.th, sh2 = p.sh2 ?? p.sh;
    const kn2 = o(hip, th2, L.thigh), an2 = o(kn2, sh2, L.shin);
    const el = o(sho, p.ua, L.ua), wr = o(el, p.fa, L.fa);
    const ua2 = p.ua2 ?? p.ua, fa2 = p.fa2 ?? p.fa;
    const el2 = o(sho, ua2, L.ua), wr2 = o(el2, fa2, L.fa);
    let ox, oy;
    const mode = m.mode;
    if (mode === 'stand' || mode === 'ankle') {
      const ft = p.ft || 0;
      ox = (m.ax || 130) - an[0];
      oy = GROUND - L.foot * Math.sin(rad(ft)) + an[1];
    } else if (mode === 'hang') {
      ox = m.hang[0] - wr[0]; oy = m.hang[1] + wr[1];
    } else if (mode === 'shoulder') {
      ox = m.sho[0] - sho[0]; oy = m.sho[1] + sho[1];
    } else {
      const hp = (m.seat || m.lie || {}).hip || (mode === 'floor' ? [150, GROUND - 8] : mode === 'treadmill' ? [150, 106] : mode === 'bike' ? [140, 98] : [150, 105]);
      ox = hp[0]; oy = hp[1] + (p.bob ? -p.bob : 0);
    }
    const W_ = pt => [ox + pt[0], oy - pt[1]];
    const r = { hip: W_(hip), sho: W_(sho), head: W_(head), kn: W_(kn), an: W_(an), kn2: W_(kn2), an2: W_(an2), el: W_(el), wr: W_(wr), el2: W_(el2), wr2: W_(wr2), ft: p.ft || 0, ox, oy };
    if (p.hand) { r.wr = p.hand.slice(); r.el = ik(r.sho, r.wr, L.ua, L.fa, m.bend ?? -1); r.wr2 = r.wr; r.el2 = r.el; }
    if (p.handTo === 'an2') { r.wr = r.an2.slice(); r.el = ik(r.sho, r.wr, L.ua, L.fa, -1); }
    if (m.proc === 'bike') {
      const C0 = [168, 152], rr = 17, a = 2 * Math.PI * (p.__p || 0);
      const p1 = [C0[0] + rr * Math.cos(a), C0[1] + rr * Math.sin(a)], p2 = [C0[0] - rr * Math.cos(a), C0[1] - rr * Math.sin(a)];
      r.an = p1; r.an2 = p2; r.kn = ik(r.hip, p1, L.thigh, L.shin, 1); r.kn2 = ik(r.hip, p2, L.thigh, L.shin, 1);
      r.hb = [200, 104]; r.wr = r.hb; r.wr2 = r.hb; r.el = ik(r.sho, r.hb, L.ua, L.fa, -1); r.el2 = r.el; r.crank = { c: C0, p1, p2 };
    }
    return r;
  }

  /* ---------- Rendering helpers ---------- */
  const seg = (a, b, w, cls, extra) => `<line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}" stroke-width="${w}" class="${cls}" ${extra || ''}/>`;
  const along = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  const HL = { // muscle -> [segment, t0, t1, width]
    chest: ['torso', .6, .95, 17], upper_chest: ['torso', .75, 1, 14], back: ['torso', .5, .92, 15], lats: ['torso', .3, .8, 15], traps: ['torso', .9, 1.18, 13],
    shoulders: ['ua', -.1, .4, 15], biceps: ['ua', .15, .85, 11], triceps: ['ua', .15, .85, 11], forearms: ['fa', .05, .9, 10],
    quads: ['thigh', .12, .92, 15], hamstrings: ['thigh', .12, .92, 15], glutes: ['thigh', -.05, .3, 19], hips: ['thigh', -.05, .35, 17], calves: ['shin', .08, .7, 13],
    abs: ['torso', .08, .55, 15], obliques: ['torso', .1, .5, 15], lower_back: ['torso', 0, .35, 15], full_body: ['torso', .1, .9, 15], cardio: ['thigh', .1, .9, 12]
  };

  function sceneSVG(m, pts, p) {
    let s = `<line x1="10" y1="${GROUND + 2}" x2="${W - 10}" y2="${GROUND + 2}" class="a-ground"/>`;
    const mode = m.mode;
    const bedHip = pts.hip;
    if (mode === 'seat' || mode === 'lying') {
      const cfg = m.seat || m.lie || {};
      const t = rad(p.t);
      const nvec = [-Math.sin(t), -Math.cos(t)]; // back normal in svg coords
      const under = cfg.under === -1 ? -1 : 1;
      const off = 10 * under;
      const a = [pts.hip[0] + nvec[0] * off, pts.hip[1] + nvec[1] * off];
      const ext = mode === 'lying' ? (m.lie && m.lie.under === -1 ? 30 : 16) : 8;
      const b = [pts.sho[0] + nvec[0] * off + Math.cos(t) * ext, pts.sho[1] + nvec[1] * off - Math.sin(t) * ext];
      if (!cfg.noBack && !(m.seat && cfg.noBack)) s += seg(a, b, 11, 'a-bench');
      if (mode === 'seat') s += seg([pts.hip[0] - 14, pts.hip[1] + 11], [pts.hip[0] + 40, pts.hip[1] + 11], 10, 'a-bench');
      if (mode === 'seat') s += seg([pts.hip[0] + 10, pts.hip[1] + 15], [pts.hip[0] + 10, GROUND], 5, 'a-bench');
      if (mode === 'lying') {
        const p1 = [a[0], a[1] + 4], p2 = [b[0], b[1] + 4];
        s += seg([p1[0], Math.min(GROUND, p1[1] + 6)], [p1[0], GROUND], 5, 'a-bench');
        if (!m.platform) s += seg([p2[0], Math.min(GROUND, p2[1] + 6)], [p2[0], GROUND], 5, 'a-bench');
      }
    }
    if (mode === 'floor') s += `<rect x="40" y="${GROUND - 4}" width="220" height="6" rx="3" class="a-mat"/>`;
    if (mode === 'shoulder') s += seg([m.sho[0] - 28, m.sho[1] + 14], [m.sho[0] + 8, m.sho[1] + 14], 11, 'a-bench') + seg([m.sho[0] - 20, m.sho[1] + 18], [m.sho[0] - 20, GROUND], 5, 'a-bench');
    if (mode === 'hang') s += seg([m.hang[0] - 70, m.hang[1]], [m.hang[0] + 70, m.hang[1]], 5, 'a-bench') + seg([m.hang[0] - 70, m.hang[1]], [m.hang[0] - 70, GROUND], 5, 'a-bench') + seg([m.hang[0] + 70, m.hang[1]], [m.hang[0] + 70, GROUND], 5, 'a-bench');
    if (mode === 'ankle' && m.ax) s += `<rect x="30" y="${GROUND - 3}" width="220" height="6" rx="3" class="a-mat"/>`;
    if (m.platform) {
      const q = pts.an, ang = rad(130);
      s += seg([q[0] - Math.cos(ang) * 20, q[1] + Math.sin(ang) * 20], [q[0] + Math.cos(ang) * 20, q[1] - Math.sin(ang) * 20], 8, 'a-bench');
      s += seg([q[0] + 6, q[1] + 2], [230, GROUND], 3, 'a-bench');
    }
    if (m.cable) {
      const tgt = m.kick ? pts.an2 : pts.wr;
      s += `<circle cx="${m.cable[0]}" cy="${m.cable[1]}" r="5" class="a-pulley"/>` + seg(m.cable, tgt, 1.6, 'a-cable');
    }
    return s;
  }

  function propSVG(m, pts, prop) {
    const w = pts.wr, w2 = pts.wr2;
    const pr = prop || m.prop;
    if (!pr) return '';
    if (pr === 'db' || pr === 'db1') return `<g class="a-prop"><circle cx="${w[0]}" cy="${w[1]}" r="6.5"/></g>`;
    if (pr === 'bb') return `<g class="a-prop"><circle cx="${w[0]}" cy="${w[1]}" r="11"/><circle cx="${w[0]}" cy="${w[1]}" r="3" class="a-hub"/></g>`;
    if (pr === 'kb') return `<g class="a-prop"><circle cx="${w[0]}" cy="${w[1] + 7}" r="9"/><path d="M${w[0] - 5} ${w[1] + 1} q5 -9 10 0" class="a-kbh"/></g>`;
    if (pr === 'bar') return `<g class="a-prop">${seg([w[0] - 2, w[1]], [w[0] + 2, w[1]], 5, 'a-prop-l')}</g>`;
    return '';
  }

  function sideSVG(m, p, opt) {
    const pts = solve(m, p);
    const prop = opt && opt.prop;
    let s = sceneSVG(m, pts, p);
    // far limbs
    if (m.mode === 'bike') { const c = pts.crank.c; s += `<circle cx="108" cy="152" r="36" class="a-ring"/><circle cx="228" cy="152" r="36" class="a-ring"/><path d="M108 152 L${c[0]} ${c[1]} L146 106 M${c[0]} ${c[1]} L196 96 L146 104 M196 96 L228 152 M196 96 L200 100" class="a-frame"/><circle cx="${c[0]}" cy="${c[1]}" r="17" class="a-ring"/>`; }
    s += seg(pts.hip, pts.kn2, 9, 'a-far') + seg(pts.kn2, pts.an2, 8, 'a-far');
    if (p.ua2 !== undefined) s += seg(pts.sho, pts.el2, 7, 'a-far') + seg(pts.el2, pts.wr2, 6, 'a-far');
    const ftA = rad(pts.ft);
    const toe = a => [a[0] + Math.cos(ftA) * L.foot, a[1] + Math.sin(ftA) * L.foot];
    const faceLeft = (p.th > 150 || p.th < -150 || (p.t > 160 && p.t < 200)) && m.mode !== 'seat';
    // body
    s += seg(pts.hip, pts.sho, 16, 'a-body');
    s += `<circle cx="${pts.head[0].toFixed(1)}" cy="${pts.head[1].toFixed(1)}" r="9.5" class="a-body-f"/>`;
    // near limbs
    s += seg(pts.hip, pts.kn, 10, 'a-limb') + seg(pts.kn, pts.an, 9, 'a-limb');
    s += seg(pts.an, toe(pts.an), 6, 'a-limb');
    if (m.proc !== 'walk' && m.proc !== 'run' && m.proc !== 'bike' && p.th2 !== undefined) s += seg(pts.an2, toe(pts.an2), 6, 'a-far');
    s += seg(pts.sho, pts.el, 8, 'a-limb') + seg(pts.el, pts.wr, 7, 'a-limb');
    // highlights
    const act = opt.act;
    const hlSVG = (list, strong) => list.map(id => {
      const h = HL[id]; if (!h) return '';
      const [sg, t0, t1, wd] = h;
      let a, b;
      if (sg === 'torso') { a = pts.hip; b = pts.sho; } else if (sg === 'thigh') { a = pts.hip; b = pts.kn; } else if (sg === 'shin') { a = pts.kn; b = pts.an; } else if (sg === 'ua') { a = pts.sho; b = pts.el; } else { a = pts.el; b = pts.wr; }
      const op = strong ? (0.45 + 0.5 * act) : (0.2 + 0.25 * act);
      return seg(along(a, b, t0), along(a, b, t1), wd, 'a-hl', `style="opacity:${op.toFixed(2)}"`);
    }).join('');
    s += hlSVG(opt.secondary || [], false) + hlSVG(opt.primary || m.hl || [], true);
    s += [pts.kn, pts.el, pts.hip, pts.sho].map(j => `<circle cx="${j[0].toFixed(1)}" cy="${j[1].toFixed(1)}" r="3.2" class="a-joint"/>`).join('');
    s += propSVG(m, pts, prop);
    if (m.bar) s += '';
    return s;
  }

  function frontSVG(m, p, opt) {
    const cx = 150, hipY = 112 - (p.hop || 0), sh = p.sh || 0;
    const lean = rad(p.lean || 0);
    const shoulderC = [cx + Math.sin(lean) * 56, hipY - Math.cos(lean) * 56 - sh];
    const half = 23;
    const sL = [shoulderC[0] - half * Math.cos(lean), shoulderC[1] + half * Math.sin(lean)], sR = [shoulderC[0] + half * Math.cos(lean), shoulderC[1] - half * Math.sin(lean)];
    const dirArm = (a, side) => [side * Math.sin(rad(a)), Math.cos(rad(a))]; // svg y down
    const armPts = (s0, a, side) => {
      const d = dirArm(a, side), d2 = dirArm(a + (p.e || 0) * 0 + (m.key === 'raise_lat' ? 0 : 0), side);
      const el = [s0[0] + d[0] * L.ua, s0[1] + d[1] * L.ua];
      const dd = dirArm(a - ((p.e || 0) * 1), side);
      const wr = [el[0] + dd[0] * L.fa, el[1] + dd[1] * L.fa];
      return [el, wr];
    };
    const [elL, wrL] = armPts(sL, p.a, -1), [elR, wrR] = armPts(sR, p.a, 1);
    const hL = [cx - 11, hipY], hR = [cx + 11, hipY];
    const leg = (h, g, side) => { const d = [side * Math.sin(rad(g)), Math.cos(rad(g))]; const k = [h[0] + d[0] * L.thigh, h[1] + d[1] * L.thigh]; const a = [k[0] + d[0] * L.shin, k[1] + d[1] * L.shin]; return [k, a]; };
    const g1 = p.g1 ?? 3, g2 = p.g2 ?? 3;
    const [kL, aL] = leg(hL, g1, -1), [kR, aR] = leg(hR, g2, 1);
    let s = `<line x1="10" y1="${GROUND + 2}" x2="${W - 10}" y2="${GROUND + 2}" class="a-ground"/>`;
    const hl = id => (opt.primary || m.hl || []).includes(id) || (opt.secondary || []).includes(id);
    const op = (id) => ((opt.primary || m.hl || []).includes(id) ? 0.5 + 0.45 * opt.act : 0.2 + 0.25 * opt.act).toFixed(2);
    s += seg(hL, kL, 11, 'a-limb') + seg(kL, aL, 10, 'a-limb') + seg(hR, kR, 11, 'a-limb') + seg(kR, aR, 10, 'a-limb');
    s += seg([cx, hipY], shoulderC, 28, 'a-body');
    s += `<circle cx="${shoulderC[0] + Math.sin(lean) * 14}" cy="${shoulderC[1] - 17}" r="10" class="a-body-f"/>`;
    s += seg(sL, sR, 12, 'a-body');
    if (hl('traps')) s += seg([sL[0] + 4, sL[1] - 2], [sR[0] - 4, sR[1] - 2], 12, 'a-hl', `style="opacity:${op('traps')}"`);
    if (hl('shoulders')) s += `<circle cx="${sL[0]}" cy="${sL[1]}" r="10" class="a-hl" style="opacity:${op('shoulders')}"/><circle cx="${sR[0]}" cy="${sR[1]}" r="10" class="a-hl" style="opacity:${op('shoulders')}"/>`;
    if (hl('obliques')) s += seg(along([cx, hipY], shoulderC, .1), along([cx, hipY], shoulderC, .6), 30, 'a-hl', `style="opacity:${op('obliques') * 0.55}"`);
    if (hl('hips') || hl('glutes')) s += `<circle cx="${hR[0] + 3}" cy="${hipY}" r="9" class="a-hl" style="opacity:${op(hl('hips') ? 'hips' : 'glutes')}"/>`;
    if (hl('quads')) s += seg(hL, along(hL, kL, .9), 12, 'a-hl', `style="opacity:${op('quads')}"`) + seg(hR, along(hR, kR, .9), 12, 'a-hl', `style="opacity:${op('quads')}"`);
    if (hl('calves')) s += seg(kL, along(kL, aL, .75), 11, 'a-hl', `style="opacity:${op('calves')}"`) + seg(kR, along(kR, aR, .75), 11, 'a-hl', `style="opacity:${op('calves')}"`);
    s += seg(sL, elL, 8, 'a-limb') + seg(elL, wrL, 7, 'a-limb') + seg(sR, elR, 8, 'a-limb') + seg(elR, wrR, 7, 'a-limb');
    const pr = opt.prop || m.prop;
    if (pr === 'db') s += `<circle cx="${wrL[0]}" cy="${wrL[1]}" r="6.5" class="a-prop"/><circle cx="${wrR[0]}" cy="${wrR[1]}" r="6.5" class="a-prop"/>`;
    if (pr === 'db1') s += `<circle cx="${wrR[0]}" cy="${wrR[1]}" r="7" class="a-prop"/>`;
    return s;
  }

  /* ---------- Timeline ---------- */
  function timeline(m) {
    const fr = m.frames;
    if (m.hold || fr.length < 2) return fr.length ? [fr[0]] : [];
    const tl = [];
    for (let i = 0; i < fr.length; i++) tl.push(fr[i]);
    for (let i = fr.length - 2; i >= 0; i--) tl.push(Object.assign({}, fr[i], { cue: i === 0 ? cue.ret : fr[i].cue }));
    return tl;
  }
  function poseAt(m, p) {
    if (m.proc) { const q = procPose(m, p); q.__p = p; return { pose: q, act: 0.5 + 0.5 * Math.sin(2 * Math.PI * p), cue: cue.cycle }; }
    const tl = m.__tl || (m.__tl = timeline(m));
    if (tl.length === 1) return { pose: tl[0], act: 0.5 + 0.5 * Math.sin(2 * Math.PI * p), cue: tl[0].cue };
    const n = tl.length - 1; // segments (cyclic path ends at tl[n] == tl[0])
    const x = p * n, i = Math.min(n - 1, Math.floor(x)), u = x - i;
    const e = smooth(Math.max(0, Math.min(1, (u - 0.12) / 0.76)));
    const pose = interp(tl[i], tl[i + 1], e);
    const near = u < 0.5 ? tl[i] : tl[i + 1];
    const peak = tl.length === 3 ? 1 : tl.length - 1 - (tl.length - 1) / 2;
    const act = Math.sin(Math.PI * p);
    return { pose, act, cue: near.cue };
  }

  /* ---------- Public API ---------- */
  const lang = () => (FOS.lang && FOS.lang()) || 'en';
  const L10 = {
    play: ['Play', 'Main'], pause: ['Pause', 'Jeda'], replay: ['Replay', 'Ulang'], slow: ['Speed', 'Kelajuan'], view: ['View', 'Paparan'],
    side: ['Side', 'Sisi'], front: ['Front', 'Depan'], hold: ['Isometric hold – the figure shows body position, no repetition movement.', 'Tahanan isometrik – figura menunjukkan posisi badan, tiada pergerakan ulangan.'],
    note: ['Custom animated diagram (side view). Always follow the written steps.', 'Rajah animasi tersuai (pandangan sisi). Sentiasa ikut langkah bertulis.'],
    noteFront: ['Custom animated diagram (front view). Always follow the written steps.', 'Rajah animasi tersuai (pandangan depan). Sentiasa ikut langkah bertulis.'],
    na: ['No animated demonstration is available for this exercise yet. Use the written instructions below.', 'Demonstrasi animasi belum tersedia untuk latihan ini. Gunakan arahan bertulis di bawah.'],
    video: ['Search video demo (needs internet)', 'Cari demo video (perlukan internet)']
  };
  const tx = k => L10[k][lang() === 'ms' ? 1 : 0];

  function has(key) { return !!M[(key || '').split(':')[0]]; }

  function renderStatic(key, p, opt) {
    const [k, prop] = (key || '').split(':');
    const m = M[k]; if (!m) return '';
    m.key = k;
    const { pose, act } = poseAt(m, p || 0);
    const o = Object.assign({ act, prop: prop || undefined }, opt || {});
    return `<svg viewBox="0 ${VY} ${W} ${H}" xmlns="http://www.w3.org/2000/svg">${m.view === 'front' ? frontSVG(m, pose, o) : sideSVG(m, pose, o)}</svg>`;
  }

  function mount(el, key, opt) {
    opt = opt || {};
    const [k, prop] = (key || '').split(':');
    const m = M[k];
    if (!m) {
      el.innerHTML = `<div class="anim-na"><div class="anim-na-ic">⌀</div><div>${tx('na')}</div>${opt.name ? `<a class="btn ghost sm" target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query=${encodeURIComponent(opt.name + ' exercise form')}">${tx('video')}</a>` : ''}</div>`;
      return { destroy() {}, key: null };
    }
    m.key = k;
    const compact = !!opt.compact;
    el.innerHTML = `<div class="anim ${compact ? 'compact' : ''}"><div class="anim-stage"></div><div class="anim-cue"></div>
      ${compact ? '' : `<div class="anim-ctl"><button class="ic-btn a-play" aria-label="${tx('pause')}">❚❚</button><button class="ic-btn a-replay" aria-label="${tx('replay')}">↺</button>
      <div class="seg a-speed"><button data-s="1" class="on">1×</button><button data-s="0.5">0.5×</button><button data-s="0.25">0.25×</button></div></div><div class="anim-note"></div>`}</div>`;
    const stage = el.querySelector('.anim-stage'), cueEl = el.querySelector('.anim-cue');
    const noteEl = el.querySelector('.anim-note');
    const st = { p: 0, playing: !(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches), speed: 1, last: 0, raf: 0 };
    const draw = () => {
      const { pose, act, cue: c } = poseAt(m, st.p);
      const o = { act: m.hold ? 0.5 + 0.5 * Math.sin(performance.now() / 500) : act, prop: prop || undefined, primary: opt.primary, secondary: opt.secondary };
      stage.innerHTML = `<svg viewBox="0 ${VY} ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${(opt.name || '').replace(/"/g, '')}">${m.tilt ? `<g transform="rotate(${-m.tilt} 150 188)">` : ''}${m.view === 'front' ? frontSVG(m, pose, o) : sideSVG(m, pose, o)}${m.tilt ? '</g>' : ''}</svg>`;
      if (m.mode === 'treadmill') {
        const off = (st.p * 60) % 20;
        stage.querySelector('svg').insertAdjacentHTML('afterbegin', `<g ${m.tilt ? `transform="rotate(${-m.tilt} 150 188)"` : ''}><rect x="60" y="184" width="180" height="8" rx="4" class="a-mat"/><line x1="${70 - off + 20}" y1="188" x2="230" y2="188" stroke-dasharray="6 14" class="a-belt"/></g>`);
      }
      cueEl.textContent = (c || cue.hold)[lang() === 'ms' ? 1 : 0];
    };
    const tick = ts => {
      if (!el.isConnected) return;
      if (st.playing) {
        const dt = st.last ? ts - st.last : 0;
        st.p = (st.p + dt * st.speed / m.dur) % 1;
        if (m.hold) st.p = 0;
        draw();
      } else if (m.hold) draw();
      st.last = ts;
      st.raf = requestAnimationFrame(tick);
    };
    const btn = el.querySelector('.a-play');
    const setPlay = v => { st.playing = v; st.last = 0; if (btn) { btn.textContent = v ? '❚❚' : '▶'; btn.setAttribute('aria-label', v ? tx('pause') : tx('play')); } };
    if (btn) {
      btn.onclick = () => setPlay(!st.playing);
      el.querySelector('.a-replay').onclick = () => { st.p = 0; setPlay(true); draw(); };
      el.querySelectorAll('.a-speed button').forEach(b => b.onclick = () => { st.speed = +b.dataset.s; el.querySelectorAll('.a-speed button').forEach(x => x.classList.toggle('on', x === b)); });
      setPlay(st.playing);
    }
    if (noteEl) noteEl.textContent = m.hold ? tx('hold') : (m.view === 'front' ? tx('noteFront') : tx('note'));
    draw();
    st.raf = requestAnimationFrame(tick);
    return { destroy() { cancelAnimationFrame(st.raf); }, key: k };
  }

  FOS.Anim = { mount, has, renderStatic, motions: M, keys: () => Object.keys(M) };
})(window);
