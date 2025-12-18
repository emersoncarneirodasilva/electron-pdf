const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("electronAPI", {
  selectFile: () => ipcRenderer.invoke("select-file"),
  fileDropped: (filePath) => ipcRenderer.send("file-dropped", filePath),
  onStatusUpdated: (callback) =>
    ipcRenderer.on("status-updated", (_, msg) => callback(msg)),
});
