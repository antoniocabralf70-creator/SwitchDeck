const { app, BrowserWindow, ipcMain, dialog } = require('electron');
const path = require('path');
const fs = require('fs');

function createWindow() {
  const win = new BrowserWindow({
    width: 1440, height: 900, minWidth: 900, minHeight: 620,
    backgroundColor: '#080d18',
    title: 'SwitchDeck',
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    }
  });
  win.loadFile('index.html');
}
app.whenReady().then(() => {
  ipcMain.handle('pick-games', async () => {
    const result = await dialog.showOpenDialog({
      title: 'Adicionar jogos à biblioteca',
      properties: ['openFile', 'multiSelections'],
      filters: [{ name: 'Arquivos de jogo', extensions: ['nsp','xci','nro','zip','7z'] }, { name: 'Todos os arquivos', extensions: ['*'] }]
    });
    if (result.canceled) return [];
    return result.filePaths.map(p => ({ name: path.basename(p), path: p }));
  });
  createWindow();
  app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
});
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
