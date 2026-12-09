const { contextBridge } = require("electron");

contextBridge.exposeInMainWorld("bizdesk", {
    platform: "desktop",
    version: "0.1.0",
    isDesktop: true
});