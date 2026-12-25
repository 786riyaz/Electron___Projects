# Personal Task Manager

## Run
1. Put your existing `.env` in this folder (see `.env.example`).
2. `npm i && npm run make`

Needs Node.js 22.12+. The installer is created in `out/make/`
(Windows: `out/make/squirrel.windows/x64/Personal Task Manager Setup.exe`). Build on the OS you want to run on.

## Supabase setting (required once)
Authentication > URL Configuration > Redirect URLs: add `taskmanager://auth`
This lets password reset and sign-up confirmation emails open the desktop app.
Brevo SMTP stays configured in Supabase as before. The database is unchanged.

## Notes
- Closing the window keeps the app in the system tray so reminders still fire. Use Tray > Quit to exit; no reminders fire after quitting.
- Email links work with the installed app.
- `npm start` runs it without building an installer.
