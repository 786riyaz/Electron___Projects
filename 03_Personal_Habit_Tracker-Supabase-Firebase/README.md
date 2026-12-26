<div align="center">

<img src="public/icons/icon-192.png" width="96" alt="Personal Habit Tracker icon" />

# Personal Habit Tracker for Windows

**A desktop habit tracker and task planner with cloud sync, native Windows reminders and history analytics.**

![Version](https://img.shields.io/badge/version-2.2.1-7c3aed)
![Platform](https://img.shields.io/badge/platform-Windows-0078D4?logo=windows&logoColor=white)
![Electron](https://img.shields.io/badge/Electron-42-47848F?logo=electron&logoColor=white)
![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![Supabase](https://img.shields.io/badge/Supabase-Auth%20%7C%20Postgres%20%7C%20Realtime-3FCF8E?logo=supabase&logoColor=white)

<img src="00_UT/04-tracker-daily-activities.png" width="90%" alt="Daily activity tracker" />

**Personal Habit Tracker on every platform:** [Web](https://habit-tracker-riyaz.vercel.app/tracker) · [Windows](https://github.com/786riyaz/Electron___Projects/releases/tag/Personal_Habit_Tracker_3_SupaBase_FireBase) · [Android](https://github.com/786riyaz/React_Native___Projects/releases/tag/Personal_Habit_Tracker_3_Supabase_FireBase)

</div>

---

## Table of Contents

- [Overview](#overview)
- [Quick Start](#quick-start)
- [Screenshots](#screenshots)
- [Key Features](#key-features)
- [Technology Stack](#technology-stack)
- [System Architecture](#system-architecture)
- [Frontend Architecture](#frontend-architecture)
- [Desktop Shell (Backend)](#desktop-shell-backend)
- [Database](#database)
- [Data API Reference](#data-api-reference)
- [Synchronisation and Conflict Handling](#synchronisation-and-conflict-handling)
- [Reminders](#reminders)
- [Authentication and Security](#authentication-and-security)
- [Project Structure](#project-structure)
- [Configuration](#configuration)
- [Installation and Development](#installation-and-development)
- [Error Handling and Validation](#error-handling-and-validation)
- [Performance](#performance)
- [Build, Packaging and Quality](#build-packaging-and-quality)
- [Related Applications](#related-applications)
- [Developer](#developer)

## Overview

Personal Habit Tracker records daily and weekly routines, manages a categorised to-do list and shows progress over time. It runs as a Windows desktop application built with Electron, renders a statically exported Next.js interface and stores each user's data in Supabase.

Data is private per account and synchronises in real time across signed-in devices. Closing the window keeps the application in the system tray so that task reminders continue to arrive.

## Quick Start

1. Open `.env` (create it from `.env.example` if missing) and paste your Supabase URL and publishable key (same values as your web app).
2. In Supabase > Authentication > URL Configuration > Redirect URLs, add:
   `http://localhost:47821/reset-password`
3. Run: `npm i && npm run make` (in PowerShell 5: `npm i; npm run make`)
4. Install from `out/make/squirrel.windows/x64/`. A portable zip is in `out/make/zip/win32/x64/`.

## Notes
- Password reset: keep the app running and open the email link on this PC.
- Reminders: turn them on with the bell button. Closing the window keeps the app in the tray;
  right-click the tray icon to quit or to enable "Start with Windows". No reminders after Quit.
- VAPID is not used on desktop, because Web Push does not work in Electron.

## Screenshots

### Daily Tracker

<table>
  <tr>
    <td width="50%"><img src="00_UT/02-tracker-task-reminder.png" alt="Tracker with a task reminder notification" /><br /><sub><b>Tracker with a native task reminder</b></sub></td>
    <td width="50%"><img src="00_UT/03-tracker-past-date-23-dec.png" alt="Tracker showing 23 December" /><br /><sub><b>Editing a past date</b></sub></td>
  </tr>
  <tr>
    <td><img src="00_UT/05-tracker-past-date-22-dec.png" alt="Tracker showing 22 December" /><br /><sub><b>Day-by-day navigation</b></sub></td>
    <td><img src="00_UT/01-sign-in.png" alt="Sign-in screen" /><br /><sub><b>Sign in and account creation</b></sub></td>
  </tr>
</table>

### To-Do Planner

<table>
  <tr>
    <td width="50%"><img src="00_UT/06-todo-all-tasks.png" alt="All tasks" /><br /><sub><b>All tasks with due dates and priority</b></sub></td>
    <td width="50%"><img src="00_UT/20-todo-add-task.png" alt="Adding a task" /><br /><sub><b>Adding a task with date, time and category</b></sub></td>
  </tr>
  <tr>
    <td><img src="00_UT/07-todo-personal-category.png" alt="Personal category" /><br /><sub><b>Category view with completed tasks</b></sub></td>
    <td><img src="00_UT/08-todo-empty-category.png" alt="Empty category" /><br /><sub><b>Empty category</b></sub></td>
  </tr>
</table>

### Dashboard and Month View

<table>
  <tr>
    <td width="50%"><img src="00_UT/09-dashboard-daily-summary.png" alt="Dashboard daily summary" /><br /><sub><b>Completion percentage per date</b></sub></td>
    <td width="50%"><img src="00_UT/10-dashboard-weekly-tasks.png" alt="Dashboard weekly tasks" /><br /><sub><b>Daily and weekly breakdown</b></sub></td>
  </tr>
  <tr>
    <td><img src="00_UT/11-month-view-daily.png" alt="Month view of daily activities" /><br /><sub><b>Monthly grid: daily activities</b></sub></td>
    <td><img src="00_UT/12-month-view-weekly.png" alt="Month view of weekly activities" /><br /><sub><b>Monthly grid: weekly activities</b></sub></td>
  </tr>
</table>

### Activity Setup

<table>
  <tr>
    <td width="50%"><img src="00_UT/13-setup-daily-activities.png" alt="Daily activity setup" /><br /><sub><b>Daily activities</b></sub></td>
    <td width="50%"><img src="00_UT/14-setup-weekly-activities.png" alt="Weekly activity setup" /><br /><sub><b>Weekly activities and weekdays</b></sub></td>
  </tr>
  <tr>
    <td><img src="00_UT/15-setup-edit-activity.png" alt="Inline activity editor" /><br /><sub><b>Inline editing and renaming</b></sub></td>
    <td><img src="00_UT/16-get-app-menu-purple-theme.png" alt="Get App menu in the purple theme" /><br /><sub><b>Get App menu, purple theme</b></sub></td>
  </tr>
</table>

### Windows Notifications

<table>
  <tr>
    <td width="50%"><img src="00_UT/17-reminders-enabled.png" alt="Reminders enabled notification" /><br /><sub><b>Reminders switched on</b></sub></td>
    <td width="50%"><img src="00_UT/19-todo-task-reminder.png" alt="Task due notification" /><br /><sub><b>Task due notification</b></sub></td>
  </tr>
</table>

## Key Features

| Area | Capabilities |
|---|---|
| **Tracker** | Daily activities sorted by time, weekly activities filtered by weekday, previous/next/today navigation, live completion counters |
| **To-Do** | Smart lists (Tasks, Important, Planned), categories (Learning, Notes, Doubt, Work, Personal), search, due date and time, priority, drag to reorder or move, edit dialog |
| **Dashboard** | History list with daily and weekly counts, completion percentage ring, Done/Missed detail per date |
| **Month View** | Calendar grid per activity, colour-coded as done, missed or no record |
| **Setup** | Add, edit, rename and remove activities; assign category, time and weekdays. Renaming carries history forward |
| **Backup** | Export and import activities, categories, times and tracking history as JSON. To-do tasks are stored in the cloud and are not part of the backup file |
| **Reminders** | Native Windows notifications, system tray, optional start with Windows |
| **Appearance** | Dark, light and purple themes, with Windows caption buttons matched to the theme |
| **Accounts** | Email and password sign-in, account creation, password reset |

New accounts start with a default routine of daily and weekly activities that can be changed on the Setup page.

## Technology Stack

| Layer | Technology | Role |
|---|---|---|
| Desktop runtime | Electron 42 | Window, tray, notifications, local file server |
| UI framework | Next.js 16.5 (App Router, static export) | Pages and routing |
| UI library | React 19 | Components and state |
| Styling | Plain CSS with custom properties | Themes and layouts |
| Backend service | Supabase (`@supabase/supabase-js` 2) | Authentication, PostgreSQL, Realtime |
| Packaging | Electron Forge 7 | Squirrel installer and portable ZIP |

## System Architecture

```mermaid
flowchart LR
  subgraph PC["Windows PC"]
    subgraph Main["Electron main process"]
      SRV["HTTP server<br/>localhost:47821"]
      TRAY["Tray and notifications"]
    end
    subgraph Renderer["Renderer process"]
      UI["React pages"]
      STORE["Data layer<br/>store.js / cloud.js"]
    end
    FILES[("Static export<br/>web/")]
  end
  subgraph SB["Supabase"]
    AUTH["Auth"]
    DB[("PostgreSQL<br/>user_data")]
    RT["Realtime"]
  end
  FILES --> SRV --> UI
  UI --> STORE
  UI -- "preload bridge (IPC)" --> TRAY
  STORE --> DB
  UI --> AUTH
  DB --> RT --> UI
```

### Architectural Decisions

| Decision | Rationale |
|---|---|
| Static export instead of a Next.js server | The packaged app needs no server-side runtime; the main process only serves files |
| Fixed port `47821` | Keeps the browser origin stable, so the session persists between launches and the reset link resolves |
| One JSONB row per user and data type | A single table and a single security policy cover all features |
| Merge on write | Edits from several devices are combined rather than overwritten |
| `fetch`-shaped data layer | `apiFetch()` keeps `/api/...` paths and response shapes while running entirely in the client |

## Frontend Architecture

| Route | Screen |
|---|---|
| `/` | Redirects to `/tracker` |
| `/tracker` | Daily and weekly check-off |
| `/todo` | Task planner |
| `/dashboard` | History and completion statistics |
| `/month-view` | Monthly grid |
| `/setup` | Activity management |
| `/reset-password` | New password form opened from the email link |

**Component hierarchy**

- `AppShell` provides the title bar, sidebar, theme switching, backup buttons, reminders and sign-out.
- `AuthGate` renders the sign-in form until a session exists, and remounts page content when the account changes.
- `Navbar`, `HeaderLinks`, `Reminders`, `Pick`, `PasswordInput` and `CategoryPill` are shared controls.
- `todo/MobileTodo`, `todo/TaskSheet` and `todo/useHoldDrag` provide the narrow-screen task layout, including touch hold-and-drag. It applies at widths of 768 px and below; the desktop window has a minimum width of 940 px.

**Hooks**

| Hook | Purpose |
|---|---|
| `useCached` | Keeps the last data in memory so revisited pages render immediately; cleared on sign-out |
| `useRemoteVersion` | Triggers a reload on remote changes, window focus, network recovery or a failed save |
| `useIsMobile` | Media query matching |
| `useFillHeight` | Sizes the task panel to the window |

## Desktop Shell (Backend)

`electron/main.js` is the application's local backend.

| Responsibility | Implementation |
|---|---|
| Single instance | `requestSingleInstanceLock`; a second launch focuses the existing window |
| File serving | Node `http` server on `localhost:47821` serving the `web/` export, resolving `.html` and `index.html` |
| Window | 1280 x 820 (minimum 940 x 620), custom title bar with themed overlay |
| Tray | Open, Start with Windows, Test notification, Quit |
| Background operation | Closing hides the window; background throttling is disabled so reminder timers stay accurate |
| External links | `http` and `https` links open in the default browser |
| Installer events | `electron-squirrel-startup` |

**Preload bridge (`window.desktop`)**

| Method | IPC channel | Action |
|---|---|---|
| `theme(color, symbolColor)` | `theme` | Recolours the title bar overlay |
| `show()` | `show` | Restores and focuses the window |
| `notify(title, body)` | `notify` | Shows a Windows notification |

## Database

All data is held in one PostgreSQL table, defined in [`supabase/schema.sql`](supabase/schema.sql).

```mermaid
erDiagram
  AUTH_USERS ||--o{ USER_DATA : owns
  USER_DATA {
    uuid user_id PK, FK
    text key PK
    jsonb value
    text device
    timestamptz updated_at
  }
```

| Column | Type | Notes |
|---|---|---|
| `user_id` | `uuid` | Defaults to `auth.uid()`, cascades on user deletion |
| `key` | `text` | Data type identifier |
| `value` | `jsonb` | Document for that key |
| `device` | `text` | Identifier of the last writer, used to ignore its own Realtime events |
| `updated_at` | `timestamptz` | Optimistic concurrency token |

The table has Row Level Security enabled and is part of the `supabase_realtime` publication.

| Key | Content |
|---|---|
| `activities` | Daily activity names and weekly activities with weekdays |
| `activity_meta` | Category and time per activity |
| `activity_history` | Completion state per date |
| `personal-tracker-todos` | Ordered task list |
| `push-subscriptions` | Web Push subscriptions, used by browser clients |

<details>
<summary><b>JSON document shapes</b></summary>

```json
{
  "activities": {
    "daily": ["Fajr Salah", "Gym Workout (30 min)"],
    "weekly": [{ "name": "Habit Tracking Review", "days": ["Sun"] }]
  },
  "activity_meta": {
    "Fajr Salah": { "category": "Salah", "time": "05:30" }
  },
  "activity_history": {
    "2026-12-25": {
      "daily": { "Fajr Salah": false, "Gym Workout (30 min)": true },
      "weekly": {}
    }
  },
  "personal-tracker-todos": [
    {
      "id": 1798192800000,
      "task": "Attend RAG Lecture",
      "category": "Learning",
      "completed": false,
      "important": false,
      "due": "2026-12-25",
      "dueTime": "11:59",
      "note": "",
      "createdAt": "2026-12-25T06:00:00.000Z"
    }
  ]
}
```

</details>

## Data API Reference

The interface calls `apiFetch(path, options)` from `src/lib/store.js`. These are in-process functions that read and write Supabase; they are not network HTTP endpoints.

| Method | Path | Operation |
|---|---|---|
| `GET` | `/api/activities` | Read activities, seeding defaults for a new account |
| `POST` | `/api/activities` | Merge and save activities |
| `GET` | `/api/activities/meta` | Read categories and times |
| `POST` | `/api/activities/meta` | Merge and save categories and times |
| `POST` | `/api/activities/rename` | Rename or edit an activity and migrate its history |
| `GET` | `/api/history` | Read completion history |
| `POST` | `/api/history` | Save one tick: `{ date, type, name, value }` |
| `GET` | `/api/todos` | Read tasks |
| `POST` | `/api/todos` | Add a task |
| `PATCH` | `/api/todos/:id` | Update a task |
| `DELETE` | `/api/todos/:id` | Delete a task |
| `POST` | `/api/todos/reorder` | Move a task: `{ from, to }` |
| `GET` | `/api/backup` | Build the export document |
| `POST` | `/api/backup` | Restore activities, categories, times and history |

## Synchronisation and Conflict Handling

`src/lib/cloud.js` implements safe writes shared with the companion clients.

```mermaid
sequenceDiagram
  participant UI
  participant Q as Write queue
  participant DB as Supabase
  UI->>UI: Apply change instantly
  UI->>Q: Enqueue change
  Q->>DB: Read value and updated_at
  Q->>Q: Apply change to latest value
  Q->>DB: Update where updated_at matches
  alt Row changed meanwhile
    Q->>DB: Read and retry, up to 5 attempts
  end
  DB-->>UI: Realtime event on other devices
```

- **Serialised writes:** a promise queue runs saves one at a time.
- **Optimistic concurrency:** an update succeeds only if `updated_at` is unchanged; duplicate inserts are retried.
- **Three-way merge:** `merge3` combines the last value seen, the local value and the cloud value for Setup page saves, preserving additions, deletions and ordering.
- **Pending ticks:** a tick still being saved is re-applied over a refresh that started before it reached the cloud.
- **Safe rename:** new keys are written before old ones are removed, so an interrupted rename can be retried without data loss.

## Reminders

| Rule | Value |
|---|---|
| Check interval | Every 20 seconds, and on visibility change |
| Default time for date-only tasks | 09:00 |
| Catch-up window for missed reminders | 1 hour |
| Duplicate protection | The last 200 delivered reminder IDs are stored locally |
| Desktop default | On, until switched off with the bell button |

Completed tasks and tasks without a due date are not notified. Reminders require a signed-in session and a running application.

## Authentication and Security

Authentication uses Supabase Auth with email and password: sign-up (with email confirmation when the project requires it), sign-in, password reset by email link, and local sign-out. A new password must have at least 6 characters.

| Control | Implementation |
|---|---|
| Data isolation | Row Level Security policy `own rows`: authenticated users access only rows where `auth.uid() = user_id` |
| Client credentials | Only the Supabase publishable key is used in the app |
| Secrets in Git | `.env` files, keys and certificates are excluded by `.gitignore` |
| Renderer isolation | Node integration is off and context isolation is on (Electron defaults); the preload script exposes three methods |
| Navigation | New windows are denied; web links open externally |
| Local server | Bound to `localhost`, serving files from the export directory |
| Packaging | Application code is bundled into an ASAR archive |

## Project Structure

```text
.
├── 00_UT/                  Application screenshots
├── electron/
│   ├── main.js             Main process: server, window, tray, notifications
│   ├── preload.js          IPC bridge
│   ├── icon.ico
│   └── tray.png
├── public/                 Favicon and application icons
├── src/
│   ├── app/                Routes and stylesheets
│   ├── components/         Shell, authentication and UI components
│   └── lib/                Data layer, sync, reminders, configuration, hooks
├── supabase/schema.sql     Table, security policy and Realtime setup
├── check-env.js            Pre-build configuration check
├── forge.config.js         Packaging configuration
├── next.config.mjs         Static export configuration
└── package.json
```

## Configuration

Create `.env` in the project root from [`.env.example`](.env.example).

| Variable | Required | Description |
|---|---|---|
| `VITE_SUPABASE_URL` | Yes | Supabase project URL |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | Yes | Supabase publishable key |

Values are embedded at build time, so rebuild after changing them.

| Setting | Location |
|---|---|
| Page transition duration (default 0.3 s) | `src/lib/uiConfig.js` |
| Default activities and activity categories | `src/lib/activityConfig.js` |
| To-do categories, icons and colours | `src/lib/todoConfig.js` |

## Installation and Development

### Prerequisites

- Windows
- Node.js 22.12 or later, with npm
- A Supabase project

### Supabase Setup

1. Run [`supabase/schema.sql`](supabase/schema.sql) once in the SQL Editor of a new project.
2. Add `http://localhost:47821/reset-password` to the redirect URLs.
3. Copy the project URL and publishable key into `.env`.

### Commands

| Command | Result |
|---|---|
| `npm install` | Install dependencies |
| `npm start` | Check configuration, build and launch the desktop app |
| `npm run make` | Check configuration, build and create the installer and ZIP |
| `npm run build:web` | Build the static interface into `web/` |

## Error Handling and Validation

| Scenario | Behaviour |
|---|---|
| Missing or template `.env` values | `check-env.js` stops `start` and `make` with instructions |
| Load or save failure | An alert explains the failure; a failed save also reloads cloud data |
| Expired or used reset link | The reset page explains how to request a new one |
| Password mismatch or too short | Inline message before submission |
| Duplicate activity name | Rejected on add and rename |
| Invalid backup file | Rejected; restore asks for confirmation first |
| Local port unavailable | Error dialog, then the application exits |
| Notification failure | Error dialog with the reason |

## Performance

- Pages are pre-rendered as static files and served from the local machine.
- In-memory caching shows previously loaded data immediately while it refreshes.
- Changes appear in the interface before the cloud save completes.
- Realtime events from the same device are ignored to avoid redundant reloads.

## Build, Packaging and Quality

```mermaid
flowchart LR
  A["check-env.js"] --> B["next build<br/>static export to web/"]
  B --> C["electron-forge make"]
  C --> D["Squirrel installer"]
  C --> E["Portable ZIP"]
```

The package contains only the Electron code, the exported pages and runtime dependencies. `check-env.js` guards against building without valid configuration. Functional behaviour is documented by the [screenshots](#screenshots).

## Related Applications

Personal Habit Tracker is available on three platforms. All three use the same Supabase account and data.

| Platform | Get the app | Source code |
|---|---|---|
| **Web** | [Open live app](https://habit-tracker-riyaz.vercel.app/tracker) | [Repository](https://github.com/786riyaz/Personal_Habit_Tracker___NextJS) |
| **Windows** (this project) | [Download](https://github.com/786riyaz/Electron___Projects/releases/tag/Personal_Habit_Tracker_3_SupaBase_FireBase) | [Repository](https://github.com/786riyaz/Electron___Projects/tree/main/03_Personal_Habit_Tracker-Supabase-Firebase) |
| **Android** | [Download APK](https://github.com/786riyaz/React_Native___Projects/releases/tag/Personal_Habit_Tracker_3_Supabase_FireBase) | [Repository](https://github.com/786riyaz/React_Native___Projects/tree/main/03_Personal_Habit_Tracker-Supabase-Firebase) |

**Stand-alone editions** (no account sync): [Web](https://786riyaz.github.io/Personal_Habit_Tracker___ReactJS) · [Windows](https://github.com/786riyaz/Electron___Projects/releases/tag/Habit_Tracker_1) · [Android](https://github.com/786riyaz/React_Native___Projects/releases/tag/Habit_Tracker_1)

```mermaid
flowchart LR
  W[Web] <--> S[(Supabase)]
  D[Windows] <--> S
  M[Android] <--> S
```

## Developer

**Riyaz Pathan** · [github.com/786riyaz](https://github.com/786riyaz)
