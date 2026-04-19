const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  pickTsxFile: () => ipcRenderer.invoke('pick-tsx-file'),
  renderVideo: (payload) => ipcRenderer.invoke('render-video', payload),
  onLog: (callback) => ipcRenderer.on('log', (_event, message) => callback(message))
});
