const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('desktop', { theme: (color, symbolColor) => ipcRenderer.send('theme', color, symbolColor), show: () => ipcRenderer.send('show'),
  notify: (title, body) => ipcRenderer.send('notify', title, body) });
