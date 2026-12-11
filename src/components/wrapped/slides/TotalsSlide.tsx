import type { ReactNode } from 'react'
import type { WrappedTotals } from '../../../lib/wrapped/compute'
import { formatCompact, formatNumber, formatReadingTime } from '../../../lib/wrapped/format'
import { CountUp } from '../CountUp'
import { SlideLayout } from './SlideLayout'

const COVERAGE_THRESHOLD = 0.5

function Row({ label, value, delay }: { label: string; value: ReactNode; delay: number }) {
  return (
    <div
      className="reveal flex items-baseline justify-between py-[clamp(0.15rem,1vh,0.625rem)]"
      style={{ animationDelay: `${delay}ms` }}
    >
      <dt className="tone-muted text-[10px] uppercase tracking-[0.2em]">{label}</dt>
      <dd className="font-display text-[clamp(1rem,2.2vh,1.25rem)] tabular-nums">{value}</dd>
    </div>
  )
}

export function TotalsSlide({ totals }: { totals: WrappedTotals }) {
  const showPages = totals.pagesCoverage >= COVERAGE_THRESHOLD
  const showWords = totals.wordsCoverage >= COVERAGE_THRESHOLD

  return (
    <SlideLayout label="The numbers">
      <div className="grid gap-[clamp(0.75rem,3.5vh,2rem)] [@media(min-width:640px)_and_(max-height:560px)]:grid-cols-2 [@media(min-width:640px)_and_(max-height:560px)]:items-center">
        <div className="reveal flex items-end gap-4" style={{ animationDelay: '60ms' }}>
          <span className="font-display text-[clamp(3rem,min(20vw,23vh),8rem)] leading-[0.8] tabular-nums">
            <CountUp value={totals.finished} format={formatNumber} />
          </span>
          <span className="tone-muted pb-1.5 text-[10px] uppercase leading-relaxed tracking-[0.2em]">
            books
            <br />
            finished
          </span>
        </div>

        <dl className="tone-divide tone-line divide-y border-y">
          <Row
            label="Time read"
            value={<CountUp value={totals.readingSeconds} format={formatReadingTime} />}
            delay={120}
          />
          {showPages ? (
            <Row
              label="Pages"
              value={<CountUp value={totals.pagesRead} format={formatNumber} />}
              delay={180}
            />
          ) : null}
          {showWords ? (
            <Row
              label="Words"
              value={<CountUp value={totals.wordsRead} format={formatCompact} />}
              delay={240}
            />
          ) : null}
          <Row
            label="Authors"
            value={<CountUp value={totals.authors} format={formatNumber} />}
            delay={300}
          />
          <Row
            label="Highlights"
            value={<CountUp value={totals.highlights} format={formatNumber} />}
            delay={360}
          />
          <Row
            label="Looked up"
            value={<CountUp value={totals.lookups} format={formatNumber} />}
            delay={420}
          />
        </dl>
      </div>
    </SlideLayout>
  )
}
