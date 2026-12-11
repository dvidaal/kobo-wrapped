import type { CSSProperties } from 'react'
import type { Wrapped } from '../../../lib/wrapped/compute'
import { formatNumber, formatReadingTime } from '../../../lib/wrapped/format'
import { SlideLayout } from './SlideLayout'

const CONFETTI_COLORS = ['#e8b34a', '#c8472a', '#829d7b', '#284b8f', '#f4efe5']

const CONFETTI = Array.from({ length: 18 }, (_, index) => ({
  left: (index * 37 + 9) % 100,
  delay: 650 + (index % 6) * 130,
  duration: 2.6 + (index % 5) * 0.35,
  color: CONFETTI_COLORS[index % CONFETTI_COLORS.length] ?? '#f4efe5',
  drift: (index % 2 === 0 ? 1 : -1) * (20 + (index % 4) * 16),
}))

function personaFor(totals: Wrapped['totals']): string {
  if (totals.highlights >= 20) return 'The Highlighter'
  if (totals.lookups >= 20) return 'The Word Collector'
  if (totals.readingSeconds >= 120 * 3600) return 'The Long-Hauler'
  if (totals.finished >= 20) return 'The Page Turner'
  if (totals.authors >= 10) return 'The Wanderer'
  return 'The Quiet Reader'
}

export function OutroSlide({ wrapped }: { wrapped: Wrapped }) {
  const { totals } = wrapped
  const persona = personaFor(totals)

  const backdrop = (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {CONFETTI.map((piece, index) => (
        <span
          key={index}
          className="confetti-piece"
          style={
            {
              left: `${piece.left}%`,
              backgroundColor: piece.color,
              animationDelay: `${piece.delay}ms`,
              animationDuration: `${piece.duration}s`,
              '--drift': `${piece.drift}px`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  )

  return (
    <SlideLayout label="That's a wrap" backdrop={backdrop}>
      <h2
        className="reveal font-display text-[clamp(1.9rem,min(11vw,14vh),5rem)] leading-[1.02] tracking-[-0.01em]"
        style={{ animationDelay: '60ms' }}
      >
        See you
        <br />
        <span className="tone-accent">next year.</span>
      </h2>
      <p
        className="reveal tone-soft mt-[clamp(1rem,3.5vh,2rem)] max-w-sm text-sm leading-relaxed"
        style={{ animationDelay: '180ms' }}
      >
        {formatReadingTime(totals.readingSeconds)} of reading, {formatNumber(totals.finished)} books
        finished and {formatNumber(totals.highlights)} lines kept.
      </p>
      <div
        className="reveal tone-line mt-[clamp(0.75rem,3.5vh,2rem)] inline-flex self-start flex-wrap items-center gap-x-3 gap-y-1 border px-4 py-2"
        style={{ animationDelay: '260ms' }}
      >
        <span className="tone-muted text-[10px] uppercase tracking-[0.2em]">
          Your reading persona
        </span>
        <span className="tone-accent font-display text-xl">{persona}</span>
      </div>
    </SlideLayout>
  )
}
