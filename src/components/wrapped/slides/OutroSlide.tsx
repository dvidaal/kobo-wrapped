import type { Wrapped } from '../../../lib/wrapped/compute'
import { formatNumber, formatReadingTime } from '../../../lib/wrapped/format'
import { SlideLayout } from './SlideLayout'

export function OutroSlide({ wrapped }: { wrapped: Wrapped }) {
  const { totals } = wrapped

  return (
    <SlideLayout label="That's a wrap">
      <h2 className="font-display text-[clamp(2.6rem,min(14vw,20vh),6rem)] leading-[0.94] tracking-[-0.01em]">
        See you
        <br />
        next year.
      </h2>
      <p className="mt-8 max-w-sm text-sm leading-relaxed text-muted">
        {formatReadingTime(totals.readingSeconds)} of reading, {formatNumber(totals.pagesRead)} pages
        turned and {formatNumber(totals.highlights)} lines kept.
      </p>
    </SlideLayout>
  )
}
