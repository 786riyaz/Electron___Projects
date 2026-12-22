<div align="center">

# Personal Activity Tracker

**An offline desktop app for daily habits, weekly routines and to-dos**

![Electron](https://img.shields.io/badge/Electron-41-47848F?logo=electron&logoColor=fff) ![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=000) ![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=fff) ![Electron Forge](https://img.shields.io/badge/Electron_Forge-7-2F3241) ![License](https://img.shields.io/badge/License-MIT-green)

[![Download for Windows](https://img.shields.io/badge/Download-Windows_EXE-2ea44f?logo=github)](https://github.com/786riyaz/Electron___Projects/releases/tag/Habit_Tracker_1)

</div>

<p align="center"><img src="00_UT/01_Tracker-Purple.png" width="95%" alt="Tracker, purple theme" /></p>

## Contents

[Download](#download) · [Overview](#overview) · [Screenshots](#screenshots) · [Features](#key-features) · [Technology](#technology-stack) · [Architecture](#architecture) · [Implementation](#core-implementation) · [Data](#data-model) · [Security](#security-and-privacy) · [Structure](#project-structure) · [Setup](#installation-and-development) · [Packaging](#packaging-and-distribution) · [Quality](#validation-performance-and-quality) · [Developer](#developer) · [License](#license)

## Download

Get the Windows installer from the [Habit Tracker release](https://github.com/786riyaz/Electron___Projects/releases/tag/Habit_Tracker_1): download the `.exe` file under **Assets** and run it. No Node.js or other setup is needed.

## Overview

Personal Activity Tracker plans and records a day in one place: timed daily activities, weekday-specific weekly activities and a categorised to-do list, with history and month-level review. Data stays on the computer, with no account, server or internet service required.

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
| Storage | Browser `localStorage` |
| Linting | ESLint 9 |

## Architecture

```mermaid
flowchart LR
  M[Electron main process<br/>src/main.js] -->|loads index.html| R[React renderer<br/>react-app/dist]
  R --> A[App state]
  A --> P[Tracker · Dashboard<br/>Month View · Setup]
  A <--> L[(localStorage)]
  T[To-do page] <--> L
  A <--> J[JSON backup file]
```

| Decision | Purpose |
|---|---|
| Separate `react-app` workspace | The interface can be developed in a browser independently of Electron |
| `HashRouter` and relative Vite base | Routing and assets work when loaded from local files |
| Built interface shipped as an extra resource | The packaged app loads it from `process.resourcesPath` |
| Local storage only | Fully offline and private, with no database to install |

The main process opens a 1200 × 800 window. There is no backend, HTTP API or authentication; the app is single-user.

## Core implementation

| Component | Responsibility |
|---|---|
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

## Security and privacy

- Activity data is stored locally and is not transmitted.
- The window keeps Electron's secure defaults: Node.js integration off and context isolation on.
- Backup files are unencrypted JSON.

## Project structure

```text
├── src/               # Electron main, preload and renderer entry
├── react-app/
│   └── src/           # Pages, components, configuration and styles
├── 00_UT/             # Screenshots
├── forge.config.js    # Packaging configuration
├── vite.*.config.mjs  # Electron Vite configuration
└── package.json
```

## Installation and development

Requirements: Node.js 20.19 or later and npm.

```bash
npm install
cd react-app
npm install
npm run build
cd ..
npm start
```

For interface-only development, run `npm run dev` inside `react-app`. No environment variables are required.

| Command | Location | Action |
|---|---|---|
| `npm start` | root | Run the desktop app |
| `npm run package` | root | Package the app |
| `npm run make` | root | Create the installer |
| `npm run dev` | `react-app` | Development server |
| `npm run build` | `react-app` | Production interface build |
| `npm run lint` | `react-app` | ESLint |

## Packaging and distribution

```bash
cd react-app && npm run build
cd .. && npm run make
```

On Windows the Squirrel installer is written to `out/make/squirrel.windows/x64/`.

## Validation, performance and quality

- Blank entries are ignored, duplicate activity names are prevented when adding, and weekly activities require at least one day.
- An unreadable backup file is rejected with a message.
- Derived lists are memoised, and all data access is local.
- ESLint includes React Hooks and React Refresh rules.

## Developer

**Riyaz Pathan** · [moh.riyazpathan@gmail.com](mailto:moh.riyazpathan@gmail.com)

## License

Released under the MIT License.
