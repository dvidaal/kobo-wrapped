import { formatNumber } from '../../../lib/wrapped/format'
import { SlideLayout } from './SlideLayout'

interface WordsSlideProps {
  words: { word: string; count: number }[]
  total: number
}

export function WordsSlide({ words, total }: WordsSlideProps) {
  return (
    <SlideLayout eyebrow="Words you looked up" accent="var(--color-ember)">
      <h2 className="font-display text-3xl leading-tight sm:text-4xl">
        {formatNumber(words.length)} words you wanted to keep.
      </h2>
      <p className="mt-2 text-[10px] uppercase tracking-[0.2em] text-muted">
        {formatNumber(total)} lookups in total
      </p>
      <ul className="mt-8 flex flex-wrap gap-2.5">
        {words.map(({ word, count }) => (
          <li
            key={word}
            className="rounded-full border border-line px-4 py-2 text-cream/80"
            style={{
              fontSize: `${Math.min(1.35, 0.9 + count * 0.12)}rem`,
              borderColor: count > 1 ? 'var(--color-ember)' : undefined,
            }}
          >
            {word}
          </li>
        ))}
      </ul>
    </SlideLayout>
  )
}
