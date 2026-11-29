/* FITNESS OS V2 — Exercise library, exercise detail, interactive muscle map */
(function (G) {
  'use strict';
  const FOS = G.FOS, U = FOS.U, E = FOS.Engine, D = FOS.Data, t = (k, v) => FOS.t(k, v), esc = U.esc, S = () => FOS.Store.state, A = FOS.acts;
  FOS.addStrings({
    searchEx: ['Search exercises…', 'Cari latihan…'], fMuscle: ['Muscle', 'Otot'], fEquip: ['Equipment', 'Peralatan'], fDiff: ['Difficulty', 'Kesukaran'], fType: ['Type', 'Jenis'],
    allMuscles: ['All muscles', 'Semua otot'], allEquip: ['All equipment', 'Semua peralatan'], allDiff: ['Any level', 'Sebarang tahap'], allType: ['Any type', 'Sebarang jenis'],
    favs: ['Favourites', 'Kegemaran'], recent: ['Recent', 'Terkini'], myGear: ['My equipment', 'Peralatan saya'], clear: ['Clear filters', 'Kosongkan penapis'],
    results: ['{n} exercises', '{n} latihan'], showMore: ['Show more', 'Tunjuk lagi'], noMatch: ['No exercises match these filters.', 'Tiada latihan sepadan dengan penapis ini.'],
    target: ['Target', 'Sasaran'], secondary: ['Secondary', 'Sekunder'], equipment: ['Equipment', 'Peralatan'], difficulty: ['Difficulty', 'Kesukaran'], classification: ['Classification', 'Klasifikasi'],
    instructions: ['Instructions', 'Arahan'], startPos: ['Starting position', 'Posisi permulaan'], execution: ['Execution', 'Pelaksanaan'], breathing: ['Breathing', 'Pernafasan'], mistakes: ['Common mistakes', 'Kesilapan biasa'],
    safety: ['Safety', 'Keselamatan'], recommended: ['Recommended', 'Disyorkan'], restSug: ['Rest {n}s', 'Rehat {n}s'], addToWorkout: ['Add to workout', 'Tambah ke latihan'], addedDraft: ['Added to your workout builder', 'Ditambah ke pembina latihan'],
    openBuilder: ['Open', 'Buka'], yourStats: ['Your performance', 'Prestasi anda'], lastTime: ['Last session', 'Sesi terakhir'], personalBest: ['Personal best', 'Rekod peribadi'], e1rm: ['Est. 1RM', 'Anggaran 1RM'],
    bestVolume: ['Best volume', 'Isi padu terbaik'], strengthChart: ['Estimated 1RM trend', 'Trend anggaran 1RM'], history: ['History', 'Sejarah'], noHistory: ['Not performed yet.', 'Belum dilakukan.'],
    favAdded: ['Added to favourites', 'Ditambah ke kegemaran'], favRemoved: ['Removed from favourites', 'Dibuang dari kegemaran'], offlineNote: ['Works offline', 'Berfungsi luar talian'],
    compound: ['Compound', 'Kompaun'], isolation: ['Isolation', 'Pengasingan'],
    front: ['Front', 'Depan'], backV: ['Back', 'Belakang'], tapMuscle: ['Tap a muscle to see exercises.', 'Ketik otot untuk melihat latihan.'], muscleFn: ['Function', 'Fungsi'],
    primaryEx: ['Primary exercises', 'Latihan utama'], secondaryEx: ['Secondary exercises', 'Latihan sekunder'], equipNeeded: ['Equipment needed', 'Peralatan diperlukan'], haveIt: ['you have it', 'anda ada'], missing: ['not in your gym', 'tiada dalam gim anda'],
    noExFor: ['No exercises for this muscle.', 'Tiada latihan untuk otot ini.'], mapHint: ['Anatomical diagram – simplified muscle groups.', 'Rajah anatomi – kumpulan otot dipermudah.'],
    suggestion: ['Progression suggestion', 'Cadangan kemajuan'], sgHold: ['Keep {w} kg and aim for {r} reps on every set. Increase only when the target is reached with good technique.', 'Kekalkan {w} kg dan sasarkan {r} ulangan setiap set. Naikkan hanya apabila sasaran dicapai dengan teknik baik.'],
    sgInc: ['You hit the top of the range last time. Consider {w} kg (+{i}) next session – only if technique stayed good.', 'Anda mencapai had atas julat kali lepas. Pertimbangkan {w} kg (+{i}) sesi seterusnya – hanya jika teknik kekal baik.'],
    sgReduce: ['Reps fell below the range at {w} kg. Consider staying here or lowering slightly until you reach the range.', 'Ulangan di bawah julat pada {w} kg. Pertimbangkan kekal atau turunkan sedikit sehingga mencapai julat.'],
    sgStart: ['Add a weight next time so progress can be tracked.', 'Tambah beban kali depan supaya kemajuan boleh dijejak.'],
    perSide: ['per side', 'setiap sisi'], viewDetail: ['Details', 'Butiran']
  });
  const ui = FOS.ui.lib, MAXSHOW = { n: 30 };

  function recentIds() {
    const seen = [], ss = S().sessions.slice().sort((a, b) => (b.date + (b.start || 0)).toString().localeCompare(a.date + (a.start || 0)));
    ss.forEach(s => (s.exercises || []).forEach(x => { if (!seen.includes(x.exId) && E.workSets(x).length) seen.push(x.exId); }));
    return seen;
  }
  function filtered() {
    const q = ui.q.trim().toLowerCase(), fav = S().favorites, rec = ui.recent ? recentIds() : null;
    let list = E.allEx().filter(e => {
      if (q && !(e.en.toLowerCase().includes(q) || (e.ms || '').toLowerCase().includes(q) || FOS.mName(e.primary).toLowerCase().includes(q))) return false;
      if (ui.muscle && e.primary !== ui.muscle && !e.secondary.includes(ui.muscle)) return false;
      if (ui.equip && !e.equip.includes(ui.equip)) return false;
      if (ui.diff && e.diff !== ui.diff) return false;
      if (ui.type && e.type !== ui.type) return false;
      if (ui.fav && !fav.includes(e.id)) return false;
      if (rec && !rec.includes(e.id)) return false;
      if (ui.avail && !E.available(e)) return false;
      return true;
    });
    if (rec) list.sort((a, b) => rec.indexOf(a.id) - rec.indexOf(b.id));
    return list;
  }
  const exCard = e => `<a class="ex-card" href="#/library/${e.id}" style="text-decoration:none;color:inherit"><div class="th">${FOS.thumb(e)}</div><div class="grow"><div class="nm">${esc(FOS.exName(e))}</div><div class="mt">${esc(FOS.exNameAlt(e))}</div><div class="row wrap gap4" style="margin-top:6px"><span class="chip sm">${FOS.mName(e.primary)}</span><span class="chip sm">${FOS.pick(D.DIFF[e.diff])}</span>${e.type === 'C' ? `<span class="chip sm">${t('compound')}</span>` : ''}</div></div><button class="ic-btn fav ${S().favorites.includes(e.id) ? 'on' : ''}" data-act="fav" data-id="${e.id}" aria-label="${t('favs')}">${FOS.icon('star')}</button></a>`;
  function listHTML() {
    const list = filtered(), show = list.slice(0, MAXSHOW.n);
    return `<div class="sm muted" style="margin:4px 2px 10px">${t('results', { n: list.length })}${(ui.q || ui.muscle || ui.equip || ui.diff || ui.type || ui.fav || ui.recent || ui.avail) ? ` · <a href="#" data-act="libClear">${t('clear')}</a>` : ''}</div>${show.map(exCard).join('') || FOS.empty('🔍', t('noMatch'))}${list.length > show.length ? `<button class="btn block" data-act="libMore">${t('showMore')} (${list.length - show.length})</button>` : ''}`;
  }
  const opt = (v, cur, label) => `<option value="${v}" ${cur === v ? 'selected' : ''}>${esc(label)}</option>`;

  function listView() {
    const muscleOpts = Object.keys(D.GROUPS).map(g => `<optgroup label="${esc(FOS.pick(D.GROUP_NAMES[g]))}">${D.GROUPS[g].map(m => opt(m, ui.muscle, FOS.mName(m))).join('')}</optgroup>`).join('');
    return `
    <div class="field" style="margin-bottom:10px"><input type="search" id="libQ" data-inp="libQ" value="${esc(ui.q)}" placeholder="${t('searchEx')}" autocomplete="off" enterkeyhint="search"></div>
    <div class="grid2" style="margin-bottom:10px">
      <select data-chg="libF" data-k="muscle" aria-label="${t('fMuscle')}"><option value="">${t('allMuscles')}</option>${muscleOpts}</select>
      <select data-chg="libF" data-k="equip" aria-label="${t('fEquip')}"><option value="">${t('allEquip')}</option>${Object.keys(D.EQUIPMENT).map(k => opt(k, ui.equip, FOS.eqName(k))).join('')}</select>
      <select data-chg="libF" data-k="diff" aria-label="${t('fDiff')}"><option value="">${t('allDiff')}</option>${Object.keys(D.DIFF).map(k => opt(k, ui.diff, FOS.pick(D.DIFF[k]))).join('')}</select>
      <select data-chg="libF" data-k="type" aria-label="${t('fType')}"><option value="">${t('allType')}</option>${opt('C', ui.type, t('compound'))}${opt('I', ui.type, t('isolation'))}</select>
    </div>
    <div class="chips"><button class="chip ${ui.fav ? 'on' : ''}" data-act="libTog" data-k="fav">${FOS.icon('star')} ${t('favs')}</button><button class="chip ${ui.recent ? 'on' : ''}" data-act="libTog" data-k="recent">${FOS.icon('clock')} ${t('recent')}</button><button class="chip ${ui.avail ? 'on' : ''}" data-act="libTog" data-k="avail">${FOS.icon('workout')} ${t('myGear')}</button><a class="chip" href="#/musclemap">${FOS.icon('body')} ${t('mapView')}</a></div>
    <div id="libList">${listHTML()}</div>`;
  }
  const refreshList = () => { const l = FOS.$('#libList'); if (l) l.innerHTML = listHTML(); };
  A.libQ = el => { ui.q = el.value; MAXSHOW.n = 30; refreshList(); };
  A.libF = el => { ui[el.dataset.k] = el.value; MAXSHOW.n = 30; refreshList(); };
  A.libTog = el => { ui[el.dataset.k] = !ui[el.dataset.k]; el.classList.toggle('on', ui[el.dataset.k]); MAXSHOW.n = 30; refreshList(); };
  A.libClear = () => { Object.assign(ui, { q: '', muscle: '', equip: '', diff: '', type: '', fav: false, recent: false, avail: false }); FOS.rerender(); };
  A.libMore = () => { MAXSHOW.n += 30; refreshList(); };
  A.fav = (el, ev) => {
    ev && ev.stopPropagation && ev.stopPropagation();
    const id = el.dataset.id, f = S().favorites, i = f.indexOf(id);
    if (i >= 0) { f.splice(i, 1); FOS.toast(t('favRemoved')); } else { f.push(id); FOS.toast(t('favAdded')); }
    FOS.Store.save(); el.classList.toggle('on', i < 0);
    if (ui.fav && FOS.$('#libList')) refreshList();
  };

  /* ---------- exercise detail ---------- */
  function detail(id) {
    const e = E.ex(id);
    if (!e) return FOS.empty('?', t('noMatch'), `<a class="btn" href="#/library">${t('library')}</a>`);
    const p = D.PAT[e.pat] || D.PAT.stretch, h = E.history(id), last = h[h.length - 1], rec = E.records(id);
    const rx = E.parseRx(e.reps), isFav = S().favorites.includes(id);
    const sg = last ? E.suggest(id, [rx.lo, rx.hi]) : null;
    const sgTxt = sg ? (sg.kind === 'increase' || sg.kind === 'confirm' ? t('sgInc', { w: sg.weight, i: sg.inc }) : sg.kind === 'reduce' ? t('sgReduce', { w: sg.weight }) : sg.kind === 'start' ? t('sgStart') : t('sgHold', { w: sg.weight, r: sg.target })) : '';
    const sec = (title, body) => `<div class="card"><h3>${title}</h3>${body}</div>`;
    return `
    <div id="animBox" class="mt8"></div>
    <div class="card mt12" style="margin-top:12px">
      <div class="row top"><div class="grow"><h1 style="font-size:24px">${esc(FOS.exName(e))}</h1><div class="muted" style="margin-top:4px">${esc(FOS.exNameAlt(e))}</div></div><button class="ic-btn fav ${isFav ? 'on' : ''}" data-act="fav" data-id="${id}" aria-label="${t('favs')}">${FOS.icon('star')}</button></div>
      <div class="row wrap gap6 mt12" style="margin-top:12px"><span class="chip ac">${FOS.mName(e.primary)}</span>${e.secondary.map(m => `<span class="chip">${FOS.mName(m)}</span>`).join('')}</div>
      <div class="row wrap gap6" style="margin-top:8px">${e.equip.map(q => `<span class="chip sm">${FOS.eqName(q)}</span>`).join('')}<span class="chip sm">${FOS.pick(D.DIFF[e.diff])}</span><span class="chip sm">${e.type === 'C' ? t('compound') : t('isolation')}</span></div>
      <div class="grid3 mt12" style="margin-top:14px"><div class="stat flat"><div class="v">${e.sets}</div><div class="l">${t('sets')}</div></div><div class="stat flat"><div class="v" style="font-size:20px">${esc(e.reps)}</div><div class="l">${rx.unit === 'reps' ? t('reps') : ''}</div></div><div class="stat flat"><div class="v">${e.rest}<small>s</small></div><div class="l">${t('rest')}</div></div></div>
      <button class="btn primary block mt12" style="margin-top:14px" data-act="addDraft" data-id="${id}">${FOS.icon('plus')} ${t('addToWorkout')}</button>
    </div>
    ${sec(t('instructions'), `<p>${esc(FOS.pick(p.instr))}</p>${e.note ? `<p class="mt8 acc" style="margin-top:8px">${esc(FOS.pick(e.note))}</p>` : ''}`)}
    ${sec(t('startPos'), `<p>${esc(FOS.pick(p.start))}</p>`)}
    ${sec(t('execution'), `<ol class="steps">${p.steps.map(s => `<li>${esc(FOS.pick(s))}</li>`).join('')}</ol>`)}
    ${sec(t('breathing'), `<p>${esc(FOS.pick(p.breath))}</p>`)}
    ${sec(t('mistakes'), `<ul class="list">${p.mistakes.map(s => `<li>${esc(FOS.pick(s))}</li>`).join('')}</ul>`)}
    <div class="banner warn"><span>${FOS.icon('info')}</span><div class="grow"><b>${t('safety')}</b><div class="sm">${esc(FOS.pick(p.safety))}</div></div></div>
    <div class="card"><h3>${t('yourStats')}</h3>${h.length ? `
      <div class="grid2"><div class="stat flat"><div class="v">${rec.weight}<small>kg</small></div><div class="l">${t('personalBest')}</div></div><div class="stat flat"><div class="v">${U.round(rec.e1rm)}<small>kg</small></div><div class="l">${t('e1rm')}</div></div></div>
      <p class="sm muted mt8" style="margin-top:10px">${t('lastTime')}: ${FOS.fmtDate(last.date)} – ${last.sets.map(s => (s.weight || 0) + '×' + s.reps).join(', ')}</p>
      ${sgTxt ? `<div class="banner mt8" style="margin-top:10px"><span>${FOS.icon('zap')}</span><div class="grow"><b>${t('suggestion')}</b><div class="sm">${esc(sgTxt)}</div></div></div>` : ''}
      ${h.length > 1 ? `<div class="lbl mt12" style="margin-top:12px">${t('strengthChart')}</div>${FOS.chart.line([{ pts: h.map(x => [U.daysBetween('2020-01-01', x.date), U.round(x.e1rm, 1)]) }], { xfmt: x => FOS.fmtDate(U.addDays('2020-01-01', Math.round(x))), unit: ' kg', label: t('strengthChart') })}` : ''}
      <div class="lbl mt12" style="margin-top:12px">${t('history')}</div>${h.slice(-5).reverse().map(x => `<div class="li"><div class="grow"><div class="t">${FOS.fmtDate(x.date)}</div><div class="s">${x.sets.map(s => (s.weight || 0) + '×' + s.reps).join(' · ')}</div></div><div class="sm num muted">${Math.round(x.volume)} kg</div></div>`).join('')}` : `<p class="muted sm">${t('noHistory')}</p>`}</div>`;
  }
  A.addDraft = el => { FOS.addToDraft(el.dataset.id); };

  FOS.views.library = {
    title: args => args[0] ? FOS.exName(E.ex(args[0])) || t('library') : t('library'),
    nav: 'library',
    back: args => !!args[0],
    render(args) { return args[0] ? detail(args[0]) : listView(); },
    mount(root, args) {
      if (args[0]) { const e = E.ex(args[0]); const box = FOS.$('#animBox'); if (e && box) this._a = FOS.Anim.mount(box, e.anim || '', { primary: [e.primary], secondary: e.secondary, name: e.en }); }
    },
    unmount() { this._a && this._a.destroy && this._a.destroy(); this._a = null; }
  };
  /* ---------- muscle map ---------- */
  const FRONT = {
    traps: 'M96 56 Q112 62 132 70 L124 78 Q108 70 96 66 Z',
    shoulders: 'M132 72 Q152 68 158 86 Q156 102 146 106 Q136 98 132 84 Z',
    upper_chest: 'M101 78 Q120 76 133 85 L132 95 Q116 93 101 93 Z',
    chest: 'M101 96 Q118 95 133 98 Q134 116 124 126 Q110 128 101 122 Z',
    abs: 'M101 130 h13 v16 h-13z M101 148 h13 v16 h-13z M101 166 h13 v16 h-13z M101 184 h12 v14 h-12z',
    obliques: 'M117 130 L131 130 Q134 158 126 192 L117 196 Z',
    biceps: 'M147 108 Q159 104 163 116 L162 136 Q154 140 148 136 Z',
    forearms: 'M149 146 L163 146 L168 192 L156 194 Z',
    hips: 'M103 200 L129 198 L133 216 L106 220 Z',
    quads: 'M104 222 Q122 216 136 222 L134 286 Q124 302 112 298 L106 262 Z',
    calves: 'M110 308 L132 306 L128 372 Q120 382 114 372 Z'
  };
  const BACK = {
    traps: 'M100 54 L132 70 L126 96 L100 112 Z',
    shoulders: 'M132 72 Q152 68 158 86 Q156 102 146 106 Q136 98 132 84 Z',
    back: 'M101 114 L124 100 L122 128 Q110 132 101 128 Z',
    lats: 'M126 102 Q142 110 140 142 L128 178 L117 160 L122 130 Z',
    triceps: 'M147 108 Q159 104 163 116 L162 138 Q154 142 148 138 Z',
    forearms: 'M149 148 L163 148 L168 194 L156 196 Z',
    lower_back: 'M101 132 L116 136 L118 188 L101 192 Z',
    glutes: 'M101 198 Q122 192 135 206 Q137 230 120 236 L101 232 Z',
    hamstrings: 'M103 240 L135 236 L134 292 Q122 302 110 296 Z',
    calves: 'M108 306 L134 306 L130 368 Q122 382 114 368 Z'
  };
  const BASE = `<circle cx="100" cy="28" r="17" class="mbody"/><rect x="91" y="42" width="18" height="18" rx="6" class="mbody"/><path class="mbody" d="M54 76 Q100 56 146 76 L140 132 L131 192 L136 218 L64 218 L69 192 L60 132 Z"/>
  <g class="mbody-l" stroke-linecap="round" fill="none"><g class="mbl"><line x1="148" y1="86" x2="160" y2="138" stroke-width="26"/><line x1="161" y1="144" x2="168" y2="196" stroke-width="20"/><circle cx="169" cy="206" r="9" class="mbody"/><line x1="117" y1="228" x2="120" y2="300" stroke-width="38"/><line x1="121" y1="310" x2="118" y2="378" stroke-width="28"/><ellipse cx="120" cy="390" rx="13" ry="7" class="mbody"/></g></g>`;
  const mapUI = FOS.ui.map = { view: 'front', sel: null };
  const viewOf = m => (FRONT[m] ? (BACK[m] && mapUI.view === 'back' ? 'back' : 'front') : 'back');
  function mapSVG() {
    const regs = mapUI.view === 'front' ? FRONT : BACK;
    const sel = mapUI.sel, secs = sel ? D.EX.filter(e => e.primary === sel).flatMap(e => e.secondary) : [];
    const paths = Object.keys(regs).map(m => `<path d="${regs[m]}" class="mp ${m === sel ? 'on' : ''}" data-act="mapSel" data-m="${m}" tabindex="0" role="button" aria-label="${FOS.mName(m)}"/>`).join('');
    const body = BASE.replace(/class="mbl"/, 'class="mbl"');
    return `<svg viewBox="0 0 200 400" role="img" aria-label="${t('mapView')}"><style>.mbody-l line{stroke:var(--surface2)}.mbody-l circle,.mbody-l ellipse{fill:var(--surface2)}</style>${body}<g transform="translate(200,0) scale(-1,1)">${BASE.replace(/<circle cx="100" cy="28"[^>]*>/, '').replace(/<rect[^>]*>/, '').replace(/<path class="mbody"[^>]*>/, '')}</g>${paths}<g transform="translate(200,0) scale(-1,1)">${paths}</g></svg>`;
  }
  function panel() {
    const m = mapUI.sel; if (!m) return `<p class="muted sm" style="text-align:center;margin:14px 0">${t('tapMuscle')}</p>`;
    const info = D.MUSCLES[m], prim = E.allEx().filter(e => e.primary === m), sec = E.allEx().filter(e => e.secondary.includes(m) && e.primary !== m);
    const eqs = [...new Set(prim.concat(sec).flatMap(e => e.equip))].filter(q => q !== 'bodyweight');
    const row = e => `<div class="li"><a class="grow" href="#/library/${e.id}" style="text-decoration:none;color:inherit"><div class="t">${esc(FOS.exName(e))}</div><div class="s">${e.equip.map(q => FOS.eqName(q)).join(', ')}${E.available(e) ? '' : ' · ' + t('missing')}</div></a><button class="ic-btn" data-act="addDraft" data-id="${e.id}" aria-label="${t('addToWorkout')}">${FOS.icon('plus')}</button></div>`;
    return `<div class="card mt12" style="margin-top:12px"><h2>${FOS.mName(m)} <span class="muted sm">${esc(FOS.lang() === 'ms' ? info.en : info.ms)}</span></h2><p class="mt8" style="margin-top:8px"><b>${t('muscleFn')}:</b> ${esc(FOS.pick(info.fn))}</p>
      <div class="lbl mt12" style="margin-top:12px">${t('equipNeeded')}</div><div class="row wrap gap6" style="margin-top:6px">${eqs.map(q => `<span class="chip sm ${S().equipment[q] ? 'on' : ''}">${S().equipment[q] ? '✓ ' : ''}${FOS.eqName(q)}</span>`).join('') || `<span class="muted sm">${FOS.eqName('bodyweight')}</span>`}</div></div>
      <div class="card"><h3>${t('primaryEx')}</h3>${prim.map(row).join('') || `<p class="muted sm">${t('noExFor')}</p>`}</div>
      ${sec.length ? `<div class="card"><h3>${t('secondaryEx')}</h3>${sec.map(row).join('')}</div>` : ''}`;
  }
  FOS.views.musclemap = {
    title: () => t('mapView'), nav: 'library',
    render() {
      const all = Object.keys(D.MUSCLES).filter(m => FRONT[m] || BACK[m]);
      return `<div class="row" style="justify-content:center;margin-bottom:10px"><div class="seg"><button data-act="mapView" data-v="front" class="${mapUI.view === 'front' ? 'on' : ''}">${t('front')}</button><button data-act="mapView" data-v="back" class="${mapUI.view === 'back' ? 'on' : ''}">${t('backV')}</button></div></div>
      <div class="mapwrap" id="mapBox">${mapSVG()}</div><p class="hint" style="text-align:center;margin-top:6px">${t('mapHint')}</p>
      <div class="chips" style="margin-top:10px">${all.map(m => `<button class="chip ${mapUI.sel === m ? 'on' : ''}" data-act="mapSel" data-m="${m}">${FOS.mName(m)}</button>`).join('')}</div>
      <div id="mapPanel">${panel()}</div>`;
    }
  };
  A.mapView = el => { mapUI.view = el.dataset.v; FOS.rerender(); };
  A.mapSel = el => {
    const m = el.dataset.m; mapUI.sel = mapUI.sel === m && el.tagName === 'path' ? null : m;
    if (mapUI.sel && !(mapUI.view === 'front' ? FRONT : BACK)[mapUI.sel]) mapUI.view = FRONT[mapUI.sel] ? 'front' : 'back';
    FOS.rerender();
  };
})(window);
