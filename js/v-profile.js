/* FITNESS OS V2 — Profile, settings, equipment, data (backup / import / export / reset) */
(function (G) {
  'use strict';
  const FOS = G.FOS, U = FOS.U, E = FOS.Engine, D = FOS.Data, t = (k, v) => FOS.t(k, v), esc = U.esc, S = () => FOS.Store.state, A = FOS.acts;
  FOS.addStrings({
    profT: ['Profile', 'Profil'], aboutYou: ['About you', 'Tentang anda'], nameL: ['Name', 'Nama'], ageL: ['Age', 'Umur'], heightL: ['Height (cm)', 'Tinggi (cm)'], weightL2: ['Weight (kg)', 'Berat (kg)'], targetL: ['Target weight (kg)', 'Berat sasaran (kg)'], bfL: ['Body fat % (estimate)', '% lemak badan (anggaran)'],
    goalL: ['Main goal', 'Matlamat utama'], goal2L: ['Secondary goal', 'Matlamat kedua'], expL2: ['Experience', 'Pengalaman'], locL: ['Training location', 'Lokasi latihan'],
    g_recomp: ['Body recomposition', 'Rekomposisi badan'], g_fatloss: ['Fat loss', 'Kurangkan lemak'], g_muscle: ['Build muscle', 'Bina otot'], g_strength: ['Strength', 'Kekuatan'], g_fitness: ['General fitness', 'Kecergasan am'], g_none: ['None', 'Tiada'],
    loc_home: ['Home gym', 'Gim rumah'], loc_gym: ['Commercial gym', 'Gim komersial'], loc_outdoor: ['Outdoor / minimal', 'Luar / minimum'],
    equipT: ['My equipment', 'Peralatan saya'], equipHint: ['Coach and library use this to pick exercises you can do.', 'Jurulatih dan pustaka guna ini untuk pilih latihan yang boleh anda buat.'],
    appT: ['App settings', 'Tetapan aplikasi'], langL: ['Language', 'Bahasa'], themeL: ['Theme', 'Tema'], th_dark: ['Dark', 'Gelap'], th_light: ['Light', 'Cerah'], th_auto: ['Auto', 'Auto'],
    soundL: ['Sounds', 'Bunyi'], vibL: ['Vibration', 'Getaran'], wakeL: ['Keep screen on during workouts', 'Kekalkan skrin hidup semasa latihan'], restL: ['Default rest (seconds)', 'Rehat lalai (saat)'], bkDays: ['Backup reminder every (days)', 'Peringatan sandaran setiap (hari)'],
    dataT: ['Your data', 'Data anda'], dataNote: ['All data lives on this device (localStorage + IndexedDB). Nothing is uploaded. Back up regularly, especially before clearing Safari data.', 'Semua data berada pada peranti ini (localStorage + IndexedDB). Tiada apa dimuat naik. Sandar secara berkala, terutama sebelum mengosongkan data Safari.'],
    expJson: ['Export backup (JSON)', 'Eksport sandaran (JSON)'], expJsonPh: ['Export backup + photos', 'Eksport sandaran + foto'], impJson: ['Import backup', 'Import sandaran'], expCsv: ['Export workouts (CSV)', 'Eksport latihan (CSV)'], expCardio: ['Export cardio (CSV)', 'Eksport kardio (CSV)'],
    lastBk: ['Last backup', 'Sandaran terakhir'], never: ['never', 'tiada'], impOk: ['Backup imported', 'Sandaran diimport'], impBad: ['That file is not a valid FITNESS OS backup', 'Fail itu bukan sandaran FITNESS OS yang sah'], impAsk: ['Importing replaces ALL current data on this device. Continue?', 'Import akan menggantikan SEMUA data semasa pada peranti ini. Teruskan?'],
    resetT: ['Reset all data', 'Set semula semua data'], resetMsg: ['This permanently deletes workouts, body data, photos and settings on this device. Type RESET to confirm. Export a backup first!', 'Ini memadam latihan, data badan, foto dan tetapan pada peranti ini secara kekal. Taip RESET untuk sahkan. Eksport sandaran dahulu!'], resetDone: ['Data reset', 'Data disetkan semula'],
    v1T: ['Imported V1 data', 'Data V1 diimport'], v1Note: ['Found {n} old V1 keys. Originals are kept untouched.', 'Dijumpai {n} kunci V1 lama. Asal dikekalkan tidak berubah.'], aboutT: ['About', 'Perihal'], aboutTxt: ['FITNESS OS V2 · offline-first · rule-based coach (no AI) · estimates only, not medical advice.', 'FITNESS OS V2 · luar talian dahulu · jurulatih berasaskan peraturan (bukan AI) · anggaran sahaja, bukan nasihat perubatan.'],
    profSaved: ['Saved', 'Disimpan'], notifT: ['Notifications', 'Pemberitahuan'], notifGo: ['Reminder settings', 'Tetapan peringatan'], pwaT: ['Install on iPhone', 'Pasang pada iPhone'], pwaTxt: ['Safari → Share → Add to Home Screen. Notifications on iOS only work for the installed app.', 'Safari → Kongsi → Tambah ke Skrin Utama. Pemberitahuan iOS hanya berfungsi untuk aplikasi yang dipasang.'], updApp: ['Check for update', 'Semak kemas kini'], updOk: ['You are on the latest version', 'Anda menggunakan versi terkini'], updReload: ['Update ready – reload', 'Kemas kini sedia – muat semula']
  });
  FOS.backup = {
    async exportJSON(photos) {
      const data = await E.exportAll(!!photos);
      FOS.download('fitness-os-backup-' + U.today() + '.json', JSON.stringify(data), 'application/json');
      S().settings.lastBackup = Date.now(); FOS.Store.save(true);
    }
  };
  const field = (k, l, type, v, extra) => `<div class="field"><label>${t(l)}</label><input type="${type}" name="${k}" ${type === 'number' ? 'inputmode="decimal" step="any"' : ''} value="${esc(v ?? '')}" ${extra || ''}></div>`;
  const sel = (k, l, opts, v, pre) => `<div class="field"><label>${t(l)}</label><select name="${k}">${opts.map(o => `<option value="${o}" ${o === v ? 'selected' : ''}>${t(pre + o)}</option>`).join('')}</select></div>`;
  const sw = (k, l, v) => `<div class="li"><div class="grow">${t(l)}</div><label class="sw"><input type="checkbox" ${v ? 'checked' : ''} data-chg="setFlag" data-k="${k}"><span></span></label></div>`;
  FOS.views.profile = {
    title: () => t('profT'), nav: 'profile', noMenu: false,
    render() {
      const s = S(), p = s.profile, st = s.settings, lb = st.lastBackup ? FOS.fmtDate(U.iso(new Date(st.lastBackup)), { day: 'numeric', month: 'short', year: 'numeric' }) : t('never');
      const legacyN = s.legacy && s.legacy.raw ? Object.keys(s.legacy.raw).length : 0;
      return `<div class="card"><h3>${t('aboutYou')}</h3><form data-submit="profSave">
        ${field('name', 'nameL', 'text', p.name, 'autocomplete="name"')}<div class="grid2">${field('age', 'ageL', 'number', p.age)}${field('height', 'heightL', 'number', p.height)}${field('weight', 'weightL2', 'number', p.weight)}${field('targetWeight', 'targetL', 'number', p.targetWeight)}</div>${field('bodyFat', 'bfL', 'number', p.bodyFat)}
        ${sel('goal', 'goalL', ['recomp', 'fatloss', 'muscle', 'strength', 'fitness'], p.goal, 'g_')}${sel('goal2', 'goal2L', ['none', 'fatloss', 'muscle', 'strength', 'fitness'], p.goal2 || 'none', 'g_')}
        ${sel('experience', 'expL2', ['beginner', 'int_beginner', 'intermediate', 'advanced'], p.experience, 'exp_')}${sel('location', 'locL', ['home', 'gym', 'outdoor'], p.location, 'loc_')}
        <button class="btn primary block lg">${t('save')}</button></form></div>
      <div class="card"><h3>${t('equipT')}</h3><p class="hint" style="margin-bottom:8px">${t('equipHint')}</p><div class="row wrap gap6">${Object.keys(D.EQUIPMENT).filter(k => k !== 'none').map(k => `<button class="chip ${s.equipment[k] ? 'on' : ''}" data-act="eqTog" data-k="${k}" aria-pressed="${!!s.equipment[k]}">${s.equipment[k] ? '✓ ' : ''}${FOS.eqName(k)}</button>`).join('')}</div></div>
      <div class="card"><h3>${t('appT')}</h3>
        <div class="field"><label>${t('langL')}</label><div class="seg"><button class="${st.lang === 'en' ? 'on' : ''}" data-act="setLang" data-v="en">English</button><button class="${st.lang === 'ms' ? 'on' : ''}" data-act="setLang" data-v="ms">Bahasa Melayu</button></div></div>
        <div class="field"><label>${t('themeL')}</label><div class="seg">${['dark', 'light', 'auto'].map(v => `<button class="${st.theme === v ? 'on' : ''}" data-act="setTheme" data-v="${v}">${t('th_' + v)}</button>`).join('')}</div></div>
        ${sw('sound', 'soundL', st.sound)}${sw('vibrate', 'vibL', st.vibrate)}${sw('wake', 'wakeL', st.wake)}
        <div class="grid2 mt12" style="margin-top:12px"><div class="field"><label>${t('restL')}</label><input type="number" inputmode="numeric" min="10" max="600" value="${st.defaultRest}" data-chg="setNum" data-k="defaultRest"></div><div class="field"><label>${t('bkDays')}</label><input type="number" inputmode="numeric" min="1" max="90" value="${st.backupDays}" data-chg="setNum" data-k="backupDays"></div></div>
        <a class="btn block" href="#/schedule">${FOS.icon('bell')} ${t('notifGo')}</a></div>
      <div class="card"><h3>${t('dataT')}</h3><p class="hint" style="margin-bottom:10px">${t('dataNote')}</p><div class="sm" style="margin-bottom:10px">${t('lastBk')}: <b>${lb}</b></div>
        <div class="col" style="display:grid;gap:8px"><button class="btn primary" data-act="bkExport">${FOS.icon('dl')} ${t('expJson')}</button><button class="btn" data-act="bkExportPh">${FOS.icon('dl')} ${t('expJsonPh')}</button>
        <label class="btn" style="cursor:pointer">${FOS.icon('ul')} ${t('impJson')}<input type="file" accept="application/json,.json" hidden data-chg="bkImport"></label>
        <button class="btn" data-act="csvW">${FOS.icon('dl')} ${t('expCsv')}</button><button class="btn" data-act="csvC">${FOS.icon('dl')} ${t('expCardio')}</button><button class="btn danger" data-act="resetAll">${FOS.icon('trash')} ${t('resetT')}</button></div>
        ${legacyN ? `<p class="hint mt8">${t('v1T')}: ${t('v1Note', { n: legacyN })}</p>` : ''}</div>
      <div class="card flat"><h3>${t('pwaT')}</h3><p class="sm muted">${t('pwaTxt')}</p><div class="row sp mt12" style="margin-top:12px"><span class="xs muted">${t('aboutTxt')}</span></div><button class="btn sm mt8" style="margin-top:8px" data-act="swUpdate">${t('updApp')}</button></div>`;
    }
  };
  A.profSave = f => {
    const v = FOS.form(f), p = S().profile;
    ['name', 'goal', 'experience', 'location'].forEach(k => (p[k] = v[k]));
    p.goal2 = v.goal2 === 'none' ? '' : v.goal2;
    [['age', 10, 100], ['height', 100, 250], ['weight', 20, 400], ['targetWeight', 20, 400], ['bodyFat', 3, 70]].forEach(([k, lo, hi]) => { if (v[k] != null && v[k] >= lo && v[k] <= hi) p[k] = v[k]; });
    FOS.Store.save(true); FOS.toast(t('profSaved'));
  };
  A.eqTog = el => { const e = S().equipment; e[el.dataset.k] = !e[el.dataset.k]; FOS.Store.save(); FOS.rerender(); };
  A.setLang = el => { S().settings.lang = el.dataset.v; FOS.Store.save(true); FOS.applyPrefs(); FOS.render(true); };
  A.setTheme = el => { S().settings.theme = el.dataset.v; FOS.Store.save(true); FOS.applyPrefs(); FOS.rerender(); };
  A.setFlag = el => { S().settings[el.dataset.k] = el.checked; FOS.Store.save(); if (el.dataset.k === 'sound' && el.checked) { FOS.audioUnlock(); FOS.beep(1); } };
  A.setNum = el => { const v = U.num(el.value), k = el.dataset.k; if (v >= +el.min && v <= +el.max) { S().settings[k] = Math.round(v); FOS.Store.save(); } };
  A.bkExport = async () => { await FOS.backup.exportJSON(false); FOS.rerender(); };
  A.bkExportPh = async () => { await FOS.backup.exportJSON(true); FOS.rerender(); };
  A.csvW = () => FOS.download('fitness-os-workouts-' + U.today() + '.csv', E.toCSV(), 'text/csv');
  A.csvC = () => FOS.download('fitness-os-cardio-' + U.today() + '.csv', E.cardioCSV(), 'text/csv');
  A.bkImport = async el => {
    const f = el.files && el.files[0]; if (!f) return;
    let obj; try { obj = JSON.parse(await f.text()); if (!obj || (obj.app !== 'fitness-os' && !obj.state)) throw 0; } catch (e) { el.value = ''; return FOS.toast(t('impBad')); }
    if (!(await FOS.confirm({ title: t('impJson'), msg: t('impAsk'), ok: t('impJson'), danger: true }))) { el.value = ''; return; }
    try { await E.importAll(obj); FOS.applyPrefs(); FOS.toast(t('impOk')); FOS.go('home'); FOS.render(); } catch (e) { FOS.toast(t('impBad')); }
  };
  A.resetAll = async () => {
    if (!(await FOS.confirm({ title: t('resetT'), msg: t('resetMsg'), ok: t('resetT'), danger: true, input: true, expect: 'RESET' }))) return;
    FOS.Store.reset(); try { await FOS.Photos.clear(); } catch (e) {}
    FOS.applyPrefs(); FOS.toast(t('resetDone')); FOS.go('home'); FOS.render();
  };
  A.swUpdate = async () => {
    try { const r = FOS.swReg || (navigator.serviceWorker && await navigator.serviceWorker.getRegistration()); if (!r) return FOS.toast(t('updOk')); await r.update(); if (r.waiting) { r.waiting.postMessage({ type: 'SKIP_WAITING' }); FOS.toast(t('updReload')); setTimeout(() => location.reload(), 600); } else FOS.toast(t('updOk')); } catch (e) { FOS.toast(t('updOk')); }
  };
})(window);
