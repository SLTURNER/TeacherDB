# TeacherDB

A browser-based database for tracking teachers, the subjects they can teach, the classes they are assigned to teach, and any cases or restrictions affecting them.

## How to use

No server and no build step — one HTML file plus a stylesheet and language packs.

- **Easiest:** open the file directly in any modern browser (double-click `index.html` — keep `styles.css` and the `lang/` folder next to it).
- **Or host it:** serve the folder with any static file host (GitHub Pages, Netlify, a school web server, etc.).

## Files

| File | Purpose |
|---|---|
| `index.html` | Page structure and application logic (no styling, no UI text) |
| `styles.css` | All styling, kept separate from the HTML |
| `lang/en.js` | Language pack: **every label, message and placeholder** shown in the UI |
| `lang/nl.js` | Example second language pack (Dutch) |

## Features

- **Teachers** — name, contact details, active/inactive status, notes, and the list of subjects each teacher is qualified to teach.
- **Subjects** — with a view of who is qualified and how many assignments use each subject.
- **Classes** — with a view of the teachers assigned to each class.
- **Teacher wishes** — every teacher can register which classes they are interested in teaching.
- **Assignments** — teacher ↔ class ↔ (optional) subject, with automatic status flags:
  - `Not qualified` — the teacher is assigned to a subject they aren't qualified for.
  - `Restricted` — the teacher has an active restriction case.
  - `Teacher inactive` — assigned teacher is marked inactive.
- **Staffing & auto-assign** — for each class and subject, specify how many teachers are needed (plus an optional "school's preferred teacher"). **⚡ Auto-assign** then fills every open slot automatically: it prefers the school's preferred teacher, then teachers who registered interest in the class, then the least loaded — always limited to active, qualified teachers without serious restrictions. Slots with no eligible teacher are shown as **Vacant** (also counted on the dashboard).
- **Cases & restrictions** — log medical, legal, contractual, leave or workload cases per teacher, with type, impact level (note / restriction / serious restriction), start & end dates, and open/resolved status. Open cases surface as badges and dashboard warnings.
- **Dashboard** — counts, open cases, and an "attention needed" list (unqualified assignments, serious restrictions).
- **Languages** — switch language from the dropdown in the header; the choice is remembered.
- **Data ownership** — everything is stored in the browser's `localStorage` (per browser + per origin), so nothing leaves your machine. Use **Export JSON** for backups and **Import JSON** to restore or move data between computers/browsers.

## Adding a language pack

Language packs are plain `.js` files (rather than `.json`) so the app also works when opened directly from disk, where browsers block `fetch()` of local files.

1. Copy `lang/en.js` to `lang/<code>.js` (e.g. `lang/de.js`, `lang/fr.js`).
2. Translate every value; keep all keys unchanged. `{placeholders}` in messages are substituted at runtime — keep them.
3. Register the pack: change `window.LANG_PACKS.en = {` to `window.LANG_PACKS.de = {`, and set `meta.name` to the language's own name (shown in the switcher).
4. Load it in `index.html` by adding `<script src="lang/de.js"></script>` next to the other language packs.

The new language then appears automatically in the header dropdown.

## Notes

- Clearing the browser's site data will erase the database — take regular JSON exports.
- Data is per browser and per origin: opening the file via `file://` and via a hosted URL are two separate databases.
- Sample data can be loaded from the Dashboard when the database is empty.
