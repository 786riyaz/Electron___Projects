const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('desktop', { show: () => ipcRenderer.send('show-window') });
