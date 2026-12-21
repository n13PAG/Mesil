import { contextBridge, ipcRenderer, webUtils } from 'electron';
import { electronAPI } from '@electron-toolkit/preload';

// Custom APIs for renderer
const api = {
    getDroppedFilePaths(files: File[]) {
        return files
            .filter((file) => file.type.startsWith('image/'))
            .map((file) => webUtils.getPathForFile(file))
            .filter((path) => path.length > 0);
    },
    setAlwaysOnTop(enabled: boolean) {
        ipcRenderer.invoke('window:set-always-on-top', enabled) as Promise<boolean>;
    },
    getAlwaysOnTop() {
        ipcRenderer.invoke('window:get-always-on-top') as Promise<boolean>;
    }
};

// Use `contextBridge` APIs to expose Electron APIs to
// renderer only if context isolation is enabled, otherwise
// just add to the DOM global.
if (process.contextIsolated) {
    try {
        contextBridge.exposeInMainWorld('electron', electronAPI);
        contextBridge.exposeInMainWorld('api', api);
    } catch (error) {
        console.error(error);
    }
} else {
    // @ts-ignore (define in dts)
    window.electron = electronAPI;
    // @ts-ignore (define in dts)
    window.api = api;
}
