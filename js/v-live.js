/* FITNESS OS V2 — Live workout, session summary, cardio + MAF */
(function (G) {
  'use strict';
  const FOS = G.FOS, U = FOS.U, E = FOS.Engine, D = FOS.Data, t = (k, v) => FOS.t(k, v), esc = U.esc, S = () => FOS.Store.state, A = FOS.acts;
  FOS.addStrings({
    elapsed: ['Elapsed', 'Masa berlalu'], setOf: ['Set {a} of {b}', 'Set {a} daripada {b}'], target: ['Target', 'Sasaran'], actual: ['Actual', 'Sebenar'], weightL: ['Weight (kg)', 'Berat (kg)'], repsL: ['Reps', 'Ulangan'],
    prevPerf: ['Last time', 'Kali lepas'], noPrev: ['First time – no history yet', 'Kali pertama – tiada sejarah'], completeSet: ['Complete set', 'Selesai set'], updateSet: ['Update set', 'Kemas kini set'],
    skip: ['Skip', 'Langkau'], prev: ['Previous', 'Sebelum'], pause: ['Pause', 'Jeda'], resume: ['Resume', 'Sambung'], finish: ['Finish', 'Tamat'], finishWorkout: ['Finish workout', 'Tamat latihan'],
    nextUp: ['Next', 'Seterusnya'], nextEx: ['Next exercise', 'Latihan seterusnya'], lastOne: ['Last set – finish when ready', 'Set terakhir – tamat bila bersedia'], restTime: ['Rest', 'Rehat'], skipRest: ['Skip rest', 'Langkau rehat'],
    allDone: ['All sets done!', 'Semua set selesai!'], allDoneSub: ['Add more work or finish your workout.', 'Tambah lagi atau tamatkan latihan anda.'], addSet: ['Add set', 'Tambah set'], addExLive: ['Add exercise', 'Tambah latihan'],
    discardW: ['Discard workout', 'Buang latihan'], discardQ: ['Discard this workout? Nothing will be saved.', 'Buang latihan ini? Tiada apa akan disimpan.'], finishQ: ['Finish workout?', 'Tamatkan latihan?'], unfinished: ['{n} sets are not done. They will not be counted.', '{n} set belum selesai. Ia tidak akan dikira.'],
    nothingDone: ['No sets completed yet.', 'Belum ada set diselesaikan.'], paused: ['Paused', 'Dijeda'], viewTech: ['View technique', 'Lihat teknik'], suggestionLive: ['Suggestion: {w} kg', 'Cadangan: {w} kg'], applyRemaining: ['Use {w} kg for remaining sets', 'Guna {w} kg untuk set berbaki'],
    sgNote: ['Only applied if you tap – never automatic.', 'Hanya dilaksana jika anda ketik – tidak pernah automatik.'], warmupS: ['Warm-up', 'Pemanas'], dropS: ['Drop set', 'Set drop'], supersetS: ['Superset', 'Superset'],
    resumeBanner: ['Workout restored after reload', 'Latihan dipulihkan selepas muat semula'], jump: ['Up next', 'Akan datang'], doneSets: ['{a}/{b} sets', '{a}/{b} set'],
    /* summary */
    summary: ['Workout summary', 'Ringkasan latihan'], great: ['Workout complete', 'Latihan selesai'], dur: ['Duration', 'Tempoh'], totSets: ['Total sets', 'Jumlah set'], totReps: ['Total reps', 'Jumlah ulangan'], totVol: ['Total volume', 'Jumlah isi padu'],
    exDone: ['Exercises', 'Latihan'], kcalEst: ['Est. calories', 'Anggaran kalori'], kcalNote: ['Calories are a rough estimate (MET-based).', 'Kalori ialah anggaran kasar (berasaskan MET).'], prs: ['Personal records', 'Rekod peribadi'], noPR: ['No new records this time – consistency wins.', 'Tiada rekod baharu kali ini – konsisten itu kunci.'],
    prW: ['New weight PR: {w} kg', 'Rekod berat baharu: {w} kg'], prE: ['New est. 1RM: {w} kg', 'Anggaran 1RM baharu: {w} kg'], prF: ['First logged: {w} kg', 'Pertama direkod: {w} kg'], prV: ['Best volume: {w} kg', 'Isi padu terbaik: {w} kg'],
    nextProg: ['Next-session suggestions', 'Cadangan sesi seterusnya'], acceptSg: ['Use {w} kg next time', 'Guna {w} kg kali depan'], keepSg: ['Keep {w} kg and add reps', 'Kekal {w} kg dan tambah ulangan'], accepted: ['Updated your template', 'Templat anda dikemas kini'], sgFoot: ['Weight only changes if you confirm.', 'Berat hanya berubah jika anda sahkan.'], backHome: ['Back to home', 'Kembali ke utama'], sessionGone: ['Session not found.', 'Sesi tidak dijumpai.'],
    workoutSaved: ['Workout saved', 'Latihan disimpan'],
    /* cardio */
    cardioT: ['Cardio', 'Kardio'], logTab: ['Log', 'Log'], zonesTab: ['MAF & zones', 'MAF & zon'], histTab: ['History', 'Sejarah'], cType: ['Type', 'Jenis'],
    ct_walk: ['Treadmill walking', 'Berjalan treadmill'], ct_incline: ['Incline walking', 'Jalan condong'], ct_run: ['Running', 'Berlari'], ct_outwalk: ['Outdoor walking', 'Jalan luar'], ct_bike: ['Stationary cycling', 'Berbasikal pegun'], ct_general: ['General cardio', 'Kardio am'],
    cDur: ['Duration (min)', 'Tempoh (min)'], cDist: ['Distance (km)', 'Jarak (km)'], cSpeed: ['Speed (km/h)', 'Kelajuan (km/j)'], cIncline: ['Incline (%)', 'Kecondongan (%)'], cHR: ['Avg heart rate (bpm)', 'Purata denyutan (bpm)'], cKcal: ['Calories (blank = estimate)', 'Kalori (kosong = anggaran)'],
    saveCardio: ['Save cardio', 'Simpan kardio'], startSession: ['Start live session', 'Mula sesi langsung'], stopSave: ['Stop & log', 'Henti & rekod'], timerRunning: ['Cardio in progress', 'Kardio sedang berjalan'], cancelC: ['Cancel session', 'Batal sesi'],
    weekCardio: ['Weekly cardio minutes', 'Minit kardio mingguan'], avgHR: ['Average heart rate (30 d)', 'Purata denyutan (30 h)'], durTrend: ['Duration trend', 'Trend tempoh'], totalWk: ['This week', 'Minggu ini'], sessionsN: ['sessions', 'sesi'],
    mafT: ['MAF calculator', 'Kalkulator MAF'], mafAge: ['Age', 'Umur'], mafAdj: ['Adjustment', 'Pelarasan'], mafA0: ['No issues / training consistently (0)', 'Tiada isu / berlatih konsisten (0)'], mafAm10: ['Recovering from major illness or surgery (−10)', 'Pulih daripada sakit teruk atau pembedahan (−10)'], mafAm5: ['Injured, regressing or often ill (−5)', 'Cedera, merosot atau kerap sakit (−5)'], mafAp5: ['Improving for 2+ years without issues (+5)', 'Bertambah baik 2+ tahun tanpa isu (+5)'],
    mafRes: ['Your MAF heart rate', 'Denyutan jantung MAF anda'], mafRange: ['Train at {lo}–{hi} bpm', 'Berlatih pada {lo}–{hi} bpm'], mafNote: ['MAF (180 − age) is a guideline for easy aerobic training, not medical advice. Check with a doctor if unsure.', 'MAF (180 − umur) ialah garis panduan latihan aerobik santai, bukan nasihat perubatan. Rujuk doktor jika ragu.'],
    zonesT: ['Heart-rate zones', 'Zon denyutan jantung'], hrMax: ['Max heart rate (bpm)', 'Denyutan maksimum (bpm)'], hrMaxHint: ['Default is 220 − age; use a tested value if you have one.', 'Lalai ialah 220 − umur; guna nilai diuji jika ada.'], zone: ['Zone', 'Zon'], resetZones: ['Reset zones', 'Set semula zon'], zoneSaved: ['Zones saved', 'Zon disimpan'],
    z1: ['Very easy', 'Sangat santai'], z2: ['Easy / aerobic base', 'Santai / asas aerobik'], z3: ['Tempo', 'Tempo'], z4: ['Threshold', 'Ambang'], z5: ['Max effort', 'Usaha maksimum'], cardioSaved: ['Cardio logged', 'Kardio direkod'], needDur: ['Enter the duration', 'Masukkan tempoh'], noCardio: ['No cardio logged yet.', 'Belum ada kardio direkod.'],
    editCardio: ['Edit cardio', 'Edit kardio'], estKcalAuto: ['~{n} kcal (est.)', '~{n} kcal (angg.)']
  });
  const stepFor = e => (e && (e.equip.includes('dumbbell')) ? 1 : e && e.equip.includes('kettlebell') ? 2 : 2.5);

  /* ===================== LIVE WORKOUT ===================== */
  const L = (FOS.live = { active: false });
  function buildQueue(ex) {
    const q = []; let i = 0;
    while (i < ex.length) {
      let j = i; while (j < ex.length - 1 && ex[j].linkNext) j++;
      if (j === i) ex[i].sets.forEach((s, k) => q.push({ x: i, s: k }));
      else { const mx = Math.max(...ex.slice(i, j + 1).map(e => e.sets.length)); for (let r = 0; r < mx; r++) for (let a = i; a <= j; a++) if (r < ex[a].sets.length) q.push({ x: a, s: r }); }
      i = j + 1;
    }
    return q;
  }
  function prepExercises(tpl) {
    return tpl.exercises.map(x => {
      const last = E.last(x.exId), c = U.clone(x);
      c.sets = c.sets.map((s, k) => {
        const o = Object.assign({}, s, { done: false, tr: s.reps });
        if (x.unit === 'reps' || !x.unit) {
          if (!o.weight && last && last.topWeight) o.weight = o.type === 'warmup' ? Math.round(last.topWeight * 0.5 * 2) / 2 : o.type === 'drop' ? Math.round(last.topWeight * 0.8 * 2) / 2 : last.topWeight;
          if (last && last.sets[k] && o.type === 'work') o.reps = Math.max(1, Math.min(last.sets[k].reps, (x.range ? x.range[1] : 99)));
        }
        return o;
      });
      return c;
    });
  }
  function begin(name, templateId, exercises) {
    S().live = { id: U.uid(), templateId, name, startedAt: Date.now(), pausedAt: null, pausedTotal: 0, pos: 0, exercises, q: buildQueue(exercises), rest: null };
    FOS.Store.save(true); L.active = true; FOS.wake(true); FOS.go('live');
  }
  L.start = async id => {
    if (S().live) { if (S().live.templateId === id) return FOS.go('live'); if (!(await FOS.confirm({ title: t('liveActive'), msg: S().live.name + ' – ' + t('discardQ'), ok: t('discardW'), danger: true }))) return FOS.go('live'); S().live = null; }
    const tpl = FOS.tplById(id); if (!tpl) return;
    if (tpl.kind === 'cardio') return FOS.go('cardio/start');
    if (!tpl.exercises.length) { FOS.toast(t('needEx')); return FOS.go('builder/' + id); }
    begin(tpl.name, tpl.id, prepExercises(tpl));
  };
  L.startEmpty = async () => {
    if (S().live) return FOS.go('live');
    begin(t('emptyWorkoutName'), null, []); FOS.go('live');
  };
  const live = () => S().live;
  const elapsed = l => ((l.pausedAt || Date.now()) - l.startedAt - l.pausedTotal) / 1000;
  const cur = l => { const it = l.q[l.pos]; return it ? { it, x: l.exercises[it.x], s: l.exercises[it.x].sets[it.s] } : null; };
  const unitLbl = x => (x.unit === 'min' ? t('min') : x.unit === 'sec' ? t('sec') : x.unit === 'm' ? 'm' : t('repsL'));
  let iv = null, anim = null;

  FOS.views.live = {
    title: () => (live() ? live().name : t('workout')), nonav: true, hideTop: true, noMenu: true,
    render() {
      const l = live();
      if (!l) return `<div class="card" style="margin-top:40px">${FOS.empty('🏁', t('nothingDone'), `<a class="btn primary" href="#/workout">${t('workout')}</a>`)}</div>`;
      L.active = true;
      const c = cur(l), total = l.q.length, doneN = l.exercises.reduce((a, x) => a + x.sets.filter(s => s.done).length, 0), paused = !!l.pausedAt;
      const top = `<div class="live-top"><div><div class="xs muted b" style="text-transform:uppercase;letter-spacing:.06em">${esc(l.name)}</div><div class="timer" id="lvEl">${U.fmtDur(elapsed(l))}</div></div><div class="row"><button class="ic-btn" data-act="lvPause" aria-label="${paused ? t('resume') : t('pause')}" style="width:48px;height:48px">${FOS.icon(paused ? 'play' : 'pause')}</button><button class="btn primary sm" data-act="lvFinish">${t('finish')}</button></div></div>
        <div class="bar" style="margin:0 16px"><i style="width:${total ? doneN / total * 100 : 0}%"></i></div>`;
      if (!c) {
        return `<div id="live">${top}<div style="padding:16px"><div class="card hero" style="text-align:center;margin-top:16px"><div style="font-size:44px">🏁</div><h2>${t('allDone')}</h2><p class="muted sm mt8">${t('allDoneSub')}</p>
          <button class="btn primary lg block mt16" data-act="lvFinish">${t('finishWorkout')}</button><div class="row mt12" style="margin-top:12px"><button class="btn grow" data-act="lvAddEx">${t('addExLive')}</button><button class="btn grow" data-act="lvPrev">${t('prev')}</button></div><button class="btn danger block mt12" style="margin-top:12px" data-act="lvDiscard">${t('discardW')}</button></div></div>${paused ? `<div class="banner warn" style="margin:12px 16px">${t('paused')}</div>` : ''}</div>`;
      }
      const { x, s, it } = c, e = E.ex(x.exId), nameTxt = e ? FOS.exName(e) : String(x.exId).replace('legacy:', '');
      const last = E.last(x.exId), rec = E.records(x.exId), nSets = x.sets.length, setNo = it.s + 1;
      const sg = last && x.unit === 'reps' ? E.suggest(x.exId, x.range) : null;
      const nextIt = l.q.slice(l.pos + 1).find(q => !l.exercises[q.x].sets[q.s].done), nx = nextIt ? l.exercises[nextIt.x] : null, nxS = nextIt ? l.exercises[nextIt.x].sets[nextIt.s] : null;
      const tag = s.type === 'warmup' ? t('warmupS') : s.type === 'drop' ? t('dropS') : '';
      const linked = x.linkNext || (it.x > 0 && l.exercises[it.x - 1].linkNext);
      const step = stepFor(e);
      const done = s.done;
      return `<div id="live">${top}
      <div style="padding:8px 16px 0;flex:1">
        ${paused ? `<div class="banner warn">${FOS.icon('pause')} ${t('paused')}</div>` : ''}
        <div id="lvAnim" style="margin-top:8px"></div>
        <div class="row sp mt12" style="margin-top:14px"><div class="grow"><h1 style="font-size:24px">${esc(nameTxt)}</h1><div class="muted sm" style="margin-top:3px">${e ? FOS.mName(e.primary) : ''}${e ? ' · ' + esc(FOS.exNameAlt(e)) : ''}</div></div>${e ? `<a class="ic-btn" href="#/library/${e.id}" aria-label="${t('viewTech')}">${FOS.icon('info')}</a>` : ''}</div>
        <div class="row wrap gap6 mt8" style="margin-top:10px"><span class="chip ac">${t('setOf', { a: setNo, b: nSets })}</span>${tag ? `<span class="chip warn" style="color:var(--warn)">${tag}</span>` : ''}${linked ? `<span class="chip">${t('supersetS')}</span>` : ''}<span class="chip">${t('target')}: ${x.range ? (x.range[0] === x.range[1] ? x.range[0] : x.range[0] + '–' + x.range[1]) : s.tr} ${unitLbl(x)}</span></div>
        <div class="setdots mt8" style="margin-top:10px">${x.sets.map((q, k) => `<i class="${q.done ? 'done' : k === it.s ? 'cur' : ''}"></i>`).join('')}</div>
        <div class="grid2 mt12" style="margin-top:14px">
          <div class="field mb0" style="margin:0"><label>${t('weightL')}</label><div class="stepper"><button data-act="lvStep" data-f="weight" data-d="${-step}">−</button><input type="number" inputmode="decimal" step="0.5" id="lvW" value="${s.weight || 0}" data-inp="lvIn" data-f="weight"><button data-act="lvStep" data-f="weight" data-d="${step}">+</button></div></div>
          <div class="field mb0" style="margin:0"><label>${unitLbl(x)}</label><div class="stepper"><button data-act="lvStep" data-f="reps" data-d="-1">−</button><input type="number" inputmode="numeric" id="lvR" value="${s.reps}" data-inp="lvIn" data-f="reps"><button data-act="lvStep" data-f="reps" data-d="1">+</button></div></div></div>
        <div class="card flat mt12" style="margin-top:14px;padding:12px"><div class="xs muted b" style="text-transform:uppercase;letter-spacing:.05em">${t('prevPerf')}</div><div class="sm mt8" style="margin-top:4px">${last ? FOS.fmtDate(last.date) + ': ' + last.sets.map(q => (q.weight || 0) + '×' + q.reps).join(' · ') : t('noPrev')}${rec.weight ? ` <span class="muted">· PR ${rec.weight} kg</span>` : ''}</div>
          ${sg && (sg.kind === 'increase' || sg.kind === 'confirm') && s.weight < sg.weight ? `<div class="row sp mt8" style="margin-top:8px"><span class="sm acc">${t('suggestionLive', { w: sg.weight })}</span><button class="chip" data-act="lvApplySg" data-w="${sg.weight}">${t('applyRemaining', { w: sg.weight })}</button></div><div class="hint">${t('sgNote')}</div>` : ''}</div>
        ${x.notes ? `<div class="banner mt8" style="margin-top:10px"><span>${FOS.icon('edit')}</span><div class="grow sm">${esc(x.notes)}</div></div>` : ''}
        ${(s.tempo || s.rpe) ? `<p class="hint">${s.tempo ? t('tempo') + ' ' + esc(s.tempo) : ''}${s.rpe ? ' · RPE ' + esc(s.rpe) : ''}</p>` : ''}
        <div class="card mt12" style="margin-top:14px;padding:12px"><div class="xs muted b" style="text-transform:uppercase;letter-spacing:.05em">${nx ? (nextIt.x === it.x ? t('nextUp') : t('nextEx')) : t('lastOne')}</div>${nx ? `<div class="row sp mt8" style="margin-top:4px"><div class="t b">${esc(FOS.exName(E.ex(nx.exId)) || nx.exId)}</div><div class="sm muted num">${nxS.weight || 0} kg × ${nxS.reps}</div></div>` : ''}</div>
        <div class="row mt12 wrap" style="margin-top:12px"><button class="chip" data-act="lvAddSet">${FOS.icon('plus')} ${t('addSet')}</button><button class="chip" data-act="lvAddEx">${FOS.icon('plus')} ${t('addExLive')}</button><button class="chip" data-act="lvDiscard" style="color:var(--danger)">${t('discardW')}</button></div>
      </div>
      <div class="dock"><div class="row"><button class="ic-btn" data-act="lvPrev" aria-label="${t('prev')}" style="width:56px;height:56px">${FOS.icon('prev')}</button><button class="btn primary lg grow" data-act="lvDone" style="min-height:60px">${FOS.icon('check')} ${done ? t('updateSet') : t('completeSet')}</button><button class="ic-btn" data-act="lvSkip" aria-label="${t('skip')}" style="width:56px;height:56px">${FOS.icon('skip')}</button></div></div>
      ${l.rest ? restOverlay(l) : ''}</div>`;
    },
    mount() {
      const l = live(); if (!l) return;
      const c = cur(l);
      if (c) { const e = E.ex(c.x.exId); const box = FOS.$('#lvAnim'); if (box && e) anim = FOS.Anim.mount(box, e.anim || '', { primary: [e.primary], secondary: e.secondary, name: e.en, compact: true }); }
      clearInterval(iv); iv = setInterval(tick, 250);
      FOS.wake(true);
    },
    unmount() { clearInterval(iv); iv = null; anim && anim.destroy && anim.destroy(); anim = null; }
  };
  function restOverlay(l) {
    const c = cur(l), left = Math.max(0, Math.ceil((l.rest.end - (l.pausedAt || Date.now())) / 1000));
    const nx = c ? c : null;
    return `<div class="restov" role="dialog" aria-label="${t('restTime')}"><div class="tag">${t('restTime')}</div><div class="big" id="lvRest">${U.fmtDur(left)}</div><div class="bar big" style="width:min(300px,80vw)"><i id="lvRestBar" style="width:${Math.max(0, 100 - left / l.rest.total * 100)}%"></i></div>
      ${nx ? `<div><div class="xs muted b" style="text-transform:uppercase">${t('nextUp')}</div><div class="b" style="font-size:20px">${esc(FOS.exName(E.ex(nx.x.exId)))}</div><div class="muted num">${t('setOf', { a: nx.it.s + 1, b: nx.x.sets.length })} · ${nx.s.weight || 0} kg × ${nx.s.reps}</div></div>` : `<div class="b" style="font-size:20px">${t('lastOne')}</div>`}
      <div class="row"><button class="btn" data-act="lvRestAdd" data-s="-15">−15s</button><button class="btn" data-act="lvRestAdd" data-s="15">+15s</button></div><button class="btn primary lg" data-act="lvRestSkip" style="min-width:220px">${nx ? t('skipRest') : t('finishWorkout')}</button></div>`;
  }
  function tick() {
    const l = live(); if (!l) return;
    const el = FOS.$('#lvEl'); if (el) el.textContent = U.fmtDur(elapsed(l));
    if (l.rest && !l.pausedAt) {
      const left = Math.ceil((l.rest.end - Date.now()) / 1000);
      const r = FOS.$('#lvRest'); if (r) r.textContent = U.fmtDur(Math.max(0, left));
      const b = FOS.$('#lvRestBar'); if (b) b.style.width = Math.max(0, Math.min(100, 100 - left / l.rest.total * 100)) + '%';
      if (left === 3 || left === 2 || left === 1) { if (l.rest.tick !== left) { l.rest.tick = left; FOS.beep(1); } }
      if (left <= 0) { l.rest = null; FOS.beep(3); FOS.vibrate([250, 100, 250]); FOS.Store.save(); FOS.rerender(); }
    }
  }
  const inputs = () => ({ w: U.num((FOS.$('#lvW') || {}).value, 0), r: U.num((FOS.$('#lvR') || {}).value, 0) });
  A.lvIn = el => { const c = cur(live()); if (!c) return; c.s[el.dataset.f] = U.num(el.value, 0); FOS.Store.save(); };
  A.lvStep = el => {
    const c = cur(live()); if (!c) return; const f = el.dataset.f, d = +el.dataset.d;
    c.s[f] = Math.max(0, U.round((c.s[f] || 0) + d, 1)); const inp = FOS.$(f === 'weight' ? '#lvW' : '#lvR'); if (inp) inp.value = c.s[f]; FOS.Store.save();
  };
  A.lvApplySg = el => { const l = live(), c = cur(l), w = +el.dataset.w; c.x.sets.forEach(q => { if (!q.done && q.type === 'work') q.weight = w; }); FOS.Store.save(); FOS.rerender(); };
  A.lvDone = () => {
    const l = live(), c = cur(l); if (!c) return;
    const wasDone = c.s.done, inp = inputs(); c.s.weight = inp.w; c.s.reps = inp.r; c.s.done = true; c.s.doneAt = Date.now();
    FOS.vibrate(60); FOS.beep(1);
    const nextIdx = nextUndone(l, l.pos);
    const nextIt = l.q[nextIdx], sameChain = nextIt && nextIt.x !== c.it.x && (chainOf(l.exercises, c.it.x).includes(nextIt.x));
    l.pos = nextIdx;
    if (!wasDone && nextIt) {
      const rest = sameChain ? 0 : (c.s.rest ?? S().settings.defaultRest);
      if (rest > 0) l.rest = { end: Date.now() + rest * 1000, total: rest };
    } else if (!wasDone && !nextIt) { const rest = c.s.rest ?? 0; if (rest > 0 && false) l.rest = null; }
    FOS.Store.save(); FOS.rerender();
  };
  function chainOf(ex, i) { let a = i, b = i; while (a > 0 && ex[a - 1].linkNext) a--; while (b < ex.length - 1 && ex[b].linkNext) b++; const r = []; for (let k = a; k <= b; k++) r.push(k); return r; }
  function nextUndone(l, from) { for (let i = from + 1; i < l.q.length; i++) if (!l.exercises[l.q[i].x].sets[l.q[i].s].done) return i; for (let i = 0; i <= from; i++) if (!l.exercises[l.q[i].x].sets[l.q[i].s].done) return i; return l.q.length; }
  A.lvSkip = () => { const l = live(); if (l.pos >= l.q.length) return; l.pos = Math.min(l.q.length, l.pos + 1); l.rest = null; FOS.Store.save(); FOS.rerender(); };
  A.lvPrev = () => { const l = live(); l.pos = Math.max(0, Math.min(l.q.length, l.pos) - 1); l.rest = null; FOS.Store.save(); FOS.rerender(); };
  A.lvPause = () => {
    const l = live();
    if (l.pausedAt) { const d = Date.now() - l.pausedAt; l.pausedTotal += d; if (l.rest) l.rest.end += d; l.pausedAt = null; FOS.wake(true); } else l.pausedAt = Date.now();
    FOS.Store.save(); FOS.rerender();
  };
  A.lvRestAdd = el => { const l = live(); if (!l.rest) return; l.rest.end += (+el.dataset.s) * 1000; l.rest.total = Math.max(5, l.rest.total + (+el.dataset.s)); FOS.Store.save(); tick(); };
  A.lvRestSkip = () => { const l = live(); l.rest = null; FOS.Store.save(); if (l.pos >= l.q.length) A.lvFinish(); else FOS.rerender(); };
  A.lvAddSet = () => {
    const l = live(), c = cur(l); if (!c) return; const x = c.x, last = x.sets[x.sets.length - 1];
    x.sets.push({ type: 'work', reps: last.reps, tr: last.tr, weight: last.weight, rest: last.rest, done: false }); const keep = { x: c.it.x, s: c.it.s };
    l.q = buildQueue(l.exercises); l.pos = Math.max(0, l.q.findIndex(q => q.x === keep.x && q.s === keep.s)); FOS.Store.save(); FOS.rerender();
  };
  A.lvAddEx = () => {
    const l = live(), has = new Set(l.exercises.map(x => x.exId));
    FOS.picker({ keep: false, has, title: t('addExLive'), onPick: id => {
      const x = E.makeEx(id), last = E.last(id); x.sets = x.sets.map(s => Object.assign(s, { done: false, tr: s.reps, weight: s.weight || (last ? last.topWeight : 0) }));
      const wasEnd = l.pos >= l.q.length, keep = l.q[l.pos];
      l.exercises.push(x); l.q = buildQueue(l.exercises);
      l.pos = wasEnd ? l.q.findIndex(q => q.x === l.exercises.length - 1) : Math.max(0, l.q.findIndex(q => keep && q.x === keep.x && q.s === keep.s));
      FOS.Store.save(); FOS.rerender();
    } });
  };
  A.lvDiscard = async () => { if (await FOS.confirm({ title: t('discardW'), msg: t('discardQ'), ok: t('discardW'), danger: true })) { S().live = null; L.active = false; FOS.wake(false); FOS.Store.save(true); FOS.go('home'); } };
  A.lvFinish = async () => {
    const l = live(); if (!l) return;
    const doneN = l.exercises.reduce((a, x) => a + x.sets.filter(s => s.done).length, 0), left = l.q.length - doneN;
    if (!doneN) { if (await FOS.confirm({ title: t('finishQ'), msg: t('nothingDone') + ' ' + t('discardQ'), ok: t('discardW'), danger: true })) { S().live = null; FOS.wake(false); FOS.Store.save(true); FOS.go('home'); } return; }
    if (left > 0 && !(await FOS.confirm({ title: t('finishQ'), msg: t('unfinished', { n: left }), ok: t('finishWorkout') }))) return;
    const end = l.pausedAt || Date.now(), dur = Math.max(1, Math.round((end - l.startedAt - l.pausedTotal) / 1000));
    const ses = { id: l.id, date: U.iso(new Date(l.startedAt)), start: l.startedAt, end, durationSec: dur, name: l.name, templateId: l.templateId,
      exercises: l.exercises.map(x => ({ exId: x.exId, name: (E.ex(x.exId) || {}).en || x.exId, notes: x.notes, unit: x.unit, sets: x.sets.filter(s => s.done).map(s => ({ type: s.type, weight: s.weight || 0, reps: s.reps || 0, rpe: s.rpe || '', done: true })) })).filter(x => x.sets.length) };
    ses.totals = E.sessionTotals(ses); ses.calories = E.kcalStrength(dur, E.currentWeight()); ses.prs = E.detectPRs(ses);
    S().sessions.push(ses); S().live = null; L.active = false; FOS.wake(false); FOS.Store.save(true);
    FOS.beep(2); FOS.vibrate([100, 60, 100]); FOS.go('summary/' + ses.id, true);
  };
  window.addEventListener('beforeunload', e => { if (S() && S().live) { FOS.Store.flush(); } });

  /* ===================== SUMMARY ===================== */
  FOS.views.summary = {
    title: () => t('summary'), nav: 'workout', noBack: true,
    render(args) {
      const s = S().sessions.find(x => x.id === args[0]);
      if (!s) return FOS.empty('?', t('sessionGone'), `<a class="btn" href="#/home">${t('home')}</a>`);
      const tt = s.totals || E.sessionTotals(s), prs = s.prs || [];
      const sgs = s.exercises.map(x => { const e = E.ex(x.exId); if (!e || x.unit !== 'reps') return null; const tpl = FOS.tplById(s.templateId); const tx = tpl && tpl.exercises.find(q => q.exId === x.exId); const rng = tx ? tx.range : [E.parseRx(e.reps).lo, E.parseRx(e.reps).hi]; const sg = E.suggest(x.exId, rng); return sg && (sg.kind === 'increase' || sg.kind === 'confirm') ? Object.assign({ exId: x.exId }, sg) : sg && sg.kind === 'hold' ? Object.assign({ exId: x.exId }, sg) : null; }).filter(Boolean);
      return `<div class="card hero" style="text-align:center"><div style="font-size:42px">🏆</div><h1>${t('great')}</h1><div class="muted mt8">${esc(s.name)} · ${FOS.fmtLong(s.date)}</div></div>
      <div class="grid2"><div class="stat acc"><div class="v">${U.fmtDur(s.durationSec)}</div><div class="l">${t('dur')}</div></div><div class="stat"><div class="v">${tt.volume}<small>kg</small></div><div class="l">${t('totVol')}</div></div></div>
      <div class="grid3" style="margin-top:10px"><div class="stat"><div class="v">${tt.sets}</div><div class="l">${t('totSets')}</div></div><div class="stat"><div class="v">${tt.reps}</div><div class="l">${t('totReps')}</div></div><div class="stat"><div class="v">${tt.exercises}</div><div class="l">${t('exDone')}</div></div></div>
      <div class="stat" style="margin-top:10px"><div class="v">${s.calories}<small>${t('kcal')}</small></div><div class="l">${t('kcalEst')} · ${t('kcalNote')}</div></div>
      <div class="sec"><h2>${t('prs')}</h2></div><div class="card">${prs.length ? prs.map(p => `<div class="li"><span style="font-size:20px">🏅</span><div class="grow"><div class="t">${esc(FOS.exName(E.ex(p.exId)))}</div><div class="s">${p.kind === 'weight' ? t('prW', { w: p.value }) : p.kind === 'e1rm' ? t('prE', { w: p.value }) : p.kind === 'first' ? t('prF', { w: p.value }) : t('prV', { w: p.value })}</div></div></div>`).join('') : `<p class="muted sm">${t('noPR')}</p>`}</div>
      <div class="sec"><h2>${t('summary')}</h2></div><div class="card">${s.exercises.map(x => `<div class="li" style="align-items:flex-start"><div class="grow"><div class="t">${esc(FOS.exName(E.ex(x.exId)) || x.name)}</div><div class="s">${x.sets.map(q => (q.type === 'warmup' ? '(' : '') + (q.weight || 0) + '×' + q.reps + (q.type === 'warmup' ? ')' : '')).join(' · ')}</div></div></div>`).join('')}</div>
      ${sgs.length ? `<div class="sec"><h2>${t('nextProg')}</h2></div><div class="card">${sgs.map(g => `<div class="li"><div class="grow"><div class="t">${esc(FOS.exName(E.ex(g.exId)))}</div><div class="s">${g.kind === 'hold' ? t('keepSg', { w: g.weight }) : t('acceptSg', { w: g.weight })}</div></div>${g.kind !== 'hold' && s.templateId ? `<button class="btn sm primary" data-act="sgAccept" data-ex="${g.exId}" data-w="${g.weight}" data-t="${s.templateId}">${t('confirm')}</button>` : ''}</div>`).join('')}<p class="hint mt8">${t('sgFoot')}</p></div>` : ''}
      <a class="btn primary block lg mt16" style="margin-top:16px" href="#/home">${t('backHome')}</a>`;
    }
  };
  A.sgAccept = el => {
    const tpl = FOS.tplById(el.dataset.t), w = +el.dataset.w; if (!tpl) return;
    tpl.exercises.forEach(x => { if (x.exId === el.dataset.ex) x.sets.forEach(s => { if (s.type === 'work') s.weight = w; }); });
    FOS.Store.save(); FOS.toast(t('accepted')); el.closest('.li').style.opacity = .4; el.remove();
  };

  /* ===================== CARDIO ===================== */
  const CT = ['walk', 'incline', 'run', 'outwalk', 'bike', 'general'], ANIMK = { walk: 'walk', incline: 'incline_walk', run: 'run', outwalk: 'walk', bike: 'bike', general: '' };
  const cui = FOS.ui.cardio = { tab: 'log', type: 'incline', edit: null };
  let cIv = null, cAnim = null;
  const cl = () => S().cardioLive;
  const cElapsed = c => ((c.pausedAt || Date.now()) - c.startedAt - c.pausedTotal) / 1000;
  function cardioForm(c) {
    c = c || {};
    return `<form data-submit="cSave" data-id="${c.id || ''}">
      <div class="grid2"><div class="field"><label>${t('cType')}</label><select name="type">${CT.map(k => `<option value="${k}" ${(c.type || cui.type) === k ? 'selected' : ''}>${t('ct_' + k)}</option>`).join('')}</select></div><div class="field"><label>${t('date')}</label><input type="date" name="date" value="${c.date || U.today()}"></div></div>
      <div class="grid2"><div class="field"><label>${t('cDur')}</label><input type="number" name="duration" inputmode="decimal" step="1" min="1" value="${c.duration ?? ''}" required></div><div class="field"><label>${t('cDist')}</label><input type="number" name="distance" inputmode="decimal" step="0.01" min="0" value="${c.distance ?? ''}"></div></div>
      <div class="grid3"><div class="field"><label>${t('cSpeed')}</label><input type="number" name="speed" inputmode="decimal" step="0.1" min="0" value="${c.speed ?? ''}"></div><div class="field"><label>${t('cIncline')}</label><input type="number" name="incline" inputmode="decimal" step="0.5" min="0" max="30" value="${c.incline ?? ''}"></div><div class="field"><label>HR</label><input type="number" name="hr" inputmode="numeric" min="40" max="230" value="${c.hr ?? ''}" placeholder="bpm"></div></div>
      <div class="field"><label>${t('cKcal')}</label><input type="number" name="calories" inputmode="numeric" min="0" value="${c.calories ?? ''}"></div>
      <div class="row"><button class="btn primary grow lg">${t('saveCardio')}</button>${c.id ? `<button type="button" class="btn danger" data-act="cDel" data-id="${c.id}">${FOS.icon('trash')}</button>` : ''}</div></form>`;
  }
  function liveCardio() {
    const c = cl();
    if (!c) return `<div class="card hero"><div class="tag acc">${t('startSession')}</div><div class="field mt12" style="margin-top:12px"><label>${t('cType')}</label><select id="cTypeSel" data-chg="cTypeSel">${CT.map(k => `<option value="${k}" ${cui.type === k ? 'selected' : ''}>${t('ct_' + k)}</option>`).join('')}</select></div><div id="cAnimBox"></div><button class="btn primary lg block mt16" style="margin-top:16px" data-act="cStart">${FOS.icon('play')} ${t('startSession')}</button></div>`;
    return `<div class="card hero" style="text-align:center"><div class="tag acc">${t('timerRunning')} · ${t('ct_' + c.type)}</div><div class="timer mt8" style="font-size:64px;margin-top:8px" id="cEl">${U.fmtDur(cElapsed(c))}</div><div id="cAnimBox" style="margin-top:8px"></div>
      <div class="row mt16" style="margin-top:16px"><button class="btn grow" data-act="cPause">${FOS.icon(c.pausedAt ? 'play' : 'pause')} ${c.pausedAt ? t('resume') : t('pause')}</button><button class="btn primary grow" data-act="cStop">${t('stopSave')}</button></div><button class="btn ghost sm block mt12" style="margin-top:12px" data-act="cCancel">${t('cancelC')}</button></div>`;
  }
  function logTab() {
    const [a, b] = E.weekRange(), wk = E.cardioBetween(a, b), min = wk.reduce((x, y) => x + (y.duration || 0), 0);
    return `${liveCardio()}<div class="card"><h3>${cui.edit ? t('editCardio') : t('logTab')}</h3>${cardioForm(cui.edit ? S().cardio.find(x => x.id === cui.edit) : null)}</div>
      <div class="grid2"><div class="stat"><div class="v">${min}<small>${t('min')}</small></div><div class="l">${t('totalWk')}</div></div><div class="stat"><div class="v">${wk.length}</div><div class="l">${t('sessionsN')}</div></div></div>`;
  }
  function histTab() {
    const list = S().cardio.slice().sort((a, b) => b.date.localeCompare(a.date)), [wa] = E.weekRange();
    const weeks = []; for (let i = 7; i >= 0; i--) { const a = U.addDays(wa, -7 * i); weeks.push({ label: i === 0 ? t('week') : '-' + i, value: E.cardioBetween(a, U.addDays(a, 6)).reduce((x, y) => x + (y.duration || 0), 0) }); }
    const hrs = E.cardioBetween(U.addDays(U.today(), -30), U.today()).filter(x => x.hr), avgHR = hrs.length ? Math.round(hrs.reduce((a, x) => a + x.hr, 0) / hrs.length) : null;
    const trend = list.slice(0, 20).reverse().map(c => [U.daysBetween('2020-01-01', c.date), c.duration]);
    return `<div class="card"><h3>${t('weekCardio')}</h3>${FOS.chart.bars(weeks, { unit: ' min', h: 140 })}</div>
      <div class="grid2"><div class="stat"><div class="v">${avgHR || '–'}<small>${avgHR ? 'bpm' : ''}</small></div><div class="l">${t('avgHR')}</div></div><div class="stat"><div class="v">${list.length}</div><div class="l">${t('sessionsN')}</div></div></div>
      <div class="card mt12" style="margin-top:12px"><h3>${t('durTrend')}</h3>${FOS.chart.line([{ pts: trend }], { xfmt: x => FOS.fmtDate(U.addDays('2020-01-01', Math.round(x))), unit: ' min' })}</div>
      <div class="card">${list.map(c => `<div class="li click" data-act="cEdit" data-id="${c.id}"><div class="grow"><div class="t">${t('ct_' + c.type)}</div><div class="s">${FOS.fmtDate(c.date)} · ${c.duration} ${t('min')}${c.distance ? ' · ' + c.distance + ' km' : ''}${c.hr ? ' · ' + c.hr + ' bpm' : ''}</div></div><div class="sm num muted">${c.calories || 0} kcal</div></div>`).join('') || `<p class="muted sm">${t('noCardio')}</p>`}</div>`;
  }
  function zonesTab() {
    const s = S(), maf = E.maf(s.profile.age, s.settings.mafAdj), z = E.zones(), mx = E.hrMax();
    const adjs = [[0, 'mafA0'], [-10, 'mafAm10'], [-5, 'mafAm5'], [5, 'mafAp5']];
    return `<div class="card"><h3>${t('mafT')}</h3><div class="grid2"><div class="field"><label>${t('mafAge')}</label><input type="number" inputmode="numeric" value="${s.profile.age}" data-chg="mafAge" min="10" max="100"></div><div class="field"><label>${t('mafAdj')}</label><select data-chg="mafAdj">${adjs.map(([v, k]) => `<option value="${v}" ${s.settings.mafAdj === v ? 'selected' : ''}>${v > 0 ? '+' + v : v}</option>`).join('')}</select></div></div>
      <div class="hint" style="margin-bottom:10px">${adjs.map(([v, k]) => t(k)).join('<br>')}</div>
      <div class="stat acc"><div class="v">${maf}<small>bpm</small></div><div class="l">${t('mafRes')} · ${t('mafRange', { lo: maf - 10, hi: maf })}</div></div><p class="hint mt8">${t('mafNote')}</p></div>
    <div class="card"><h3>${t('zonesT')}</h3><div class="field"><label>${t('hrMax')}</label><input type="number" inputmode="numeric" value="${mx}" data-chg="hrMaxSet" min="120" max="230"><div class="hint">${t('hrMaxHint')}</div></div>
      ${z.map((q, i) => `<div class="row" style="margin-bottom:8px"><span class="badge acc" style="width:54px;text-align:center">${t('zone')} ${q.n}</span><div class="grow"><div class="sm">${t('z' + q.n)}</div><div class="num b">${q.lo}–${q.hi} bpm</div></div><input type="number" style="width:64px;min-height:40px;padding:6px" value="${q.pct[0]}" data-chg="zoneSet" data-i="${i}" data-j="0" aria-label="min %"><span>–</span><input type="number" style="width:64px;min-height:40px;padding:6px" value="${q.pct[1]}" data-chg="zoneSet" data-i="${i}" data-j="1" aria-label="max %"><span class="muted">%</span></div>`).join('')}
      <button class="btn ghost sm" data-act="zoneReset">${t('resetZones')}</button></div>`;
  }
  FOS.views.cardio = {
    title: () => t('cardioT'), nav: 'progress',
    render(args) {
      if (args[0] === 'start') cui.tab = 'log';
      return `<div class="tabs">${[['log', 'logTab'], ['zones', 'zonesTab'], ['hist', 'histTab']].map(([k, l]) => `<button class="${cui.tab === k ? 'on' : ''}" data-act="cTab" data-k="${k}">${t(l)}</button>`).join('')}</div>${cui.tab === 'log' ? logTab() : cui.tab === 'zones' ? zonesTab() : histTab()}`;
    },
    mount() {
      const box = FOS.$('#cAnimBox'); if (box) { const c = cl(), k = ANIMK[c ? c.type : cui.type]; cAnim = FOS.Anim.mount(box, k, { primary: ['quads', 'glutes', 'calves'], name: t('ct_' + (c ? c.type : cui.type)), compact: true }); }
      clearInterval(cIv); if (cl()) cIv = setInterval(() => { const el = FOS.$('#cEl'), c = cl(); if (el && c) el.textContent = U.fmtDur(cElapsed(c)); }, 500);
    },
    unmount() { clearInterval(cIv); cAnim && cAnim.destroy && cAnim.destroy(); cAnim = null; }
  };
  A.cTab = el => { cui.tab = el.dataset.k; cui.edit = null; FOS.rerender(); };
  A.cTypeSel = el => { cui.type = el.value; FOS.rerender(); };
  A.cStart = () => { S().cardioLive = { type: cui.type, startedAt: Date.now(), pausedAt: null, pausedTotal: 0 }; FOS.Store.save(true); FOS.wake(true); FOS.rerender(); };
  A.cPause = () => { const c = cl(); if (c.pausedAt) { c.pausedTotal += Date.now() - c.pausedAt; c.pausedAt = null; } else c.pausedAt = Date.now(); FOS.Store.save(); FOS.rerender(); };
  A.cCancel = async () => { if (await FOS.confirm({ title: t('cancelC'), msg: t('areYouSure'), ok: t('cancelC'), danger: true })) { S().cardioLive = null; FOS.wake(false); FOS.Store.save(); FOS.rerender(); } };
  A.cStop = () => { const c = cl(), min = Math.max(1, Math.round(cElapsed(c) / 60)); cui.type = c.type; S().cardioLive = null; FOS.wake(false); FOS.Store.save(); cui.prefill = { duration: min, type: c.type }; cui.edit = null; FOS.rerender(); setTimeout(() => { const f = FOS.$('form[data-submit="cSave"]'); if (f) { f.elements.duration.value = min; f.elements.type.value = c.type; f.scrollIntoView({ behavior: 'smooth' }); } }, 60); };
  A.cEdit = el => { cui.edit = el.dataset.id; cui.tab = 'log'; FOS.rerender(); };
  A.cSave = f => {
    const v = FOS.form(f), id = f.dataset.id; if (!v.duration) return FOS.toast(t('needDur'));
    const rec = { type: v.type, date: v.date || U.today(), duration: v.duration, distance: v.distance || 0, speed: v.speed || 0, incline: v.incline || 0, hr: v.hr || 0, calories: v.calories || 0 };
    if (!rec.speed && rec.distance) rec.speed = U.round(rec.distance / (rec.duration / 60), 1);
    if (!rec.calories) rec.calories = E.kcalCardio(rec.type, rec.duration, E.currentWeight(), rec.speed, rec.incline);
    if (id) Object.assign(S().cardio.find(x => x.id === id), rec); else S().cardio.push(Object.assign({ id: U.uid() }, rec));
    cui.edit = null; FOS.Store.save(); FOS.toast(t('cardioSaved')); cui.tab = 'hist'; FOS.go('cardio', true); FOS.rerender();
  };
  A.cDel = async el => { if (await FOS.confirm({ title: t('delete'), msg: t('areYouSure'), ok: t('delete'), danger: true })) { S().cardio = S().cardio.filter(x => x.id !== el.dataset.id); cui.edit = null; FOS.Store.save(); cui.tab = 'hist'; FOS.rerender(); } };
  A.mafAge = el => { const v = +el.value; if (v >= 10 && v <= 100) { S().profile.age = v; FOS.Store.save(); FOS.rerender(); } };
  A.mafAdj = el => { S().settings.mafAdj = +el.value; FOS.Store.save(); FOS.rerender(); };
  A.hrMaxSet = el => { const v = +el.value; S().settings.hrMax = v >= 120 && v <= 230 ? v : null; FOS.Store.save(); FOS.rerender(); };
  A.zoneSet = el => { const z = (S().settings.zones || [[50, 60], [60, 70], [70, 80], [80, 90], [90, 100]]).map(q => q.slice()); z[+el.dataset.i][+el.dataset.j] = Math.max(30, Math.min(100, +el.value || 0)); S().settings.zones = z; FOS.Store.save(); FOS.toast(t('zoneSaved')); FOS.rerender(); };
  A.zoneReset = () => { S().settings.zones = null; FOS.Store.save(); FOS.rerender(); };
})(window);
