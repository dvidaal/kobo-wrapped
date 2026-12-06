import { useCallback, useId, useRef, useState, type ChangeEvent, type DragEvent } from 'react'
import { BookIcon, LockIcon, SparkIcon, UploadIcon } from '../components/icons'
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
    <main className="relative flex min-h-dvh flex-col overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_-10%,rgba(255,122,69,0.18),transparent_60%)]"
      />

      <header className="relative z-10 flex items-center justify-between px-6 pt-8 sm:px-10">
        <span className="flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.28em] text-muted">
          <BookIcon className="h-4 w-4" />
          Kobo Wrapped
        </span>
        <span className="text-[10px] uppercase tracking-[0.2em] text-muted">Private by design</span>
      </header>

      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center gap-12 px-6 py-12 lg:grid lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-16 lg:px-10">
        <section>
          <p className="text-[11px] uppercase tracking-[0.3em] text-ember">For Kobo readers</p>
          <h1 className="mt-5 font-display text-[clamp(2.8rem,9vw,4.8rem)] leading-[0.95] tracking-tight text-balance">
            Your reading year,
            <br />
            <em className="text-ember">beautifully told.</em>
          </h1>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-muted sm:text-base">
            Turn your Kobo library into a personal year in review. Drop your database and we will
            do the rest — privately, right in your browser.
          </p>
        </section>

        <section>
          <div className="rounded-3xl border border-line bg-surface/70 p-5 backdrop-blur sm:p-6">
            <label
              htmlFor={inputId}
              onDragOver={onDragOver}
              onDragLeave={onDragLeave}
              onDrop={onDrop}
              className={`flex min-h-44 cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed px-6 py-8 text-center transition ${
                dragging ? 'border-ember bg-ember/5' : 'border-line hover:border-cream/30'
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
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-line text-ember">
                {reading ? (
                  <span className="h-5 w-5 animate-spin rounded-full border-2 border-line border-t-ember" />
                ) : (
                  <UploadIcon />
                )}
              </span>
              <span className="mt-4 text-sm font-medium">
                {reading
                  ? 'Reading your library…'
                  : dragging
                    ? 'Drop it here'
                    : 'Drop KoboReader.sqlite'}
              </span>
              <span className="mt-1 text-xs text-muted">
                {reading ? 'This can take a few seconds.' : 'or click to choose a file'}
              </span>
            </label>

            {error ? (
              <p
                role="alert"
                className="mt-4 rounded-xl border border-rose/30 bg-rose/10 px-3 py-2 text-xs leading-relaxed text-rose"
              >
                {error}
              </p>
            ) : null}

            <button
              type="button"
              onClick={onDemo}
              disabled={reading}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-full border border-line px-4 py-2.5 text-sm text-muted transition hover:border-cream/30 hover:text-cream disabled:opacity-40"
            >
              <SparkIcon className="h-4 w-4" />
              Try it with demo data
            </button>
          </div>

          <details className="mt-4 rounded-2xl border border-line bg-surface/40 px-4 py-3 text-xs leading-relaxed text-muted">
            <summary className="cursor-pointer list-none text-cream/80">
              How do I get this file?
            </summary>
            <ol className="mt-3 list-decimal space-y-2 pl-4 marker:text-muted">
              <li>Connect your Kobo by USB and tap “Connect” on the device.</li>
              <li>
                Open the KOBOeReader drive. On macOS press ⌘ + Shift + . to reveal hidden folders.
              </li>
              <li>
                Copy <code className="text-cream">.kobo/KoboReader.sqlite</code> and drop it above.
              </li>
            </ol>
          </details>
        </section>
      </div>

      <footer className="relative z-10 flex items-center justify-center gap-2 px-6 pb-6 text-[11px] text-muted">
        <LockIcon className="h-3.5 w-3.5" />
        <span>100% on-device. Nothing is uploaded.</span>
      </footer>
    </main>
  )
}
