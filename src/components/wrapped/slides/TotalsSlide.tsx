import type { WrappedTotals } from '../../../lib/wrapped/compute'
import { formatCompact, formatNumber, formatReadingTime } from '../../../lib/wrapped/format'
import { SlideLayout } from './SlideLayout'

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between py-2.5">
      <dt className="text-[10px] uppercase tracking-[0.2em] text-muted">{label}</dt>
      <dd className="font-display text-xl">{value}</dd>
    </div>
  )
}

export function TotalsSlide({ totals }: { totals: WrappedTotals }) {
  return (
    <SlideLayout label="The numbers">
      <div className="flex items-end gap-4">
        <span className="font-display text-[clamp(4rem,min(22vw,30vh),9rem)] leading-[0.8]">
          {totals.finished}
        </span>
        <span className="pb-2 text-[10px] uppercase leading-relaxed tracking-[0.2em] text-muted">
          books
          <br />
          finished
        </span>
      </div>

      <dl className="mt-6 divide-y divide-line border-y border-line sm:mt-8">
        <Row label="Time read" value={formatReadingTime(totals.readingSeconds)} />
        <Row label="Pages" value={formatNumber(totals.pagesRead)} />
        <Row label="Words" value={formatCompact(totals.wordsRead)} />
        <Row label="Authors" value={formatNumber(totals.authors)} />
        <Row label="Highlights" value={formatNumber(totals.highlights)} />
        <Row label="Looked up" value={formatNumber(totals.lookups)} />
      </dl>
    </SlideLayout>
  )
}
