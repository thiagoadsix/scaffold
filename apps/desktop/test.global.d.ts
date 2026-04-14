import type { HappyDOMOptions } from 'happy-dom'

interface DetachedWindowAPI {
  settings: HappyDOMOptions
  happyDOM: {
    whenAsyncComplete: () => Promise<void>
    cancelAsync: () => void
    abort: () => void
  }
}

declare global {
  const happyDOM: DetachedWindowAPI
}
