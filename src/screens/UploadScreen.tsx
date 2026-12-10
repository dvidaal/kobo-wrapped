import { useCallback, useId, useRef, useState, type ChangeEvent, type DragEvent } from 'react'
import { LockIcon, UploadIcon } from '../components/icons'
import type { Library } from '../domain/types'
import { EmptyLibraryError, InvalidKoboDatabaseError } from '../lib/kobo/errors'
import { parseKoboFile } from '../lib/kobo/parse'

interface UploadScreenProps {
  onReady: (library: Library) => void
  onDemo: () => void
}

type Status = 'idle' | 'reading' | 'error'

function describeError(cause: unknown): string {
  if (cause instanceof InvalidKoboDatabaseError) {
    return 'That file is not a Kobo database. Look for KoboReader.sqlite inside the .kobo folder.'
  }
  if (cause instanceof EmptyLibraryError) {
    return 'We could not find any books in that database.'
  }
  return 'Something went wrong while reading the file. Please try again.'
}

export function UploadScreen({ onReady, onDemo }: UploadScreenProps) {
  const inputId = useId()
  const inputRef = useRef<HTMLInputElement>(null)
  const [status, setStatus] = useState<Status>('idle')
  const [error, setError] = useState<string | null>(null)
  const [dragging, setDragging] = useState(false)

  const handleFile = useCallback(
    async (file: File) => {
      setStatus('reading')
      setError(null)

      try {
        const library = await parseKoboFile(file)
        onReady(library)
      } catch (cause) {
        setStatus('error')
        setError(describeError(cause))
      }
    },
    [onReady],
  )

  const onInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.item(0)
    if (file) {
      void handleFile(file)
    }
    event.target.value = ''
  }

  const onDragOver = (event: DragEvent<HTMLLabelElement>) => {
    event.preventDefault()
    setDragging(true)
  }

  const onDragLeave = () => {
    setDragging(false)
  }

  const onDrop = (event: DragEvent<HTMLLabelElement>) => {
    event.preventDefault()
    setDragging(false)
    const file = event.dataTransfer.files.item(0)
    if (file) {
      void handleFile(file)
    }
  }

  const reading = status === 'reading'

  return (
    <main className="flex min-h-dvh flex-col bg-paper text-ink">
      <header className="gutter safe-top">
        <div className="mx-auto flex w-full max-w-xl items-center justify-between gap-4">
          <span className="text-[10px] uppercase tracking-[0.2em] sm:tracking-[0.3em]">
            Kobo Wrapped
          </span>
          <span className="text-[10px] uppercase tracking-[0.2em] text-muted sm:tracking-[0.3em]">
            Private by design
          </span>
        </div>
      </header>

      <div className="gutter flex flex-1 flex-col py-8 sm:py-14">
        <div className="mx-auto flex w-full max-w-xl flex-1 flex-col justify-center">
          <p className="text-[10px] uppercase tracking-[0.3em] text-accent">A year in books</p>
          <h1 className="mt-5 font-display text-[clamp(3.1rem,12vw,4.8rem)] leading-[0.98] tracking-[-0.01em] text-balance">
            Your reading year, kept.
          </h1>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-muted">
            Drop your Kobo library for a personal year in review. Nothing leaves your device.
          </p>

          <label
            htmlFor={inputId}
            onDragOver={onDragOver}
            onDragLeave={onDragLeave}
            onDrop={onDrop}
            className={`mt-8 flex cursor-pointer flex-col items-center justify-center border border-dashed px-6 py-10 text-center transition sm:mt-10 ${
              dragging ? 'border-accent bg-paper-soft' : 'border-line hover:border-ink/40'
            }`}
          >
            <input
              id={inputId}
              ref={inputRef}
              type="file"
              accept=".sqlite,.sqlite3,.db"
              className="sr-only"
              onChange={onInputChange}
            />
            <span className="text-muted">
              {reading ? (
                <span className="block h-4 w-4 animate-spin rounded-full border border-line border-t-ink" />
              ) : (
                <UploadIcon className="h-5 w-5" />
              )}
            </span>
            <span className="mt-3 text-sm">
              {reading
                ? 'Reading your library…'
                : dragging
                  ? 'Drop it here'
                  : 'Drop KoboReader.sqlite here'}
            </span>
            <span className="mt-1 text-[11px] text-muted">
              {reading ? 'This can take a few seconds.' : 'or click to browse'}
            </span>
          </label>

          {error ? (
            <p
              role="alert"
              className="mt-4 border-l-2 border-accent pl-3 text-xs leading-relaxed text-accent"
            >
              {error}
            </p>
          ) : null}

          <button
            type="button"
            onClick={onDemo}
            disabled={reading}
            className="-m-2 mt-4 self-start p-2 text-[10px] uppercase tracking-[0.25em] text-muted underline underline-offset-4 transition hover:text-ink disabled:opacity-40 sm:mt-5"
          >
            Try with demo data
          </button>

          <details className="mt-8 border-t border-line pt-4 text-xs leading-relaxed text-muted sm:mt-10">
            <summary className="cursor-pointer list-none py-1 text-[10px] uppercase tracking-[0.25em] text-ink">
              How do I get this file?
            </summary>
            <ol className="mt-3 list-decimal space-y-2 pl-4 marker:text-muted">
              <li>Connect your Kobo by USB and tap “Connect” on the device.</li>
              <li>
                Open the KOBOeReader drive. On macOS press ⌘ + Shift + . to reveal hidden folders.
              </li>
              <li>
                Copy <code className="text-ink">.kobo/KoboReader.sqlite</code> and drop it above.
              </li>
            </ol>
          </details>
        </div>
      </div>

      <footer className="gutter safe-bottom">
        <div className="mx-auto flex w-full max-w-xl items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-muted">
          <LockIcon className="h-3 w-3" />
          On-device only
        </div>
      </footer>
    </main>
  )
}
