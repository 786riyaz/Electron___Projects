<div align="center">

# Personal Activity Tracker

**A desktop app for daily habits, weekly routines and to-dos, synced across devices**

![Electron](https://img.shields.io/badge/Electron-41-47848F?logo=electron&logoColor=fff) ![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=000) ![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=fff) ![Electron Forge](https://img.shields.io/badge/Electron_Forge-7-2F3241) ![Supabase](https://img.shields.io/badge/Supabase-Sync-3FCF8E?logo=supabase&logoColor=fff) ![License](https://img.shields.io/badge/License-MIT-green)

[![Download for Windows](https://img.shields.io/badge/Download-Windows_EXE-2ea44f?logo=github)](https://github.com/786riyaz/Electron___Projects/releases/tag/Habit_Tracker_1)

</div>

<p align="center"><img src="00_UT/01_Tracker-Purple.png" width="95%" alt="Tracker, purple theme" /></p>

## Contents

[Download](#download) · [Overview](#overview) · [Screenshots](#screenshots) · [Features](#key-features) · [Technology](#technology-stack) · [Architecture](#architecture) · [Implementation](#core-implementation) · [Data](#data-model) · [Supabase](#supabase-setup) · [View data](#viewing-data-in-supabase) · [Security](#security-and-privacy) · [Structure](#project-structure) · [Setup](#installation-and-development) · [Packaging](#packaging-and-distribution) · [Quality](#validation-performance-and-quality) · [Developer](#developer) · [License](#license)

## Download

Get the Windows installer from the [Habit Tracker release](https://github.com/786riyaz/Electron___Projects/releases/tag/Habit_Tracker_1): download the `.exe` file under **Assets** and run it. No Node.js or other setup is needed; create an account or sign in when the app opens.

## Overview

Personal Activity Tracker plans and records a day in one place: timed daily activities, weekday-specific weekly activities and a categorised to-do list, with history and month-level review. Sign in with the same account on several devices to share data through Supabase. A local copy keeps the app usable offline after signing in.

## Screenshots

### Themes
<p align="center">
  <img src="00_UT/01_Tracker-Light.png" width="49%" alt="Light theme" />
  <img src="00_UT/01_Tracker-Dark.png" width="49%" alt="Dark theme" />
</p>
<p align="center"><sub>Light theme · Dark theme</sub></p>

<p align="center">
  <img src="00_UT/01_Tracker-Purple.png" width="70%" alt="Purple theme" />
</p>
<p align="center"><sub>Purple theme</sub></p>


### To-do
<p align="center">
  <img src="00_UT/02_ToDo.png" width="49%" alt="To-do list" />
  <img src="00_UT/03_ToDo_Tasks.png" width="49%" alt="Tasks by category" />
</p>
<p align="center"><sub>To-do list · Tasks by category</sub></p>


### Progress review
<p align="center">
  <img src="00_UT/04_Dashboard.png" width="49%" alt="Dashboard" />
  <img src="00_UT/05_MonthView.png" width="49%" alt="Month view" />
</p>
<p align="center"><sub>Dashboard · Month view</sub></p>


### Activity setup
<p align="center">
  <img src="00_UT/06_Setup.png" width="49%" alt="Setup" />
  <img src="00_UT/07_Setup_Adding_Activity.png" width="49%" alt="Adding an activity" />
</p>
<p align="center"><sub>Setup · Adding an activity</sub></p>

<p align="center">
  <img src="00_UT/08_Setup_Adding_Activity.png" width="70%" alt="Activity configuration" />
</p>
<p align="center"><sub>Activity configuration</sub></p>


## Key features

| Feature | Description |
|---|---|
| Daily tracker | Tick activities for any date, with previous, next and today controls and live completion counts |
| Weekly activities | Shown only on their assigned weekdays |
| Categories and times | 13 colour-coded categories with 12-hour time labels |
| Dashboard | History by date with completion percentage and Done or Missed status |
| Month view | Activity-by-day grid for any month |
| Setup | Add and delete activities; edit a daily activity's name, category and time |
| To-do | Tasks grouped into Learning, Notes, Doubt, Work and Personal |
| Account and sync | Email/password sign-in; changes sync between devices |
| Themes | Light, Dark and Purple (default), remembered between launches |
| Backup | Export and import activities, history and custom settings as JSON |

A starter routine of 25 daily and 13 weekly activities is loaded on first launch.

## Technology stack

| Layer | Technology |
|---|---|
| Desktop shell | Electron 41 |
| Interface | React 19, React Router 7 (`HashRouter`), CSS custom properties |
| Build | Vite 7 (interface) |
| Packaging | Electron Forge 7 with the Squirrel.Windows maker |
| Storage | Supabase (Postgres), with `localStorage` as offline cache |
| Authentication | Supabase Auth |
| Linting | ESLint 9 |

## Architecture

```mermaid
flowchart LR
  M[Electron main process<br/>src/main.js] -->|loads index.html| R[React renderer<br/>react-app/dist]
  R --> A[App state]
  A --> P[Tracker · Dashboard<br/>Month View · Setup]
  A <--> L[(localStorage cache)]
  T[To-do page] <--> L
  L <--> S[sync.js]
  S <--> DB[(Supabase)]
  A <--> J[JSON backup file]
```

| Decision | Purpose |
|---|---|
| Separate `react-app` workspace | The interface can be developed in a browser independently of Electron |
| `HashRouter` and relative Vite base | Routing and assets work when loaded from local files |
| Built interface shipped as an extra resource | The packaged app loads it from `process.resourcesPath` |
| Local cache plus Supabase | Works offline and syncs without a custom backend |

The main process opens a 1200 × 800 window. There is no custom backend; the app talks directly to Supabase, and each account sees only its own data.

## Core implementation

| Component | Responsibility |
|---|---|
| `AuthGate.jsx` | Sign-in screen and sync startup |
| `sync.js` | Upload, download, live updates, sign-out |
| `App.jsx` | Shared state, persistence, routing, themes, backup |
| `activityConfig.js` | Categories, default routine, metadata helpers |
| `Tracker.jsx` | Date navigation and completion |
| `Dashboard.jsx` | History list, progress ring, date detail |
| `MonthView.jsx` | Monthly completion grid |
| `Setup.jsx` | Activity management and time-sorted daily list |
| `ToDo.jsx` | Independent to-do list and storage |

| Route | Page |
|---|---|
| `#/tracker` | Daily tracker (default) |
| `#/todo` | To-do list |
| `#/dashboard` | History dashboard |
| `#/month-view` | Month view |
| `#/setup` | Activity setup |

```mermaid
sequenceDiagram
  participant U as User
  participant T as Tracker
  participant A as App
  participant S as localStorage
  U->>T: Tick an activity
  T->>A: updateDayStatus(type, name, value)
  A->>A: Update history for the selected date
  A->>S: Save activity_history
  A-->>T: Re-render counts
```

Changes are then uploaded to Supabase. Other devices receive them live, or when the window regains focus. If two devices change the same key at once or offline, one version overwrites the other.

Saving begins only after the initial load completes, so empty startup state never overwrites stored data.

## Data model

| Key | Content |
|---|---|
| `activities` | Daily names and weekly items with weekdays |
| `activity_history` | Completion state by date |
| `activity_meta` | Custom time and category per daily activity |
| `personal-tracker-todos` | To-do items |
| `theme` | Selected theme |

```json
{
  "activities": { "daily": ["Fajr Salah"], "weekly": [{ "name": "Habit Tracking Review", "days": ["Sun"] }] },
  "history": { "2026-12-21": { "daily": { "Fajr Salah": true }, "weekly": {} } },
  "customMeta": { "Fajr Salah": { "time": "05:30", "category": "Salah" } }
}
```

Backup files (`activity_backup.json`) use this structure plus an `exportedAt` timestamp. To-do items and theme are not included.

## Supabase setup

1. Sign up at [supabase.com](https://supabase.com), click **New project**, set a name, database password and region, and wait until it is ready.
2. Open **SQL Editor**, paste the contents of `supabase/schema.sql` and click **Run**. This creates the `user_data` table, its row-level security policy and Realtime updates. Run it once; on a second run the last line reports that the table is already in the publication, which is expected if it was added before.
3. Open **Authentication → Sign In / Providers → Email** and turn off **Confirm email**.
4. Click **Connect** (top bar) or open **Project Settings → API Keys**, and copy the **Project URL** and **Publishable key**.
5. Create `react-app/.env`:

```env
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=your-publishable-key
```

6. Build the app (see [Installation](#installation-and-development)). The values are built into the app, so rebuild after changing them.
7. Sign in first on the device that already has your data, then on the others.

> Never put the **secret** or `service_role` key in the app.

## Viewing data in Supabase

**Table Editor:** open your project → **Table Editor** → schema `public` → `user_data`. Click a `value` cell to view its JSON.

| Column | Content |
|---|---|
| `user_id` | Owner of the row |
| `key` | `activities`, `activity_history`, `activity_meta` or `personal-tracker-todos` |
| `value` | Data as JSON |
| `device` | ID of the app session that last wrote the row |
| `updated_at` | Last upload time (UTC) |

**Accounts:** open **Authentication → Users** and match the user's UID with `user_id`.

**SQL Editor:**

```sql
-- All rows with account email
select u.email, d.key, d.value, d.updated_at
from public.user_data d
join auth.users u on u.id = d.user_id
order by d.updated_at desc;

-- One row per to-do
select t->>'task' as task, t->>'category' as category, t->>'completed' as completed
from public.user_data, jsonb_array_elements(value) t
where key = 'personal-tracker-todos';
```

The dashboard shows every account's rows to the project owner.

## Security and privacy

- Synced data is stored in your Supabase project and sent over HTTPS.
- Row-level security limits each signed-in user to their own rows.
- Anyone with the app can create an account unless sign-ups are disabled in Supabase.
- Signing out clears the synced data from the device.
- The window keeps Electron's secure defaults: Node.js integration off and context isolation on.
- Backup files are unencrypted JSON.

## Project structure

```text
├── src/               # Electron main process
├── react-app/
│   ├── .env           # Supabase URL and key (create this)
│   └── src/           # Pages, components, sync and styles
├── supabase/          # schema.sql
├── 00_UT/             # Screenshots
├── forge.config.js    # Packaging configuration
└── package.json
```

## Installation and development

Requirements: Node.js 20.19 or later, npm and a [Supabase project](#supabase-setup).

```bash
npm run setup
npm start
```

For interface-only development, run `npm run dev` inside `react-app`.

| Command | Location | Action |
|---|---|---|
| `npm run setup` | root | Install all dependencies |
| `npm start` | root | Build and run the desktop app |
| `npm run make` | root | Build and create the installer |
| `npm run dev` | `react-app` | Development server |
| `npm run build` | `react-app` | Production interface build |
| `npm run lint` | `react-app` | ESLint |

## Packaging and distribution

```bash
npm run make
```

On Windows the Squirrel installer is written to `out/make/squirrel.windows/x64/`.

## Validation, performance and quality

- Blank entries are ignored, duplicate activity names are prevented when adding, and weekly activities require at least one day.
- An unreadable backup file is rejected with a message.
- Derived lists are memoised, and the interface reads from the local copy.
- ESLint includes React Hooks and React Refresh rules.

## Developer

**Riyaz Pathan** · [moh.riyazpathan@gmail.com](mailto:moh.riyazpathan@gmail.com)

## License

Released under the MIT License.
