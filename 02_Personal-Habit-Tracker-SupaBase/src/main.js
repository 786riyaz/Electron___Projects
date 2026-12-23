const { app, BrowserWindow, Menu, Tray, ipcMain, nativeImage } = require('electron');
const path = require('path');

if (require('electron-squirrel-startup')) app.quit();

// Windows shows notifications only for a known app ID (matches the Squirrel shortcut)
app.setAppUserModelId(app.isPackaged ? 'com.squirrel.personal-activity-tracker.PersonalActivityTracker' : process.execPath);

const ICON = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAbklEQVR4nO3UsQ0AIAhEUQd1I/e11QFUIsKBRi6h/q8ipddWcm3UuUShmNO4GCENiyDacRYCFd9GuALQcRJhFV8i/gZYxwdEAAIQAHeA+yMKgDViGrdCkPErAEjEVhyFYMU1IcdhDYRKnIuBRJHrjlH/uraziHAAAAAASUVORK5CYII=';
// Squirrel's launcher keeps the same path across updates
const launcher = path.resolve(path.dirname(process.execPath), '..', path.basename(process.execPath));
let win;
let tray;
let quitting = false;

const show = () => {
  win.show();
  win.focus();
};

function createWindow() {
  win = new BrowserWindow({
    width: 1200,
    height: 800,
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      backgroundThrottling: false, // keep reminder timer and sync running when hidden
    },
  });
  const dist = app.isPackaged
    ? path.join(process.resourcesPath, 'dist')
    : path.join(app.getAppPath(), 'react-app/dist');
  win.loadFile(path.join(dist, 'index.html'));

  // closing hides to the tray so reminders still arrive
  win.on('close', (e) => {
    if (quitting) return;
    e.preventDefault();
    win.hide();
  });
}

function createTray() {
  tray = new Tray(nativeImage.createFromDataURL(ICON));
  tray.setToolTip('Personal Activity Tracker');
  tray.setContextMenu(Menu.buildFromTemplate([
    { label: 'Open', click: show },
    {
      label: 'Start with Windows',
      type: 'checkbox',
      enabled: app.isPackaged,
      checked: app.getLoginItemSettings({ path: launcher }).openAtLogin,
      click: (item) => app.setLoginItemSettings({ openAtLogin: item.checked, path: launcher }),
    },
    { type: 'separator' },
    { label: 'Quit', click: () => app.quit() },
  ]));
  tray.on('click', show);
}

if (!app.requestSingleInstanceLock()) app.quit();
else {
  app.on('second-instance', show);
  app.on('before-quit', () => (quitting = true));
  ipcMain.on('show-window', show);
  app.whenReady().then(() => {
    createWindow();
    createTray();
  });
}
