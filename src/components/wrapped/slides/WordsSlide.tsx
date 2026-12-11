import { formatNumber } from '../../../lib/wrapped/format'
import { CountUp } from '../CountUp'
import { SlideLayout } from './SlideLayout'

interface WordsSlideProps {
  words: { word: string; count: number }[]
  total: number
}

function sizeFor(count: number, index: number): string {
  if (count > 1) {
    return 'text-[clamp(1.5rem,min(5vw,4vh),3rem)]'
  }
  if (index < 3) {
    return 'text-[clamp(1.2rem,min(4vw,3.2vh),2.25rem)]'
  }
  return 'text-[clamp(1rem,min(3.2vw,2.6vh),1.5rem)]'
}

export function WordsSlide({ words, total }: WordsSlideProps) {
  return (
    <SlideLayout label="Looked up">
      <h2 className="slide-heading reveal" style={{ animationDelay: '60ms' }}>
        Words you stopped for.
      </h2>
      <div
        className="reveal mt-[clamp(0.5rem,2.5vh,1.25rem)] flex items-baseline gap-3"
        style={{ animationDelay: '120ms' }}
      >
        <span className="tone-accent font-display text-[clamp(2.25rem,6vh,3.75rem)] tabular-nums">
          <CountUp value={total} format={formatNumber} />
        </span>
        <span className="tone-muted text-[10px] uppercase tracking-[0.2em]">lookups</span>
      </div>
      <ul className="mt-[clamp(0.75rem,3vh,1.5rem)] flex flex-wrap items-baseline gap-x-5 gap-y-1.5">
        {words.map(({ word, count }, index) => (
          <li
            key={word}
            className={`reveal max-w-full break-words font-display leading-tight ${sizeFor(
              count,
              index,
            )}`}
            style={{
              animationDelay: `${180 + index * 45}ms`,
              color: count > 1 ? 'var(--tone-accent)' : 'var(--tone-soft)',
            }}
          >
            {word}
          </li>
        ))}
      </ul>
    </SlideLayout>
  )
}
