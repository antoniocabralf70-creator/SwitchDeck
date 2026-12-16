const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('switchDeck', {
  pickGames: () => ipcRenderer.invoke('pick-games')
});
