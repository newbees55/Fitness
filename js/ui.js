/* FITNESS OS V2 — UI core: router, events, sheets, dialogs, charts, drag & drop, audio, notifications */
(function (G) {
  'use strict';
  const FOS = (G.FOS = G.FOS || {});
  const U = FOS.U, t = (k, v) => FOS.t(k, v);
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  FOS.$ = $; FOS.$$ = $$;
  FOS.views = {}; FOS.acts = {}; FOS.ui = { lib: { q: '', muscle: '', equip: '', diff: '', type: '', fav: false, recent: false, avail: false }, tab: {} };

  /* ---------- icons ---------- */
  const P = {
    home: '<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
    workout: '<path d="M6.5 6.5v11M17.5 6.5v11M3.5 9v6M20.5 9v6M6.5 12h11"/>',
    library: '<path d="M4 5a2 2 0 012-2h13v16H6a2 2 0 00-2 2z"/><path d="M4 19V5"/><path d="M9 7h6"/>',
    progress: '<path d="M3 20h18"/><path d="M5 16l4-5 4 3 6-8"/><path d="M15 6h4v4"/>',
    profile: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
    plus: '<path d="M12 5v14M5 12h14"/>', minus: '<path d="M5 12h14"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>', check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    play: '<path d="M7 4l13 8-13 8z" fill="currentColor"/>', pause: '<path d="M8 4v16M16 4v16" stroke-width="3.2"/>',
    chev: '<path d="M9 6l6 6-6 6"/>', left: '<path d="M15 6l-6 6 6 6"/>', down: '<path d="M6 9l6 6 6-6"/>', up: '<path d="M6 15l6-6 6 6"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>', star: '<path d="M12 3l2.7 5.8 6.3.7-4.7 4.3 1.3 6.2L12 17l-5.6 3 1.3-6.2L3 9.5l6.3-.7z"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', flame: '<path d="M12 3c1 4 5 5 5 10a5 5 0 01-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3 0-6 1-9z"/>',
    body: '<circle cx="12" cy="5" r="2.5"/><path d="M12 8v6M7 10l5-2 5 2M9 21l3-7 3 7"/>', cal: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    bell: '<path d="M6 16V11a6 6 0 0112 0v5l2 2H4z"/><path d="M10 21h4"/>', timer: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2M9 2h6"/>',
    trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>', copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 00-2-2H6a2 2 0 00-2 2v8a2 2 0 002 2h2"/>',
    edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/>', drag: '<circle cx="9" cy="6" r="1.4"/><circle cx="15" cy="6" r="1.4"/><circle cx="9" cy="12" r="1.4"/><circle cx="15" cy="12" r="1.4"/><circle cx="9" cy="18" r="1.4"/><circle cx="15" cy="18" r="1.4"/>',
    heart: '<path d="M12 20s-7-4.5-9-9a5 5 0 019-3 5 5 0 019 3c-2 4.5-9 9-9 9z"/>', fork: '<path d="M7 3v8a2 2 0 002 2v8M11 3v8M7 3v5M11 8a2 2 0 01-2 2"/><path d="M17 3c-2 2-2 6 0 8v10"/>',
    moon: '<path d="M20 14A8 8 0 019.5 3.5 8 8 0 1020 14z"/>', zap: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>', skip: '<path d="M5 5l10 7-10 7zM19 5v14"/>', prev: '<path d="M19 5L9 12l10 7zM5 5v14"/>',
    run: '<circle cx="14" cy="4" r="2"/><path d="M10 21l2-5-3-3 2-4 3 2 3 1M7 12l2-3"/>', dl: '<path d="M12 3v12M7 11l5 5 5-5M5 21h14"/>', ul: '<path d="M12 17V5M7 9l5-5 5 5M5 21h14"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>', camera: '<path d="M4 8h3l2-3h6l2 3h3v12H4z"/><circle cx="12" cy="13.5" r="3.5"/>', share: '<path d="M12 3v12M8 7l4-4 4 4M5 13v8h14v-8"/>'
  };
  FOS.icon = (n, cls) => `<svg class="ic ${cls || ''}" viewBox="0 0 24 24" aria-hidden="true">${P[n] || ''}</svg>`;
  const NAV = [['home', 'home'], ['workout', 'workout'], ['library', 'library'], ['progress', 'progress'], ['profile', 'profile']];

  /* ---------- router ---------- */
  let cur = null, curArgs = [], curName = '';
  FOS.route = () => { const h = location.hash.replace(/^#\/?/, ''); const parts = h.split('?')[0].split('/').filter(Boolean).map(decodeURIComponent); return { name: parts[0] || 'home', args: parts.slice(1) }; };
  FOS.go = (p, replace) => { const h = '#/' + p; if (replace) location.replace(h); else location.hash = h; };
  FOS.back = () => { if (history.length > 1) history.back(); else FOS.go('home'); };
  FOS.render = function (keepScroll) {
    const { name, args } = FOS.route();
    const v = FOS.views[name] || FOS.views.home;
    const same = name === curName && args.join('/') === curArgs.join('/');
    if (cur && cur.unmount && !(keepScroll && same)) { try { cur.unmount(); } catch (e) {} }
    else if (cur && cur.unmount) { try { cur.unmount(); } catch (e) {} }
    cur = v; curName = name; curArgs = args;
    const y = keepScroll ? window.scrollY : 0;
    const main = $('#view');
    let html = '';
    try { html = v.render(args) || ''; } catch (e) { console.error(e); html = `<div class="card"><h3>Something went wrong</h3><p class="muted sm">${U.esc(e.message)}</p></div>`; }
    main.innerHTML = `<div class="view">${html}</div>`;
    const title = typeof v.title === 'function' ? v.title(args) : t(v.title || name);
    const sub = v.sub ? v.sub(args) : '';
    const primary = NAV.some(n => n[0] === name);
    $('#top').innerHTML = `${((!primary) || (v.back && v.back(args))) && !v.noBack ? `<button class="ic-btn" data-act="back" aria-label="${t('back')}">${FOS.icon('left')}</button>` : ''}<div class="ttl">${U.esc(title)}${sub ? `<span class="sub">${U.esc(sub)}</span>` : ''}</div>${v.actions ? v.actions(args) : ''}${v.noMenu ? '' : `<button class="ic-btn" data-act="openMenu" aria-label="${t('more')}">${FOS.icon('grid')}</button>`}`;
    $('#top').style.display = v.hideTop ? 'none' : '';
    document.body.classList.toggle('nonav', !!v.nonav);
    const navKey = v.nav || name;
    $('#nav .in').innerHTML = NAV.map(([k, ic]) => `<a href="#/${k}" class="${navKey === k ? 'on' : ''}" ${navKey === k ? 'aria-current="page"' : ''}>${FOS.icon(ic)}<span>${t(k)}</span></a>`).join('');
    document.title = (title ? title + ' · ' : '') + 'FITNESS OS';
    window.scrollTo(0, y);
    try { v.mount && v.mount(main, args); } catch (e) { console.error(e); }
  };
  FOS.rerender = () => FOS.render(true);

  /* ---------- events ---------- */
  document.addEventListener('click', e => {
    const el = e.target.closest('[data-act]'); if (!el) return;
    const f = FOS.acts[el.dataset.act];
    if (f) { if (el.tagName !== 'LABEL') e.preventDefault(); FOS.audioUnlock(); f(el, e); }
  });
  document.addEventListener('change', e => { const el = e.target.closest('[data-chg]'); if (el && FOS.acts[el.dataset.chg]) FOS.acts[el.dataset.chg](el, e); });
  document.addEventListener('input', e => { const el = e.target.closest('[data-inp]'); if (el && FOS.acts[el.dataset.inp]) FOS.acts[el.dataset.inp](el, e); });
  document.addEventListener('submit', e => { const f = e.target.closest('form[data-submit]'); if (f) { e.preventDefault(); if (FOS.acts[f.dataset.submit]) FOS.acts[f.dataset.submit](f, e); } });
  window.addEventListener('hashchange', () => { FOS.sheet.close(true); FOS.render(); });
  FOS.acts.back = () => FOS.back();
  FOS.acts.sheetClose = () => FOS.sheet.close();
  FOS.acts.go = el => FOS.go(el.dataset.to);

  FOS.form = f => {
    const o = {};
    $$('[name]', f).forEach(i => {
      if (i.type === 'checkbox') o[i.name] = i.checked;
      else if (i.type === 'number') o[i.name] = i.value === '' ? null : U.num(i.value);
      else o[i.name] = i.value;
    });
    return o;
  };

  /* ---------- sheets / dialogs / toast ---------- */
  const sheet = (FOS.sheet = {
    open(html, o) {
      if (html && typeof html === 'object') { o = html; html = o.html || ''; }
      o = o || {};
      const w = $('#sheetwrap');
      w.innerHTML = `<div class="bd" data-act="sheetClose"></div><div class="sh ${o.full ? 'full' : ''}" role="dialog" aria-modal="true"><div class="grab"></div><div class="hd"><h2>${U.esc(o.title || '')}</h2><button class="ic-btn" data-act="sheetClose" aria-label="${t('close')}">${FOS.icon('x')}</button></div><div class="bd2">${html}</div></div>`;
      w.classList.add('open'); sheet.onClose = o.onClose || null; sheet.opts = o;
      document.body.style.overflow = 'hidden';
      if (o.onMount) o.onMount($('.bd2', w));
    },
    set(html, keepScroll) { const b = $('#sheetwrap .bd2'); if (!b) return; const y = b.scrollTop; b.innerHTML = html; if (keepScroll) b.scrollTop = y; if (sheet.opts && sheet.opts.onMount) sheet.opts.onMount(b); },
    close(silent) {
      const w = $('#sheetwrap'); if (!w.classList.contains('open')) return;
      w.classList.remove('open'); w.innerHTML = ''; document.body.style.overflow = '';
      const f = sheet.onClose; sheet.onClose = null; sheet.opts = null; if (f && !silent) f();
    },
    isOpen: () => $('#sheetwrap').classList.contains('open'),
    body: () => $('#sheetwrap .bd2')
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { if ($('#dlgwrap').classList.contains('open')) FOS.dlgResolve && FOS.dlgResolve(false); else sheet.close(); } });

  FOS.confirm = function (o) {
    return new Promise(res => {
      const w = $('#dlgwrap');
      w.innerHTML = `<div class="dlg" role="alertdialog" aria-modal="true"><h3>${U.esc(o.title || t('areYouSure'))}</h3><p class="muted sm">${o.msgHtml || U.esc(o.msg || '')}</p>${o.input ? `<input type="text" id="dlgIn" class="mt12" placeholder="${U.esc(o.input)}" autocomplete="off">` : ''}<div class="row mt16"><button class="btn grow" data-r="0">${U.esc(o.cancel || t('cancel'))}</button><button class="btn ${o.danger ? 'danger' : 'primary'} grow" data-r="1" ${o.input ? 'disabled' : ''}>${U.esc(o.ok || t('confirm'))}</button></div></div>`;
      w.classList.add('open');
      const done = v => { w.classList.remove('open'); w.innerHTML = ''; FOS.dlgResolve = null; res(v); };
      FOS.dlgResolve = done;
      $$('[data-r]', w).forEach(b => (b.onclick = () => done(b.dataset.r === '1')));
      if (o.input) { const inp = $('#dlgIn', w); inp.oninput = () => { $('[data-r="1"]', w).disabled = inp.value.trim().toUpperCase() !== String(o.expect || '').toUpperCase(); }; }
    });
  };
  let toastT = 0;
  FOS.toast = function (msg, o) {
    o = o || {};
    const el = $('#toast');
    el.innerHTML = `<span>${U.esc(msg)}</span>${o.action ? `<button>${U.esc(o.action)}</button>` : ''}`;
    el.classList.add('show');
    if (o.action) el.querySelector('button').onclick = () => { el.classList.remove('show'); o.fn && o.fn(); };
    clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('show'), o.ms || (o.action ? 5000 : 2200));
  };

  /* ---------- audio, vibration, wake lock, notifications ---------- */
  let ac = null;
  FOS.audioUnlock = () => { try { if (!ac) ac = new (G.AudioContext || G.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); } catch (e) {} };
  FOS.beep = (n, force) => {
    const s = FOS.Store.state.settings; if (!s.sound && !force) return;
    try { FOS.audioUnlock(); if (!ac) return; n = n || 1; for (let i = 0; i < n; i++) { const o = ac.createOscillator(), g = ac.createGain(); o.type = 'sine'; o.frequency.value = i === n - 1 && n > 1 ? 1175 : 880; const t0 = ac.currentTime + i * 0.22; g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(0.3, t0 + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.18); o.connect(g); g.connect(ac.destination); o.start(t0); o.stop(t0 + 0.2); } } catch (e) {}
  };
  FOS.vibrate = (p, force) => { try { if ((FOS.Store.state.settings.vibrate || force) && navigator.vibrate) navigator.vibrate(p || 80); } catch (e) {} };
  let wl = null;
  FOS.wake = async on => { try { if (on && 'wakeLock' in navigator && FOS.Store.state.settings.wake) wl = await navigator.wakeLock.request('screen'); else if (wl) { await wl.release(); wl = null; } } catch (e) {} };
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && FOS.live && FOS.live.active) FOS.wake(true); if (document.visibilityState === 'hidden') FOS.Store.flush(); });
  FOS.notify = async (title, body, tag) => {
    try {
      if (!('Notification' in G) || Notification.permission !== 'granted') return false;
      const reg = FOS.swReg || (navigator.serviceWorker && await navigator.serviceWorker.getRegistration());
      if (reg && reg.showNotification) await reg.showNotification(title, { body, tag: tag || 'fos', icon: 'icons/icon-192.png', badge: 'icons/icon-192.png', vibrate: [100, 50, 100] });
      else new Notification(title, { body, tag: tag || 'fos', icon: 'icons/icon-192.png' });
      return true;
    } catch (e) { return false; }
  };
  FOS.download = (name, text, type) => {
    const blob = new Blob([text], { type: type || 'text/plain' }); const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = name; document.body.appendChild(a); a.click();
    setTimeout(() => { URL.revokeObjectURL(url); a.remove(); }, 1500);
  };

  /* ---------- charts (SVG, no dependencies) ---------- */
  const COLORS = ['var(--accent-t)', 'var(--blue)', 'var(--warn)', 'var(--violet)'];
  FOS.COLORS = COLORS;
  const niceTicks = (lo, hi, n) => { if (hi === lo) { hi = lo + 1; lo = lo - 1; } const step = (hi - lo) / n; return Array.from({ length: n + 1 }, (_, i) => lo + step * i); };
  FOS.chart = {
    line(series, o) {
      o = o || {}; const Wd = 340, H = o.h || 170, L = 34, R = 10, T = 12, B = 22;
      const pts = series.flatMap(s => s.pts); if (!pts.length) return `<div class="empty sm">${t('noData')}</div>`;
      let xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
      let x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
      const padY = (y1 - y0) * 0.15 || Math.max(1, Math.abs(y1) * 0.05); y0 = o.zero ? 0 : y0 - padY; y1 += padY;
      if (x0 === x1) { x0 -= 1; x1 += 1; }
      const X = x => L + (x - x0) / (x1 - x0) * (Wd - L - R), Y = y => T + (1 - (y - y0) / (y1 - y0)) * (H - T - B);
      const fmt = o.yfmt || (v => (Math.abs(v) >= 100 ? Math.round(v) : U.round(v, 1)));
      let s = `<svg class="chart" viewBox="0 0 ${Wd} ${H}" role="img" aria-label="${U.esc(o.label || '')}">`;
      niceTicks(y0, y1, 3).forEach(v => { s += `<line class="grid" x1="${L}" x2="${Wd - R}" y1="${Y(v)}" y2="${Y(v)}"/><text x="${L - 5}" y="${Y(v) + 3}" text-anchor="end">${fmt(v)}</text>`; });
      const xf = o.xfmt || (x => x);
      s += `<text x="${L}" y="${H - 5}" text-anchor="start">${xf(x0)}</text><text x="${Wd - R}" y="${H - 5}" text-anchor="end">${xf(x1)}</text>`;
      series.forEach((se, i) => {
        const c = se.color || COLORS[i % COLORS.length], p = se.pts.slice().sort((a, b) => a[0] - b[0]);
        if (p.length > 1) { s += `<path d="${p.map((q, j) => (j ? 'L' : 'M') + X(q[0]).toFixed(1) + ' ' + Y(q[1]).toFixed(1)).join('')}" fill="none" stroke="${c}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>`; if (i === 0 && series.length === 1) s += `<path d="M${X(p[0][0]).toFixed(1)} ${H - B}${p.map(q => 'L' + X(q[0]).toFixed(1) + ' ' + Y(q[1]).toFixed(1)).join('')}L${X(p[p.length - 1][0]).toFixed(1)} ${H - B}Z" fill="${c}" opacity=".10"/>`; }
        p.forEach((q, j) => { s += `<circle cx="${X(q[0]).toFixed(1)}" cy="${Y(q[1]).toFixed(1)}" r="${p.length > 40 ? 0 : 3.2}" fill="${c}"><title>${xf(q[0])}: ${fmt(q[1])}${o.unit || ''}</title></circle>`; });
        const last = p[p.length - 1]; s += `<text x="${Math.min(Wd - R, X(last[0]) + 2)}" y="${Y(last[1]) - 8}" text-anchor="end" style="fill:${c};font-weight:700">${fmt(last[1])}</text>`;
      });
      s += '</svg>';
      if (series.length > 1 || series[0].name) s += `<div class="legend">${series.map((se, i) => `<span><i style="background:${se.color || COLORS[i % COLORS.length]}"></i>${U.esc(se.name || '')}</span>`).join('')}</div>`;
      return s;
    },
    bars(items, o) {
      o = o || {}; const Wd = 340, H = o.h || 150, L = 30, R = 6, T = 14, B = 22;
      if (!items.length || items.every(i => !i.value)) return `<div class="empty sm">${t('noData')}</div>`;
      const max = Math.max(...items.map(i => i.value), o.min || 1), n = items.length, bw = (Wd - L - R) / n;
      const Y = v => T + (1 - v / max) * (H - T - B);
      let s = `<svg class="chart" viewBox="0 0 ${Wd} ${H}" role="img" aria-label="${U.esc(o.label || '')}">`;
      niceTicks(0, max, 3).forEach(v => { s += `<line class="grid" x1="${L}" x2="${Wd - R}" y1="${Y(v)}" y2="${Y(v)}"/><text x="${L - 5}" y="${Y(v) + 3}" text-anchor="end">${v >= 100 ? Math.round(v) : U.round(v, 1)}</text>`; });
      items.forEach((it, i) => {
        const x = L + i * bw + bw * 0.18, w = bw * 0.64, y = Y(it.value);
        s += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${Math.max(0, H - B - y).toFixed(1)}" rx="4" fill="${it.color || o.color || 'var(--accent-t)'}" opacity="${it.value ? 1 : .25}"><title>${U.esc(it.label)}: ${it.value}${o.unit || ''}</title></rect>`;
        if (n <= 12) s += `<text x="${(x + w / 2).toFixed(1)}" y="${H - 6}" text-anchor="middle">${U.esc(it.label)}</text>`;
        if (n <= 8 && it.value) s += `<text x="${(x + w / 2).toFixed(1)}" y="${(y - 4).toFixed(1)}" text-anchor="middle" style="fill:var(--text);font-weight:700">${it.value >= 100 ? Math.round(it.value) : U.round(it.value, 1)}</text>`;
      });
      return s + '</svg>';
    },
    hbars(items, o) {
      o = o || {}; const max = Math.max(...items.map(i => i.value), 1);
      return items.map(i => `<div class="row" style="margin-bottom:9px"><div class="sm" style="width:92px;flex:none;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${U.esc(i.label)}</div><div class="bar grow"><i style="width:${Math.max(2, i.value / max * 100)}%;${i.color ? 'background:' + i.color : ''}"></i></div><div class="sm num b" style="width:44px;text-align:right">${U.round(i.value, 1)}${o.unit || ''}</div></div>`).join('');
    },
    ring(pct, size, label, sub, color) {
      size = size || 96; const r = size / 2 - 8, c = 2 * Math.PI * r, p = Math.max(0, Math.min(1, pct));
      return `<div class="ring" style="width:${size}px;height:${size}px"><svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}"><circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="var(--surface3)" stroke-width="8"/><circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${color || 'var(--accent)'}" stroke-width="8" stroke-linecap="round" stroke-dasharray="${(c * p).toFixed(1)} ${c.toFixed(1)}" transform="rotate(-90 ${size / 2} ${size / 2})"/></svg><div class="c"><div class="b num" style="font-size:${size > 90 ? 20 : 15}px">${label}</div>${sub ? `<div class="xs muted">${sub}</div>` : ''}</div></div>`;
    }
  };

  /* ---------- drag & drop (pointer events: works with touch) ---------- */
  // Reorder inside one container.
  FOS.sortable = function (container, o) {
    if (!container) return;
    container.addEventListener('pointerdown', e => {
      const handle = e.target.closest(o.handle || '.drag-handle'); if (!handle) return;
      const item = handle.closest(o.item); if (!item || !container.contains(item)) return;
      e.preventDefault();
      const items = () => $$(o.item, container).filter(x => x.parentElement === container || container.contains(x));
      const list = items(), from = list.indexOf(item);
      const rects = list.map(x => x.getBoundingClientRect());
      const startY = e.clientY; let to = from;
      item.classList.add('dragging'); handle.setPointerCapture(e.pointerId);
      const move = ev => {
        const dy = ev.clientY - startY; item.style.transform = `translateY(${dy}px)`;
        const center = rects[from].top + rects[from].height / 2 + dy;
        to = 0; rects.forEach((r, i) => { if (i !== from && center > r.top + r.height / 2) to = i + (i < from ? 1 : 0) - (i > from ? 0 : 0); });
        let idx = 0; rects.forEach((r, i) => { if (i !== from && center > r.top + r.height / 2) idx++; });
        to = idx;
        list.forEach((x, i) => { if (i === from) return; let sh = 0; if (from < to && i > from && i <= to) sh = -rects[from].height - 10; if (from > to && i < from && i >= to) sh = rects[from].height + 10; x.style.transition = 'transform .15s'; x.style.transform = sh ? `translateY(${sh}px)` : ''; });
        const edge = 70; if (ev.clientY < edge) window.scrollBy(0, -8); else if (ev.clientY > innerHeight - edge) window.scrollBy(0, 8);
      };
      const up = () => {
        handle.removeEventListener('pointermove', move); handle.removeEventListener('pointerup', up); handle.removeEventListener('pointercancel', up);
        list.forEach(x => { x.style.transform = ''; x.style.transition = ''; }); item.classList.remove('dragging');
        if (to !== from) o.onEnd(from, to);
      };
      handle.addEventListener('pointermove', move); handle.addEventListener('pointerup', up); handle.addEventListener('pointercancel', up);
    });
  };
  // Drag an item onto target containers (e.g. workout chip -> day card).
  FOS.dragDrop = function (root, o) {
    if (!root) return;
    root.addEventListener('pointerdown', e => {
      const handle = e.target.closest(o.handle); if (!handle) return;
      const item = handle.closest(o.item); if (!item) return;
      e.preventDefault();
      const r = item.getBoundingClientRect(), ghost = item.cloneNode(true);
      ghost.style.cssText = `position:fixed;left:${r.left}px;top:${r.top}px;width:${r.width}px;z-index:99;pointer-events:none;opacity:.92;box-shadow:var(--shadow);transform:scale(1.03)`;
      document.body.appendChild(ghost); item.style.opacity = '.35';
      const ox = e.clientX - r.left, oy = e.clientY - r.top; let over = null;
      handle.setPointerCapture(e.pointerId);
      const move = ev => {
        ghost.style.left = ev.clientX - ox + 'px'; ghost.style.top = ev.clientY - oy + 'px';
        const el = document.elementFromPoint(ev.clientX, ev.clientY), tg = el && el.closest(o.target);
        if (over !== tg) { over && over.classList.remove('drop-target'); over = tg; over && over.classList.add('drop-target'); }
        if (ev.clientY < 80) window.scrollBy(0, -10); else if (ev.clientY > innerHeight - 100) window.scrollBy(0, 10);
      };
      const up = () => {
        handle.removeEventListener('pointermove', move); handle.removeEventListener('pointerup', up); handle.removeEventListener('pointercancel', up);
        ghost.remove(); item.style.opacity = ''; over && over.classList.remove('drop-target');
        if (over) o.onDrop(item, over);
      };
      handle.addEventListener('pointermove', move); handle.addEventListener('pointerup', up); handle.addEventListener('pointercancel', up);
    });
  };

  /* ---------- menu (secondary navigation) ---------- */
  FOS.acts.openMenu = () => {
    const items = [['musclemap', 'body', 'mapView'], ['coach', 'zap', 'coach'], ['schedule', 'cal', 'schedule'], ['cardio', 'run', 'cardio'], ['nutrition', 'fork', 'nutrition'], ['recovery', 'moon', 'recovery'], ['body', 'camera', 'body'], ['builder', 'plus', 'builder']];
    FOS.sheet.open(`<div class="grid2">${items.map(([r, ic, k]) => `<a href="#/${r}" class="card mb0" style="text-decoration:none;color:var(--text);display:flex;gap:12px;align-items:center;min-height:64px"><span class="acc">${FOS.icon(ic)}</span><b>${t(k)}</b></a>`).join('')}</div>`, { title: t('explore') });
  };

  /* ---------- helpers shared by views ---------- */
  FOS.greet = () => { const h = new Date().getHours(); return t(h < 5 ? 'goodNight' : h < 12 ? 'goodMorning' : h < 18 ? 'goodAfternoon' : 'goodEvening'); };
  FOS.dayNames = () => ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'].map(k => t(k));
  FOS.fmtDate = (s, o) => { try { return U.parse(s).toLocaleDateString(FOS.lang() === 'ms' ? 'ms-MY' : 'en-GB', o || { day: 'numeric', month: 'short' }); } catch (e) { return s; } };
  FOS.fmtLong = s => FOS.fmtDate(s, { weekday: 'long', day: 'numeric', month: 'long' });
  FOS.empty = (icon, msg, cta) => `<div class="empty"><div class="big">${icon}</div>${msg}${cta ? `<div class="mt12">${cta}</div>` : ''}</div>`;
  FOS.thumb = (e, size) => {
    if (e.anim && FOS.Anim.has(e.anim)) { const k = e.anim.split(':')[0]; const m = FOS.Anim.motions[k]; const p = m.hold || m.proc ? 0 : 0.5; return FOS.Anim.renderStatic(e.anim, p, { primary: [e.primary], secondary: e.secondary }); }
    return `<span>${FOS.icon('workout')}</span>`;
  };
  FOS.applyPrefs = () => {
    const s = FOS.Store.state.settings;
    const dark = s.theme === 'auto' ? (G.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches) : s.theme === 'dark';
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    document.documentElement.lang = s.lang === 'ms' ? 'ms' : 'en';
    const m = document.querySelector('meta[name=theme-color]'); if (m) m.content = dark ? '#050605' : '#f3f4f0';
  };
})(window);
