const { app, BrowserWindow, session } = require('electron');
const path = require('path');

function createWindow() {
  session.defaultSession.setPermissionRequestHandler((webContents, permission, callback) => {
    if (permission === 'media' || permission === 'fullscreen') {
      callback(true);
    } else {
      callback(false);
    }
  });

  const win = new BrowserWindow({
    width: 1366,
    height: 820,
    title: 'SportCam TV + VAR',
    autoHideMenuBar: true,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true
    }
  });

  win.loadFile(path.join(__dirname, 'index.html'));
}

app.whenReady().then(createWindow);
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
