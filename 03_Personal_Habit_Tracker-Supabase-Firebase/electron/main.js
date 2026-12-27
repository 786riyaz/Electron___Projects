const { app, BrowserWindow, Tray, Menu, ipcMain, shell, dialog, Notification } = require('electron');
const http = require('http');
const fs = require('fs');
const path = require('path');

if (require('electron-squirrel-startup')) app.quit();
else start();

function start() {
  // Fixed port: keeps you signed in between launches and is used by the password reset link.
  const PORT = 47821;
  const ORIGIN = `http://localhost:${PORT}`;
  const ROOT = path.join(__dirname, '..', 'web');
  const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css',
    '.png': 'image/png', '.ico': 'image/x-icon', '.json': 'application/json', '.txt': 'text/plain',
    '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
  let win, tray, quitting = false;

  app.commandLine.appendSwitch('lang', 'en-US'); // 12-hour time picker
  app.setAppUserModelId('com.squirrel.PersonalHabitTracker.PersonalHabitTracker');
  if (!app.requestSingleInstanceLock()) return app.quit();

  const show = () => { if (!win) return; if (win.isMinimized()) win.restore(); win.show(); win.focus(); };

  function serve(req, res) {
    let p;
    try { p = decodeURIComponent(new URL(req.url, ORIGIN).pathname); } catch { p = '/'; }
    const base = path.join(ROOT, p);
    const file = base.startsWith(ROOT) && [base, `${base}.html`, path.join(base, 'index.html')]
      .find((f) => fs.existsSync(f) && fs.statSync(f).isFile());
    if (!file) { res.writeHead(404); return res.end('Not found'); }
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream' });
    fs.createReadStream(file).pipe(res);
  }

  const active = new Set(); // keeps notifications alive until closed
  function notify(title, body) {
    const n = new Notification({ title, body, icon: path.join(__dirname, 'icon.ico') });
    active.add(n);
    n.on('click', () => { active.delete(n); show(); });
    n.on('close', () => active.delete(n));
    n.on('failed', (_e, error) => dialog.showErrorBox('Notification failed', String(error)));
    n.show();
  }
  ipcMain.on('notify', (_e, title, body) => notify(title, body));

  app.on('second-instance', show);
  app.on('before-quit', () => { quitting = true; });
  ipcMain.on('show', show);
  ipcMain.on('theme', (_e, color, symbolColor) => {
    try { win?.setTitleBarOverlay({ color, symbolColor }); } catch {}
  });

  app.whenReady().then(() => {
    const server = http.createServer(serve);
    server.on('error', (e) => { dialog.showErrorBox('Personal Habit Tracker could not start', e.message); app.quit(); });
    server.listen(PORT, 'localhost', () => {
      const hidden = process.argv.includes('--hidden');
      win = new BrowserWindow({
        title: 'Personal Habit Tracker', width: 1280, height: 820, minWidth: 940, minHeight: 620,
        titleBarStyle: 'hidden', titleBarOverlay: { color: '#0b1020', symbolColor: '#e5e7eb', height: 39 },
        backgroundColor: '#0b1020', show: !hidden,
        autoHideMenuBar: true, icon: path.join(__dirname, 'icon.ico'),
        webPreferences: { preload: path.join(__dirname, 'preload.js'), backgroundThrottling: false },
      });
      win.webContents.setWindowOpenHandler(({ url }) => {
        if (/^https?:/.test(url)) shell.openExternal(url);
        return { action: 'deny' };
      });
      // Closing hides to the tray so reminders keep working.
      win.on('close', (e) => { if (!quitting) { e.preventDefault(); win.hide(); } });
      win.loadURL(`${ORIGIN}/tracker`);

      tray = new Tray(path.join(__dirname, 'tray.png'));
      tray.setToolTip('Personal Habit Tracker');
      const login = { args: ['--hidden'] };
      // Autostart is on unless the user unticks it in the tray menu.
      const offFlag = path.join(app.getPath('userData'), 'autostart-off');
      if (app.isPackaged && !fs.existsSync(offFlag)) app.setLoginItemSettings({ openAtLogin: true, ...login });
      tray.setContextMenu(Menu.buildFromTemplate([
        { label: 'Open', click: show },
        { label: 'Start with Windows', type: 'checkbox', checked: app.getLoginItemSettings(login).openAtLogin,
          click: (i) => {
            if (i.checked) fs.rmSync(offFlag, { force: true });
            else fs.writeFileSync(offFlag, '');
            app.setLoginItemSettings({ openAtLogin: i.checked, ...login });
          } },
        { label: 'Test notification', click: () => notify('Personal Habit Tracker', 'Notifications are working.') },
        { type: 'separator' },
        { label: 'Quit', click: () => app.quit() },
      ]));
      tray.on('click', show);
    });
  });
}