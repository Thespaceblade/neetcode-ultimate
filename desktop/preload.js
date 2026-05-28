const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("dsaCourse", {
  readSolution: (relativePath) => ipcRenderer.invoke("solution:read", relativePath),
  saveSolution: (relativePath, content) => ipcRenderer.invoke("solution:save", relativePath, content),
  runTests: (slug, language, mode) => ipcRenderer.invoke("solution:test", { slug, language, mode }),
  openPath: (relativePath) => ipcRenderer.invoke("course:openPath", relativePath),
  copyScreenshot: () => ipcRenderer.invoke("screenshot:copy"),
});
