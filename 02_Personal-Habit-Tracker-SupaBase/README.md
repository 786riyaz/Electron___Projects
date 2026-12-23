<div align="center">

# Personal Activity Tracker (Windows)

**Electron desktop app with offline cache, reminders and cloud sync**

![Electron](https://img.shields.io/badge/Electron-41-47848F?logo=electron&logoColor=white) ![React](https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white) ![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white) ![Supabase](https://img.shields.io/badge/Supabase-Auth_%7C_Postgres_%7C_Realtime-3FCF8E?logo=supabase&logoColor=white) ![Windows](https://img.shields.io/badge/Windows-EXE-0078D6?logo=windows&logoColor=white) ![License](https://img.shields.io/badge/License-MIT-2ea44f?logo=opensourceinitiative&logoColor=white)

[Download the Windows installer](https://github.com/786riyaz/Electron___Projects/releases/tag/Habit_Tracker_2_SupaBase) · [Web](https://habit-tracker-riyaz.vercel.app/) · [Android](https://github.com/786riyaz/React_Native___Projects/releases/tag/Habit_Tracker_1_SupaBase) · [Windows](https://github.com/786riyaz/Electron___Projects/releases/tag/Habit_Tracker_2_SupaBase)

</div>

## Highlights

- **One account, three apps:** Windows, web and Android share live data.
- **Offline-first:** local cache with pending-change upload.
- **Native reminders** that keep working from the system tray.
- **Conflict-aware sync:** three-way merge with conditional writes.

<table>
<tr>
<td align="center" width="50%" valign="top"><img src="00_UT/00_Login.png" alt="Sign in" width="100%" /><br/><sub>Sign in</sub></td>
<td align="center" width="50%" valign="top"><img src="00_UT/01_Tracker-Dark.png" alt="Dark" width="100%" /><br/><sub>Dark</sub></td>
</tr>
<tr>
<td align="center" width="50%" valign="top"><img src="00_UT/01_Tracker-Light.png" alt="Light" width="100%" /><br/><sub>Light</sub></td>
<td align="center" width="50%" valign="top"><img src="00_UT/01_Tracker-Purple.png" alt="Purple" width="100%" /><br/><sub>Purple</sub></td>
</tr>
</table>

## Table of Contents

- [Highlights](#highlights)
- [Project Overview](#project-overview)
- [Screenshots](#screenshots)
- [Key Features](#key-features)
- [Engineering Challenges](#engineering-challenges)
- [Technology Stack](#technology-stack)
- [System Architecture](#system-architecture)
- [Architectural Decisions](#architectural-decisions)
- [Application Architecture](#application-architecture)
- [Backend and Database](#backend-and-database)
- [API Reference](#api-reference)
- [Authentication and Security](#authentication-and-security)
- [Third-Party Integrations](#third-party-integrations)
- [Project Structure](#project-structure)
- [Environment and Configuration](#environment-and-configuration)
- [Installation and Local Development](#installation-and-local-development)
- [Deployment](#deployment)
- [Error Handling and Validation](#error-handling-and-validation)
- [Performance](#performance)
- [Implementation Highlights](#implementation-highlights)
- [Troubleshooting](#troubleshooting)
- [Code Quality](#code-quality)
- [Developer](#developer)
- [License](#license)

## Project Overview

Personal Activity Tracker is a Windows desktop application for daily habits, weekly routines and tasks. It keeps a local copy of the data, sends native reminders from the system tray and shares its data with the web and Android editions.

| Page | Purpose |
|---|---|
| Tracker | Mark activities for any date |
| ToDo | Organise tasks |
| Dashboard | Review history and completion |
| Month View | See a whole month at once |
| Setup | Define the routine |

## Screenshots

### Sign-in and themes

<table>
<tr>
<td align="center" width="50%" valign="top"><img src="00_UT/00_Login.png" alt="Sign in" width="100%" /><br/><sub>Sign in</sub></td>
<td align="center" width="50%" valign="top"><img src="00_UT/01_Tracker-Dark.png" alt="Dark" width="100%" /><br/><sub>Dark</sub></td>
</tr>
<tr>
<td align="center" width="50%" valign="top"><img src="00_UT/01_Tracker-Light.png" alt="Light" width="100%" /><br/><sub>Light</sub></td>
<td align="center" width="50%" valign="top"><img src="00_UT/01_Tracker-Purple.png" alt="Purple" width="100%" /><br/><sub>Purple</sub></td>
</tr>
</table>

### ToDo and reminders

<table>
<tr>
<td align="center" width="50%" valign="top"><img src="00_UT/02_ToDo.png" alt="ToDo" width="100%" /><br/><sub>ToDo</sub></td>
<td align="center" width="50%" valign="top"><img src="00_UT/09_Notification.png" alt="Notification" width="100%" /><br/><sub>Notification</sub></td>
</tr>
</table>

### Progress

<table>
<tr>
<td align="center" width="50%" valign="top"><img src="00_UT/04_Dashboard.png" alt="Dashboard" width="100%" /><br/><sub>Dashboard</sub></td>
<td align="center" width="50%" valign="top"><img src="00_UT/05_MonthView_1.png" alt="Month View" width="100%" /><br/><sub>Month View</sub></td>
</tr>
</table>

### Setup

<details><summary>View screenshots</summary><br/>

<table>
<tr>
<td align="center" width="50%" valign="top"><img src="00_UT/06_Setup.png" alt="Setup" width="100%" /><br/><sub>Setup</sub></td>
<td align="center" width="50%" valign="top"><img src="00_UT/07_Setup_Adding_Activity.png" alt="Adding an activity" width="100%" /><br/><sub>Adding an activity</sub></td>
</tr>
<tr>
<td align="center" width="50%" valign="top"><img src="00_UT/08_Setup_Adding_Activity.png" alt="Activity details" width="100%" /><br/><sub>Activity details</sub></td>
<td align="center" width="50%" valign="top"><img src="00_UT/08_Setup_Weekly_Activity.png" alt="Weekly activities" width="100%" /><br/><sub>Weekly activities</sub></td>
</tr>
</table>

</details>

## Key Features

### Daily routine
- Daily activities with category and time, and weekly activities shown on their weekdays.
- Completion history by date and a month grid.
- Completion percentage based on daily activities plus the weekly activities scheduled that day.
- Dark, Light and Purple themes.

### Tasks
- Smart lists, five categories, search, stars, notes and a details panel.
- Optional due date and time when creating or editing.
- Drag and drop to reorder or move between lists.

### Platform
- Works offline after sign-in and syncs when reconnected.
- Notifications at the due time (9:00 AM for date-only tasks).
- Closing the window keeps the app in the system tray; optional start with Windows.
- JSON export and import of activities, settings and history (to-dos excluded).

## Engineering Challenges

| Challenge | Solution |
|---|---|
| Devices overwriting each other | Three-way merge against the last synced value, with a conditional write on `updated_at` and retry |
| Different task date formats across clients | One `due` / `dueTime` model, converting older data when read |
| Reminders stopping when the window closes | Close to tray, with background throttling disabled |
| Date cells showing through the fixed Month View column | Opaque, layered sticky column with separated table borders |

## Technology Stack

| Layer | Technology |
|---|---|
| Desktop shell | Electron 41 |
| Interface | React 19, React Router 7 (`HashRouter`) |
| Build | Vite 7 |
| Packaging | Electron Forge 7, Squirrel.Windows |
| Data and auth | Supabase |
| Offline cache | `localStorage` |

## System Architecture

```mermaid
flowchart LR
  W[Web · Next.js] <--> A
  D[Windows · Electron] <--> A
  M[Android · React Native] <--> A
  subgraph Supabase
    A[Auth and API] --> DB[(user_data)]
    DB --> R[Realtime]
  end
  R --> W & D & M
```

### Synchronisation flow

```mermaid
sequenceDiagram
  participant A as Device A
  participant S as Supabase
  participant B as Device B
  A->>S: Read current row
  A->>A: Merge local change
  A->>S: Write if updated_at is unchanged
  alt Row changed meanwhile
    A->>S: Read, merge and retry
  end
  S-->>B: Realtime event
  B->>S: Read latest data
```

## Architectural Decisions

| Decision | Reason |
|---|---|
| Supabase without a custom server | One backend for three clients |
| One JSON document per data type | Small schema that maps directly to app state |
| Client-side three-way merge | Keeps edits to different items from several devices |
| Conditional writes on `updated_at` | Detects concurrent writes |
| Row-level security | Access is enforced by the database |

## Application Architecture

```mermaid
flowchart TD
  Main[main.js: window and tray] --> Gate[AuthGate]
  Gate --> App[App: state and routes]
  App --> P[Tracker · ToDo · Dashboard · Month View · Setup]
  P --> Sync[sync.js]
  Sync <--> LS[(localStorage)]
  Sync <--> DB[(Supabase)]
  LS --> Rem[reminders.js] --> N[Windows notification]
  N -->|preload bridge| Main
```

| Module | Responsibility |
|---|---|
| `src/main.js` | Window, tray, single instance, start with Windows |
| `src/preload.js` | Exposes `desktop.show()` |
| `AuthGate.jsx` | Sign-in and sync startup |
| `App.jsx` | Shared state, routing, themes, backup |
| `sync.js`, `cloud.js` | Cache, pending changes, merge and live updates |
| `reminders.js`, `due.js` | Reminder timing and task dates |

## Backend and Database

Supabase provides authentication, the Postgres database and change notifications.

All apps use one table, `public.user_data`, with one row per user and data type.

| Column | Type | Purpose |
|---|---|---|
| `user_id` | `uuid` | Owner (`auth.users`) |
| `key` | `text` | Data type |
| `value` | `jsonb` | Data |
| `device` | `text` | Client that last wrote |
| `updated_at` | `timestamptz` | Last write; used to detect concurrent writes |

| `key` | `value` |
|---|---|
| `activities` | `{ "daily": [names], "weekly": [{ "name", "days" }] }` |
| `activity_meta` | `{ name: { "category", "time" } }` |
| `activity_history` | `{ "YYYY-MM-DD": { "daily": {}, "weekly": {} } }` |
| `personal-tracker-todos` | Ordered task list |

```json
{ "id": 1798000000000, "task": "Attend lecture", "category": "Learning", "completed": false,
  "important": false, "note": "", "due": "2026-12-23", "dueTime": "11:59",
  "createdAt": "2026-12-23T04:30:00.000Z" }
```

`due` and `dueTime` are empty strings when not set.

<details><summary>SQL schema</summary>

```sql
create table if not exists public.user_data (
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  key text not null,
  value jsonb not null,
  device text,
  updated_at timestamptz not null default now(),
  primary key (user_id, key)
);

alter table public.user_data enable row level security;

drop policy if exists "own rows" on public.user_data;
create policy "own rows" on public.user_data
  for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

grant select, insert, update, delete on public.user_data to authenticated;

alter publication supabase_realtime add table public.user_data;
```

</details>

## API Reference

<details>
<summary>View api reference</summary>
<br/>

| Operation | Call |
|---|---|
| Register, sign in, sign out | `auth.signUp`, `auth.signInWithPassword`, `auth.signOut` |
| Session changes | `auth.onAuthStateChange` |
| Read | `from('user_data').select(...)` |
| Write | conditional `update` or `insert` |
| Live changes | `channel().on('postgres_changes', ...)` |
| Show window (IPC) | `show-window` |

</details>

## Authentication and Security

- Email and password accounts through Supabase Auth, with persistent sessions.
- Row-level security restricts every row to its owner (`auth.uid() = user_id`).
- Clients use only the publishable key.
- Signing out ends the session on that device.
- Local caches and exported backups are not encrypted by the application.

## Third-Party Integrations

| Service | Use |
|---|---|
| Supabase | Authentication, database, realtime |
| GitHub Releases | Installer distribution |

## Project Structure

<details>
<summary>View project structure</summary>
<br/>

```text
src/              # main.js (window, tray), preload.js
react-app/src/    # pages, sync, cloud (merge), due, reminders
supabase/         # schema.sql
forge.config.js
```

</details>

## Environment and Configuration

Variables in `react-app/.env`, built into the application.

| Variable | Purpose |
|---|---|
| `VITE_SUPABASE_URL` | Supabase project URL |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | Publishable API key |

## Installation and Local Development

### Supabase

1. Create a project at [supabase.com](https://supabase.com) and run the [SQL schema](#backend-and-database) in the SQL Editor.
2. For immediate sign-in, turn off **Authentication → Sign In / Providers → Email → Confirm email**.
3. Copy the project URL and publishable key.

### Application

Requirements: Windows and Node.js 22 LTS or later.

Create `react-app/.env`:

```env
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=your-publishable-key
```

```bash
git clone https://github.com/786riyaz/Electron___Projects.git
cd Electron___Projects/02_Personal-Habit-Tracker-SupaBase
npm run setup    # installs root and react-app packages
npm start        # builds and runs
```

## Deployment

### Windows installer

1. Quit any running copy from the tray.
2. Increase `version` in `package.json` for a new release.
3. Run:

```bash
npm run make
```

4. The installer is in `out/make/squirrel.windows/x64/`.
5. Upload the `Setup.exe` file to a GitHub release (**Releases → Draft a new release**).

The Supabase values are built into the app, so rebuild after changing them. The installer is unsigned: if SmartScreen appears, choose **More info → Run anyway** for a build you trust.

## Error Handling and Validation

<details>
<summary>View error handling and validation</summary>
<br/>

| Situation | Behaviour |
|---|---|
| Upload or download fails | Change stays pending; local data remains usable |
| Sign out with pending changes | Confirmation is requested |
| Second launch | The existing window is shown |
| Concurrent write | Re-read, merged and retried |
| Invalid backup | Rejected with a message |

</details>

## Performance

- Only changed data types are uploaded.
- Network work runs in a single queue.
- Reminders are checked every 20 seconds.
- Background throttling is disabled so tray reminders stay on time.

## Implementation Highlights

**Three-way merge.** Each change is compared with the last value the client saw and the latest cloud value. Additions, deletions and ordering are combined; for the same field, the later write wins.

**Ordered tasks.** List order is stored data, so manual reordering syncs across devices.

**Shared date rules.** `due` (`YYYY-MM-DD`) and `dueTime` (`HH:mm`) are optional, and older task formats are converted when read.

## Troubleshooting

<details>
<summary>View troubleshooting</summary>
<br/>

| Problem | Solution |
|---|---|
| No notifications | Use the installed app; check Windows notification settings and Do Not Disturb |
| Blank window | Run `npm run build` and check `react-app/.env` |
| Build fails on locked files | Quit the app from the tray and retry |
| Data not syncing | Use the same account and latest version on every device; check the connection |
| Cannot sign in | Check the project URL and key; confirm the email or disable confirmation |

</details>

## Code Quality

ESLint covers the interface, including React Hooks and React Refresh rules:

```bash
npm --prefix react-app run lint
```

## Developer

**Riyaz Pathan** · [GitHub @786riyaz](https://github.com/786riyaz) · [moh.riyazpathan@gmail.com](mailto:moh.riyazpathan@gmail.com)

## License

Released under the MIT License.
