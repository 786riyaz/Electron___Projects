# Personal Habit Tracker for Windows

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
