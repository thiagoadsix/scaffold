/// <reference types="vite-plugin-electron/electron-env" />

declare global {
  // biome-ignore lint/style/noNamespace: required for NodeJS global type augmentation
  namespace NodeJS {
    interface ProcessEnv {
      APP_ROOT: string
      VITE_PUBLIC: string
    }
  }

  interface Window {
    ipcRenderer: import('electron').IpcRenderer
  }
}

export {}
