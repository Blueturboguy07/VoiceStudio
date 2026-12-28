// publik-gate-preload.cjs — the one bridge of the publik gate window (publik-gate.ts): a button
// press reaches the main process. Nothing else is exposed to the page. electron-builder ships this
// file as it is (`files` in electron-builder.config.mjs): a sandboxed preload must be CommonJS.
const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('publikGate', {
  press: (action) => ipcRenderer.send('publik-gate:press', String(action)),
});

// "Report a Bug" on the sign-in window (publik-report.js).
contextBridge.exposeInMainWorld('publikReportBridge', {
  info: ipcRenderer.sendSync('publik-report:info'),
  send: (report) => ipcRenderer.invoke('publik-report:send', report),
  keep: (draft) => ipcRenderer.send('publik-report:draft', draft),
  onOpen: (open) => {
    ipcRenderer.on('publik-report:open', () => open());
    ipcRenderer.send('publik-report:ready');
  },
});
