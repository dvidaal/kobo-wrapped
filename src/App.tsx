import { useCallback, useState } from 'react'
import { demoLibrary } from './domain/demo'
import type { Library } from './domain/types'
import { UploadScreen } from './screens/UploadScreen'
import { WrappedScreen } from './screens/WrappedScreen'

export default function App() {
  const [library, setLibrary] = useState<Library | null>(null)

  const reset = useCallback(() => setLibrary(null), [])
  const useDemo = useCallback(() => setLibrary(demoLibrary), [])

  if (!library) {
    return <UploadScreen onReady={setLibrary} onDemo={useDemo} />
  }

  return <WrappedScreen library={library} onRestart={reset} />
}
