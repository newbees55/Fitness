/* FITNESS OS V2 — boot */
(function (G) {
  'use strict';
  const FOS = G.FOS;
  try { FOS.Store.load(); } catch (e) { console.error('load failed', e); }
  FOS.applyPrefs();
  if (G.matchMedia) { try { matchMedia('(prefers-color-scheme: dark)').addEventListener('change', FOS.applyPrefs); } catch (e) {} }
  if (FOS.ensureDefaultTemplates) FOS.ensureDefaultTemplates();
  G.addEventListener('hashchange', () => FOS.render());
  G.addEventListener('pagehide', () => FOS.Store.flush());
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') FOS.Store.flush(); else if (FOS.Store.state.live) FOS.wake(true); });
  G.addEventListener('error', e => console.error('FOS error', e.message));
  FOS.render();
  if (FOS.reminders) FOS.reminders.start();
  if (FOS.Store.state.live) { FOS.live.active = true; if (!location.hash || location.hash === '#/' || location.hash === '#/home') {/* stay home; resume banner is shown */} }
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    navigator.serviceWorker.register('./sw.js').then(r => { FOS.swReg = r; }).catch(e => console.warn('SW failed', e));
  }
})(window);
