/* FITNESS OS V2 — Exercise picker, Workout builder, Hybrid coach, Schedule + reminders */
(function (G) {
  'use strict';
  const FOS = G.FOS, U = FOS.U, E = FOS.Engine, D = FOS.Data, t = (k, v) => FOS.t(k, v), esc = U.esc, S = () => FOS.Store.state, A = FOS.acts;
  FOS.addStrings({
    pickEx: ['Choose exercise', 'Pilih latihan'], allM: ['All', 'Semua'], inWorkout: ['In workout', 'Dalam latihan'],
    workoutName: ['Workout name', 'Nama latihan'], muscleGroups: ['Muscle groups', 'Kumpulan otot'], addExercise: ['Add exercise', 'Tambah latihan'], saveWorkout: ['Save workout', 'Simpan latihan'], saveStart: ['Save & start', 'Simpan & mula'],
    estDur: ['Estimated duration', 'Anggaran tempoh'], noExYet: ['No exercises yet. Add some from the library, or pick a muscle group first.', 'Belum ada latihan. Tambah dari pustaka, atau pilih kumpulan otot dahulu.'],
    discard: ['Discard draft', 'Buang draf'], warmup: ['Warm-up', 'Pemanas'], working: ['Working', 'Kerja'], drop: ['Drop', 'Drop'], addWarm: ['+ Warm-up', '+ Pemanas'], addWork: ['+ Set', '+ Set'], addDrop: ['+ Drop set', '+ Set drop'],
    tempo: ['Tempo', 'Tempo'], rpe: ['RPE', 'RPE'], noteHint: ['Training notes…', 'Nota latihan…'], linkNext: ['Superset with next', 'Superset dengan seterusnya'], superset: ['Superset', 'Superset'], circuit: ['Circuit', 'Litar'],
    wt: ['kg', 'kg'], rp: ['reps', 'ulang.'], rs: ['rest s', 'rehat s'], moveUp: ['Move up', 'Naik'], moveDown: ['Move down', 'Turun'], needName: ['Give the workout a name', 'Beri nama kepada latihan'], needEx: ['Add at least one exercise', 'Tambah sekurang-kurangnya satu latihan'],
    savedTpl: ['Workout saved', 'Latihan disimpan'], draftDiscarded: ['Draft discarded', 'Draf dibuang'], dragHint: ['Drag the ⋮⋮ handle to reorder.', 'Seret pemegang ⋮⋮ untuk susun semula.'], coachEditedNote: ['Editing a coach workout converts it to your own workout.', 'Menyunting latihan jurulatih menukarkannya kepada latihan anda sendiri.'],
    /* coach */
    coachTitle: ['Hybrid coach', 'Jurulatih hibrid'], modeA: ['Recommendation', 'Cadangan'], modeB: ['Manual', 'Manual'], modeAd: ['The coach builds your week. You review and apply it.', 'Jurulatih membina minggu anda. Anda semak dan terapkan.'], modeBd: ['Start from the recommendation and change anything.', 'Mulakan dari cadangan dan ubah apa sahaja.'],
    daysWk: ['Training days per week', 'Hari latihan seminggu'], intensity: ['Intensity', 'Intensiti'], light: ['Light', 'Ringan'], normal: ['Normal', 'Biasa'], hard: ['Hard', 'Berat'], regen: ['Regenerate', 'Jana semula'],
    weekOverview: ['Your week', 'Minggu anda'], why: ['Why this exercise', 'Mengapa latihan ini'], replace: ['Replace', 'Ganti'], applyPlan: ['Apply plan to my schedule', 'Terapkan pelan ke jadual saya'], planApplied: ['Plan applied – templates and schedule updated', 'Pelan diterapkan – templat dan jadual dikemas kini'],
    applyWarn: ['This replaces earlier coach workouts and coach schedule entries. Your own workouts stay untouched.', 'Ini menggantikan latihan dan jadual jurulatih terdahulu. Latihan anda sendiri tidak disentuh.'],
    volumeCheck: ['Weekly sets per muscle', 'Set mingguan setiap otot'], volHint: ['About 10–20 hard sets per muscle per week is a sensible range for most people. Secondary work counts half.', 'Sekitar 10–20 set berat setiap otot seminggu ialah julat munasabah untuk kebanyakan orang. Kerja sekunder dikira separuh.'],
    principles: ['How the coach decides', 'Bagaimana jurulatih memutuskan'],
    pr1: ['Progressive overload: you add reps first, then weight – always after your confirmation.', 'Beban progresif: tambah ulangan dahulu, kemudian berat – sentiasa selepas pengesahan anda.'],
    pr2: ['Volume management: sets per muscle stay in a productive, recoverable range.', 'Pengurusan isi padu: set setiap otot dalam julat produktif dan boleh dipulihkan.'],
    pr3: ['Recovery: each muscle gets about 48 hours between hard sessions; rest days are scheduled.', 'Pemulihan: setiap otot mendapat sekitar 48 jam antara sesi berat; hari rehat dijadualkan.'],
    pr4: ['Variation: A/B sessions use different exercises for the same muscles.', 'Variasi: sesi A/B menggunakan latihan berbeza untuk otot yang sama.'],
    pr5: ['Frequency: each muscle is trained about twice per week.', 'Kekerapan: setiap otot dilatih kira-kira dua kali seminggu.'],
    pr6: ['Gradual progression: small steps, deload when tired.', 'Kemajuan beransur: langkah kecil, kurangkan beban apabila penat.'],
    ruleEngine: ['This coach is a rule-based engine using your profile and equipment. It does not use AI or machine learning.', 'Jurulatih ini enjin berasaskan peraturan menggunakan profil dan peralatan anda. Ia tidak menggunakan AI atau pembelajaran mesin.'],
    expLabel: ['Experience', 'Pengalaman'], cardioPlan: ['Cardio', 'Kardio'], restPlan: ['Rest', 'Rehat'], dayOfWeek: ['Day', 'Hari'], replaceWith: ['Replace with', 'Ganti dengan'], noAlt: ['No alternative available with your equipment.', 'Tiada alternatif dengan peralatan anda.'],
    regenWarn: ['Regenerating discards your manual changes.', 'Menjana semula membuang perubahan manual anda.'], editProfile: ['Edit profile & equipment', 'Edit profil & peralatan'], nSets: ['sets', 'set'],
    /* schedule */
    weekPrev: ['Previous week', 'Minggu lepas'], weekNext: ['Next week', 'Minggu depan'], thisWeek: ['This week', 'Minggu ini'], addEntry: ['Add to schedule', 'Tambah ke jadual'], editEntry: ['Edit entry', 'Edit entri'],
    eType: ['Type', 'Jenis'], eWorkout: ['Workout', 'Latihan'], eCardio: ['Cardio', 'Kardio'], eRest: ['Rest day', 'Hari rehat'], eTemplate: ['Workout', 'Latihan'], eTime: ['Time', 'Masa'], eDur: ['Duration (min)', 'Tempoh (min)'], eRepeat: ['Repeat every week', 'Ulang setiap minggu'],
    dragSched: ['Drag the ⋮⋮ handle onto another day to move a workout. Weekly entries move for every week.', 'Seret pemegang ⋮⋮ ke hari lain untuk alih latihan. Entri mingguan beralih untuk setiap minggu.'],
    moved: ['Moved', 'Dialih'], missed: ['Missed', 'Terlepas'], resToday: ['Today', 'Hari ini'], resTomorrow: ['Tomorrow', 'Esok'], rescheduled: ['Rescheduled', 'Dijadualkan semula'], dismiss: ['Dismiss', 'Abaikan'],
    reminders: ['Reminders', 'Peringatan'], remOn: ['Workout reminders', 'Peringatan latihan'], remInApp: ['In-app reminder', 'Peringatan dalam app'], remAudio: ['Sound', 'Bunyi'], remVib: ['Vibration', 'Getaran'], remLead: ['Remind me before', 'Ingatkan sebelum'],
    remSnooze: ['Snooze', 'Tunda'], minBefore: ['{n} min before', '{n} min sebelum'], atTime: ['At start time', 'Pada masa mula'], testRem: ['Send test reminder', 'Hantar peringatan ujian'], notifDenied: ['Notifications are blocked. Enable them in iOS Settings → Notifications → this web app.', 'Pemberitahuan disekat. Aktifkan dalam Tetapan iOS → Pemberitahuan → app web ini.'],
    notifUnsupported: ['Notifications are not available in this browser. In-app reminders still work while the app is open.', 'Pemberitahuan tidak tersedia pada pelayar ini. Peringatan dalam app masih berfungsi semasa app dibuka.'],
    iosNote: ['iPhone note: web notifications work only after you add the app to your Home Screen (iOS 16.4+), and only while the app can run. For dependable alerts, export the schedule to Apple Calendar.', 'Nota iPhone: pemberitahuan web hanya berfungsi selepas anda tambah app ke Skrin Utama (iOS 16.4+), dan hanya apabila app boleh berjalan. Untuk amaran yang dipercayai, eksport jadual ke Apple Calendar.'],
    exportIcs: ['Export to Apple Calendar (.ics)', 'Eksport ke Apple Calendar (.ics)'], icsHint: ['Opens in Calendar with weekly repeats and alerts.', 'Dibuka dalam Calendar dengan ulangan mingguan dan amaran.'], remTitle: ['Workout time', 'Masa latihan'], remBody: ['{name} starts at {time}', '{name} bermula pada {time}'],
    snoozeBtn: ['Snooze {n} min', 'Tunda {n} min'], startNow: ['Start now', 'Mula sekarang'], noEntries: ['Nothing scheduled', 'Tiada jadual'], deleteEntry: ['Delete entry', 'Padam entri'], pickTpl: ['Pick a workout', 'Pilih latihan'],
    sessionDone: ['Done', 'Siap'], remTest: ['Test reminder – it works!', 'Peringatan ujian – berfungsi!']
  });

  /* ---------- exercise picker (shared) ---------- */
  const pk = { q: '', muscle: '', opts: null };
  const pickRow = e => `<div class="li"><div class="grow click" data-act="pkPick" data-id="${e.id}"><div class="t">${esc(FOS.exName(e))}</div><div class="s">${FOS.mName(e.primary)} · ${e.equip.filter(q => q !== 'plates').map(q => FOS.eqName(q)).join(', ')}${E.available(e) ? '' : ' · ⚠'}</div></div>${pk.opts.has && pk.opts.has(e.id) ? `<span class="badge acc">✓</span>` : ''}<button class="ic-btn" data-act="pkPick" data-id="${e.id}" aria-label="${t('add')}">${FOS.icon('plus')}</button></div>`;
  function pkList() {
    const q = pk.q.trim().toLowerCase(), pre = pk.opts.muscles || [];
    let list = E.allEx().filter(e => {
      if (pk.opts.exclude && pk.opts.exclude.includes(e.id)) return false;
      if (pk.opts.filter && !pk.opts.filter(e)) return false;
      if (q && !(e.en.toLowerCase().includes(q) || (e.ms || '').toLowerCase().includes(q))) return false;
      if (pk.muscle === '*') return pre.includes(e.primary) || e.secondary.some(m => pre.includes(m));
      if (pk.muscle && e.primary !== pk.muscle && !e.secondary.includes(pk.muscle)) return false;
      return true;
    });
    list.sort((a, b) => (E.available(b) - E.available(a)) || (pre.includes(b.primary) - pre.includes(a.primary)));
    return list.slice(0, 80).map(pickRow).join('') || FOS.empty('🔍', t('noMatch'));
  }
  FOS.picker = function (opts) {
    pk.q = ''; pk.opts = opts; pk.muscle = (opts.muscles && opts.muscles.length) ? '*' : '';
    const chipsM = () => `<div class="chips"><button class="chip ${pk.muscle === '' ? 'on' : ''}" data-act="pkM" data-m="">${t('allM')}</button>${(opts.muscles && opts.muscles.length) ? `<button class="chip ${pk.muscle === '*' ? 'on' : ''}" data-act="pkM" data-m="*">★ ${t('muscleGroups')}</button>` : ''}${Object.keys(D.MUSCLES).filter(m => D.GROUPS.other.indexOf(m) < 0 || m === 'cardio' || m === 'full_body').map(m => `<button class="chip ${pk.muscle === m ? 'on' : ''}" data-act="pkM" data-m="${m}">${FOS.mName(m)}</button>`).join('')}</div>`;
    pk.chips = chipsM;
    FOS.sheet.open(`<div class="field"><input type="search" id="pkQ" data-inp="pkQ" placeholder="${t('searchEx')}" autocomplete="off"></div><div id="pkChips">${chipsM()}</div><div id="pkList">${pkList()}</div>`, { title: opts.title || t('pickEx'), full: true });
  };
  A.pkQ = el => { pk.q = el.value; FOS.$('#pkList').innerHTML = pkList(); };
  A.pkM = el => { pk.muscle = el.dataset.m; FOS.$('#pkChips').innerHTML = pk.chips(); FOS.$('#pkList').innerHTML = pkList(); };
  A.pkPick = el => { const id = el.dataset.id; pk.opts.onPick(id); if (pk.opts.keep) { pk.opts.has && pk.opts.has.add && pk.opts.has.add(id); FOS.$('#pkList').innerHTML = pkList(); FOS.toast(t('added')); } else FOS.sheet.close(); };

  /* ---------- builder ---------- */
  const newDraft = () => ({ id: null, editingId: null, name: t('newWorkout'), kind: 'strength', muscles: [], exercises: [] });
  const draft = () => S().builderDraft;
  FOS.addToDraft = exId => {
    if (!S().builderDraft) S().builderDraft = newDraft();
    S().builderDraft.exercises.push(E.makeEx(exId));
    FOS.Store.save();
    FOS.toast(t('addedDraft'), { action: t('openBuilder'), fn: () => FOS.go('builder') });
  };
  const chainLabel = (ex, i) => {
    const prevL = i > 0 && ex[i - 1].linkNext, nextL = ex[i].linkNext;
    if (!prevL && !nextL) return '';
    let a = i, b = i; while (a > 0 && ex[a - 1].linkNext) a--; while (b < ex.length - 1 && ex[b].linkNext) b++;
    return b - a + 1 >= 3 ? t('circuit') : t('superset');
  };
  const typeLbl = { work: 'W', warmup: 'WU', drop: 'D' };
  function exCard(x, i, all) {
    const e = E.ex(x.exId), nm = e ? FOS.exName(e) : String(x.exId).replace('legacy:', ''), lab = chainLabel(all, i);
    const unitLbl = x.unit === 'min' ? t('min') : x.unit === 'sec' ? t('sec') : x.unit === 'm' ? 'm' : t('rp');
    return `<div class="bx ${x.linkNext || (i > 0 && all[i - 1].linkNext) ? 'linked' : ''}" data-i="${i}">
      <div class="hd"><span class="drag-handle" aria-label="drag">${FOS.icon('drag')}</span><div class="nm">${esc(nm)}<div class="xs muted" style="font-weight:500">${e ? FOS.mName(e.primary) : ''}${lab ? ' · <span class="acc">' + lab + '</span>' : ''}</div></div>
        <button class="ic-btn" data-act="bxMove" data-i="${i}" data-d="-1" aria-label="${t('moveUp')}" ${i === 0 ? 'disabled style="opacity:.3"' : ''}>${FOS.icon('up')}</button><button class="ic-btn" data-act="bxMove" data-i="${i}" data-d="1" aria-label="${t('moveDown')}" ${i === all.length - 1 ? 'disabled style="opacity:.3"' : ''}>${FOS.icon('down')}</button><button class="ic-btn" data-act="bxDel" data-i="${i}" aria-label="${t('remove')}">${FOS.icon('trash')}</button></div>
      <div class="bd">
        <div class="setrow hdr"><span></span><span style="text-align:center">${t('wt')}</span><span style="text-align:center">${unitLbl}</span><span style="text-align:center">${t('rs')}</span><span></span></div>
        ${x.sets.map((s, j) => `<div class="setrow"><button class="tp ${s.type}" data-act="bxType" data-i="${i}" data-s="${j}" aria-label="type">${typeLbl[s.type] || 'W'}</button><input type="number" inputmode="decimal" step="0.5" min="0" value="${s.weight || ''}" placeholder="0" data-inp="bxSet" data-i="${i}" data-s="${j}" data-f="weight"><input type="number" inputmode="numeric" min="0" value="${s.reps}" data-inp="bxSet" data-i="${i}" data-s="${j}" data-f="reps"><input type="number" inputmode="numeric" min="0" step="5" value="${s.rest ?? 60}" data-inp="bxSet" data-i="${i}" data-s="${j}" data-f="rest"><button class="x" data-act="bxDelSet" data-i="${i}" data-s="${j}" aria-label="${t('remove')}">×</button></div>`).join('')}
        <div class="row wrap gap6 mt8" style="margin:8px 0 10px"><button class="chip" data-act="bxAddSet" data-i="${i}" data-type="warmup">${t('addWarm')}</button><button class="chip" data-act="bxAddSet" data-i="${i}" data-type="work">${t('addWork')}</button><button class="chip" data-act="bxAddSet" data-i="${i}" data-type="drop">${t('addDrop')}</button></div>
        <div class="grid2"><div class="field" style="margin:0"><label>${t('tempo')}</label><input type="text" placeholder="3-1-1-0" value="${esc((x.sets[0] || {}).tempo || '')}" data-inp="bxEx" data-i="${i}" data-f="tempo"></div><div class="field" style="margin:0"><label>${t('rpe')}</label><input type="number" inputmode="decimal" min="1" max="10" step="0.5" placeholder="8" value="${(x.sets[0] || {}).rpe || ''}" data-inp="bxEx" data-i="${i}" data-f="rpe"></div></div>
        <div class="field mt8" style="margin:10px 0 0"><textarea rows="2" placeholder="${t('noteHint')}" data-inp="bxEx" data-i="${i}" data-f="notes">${esc(x.notes || '')}</textarea></div>
        ${i < all.length - 1 ? `<label class="row sm" style="margin-top:10px"><span class="sw"><input type="checkbox" ${x.linkNext ? 'checked' : ''} data-chg="bxLink" data-i="${i}"><i></i></span><span class="grow">${t('linkNext')}</span></label>` : ''}
      </div></div>`;
  }
  const durTxt = d => `${t('estDur')}: ~${E.estimateMinutes(d)} ${t('min')} · ${t('exercisesN', { n: d.exercises.length })}`;
  FOS.views.builder = {
    title: args => (args[0] ? t('edit') : t('builder')), nav: 'workout',
    render(args) {
      const id = args[0];
      if (id) { if (!draft() || draft().editingId !== id) { const x = FOS.tplById(id); if (x) { const c = U.clone(x); c.editingId = id; S().builderDraft = c; } } }
      else if (!draft()) S().builderDraft = newDraft();
      else if (draft().editingId) S().builderDraft = newDraft();
      const d = draft(); if (!d) return FOS.empty('?', t('noData'));
      const musc = Object.keys(D.MUSCLES).filter(m => m !== 'mobility' && m !== 'stretching');
      return `
      <div class="card"><div class="field"><label>${t('workoutName')}</label><input type="text" id="bxName" value="${esc(d.name)}" data-inp="bxName" maxlength="60"></div>
        <div class="lbl">${t('muscleGroups')}</div><div class="chips" style="margin-top:6px">${musc.map(m => `<button class="chip ${d.muscles.includes(m) ? 'on' : ''}" data-act="bxMuscle" data-m="${m}">${FOS.mName(m)}</button>`).join('')}</div>
        ${d.editingId && (FOS.tplById(d.editingId) || {}).built === 'coach' ? `<p class="hint">${t('coachEditedNote')}</p>` : ''}</div>
      <div class="row sp sm muted" style="margin:4px 4px 10px"><span id="bxDur">${durTxt(d)}</span><span>${t('dragHint')}</span></div>
      <div id="bxList">${d.exercises.map((x, i) => exCard(x, i, d.exercises)).join('') || `<div class="card flat">${FOS.empty('🏋️', t('noExYet'))}</div>`}</div>
      <button class="btn block ghost" data-act="bxAdd">${FOS.icon('plus')} ${t('addExercise')}</button>
      <div class="row mt16" style="margin-top:16px">${d.editingId ? `<button class="btn grow" data-act="bxDupTpl">${FOS.icon('copy')} ${t('duplicate')}</button>` : ''}<button class="btn danger grow" data-act="bxDiscard">${d.editingId ? t('cancel') : t('discard')}</button></div>
      <div class="sticky-cta mt16" style="margin-top:16px"><div class="row"><button class="btn grow lg" data-act="bxSave">${t('saveWorkout')}</button><button class="btn primary grow lg" data-act="bxSave" data-start="1">${FOS.icon('play')} ${t('saveStart')}</button></div></div>`;
    },
    mount() { FOS.sortable(FOS.$('#bxList'), { item: '.bx', handle: '.drag-handle', onEnd: (from, to) => { const ex = draft().exercises; const [m] = ex.splice(from, 1); ex.splice(to, 0, m); FOS.Store.save(); FOS.rerender(); } }); }
  };
  const upd = () => { FOS.Store.save(); const el = FOS.$('#bxDur'); if (el) el.textContent = durTxt(draft()); };
  A.bxName = el => { draft().name = el.value; FOS.Store.save(); };
  A.bxMuscle = el => { const d = draft(), m = el.dataset.m, i = d.muscles.indexOf(m); if (i >= 0) d.muscles.splice(i, 1); else d.muscles.push(m); FOS.Store.save(); el.classList.toggle('on', i < 0); };
  A.bxAdd = () => { const d = draft(); const has = new Set(d.exercises.map(x => x.exId)); FOS.picker({ muscles: d.muscles, keep: true, has, onPick: id => { d.exercises.push(E.makeEx(id)); FOS.Store.save(); FOS.rerender(); } }); };
  A.bxDel = el => { const d = draft(), i = +el.dataset.i, rm = d.exercises.splice(i, 1)[0]; FOS.Store.save(); FOS.rerender(); FOS.toast(t('deleted'), { action: t('undo'), fn: () => { d.exercises.splice(i, 0, rm); FOS.Store.save(); FOS.rerender(); } }); };
  A.bxMove = el => { const ex = draft().exercises, i = +el.dataset.i, j = i + (+el.dataset.d); if (j < 0 || j >= ex.length) return; [ex[i], ex[j]] = [ex[j], ex[i]]; FOS.Store.save(); FOS.rerender(); };
  A.bxType = el => { const s = draft().exercises[+el.dataset.i].sets[+el.dataset.s]; s.type = s.type === 'work' ? 'warmup' : s.type === 'warmup' ? 'drop' : 'work'; FOS.Store.save(); el.className = 'tp ' + s.type; el.textContent = typeLbl[s.type]; };
  A.bxSet = el => { const s = draft().exercises[+el.dataset.i].sets[+el.dataset.s], f = el.dataset.f; s[f] = el.value === '' ? 0 : U.num(el.value); upd(); };
  A.bxEx = el => { const x = draft().exercises[+el.dataset.i], f = el.dataset.f; if (f === 'notes') x.notes = el.value; else x.sets.forEach(s => (s[f] = el.value)); FOS.Store.save(); };
  A.bxLink = el => { draft().exercises[+el.dataset.i].linkNext = el.checked; FOS.Store.save(); FOS.rerender(); };
  A.bxAddSet = el => {
    const x = draft().exercises[+el.dataset.i], type = el.dataset.type, last = x.sets.filter(s => s.type === 'work').pop() || x.sets[x.sets.length - 1] || { reps: x.range ? x.range[0] : 10, weight: 0, rest: 60 };
    const ns = { type, reps: last.reps, weight: last.weight, rest: last.rest ?? 60, tempo: (x.sets[0] || {}).tempo || '', rpe: (x.sets[0] || {}).rpe || '' };
    if (type === 'warmup') { ns.weight = Math.round((last.weight || 0) * 0.5 * 2) / 2; ns.reps = Math.max(8, last.reps); ns.rest = 45; const at = x.sets.findIndex(s => s.type !== 'warmup'); x.sets.splice(at < 0 ? 0 : at, 0, ns); }
    else { if (type === 'drop') { ns.weight = Math.round((last.weight || 0) * 0.8 * 2) / 2; ns.rest = 15; } x.sets.push(ns); }
    FOS.Store.save(); FOS.rerender();
  };
  A.bxDelSet = el => { const x = draft().exercises[+el.dataset.i]; if (x.sets.length <= 1) return; x.sets.splice(+el.dataset.s, 1); FOS.Store.save(); FOS.rerender(); };
  A.bxDiscard = async () => { S().builderDraft = null; FOS.Store.save(); FOS.toast(t('draftDiscarded')); FOS.go('workout'); };
  A.bxDupTpl = () => { const d = draft(); d.editingId = null; d.name = d.name + ' (2)'; d.exercises.forEach(x => (x.id = U.uid())); FOS.Store.save(); FOS.go('builder', true); FOS.toast(t('tplDup')); };
  A.bxSave = el => {
    const d = draft(); d.name = (FOS.$('#bxName').value || '').trim();
    if (!d.name) return FOS.toast(t('needName'));
    if (!d.exercises.length && d.kind !== 'cardio') return FOS.toast(t('needEx'));
    const old = d.editingId && FOS.tplById(d.editingId);
    const tpl = { id: d.editingId || U.uid(), name: d.name, kind: d.kind, muscles: d.muscles.length ? d.muscles : E.templateMuscles(d), exercises: d.exercises, built: old ? (old.built === 'coach' ? 'user' : old.built) : 'user', created: old ? old.created : Date.now() };
    if (old) S().templates[S().templates.indexOf(old)] = tpl; else S().templates.push(tpl);
    S().builderDraft = null; FOS.Store.save(); FOS.toast(t('savedTpl'));
    if (el.dataset.start) FOS.live.start(tpl.id); else FOS.go('workout');
  };

  /* ---------- coach ---------- */
  const DAYS = () => FOS.dayNames();
  function plan() {
    const c = S().coach;
    if (!c.draft) { c.draft = E.coachGenerate({ days: c.days, intensity: c.intensity }); FOS.Store.save(); }
    return c.draft;
  }
  function recomputeVol(p) {
    const vol = {}; p.sessions.forEach(se => se.exercises.forEach(x => { const e = E.ex(x.exId); if (!e) return; vol[e.primary] = (vol[e.primary] || 0) + x.sets.length; e.secondary.forEach(m => (vol[m] = (vol[m] || 0) + x.sets.length * 0.5)); })); p.vol = vol;
  }
  function weekStrip(p) {
    const dn = DAYS();
    return `<div class="grid3" style="grid-template-columns:repeat(7,1fr);gap:4px">${[0, 1, 2, 3, 4, 5, 6].map(d => {
      const se = p.sessions.find(s => s.day === d), c = p.cardio.find(x => x.day === d);
      const lab = se ? FOS.pick(se.name).split(' ')[0] : c ? t('cardioPlan') : t('restPlan');
      return `<div style="text-align:center"><div class="xs muted b">${dn[d]}</div><div class="chip sm ${se ? 'ac' : ''}" style="display:flex;justify-content:center;height:34px;padding:0 2px;font-size:10px;margin-top:4px;${c && !se ? 'background:rgba(108,198,255,.18);color:var(--blue)' : ''}">${esc(lab.slice(0, 6))}</div></div>`;
    }).join('')}</div>`;
  }
  FOS.views.coach = {
    title: () => t('coachTitle'), nav: 'workout',
    render() {
      const c = S().coach, p = plan(), manual = c.mode === 'manual', dn = DAYS();
      recomputeVol(p);
      const vols = Object.keys(p.vol).map(m => ({ label: FOS.mName(m), value: p.vol[m], color: p.vol[m] >= 10 && p.vol[m] <= 20 ? 'var(--accent)' : p.vol[m] < 10 ? 'var(--warn)' : 'var(--danger)' })).sort((a, b) => b.value - a.value).slice(0, 12);
      return `
      <div class="banner"><span>${FOS.icon('info')}</span><div class="grow sm">${t('ruleEngine')}</div></div>
      <div class="seg full"><button class="${!manual ? 'on' : ''}" data-act="coachMode" data-m="recommend">${t('modeA')}</button><button class="${manual ? 'on' : ''}" data-act="coachMode" data-m="manual">${t('modeB')}</button></div>
      <p class="hint" style="margin:8px 2px 14px">${manual ? t('modeBd') : t('modeAd')}</p>
      <div class="card"><div class="lbl">${t('daysWk')}</div><div class="seg full mt8" style="margin-top:6px">${[3, 4, 5, 6].map(n => `<button class="${c.days === n ? 'on' : ''}" data-act="coachDays" data-n="${n}">${n}</button>`).join('')}</div>
        <div class="lbl mt12" style="margin-top:14px">${t('intensity')}</div><div class="seg full" style="margin-top:6px">${['light', 'normal', 'hard'].map(k => `<button class="${c.intensity === k ? 'on' : ''}" data-act="coachInt" data-k="${k}">${t(k)}</button>`).join('')}</div>
        <div class="row sp mt12 sm" style="margin-top:14px"><span class="muted">${t('expLabel')}: <b>${t('exp_' + S().profile.experience)}</b></span><a href="#/profile">${t('editProfile')}</a></div></div>
      <div class="card"><h3>${esc(FOS.pick(p.split))}</h3><p class="sm muted" style="margin-bottom:12px">${esc(FOS.pick(p.purpose))}</p>${weekStrip(p)}</div>
      ${p.sessions.map((se, si) => `<div class="card"><div class="row sp"><h3 class="mb0">${esc(FOS.pick(se.name))}</h3>${manual ? `<select style="width:auto;min-height:36px;padding:4px 30px 4px 10px" data-chg="coachDay" data-si="${si}" aria-label="${t('dayOfWeek')}">${dn.map((n, d) => `<option value="${d}" ${se.day === d ? 'selected' : ''}>${n}</option>`).join('')}</select>` : `<span class="badge acc">${dn[se.day]}</span>`}</div>
        <div class="mt8" style="margin-top:6px">${se.exercises.map((x, xi) => { const e = E.ex(x.exId); return `<div class="li" style="align-items:flex-start"><div class="grow"><a href="#/library/${x.exId}" class="t" style="color:var(--text);text-decoration:none">${esc(FOS.exName(e))}</a><div class="s">${x.sets.length} × ${x.range[0] === x.range[1] ? x.range[0] : x.range[0] + '–' + x.range[1]} ${x.unit === 'reps' ? t('reps') : t(x.unit)} · ${t('rest')} ${x.sets[0].rest}s</div>${x.why ? `<div class="hint" style="margin-top:4px"><b>${t('why')}:</b> ${esc(x.why[FOS.lang()] || x.why.en)}</div>` : ''}</div>
          ${manual ? `<div class="col gap4" style="align-items:flex-end"><div class="row gap4"><button class="ic-btn" style="width:32px;height:32px" data-act="cxSets" data-si="${si}" data-xi="${xi}" data-d="-1">−</button><span class="num b">${x.sets.length}</span><button class="ic-btn" style="width:32px;height:32px" data-act="cxSets" data-si="${si}" data-xi="${xi}" data-d="1">+</button></div><div class="row gap4"><button class="chip sm" data-act="cxRep" data-si="${si}" data-xi="${xi}">${t('replace')}</button><button class="ic-btn" style="width:28px;height:28px" data-act="cxDel" data-si="${si}" data-xi="${xi}" aria-label="${t('remove')}">${FOS.icon('trash')}</button></div></div>` : ''}</div>`; }).join('')}</div></div>`).join('')}
      <div class="card"><h3>${t('cardioPlan')}</h3>${p.cardio.map(x => `<div class="li"><span class="badge">${dn[x.day]}</span><div class="grow t">${x.type === 'incline' ? t('incline') : t('walk')}</div><div class="s">${x.min} ${t('min')}</div></div>`).join('')}<p class="hint mt8">${t('restPlan')}: ${p.rest.map(d => dn[d]).join(', ') || '–'}</p></div>
      <div class="card"><h3>${t('volumeCheck')}</h3>${FOS.chart.hbars(vols)}<p class="hint">${t('volHint')}</p></div>
      <div class="card"><h3>${t('principles')}</h3><ul class="list sm">${['pr1', 'pr2', 'pr3', 'pr4', 'pr5', 'pr6'].map(k => `<li>${t(k)}</li>`).join('')}</ul></div>
      <div class="sticky-cta"><div class="row"><button class="btn grow" data-act="coachRegen">${FOS.icon('zap')} ${t('regen')}</button><button class="btn primary grow" data-act="coachApply">${t('applyPlan')}</button></div></div>`;
    }
  };
  FOS.addStrings({ incline: ['Incline walk', 'Jalan condong'], walk: ['Easy walk', 'Jalan santai'], exp_beginner: ['Beginner', 'Pemula'], exp_int_beginner: ['Intermediate beginner', 'Pemula pertengahan'], exp_intermediate: ['Intermediate', 'Pertengahan'], exp_advanced: ['Advanced', 'Lanjutan'] });
  A.coachMode = el => { S().coach.mode = el.dataset.m; FOS.Store.save(); FOS.rerender(); };
  const regen = () => { S().coach.draft = null; FOS.Store.save(); FOS.rerender(); };
  const guardManual = async () => (S().coach.mode !== 'manual' || !S().coach.edited || (await FOS.confirm({ title: t('regen'), msg: t('regenWarn'), ok: t('regen') })));
  A.coachDays = async el => { if (!(await guardManual())) return; S().coach.days = +el.dataset.n; S().coach.edited = false; regen(); };
  A.coachInt = async el => { if (!(await guardManual())) return; S().coach.intensity = el.dataset.k; S().coach.edited = false; regen(); };
  A.coachRegen = async () => { if (!(await guardManual())) return; S().coach.edited = false; regen(); };
  A.coachDay = el => { plan().sessions[+el.dataset.si].day = +el.value; S().coach.edited = true; FOS.Store.save(); FOS.rerender(); };
  A.cxSets = el => { const x = plan().sessions[+el.dataset.si].exercises[+el.dataset.xi], d = +el.dataset.d; if (d > 0 && x.sets.length < 8) x.sets.push(Object.assign({}, x.sets[x.sets.length - 1])); else if (d < 0 && x.sets.length > 1) x.sets.pop(); S().coach.edited = true; FOS.Store.save(); FOS.rerender(); };
  A.cxDel = el => { plan().sessions[+el.dataset.si].exercises.splice(+el.dataset.xi, 1); S().coach.edited = true; FOS.Store.save(); FOS.rerender(); };
  A.cxRep = el => {
    const x = plan().sessions[+el.dataset.si].exercises[+el.dataset.xi], cur = E.ex(x.exId);
    const used = new Set(plan().sessions.flatMap(s => s.exercises.map(q => q.exId)));
    FOS.picker({ title: t('replaceWith') + ' – ' + FOS.mName(cur.primary), muscles: [cur.primary], filter: e => e.primary === cur.primary && e.id !== cur.id && E.available(e), exclude: [], onPick: id => {
      const ne = E.ex(id), rx = E.parseRx(ne.reps); x.exId = id; x.range = [rx.lo, rx.hi]; x.unit = rx.unit; x.per = rx.per; x.sets = x.sets.map(s => Object.assign({}, s, { reps: rx.lo, rest: ne.rest })); x.why = { slot: 'custom', en: 'Chosen by you to replace the suggestion (same muscle: ' + FOS.Data.MUSCLES[ne.primary].en + ').', ms: 'Dipilih oleh anda untuk menggantikan cadangan (otot sama: ' + FOS.Data.MUSCLES[ne.primary].ms + ').' };
      S().coach.edited = true; FOS.Store.save(); FOS.rerender(); } });
  };
  A.coachApply = async () => {
    if (!(await FOS.confirm({ title: t('applyPlan'), msg: t('applyWarn'), ok: t('applyPlan') }))) return;
    E.coachApply(plan(), FOS.lang()); FOS.Store.save(); FOS.toast(t('planApplied')); FOS.go('schedule');
  };

  /* ---------- schedule ---------- */
  const sch = FOS.ui.sched = { off: 0 };
  const entName = en => FOS.entryName(en);
  function dayCard(date) {
    const dn = DAYS(), list = E.entriesOn(date), today = date === U.today();
    return `<div class="day ${today ? 'today' : ''}" data-date="${date}"><div class="dh"><div class="dn">${dn[U.dow(date)]} <span class="muted sm" style="font-weight:500">${FOS.fmtDate(date)}</span></div><button class="ic-btn" style="width:32px;height:32px" data-act="schAdd" data-date="${date}" aria-label="${t('addEntry')}">${FOS.icon('plus')}</button></div>
      ${list.map(en => { const done = E.isDone(date, en); return `<div class="ent ${en.type} ${done ? 'done' : ''}" data-eid="${en.id}" data-one="${en.oneOff ? 1 : 0}"><span class="drag-handle" style="padding:4px">${FOS.icon('drag')}</span><div class="grow click" data-act="schEdit" data-eid="${en.id}" data-one="${en.oneOff ? 1 : 0}" data-date="${date}"><div class="t">${en.type === 'rest' ? t('eRest') : esc(entName(en))}${done ? ' ✓' : ''}</div><div class="s">${en.time || ''}${en.duration ? ' · ' + en.duration + ' ' + t('min') : ''}${en.repeat === false || en.oneOff ? '' : ' · ↻'}</div></div></div>`; }).join('') || `<div class="hint">${t('noEntries')}</div>`}</div>`;
  }
  FOS.views.schedule = {
    title: () => t('schedule'), nav: 'workout',
    render() {
      const base = U.addDays(E.weekRange()[0], sch.off * 7), n = S().settings.notif, miss = E.missed();
      return `
      ${miss.length ? `<div class="card"><h3>${FOS.icon('clock', 'acc')} ${t('missedWk')}</h3>${miss.map((m, i) => `<div class="li"><div class="grow"><div class="t">${esc(entName(m.entry))}</div><div class="s">${FOS.fmtDate(m.date, { weekday: 'long', day: 'numeric', month: 'short' })}</div></div><button class="chip" data-act="schResched" data-i="${i}" data-w="0">${t('resToday')}</button><button class="chip" data-act="schResched" data-i="${i}" data-w="1">${t('resTomorrow')}</button><button class="ic-btn" style="width:32px;height:32px" data-act="schResched" data-i="${i}" data-w="x" aria-label="${t('dismiss')}">${FOS.icon('x')}</button></div>`).join('')}</div>` : ''}
      <div class="row sp" style="margin-bottom:10px"><button class="ic-btn" data-act="schWeek" data-d="-1" aria-label="${t('weekPrev')}">${FOS.icon('left')}</button><button class="chip ${sch.off === 0 ? 'on' : ''}" data-act="schWeek" data-d="0">${sch.off === 0 ? t('thisWeek') : FOS.fmtDate(base) + ' – ' + FOS.fmtDate(U.addDays(base, 6))}</button><button class="ic-btn" data-act="schWeek" data-d="1" aria-label="${t('weekNext')}">${FOS.icon('chev')}</button></div>
      <p class="hint" style="margin:0 2px 10px">${t('dragSched')}</p>
      <div id="calDays">${[0, 1, 2, 3, 4, 5, 6].map(i => dayCard(U.addDays(base, i))).join('')}</div>
      <div class="sec"><h2>${t('reminders')}</h2></div>
      <div class="card">
        ${[['remOn', 'enabled'], ['remInApp', 'inApp'], ['remAudio', 'audio'], ['remVib', 'vibrate']].map(([k, f]) => `<label class="li" style="cursor:pointer"><div class="grow t">${t(k)}</div><span class="sw"><input type="checkbox" ${n[f] ? 'checked' : ''} data-chg="remSet" data-f="${f}"><i></i></span></label>`).join('')}
        <div class="grid2 mt12" style="margin-top:12px"><div class="field mb0" style="margin:0"><label>${t('remLead')}</label><select data-chg="remSet" data-f="lead">${[0, 10, 30, 60].map(m => `<option value="${m}" ${n.lead === m ? 'selected' : ''}>${m ? t('minBefore', { n: m }) : t('atTime')}</option>`).join('')}</select></div><div class="field" style="margin:0"><label>${t('remSnooze')}</label><select data-chg="remSet" data-f="snooze">${[5, 10, 15, 30].map(m => `<option value="${m}" ${n.snooze === m ? 'selected' : ''}>${m} ${t('min')}</option>`).join('')}</select></div></div>
        <button class="btn block mt12" style="margin-top:14px" data-act="remTest">${FOS.icon('bell')} ${t('testRem')}</button>
        <p class="hint mt8">${t('iosNote')}</p></div>
      <div class="card"><h3>${t('exportIcs')}</h3><p class="hint" style="margin-bottom:10px">${t('icsHint')}</p><button class="btn primary block" data-act="exportIcs">${FOS.icon('cal')} ${t('exportIcs')}</button></div>`;
    },
    mount() {
      FOS.dragDrop(FOS.$('#calDays'), { handle: '.ent .drag-handle', item: '.ent', target: '.day', onDrop: (item, day) => {
        const date = day.dataset.date, id = item.dataset.eid, one = item.dataset.one === '1';
        if (one) { const o = S().oneOffs.find(x => x.id === id); if (o) o.date = date; }
        else { const en = S().schedule.find(x => x.id === id); if (en) { en.day = U.dow(date); en.coach = false; } }
        FOS.Store.save(); FOS.toast(t('moved')); FOS.rerender();
      } });
    }
  };
  A.schWeek = el => { const d = +el.dataset.d; sch.off = d === 0 ? 0 : sch.off + d; FOS.rerender(); };
  A.schAdd = el => entrySheet(null, el.dataset.date);
  A.schEdit = el => entrySheet(el.dataset.eid, el.dataset.date, el.dataset.one === '1');
  function entrySheet(id, date, one) {
    const en = id ? (one ? S().oneOffs.find(x => x.id === id) : S().schedule.find(x => x.id === id)) : null;
    const e = en || { type: 'workout', templateId: (S().templates.find(x => x.kind !== 'cardio') || {}).id, time: '18:00', duration: 45, repeat: true };
    const body = type => `<form data-submit="schSave" data-id="${id || ''}" data-date="${date}" data-one="${one ? 1 : 0}">
      <div class="seg full mb0" style="margin-bottom:14px">${['workout', 'cardio', 'rest'].map(k => `<button type="button" class="${type === k ? 'on' : ''}" data-act="schType" data-k="${k}">${t({ workout: 'eWorkout', cardio: 'eCardio', rest: 'eRest' }[k])}</button>`).join('')}</div><input type="hidden" name="type" value="${type}">
      ${type === 'workout' ? `<div class="field"><label>${t('eTemplate')}</label><select name="templateId">${S().templates.filter(x => x.kind !== 'cardio').map(x => `<option value="${x.id}" ${e.templateId === x.id ? 'selected' : ''}>${esc(x.name)}</option>`).join('')}</select></div>` : ''}
      ${type !== 'rest' ? `<div class="grid2"><div class="field"><label>${t('eTime')}</label><input type="time" name="time" value="${e.time || '18:00'}"></div><div class="field"><label>${t('eDur')}</label><input type="number" name="duration" inputmode="numeric" min="5" max="300" value="${e.duration || 45}"></div></div>` : ''}
      ${!one ? `<label class="row" style="margin-bottom:14px"><span class="sw"><input type="checkbox" name="repeat" ${e.repeat !== false ? 'checked' : ''}><i></i></span><span class="grow">${t('eRepeat')}</span></label>` : ''}
      <div class="row"><button class="btn primary grow lg">${t('save')}</button>${id ? `<button type="button" class="btn danger" data-act="schDel" data-id="${id}" data-one="${one ? 1 : 0}" data-date="${date}">${FOS.icon('trash')}</button>` : ''}</div></form>`;
    entrySheet._body = body; entrySheet._type = e.type;
    FOS.sheet.open(body(e.type), { title: id ? t('editEntry') : t('addEntry') + ' · ' + FOS.fmtDate(date) });
  }
  A.schType = el => { const f = el.closest('form'), vals = FOS.form(f); entrySheet._type = el.dataset.k; FOS.sheet.set(entrySheet._body(el.dataset.k)); const nf = FOS.$('#sheetwrap form'); ['time', 'duration', 'templateId'].forEach(k => { if (vals[k] != null && nf.elements[k]) nf.elements[k].value = vals[k]; }); };
  A.schSave = f => {
    const v = FOS.form(f), id = f.dataset.id, date = f.dataset.date, one = f.dataset.one === '1';
    const rec = { type: v.type, templateId: v.type === 'workout' ? v.templateId : undefined, time: v.type === 'rest' ? '' : v.time || '18:00', duration: v.type === 'rest' ? 0 : v.duration || 45 };
    if (v.type === 'cardio') rec.cardioType = 'incline';
    if (id) { const en = one ? S().oneOffs.find(x => x.id === id) : S().schedule.find(x => x.id === id); Object.assign(en, rec); if (!one) { en.repeat = !!v.repeat; en.coach = false; } }
    else if (v.repeat === false || !('repeat' in v)) S().oneOffs.push(Object.assign({ id: U.uid(), date }, rec));
    else S().schedule.push(Object.assign({ id: U.uid(), day: U.dow(date), repeat: true }, rec));
    FOS.Store.save(); FOS.sheet.close(); FOS.toast(t('saved')); FOS.rerender();
  };
  A.schDel = async el => {
    const id = el.dataset.id, one = el.dataset.one === '1', date = el.dataset.date;
    if (one) S().oneOffs = S().oneOffs.filter(x => x.id !== id);
    else { const en = S().schedule.find(x => x.id === id); if (en && en.repeat !== false) { const all = await FOS.confirm({ title: t('deleteEntry'), msg: t('eRepeat') + '?', ok: t('yes'), cancel: t('no') }); if (all) S().schedule = S().schedule.filter(x => x.id !== id); else { en.skip = (en.skip || []).concat(date); } } else S().schedule = S().schedule.filter(x => x.id !== id); }
    FOS.Store.save(); FOS.sheet.close(); FOS.toast(t('deleted')); FOS.rerender();
  };
  A.schResched = el => {
    const m = E.missed()[+el.dataset.i]; if (!m) return; const w = el.dataset.w;
    S().reminderLog['m' + m.entry.id + m.date] = true;
    if (w !== 'x') { const d = U.addDays(U.today(), +w); S().oneOffs.push({ id: U.uid(), date: d, type: m.entry.type, templateId: m.entry.templateId, time: m.entry.time, duration: m.entry.duration }); FOS.toast(t('rescheduled')); }
    FOS.Store.save(); FOS.rerender();
  };
  A.exportIcs = () => { FOS.download('fitness-os-schedule.ics', E.toICS(FOS.lang()), 'text/calendar'); };
  A.remSet = async el => {
    const n = S().settings.notif, f = el.dataset.f;
    if (el.type === 'checkbox') n[f] = el.checked; else n[f] = +el.value;
    if (f === 'enabled' && el.checked) {
      if (!('Notification' in G)) { FOS.toast(t('notifUnsupported'), { ms: 4500 }); }
      else if (Notification.permission === 'default') { const r = await Notification.requestPermission(); if (r !== 'granted') { n.enabled = false; FOS.toast(t('notifDenied'), { ms: 5000 }); FOS.rerender(); } }
      else if (Notification.permission === 'denied') { n.enabled = false; FOS.toast(t('notifDenied'), { ms: 5000 }); FOS.rerender(); }
    }
    FOS.Store.save();
  };
  A.remTest = async () => { const n = S().settings.notif; fireReminder({ title: t('remTitle'), body: t('remTest'), key: 'test', test: true }, n); };

  /* ---------- reminder engine ---------- */
  function fireReminder(r, n) {
    n = n || S().settings.notif;
    if (n.audio) FOS.beep(2, true); if (n.vibrate) FOS.vibrate([200, 100, 200], true);
    if (n.enabled) FOS.notify(r.title, r.body, r.key);
    if (n.inApp !== false && !FOS.$('#dlgwrap').classList.contains('open')) {
      const w = FOS.$('#dlgwrap'); w.classList.add('open');
      w.innerHTML = `<div class="dlg" role="alertdialog"><div class="tag acc">${FOS.icon('bell')} ${t('reminders')}</div><h3 class="mt8" style="margin-top:8px">${esc(r.title)}</h3><p class="muted sm">${esc(r.body)}</p><div class="col mt16" style="margin-top:16px">${r.tpl ? `<button class="btn primary" data-rr="start">${t('startNow')}</button>` : ''}<button class="btn" data-rr="snooze">${t('snoozeBtn', { n: n.snooze || 10 })}</button><button class="btn ghost" data-rr="dismiss">${t('dismiss')}</button></div></div>`;
      const close = () => { w.classList.remove('open'); w.innerHTML = ''; };
      w.querySelectorAll('[data-rr]').forEach(b => (b.onclick = () => {
        const k = b.dataset.rr, log = S().reminderLog;
        if (!r.test) { if (k === 'snooze') log[r.key] = { snoozeUntil: Date.now() + (n.snooze || 10) * 60000 }; else log[r.key] = { dismissed: true }; FOS.Store.save(); }
        close(); if (k === 'start' && r.tpl) FOS.live.start(r.tpl);
      }));
    }
  }
  FOS.reminders = {
    check() {
      const s = S(), n = s.settings.notif; if (!n.enabled && !n.inApp) return;
      const now = new Date(), today = U.today(), nowMin = now.getHours() * 60 + now.getMinutes();
      E.entriesOn(today).forEach(en => {
        if (en.type === 'rest' || !en.time || E.isDone(today, en) || s.live) return;
        const [h, m] = en.time.split(':').map(Number), at = h * 60 + m, due = at - (n.lead || 0);
        if (nowMin < due || nowMin > at + 60) return;
        const key = 'r' + en.id + today, log = s.reminderLog[key];
        if (log && (log.dismissed || (log.snoozeUntil && Date.now() < log.snoozeUntil))) return;
        if (log && log.fired && !log.snoozeUntil) return;
        s.reminderLog[key] = Object.assign({}, log, { fired: true, snoozeUntil: 0 }); FOS.Store.save();
        fireReminder({ key, title: t('remTitle'), body: t('remBody', { name: entName(en), time: en.time }), tpl: en.type === 'workout' ? en.templateId : null }, n);
      });
      // prune old log
      Object.keys(s.reminderLog).forEach(k => { if (/^[rm].*\d{4}-\d{2}-\d{2}$/.test(k) && k.slice(-10) < U.addDays(today, -14)) delete s.reminderLog[k]; });
    },
    start() { clearInterval(this.iv); this.iv = setInterval(() => this.check(), 20000); setTimeout(() => this.check(), 1500); document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') this.check(); }); }
  };
})(window);
