/* FITNESS OS V2 — Home dashboard + Workout hub */
(function (G) {
  'use strict';
  const FOS = G.FOS, U = FOS.U, E = FOS.Engine, t = (k, v) => FOS.t(k, v), esc = U.esc, S = () => FOS.Store.state;
  FOS.addStrings({
    hello: ['Hi{name}', 'Hai{name}'], todaysPlan: ["Today's workout", 'Latihan hari ini'], restDay: ['Rest day', 'Hari rehat'], noPlan: ['Nothing scheduled today', 'Tiada jadual hari ini'],
    startWorkout: ['Start workout', 'Mula latihan'], resumeWorkout: ['Resume workout', 'Sambung latihan'], pickWorkout: ['Choose a workout', 'Pilih latihan'], targetMuscles: ['Target muscles', 'Otot sasaran'],
    estMin: ['~{n} min', '~{n} min'], weightNow: ['Body weight', 'Berat badan'], targetWeight: ['Target weight', 'Berat sasaran'], bodyFat: ['Est. body fat', 'Anggaran lemak badan'], totalWorkouts: ['Total workouts', 'Jumlah latihan'],
    weekDone: ['This week', 'Minggu ini'], streak: ['Streak', 'Rentetan'], streakHint: ['Workouts in a row (one rest day allowed)', 'Latihan berturut-turut (satu hari rehat dibenarkan)'],
    activity: ['Activity', 'Aktiviti'], weeklyActivity: ['Active minutes this week', 'Minit aktif minggu ini'], frequency: ['Workouts per week', 'Latihan seminggu'], cardioWeek: ['Cardio this week', 'Kardio minggu ini'], volumeWeek: ['Volume this week', 'Isi padu minggu ini'],
    smartRec: ['Recommendations', 'Cadangan'], recToday: ['Recommended today', 'Cadangan hari ini'], recRecovery: ['Recovery', 'Pemulihan'], recNext: ['Next scheduled', 'Seterusnya dijadualkan'], recCardio: ['Suggested cardio', 'Kardio dicadangkan'],
    ruleBased: ['Rule-based suggestions from your logged data – not AI.', 'Cadangan berasaskan peraturan daripada data anda – bukan AI.'],
    quick: ['Quick actions', 'Tindakan pantas'], qStart: ['Start workout', 'Mula latihan'], qBuild: ['Build workout', 'Bina latihan'], qWeight: ['Add weight', 'Tambah berat'], qLibrary: ['Exercise library', 'Pustaka latihan'], qCardio: ['Start cardio', 'Mula kardio'], qTimer: ['Rest timer', 'Pemasa rehat'],
    backupDue: ['Time for a backup – export your data so it is safe.', 'Masa untuk sandaran – eksport data anda supaya selamat.'], backupNow: ['Back up now', 'Sandar sekarang'],
    noWorkoutsYet: ['No workouts logged yet', 'Belum ada latihan direkod'], liveActive: ['Workout in progress', 'Latihan sedang berjalan'],
    cardioSug1: ['{m} min easy incline walk, heart rate {lo}–{hi} bpm (MAF zone).', '{m} min jalan condong santai, denyutan jantung {lo}–{hi} bpm (zon MAF).'],
    cardioSug2: ['20 min easy walk or bike for active recovery – you already have good cardio this week.', '20 min jalan atau basikal santai untuk pemulihan aktif – kardio anda sudah baik minggu ini.'],
    weighIn: ['Log weight', 'Catat berat'], weightKg: ['Weight (kg)', 'Berat (kg)'], logged: ['Logged', 'Direkod'], planned: ['planned', 'dirancang'],
    myWorkouts: ['My workouts', 'Latihan saya'], newWorkout: ['New workout', 'Latihan baharu'], quickWorkout: ['Quick empty workout', 'Latihan kosong pantas'], exercisesN: ['{n} exercises', '{n} latihan'], startBtn: ['Start', 'Mula'],
    duplicate: ['Duplicate', 'Duplikasi'], coachBuilt: ['Coach', 'Jurulatih'], defaultT: ['Template', 'Templat'], cardioTpl: ['Cardio session', 'Sesi kardio'], customRoutine: ['Custom Routine', 'Rutin Tersuai'],
    todayList: ['Today', 'Hari ini'], tplDeleted: ['Workout deleted', 'Latihan dipadam'], tplDup: ['Workout duplicated', 'Latihan diduplikasi'], missedWk: ['Missed workouts', 'Latihan terlepas'],
    restTimerT: ['Rest timer', 'Pemasa rehat'], startTimer: ['Start timer', 'Mula pemasa'], customSec: ['Custom seconds', 'Saat tersuai'], timeUp: ['Rest over – next set!', 'Rehat tamat – set seterusnya!'],
    emptyWorkoutName: ['Quick workout', 'Latihan pantas'], tplHeader: ['Workout templates', 'Templat latihan']
  });

  /* ---------- default templates ---------- */
  FOS.ensureDefaultTemplates = function () {
    const s = S(); if (s.templates.length || s.defaultsMade) return;
    const make = (key, plan, nameEn, nameMs) => { const se = plan.sessions.find(x => x.key === key); if (!se) return; const tpl = E.makeTemplate(FOS.lang() === 'ms' ? nameMs : nameEn, se.exercises.map(x => Object.assign({}, x, { id: U.uid() })), { built: 'default' }); tpl.muscles = E.templateMuscles(tpl); s.templates.push(tpl); };
    const p5 = E.coachGenerate({ days: 5 }), p4 = E.coachGenerate({ days: 4 }), p3 = E.coachGenerate({ days: 3 });
    make('push', p5, 'Push Day', 'Hari Tolak'); make('pull', p5, 'Pull Day', 'Hari Tarik'); make('legs', p5, 'Leg Day', 'Hari Kaki');
    make('upperA', p4, 'Upper Body', 'Badan Atas'); make('lowerA', p4, 'Lower Body', 'Badan Bawah'); make('fullA', p3, 'Full Body', 'Seluruh Badan');
    s.templates.push(E.makeTemplate(FOS.lang() === 'ms' ? 'Kardio' : 'Cardio', [], { kind: 'cardio', built: 'default' }));
    s.templates.push(E.makeTemplate(t('customRoutine'), [], { built: 'default' }));
    s.defaultsMade = true; FOS.Store.save();
  };
  FOS.tplById = id => S().templates.find(x => x.id === id);

  /* ---------- helpers ---------- */
  const tile = (v, unit, label, cls, href) => `<${href ? `a href="${href}" style="text-decoration:none;color:inherit"` : 'div'} class="stat ${cls || ''}"><div class="v">${v}${unit ? `<small>${unit}</small>` : ''}</div><div class="l">${label}</div></${href ? 'a' : 'div'}>`;
  FOS.todayEntry = () => { const d = U.today(); const list = E.entriesOn(d); return list.find(e => e.type !== 'rest' && !E.isDone(d, e)) || list.find(e => e.type === 'rest') || list[0] || null; };
  const entryName = en => en.type === 'cardio' ? t('cardio') : ((FOS.tplById(en.templateId) || {}).name || t('workout'));
  FOS.entryName = entryName;
  const weekMinutes = () => {
    const [a] = E.weekRange(); const out = [0, 0, 0, 0, 0, 0, 0];
    S().sessions.forEach(x => { const i = U.daysBetween(a, x.date); if (i >= 0 && i < 7) out[i] += Math.round((x.durationSec || 0) / 60); });
    S().cardio.forEach(x => { const i = U.daysBetween(a, x.date); if (i >= 0 && i < 7) out[i] += Math.round(x.duration || 0); });
    return out;
  };
  const recommendedTemplate = () => {
    const en = FOS.todayEntry(); if (en && en.type === 'workout' && FOS.tplById(en.templateId)) return FOS.tplById(en.templateId);
    const list = S().templates.filter(x => x.kind !== 'cardio' && x.exercises.length);
    if (!list.length) return null;
    const last = S().sessions.slice().sort((a, b) => b.date.localeCompare(a.date))[0];
    if (!last || !last.templateId) return list[0];
    const i = list.findIndex(x => x.id === last.templateId);
    return list[(i + 1) % list.length];
  };

  /* ---------- Home ---------- */
  FOS.views.home = {
    title: () => 'FITNESS OS',
    sub: () => FOS.fmtLong(U.today()),
    render() {
      FOS.ensureDefaultTemplates();
      const s = S(), today = U.today(), nm = s.profile.name ? ', ' + s.profile.name : '';
      const live = s.live, en = FOS.todayEntry(), tpl = en && en.templateId ? FOS.tplById(en.templateId) : null;
      const [wa, wb] = E.weekRange();
      const wkSessions = E.sessionsBetween(wa, wb), wkCardio = E.cardioBetween(wa, wb);
      let planned = 0; for (let i = 0; i < 7; i++) planned += E.entriesOn(U.addDays(wa, i)).filter(x => x.type !== 'rest').length;
      const doneN = wkSessions.length + wkCardio.length;
      const vol = wkSessions.reduce((a, x) => a + E.sessionTotals(x).volume, 0), cardioMin = wkCardio.reduce((a, x) => a + (x.duration || 0), 0);
      const ready = E.readiness(), rt = recommendedTemplate(), nx = E.nextScheduled();
      const mins = weekMinutes(), dn = FOS.dayNames();
      const freq = []; for (let i = 5; i >= 0; i--) { const a = U.addDays(wa, -7 * i); freq.push({ label: i === 0 ? t('week') : '-' + i, value: E.sessionsBetween(a, U.addDays(a, 6)).length }); }
      const mz = E.maf(s.profile.age, s.settings.mafAdj);
      const backupDue = s.sessions.length + s.body.length > 2 && (!s.settings.lastBackup || U.daysBetween(U.iso(new Date(s.settings.lastBackup)), today) >= s.settings.backupDays);
      let hero;
      if (live) hero = `<div class="tag acc">${t('liveActive')}</div><h1 class="mt8">${esc(live.name)}</h1><p class="muted sm mt8">${live.q ? Math.min(live.pos + 1, live.q.length) + '/' + live.q.length : ''}</p><a class="btn primary lg block mt16" href="#/live">${FOS.icon('play')} ${t('resumeWorkout')}</a>`;
      else if (en && en.type === 'rest') hero = `<div class="tag">${t('todaysPlan')}</div><h1 class="mt8">${t('restDay')}</h1><p class="muted sm mt8">${E.readinessMsg(ready.level === 'unknown' ? 'unknown' : ready.level, FOS.lang())}</p><a class="btn block mt16" href="#/workout">${t('pickWorkout')}</a>`;
      else if (en && en.type === 'cardio') hero = `<div class="tag acc">${t('todaysPlan')}</div><h1 class="mt8">${t('cardio')}</h1><p class="muted sm mt8">${en.time || ''} · ${en.duration || 30} ${t('min')}</p><a class="btn primary lg block mt16" href="#/cardio/start">${FOS.icon('run')} ${t('qCardio')}</a>`;
      else if (tpl) hero = `<div class="tag acc">${t('todaysPlan')}${en.time ? ' · ' + en.time : ''}</div><h1 class="mt8">${esc(tpl.name)}</h1><div class="row wrap gap6 mt8"><span class="chip sm">${FOS.icon('clock')} ${t('estMin', { n: en.duration || E.estimateMinutes(tpl) })}</span>${(tpl.muscles && tpl.muscles.length ? tpl.muscles : E.templateMuscles(tpl)).slice(0, 5).map(m => `<span class="chip sm">${FOS.mName(m)}</span>`).join('')}</div><button class="btn primary lg block mt16" data-act="startTpl" data-id="${tpl.id}">${FOS.icon('play')} ${t('startWorkout')}</button>`;
      else hero = `<div class="tag">${t('todaysPlan')}</div><h1 class="mt8">${t('noPlan')}</h1><p class="muted sm mt8">${rt ? esc(rt.name) + ' · ' + t('estMin', { n: E.estimateMinutes(rt) }) : ''}</p><div class="row mt16">${rt ? `<button class="btn primary grow" data-act="startTpl" data-id="${rt.id}">${FOS.icon('play')} ${t('startWorkout')}</button>` : ''}<a class="btn grow" href="#/workout">${t('pickWorkout')}</a></div>`;
      const qa = [['startQuick', 'play', 'qStart'], ['build', 'plus', 'qBuild'], ['quickWeight', 'body', 'qWeight'], ['lib', 'library', 'qLibrary'], ['cardioGo', 'run', 'qCardio'], ['restTimer', 'timer', 'qTimer']];
      return `
      ${backupDue ? `<div class="banner warn"><span>${FOS.icon('dl')}</span><div class="grow">${t('backupDue')}</div><button class="btn sm primary" data-act="backupNow">${t('backupNow')}</button></div>` : ''}
      <p class="muted" style="margin:2px 2px 12px">${FOS.greet()}${esc(nm)}</p>
      <div class="card hero">${hero}</div>
      <div class="grid3" style="grid-template-columns:1fr 1fr">${tile(U.round(E.currentWeight(), 1), t('kg'), t('weightNow'), '', '#/body')}${tile(s.profile.targetWeight || '–', t('kg'), t('targetWeight'), '', '#/profile')}</div>
      <div class="grid3 mt8" style="margin-top:10px">${tile(E.currentBF() || '–', E.currentBF() ? '%' : '', t('bodyFat'))}${tile(s.sessions.length, '', t('totalWorkouts'))}${tile(E.streak(), '', t('streak'), E.streak() >= 3 ? 'acc' : '')}</div>
      <div class="card mt12" style="margin-top:12px"><div class="row sp"><div><div class="lbl">${t('weekDone')}</div><div class="b num" style="font-size:22px">${doneN}${planned ? '<span class="muted"> / ' + planned + ' ' + t('planned') + '</span>' : ''}</div></div>${FOS.chart.ring(planned ? doneN / planned : (doneN ? 1 : 0), 72, planned ? Math.round(Math.min(1, doneN / planned) * 100) + '%' : doneN)}</div>${planned ? `<div class="bar mt12" style="margin-top:12px"><i style="width:${Math.min(100, doneN / planned * 100)}%"></i></div>` : ''}</div>

      <div class="sec"><h2>${t('quick')}</h2></div>
      <div class="grid3">${qa.map(([a, ic, k]) => `<button class="card mb0" data-act="${a}" style="display:flex;flex-direction:column;align-items:center;gap:8px;padding:14px 6px;min-height:84px;justify-content:center"><span class="acc">${FOS.icon(ic)}</span><span class="xs b" style="text-align:center">${t(k)}</span></button>`).join('')}</div>

      <div class="sec"><h2>${t('smartRec')}</h2></div>
      <div class="card">
        <div class="li"><span class="acc">${FOS.icon('zap')}</span><div class="grow"><div class="s">${t('recToday')}</div><div class="t">${rt ? esc(rt.name) : '–'}</div></div>${rt ? `<button class="btn sm" data-act="startTpl" data-id="${rt.id}">${t('startBtn')}</button>` : ''}</div>
        <div class="li"><span class="acc">${FOS.icon('moon')}</span><div class="grow"><div class="s">${t('recRecovery')}</div><div class="sm">${E.readinessMsg(ready.level, FOS.lang())}</div></div></div>
        <div class="li"><span class="acc">${FOS.icon('cal')}</span><div class="grow"><div class="s">${t('recNext')}</div><div class="t">${nx ? FOS.fmtDate(nx.date, { weekday: 'short', day: 'numeric', month: 'short' }) + (nx.time ? ' · ' + nx.time : '') + ' – ' + esc(entryName(nx)) : '–'}</div></div><a class="btn sm ghost" href="#/schedule">${t('schedule')}</a></div>
        <div class="li"><span class="acc">${FOS.icon('run')}</span><div class="grow"><div class="s">${t('recCardio')}</div><div class="sm">${cardioMin < 60 ? t('cardioSug1', { m: 30, lo: mz - 10, hi: mz }) : t('cardioSug2')}</div></div></div>
        <p class="hint mt8">${t('ruleBased')}</p>
      </div>

      <div class="sec"><h2>${t('activity')}</h2></div>
      <div class="card"><h3>${t('weeklyActivity')}</h3>${FOS.chart.bars(mins.map((v, i) => ({ label: dn[i], value: v, color: U.addDays(wa, i) === today ? 'var(--accent)' : 'var(--accent-t)' })), { unit: ' min', label: t('weeklyActivity'), h: 140 })}</div>
      <div class="grid2"><div class="stat"><div class="v">${cardioMin}<small>${t('min')}</small></div><div class="l">${t('cardioWeek')}</div></div><div class="stat"><div class="v">${vol >= 1000 ? U.round(vol / 1000, 1) + 'k' : vol}<small>${t('kg')}</small></div><div class="l">${t('volumeWeek')}</div></div></div>
      <div class="card mt12" style="margin-top:12px"><h3>${t('frequency')}</h3>${FOS.chart.bars(freq, { label: t('frequency'), h: 120, min: 4 })}</div>`;
    }
  };

  /* ---------- Workout hub ---------- */
  FOS.views.workout = {
    title: () => t('workout'),
    render() {
      FOS.ensureDefaultTemplates();
      const s = S(), live = s.live, miss = E.missed().slice(0, 3);
      const tpls = s.templates;
      const card = x => {
        const mu = (x.muscles && x.muscles.length ? x.muscles : E.templateMuscles(x));
        return `<div class="card"><div class="row top"><div class="grow"><div class="b" style="font-size:17px">${esc(x.name)}</div><div class="sm muted mt8" style="margin-top:4px">${x.kind === 'cardio' ? t('cardioTpl') : t('exercisesN', { n: x.exercises.length }) + ' · ' + t('estMin', { n: E.estimateMinutes(x) })}</div></div>${x.built === 'coach' ? `<span class="badge acc">${t('coachBuilt')}</span>` : ''}</div>
          ${mu.length ? `<div class="row wrap gap6 mt8" style="margin-top:8px">${mu.slice(0, 5).map(m => `<span class="chip sm">${FOS.mName(m)}</span>`).join('')}</div>` : ''}
          <div class="row mt12" style="margin-top:12px"><button class="btn primary grow sm" data-act="startTpl" data-id="${x.id}">${FOS.icon('play')} ${t('startBtn')}</button><a class="ic-btn" href="#/builder/${x.id}" aria-label="${t('edit')}">${FOS.icon('edit')}</a><button class="ic-btn" data-act="dupTpl" data-id="${x.id}" aria-label="${t('duplicate')}">${FOS.icon('copy')}</button><button class="ic-btn" data-act="delTpl" data-id="${x.id}" aria-label="${t('delete')}">${FOS.icon('trash')}</button></div></div>`;
      };
      const en = FOS.todayEntry();
      return `
      ${live ? `<div class="card hero"><div class="tag acc">${t('liveActive')}</div><h2 class="mt8">${esc(live.name)}</h2><a class="btn primary block mt12" href="#/live">${FOS.icon('play')} ${t('resumeWorkout')}</a></div>` : ''}
      ${en && en.type !== 'rest' && !live ? `<div class="card flat"><div class="lbl">${t('todaysPlan')}</div><div class="row sp mt8"><div class="b">${esc(entryName(en))}${en.time ? ' · ' + en.time : ''}</div>${en.type === 'cardio' ? `<a class="btn sm primary" href="#/cardio/start">${t('startBtn')}</a>` : `<button class="btn sm primary" data-act="startTpl" data-id="${en.templateId}">${t('startBtn')}</button>`}</div></div>` : ''}
      ${miss.length ? `<div class="banner warn"><span>${FOS.icon('clock')}</span><div class="grow"><b>${t('missedWk')}</b><div class="sm">${miss.map(m => FOS.fmtDate(m.date, { weekday: 'short', day: 'numeric' }) + ' – ' + esc(entryName(m.entry))).join(' · ')}</div></div><a class="btn sm" href="#/schedule">${t('schedule')}</a></div>` : ''}
      <div class="row mt8"><a class="btn primary grow" href="#/builder">${FOS.icon('plus')} ${t('newWorkout')}</a><button class="btn grow" data-act="startQuickEmpty">${t('quickWorkout')}</button></div>
      <div class="sec"><h2>${t('tplHeader')}</h2><a href="#/coach">${t('coach')} →</a></div>
      ${tpls.map(card).join('') || FOS.empty('🏋️', t('noData'))}`;
    }
  };

  /* ---------- actions ---------- */
  const A = FOS.acts;
  A.startTpl = el => FOS.live.start(el.dataset.id);
  A.startQuick = () => { if (S().live) return FOS.go('live'); const en = FOS.todayEntry(); const tpl = en && en.templateId ? FOS.tplById(en.templateId) : null; if (tpl && en.type === 'workout') return FOS.live.start(tpl.id); FOS.go('workout'); };
  A.startQuickEmpty = () => FOS.live.startEmpty();
  A.build = () => FOS.go('builder');
  A.lib = () => FOS.go('library');
  A.cardioGo = () => FOS.go('cardio/start');
  A.dupTpl = el => { const x = FOS.tplById(el.dataset.id); if (!x) return; const c = U.clone(x); c.id = U.uid(); c.name = x.name + ' (2)'; c.built = 'user'; c.exercises.forEach(e => (e.id = U.uid())); S().templates.push(c); FOS.Store.save(); FOS.toast(t('tplDup')); FOS.rerender(); };
  A.delTpl = async el => {
    const x = FOS.tplById(el.dataset.id); if (!x) return;
    if (!(await FOS.confirm({ title: t('delete') + ': ' + x.name, msg: t('areYouSure'), ok: t('delete'), danger: true }))) return;
    const keep = U.clone(x), idx = S().templates.indexOf(x), sch = S().schedule.filter(e => e.templateId === x.id);
    S().templates.splice(idx, 1); S().schedule = S().schedule.filter(e => e.templateId !== x.id); FOS.Store.save(); FOS.rerender();
    FOS.toast(t('tplDeleted'), { action: t('undo'), fn: () => { S().templates.splice(idx, 0, keep); S().schedule.push(...sch); FOS.Store.save(); FOS.rerender(); } });
  };
  A.quickWeight = () => {
    FOS.sheet.open(`<form data-submit="saveWeight"><div class="field"><label>${t('weightKg')}</label><div class="stepper"><button type="button" data-act="stepIn" data-d="-0.1">−</button><input type="number" name="weight" step="0.1" inputmode="decimal" value="${U.round(E.currentWeight(), 1)}" required><button type="button" data-act="stepIn" data-d="0.1">+</button></div></div><button class="btn primary block lg">${t('save')}</button></form>`, { title: t('weighIn') });
  };
  A.stepIn = el => { const inp = el.parentElement.querySelector('input'); const d = parseFloat(el.dataset.d), cur = U.num(inp.value, 0); const dec = String(el.dataset.d).includes('.') ? 1 : 0; inp.value = Math.max(0, U.round(cur + d, dec)); inp.dispatchEvent(new Event('input', { bubbles: true })); inp.dispatchEvent(new Event('change', { bubbles: true })); };
  A.saveWeight = f => {
    const v = FOS.form(f).weight; if (!v || v < 20) return;
    const today = U.today(), b = S().body.find(x => x.date === today);
    if (b) b.weight = v; else S().body.push({ id: U.uid(), date: today, weight: v });
    S().profile.weight = v; FOS.Store.save(); FOS.sheet.close(); FOS.toast(t('saved')); FOS.rerender();
  };
  A.backupNow = async () => { await FOS.backup.exportJSON(); FOS.rerender(); };

  /* ---------- standalone rest timer ---------- */
  let rt = null;
  A.restTimer = () => {
    const show = () => {
      const left = rt ? Math.max(0, Math.ceil((rt.end - Date.now()) / 1000)) : 0;
      FOS.sheet.set(rt ? `<div style="text-align:center;padding:12px 0"><div class="timer" style="font-size:80px;color:var(--accent-t)" id="rtBig">${U.fmtDur(left)}</div><div class="row mt16" style="justify-content:center"><button class="btn" data-act="rtAdd" data-s="-15">−15s</button><button class="btn" data-act="rtAdd" data-s="15">+15s</button></div><button class="btn danger block mt16" data-act="rtStop">${t('stop')}</button></div>` :
        `<div class="grid3">${[30, 45, 60, 90, 120, 180].map(s => `<button class="btn lg" data-act="rtStart" data-s="${s}">${s >= 60 ? s / 60 + ' min' : s + ' s'}</button>`).join('')}</div><form class="row mt16" data-submit="rtCustom"><input type="number" name="s" inputmode="numeric" placeholder="${t('customSec')}" min="5" max="3600"><button class="btn primary">${t('startTimer')}</button></form>`);
    };
    FOS.sheet.open('', { title: t('restTimerT'), onClose: () => { rt && (rt.ui = false); } });
    A._rtShow = show; show();
    if (rt) rt.ui = true;
  };
  const rtTick = () => {
    if (!rt) return;
    const left = Math.ceil((rt.end - Date.now()) / 1000);
    const big = FOS.$('#rtBig'); if (big) big.textContent = U.fmtDur(Math.max(0, left));
    if (left <= 0) { FOS.beep(3); FOS.vibrate([200, 100, 200]); FOS.toast(t('timeUp')); clearInterval(rt.iv); rt = null; if (FOS.sheet.isOpen() && A._rtShow && FOS.$('#rtBig')) A._rtShow(); }
  };
  A.rtStart = el => { rt = { end: Date.now() + (+el.dataset.s) * 1000 }; rt.iv = setInterval(rtTick, 250); A._rtShow(); };
  A.rtCustom = f => { const s = FOS.form(f).s; if (s >= 5) A.rtStart({ dataset: { s } }); };
  A.rtAdd = el => { if (rt) { rt.end += (+el.dataset.s) * 1000; rtTick(); } };
  A.rtStop = () => { if (rt) clearInterval(rt.iv); rt = null; A._rtShow(); };
})(window);
