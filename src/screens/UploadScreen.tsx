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
    <main className="relative isolate flex min-h-dvh flex-col overflow-hidden bg-paper text-ink">
      <div aria-hidden="true" className="ambient pointer-events-none absolute inset-0 overflow-hidden">
        <span className="absolute -right-28 -top-28 h-[26rem] w-[26rem] rounded-full border border-[#c8472a]/25 ambient-one" />
        <span className="absolute -left-48 top-1/4 h-[30rem] w-[30rem] rounded-full border border-[#829d7b]/30 ambient-two" />
        <span className="absolute -bottom-6 -right-4 h-28 w-28 rounded-full bg-[#e8b34a]/25 ambient-three" />
        <span className="absolute left-[12%] top-16 h-2.5 w-2.5 rounded-full bg-[#c8472a]/50 ambient-four" />
      </div>

      <header className="gutter safe-top relative z-10">
        <div className="mx-auto flex w-full max-w-xl items-center justify-between gap-4">
          <span className="text-[10px] uppercase tracking-[0.2em] sm:tracking-[0.3em]">
            Kobo Wrapped
          </span>
          <span className="text-[10px] uppercase tracking-[0.2em] text-muted sm:tracking-[0.3em]">
            Private by design
          </span>
        </div>
      </header>

      <div className="gutter relative z-10 flex flex-1 flex-col py-8 sm:py-14">
        <div className="mx-auto flex w-full max-w-xl flex-1 flex-col justify-center">
          <div className="flex items-center justify-between gap-4">
            <p className="hero-word text-[10px] uppercase tracking-[0.3em] text-accent">
              A year in books
            </p>
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="hero-spin h-5 w-5 shrink-0 text-accent"
            >
              <path
                d="M12 0c.7 6.4 5.6 11.3 12 12-6.4.7-11.3 5.6-12 12-.7-6.4-5.6-11.3-12-12C6.4 11.3 11.3 6.4 12 0Z"
                fill="currentColor"
              />
            </svg>
          </div>
          <h1 className="mt-5 font-display text-[clamp(2.1rem,8.4vw,3.6rem)] leading-[1.04] tracking-[-0.01em] text-balance">
            <span className="hero-word inline-block" style={{ animationDelay: '60ms' }}>
              Your
            </span>{' '}
            <span className="hero-word inline-block" style={{ animationDelay: '110ms' }}>
              reading
            </span>{' '}
            <span className="hero-word inline-block" style={{ animationDelay: '160ms' }}>
              year,
            </span>{' '}
            <span
              className="hero-word relative inline-block"
              style={{ animationDelay: '210ms' }}
            >
              kept<span className="hero-dot">.</span>
              <svg
                aria-hidden="true"
                viewBox="0 0 120 8"
                preserveAspectRatio="none"
                className="hero-underline absolute -bottom-[0.16em] left-0 h-[0.3em] w-full text-accent"
              >
                <path
                  d="M1 5.5C22 2 38 6.5 58 3.5 78 .5 96 5.5 119 2.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  pathLength="1"
                />
              </svg>
            </span>
          </h1>
          <p
            className="hero-word mt-5 max-w-md text-sm leading-relaxed text-muted"
            style={{ animationDelay: '260ms' }}
          >
            Drop your Kobo library for a personal year in review. Nothing leaves your device.
          </p>

          <label
            htmlFor={inputId}
            onDragOver={onDragOver}
            onDragLeave={onDragLeave}
            onDrop={onDrop}
            className={`hero-word group mt-8 flex cursor-pointer flex-col items-center justify-center border border-dashed px-6 py-10 text-center transition duration-300 sm:mt-10 ${
              dragging
                ? 'border-accent bg-paper-soft'
                : 'border-line hover:-translate-y-0.5 hover:border-ink/40 hover:bg-paper-soft/60'
            }`}
            style={{ animationDelay: '320ms' }}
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
                <span className="icon-beacon">
                  <UploadIcon className="icon-bob h-5 w-5" />
                </span>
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
            className="hero-word -m-2 mt-4 self-start p-2 text-[10px] uppercase tracking-[0.25em] text-muted underline underline-offset-4 transition hover:text-ink disabled:opacity-40 sm:mt-5"
            style={{ animationDelay: '380ms' }}
          >
            Try with demo data
          </button>

          <details
            className="hero-word mt-8 border-t border-line pt-4 text-xs leading-relaxed text-muted sm:mt-10"
            style={{ animationDelay: '440ms' }}
          >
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

      <footer className="gutter safe-bottom relative z-10">
        <div className="mx-auto flex w-full max-w-xl items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-muted">
          <LockIcon className="h-3 w-3" />
          On-device only
        </div>
      </footer>
    </main>
  )
}
