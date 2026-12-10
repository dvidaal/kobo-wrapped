import { formatNumber } from '../../../lib/wrapped/format'
import { SlideLayout } from './SlideLayout'

interface WordsSlideProps {
  words: { word: string; count: number }[]
  total: number
}

export function WordsSlide({ words, total }: WordsSlideProps) {
  return (
    <SlideLayout label="Looked up">
      <h2 className="font-display text-4xl leading-[1.06] sm:text-5xl">Words you stopped for.</h2>
      <ul className="mt-6 flex flex-wrap items-baseline gap-x-5 gap-y-2 sm:mt-8">
        {words.map(({ word, count }) => (
          <li
            key={word}
            className="max-w-full break-words font-display text-2xl leading-tight sm:text-3xl"
            style={{ opacity: count > 1 ? 1 : 0.55 }}
          >
            {word}
          </li>
        ))}
      </ul>
      <p className="mt-8 text-[10px] uppercase tracking-[0.2em] text-muted sm:mt-10">
        {formatNumber(total)} lookups in total
      </p>
    </SlideLayout>
  )
}
