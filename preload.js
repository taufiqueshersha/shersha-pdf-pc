const { contextBridge } = require('electron');

contextBridge.exposeInMainWorld('shershaDesktop', {
  platform: process.platform,
  isDesktopApp: true
});
