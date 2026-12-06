import type { Wrapped } from '../../../lib/wrapped/compute'
import { formatNumber, formatReadingTime } from '../../../lib/wrapped/format'
import { SlideLayout } from './SlideLayout'

export function OutroSlide({ wrapped }: { wrapped: Wrapped }) {
  const { totals } = wrapped

  return (
    <SlideLayout eyebrow="That's a wrap" accent="var(--color-ember)">
      <h2 className="font-display text-[clamp(3rem,12vw,5rem)] leading-[0.9] tracking-tight">
        See you next year.
      </h2>
      <p className="mt-6 max-w-md text-sm leading-relaxed text-muted">
        You read for {formatReadingTime(totals.readingSeconds)}, turned{' '}
        {formatNumber(totals.pagesRead)} pages and kept {formatNumber(totals.highlights)} lines
        worth remembering.
      </p>
      <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 text-[10px] uppercase tracking-[0.2em] text-muted">
        <span>{formatNumber(totals.books)} books in your library</span>
        <span>{formatNumber(totals.shelves)} shelves</span>
        <span>Made for readers</span>
      </div>
    </SlideLayout>
  )
}
