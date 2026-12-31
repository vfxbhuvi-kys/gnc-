# GNC College App

An app for Guru Nanak College parents and students, in English and Tamil.

## Status

The screens are built and run on sample data. There is no backend yet: sign-in
accepts any register number and password, and forms do not send anything.

## Who can see what

| Without sign-in                             | With sign-in (parents and students)    |
| ------------------------------------------- | -------------------------------------- |
| Home, events and notices, admissions        | Attendance, marks, timetable, messages |
| Departments, gallery, achievements, contact | Private complaint, profile             |
|                                             | Parent-teacher meeting                 |

## Tech stack

TypeScript, React, React Router, Vite, CSS modules, Vitest, ESLint and Prettier.
UI libraries: Base UI (bottom sheet), NumberFlow, Sonner and Lucide icons.

## Getting started

Install Node.js, then:

    npm install
    npm run dev

Open http://localhost:5173. The Tamil version is at http://localhost:5173/ta.

## Folder structure

    src/
      pages/public/   pages anyone can open
      pages/family/   pages that need sign-in
      features/       logic and parts for one topic (auth, attendance, marks, notices)
      components/     parts shared by several pages
      i18n/           English and Tamil wording
      data/           sample data
      styles/         colours and base styles

A page reads data and arranges components. Calculations live in `features/` and
have tests beside them.

## Adding a page

The app opens on the get-started page (`/en`); the college home is `/en/home`.

1. Create it in `src/pages/public/` or `src/pages/family/`.
2. Add its wording to `src/i18n/en.ts` and `src/i18n/ta.ts`.
3. Add its route in `src/routes.tsx`.
4. Link to it from the menu in `Layout.tsx` or from `MoreSheet.tsx`.

## Team workflow

1. Create a branch for your task.
2. Make a small change.
3. Run `npm run format`, then `npm run check` and `npm run build`.
4. Open a pull request.
5. A teammate reviews it before it is merged.

## Code rules

- One job per file, with clear names.
- Comments explain why, not what.
- No text written directly in a page: use `i18n/`, or both languages in `data/`.
- Colours and fonts come from `styles/tokens.css`.
- Blue is the one action colour; red and green only show status.
- Each destination gets its name and icon from `components/pages.ts`.
- One solid `Hero` block per screen at most.

## To confirm with the college

- The 75% attendance minimum.
- The course lists (entered from the college's list), phone numbers and notices.
- The Tamil wording, checked by a fluent reader.
- Where attendance and marks are recorded today.

## Next

1. Try the screens on phones and collect changes.
2. Backend: database, register number and password sign-in and access rules.
3. Staff attendance entry and office uploads.
4. Absence and result alerts.
