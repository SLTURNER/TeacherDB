# TeacherDB

A browser-based database for tracking teachers, the subjects they can teach, the classes they are assigned to teach, and any cases or restrictions affecting them.

## How to use

No server and no build step — it is a single `index.html` file.

- **Easiest:** open the file directly in any modern browser (double-click `index.html`).
- **Or host it:** serve the folder with any static file host (GitHub Pages, Netlify, a school web server, etc.).

## Features

- **Teachers** — name, contact details, active/inactive status, notes, and the list of subjects each teacher is qualified to teach.
- **Subjects** — with a view of who is qualified and how many assignments use each subject.
- **Classes** — with a view of the teachers assigned to each class.
- **Assignments** — teacher ↔ class ↔ (optional) subject, with automatic status flags:
  - `Not qualified` — the teacher is assigned to a subject they aren't qualified for.
  - `Restricted` — the teacher has an active restriction case.
  - `Teacher inactive` — assigned teacher is marked inactive.
- **Cases & restrictions** — log medical, legal, contractual, leave or workload cases per teacher, with type, impact level (note / restriction / serious restriction), start & end dates, and open/resolved status. Open cases surface as badges and dashboard warnings.
- **Dashboard** — counts, open cases, and an "attention needed" list (unqualified assignments, serious restrictions).
- **Data ownership** — everything is stored in the browser's `localStorage` (per browser + per origin), so nothing leaves your machine. Use **Export JSON** for backups and **Import JSON** to restore or move data between computers/browsers.

## Notes

- Clearing the browser's site data will erase the database — take regular JSON exports.
- Data is per browser and per origin: opening the file via `file://` and via a hosted URL are two separate databases.
- Sample data can be loaded from the Dashboard when the database is empty.
