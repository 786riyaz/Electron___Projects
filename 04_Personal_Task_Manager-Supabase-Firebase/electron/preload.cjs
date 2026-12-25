const { contextBridge, ipcRenderer } = require('electron')

contextBridge.exposeInMainWorld('desktop', {
  alert: message => { ipcRenderer.sendSync('alert', String(message)) },
  theme: theme => ipcRenderer.send('theme', theme),
  notify: (title, body) => ipcRenderer.invoke('notify', { title, body }),
  // email links (password reset, sign-up confirmation) that opened the app
  takeAuthLink: () => ipcRenderer.invoke('take-auth-link'),
  onAuthLink: fn => {
    const handler = () => fn()
    ipcRenderer.on('auth-link', handler)
    return () => ipcRenderer.removeListener('auth-link', handler)
  },
})
