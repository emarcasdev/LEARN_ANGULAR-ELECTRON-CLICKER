const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, 'clicker.db');

// Abrir o crear la base de datos
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error(err);
  } else {
    console.log('SQLite conectado');
  }
});

// Crear la tabla 'clicker' si no existe
db.run(`
  CREATE TABLE IF NOT EXISTS clicker (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    clics INTEGER
  )
`);

module.exports = db;