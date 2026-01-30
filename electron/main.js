const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('node:path');
const db = require('./db');

let win;

// Comprobar si estamos en DEV o PROD
const isDev = !app.isPackaged;

// Crear la ventana principal
async function createWindow() {
  win = new BrowserWindow({
    width: 1920,
    height: 1080,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    }
  });

  if (isDev) {
    // Cargar Angular desde el servidor de desarrollo
    win.loadURL('http://localhost:4200');
  } else {
    // Cargar el Angular compilado
    win.loadFile(path.join(__dirname, '../dist/index.html'));
  }

  // Cerrar la ventana cuando se cierre la aplicación
  win.on('closed', () => {
    win = null;
  });
}

// Guardar la puntuación del jugador
ipcMain.handle('save-score', (_, name, clics) => {
  return new Promise(function (resolve, reject) {
    db.run('INSERT INTO clicker (name, clics) VALUES (?, ?)', [name, clics],
      function (err) {
        if (err) {
          reject(err);
        } else {
          resolve(true);
        }
      }
    );
  });
});

// Obtener el ranking con los 10 mejores jugadores
ipcMain.handle('get-ranking', () => {
  return new Promise(function (resolve, reject) {
    db.all('SELECT name, clics FROM clicker ORDER BY clics DESC LIMIT 10', [],
      function (err, rows) {
        if (err) {
          reject(err);
        } else {
          resolve(rows);
        }
      }
    );
  });
});

// Iniciamos electron
app.whenReady().then(createWindow);