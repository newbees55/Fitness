/* FITNESS OS V2 — rule-based engines (no AI / machine learning):
 * progression, coach, recovery, calories, MAF, schedule helpers, ICS + CSV export */
(function (G) {
  'use strict';
  const FOS = (G.FOS = G.FOS || {});
  const U = FOS.U;
  const E = (FOS.Engine = {});
  const st = () => FOS.Store.state;
  const D = () => FOS.Data;

  /* ---------- exercise lookup (built-in + custom) ---------- */
  E.ex = id => D().BY[id] || (st().customExercises || []).find(e => e.id === id) || null;
  E.allEx = () => D().EX.concat(st().customExercises || []);
  E.exName = (id, lang) => { const e = E.ex(id); if (!e) return String(id).replace(/^legacy:/, ''); return lang === 'ms' ? (e.ms || e.en) : e.en; };
  E.available = e => e.equip.every(q => q === 'bodyweight' || st().equipment[q]);

  /* ---------- prescription parsing ---------- */
  E.parseRx = (s) => {
    s = String(s || '10');
    const unit = /min/.test(s) ? 'min' : /\bs\b|sec/.test(s) ? 'sec' : /\bm\b/.test(s) && !/min/.test(s) ? 'm' : 'reps';
    const m = s.match(/(\d+)(?:\s*-\s*(\d+))?/);
    const lo = m ? +m[1] : 10, hi = m && m[2] ? +m[2] : lo;
    return { lo, hi, unit, per: /\/\s*(leg|side)/.test(s) };
  };
  E.makeEx = (exId, o) => {
    const e = E.ex(exId); o = o || {};
    const rx = E.parseRx(o.reps || (e && e.reps) || '10');
    const n = o.sets || (e && e.sets) || 3;
    const rest = o.rest ?? (e ? e.rest : 90);
    const sets = [];
    for (let i = 0; i < n; i++) sets.push({ type: 'work', reps: rx.lo, weight: o.weight || 0, rest, tempo: '', rpe: '' });
    return { id: U.uid(), exId, notes: '', linkNext: false, range: [rx.lo, rx.hi], unit: rx.unit, per: rx.per, sets, why: o.why || null };
  };
  E.makeTemplate = (name, exercises, extra) => Object.assign({ id: U.uid(), name, kind: 'strength', muscles: [], exercises: exercises || [], built: 'user', created: Date.now() }, extra || {});
  E.templateMuscles = t => { const set = new Set(); (t.exercises || []).forEach(x => { const e = E.ex(x.exId); if (e) set.add(e.primary); }); return [...set]; };

  E.estimateMinutes = t => {
    let sec = 0;
    const exs = t.exercises || [];
    exs.forEach((x, i) => {
      x.sets.forEach(s => {
        const work = x.unit === 'min' ? (s.reps || 0) * 60 : x.unit === 'sec' ? (s.reps || 30) : x.unit === 'm' ? 40 : Math.max(20, (s.reps || 10) * 4);
        const linked = x.linkNext || (i > 0 && exs[i - 1].linkNext);
        sec += work + (s.type === 'warmup' ? Math.min(s.rest || 45, 45) : linked ? (s.rest || 30) / 2 : (s.rest || 0));
      });
      sec += 20; // setup / transition
    });
    return Math.round(sec / 60);
  };

  /* ---------- history, PRs, 1RM ---------- */
  E.e1rm = (w, r) => (w > 0 && r > 0 ? (r === 1 ? w : w * (1 + r / 30)) : 0);
  E.workSets = x => (x.sets || []).filter(s => s.done !== false && s.type !== 'warmup' && (s.reps || 0) > 0);
  E.history = (exId, beforeId) => {
    const out = [];
    st().sessions.slice().sort((a, b) => (a.date + (a.start || 0)).toString().localeCompare(b.date + (b.start || 0))).forEach(s => {
      if (beforeId && s.id === beforeId) return;
      (s.exercises || []).forEach(x => {
        if (x.exId !== exId) return;
        const ws = E.workSets(x);
        if (!ws.length) return;
        const best = ws.reduce((m, q) => (E.e1rm(q.weight, q.reps) > E.e1rm(m.weight, m.reps) ? q : m), ws[0]);
        out.push({ date: s.date, sid: s.id, sets: ws, topWeight: Math.max(...ws.map(q => q.weight || 0)), e1rm: E.e1rm(best.weight, best.reps), volume: ws.reduce((a, q) => a + (q.weight || 0) * (q.reps || 0), 0), reps: ws.reduce((a, q) => a + q.reps, 0) });
      });
    });
    return out;
  };
  E.last = (exId, beforeId) => { const h = E.history(exId, beforeId); return h.length ? h[h.length - 1] : null; };
  E.records = (exId, beforeId) => {
    const h = E.history(exId, beforeId);
    const r = { weight: 0, e1rm: 0, volume: 0, reps: 0, repsAt: {} };
    h.forEach(x => { r.weight = Math.max(r.weight, x.topWeight); r.e1rm = Math.max(r.e1rm, x.e1rm); r.volume = Math.max(r.volume, x.volume); x.sets.forEach(s => { r.reps = Math.max(r.reps, s.reps); }); });
    return r;
  };

  E.sessionTotals = s => {
    let sets = 0, reps = 0, vol = 0, ex = 0;
    (s.exercises || []).forEach(x => { const ws = (x.sets || []).filter(q => q.done !== false && (q.reps || 0) > 0 && q.type !== 'warmup'); if (ws.length) ex++; ws.forEach(q => { sets++; reps += q.reps; vol += (q.weight || 0) * q.reps; }); });
    return { sets, reps, volume: Math.round(vol), exercises: ex };
  };

  /* Detect personal records for a finished session (compares against earlier sessions only). */
  E.detectPRs = s => {
    const out = [];
    (s.exercises || []).forEach(x => {
      const ws = E.workSets(x); if (!ws.length || String(x.exId).startsWith('legacy:')) return;
      const rec = E.records(x.exId, s.id);
      const hadBefore = E.history(x.exId, s.id).length > 0;
      const top = Math.max(...ws.map(q => q.weight || 0));
      const bestE = Math.max(...ws.map(q => E.e1rm(q.weight, q.reps)));
      const vol = ws.reduce((a, q) => a + (q.weight || 0) * q.reps, 0);
      if (!hadBefore) { if (top > 0) out.push({ exId: x.exId, kind: 'first', value: top }); return; }
      if (top > rec.weight) out.push({ exId: x.exId, kind: 'weight', value: top, prev: rec.weight });
      else if (bestE > rec.e1rm + 0.01) out.push({ exId: x.exId, kind: 'e1rm', value: U.round(bestE), prev: U.round(rec.e1rm) });
      else if (vol > rec.volume && rec.volume > 0 && !(top > 0)) out.push({ exId: x.exId, kind: 'volume', value: vol, prev: rec.volume });
    });
    return out;
  };

  /* ---------- progressive overload suggestions ----------
   * Rule: when ALL working sets reach the top of the rep range with RPE <= 9 (if recorded),
   * suggest a small increase after confirmation; if only some reps are short, keep the weight.
   * Never applies automatically.
   */
  E.suggest = (exId, range, opts) => {
    opts = opts || {};
    const h = E.history(exId, opts.beforeId); if (!h.length) return null;
    const last = h[h.length - 1];
    const e = E.ex(exId);
    const hi = (range && range[1]) || E.parseRx(e && e.reps).hi, lo = (range && range[0]) || E.parseRx(e && e.reps).lo;
    const w = last.topWeight;
    if (!w) return { kind: 'start', weight: 0, lastReps: last.sets.map(s => s.reps) };
    const top = last.sets.filter(s => s.weight === w);
    const allTop = top.length >= Math.min(2, last.sets.length) && top.every(s => s.reps >= hi);
    const prev = h.length > 1 ? h[h.length - 2] : null;
    const prevTop = prev && prev.topWeight === w && E.workSets({ sets: prev.sets }).every(s => s.reps >= hi);
    const inc = e && (e.equip.includes('barbell') || e.equip.includes('legmachine') || e.equip.includes('cable')) ? 2.5 : (e && e.equip.includes('dumbbell') ? 2 : 1);
    const lowest = Math.min(...top.map(s => s.reps));
    if (allTop && (prevTop || (opts.rpe && opts.rpe <= 8) || h.length === 1))
      return { kind: 'increase', weight: U.round(w + inc, 1), inc, from: w, lastReps: last.sets.map(s => s.reps) };
    if (allTop) return { kind: 'confirm', weight: U.round(w + inc, 1), inc, from: w, lastReps: last.sets.map(s => s.reps) };
    if (lowest < lo) return { kind: 'reduce', weight: w, lastReps: last.sets.map(s => s.reps) };
    return { kind: 'hold', weight: w, target: hi, lastReps: last.sets.map(s => s.reps) };
  };

  /* ---------- calories (estimates only) ---------- */
  E.kcalStrength = (sec, kg) => Math.round(5 * (kg || 70) * (sec / 3600));
  E.kcalCardio = (type, min, kg, speed, incline) => {
    kg = kg || 70; let met = 5;
    const mpm = (speed || 0) * 1000 / 60, g = (incline || 0) / 100;
    if (type === 'bike') met = 6.8;
    else if ((type === 'run' || (speed || 0) >= 8) && speed) met = (0.2 * mpm + 0.9 * mpm * g + 3.5) / 3.5;
    else if (speed) met = (0.1 * mpm + 1.8 * mpm * g + 3.5) / 3.5;
    else if (type === 'walk' || type === 'incline' || type === 'outwalk') met = 3.8; else if (type === 'run') met = 9; else met = 5;
    met = Math.min(Math.max(met, 2), 16);
    return Math.round(met * kg * (min / 60));
  };
  E.maf = (age, adj) => 180 - age + (adj || 0);
  E.hrMax = () => st().settings.hrMax || (220 - st().profile.age);
  E.zones = () => {
    const mx = E.hrMax();
    const z = st().settings.zones || [[50, 60], [60, 70], [70, 80], [80, 90], [90, 100]];
    return z.map((q, i) => ({ n: i + 1, lo: Math.round(mx * q[0] / 100), hi: Math.round(mx * q[1] / 100), pct: q }));
  };

  /* ---------- aggregates ---------- */
  E.weekRange = (d) => { const s = U.weekStart(d || U.today()); return [s, U.addDays(s, 6)]; };
  E.inRange = (date, a, b) => date >= a && date <= b;
  E.sessionsBetween = (a, b) => st().sessions.filter(s => E.inRange(s.date, a, b));
  E.cardioBetween = (a, b) => st().cardio.filter(s => E.inRange(s.date, a, b));
  E.streak = () => {
    const days = [...new Set(st().sessions.map(s => s.date).concat(st().cardio.map(c => c.date)))].sort();
    if (!days.length) return 0;
    const today = U.today();
    if (U.daysBetween(days[days.length - 1], today) > 2) return 0;
    let n = 1;
    for (let i = days.length - 1; i > 0; i--) { if (U.daysBetween(days[i - 1], days[i]) <= 2) n++; else break; }
    return n;
  };
  E.latestBody = () => { const b = st().body.slice().sort((a, c) => a.date.localeCompare(c.date)); return b[b.length - 1] || null; };
  E.currentWeight = () => { const b = st().body.filter(x => x.weight).sort((a, c) => a.date.localeCompare(c.date)); return b.length ? b[b.length - 1].weight : st().profile.weight; };
  E.currentBF = () => { const b = st().body.filter(x => x.bf).sort((a, c) => a.date.localeCompare(c.date)); return b.length ? b[b.length - 1].bf : st().profile.bodyFat; };
  E.muscleVolume = (a, b) => {
    const sets = {};
    E.sessionsBetween(a, b).forEach(s => (s.exercises || []).forEach(x => { const e = E.ex(x.exId); if (!e) return; const n = E.workSets(x).length; sets[e.primary] = (sets[e.primary] || 0) + n; e.secondary.forEach(m => (sets[m] = (sets[m] || 0) + n * 0.5)); }));
    return sets;
  };

  /* ---------- schedule ---------- */
  E.entriesOn = date => {
    const dow = U.dow(date), out = [];
    st().schedule.forEach(en => { if (en.day === dow && (en.repeat !== false || en.date === date) && !(en.skip && en.skip.includes(date))) out.push(Object.assign({ date }, en)); });
    st().oneOffs.forEach(o => { if (o.date === date) out.push(Object.assign({ oneOff: true }, o)); });
    return out.sort((a, b) => (a.time || '').localeCompare(b.time || ''));
  };
  E.isDone = (date, en) => {
    if (en.type === 'rest') return false;
    if (en.type === 'cardio') return st().cardio.some(c => c.date === date);
    return st().sessions.some(s => s.date === date && (!en.templateId || s.templateId === en.templateId || !s.templateId));
  };
  E.missed = () => {
    const today = U.today(), out = [];
    for (let i = 1; i <= 7; i++) {
      const d = U.addDays(today, -i);
      E.entriesOn(d).forEach(en => { if (en.type !== 'rest' && !E.isDone(d, en) && !(st().reminderLog['m' + en.id + d])) out.push({ date: d, entry: en }); });
    }
    return out;
  };
  E.nextScheduled = () => {
    const today = U.today(), now = new Date(); const hhmm = p => String(p).padStart(2, '0');
    const nowT = hhmm(now.getHours()) + ':' + hhmm(now.getMinutes());
    for (let i = 0; i < 8; i++) {
      const d = U.addDays(today, i);
      const list = E.entriesOn(d).filter(en => en.type !== 'rest' && !(i === 0 && E.isDone(d, en)) && !(i === 0 && (en.time || '00:00') < nowT && false));
      if (list.length) return Object.assign({}, list[0], { date: d });
    }
    return null;
  };

  /* ---------- recovery rules ---------- */
  E.readiness = () => {
    const today = U.today();
    const rec = st().recovery.slice().sort((a, b) => b.date.localeCompare(a.date))[0];
    const recent = E.sessionsBetween(U.addDays(today, -3), today).length;
    const last7 = E.sessionsBetween(U.addDays(today, -6), today).length;
    const fresh = rec && U.daysBetween(rec.date, today) <= 1;
    const out = { fresh: !!fresh, rec: fresh ? rec : null, recent, last7, flags: [], level: 'unknown' };
    if (fresh) {
      if (rec.sleep != null && rec.sleep < 6) out.flags.push('sleep');
      if (rec.energy != null && rec.energy <= 2) out.flags.push('energy');
      if (rec.soreness != null && rec.soreness >= 4) out.flags.push('soreness');
      if (rec.fatigue != null && rec.fatigue >= 4) out.flags.push('fatigue');
    }
    if (fresh) out.level = out.flags.length >= 3 ? 'rest' : out.flags.length >= 1 ? 'light' : 'normal';
    if (recent >= 3 && out.level !== 'rest') out.level = out.level === 'unknown' ? 'volume' : (out.level === 'normal' ? 'volume' : out.level);
    if (recent >= 4) out.level = 'rest';
    return out;
  };
  const MSG = {
    rest: ['Take a rest day: several recovery indicators are low and/or you have trained many days in a row.', 'Ambil hari rehat: beberapa penanda pemulihan rendah dan/atau anda telah berlatih beberapa hari berturut-turut.'],
    light: ['Consider a lighter workout: keep the same exercises but cut sets by about a third and stop 2–3 reps short of failure.', 'Pertimbangkan latihan lebih ringan: kekalkan latihan sama tetapi kurangkan set kira-kira satu pertiga dan berhenti 2–3 ulangan sebelum gagal.'],
    volume: ['Reduce training volume: you trained three or more of the last four days. Prefer an easier session or cardio.', 'Kurangkan isi padu latihan: anda berlatih tiga hari atau lebih dalam empat hari lepas. Pilih sesi lebih ringan atau kardio.'],
    normal: ['Resume normal training: your entered check-in looks fine.', 'Sambung latihan biasa: semakan yang anda masukkan nampak baik.'],
    unknown: ['Log a quick check-in (sleep, energy, soreness, fatigue) to get a recovery suggestion.', 'Catat semakan pantas (tidur, tenaga, sakit otot, keletihan) untuk mendapat cadangan pemulihan.']
  };
  E.readinessMsg = (lvl, lang) => MSG[lvl][lang === 'ms' ? 1 : 0];

  /* ---------- Coach (rule-based) ---------- */
  const SLOTS = {
    chestPress: ['db_bench', 'bb_bench', 'pushup'], incPress: ['db_incline', 'bb_incline', 'incline_pushup'], chestFly: ['db_fly', 'cable_fly', 'incline_fly'],
    shoulderPress: ['db_seated_press', 'db_ohp', 'bb_ohp', 'arnold'], latRaise: ['lat_raise', 'front_raise'], tri: ['pushdown', 'oh_ext', 'skull', 'bench_dip'],
    vertPull: ['lat_pulldown', 'chinup', 'pullup', 'neg_pullup'], horizPull: ['cable_row', 'db_row', 'bb_row', 'db_row_1'], rearDelt: ['face_pull', 'rear_fly'], bicep: ['db_curl', 'cable_curl', 'hammer_curl', 'bb_curl'],
    squat: ['goblet_kb', 'bb_squat', 'goblet_db', 'bw_squat'], squatB: ['bb_squat', 'goblet_db', 'goblet_kb', 'bw_squat'], hinge: ['db_rdl', 'rdl', 'good_morning'], lunge: ['db_lunge', 'bulgarian', 'step_up', 'bw_lunge'],
    legpress: ['leg_press', 'goblet_db', 'bw_squat'], legcurl: ['leg_curl', 'db_rdl'], legext: ['leg_ext', 'bw_lunge'], glute: ['hip_thrust', 'cable_kick', 'glute_bridge'], calf: ['calf_db', 'calf_bw'],
    core: ['plank', 'cable_crunch', 'hang_knee', 'leg_raise', 'crunch'], core2: ['dead_bug', 'woodchop', 'side_plank', 'bird_dog'], trap: ['db_shrug'], dead: ['deadlift']
  };
  const ROLE = {
    chestPress: ['Main horizontal press – the heaviest chest lift, done first while you are freshest so load can progress.', 'Tekanan mendatar utama – angkatan dada terberat, dilakukan dahulu ketika segar supaya beban boleh meningkat.'],
    incPress: ['Incline press adds upper-chest and shoulder volume for a fuller, athletic chest.', 'Tekanan condong menambah isi padu dada atas dan bahu untuk dada yang lebih penuh dan atletik.'],
    chestFly: ['Isolation finisher to add chest volume with low joint stress.', 'Penutup pengasingan untuk menambah isi padu dada dengan tekanan sendi rendah.'],
    shoulderPress: ['Vertical press builds shoulder size and overhead strength.', 'Tekanan menegak membina saiz bahu dan kekuatan atas kepala.'],
    latRaise: ['Side delts give the shoulders width; light weight and high reps work best.', 'Deltoid sisi memberi kelebaran bahu; beban ringan dan ulangan tinggi paling sesuai.'],
    tri: ['Triceps make up most of the upper-arm size and support all pressing.', 'Trisep membentuk kebanyakan saiz lengan atas dan menyokong semua tekanan.'],
    vertPull: ['Vertical pull builds lat width – the V-taper of an athletic physique.', 'Tarikan menegak membina kelebaran lat – bentuk V fizikal atletik.'],
    horizPull: ['Horizontal pull builds back thickness and balances all the pressing.', 'Tarikan mendatar membina ketebalan belakang dan mengimbangi semua tekanan.'],
    rearDelt: ['Rear delts and upper back protect the shoulders and improve posture.', 'Deltoid belakang dan belakang atas melindungi bahu dan memperbaiki postur.'],
    bicep: ['Biceps isolation for arm development; done last as the arms are already worked by pulling.', 'Pengasingan bisep untuk perkembangan lengan; dilakukan akhir kerana lengan sudah dilatih semasa menarik.'],
    squat: ['Squat pattern: the best all-round leg builder; a goblet squat is joint-friendly for learning.', 'Corak skuat: pembina kaki serba guna terbaik; skuat goblet mesra sendi untuk belajar.'],
    squatB: ['Heavier squat variation for progressive overload on the legs.', 'Variasi skuat lebih berat untuk beban progresif pada kaki.'],
    hinge: ['Hip hinge trains hamstrings, glutes and lower back – key for a lean, strong posterior chain.', 'Hinge pinggul melatih hamstring, glut dan belakang bawah – penting untuk rantaian belakang kuat dan ramping.'],
    lunge: ['Single-leg work fixes left/right imbalances and builds glutes and quads.', 'Kerja sebelah kaki memperbaiki ketidakseimbangan kiri/kanan dan membina glut dan kuadrisep.'],
    legpress: ['Machine press adds quad and glute volume with little lower-back load.', 'Tekanan mesin menambah isi padu kuadrisep dan glut dengan beban belakang bawah yang rendah.'],
    legcurl: ['Isolates the hamstrings, which protect the knees.', 'Mengasingkan hamstring, yang melindungi lutut.'],
    legext: ['Quad isolation to finish the leg session.', 'Pengasingan kuadrisep untuk menutup sesi kaki.'],
    glute: ['Direct glute work for shape and hip strength.', 'Kerja glut terus untuk bentuk dan kekuatan pinggul.'],
    calf: ['Calves recover quickly and respond to higher reps.', 'Betis pulih pantas dan bertindak balas kepada ulangan lebih tinggi.'],
    core: ['Trunk stability supports every heavy lift and a lean midsection.', 'Kestabilan batang tubuh menyokong semua angkatan berat dan pinggang yang ramping.'],
    core2: ['Variation in core work (anti-extension, rotation) trains the trunk fully.', 'Variasi latihan teras (anti-extension, putaran) melatih batang tubuh sepenuhnya.'],
    trap: ['Upper-trap work supports the neck and shoulder girdle.', 'Latihan trapezius atas menyokong leher dan gelang bahu.'],
    dead: ['Deadlift trains the full posterior chain (advanced – only offered to experienced lifters).', 'Deadlift melatih seluruh rantaian belakang (lanjutan – hanya untuk pengangkat berpengalaman).']
  };
  const SESS = {
    fullA: { name: ['Full Body A', 'Seluruh Badan A'], slots: ['squat', 'chestPress', 'horizPull', 'shoulderPress', 'glute', 'core'] },
    fullB: { name: ['Full Body B', 'Seluruh Badan B'], slots: ['hinge', 'incPress', 'vertPull', 'lunge', 'bicep', 'core2'] },
    fullC: { name: ['Full Body C', 'Seluruh Badan C'], slots: ['squatB', 'chestPress', 'horizPull', 'latRaise', 'tri', 'calf'] },
    upperA: { name: ['Upper Body A', 'Badan Atas A'], slots: ['chestPress', 'horizPull', 'shoulderPress', 'vertPull', 'tri', 'bicep'] },
    upperB: { name: ['Upper Body B', 'Badan Atas B'], slots: ['incPress', 'vertPull', 'latRaise', 'horizPull', 'rearDelt', 'bicep'] },
    lowerA: { name: ['Lower Body A', 'Badan Bawah A'], slots: ['squat', 'hinge', 'lunge', 'legcurl', 'calf', 'core'] },
    lowerB: { name: ['Lower Body B', 'Badan Bawah B'], slots: ['squatB', 'glute', 'legpress', 'legext', 'calf', 'core2'] },
    push: { name: ['Push Day', 'Hari Tolak'], slots: ['chestPress', 'shoulderPress', 'incPress', 'latRaise', 'tri', 'chestFly'] },
    pull: { name: ['Pull Day', 'Hari Tarik'], slots: ['vertPull', 'horizPull', 'rearDelt', 'bicep', 'trap', 'core'] },
    legs: { name: ['Leg Day', 'Hari Kaki'], slots: ['squat', 'hinge', 'legpress', 'legcurl', 'glute', 'calf'] },
    push2: { name: ['Push Day 2', 'Hari Tolak 2'], slots: ['incPress', 'shoulderPress', 'chestFly', 'latRaise', 'tri'] },
    pull2: { name: ['Pull Day 2', 'Hari Tarik 2'], slots: ['horizPull', 'vertPull', 'rearDelt', 'bicep', 'core2'] },
    legs2: { name: ['Leg Day 2', 'Hari Kaki 2'], slots: ['squatB', 'lunge', 'legcurl', 'legext', 'glute', 'calf'] }
  };
  const SPLITS = {
    3: { name: ['3-day Full Body', 'Seluruh Badan 3 hari'], days: [0, 2, 4], sess: ['fullA', 'fullB', 'fullC'] },
    4: { name: ['4-day Upper / Lower', 'Atas / Bawah 4 hari'], days: [0, 1, 3, 4], sess: ['upperA', 'lowerA', 'upperB', 'lowerB'] },
    5: { name: ['5-day Push / Pull / Legs + Upper / Lower', 'Tolak / Tarik / Kaki + Atas / Bawah 5 hari'], days: [0, 1, 2, 4, 5], sess: ['push', 'pull', 'legs', 'upperA', 'lowerB'] },
    6: { name: ['6-day Push / Pull / Legs ×2', 'Tolak / Tarik / Kaki ×2 6 hari'], days: [0, 1, 2, 3, 4, 5], sess: ['push', 'pull', 'legs', 'push2', 'pull2', 'legs2'] }
  };
  E.coachSplits = SPLITS; E.coachSessions = SESS;
  const MAXD = { beginner: 'b', int_beginner: 'i', intermediate: 'i', advanced: 'a' };
  const RANK = { b: 1, i: 2, a: 3 };
  const PURPOSE = {
    recomp: ['Recomposition: heavy-enough compound lifts (6–12 reps) keep muscle while fat comes off; cardio adds energy expenditure.', 'Rekomposisi: angkatan kompaun cukup berat (6–12 ulangan) mengekalkan otot sementara lemak berkurang; kardio menambah penggunaan tenaga.'],
    fatloss: ['Fat loss: keep lifting heavy to protect muscle and add cardio.', 'Penurunan lemak: terus angkat berat untuk melindungi otot dan tambah kardio.'],
    muscle: ['Muscle gain: higher volume with progressive overload.', 'Pertambahan otot: isi padu lebih tinggi dengan beban progresif.']
  };
  E.coachPick = (slot, used, opts) => {
    const maxR = RANK[MAXD[opts.experience] || 'i'];
    const cands = (SLOTS[slot] || []).map(E.ex).filter(e => e && E.available(e) && RANK[e.diff] <= maxR);
    const fresh = cands.find(e => !used.has(e.id));
    return fresh || cands[0] || null;
  };
  E.coachGenerate = (o) => {
    const s = st(); o = Object.assign({ days: s.coach.days, intensity: s.coach.intensity, experience: s.profile.experience, goal: s.profile.goal }, o || {});
    const sp = SPLITS[o.days] || SPLITS[4];
    const used = new Set(), sessions = [];
    sp.sess.forEach((key, i) => {
      const def = SESS[key], exs = [];
      def.slots.forEach(slot => {
        const e = E.coachPick(slot, used, o); if (!e) return;
        used.add(e.id);
        const rx = E.parseRx(e.reps);
        let sets = e.sets;
        if (o.experience === 'beginner' || o.experience === 'int_beginner') sets = Math.min(sets, 3);
        if (o.intensity === 'light') sets = Math.max(2, sets - 1); else if (o.intensity === 'hard') sets = Math.min(5, sets + 1);
        const x = E.makeEx(e.id, { sets, reps: e.reps, rest: e.rest });
        x.why = { slot, en: ROLE[slot][0], ms: ROLE[slot][1] };
        x.coach = true;
        exs.push(x);
      });
      sessions.push({ key, day: sp.days[i], name: def.name, exercises: exs });
    });
    const liftDays = sp.days;
    const free = [0, 1, 2, 3, 4, 5, 6].filter(d => !liftDays.includes(d));
    const cardioN = o.days >= 5 ? 1 : 2;
    const cardio = [];
    const pref = free.filter(d => d !== 6).concat(liftDays.slice().reverse());
    for (let i = 0; i < cardioN && i < pref.length; i++) cardio.push({ day: pref[i], type: i === 0 ? 'incline' : 'walk', min: i === 0 ? 30 : 25, time: '07:00' });
    const rest = [0, 1, 2, 3, 4, 5, 6].filter(d => !liftDays.includes(d) && !cardio.some(c => c.day === d));
    // weekly volume check per muscle (direct sets)
    const vol = {};
    sessions.forEach(se => se.exercises.forEach(x => { const e = E.ex(x.exId); if (!e) return; vol[e.primary] = (vol[e.primary] || 0) + x.sets.length; e.secondary.forEach(m => (vol[m] = (vol[m] || 0) + x.sets.length * 0.5)); }));
    return { split: sp.name, days: o.days, sessions, cardio, rest, vol, purpose: PURPOSE[o.goal] || PURPOSE.recomp, intensity: o.intensity, generated: Date.now(), experience: o.experience };
  };
  E.coachApply = (plan, lang) => {
    const s = st();
    s.templates = s.templates.filter(t => t.built !== 'coach');
    s.schedule = s.schedule.filter(en => !en.coach);
    plan.sessions.forEach(se => {
      const t = E.makeTemplate(se.name[lang === 'ms' ? 1 : 0], se.exercises.map(x => Object.assign({}, x, { id: U.uid() })), { built: 'coach', coachKey: se.key });
      t.muscles = E.templateMuscles(t);
      s.templates.push(t);
      s.schedule.push({ id: U.uid(), day: se.day, time: '18:00', type: 'workout', templateId: t.id, duration: Math.max(30, E.estimateMinutes(t)), repeat: true, coach: true });
    });
    plan.cardio.forEach(c => s.schedule.push({ id: U.uid(), day: c.day, time: c.time, type: 'cardio', cardioType: c.type, duration: c.min, repeat: true, coach: true }));
    plan.rest.forEach(d => s.schedule.push({ id: U.uid(), day: d, time: '', type: 'rest', duration: 0, repeat: true, coach: true }));
    s.coach.plan = { applied: Date.now(), split: plan.split, days: plan.days };
  };

  /* ---------- exports ---------- */
  E.toCSV = () => {
    const rows = [['date', 'session', 'exercise', 'set', 'type', 'weight_kg', 'reps', 'rpe', 'volume_kg']];
    const q = v => { v = String(v ?? ''); return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; };
    st().sessions.slice().sort((a, b) => a.date.localeCompare(b.date)).forEach(s => (s.exercises || []).forEach(x => (x.sets || []).forEach((t, i) => {
      if (t.done === false) return;
      rows.push([s.date, s.name, x.name || E.exName(x.exId, 'en'), i + 1, t.type || 'work', t.weight || 0, t.reps || 0, t.rpe || '', (t.weight || 0) * (t.reps || 0)]);
    })));
    return rows.map(r => r.map(q).join(',')).join('\n');
  };
  E.cardioCSV = () => {
    const rows = [['date', 'type', 'minutes', 'distance_km', 'speed_kmh', 'incline_pct', 'avg_hr', 'kcal_est']];
    st().cardio.forEach(c => rows.push([c.date, c.type, c.duration, c.distance || '', c.speed || '', c.incline || '', c.hr || '', c.calories || '']));
    return rows.join('\n');
  };
  E.toICS = (lang) => {
    const s = st(), L = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//FITNESS OS V2//EN', 'CALSCALE:GREGORIAN', 'X-WR-CALNAME:FITNESS OS'];
    const esc = t => String(t).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
    const fold = l => { let o = ''; while (l.length > 74) { o += l.slice(0, 74) + '\r\n '; l = l.slice(74); } return o + l; };
    const stamp = new Date().toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z';
    const BY = ['MO', 'TU', 'WE', 'TH', 'FR', 'SA', 'SU'];
    const nm = en => en.type === 'cardio' ? (lang === 'ms' ? 'Kardio' : 'Cardio') : ((s.templates.find(t => t.id === en.templateId) || {}).name || 'Workout');
    const alarm = ['BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:Workout reminder', `TRIGGER:-PT${s.settings.notif.lead || 30}M`, 'END:VALARM'];
    const ev = (en, date, rrule) => {
      const [hh, mm] = (en.time || '18:00').split(':'); const d = date.replace(/-/g, '');
      L.push('BEGIN:VEVENT', `UID:${en.id}-${date}@fitnessos`, `DTSTAMP:${stamp}`, `DTSTART:${d}T${hh}${mm}00`, `DURATION:PT${Math.max(10, en.duration || 45)}M`, fold('SUMMARY:' + esc('💪 ' + nm(en))));
      if (rrule) L.push(rrule);
      L.push(...alarm, 'END:VEVENT');
    };
    const today = U.today();
    s.schedule.filter(en => en.type !== 'rest').forEach(en => {
      let d = today; while (U.dow(d) !== en.day) d = U.addDays(d, 1);
      ev(en, d, en.repeat !== false ? `RRULE:FREQ=WEEKLY;BYDAY=${BY[en.day]}` : null);
    });
    s.oneOffs.filter(o => o.date >= today && o.type !== 'rest').forEach(o => ev(o, o.date, null));
    L.push('END:VCALENDAR');
    return L.join('\r\n');
  };

  E.exportAll = async (withPhotos) => {
    const data = { app: 'fitness-os', version: 2, exportedAt: new Date().toISOString(), state: U.clone(st()) };
    data.state.live = null;
    if (withPhotos !== false) { try { data.photos = await FOS.Photos.all(); } catch (e) { data.photos = {}; } }
    return data;
  };
  E.importAll = async (obj) => {
    if (!obj || (obj.app !== 'fitness-os' && !obj.state)) throw new Error('Not a FITNESS OS backup');
    const inc = obj.state || obj;
    FOS.Store.state = FOS.Store.merge(FOS.Store.defaults(), inc);
    FOS.Store.state.live = null;
    FOS.Store.save(true);
    if (obj.photos) { for (const k of Object.keys(obj.photos)) { try { await FOS.Photos.put(k, obj.photos[k]); } catch (e) {} } }
  };
})(window);
