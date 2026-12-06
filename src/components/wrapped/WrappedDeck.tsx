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
import { ArrowLeftIcon } from '../icons'

interface WrappedDeckProps {
  children: ReactNode
  onExit: () => void
}

export function WrappedDeck({ children, onExit }: WrappedDeckProps) {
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

  return (
    <div
      className="relative flex h-dvh w-full touch-pan-y flex-col overflow-hidden bg-canvas"
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
    >
      <div className="absolute inset-x-0 top-0 z-30 h-[2px] bg-white/5">
        <div
          className="h-full bg-cream/70 transition-[width] duration-500"
          style={{ width: `${((index + 1) / total) * 100}%` }}
        />
      </div>

      <header className="relative z-20 flex items-center justify-between px-5 pt-5">
        <button
          type="button"
          onClick={onExit}
          aria-label="Back to upload"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-muted transition hover:border-cream/30 hover:text-cream"
        >
          <ArrowLeftIcon />
        </button>
        <div className="flex items-center gap-1.5" aria-hidden>
          {slides.map((_, slideIndex) => (
            <span
              key={slideIndex}
              className={`h-1 rounded-full transition-all duration-300 ${
                slideIndex === index ? 'w-5 bg-cream' : 'w-1 bg-white/20'
              }`}
            />
          ))}
        </div>
        <span className="w-9 text-right text-[11px] tabular-nums text-muted">
          {index + 1}/{total}
        </span>
      </header>

      <div key={index} className="animate-rise-in relative z-10 flex flex-1" aria-live="polite">
        {slides[index]}
      </div>

      <footer className="safe-bottom relative z-20 flex items-center justify-between px-5 pb-5">
        <button
          type="button"
          onClick={() => go(index - 1)}
          disabled={index === 0}
          className="text-sm text-muted transition hover:text-cream disabled:opacity-30 disabled:hover:text-muted"
        >
          Back
        </button>
        <button
          type="button"
          onClick={() => (isLast ? onExit() : go(index + 1))}
          className="rounded-full bg-cream px-5 py-2.5 text-sm font-medium text-canvas transition hover:bg-white"
        >
          {isLast ? 'Read another year' : 'Next'}
        </button>
      </footer>
    </div>
  )
}
