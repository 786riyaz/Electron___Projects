const { app, BrowserWindow, Menu, Tray, ipcMain, dialog, shell, protocol, net, nativeImage, nativeTheme, screen, Notification } = require('electron')
const path = require('node:path')
const fs = require('node:fs')
const { pathToFileURL } = require('node:url')

if (require('electron-squirrel-startup')) app.quit()
else main()

function main() {
  const SCHEME = 'taskmanager'
  const DIST = path.join(__dirname, '..', 'dist')
  const ASSETS = app.isPackaged ? path.join(process.resourcesPath, 'assets') : path.join(__dirname, '..', 'assets')
  let win = null, tray = null, quitting = false, authLink = null

  // Windows needs this (matching the installer's ID) to show notifications
  if (process.platform === 'win32') app.setAppUserModelId('com.squirrel.PersonalTaskManager.PersonalTaskManager')
  protocol.registerSchemesAsPrivileged([{ scheme: 'app', privileges: { standard: true, secure: true, supportFetchAPI: true } }])
  if (!app.requestSingleInstanceLock()) return app.quit()

  if (process.defaultApp) app.setAsDefaultProtocolClient(SCHEME, process.execPath, [path.resolve(process.argv[1])])
  else app.setAsDefaultProtocolClient(SCHEME)

  const findLink = argv => argv.find(a => a.startsWith(SCHEME + '://'))
  const show = () => {
    if (!win) return
    if (win.isMinimized()) win.restore()
    win.show()
    win.focus()
  }
  const openLink = url => {
    if (!url) return
    authLink = url
    win?.webContents.send('auth-link')
    show()
  }
  authLink = findLink(process.argv) ?? null
  app.on('second-instance', (_, argv) => { openLink(findLink(argv)); show() })
  app.on('open-url', (e, url) => { e.preventDefault(); openLink(url) })

  const stateFile = () => path.join(app.getPath('userData'), 'window.json')
  const loadState = () => {
    try {
      const s = JSON.parse(fs.readFileSync(stateFile(), 'utf8'))
      // ignore a position on a monitor that is no longer connected
      const onScreen = screen.getAllDisplays().some(({ workArea: a }) => s.x >= a.x - 50 && s.y >= a.y - 50 && s.x < a.x + a.width - 100 && s.y < a.y + a.height - 100)
      if (!onScreen) { delete s.x; delete s.y }
      return s
    } catch { return {} }
  }

  function createWindow() {
    const { maximized, ...bounds } = loadState()
    win = new BrowserWindow({
      width: 1280, height: 820, ...bounds, minWidth: 940, minHeight: 600, show: false,
      backgroundColor: '#0f171c', title: 'Personal Task Manager', autoHideMenuBar: true,
      icon: path.join(ASSETS, 'icon.png'),
      webPreferences: {
        preload: path.join(__dirname, 'preload.cjs'),
        contextIsolation: true, sandbox: true, nodeIntegration: false,
        backgroundThrottling: false, // keeps reminder timers on time while hidden
      },
    })
    if (maximized) win.maximize()
    win.once('ready-to-show', () => win.show())
    win.on('close', e => {
      try { fs.writeFileSync(stateFile(), JSON.stringify({ ...win.getNormalBounds(), maximized: win.isMaximized() })) } catch {}
      // closing hides to the tray so reminders keep working
      if (!quitting && tray) { e.preventDefault(); win.hide() }
    })
    win.on('closed', () => { win = null })
    win.webContents.setWindowOpenHandler(({ url }) => {
      if (url.startsWith('https://')) shell.openExternal(url)
      return { action: 'deny' }
    })
    win.webContents.on('will-navigate', e => e.preventDefault())
    win.webContents.on('context-menu', (_, p) => {
      if (p.isEditable) Menu.buildFromTemplate([{ role: 'undo' }, { role: 'redo' }, { type: 'separator' }, { role: 'cut' }, { role: 'copy' }, { role: 'paste' }, { role: 'selectAll' }]).popup()
      else if (p.selectionText) Menu.buildFromTemplate([{ role: 'copy' }]).popup()
    })
    win.loadURL('app://tasks/index.html')
  }

  function createTray() {
    const image = nativeImage.createFromPath(path.join(ASSETS, 'tray.png'))
    try {
      tray = new Tray(image)
    } catch { return }
    tray.setToolTip('Personal Task Manager')
    tray.setContextMenu(Menu.buildFromTemplate([
      { label: 'Open Personal Task Manager', click: show },
      { type: 'separator' },
      { label: 'Quit', click: () => app.quit() },
    ]))
    tray.on('click', show)
  }

  ipcMain.on('alert', (e, message) => {
    dialog.showMessageBoxSync(BrowserWindow.fromWebContents(e.sender), { type: 'info', title: 'Personal Task Manager', message, buttons: ['OK'] })
    e.returnValue = null
  })
  ipcMain.on('theme', (_, theme) => {
    nativeTheme.themeSource = theme === 'light' ? 'light' : 'dark'
    win?.setBackgroundColor(theme === 'light' ? '#f2f5f6' : '#0f171c')
  })
  const shown = new Set() // keeps notifications alive so clicks still work
  ipcMain.handle('notify', (_, { title, body }) => new Promise((resolve, reject) => {
    if (!Notification.isSupported()) return reject(new Error('This system does not support notifications.'))
    const n = new Notification({ title, body })
    shown.add(n)
    n.on('show', () => resolve())
    n.on('failed', (_, error) => { shown.delete(n); reject(new Error(error)) })
    n.on('click', () => { shown.delete(n); show() })
    n.show()
    setTimeout(resolve, 5000)
  }))
  ipcMain.handle('take-auth-link', () => { const url = authLink; authLink = null; return url })

  app.on('before-quit', () => { quitting = true })
  app.on('activate', () => (win ? show() : createWindow()))
  app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit() })

  app.whenReady().then(() => {
    protocol.handle('app', request => {
      const file = path.join(DIST, decodeURIComponent(new URL(request.url).pathname))
      if (!file.startsWith(DIST + path.sep)) return new Response('Not found', { status: 404 })
      return net.fetch(pathToFileURL(file).toString())
    })
    Menu.setApplicationMenu(Menu.buildFromTemplate([
      ...(process.platform === 'darwin' ? [{ role: 'appMenu' }] : []),
      { role: 'fileMenu' }, { role: 'editMenu' }, { role: 'viewMenu' }, { role: 'windowMenu' },
    ]))
    createWindow()
    createTray()
  })
}
