const { contextBridge, ipcRenderer } = require('electron');

// Exponemos las funciones para guardar la puntuación y obtener el ranking
contextBridge.exposeInMainWorld('api', {
  saveScore: function (name, clics) {
    return ipcRenderer.invoke('save-score', name, clics);
  },
  getRanking: function () {
    return ipcRenderer.invoke('get-ranking');
  }
});