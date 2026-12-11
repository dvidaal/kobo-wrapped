import {
  Children,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from 'react'
import { ArrowRightIcon } from '../icons'
import type { Tone } from './tones'

interface WrappedDeckProps {
  children: ReactNode
  tones: Tone[]
  onExit: () => void
}

export function WrappedDeck({ children, tones, onExit }: WrappedDeckProps) {
  const slides = useMemo(() => Children.toArray(children), [children])
  const total = slides.length
  const [index, setIndex] = useState(0)
  const startX = useRef<number | null>(null)

  const go = useCallback(
    (next: number) => {
      setIndex(Math.min(Math.max(next, 0), Math.max(total - 1, 0)))
    },
    [total],
  )

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight' || event.key === ' ') {
        event.preventDefault()
        go(index + 1)
      }
      if (event.key === 'ArrowLeft') {
        event.preventDefault()
        go(index - 1)
      }
      if (event.key === 'Escape') {
        onExit()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [go, index, onExit])

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse' && event.button !== 0) {
      return
    }
    startX.current = event.clientX
  }

  const onPointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    const start = startX.current
    startX.current = null

    if (start === null) {
      return
    }

    const target = event.target as HTMLElement
    if (target.closest('button, a, input, label, summary')) {
      return
    }

    const delta = event.clientX - start
    if (Math.abs(delta) < 56) {
      return
    }

    go(index + (delta < 0 ? 1 : -1))
  }

  const isLast = index === total - 1
  const tone = tones[index] ?? 'paper'

  return (
    <div
      data-tone={tone}
      className="flex h-dvh w-full touch-pan-y flex-col overflow-hidden"
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
    >
      <header className="gutter safe-top">
        <div className="mx-auto w-full max-w-3xl">
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={onExit}
              className="tone-muted hover-tone-ink -m-3 p-3 text-[10px] uppercase tracking-[0.25em] transition"
            >
              Close
            </button>
            <span className="tone-muted text-[10px] tabular-nums tracking-[0.15em]">
              {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>
          </div>
          <div className="mt-3 flex gap-1.5" aria-hidden="true">
            {Array.from({ length: total }, (_, segment) => (
              <span
                key={segment}
                className="tone-line-bg h-[3px] flex-1 overflow-hidden rounded-full"
              >
                <span
                  className={`tone-accent-bg block h-full rounded-full transition-[width] duration-500 ${
                    segment <= index ? 'w-full' : 'w-0'
                  }`}
                />
              </span>
            ))}
          </div>
        </div>
      </header>

      <div
        key={index}
        className="no-scrollbar animate-rise flex min-h-0 flex-1 flex-col overflow-y-auto"
        aria-live="polite"
      >
        {slides[index]}
      </div>

      <footer className="gutter safe-bottom">
        <div className="mx-auto flex w-full max-w-3xl items-center justify-between">
          <button
            type="button"
            onClick={() => go(index - 1)}
            disabled={index === 0}
            className="tone-muted hover-tone-ink -m-3 p-3 text-[10px] uppercase tracking-[0.25em] transition disabled:opacity-25 disabled:hover:text-[color:var(--tone-muted)]"
          >
            Back
          </button>
          <button
            type="button"
            onClick={() => (isLast ? onExit() : go(index + 1))}
            className="group tone-muted hover-tone-accent -m-3 flex items-center gap-2 p-3 text-[10px] uppercase tracking-[0.25em] transition"
          >
            {isLast ? 'Start over' : 'Next'}
            <ArrowRightIcon className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>
      </footer>
    </div>
  )
}
