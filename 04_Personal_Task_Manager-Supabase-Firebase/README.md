<div align="center">

<img src="assets/icon.png" width="96" alt="Personal Task Manager icon" />

# Personal Task Manager

**Plan your day, one task at a time: a desktop task planner with cloud sync, offline editing and native reminders.**

![Version](https://img.shields.io/badge/version-1.0.0-0f766e)
![Electron](https://img.shields.io/badge/Electron-44-47848F?logo=electron&logoColor=white)
![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-Auth%20%7C%20Postgres-3FCF8E?logo=supabase&logoColor=white)

<img src="00_UT/14-my-day-task-progress.png" width="90%" alt="My Day view with task progress" />

**Personal Task Manager on every platform:** [Web](https://786riyaz.github.io/Personal_Task_Manager___React_JS/) · [Windows](https://github.com/786riyaz/Electron___Projects/releases/tag/Personal_Task_Manager_4_Supabase_FireBase) · [Android](https://github.com/786riyaz/React_Native___Projects/releases/tag/Personal_Task_Manager_4_Supabase_FireBase)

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
- [Desktop Shell](#desktop-shell)
- [Database](#database)
- [Data Access and Offline Sync](#data-access-and-offline-sync)
- [Important Technical Implementations](#important-technical-implementations)
- [Authentication and Security](#authentication-and-security)
- [Project Structure](#project-structure)
- [Installation and Development](#installation-and-development)
- [Error Handling and Validation](#error-handling-and-validation)
- [Performance](#performance)
- [Build, Packaging and Quality](#build-packaging-and-quality)
- [Related Applications](#related-applications)
- [Developer](#developer)
- [License](#license)

## Overview

Personal Task Manager organises work into lists and groups, with a focused **My Day** view, due dates, reminders, repeating tasks, subtasks and progress tracking. It is an Electron desktop application with a React and TypeScript interface, backed by Supabase.

Changes appear immediately, are queued on the device while offline and are sent when the connection returns. Each account can access only its own data.

## Quick Start

### Run
1. Put your existing `.env` in this folder (see `.env.example`).
2. `npm i && npm run make`

Needs Node.js 22.12+. The installer is created in `out/make/`
(Windows: `out/make/squirrel.windows/x64/Personal Task Manager Setup.exe`). Build on the OS you want to run on.

### Supabase setting (required once)
Authentication > URL Configuration > Redirect URLs: add `taskmanager://auth`
This lets password reset and sign-up confirmation emails open the desktop app.
Brevo SMTP stays configured in Supabase as before. The database is unchanged.

### Notes
- Closing the window keeps the app in the system tray so reminders still fire. Use Tray > Quit to exit; no reminders fire after quitting.
- Email links work with the installed app.
- `npm start` runs it without building an installer.

## Screenshots

### My Day

<table>
  <tr>
    <td width="50%"><img src="00_UT/10-my-day-light-theme.png" alt="My Day in light theme" /><br /><sub><b>Light theme with completed tasks</b></sub></td>
    <td width="50%"><img src="00_UT/12-sign-in.png" alt="Sign-in screen" /><br /><sub><b>Sign in, sign up and password reset</b></sub></td>
  </tr>
</table>

### Lists, Groups and Task Details

<table>
  <tr>
    <td width="50%"><img src="00_UT/09-list-with-groups.png" alt="List with groups" /><br /><sub><b>Grouped tasks within a list</b></sub></td>
    <td width="50%"><img src="00_UT/13-task-progress-in-groups.png" alt="Task progress within groups" /><br /><sub><b>Partial progress indicators</b></sub></td>
  </tr>
  <tr>
    <td><img src="00_UT/06-task-details-panel.png" alt="Task details panel" /><br /><sub><b>Schedule, reminder, repeat and subtasks</b></sub></td>
    <td><img src="00_UT/03-important-tasks.png" alt="Important tasks" /><br /><sub><b>Important tasks</b></sub></td>
  </tr>
</table>

### Planning and Review

<table>
  <tr>
    <td width="50%"><img src="00_UT/04-planned-tasks.png" alt="Planned tasks" /><br /><sub><b>Planned, ordered by due date</b></sub></td>
    <td width="50%"><img src="00_UT/05-calendar-month-view.png" alt="Calendar month view" /><br /><sub><b>Calendar with daily agenda</b></sub></td>
  </tr>
  <tr>
    <td><img src="00_UT/07-weekly-report.png" alt="Weekly report" /><br /><sub><b>Weekly completion report</b></sub></td>
    <td><img src="00_UT/08-trash.png" alt="Trash" /><br /><sub><b>Trash with restore</b></sub></td>
  </tr>
</table>

### Notifications and Data Management

<table>
  <tr>
    <td width="50%"><img src="00_UT/01-my-day-reminder-notification.png" alt="Reminder notification" /><br /><sub><b>Reminder notification</b></sub></td>
    <td width="50%"><img src="00_UT/02-my-day-due-notification.png" alt="Due time notification" /><br /><sub><b>Due time notification</b></sub></td>
  </tr>
  <tr>
    <td colspan="2" align="center"><img src="00_UT/11-backup-and-cleanup.png" width="50%" alt="Backup and cleanup menu" /><br /><sub><b>Backup and cleanup</b></sub></td>
  </tr>
</table>

## Key Features

| Area | Capabilities |
|---|---|
| **My Day** | Daily focus list with completion bar, suggestions from yesterday and due today, "Work on this now" pinning |
| **Lists and groups** | Create, rename, delete and reorder lists; collapsible groups with progress bars; drag tasks between lists and groups |
| **Tasks** | Multiline titles, important flag, due date and time, reminders, daily/weekly/monthly repeat, subtasks, progress in 10% steps |
| **Smart views** | Important, Planned, Search |
| **Calendar** | Week and month modes with agenda |
| **Weekly report** | Completions per day for the last 7 days, and per list |
| **Trash** | Restore deleted lists, groups and tasks for 7 days; undo toast after deleting a task |
| **Backup** | JSON export and non-destructive import |
| **Cleanup** | Delete completed tasks, all tasks or all data, each with confirmation |
| **Appearance** | Dark and light themes |

### Keyboard Shortcuts

| Key | Action |
|---|---|
| `1` / `2` / `3` | My Day / Important / Planned |
| `R` | Weekly report |
| `N` | Focus the new task box |
| `/` | Focus search |
| `T` | Toggle theme |
| `Ctrl` + `Enter` | Save the new task (`Enter` adds a line) |
| `Esc` | Close task details |

Single-key shortcuts are inactive while typing in a field.

## Technology Stack

| Layer | Technology |
|---|---|
| Desktop runtime | Electron 44 |
| UI | React 18, TypeScript 5 |
| Build tool | Vite 6 |
| Styling | Tailwind CSS 4, CSS custom properties, Plus Jakarta Sans |
| Server state | TanStack Query 5 |
| Drag and drop | dnd-kit |
| Backend | Supabase (authentication, PostgreSQL, `pg_cron`) |
| Email delivery | Brevo SMTP, configured in Supabase |
| Packaging | Electron Forge 7 |

## System Architecture

```mermaid
flowchart LR
  subgraph PC["Desktop"]
    MAIN["Electron main process<br/>window, tray, notifications, deep links"]
    BRIDGE["Preload bridge"]
    UI["React interface"]
    CACHE[("localStorage<br/>cache and outbox")]
  end
  subgraph SB["Supabase"]
    AUTH["Auth"]
    DB[("PostgreSQL")]
    CRON["pg_cron<br/>trash purge"]
  end
  MAIL["Email link<br/>taskmanager://auth"]
  UI <--> BRIDGE <--> MAIN
  UI <--> CACHE
  UI <--> AUTH
  UI <--> DB
  CRON --> DB
  AUTH -. "Brevo SMTP" .-> MAIL --> MAIN
```

### Architectural Decisions

| Decision | Rationale |
|---|---|
| No custom application server | The client talks to Supabase directly; Row Level Security enforces ownership |
| Custom `app://` protocol | Serves the built interface from a standard, secure origin |
| `taskmanager://` deep link | Returns email confirmation and password reset to the desktop app |
| Client-generated UUIDs | Records can be created offline and referenced immediately |
| Soft delete | Allows undo and restore before permanent removal |

## Frontend Architecture

| File | Responsibility |
|---|---|
| `main.tsx` | Session handling, deep-link sign-in, new password screen |
| `App.tsx` | Login, navigation, views, drag and drop, shortcuts |
| `ui.tsx` | Task composer, task row, drop zones, details panel |
| `features.tsx` | Calendar, Trash, Backup, date shortcuts |
| `extras.tsx` | Sidebar list item, reminders, weekly report, dialogs |
| `fields.tsx` | Date, 12-hour time and password inputs |
| `data.ts` | Queries, offline queue and data operations |
| `lib.ts` | Supabase client, types, date and recurrence helpers |

## Desktop Shell

`electron/main.cjs` handles:

- A single application instance.
- The `app://` protocol, restricted to files inside `dist/`.
- The `taskmanager://` protocol for email links.
- Saving and restoring window size, position and maximised state.
- A tray icon; closing the window hides it while the tray is available.
- Native notifications, alerts, edit context menus and theme matching.

**Preload API (`window.desktop`)**

| Method | Purpose |
|---|---|
| `alert(message)` | Native message box |
| `theme(theme)` | Match the native theme and window background |
| `notify(title, body)` | Show a notification |
| `takeAuthLink()` | Retrieve a pending email link |
| `onAuthLink(fn)` | Subscribe to new email links |

## Database

```mermaid
erDiagram
  AUTH_USERS ||--o{ LISTS : owns
  LISTS ||--o{ TASK_GROUPS : contains
  LISTS ||--o{ TASKS : contains
  TASK_GROUPS |o--o{ TASKS : groups
  TASKS ||--o{ SUBTASKS : has
  LISTS {
    uuid id PK
    uuid user_id FK
    text name
    float position
    boolean is_my_day
    timestamptz deleted_at
  }
  TASK_GROUPS {
    uuid id PK
    uuid list_id FK
    text name
    float position
    timestamptz deleted_at
  }
  TASKS {
    uuid id PK
    uuid list_id FK
    uuid group_id FK
    text title
    boolean is_important
    boolean is_completed
    date due_date
    time due_time
    timestamptz reminder_at
    text repeat_rule
    timestamptz deleted_at
  }
  SUBTASKS {
    uuid id PK
    uuid task_id FK
    text title
    boolean is_completed
    float position
  }
```

<details>
<summary><b>Additional columns and constraints</b></summary>

| Item | Detail |
|---|---|
| `user_id` | Present on all four tables, defaults to `auth.uid()` |
| `tasks` state columns | `completed_at`, `my_day_date`, `is_current`, `position` |
| `tasks` progress columns | `progress_done`, `progress_total`, validated by `tasks_progress_check` |
| Timestamps | `created_at` on lists, groups and tasks; `updated_at` on tasks, maintained by trigger |
| Repeat rule | `daily`, `weekly` or `monthly` |
| Ownership integrity | Composite foreign keys include `user_id` |
| Group deletion | A group's tasks remain in the list |
| My Day | A unique index allows one My Day list per user |

</details>

| Migration | Purpose |
|---|---|
| [`001_schema.sql`](supabase/001_schema.sql) | Tables, indexes, trigger, Row Level Security, grants |
| [`002_phase2.sql`](supabase/002_phase2.sql) | My Day list, due time, reminders, current task |
| [`003_trash.sql`](supabase/003_trash.sql) | Soft delete and daily purge at 03:00 of items trashed over 7 days |
| [`004_progress.sql`](supabase/004_progress.sql) | Partial task progress |

## Data Access and Offline Sync

The app uses the Supabase client directly; it exposes no HTTP API of its own. All operations are in `src/data.ts`.

| Operation | Database action |
|---|---|
| Load | Select all four tables ordered by `position` |
| Add | `upsert` |
| Edit | `update` by `id` |
| Bulk trash | `update` in batches of 100 |
| Delete list, group or task | Sets `deleted_at` |
| Delete subtask | `delete` |

```mermaid
sequenceDiagram
  participant U as User
  participant A as App
  participant O as Outbox
  participant S as Supabase
  U->>A: Change a task
  A->>A: Update the screen
  A->>O: Queue operation
  alt Online
    O->>S: Send in order
    A->>S: Refresh data
  else Offline or server error
    O->>O: Keep for retry
  end
```

- The queue is retried every 15 seconds and when the network returns.
- Data is refreshed every 30 seconds, with queued changes applied on top.
- The last loaded data is cached per account for use when a load fails for lack of network.

## Important Technical Implementations

**Reminders.** Every 15 seconds, and when the window becomes visible, open tasks are checked. A reminder whose time has passed fires once. A due date with a time also fires once, if it passed within the last 24 hours. Delivered notifications are recorded locally to prevent repeats.

**Recurrence.** Completing a repeating task creates the next occurrence and copies its subtasks. Monthly dates are limited to the last day of shorter months.

**Ordering.** A dragged task receives a position between its neighbours, so other tasks do not need rewriting.

**Backup.** Export saves visible lists, groups, tasks and subtasks. Import adds missing records and restores trashed ones without overwriting live data, and rejects a backup belonging to another account.

**First run.** A My Day list is created automatically. Default lists (Work, Personal, Grocery, Learning, Entertainment) can be added with one click.

## Authentication and Security

Supabase Auth provides email and password sign-up, sign-in, password reset and sign-out. Passwords have a minimum length of 6 in the interface. Email links return through `taskmanager://auth`, where the app establishes the session.

| Control | Implementation |
|---|---|
| Data isolation | Row Level Security on all four tables |
| Renderer | Sandbox and context isolation on, Node integration off |
| Navigation | In-window navigation blocked; new windows denied; `https` links open in the browser |
| Local files | `app://` requests outside `dist/` are rejected |
| Secrets | `.env` is excluded from Git |
| Packaging | ASAR archive |

## Project Structure

```text
.
├── 00_UT/              Application screenshots
├── assets/             Application and tray icons
├── electron/           Main process and preload script
├── scripts/            Environment check
├── src/                React and TypeScript interface
├── supabase/           SQL migrations
├── forge.config.cjs    Packaging configuration
├── vite.config.ts
├── tsconfig.json
└── package.json
```

## Installation and Development

### Prerequisites

- Node.js 22.12 or later, with npm
- A Supabase project

### Environment Variables

| Variable | Description |
|---|---|
| `VITE_SUPABASE_URL` | Supabase project URL |
| `VITE_SUPABASE_ANON_KEY` | Supabase anon or publishable key |

Values are embedded at build time.

### New Supabase Project

1. Run migrations `001` to `004` in order in the SQL Editor.
2. Add the redirect URL `taskmanager://auth`.

### Commands

| Command | Result |
|---|---|
| `npm install` | Install dependencies |
| `npm start` | Check settings, build and launch |
| `npm run make` | Check settings, build and package |
| `npm run build` | Build the interface into `dist/` |
| `npm run typecheck` | Type-check the source |

## Error Handling and Validation

| Scenario | Behaviour |
|---|---|
| Missing settings | The environment check stops `start` and `make` |
| Network or server error on save | Change stays queued and is retried |
| Rejected save | The reason is shown and the operation is dropped |
| Failed load | Cached data is used offline; otherwise an error is shown |
| Invalid or expired email link | Message with a prompt to request a new link |
| Invalid or foreign backup | Import is refused |
| Bulk deletion | Confirmation required |

## Performance

- Screen updates happen before the server responds.
- A local outbox and cache keep the app usable through interruptions.
- Bulk operations are batched.
- The interface is bundled by Vite and loaded from disk.

## Build, Packaging and Quality

| Platform | Output |
|---|---|
| Windows | Squirrel installer |
| macOS | ZIP |
| Linux | DEB package |

The package includes the built interface, Electron code, runtime dependencies and icons. Code quality is supported by strict TypeScript settings and `npm run typecheck`.

## Related Applications

Personal Task Manager is available on three platforms. All three use the same Supabase account and data.

| Platform | Get the app | Source code |
|---|---|---|
| **Web** | [Open live app](https://786riyaz.github.io/Personal_Task_Manager___React_JS/) | [Repository](https://github.com/786riyaz/Personal_Task_Manager___React_JS) |
| **Windows** (this project) | [Download](https://github.com/786riyaz/Electron___Projects/releases/tag/Personal_Task_Manager_4_Supabase_FireBase) | [Repository](https://github.com/786riyaz/Electron___Projects/tree/main/04_Personal_Task_Manager-Supabase-Firebase) |
| **Android** | [Download APK](https://github.com/786riyaz/React_Native___Projects/releases/tag/Personal_Task_Manager_4_Supabase_FireBase) | [Repository](https://github.com/786riyaz/React_Native___Projects/tree/main/04_Personal_Task_Manager-Supabase-Firebase) |

```mermaid
flowchart LR
  W[Web] <--> S[(Supabase)]
  D[Windows] <--> S
  M[Android] <--> S
```

## Developer

**Riyaz Pathan** · [github.com/786riyaz](https://github.com/786riyaz)

## License

This project is declared `UNLICENSED` in `package.json`.
