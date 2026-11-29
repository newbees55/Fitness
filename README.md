# FITNESS OS V2

Personal fitness PWA. Vanilla HTML/CSS/JS, no build step, no dependencies. Offline-first, built for iPhone (Safari → Add to Home Screen), deployable on GitHub Pages. English + Bahasa Melayu.

## Deploy on GitHub Pages
1. Create a repo (e.g. `fitness-os`) and upload **everything in this folder** to the repo root (`index.html`, `sw.js`, `manifest.webmanifest`, `css/`, `js/`, `icons/`, `tools/`).
2. Repo → **Settings → Pages** → Source: *Deploy from a branch* → Branch `main`, folder `/ (root)` → Save.
3. Open `https://<user>.github.io/fitness-os/` (all paths are relative, so sub-folder hosting works).
4. On iPhone: open in **Safari → Share → Add to Home Screen**. Open it once online so it can cache itself; after that it runs offline.
5. After changing any file, bump `VERSION` in `sw.js` so installed copies update (Profile → *Check for update* forces a check).

Local test: `python3 -m http.server 8000` then open `http://localhost:8000`. (Service workers need http(s), not `file://`.)

## Your data
- Everything is stored on the device: `localStorage` key `fitnessos.v2`, photos in IndexedDB. Nothing is uploaded.
- **V1 migration:** the V1 files were not available while building, so V2 scans localStorage for V1-like keys (`fitness|fos|workout|training|gym`), keeps raw copies in `state.legacy`, and maps recognisable profile / weight / session records. V1 keys are never deleted. If something is missing, run V2 on the **same origin** as V1 and check Profile → Your data; or send me a V1 export and I'll write an exact mapper.
- Profile → Your data: JSON backup (with/without photos), import, CSV (workouts, cardio), backup reminder interval, typed-`RESET` confirmation.
- Safari can clear site data after weeks of non-use in a browser tab; the installed Home Screen app is safer. Back up regularly.

## What's inside
Home · Workout (templates, builder with drag/drop, supersets, warm-up/drop sets, tempo, RPE) · Live workout (survives reload, rest timer, previous performance, PRs, summary) · Library (97 exercises, bilingual, 16 fields, animations) · Muscle map · Hybrid rule-based coach (3–6 days, explains choices, **not AI**) · Schedule (drag between days, reminders, ICS export) · Cardio + MAF + HR zones · Progress (7d/30d/90d/6m/all) · Body composition + private photos + compare · Nutrition (protein first) · Recovery (rule-based, no diagnosis) · Profile/equipment/settings.

Weight is **never** increased automatically: progression only suggests, and you confirm.

## Honest limits
- 64 of 97 exercises have a custom animated diagram (side/front view); the other 33 show written steps and an explicit "no demo" notice. Instructions are movement-pattern based plus a per-exercise note.
- iOS only delivers notifications for the Home-Screen-installed app and cannot fire them reliably when the app is closed; use the ICS export (Calendar alerts) for dependable reminders. In-app reminders, sound and vibration work while the app is open.
- Calories are MET-based estimates. MAF / HR zones are guidelines, not medical advice.
- Muscle-map SVG regions are simplified.

## QA run (headless Chromium, 393×852)
All 15 routes load with no JS errors, no 4xx, no horizontal overflow; live workout start → set → rest → reload-restore → finish → summary; cardio, nutrition, body, recovery saves; chart rendering with real data; EN/BM + light theme; export/import round-trip; offline reload serves the library. Scripts: `tools/test-engine.js`, `tools/check-data.js`, `tools/check-keys.js` (Node), `tools/e2e*.js` (Playwright).
