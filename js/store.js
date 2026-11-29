/* FITNESS OS V2 — state, persistence, V1 migration, photo storage (IndexedDB) */
(function (G) {
  'use strict';
  const FOS = (G.FOS = G.FOS || {});
  const KEY = 'fitnessos.v2';
  const U = (FOS.U = FOS.U || {});

  U.uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  const p2 = n => String(n).padStart(2, '0');
  U.iso = d => `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`;
  U.today = () => U.iso(new Date());
  U.parse = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  U.addDays = (s, n) => { const d = U.parse(s); d.setDate(d.getDate() + n); return U.iso(d); };
  U.dow = s => (U.parse(s).getDay() + 6) % 7; // Monday = 0
  U.weekStart = s => U.addDays(s, -U.dow(s));
  U.daysBetween = (a, b) => Math.round((U.parse(b) - U.parse(a)) / 864e5);
  U.round = (n, d = 1) => { const f = Math.pow(10, d); return Math.round(n * f) / f; };
  U.esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  U.clone = o => JSON.parse(JSON.stringify(o));
  U.fmtDur = sec => { sec = Math.max(0, Math.round(sec)); const h = Math.floor(sec / 3600), m = Math.floor(sec % 3600 / 60), s = sec % 60; return h ? `${h}:${p2(m)}:${p2(s)}` : `${m}:${p2(s)}`; };
  U.num = (v, d = 0) => { const n = parseFloat(String(v).replace(',', '.')); return isFinite(n) ? n : d; };

  function defaults() {
    const eq = {}; ['dumbbell', 'barbell', 'plates', 'bench', 'cable', 'treadmill', 'bike', 'kettlebell', 'legmachine', 'pullup'].forEach(k => (eq[k] = true));
    return {
      v: 2, created: Date.now(),
      profile: { name: '', age: 26, height: 170, weight: 74, targetWeight: 68, bodyFat: 30, goal: 'recomp', goal2: 'fatloss', physique: 'lean', experience: 'int_beginner', location: 'home' },
      equipment: eq,
      settings: { lang: 'en', theme: 'dark', sound: true, vibrate: true, wake: true, defaultRest: 90, backupDays: 14, lastBackup: null, mafAdj: 0, hrMax: null, zones: null,
        notif: { enabled: false, lead: 30, inApp: true, audio: true, vibrate: true, snooze: 10 } },
      favorites: [], recent: [], templates: [], builderDraft: null,
      coach: { mode: 'recommend', days: 4, intensity: 'normal', plan: null },
      schedule: [], oneOffs: [], reminderLog: {},
      sessions: [], live: null, cardio: [], body: [],
      nutrition: { targets: { cal: 1900, protein: 130, carbs: 190, fat: 60, water: 2500 }, log: {}, water: {}, foods: [], meals: [] },
      recovery: [], customExercises: [], legacy: null
    };
  }

  const S = { state: null, listeners: [], _t: 0 };
  FOS.Store = S;

  function merge(base, inc) {
    if (Array.isArray(base) || base === null || typeof base !== 'object') return inc === undefined ? base : inc;
    const out = {};
    Object.keys(base).forEach(k => { out[k] = inc && inc[k] !== undefined ? (typeof base[k] === 'object' && !Array.isArray(base[k]) && base[k] !== null ? merge(base[k], inc[k]) : inc[k]) : base[k]; });
    if (inc) Object.keys(inc).forEach(k => { if (!(k in out)) out[k] = inc[k]; });
    return out;
  }

  S.load = function () {
    let raw = null;
    try { raw = localStorage.getItem(KEY); } catch (e) {}
    if (raw) {
      try { S.state = merge(defaults(), JSON.parse(raw)); }
      catch (e) { try { localStorage.setItem(KEY + '.corrupt', raw); } catch (e2) {} S.state = defaults(); }
    } else {
      S.state = defaults();
      migrateV1(S.state);
      S.save(true);
    }
    return S.state;
  };
  S.save = function (now) {
    clearTimeout(S._t);
    const go = () => { try { localStorage.setItem(KEY, JSON.stringify(S.state)); S.saveError = false; } catch (e) { S.saveError = true; console.warn('save failed', e); } };
    if (now) go(); else S._t = setTimeout(go, 120);
  };
  S.flush = () => S.save(true);
  S.update = function (fn) { fn(S.state); S.save(); };
  S.reset = function () {
    try { Object.keys(localStorage).filter(k => k.startsWith('fitnessos.')).forEach(k => localStorage.removeItem(k)); } catch (e) {}
    S.state = defaults(); S.save(true);
    return Photos.clear();
  };

  /* ---------- V1 migration ----------
   * V1's storage schema is not known to this build, so migration is best-effort and non-destructive:
   * every V1 localStorage key is copied raw into state.legacy and never deleted, and recognisable
   * profile / weight / workout records are mapped into V2 structures.
   */
  function migrateV1(st) {
    let found = {};
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (!k || k.startsWith('fitnessos.v2')) continue;
        if (/fitness|fos|workout|training|gym/i.test(k)) found[k] = localStorage.getItem(k);
      }
    } catch (e) { return; }
    const keys = Object.keys(found);
    if (!keys.length) return;
    st.legacy = { importedAt: Date.now(), keys: found };
    const mapped = { sessions: 0, body: 0, profile: false };
    keys.forEach(k => {
      let v; try { v = JSON.parse(found[k]); } catch (e) { return; }
      const roots = [v];
      if (v && typeof v === 'object' && !Array.isArray(v)) Object.keys(v).forEach(kk => roots.push(v[kk]));
      roots.forEach(r => {
        if (r && !Array.isArray(r) && typeof r === 'object' && ('height' in r || 'weight' in r || 'age' in r) && !('exercises' in r)) {
          if (+r.age > 10 && +r.age < 100) st.profile.age = +r.age;
          if (+r.height > 100 && +r.height < 250) st.profile.height = +r.height;
          if (+r.weight > 25 && +r.weight < 300) st.profile.weight = +r.weight;
          if (r.name && typeof r.name === 'string') st.profile.name = r.name;
          mapped.profile = true;
        }
        if (Array.isArray(r)) r.forEach(item => {
          if (!item || typeof item !== 'object') return;
          const date = String(item.date || item.day || item.createdAt || '').slice(0, 10);
          if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return;
          if (('weight' in item || 'kg' in item) && !('exercises' in item) && !('sets' in item)) {
            const w = +(item.weight ?? item.kg);
            if (w > 25 && w < 300) { st.body.push({ id: U.uid(), date, weight: w, legacy: true }); mapped.body++; }
          } else if (Array.isArray(item.exercises)) {
            const ex = item.exercises.map(e => {
              const sets = Array.isArray(e.sets) ? e.sets.map(s => ({ type: 'work', weight: +s.weight || +s.kg || 0, reps: +s.reps || 0, done: true })) : [];
              return { exId: 'legacy:' + String(e.name || e.id || 'exercise'), name: String(e.name || e.id || 'Exercise'), sets };
            });
            st.sessions.push({ id: U.uid(), date, name: String(item.name || item.title || 'V1 workout'), durationSec: (+item.duration || 0) * 60, exercises: ex, legacy: true });
            mapped.sessions++;
          }
        });
      });
    });
    st.legacy.mapped = mapped;
    st.body.sort((a, b) => a.date.localeCompare(b.date));
    st.sessions.sort((a, b) => a.date.localeCompare(b.date));
  }

  /* ---------- Photos in IndexedDB ---------- */
  const Photos = (FOS.Photos = {
    db: null,
    open() {
      if (Photos.db) return Promise.resolve(Photos.db);
      return new Promise((res, rej) => {
        if (!G.indexedDB) return rej(new Error('no idb'));
        const r = indexedDB.open('fitnessos-photos', 1);
        r.onupgradeneeded = () => r.result.createObjectStore('p');
        r.onsuccess = () => { Photos.db = r.result; res(r.result); };
        r.onerror = () => rej(r.error);
      });
    },
    tx(mode, fn) { return Photos.open().then(db => new Promise((res, rej) => { const t = db.transaction('p', mode); const st = t.objectStore('p'); const rq = fn(st); t.oncomplete = () => res(rq && rq.result); t.onerror = () => rej(t.error); })); },
    put(id, dataUrl) { return Photos.tx('readwrite', s => s.put(dataUrl, id)); },
    get(id) { return Photos.tx('readonly', s => s.get(id)).catch(() => null); },
    del(id) { return Photos.tx('readwrite', s => s.delete(id)).catch(() => null); },
    all() { return Photos.open().then(db => new Promise(res => { const out = {}; const t = db.transaction('p'); const c = t.objectStore('p').openCursor(); c.onsuccess = () => { const cur = c.result; if (cur) { out[cur.key] = cur.value; cur.continue(); } }; t.oncomplete = () => res(out); t.onerror = () => res(out); })).catch(() => ({})); },
    clear() { return Photos.tx('readwrite', s => s.clear()).catch(() => null); },
    resize(file, max = 900) {
      return new Promise((res, rej) => {
        const url = URL.createObjectURL(file); const img = new Image();
        img.onload = () => { const k = Math.min(1, max / Math.max(img.width, img.height)); const c = document.createElement('canvas'); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(url); res(c.toDataURL('image/jpeg', 0.82)); };
        img.onerror = () => { URL.revokeObjectURL(url); rej(new Error('bad image')); };
        img.src = url;
      });
    }
  });

  S.defaults = defaults;
  S.merge = merge;
})(window);
