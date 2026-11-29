/* FITNESS OS V2 — Progress, strength, body composition, nutrition, recovery */
(function (G) {
  'use strict';
  const FOS = G.FOS, U = FOS.U, E = FOS.Engine, D = FOS.Data, t = (k, v) => FOS.t(k, v), esc = U.esc, S = () => FOS.Store.state, A = FOS.acts;
  FOS.addStrings({
    r7: ['7 days', '7 hari'], r30: ['30 days', '30 hari'], r90: ['90 days', '90 hari'], r180: ['6 months', '6 bulan'], rall: ['All', 'Semua'],
    anTab: ['Overview', 'Gambaran'], stTab: ['Strength', 'Kekuatan'], bdTab: ['Body', 'Badan'], cdTab: ['Cardio', 'Kardio'],
    workoutsN: ['Workouts', 'Latihan'], volumeT: ['Training volume', 'Isi padu latihan'], volPerWeek: ['Volume per week (kg)', 'Isi padu seminggu (kg)'], freqWeek: ['Workouts per week', 'Latihan seminggu'],
    muscleSets: ['Sets per muscle', 'Set setiap otot'], weightTrend: ['Body weight', 'Berat badan'], bfTrend: ['Body fat %', '% lemak badan'], topLifts: ['Top lifts (est. 1RM)', 'Angkat terbaik (angg. 1RM)'],
    cardioMin: ['Cardio minutes', 'Minit kardio'], avgDur: ['Avg workout', 'Purata latihan'], noSessions: ['No workouts in this period.', 'Tiada latihan dalam tempoh ini.'],
    pickEx: ['Choose an exercise', 'Pilih latihan'], noHist: ['No logged sets for this exercise yet.', 'Belum ada set direkod untuk latihan ini.'], e1rmT: ['Estimated 1RM', 'Anggaran 1RM'], topW: ['Top weight', 'Berat tertinggi'], bestVol: ['Best session volume', 'Isi padu sesi terbaik'], histT: ['History', 'Sejarah'], e1rmNote: ['Estimated with the Epley formula: weight × (1 + reps / 30).', 'Dianggar dengan formula Epley: berat × (1 + ulangan / 30).'],
    exWithData: ['Exercises with history', 'Latihan dengan sejarah'], sessionHist: ['Workout history', 'Sejarah latihan'],
    /* body */
    bodyT: ['Body composition', 'Komposisi badan'], addEntry: ['Add measurement', 'Tambah ukuran'], bWeight: ['Weight (kg)', 'Berat (kg)'], bBF: ['Body fat %', '% lemak badan'], bWaist: ['Waist (cm)', 'Pinggang (cm)'], bChest: ['Chest (cm)', 'Dada (cm)'], bArms: ['Arms (cm)', 'Lengan (cm)'], bThighs: ['Thighs (cm)', 'Peha (cm)'], bHips: ['Hips (cm)', 'Pinggul (cm)'],
    notesL: ['Notes', 'Nota'], photos: ['Progress photos', 'Foto kemajuan'], addPhoto: ['Add photo', 'Tambah foto'], photoPriv: ['Photos stay on this device only (IndexedDB). They are included in backups only if you choose.', 'Foto kekal pada peranti ini sahaja (IndexedDB). Ia disertakan dalam sandaran hanya jika anda pilih.'],
    compare: ['Compare dates', 'Banding tarikh'], from: ['From', 'Dari'], to: ['To', 'Ke'], change: ['Change', 'Perubahan'], noBody: ['No measurements yet. Add your first one.', 'Belum ada ukuran. Tambah yang pertama.'], savedM: ['Measurement saved', 'Ukuran disimpan'], entries: ['Entries', 'Rekod'], needTwo: ['Add at least two entries to compare.', 'Tambah sekurang-kurangnya dua rekod untuk dibandingkan.'],
    photoErr: ['Could not save that photo', 'Tidak dapat simpan foto itu'], delPhoto: ['Delete photo', 'Padam foto'], bmiT: ['BMI (reference only)', 'BMI (rujukan sahaja)'], bmiNote: ['BMI ignores muscle and fat distribution. Use trends, not a single number.', 'BMI mengabaikan otot dan taburan lemak. Guna trend, bukan satu nombor.'], goalW: ['Target weight', 'Berat sasaran'],
    /* nutrition */
    nutT: ['Nutrition', 'Pemakanan'], protein: ['Protein', 'Protein'], carbs: ['Carbs', 'Karbohidrat'], fat: ['Fat', 'Lemak'], calories: ['Calories', 'Kalori'], water: ['Water', 'Air'], targets: ['Daily targets', 'Sasaran harian'], editTargets: ['Edit targets', 'Edit sasaran'], addFood: ['Add food', 'Tambah makanan'],
    foodName: ['Food name', 'Nama makanan'], mealL: ['Meal', 'Hidangan'], m_breakfast: ['Breakfast', 'Sarapan'], m_lunch: ['Lunch', 'Makan tengah hari'], m_dinner: ['Dinner', 'Makan malam'], m_snack: ['Snack', 'Snek'], saveFood: ['Save to my foods', 'Simpan ke makanan saya'], myFoods: ['My foods & meals', 'Makanan & hidangan saya'],
    noFood: ['Nothing logged for this day.', 'Tiada rekod untuk hari ini.'], proteinLeft: ['{n} g protein to go', 'Baki {n} g protein'], proteinHit: ['Protein target reached', 'Sasaran protein dicapai'], waterAdd: ['Add water', 'Tambah air'], glass: ['Glass 250 ml', 'Gelas 250 ml'], bottle: ['Bottle 500 ml', 'Botol 500 ml'], weekAvg: ['7-day average', 'Purata 7 hari'], proteinWeek: ['Protein, last 7 days (g)', 'Protein, 7 hari lepas (g)'],
    saveMeal: ['Save day\'s {m} as meal', 'Simpan {m} sebagai hidangan'], useMeal: ['Add', 'Tambah'], mealName: ['Meal name', 'Nama hidangan'], nutNote: ['Targets are editable estimates, not medical advice.', 'Sasaran boleh diedit dan hanya anggaran, bukan nasihat perubatan.'], noSaved: ['No saved foods yet.', 'Belum ada makanan disimpan.'], foodAdded: ['Food added', 'Makanan ditambah'], targetsSaved: ['Targets saved', 'Sasaran disimpan'], needFood: ['Enter a food name', 'Masukkan nama makanan'], prevDay: ['Previous day', 'Hari sebelum'], nextDay: ['Next day', 'Hari seterusnya'],
    protHint: ['Protein suggestion: about 1.6–2.2 g per kg body weight for people who lift (general guideline).', 'Cadangan protein: kira-kira 1.6–2.2 g setiap kg berat badan bagi yang mengangkat beban (garis panduan umum).'],
    /* recovery */
    recT: ['Recovery', 'Pemulihan'], checkin: ['Daily check-in', 'Semakan harian'], sleepH: ['Sleep last night (hours)', 'Tidur semalam (jam)'], energyL: ['Energy (1 low – 5 high)', 'Tenaga (1 rendah – 5 tinggi)'], soreL: ['Muscle soreness (1 none – 5 severe)', 'Sakit otot (1 tiada – 5 teruk)'], fatigueL: ['Fatigue (1 fresh – 5 exhausted)', 'Keletihan (1 segar – 5 letih)'],
    saveCheck: ['Save check-in', 'Simpan semakan'], suggestion: ['Suggestion', 'Cadangan'], basedOn: ['Based only on what you entered and your logged workouts.', 'Berdasarkan apa yang anda masukkan dan latihan direkod sahaja.'], lowSleep: ['Sleep under 6 h', 'Tidur kurang 6 j'], lowEnergy: ['Low energy', 'Tenaga rendah'], highSore: ['High soreness', 'Sakit otot tinggi'], highFat: ['High fatigue', 'Keletihan tinggi'],
    trainedDays: ['Workouts in last 7 days', 'Latihan dalam 7 hari lepas'], recNote: ['This is a simple rule-based guide. It cannot diagnose anything. If pain is sharp or lasts, see a professional.', 'Ini panduan ringkas berasaskan peraturan. Ia tidak boleh mendiagnosis. Jika sakit tajam atau berpanjangan, jumpa profesional.'], checkSaved: ['Check-in saved', 'Semakan disimpan'], sleepTrend: ['Sleep (hours)', 'Tidur (jam)'], recHist: ['Recent check-ins', 'Semakan terkini'], notEntered: ['Not entered', 'Tidak dimasukkan']
  });
  const dnum = d => U.daysBetween('2020-01-01', d), dfmt = x => FOS.fmtDate(U.addDays('2020-01-01', Math.round(x)));
  const ui = (FOS.ui.track = FOS.ui.track || { range: 30, tab: 'an', ex: null, nutDate: null, cmpA: null, cmpB: null });
  const RANGES = [[7, 'r7'], [30, 'r30'], [90, 'r90'], [180, 'r180'], [0, 'rall']];
  const tabs = (arr, cur, act) => `<div class="tabs">${arr.map(([k, l]) => `<button class="${cur === k ? 'on' : ''}" data-act="${act}" data-k="${k}">${t(l)}</button>`).join('')}</div>`;

  /* ===================== PROGRESS ===================== */
  function rangeBounds() {
    const today = U.today(); if (ui.range) return [U.addDays(today, -(ui.range - 1)), today];
    const all = S().sessions.map(s => s.date).concat(S().cardio.map(c => c.date), S().body.map(b => b.date)).sort();
    return [all[0] || today, today];
  }
  function overview() {
    const [a, b] = rangeBounds(), ses = E.sessionsBetween(a, b), car = E.cardioBetween(a, b);
    const tot = ses.reduce((o, s) => { const x = s.totals || E.sessionTotals(s); o.vol += x.volume; o.sets += x.sets; o.dur += s.durationSec || 0; o.kcal += s.calories || 0; return o; }, { vol: 0, sets: 0, dur: 0, kcal: 0 });
    const cMin = car.reduce((x, c) => x + (c.duration || 0), 0);
    /* buckets */
    const daily = ui.range && ui.range <= 7, buckets = [];
    if (daily) { for (let i = 0; i < 7; i++) { const d = U.addDays(a, i); buckets.push({ a: d, b: d, label: FOS.dayNames ? FOS.dayNames()[U.dow(d)].slice(0, 2) : d.slice(8) }); } }
    else { let w = U.weekStart(a); const lim = U.weekStart(b); const arr = []; while (w <= lim) { arr.push(w); w = U.addDays(w, 7); } arr.slice(-26).forEach(w0 => buckets.push({ a: w0, b: U.addDays(w0, 6), label: FOS.fmtDate(w0, { day: 'numeric', month: 'numeric' }) })); }
    const vol = buckets.map(k => ({ label: k.label, value: E.sessionsBetween(k.a, k.b).reduce((s, x) => s + (x.totals || E.sessionTotals(x)).volume, 0) }));
    const frq = buckets.map(k => ({ label: k.label, value: E.sessionsBetween(k.a, k.b).length }));
    const cardio = buckets.map(k => ({ label: k.label, value: E.cardioBetween(k.a, k.b).reduce((s, x) => s + (x.duration || 0), 0) }));
    const mv = E.muscleVolume(a, b), mus = Object.keys(mv).map(k => ({ label: FOS.mName(k), value: mv[k] })).sort((x, y) => y.value - x.value).slice(0, 8);
    const body = S().body.filter(x => x.date >= a && x.date <= b);
    const wpts = body.filter(x => x.weight).map(x => [dnum(x.date), x.weight]), bpts = body.filter(x => x.bf).map(x => [dnum(x.date), x.bf]);
    const lifts = {}; ses.forEach(s => (s.exercises || []).forEach(x => { const h = E.history(x.exId).filter(q => q.date >= a && q.date <= b); if (h.length) lifts[x.exId] = Math.max(...h.map(q => q.e1rm)); }));
    const top = Object.keys(lifts).map(k => ({ label: FOS.exName(E.ex(k)) || k, value: lifts[k] })).sort((x, y) => y.value - x.value).slice(0, 6);
    return `<div class="seg" style="margin-bottom:14px">${RANGES.map(([r, l]) => `<button class="${ui.range === r ? 'on' : ''}" data-act="pgRange" data-r="${r}">${t(l)}</button>`).join('')}</div>
      <div class="grid2"><div class="stat acc"><div class="v">${ses.length}</div><div class="l">${t('workoutsN')}</div></div><div class="stat"><div class="v">${Math.round(tot.vol)}<small>kg</small></div><div class="l">${t('volumeT')}</div></div></div>
      <div class="grid3" style="margin-top:10px"><div class="stat"><div class="v">${tot.sets}</div><div class="l">${t('totSets')}</div></div><div class="stat"><div class="v">${ses.length ? Math.round(tot.dur / ses.length / 60) : 0}<small>${t('min')}</small></div><div class="l">${t('avgDur')}</div></div><div class="stat"><div class="v">${cMin}<small>${t('min')}</small></div><div class="l">${t('cardioMin')}</div></div></div>
      ${!ses.length && !car.length ? `<div class="card mt12" style="margin-top:12px"><p class="muted sm">${t('noSessions')}</p></div>` : ''}
      <div class="card mt12" style="margin-top:12px"><h3>${t('volPerWeek')}</h3>${FOS.chart.bars(vol, { unit: ' kg', h: 150 })}</div>
      <div class="card"><h3>${t('freqWeek')}</h3>${FOS.chart.bars(frq, { h: 120, min: 4 })}</div>
      <div class="card"><h3>${t('cardioMin')}</h3>${FOS.chart.bars(cardio, { unit: ' min', h: 120, color: 'var(--blue)' })}</div>
      <div class="card"><h3>${t('muscleSets')}</h3>${mus.length ? FOS.chart.hbars(mus) : `<p class="muted sm">${t('noData')}</p>`}</div>
      <div class="card"><h3>${t('topLifts')}</h3>${top.length ? FOS.chart.hbars(top, { unit: ' kg' }) : `<p class="muted sm">${t('noData')}</p>`}</div>
      <div class="card"><h3>${t('weightTrend')}</h3>${FOS.chart.line([{ pts: wpts }], { xfmt: dfmt, unit: ' kg', label: t('weightTrend') })}</div>
      ${bpts.length ? `<div class="card"><h3>${t('bfTrend')}</h3>${FOS.chart.line([{ pts: bpts, color: 'var(--violet)' }], { xfmt: dfmt, unit: '%' })}</div>` : ''}`;
  }
  function strength() {
    const ids = [...new Set(S().sessions.flatMap(s => (s.exercises || []).map(x => x.exId)))].filter(id => E.history(id).length);
    if (!ids.length) return `<div class="card">${FOS.empty('🏋️', t('noHist'))}</div>`;
    if (!ui.ex || !ids.includes(ui.ex)) ui.ex = ids[0];
    const h = E.history(ui.ex), rec = E.records(ui.ex), sg = E.suggest(ui.ex), e = E.ex(ui.ex);
    return `<div class="field"><label>${t('pickEx')}</label><select data-chg="pgEx">${ids.map(id => `<option value="${id}" ${id === ui.ex ? 'selected' : ''}>${esc(FOS.exName(E.ex(id)) || id)}</option>`).join('')}</select></div>
      <div class="grid3"><div class="stat acc"><div class="v">${U.round(rec.e1rm, 1)}</div><div class="l">${t('e1rmT')} kg</div></div><div class="stat"><div class="v">${rec.weight}</div><div class="l">${t('topW')} kg</div></div><div class="stat"><div class="v">${Math.round(rec.volume)}</div><div class="l">${t('bestVol')}</div></div></div>
      <div class="card mt12" style="margin-top:12px"><h3>${t('e1rmT')}</h3>${FOS.chart.line([{ pts: h.map(x => [dnum(x.date), U.round(x.e1rm, 1)]) }], { xfmt: dfmt, unit: ' kg' })}<p class="hint">${t('e1rmNote')}</p></div>
      <div class="card"><h3>${t('topW')}</h3>${FOS.chart.line([{ pts: h.map(x => [dnum(x.date), x.topWeight]), color: 'var(--blue)' }], { xfmt: dfmt, unit: ' kg' })}</div>
      ${sg && sg.kind !== 'start' ? `<div class="banner"><span>${FOS.icon('zap')}</span><div class="grow sm">${sg.kind === 'hold' ? t('keepSg', { w: sg.weight }) : sg.kind === 'reduce' ? t('keepSg', { w: sg.weight }) : t('acceptSg', { w: sg.weight })}<div class="hint">${t('sgFoot')}</div></div></div>` : ''}
      <div class="card"><h3>${t('histT')}</h3>${h.slice().reverse().slice(0, 30).map(x => `<div class="li"><div class="grow"><div class="t">${FOS.fmtDate(x.date, { day: 'numeric', month: 'short', year: 'numeric' })}</div><div class="s">${x.sets.map(q => (q.weight || 0) + '×' + q.reps).join(' · ')}</div></div><div class="sm num muted">${U.round(x.e1rm, 1)} kg</div></div>`).join('')}</div>`;
  }
  function sessionList() {
    const l = S().sessions.slice().sort((a, b) => (b.date + (b.start || 0)).toString().localeCompare((a.date + (a.start || 0)).toString())).slice(0, 30);
    return `<div class="sec"><h2>${t('sessionHist')}</h2></div><div class="card">${l.map(s => `<a class="li click" href="#/summary/${s.id}"><div class="grow"><div class="t">${esc(s.name)}</div><div class="s">${FOS.fmtDate(s.date, { day: 'numeric', month: 'short', year: 'numeric' })} · ${U.fmtDur(s.durationSec || 0)} · ${(s.totals || E.sessionTotals(s)).volume} kg</div></div>${FOS.icon('chev')}</a>`).join('') || `<p class="muted sm">${t('noSessions')}</p>`}</div>`;
  }
  FOS.views.progress = {
    title: () => t('progress'), nav: 'progress',
    render() { return tabs([['an', 'anTab'], ['st', 'stTab'], ['bd', 'bdTab'], ['cd', 'cdTab']], ui.tab, 'pgTab') + (ui.tab === 'an' ? overview() + sessionList() : ui.tab === 'st' ? strength() : ui.tab === 'bd' ? `<div class="card"><h3>${t('bodyT')}</h3><p class="muted sm">${t('weightTrend')}: ${E.currentWeight()} kg · ${t('bfTrend')}: ${E.currentBF() || '–'}</p><a class="btn primary block mt12" style="margin-top:12px" href="#/body">${t('bodyT')}</a></div>` : `<div class="card"><h3>${t('cardioT')}</h3><a class="btn primary block mt12" style="margin-top:12px" href="#/cardio">${t('cardioT')}</a></div>`); }
  };
  A.pgTab = el => { ui.tab = el.dataset.k; FOS.rerender(); };
  A.pgRange = el => { ui.range = +el.dataset.r; FOS.rerender(); };
  A.pgEx = el => { ui.ex = el.value; FOS.rerender(); };

  /* ===================== BODY ===================== */
  const BF = [['weight', 'bWeight', 0.1], ['bf', 'bBF', 0.1], ['waist', 'bWaist', 0.1], ['chest', 'bChest', 0.1], ['arms', 'bArms', 0.1], ['thighs', 'bThighs', 0.1], ['hips', 'bHips', 0.1]];
  const bodySorted = () => S().body.slice().sort((a, b) => a.date.localeCompare(b.date));
  const photoCache = {};
  async function loadPhotos(root) {
    for (const im of root.querySelectorAll('img[data-pid]')) { const id = im.dataset.pid; try { const d = photoCache[id] || (photoCache[id] = await FOS.Photos.get(id)); if (d) im.src = d; else im.alt = '–'; } catch (e) {} }
  }
  function bodyForm(b) {
    b = b || {};
    return `<form data-submit="bodySave" data-id="${b.id || ''}"><div class="field"><label>${t('date')}</label><input type="date" name="date" value="${b.date || U.today()}" required></div>
      <div class="grid2">${BF.map(([k, l, st]) => `<div class="field"><label>${t(l)}</label><input type="number" inputmode="decimal" step="${st}" min="0" name="${k}" value="${b[k] ?? ''}"></div>`).join('')}</div>
      <div class="field"><label>${t('notesL')}</label><textarea name="notes" rows="2">${esc(b.notes || '')}</textarea></div>
      ${b.id ? `<div class="field"><label>${t('photos')}</label><div class="row wrap gap6" id="bPh">${(b.photos || []).map(p => `<div style="position:relative"><img data-pid="${p}" style="width:84px;height:112px;object-fit:cover;border-radius:10px;background:var(--surface2)" alt=""><button type="button" class="ic-btn" style="position:absolute;top:2px;right:2px;width:30px;height:30px;min-height:0" data-act="bodyPhotoDel" data-id="${b.id}" data-p="${p}" aria-label="${t('delPhoto')}">${FOS.icon('x')}</button></div>`).join('')}<label class="btn" style="cursor:pointer">${FOS.icon('camera')} ${t('addPhoto')}<input type="file" accept="image/*" hidden data-chg="bodyPhoto" data-id="${b.id}"></label></div><p class="hint">${t('photoPriv')}</p></div>` : ''}
      <div class="row"><button class="btn primary grow lg">${t('save')}</button>${b.id ? `<button type="button" class="btn danger" data-act="bodyDel" data-id="${b.id}">${FOS.icon('trash')}</button>` : ''}</div></form>`;
  }
  function compare() {
    const l = bodySorted(); if (l.length < 2) return `<p class="muted sm">${t('needTwo')}</p>`;
    if (!l.find(x => x.id === ui.cmpA)) ui.cmpA = l[0].id; if (!l.find(x => x.id === ui.cmpB)) ui.cmpB = l[l.length - 1].id;
    const a = l.find(x => x.id === ui.cmpA), b = l.find(x => x.id === ui.cmpB), opt = id => l.map(x => `<option value="${x.id}" ${x.id === id ? 'selected' : ''}>${FOS.fmtDate(x.date, { day: 'numeric', month: 'short', year: 'numeric' })}</option>`).join('');
    const ph = x => (x.photos && x.photos[0]) ? `<img data-pid="${x.photos[0]}" style="width:100%;aspect-ratio:3/4;object-fit:cover;border-radius:12px;background:var(--surface2)" alt="">` : `<div class="muted xs" style="aspect-ratio:3/4;display:grid;place-items:center;border-radius:12px;background:var(--surface2)">–</div>`;
    return `<div class="grid2"><div class="field"><label>${t('from')}</label><select data-chg="bodyCmp" data-w="A">${opt(a.id)}</select></div><div class="field"><label>${t('to')}</label><select data-chg="bodyCmp" data-w="B">${opt(b.id)}</select></div></div>
      <div class="grid2">${ph(a)}${ph(b)}</div>
      <table class="tbl" style="width:100%;margin-top:10px;font-size:14px"><thead><tr><th></th><th>${FOS.fmtDate(a.date)}</th><th>${FOS.fmtDate(b.date)}</th><th>${t('change')}</th></tr></thead><tbody>${BF.map(([k, l]) => { if (a[k] == null && b[k] == null) return ''; const d = a[k] != null && b[k] != null ? U.round(b[k] - a[k], 1) : null; return `<tr><td>${t(l).replace(/ \(.*\)/, '')}</td><td>${a[k] ?? '–'}</td><td>${b[k] ?? '–'}</td><td class="b">${d == null ? '–' : (d > 0 ? '+' : '') + d}</td></tr>`; }).join('')}</tbody></table>`;
  }
  FOS.views.body = {
    title: () => t('bodyT'), nav: 'progress',
    render() {
      const l = bodySorted(), p = S().profile, w = E.currentWeight(), bmi = p.height ? U.round(w / Math.pow(p.height / 100, 2), 1) : null;
      const ch = k => FOS.chart.line([{ pts: l.filter(x => x[k]).map(x => [dnum(x.date), x[k]]) }], { xfmt: dfmt });
      return `<div class="grid3"><div class="stat acc"><div class="v">${w}<small>kg</small></div><div class="l">${t('bWeight')}</div></div><div class="stat"><div class="v">${E.currentBF() || '–'}<small>%</small></div><div class="l">${t('bBF')}</div></div><div class="stat"><div class="v">${p.targetWeight || '–'}<small>kg</small></div><div class="l">${t('goalW')}</div></div></div>
      <button class="btn primary block lg mt12" style="margin-top:12px" data-act="bodyNew">${FOS.icon('plus')} ${t('addEntry')}</button>
      <div class="card mt12" style="margin-top:12px"><h3>${t('bWeight')}</h3>${ch('weight')}</div>
      <div class="card"><h3>${t('bBF')}</h3>${ch('bf')}</div>
      <div class="card"><h3>${t('bWaist')}</h3>${ch('waist')}</div>
      <div class="card"><h3>${t('compare')}</h3>${compare()}</div>
      ${bmi ? `<div class="card flat"><div class="row sp"><span class="muted sm">${t('bmiT')}</span><b class="num">${bmi}</b></div><p class="hint">${t('bmiNote')}</p></div>` : ''}
      <div class="sec"><h2>${t('entries')}</h2></div><div class="card">${l.slice().reverse().map(x => `<div class="li click" data-act="bodyEdit" data-id="${x.id}"><div class="grow"><div class="t">${FOS.fmtDate(x.date, { day: 'numeric', month: 'short', year: 'numeric' })}</div><div class="s">${BF.filter(([k]) => x[k] != null).map(([k, lb]) => t(lb).replace(/ \(.*\)/, '') + ' ' + x[k]).join(' · ')}</div></div>${(x.photos || []).length ? FOS.icon('camera') : ''}${FOS.icon('chev')}</div>`).join('') || `<p class="muted sm">${t('noBody')}</p>`}</div>`;
    },
    mount() { loadPhotos(FOS.$('#view')); }
  };
  A.bodyNew = () => { FOS.sheet.open({ title: t('addEntry'), html: bodyForm(null) }); };
  A.bodyEdit = el => { FOS.sheet.open({ title: t('bodyT'), html: bodyForm(S().body.find(x => x.id === el.dataset.id)) }); loadPhotos(FOS.sheet.body()); };
  A.bodySave = f => {
    const v = FOS.form(f), id = f.dataset.id; const rec = { date: v.date || U.today() };
    BF.forEach(([k]) => { if (v[k] != null) rec[k] = v[k]; }); if (v.notes) rec.notes = v.notes;
    if (BF.every(([k]) => rec[k] == null)) return FOS.toast(t('noData'));
    if (id) { const b = S().body.find(x => x.id === id); BF.forEach(([k]) => { if (rec[k] == null) delete b[k]; }); Object.assign(b, rec); }
    else { const same = S().body.find(x => x.date === rec.date); if (same) Object.assign(same, rec); else S().body.push(Object.assign({ id: U.uid() }, rec)); }
    if (rec.weight && rec.date >= U.today()) S().profile.weight = rec.weight;
    FOS.Store.save(); FOS.sheet.close(); FOS.toast(t('savedM')); FOS.rerender();
  };
  A.bodyDel = async el => { if (!(await FOS.confirm({ title: t('delete'), msg: t('areYouSure'), ok: t('delete'), danger: true }))) return; const b = S().body.find(x => x.id === el.dataset.id); if (b) (b.photos || []).forEach(p => FOS.Photos.del(p)); S().body = S().body.filter(x => x.id !== el.dataset.id); FOS.Store.save(); FOS.sheet.close(); FOS.rerender(); };
  A.bodyPhoto = async el => {
    const f = el.files && el.files[0]; if (!f) return; const b = S().body.find(x => x.id === el.dataset.id); if (!b) return;
    try { const d = await FOS.Photos.resize(f), id = 'ph_' + U.uid(); await FOS.Photos.put(id, d); photoCache[id] = d; (b.photos = b.photos || []).push(id); FOS.Store.save(); A.bodyEdit({ dataset: { id: b.id } }); FOS.rerender(); }
    catch (e) { FOS.toast(t('photoErr')); }
  };
  A.bodyPhotoDel = async el => { const b = S().body.find(x => x.id === el.dataset.id); if (!b) return; if (!(await FOS.confirm({ title: t('delPhoto'), msg: t('areYouSure'), ok: t('delete'), danger: true }))) return; b.photos = (b.photos || []).filter(p => p !== el.dataset.p); FOS.Photos.del(el.dataset.p); delete photoCache[el.dataset.p]; FOS.Store.save(); A.bodyEdit({ dataset: { id: b.id } }); FOS.rerender(); };
  A.bodyCmp = el => { if (el.dataset.w === 'A') ui.cmpA = el.value; else ui.cmpB = el.value; FOS.rerender(); };

  /* ===================== NUTRITION ===================== */
  const nd = () => ui.nutDate || U.today();
  const dayLog = d => S().nutrition.log[d] || [];
  const sumLog = l => l.reduce((o, x) => { o.cal += x.cal || 0; o.protein += x.protein || 0; o.carbs += x.carbs || 0; o.fat += x.fat || 0; return o; }, { cal: 0, protein: 0, carbs: 0, fat: 0 });
  const MEALS = ['breakfast', 'lunch', 'dinner', 'snack'];
  FOS.views.nutrition = {
    title: () => t('nutT'), nav: 'progress',
    render() {
      const n = S().nutrition, d = nd(), tg = n.targets, l = dayLog(d), tot = sumLog(l), water = n.water[d] || 0, left = Math.max(0, tg.protein - tot.protein);
      const week = []; for (let i = 6; i >= 0; i--) { const dd = U.addDays(U.today(), -i); week.push({ label: FOS.fmtDate(dd, { day: 'numeric' }), value: Math.round(sumLog(dayLog(dd)).protein) }); }
      const logged = week.filter(w => w.value); const avgP = logged.length ? Math.round(logged.reduce((a, w) => a + w.value, 0) / logged.length) : 0;
      const w = E.currentWeight();
      return `<div class="row sp" style="margin-bottom:10px"><button class="ic-btn" data-act="nutDay" data-d="-1" aria-label="${t('prevDay')}">${FOS.icon('left')}</button><div class="b">${d === U.today() ? t('today') + ' · ' : ''}${FOS.fmtLong ? FOS.fmtLong(d) : d}</div><button class="ic-btn" data-act="nutDay" data-d="1" aria-label="${t('nextDay')}" ${d >= U.today() ? 'disabled' : ''}>${FOS.icon('chev')}</button></div>
      <div class="card hero"><div class="row" style="gap:16px">${FOS.chart.ring(tg.protein ? tot.protein / tg.protein : 0, 112, Math.round(tot.protein) + 'g', t('protein'))}<div class="grow"><div class="tag acc">${t('protein')}</div><div class="b" style="font-size:22px">${Math.round(tot.protein)} / ${tg.protein} g</div><div class="sm muted mt8">${left ? t('proteinLeft', { n: Math.round(left) }) : '✅ ' + t('proteinHit')}</div></div></div></div>
      <div class="grid3" style="margin-top:10px"><div class="stat"><div class="v">${Math.round(tot.cal)}</div><div class="l">${t('calories')} / ${tg.cal}</div></div><div class="stat"><div class="v">${Math.round(tot.carbs)}</div><div class="l">${t('carbs')} / ${tg.carbs} g</div></div><div class="stat"><div class="v">${Math.round(tot.fat)}</div><div class="l">${t('fat')} / ${tg.fat} g</div></div></div>
      <div class="card mt12" style="margin-top:12px"><div class="row sp"><h3>${t('water')}</h3><span class="num b">${water} / ${tg.water} ml</span></div><div class="bar" style="margin:8px 0"><i style="width:${Math.min(100, tg.water ? water / tg.water * 100 : 0)}%;background:var(--blue)"></i></div><div class="row"><button class="btn grow" data-act="nutWater" data-ml="250">+250 ml</button><button class="btn grow" data-act="nutWater" data-ml="500">+500 ml</button><button class="btn" data-act="nutWater" data-ml="-250">−</button></div></div>
      <button class="btn primary block lg" data-act="foodNew">${FOS.icon('plus')} ${t('addFood')}</button>
      ${MEALS.map(m => { const it = l.filter(x => x.meal === m); if (!it.length) return ''; return `<div class="sec"><h2>${t('m_' + m)}</h2><span class="sm muted num">${Math.round(it.reduce((a, x) => a + (x.cal || 0), 0))} kcal</span></div><div class="card">${it.map(x => `<div class="li"><div class="grow"><div class="t">${esc(x.name)}</div><div class="s">${x.cal || 0} kcal · P ${x.protein || 0} · C ${x.carbs || 0} · F ${x.fat || 0}</div></div><button class="ic-btn" data-act="foodDel" data-id="${x.id}" aria-label="${t('delete')}">${FOS.icon('trash')}</button></div>`).join('')}${it.length > 1 ? `<button class="btn ghost sm" data-act="mealSave" data-m="${m}">${t('saveMeal', { m: t('m_' + m).toLowerCase() })}</button>` : ''}</div>`; }).join('') || `<div class="card mt12" style="margin-top:12px"><p class="muted sm">${t('noFood')}</p></div>`}
      <div class="card"><h3>${t('proteinWeek')}</h3>${FOS.chart.bars(week, { unit: ' g', h: 130, min: tg.protein })}<div class="row sp sm mt8" style="margin-top:6px"><span class="muted">${t('weekAvg')}</span><b class="num">${avgP} g</b></div></div>
      <div class="card"><div class="row sp"><h3>${t('targets')}</h3><button class="btn sm" data-act="tgEdit">${t('editTargets')}</button></div><p class="hint">${t('protHint')} (${Math.round(w * 1.6)}–${Math.round(w * 2.2)} g)</p><p class="hint">${t('nutNote')}</p></div>
      <div class="sec"><h2>${t('myFoods')}</h2></div><div class="card">${n.meals.map(m => `<div class="li"><div class="grow"><div class="t">🍽 ${esc(m.name)}</div><div class="s">${m.items.length} · ${Math.round(sumLog(m.items).cal)} kcal · P ${Math.round(sumLog(m.items).protein)}</div></div><button class="btn sm" data-act="mealUse" data-id="${m.id}">${t('useMeal')}</button><button class="ic-btn" data-act="savedDel" data-k="meals" data-id="${m.id}" aria-label="${t('delete')}">${FOS.icon('trash')}</button></div>`).join('')}${n.foods.map(f => `<div class="li"><div class="grow"><div class="t">${esc(f.name)}</div><div class="s">${f.cal || 0} kcal · P ${f.protein || 0} · C ${f.carbs || 0} · F ${f.fat || 0}</div></div><button class="btn sm" data-act="foodUse" data-id="${f.id}">${t('useMeal')}</button><button class="ic-btn" data-act="savedDel" data-k="foods" data-id="${f.id}" aria-label="${t('delete')}">${FOS.icon('trash')}</button></div>`).join('') || (n.meals.length ? '' : `<p class="muted sm">${t('noSaved')}</p>`)}</div>`;
    }
  };
  A.nutDay = el => { const d = U.addDays(nd(), +el.dataset.d); if (d > U.today()) return; ui.nutDate = d; FOS.rerender(); };
  A.nutWater = el => { const n = S().nutrition, d = nd(); n.water[d] = Math.max(0, (n.water[d] || 0) + (+el.dataset.ml)); FOS.Store.save(); FOS.rerender(); };
  A.foodNew = () => {
    FOS.sheet.open({ title: t('addFood'), html: `<form data-submit="foodSave"><div class="field"><label>${t('foodName')}</label><input name="name" required autocomplete="off"></div>
      <div class="field"><label>${t('mealL')}</label><select name="meal">${MEALS.map(m => `<option value="${m}">${t('m_' + m)}</option>`).join('')}</select></div>
      <div class="grid2"><div class="field"><label>${t('protein')} (g)</label><input type="number" name="protein" inputmode="decimal" step="0.1" min="0"></div><div class="field"><label>${t('calories')}</label><input type="number" name="cal" inputmode="numeric" min="0"></div><div class="field"><label>${t('carbs')} (g)</label><input type="number" name="carbs" inputmode="decimal" step="0.1" min="0"></div><div class="field"><label>${t('fat')} (g)</label><input type="number" name="fat" inputmode="decimal" step="0.1" min="0"></div></div>
      <label class="row" style="margin-bottom:14px"><input type="checkbox" name="save" style="width:22px;height:22px"> <span>${t('saveFood')}</span></label><button class="btn primary block lg">${t('addFood')}</button></form>` });
  };
  const addEntry = (it, meal) => { const n = S().nutrition, d = nd(); (n.log[d] = n.log[d] || []).push({ id: U.uid(), name: it.name, meal, cal: it.cal || 0, protein: it.protein || 0, carbs: it.carbs || 0, fat: it.fat || 0 }); };
  A.foodSave = f => {
    const v = FOS.form(f); if (!String(v.name).trim()) return FOS.toast(t('needFood'));
    const it = { name: v.name.trim(), cal: v.cal || 0, protein: v.protein || 0, carbs: v.carbs || 0, fat: v.fat || 0 };
    if (v.save) S().nutrition.foods.push(Object.assign({ id: U.uid() }, it));
    addEntry(it, v.meal); FOS.Store.save(); FOS.sheet.close(); FOS.toast(t('foodAdded')); FOS.rerender();
  };
  A.foodUse = el => {
    const f = S().nutrition.foods.find(x => x.id === el.dataset.id); if (!f) return;
    FOS.sheet.open({ title: f.name, html: `<form data-submit="foodUseGo" data-id="${f.id}"><div class="field"><label>${t('mealL')}</label><select name="meal">${MEALS.map(m => `<option value="${m}">${t('m_' + m)}</option>`).join('')}</select></div><button class="btn primary block lg">${t('addFood')}</button></form>` });
  };
  A.foodUseGo = f => { const x = S().nutrition.foods.find(q => q.id === f.dataset.id); if (x) { addEntry(x, FOS.form(f).meal); FOS.Store.save(); FOS.sheet.close(); FOS.toast(t('foodAdded')); FOS.rerender(); } };
  A.mealUse = el => { const m = S().nutrition.meals.find(x => x.id === el.dataset.id); if (!m) return; m.items.forEach(i => addEntry(i, m.meal || 'snack')); FOS.Store.save(); FOS.toast(t('foodAdded')); FOS.rerender(); };
  A.foodDel = el => { const n = S().nutrition, d = nd(); n.log[d] = dayLog(d).filter(x => x.id !== el.dataset.id); FOS.Store.save(); FOS.rerender(); };
  A.savedDel = async el => { if (!(await FOS.confirm({ title: t('delete'), msg: t('areYouSure'), ok: t('delete'), danger: true }))) return; const n = S().nutrition; n[el.dataset.k] = n[el.dataset.k].filter(x => x.id !== el.dataset.id); FOS.Store.save(); FOS.rerender(); };
  A.mealSave = el => {
    FOS.sheet.open({ title: t('saveMeal', { m: t('m_' + el.dataset.m).toLowerCase() }), html: `<form data-submit="mealSaveGo" data-m="${el.dataset.m}"><div class="field"><label>${t('mealName')}</label><input name="name" required value="${esc(t('m_' + el.dataset.m))}"></div><button class="btn primary block lg">${t('save')}</button></form>` });
  };
  A.mealSaveGo = f => { const v = FOS.form(f), m = f.dataset.m; S().nutrition.meals.push({ id: U.uid(), name: v.name || m, meal: m, items: dayLog(nd()).filter(x => x.meal === m).map(x => ({ name: x.name, cal: x.cal, protein: x.protein, carbs: x.carbs, fat: x.fat })) }); FOS.Store.save(); FOS.sheet.close(); FOS.rerender(); };
  A.tgEdit = () => {
    const tg = S().nutrition.targets;
    FOS.sheet.open({ title: t('targets'), html: `<form data-submit="tgSave"><div class="grid2">${[['protein', 'protein', 'g'], ['cal', 'calories', 'kcal'], ['carbs', 'carbs', 'g'], ['fat', 'fat', 'g'], ['water', 'water', 'ml']].map(([k, l, u]) => `<div class="field"><label>${t(l)} (${u})</label><input type="number" name="${k}" inputmode="numeric" min="0" value="${tg[k]}"></div>`).join('')}</div><button class="btn primary block lg">${t('save')}</button></form>` });
  };
  A.tgSave = f => { const v = FOS.form(f), tg = S().nutrition.targets; Object.keys(tg).forEach(k => { if (v[k] != null && v[k] >= 0) tg[k] = v[k]; }); FOS.Store.save(); FOS.sheet.close(); FOS.toast(t('targetsSaved')); FOS.rerender(); };

  /* ===================== RECOVERY ===================== */
  const FLAGN = { sleep: 'lowSleep', energy: 'lowEnergy', soreness: 'highSore', fatigue: 'highFat' };
  FOS.views.recovery = {
    title: () => t('recT'), nav: 'progress',
    render() {
      const r = E.readiness(), today = U.today(), cur = S().recovery.find(x => x.date === today) || {}, hist = S().recovery.slice().sort((a, b) => b.date.localeCompare(a.date));
      const sc = (k, l) => `<div class="field"><label>${t(l)}</label><div class="seg">${[1, 2, 3, 4, 5].map(i => `<label class="${cur[k] === i ? 'on' : ''}" style="flex:1;text-align:center;cursor:pointer;padding:12px 0"><input type="radio" name="${k}" value="${i}" ${cur[k] === i ? 'checked' : ''} hidden data-chg="recPick">${i}</label>`).join('')}</div></div>`;
      const spts = hist.filter(x => x.sleep != null).slice(0, 14).reverse().map(x => [dnum(x.date), x.sleep]);
      return `<div class="card hero"><div class="tag acc">${t('suggestion')}</div><p class="b mt8" style="font-size:17px;margin-top:8px">${esc(E.readinessMsg(r.level, FOS.lang()))}</p>
        ${r.flags.length ? `<div class="row wrap gap6 mt8" style="margin-top:8px">${r.flags.map(f => `<span class="chip warn" style="color:var(--warn)">${t(FLAGN[f])}</span>`).join('')}</div>` : ''}
        <p class="hint">${t('trainedDays')}: ${r.last7} · ${t('basedOn')}</p></div>
      <div class="card"><h3>${t('checkin')}</h3><form data-submit="recSave"><div class="field"><label>${t('sleepH')}</label><input type="number" name="sleep" inputmode="decimal" step="0.5" min="0" max="24" value="${cur.sleep ?? ''}"></div>${sc('energy', 'energyL')}${sc('soreness', 'soreL')}${sc('fatigue', 'fatigueL')}
        <div class="field"><label>${t('notesL')}</label><textarea name="notes" rows="2">${esc(cur.notes || '')}</textarea></div><button class="btn primary block lg">${t('saveCheck')}</button></form><p class="hint mt8">${t('recNote')}</p></div>
      <div class="card"><h3>${t('sleepTrend')}</h3>${FOS.chart.line([{ pts: spts }], { xfmt: dfmt, unit: ' h' })}</div>
      <div class="sec"><h2>${t('recHist')}</h2></div><div class="card">${hist.slice(0, 14).map(x => `<div class="li"><div class="grow"><div class="t">${FOS.fmtDate(x.date, { day: 'numeric', month: 'short' })}</div><div class="s">${t('sleepH').split(' ')[0]} ${x.sleep ?? '–'} h · ${t('energyL').split(' (')[0]} ${x.energy ?? '–'} · ${t('soreL').split(' (')[0]} ${x.soreness ?? '–'} · ${t('fatigueL').split(' (')[0]} ${x.fatigue ?? '–'}</div></div></div>`).join('') || `<p class="muted sm">${t('noData')}</p>`}</div>`;
    }
  };
  A.recPick = el => { el.closest('.seg').querySelectorAll('label').forEach(l => l.classList.remove('on')); el.parentElement.classList.add('on'); };
  A.recSave = f => {
    const v = FOS.form(f), today = U.today(), rec = { date: today };
    const fd = new FormData(f); ['energy', 'soreness', 'fatigue'].forEach(k => { const x = fd.get(k); if (x) rec[k] = +x; });
    if (v.sleep != null) rec.sleep = v.sleep; if (v.notes) rec.notes = v.notes;
    if (Object.keys(rec).length < 2) return FOS.toast(t('notEntered'));
    const i = S().recovery.findIndex(x => x.date === today); if (i >= 0) S().recovery[i] = Object.assign({ id: S().recovery[i].id }, rec); else S().recovery.push(Object.assign({ id: U.uid() }, rec));
    FOS.Store.save(); FOS.toast(t('checkSaved')); FOS.rerender();
  };
})(window);
