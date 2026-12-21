import { ElectronAPI } from '@electron-toolkit/preload';

interface AppApi {
    getDroppedFilePaths(files: File[]): string[];
    setAlwaysOnTop(enabled: boolean): Promise<boolean>;
    getAlwaysOnTop(): Promise<boolean>;
}

declare global {
    interface Window {
        electron: ElectronAPI;
        api: AppApi;
    }
}
