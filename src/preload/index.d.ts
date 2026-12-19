import { ElectronAPI } from '@electron-toolkit/preload'

interface AppApi {
  getDroppedFilePaths(files: File[]): string[]
}

declare global {
  interface Window {
    electron: ElectronAPI
    api: AppApi
  }
}
