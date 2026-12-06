import type { WrappedTotals } from '../../../lib/wrapped/compute'
import { formatCompact, formatNumber, formatReadingTime } from '../../../lib/wrapped/format'
import { SlideLayout } from './SlideLayout'

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-[10px] uppercase tracking-[0.2em] text-muted">{label}</dt>
      <dd className="mt-1 font-display text-2xl sm:text-3xl">{value}</dd>
    </div>
  )
}

export function TotalsSlide({ totals }: { totals: WrappedTotals }) {
  return (
    <SlideLayout eyebrow="The big picture" accent="var(--color-sun)">
      <p className="font-display text-[clamp(4rem,18vw,8rem)] leading-none">{totals.finished}</p>
      <p className="mt-2 text-lg text-cream/70">
        {totals.finished === 1 ? 'book finished' : 'books finished'}
      </p>
      <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-3">
        <Stat label="Time read" value={formatReadingTime(totals.readingSeconds)} />
        <Stat label="Pages read" value={formatCompact(totals.pagesRead)} />
        <Stat label="Words read" value={formatCompact(totals.wordsRead)} />
        <Stat label="Highlights" value={formatNumber(totals.highlights)} />
        <Stat label="Words looked up" value={formatNumber(totals.lookups)} />
        <Stat label="Authors" value={formatNumber(totals.authors)} />
      </dl>
    </SlideLayout>
  )
}
