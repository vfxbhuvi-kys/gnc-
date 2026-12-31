# GNC College App

An app for Guru Nanak College parents and students, in English and Tamil. It is
made for phones first.

## Status

The screens are built and run on sample data. There is no backend yet: sign-in
accepts any register number and password, and forms do not send anything.

## Features

| Without sign-in                              | With sign-in (parents and students) |
| -------------------------------------------- | ----------------------------------- |
| Home with search and notices                 | Personal dashboard                  |
| Results by register number                   | Attendance and marks                |
| Admissions enquiry                           | Backlogs                            |
| Departments and courses                      | Weekly timetable and exam dates     |
| Gallery, achievements, events and contact us | Messages and private complaint      |
| Chat helper                                  | Parent-teacher meeting and profile  |

Pages open without sign-in also stay open after it, except admissions.

The chat helper matches words such as "results" or "attendance" and links to the
right page. It is not an AI service.

## Tech stack

- TypeScript, React, React Router and Vite
- CSS modules, one dark purple theme
- Vitest, ESLint and Prettier
- Base UI (bottom sheet), NumberFlow, Sonner and Lucide icons

## Getting started

Install [Node.js](https://nodejs.org), then:

    git clone https://github.com/vfxbhuvi-kys/gnc-.git
    cd gnc-
    npm install
    npm run dev

Open http://localhost:5173. The Tamil version is at http://localhost:5173/ta.

| Command          | What it does                      |
| ---------------- | --------------------------------- |
| `npm run dev`    | Start the app while you work      |
| `npm run format` | Format the code with Prettier     |
| `npm run check`  | Formatting, lint, types and tests |
| `npm run build`  | Type check and build for release  |

## Folder structure

    public/             logo and gallery pictures
    src/
      pages/public/     pages anyone can open
      pages/family/     pages that need sign-in
      features/         logic and parts for one topic (auth, attendance,
                        marks, results, timetable, assistant and others)
      components/       parts shared by several pages
      i18n/             English and Tamil wording
      data/             sample data
      styles/           colours, fonts and base styles

A page reads data and arranges components. Calculations live in `features/`,
with tests beside them.

## Adding a page

The app opens on the get-started page (`/en`); the college home is `/en/home`.

1. Create it in `src/pages/public/` or `src/pages/family/`.
2. Add its wording to `src/i18n/en.ts` and `src/i18n/ta.ts`.
3. Add its name and icon to `src/components/pages.ts`.
4. Add its route in `src/routes.tsx`.
5. Link to it from `Layout.tsx` or `MoreSheet.tsx`.

## Team workflow

1. Create a branch for your task.
2. Make a small change.
3. Run `npm run format`, then `npm run check` and `npm run build`.
4. Open a pull request.
5. A teammate reviews it before it is merged.

## Code rules

- One job per file, with clear names.
- Keep code simple to read. Comments explain why, not what.
- No text written directly in a page: use `i18n/`, or both languages in `data/`.
- Colours and fonts come from `styles/tokens.css`. See `DESIGN.md`.
- Red and green only show status.

## To confirm with the college

- The 75% attendance minimum.
- The course lists, phone numbers and notices.
- The Tamil wording, checked by a fluent reader.
- Where attendance and marks are recorded today.
- Permission to use the campus photo, which comes from the college website
  (gurunanakcollege.edu.in). The other gallery pictures are placeholder drawings.
- Whether results should also ask for a date of birth. Today anyone who knows a
  register number can see its result.

## Next

1. Try the screens on phones and collect changes.
2. Backend: database, register number and password sign-in and access rules.
3. Staff attendance entry and office uploads.
4. Absence and result alerts.
