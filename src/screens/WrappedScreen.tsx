import { useMemo } from 'react'
import { WrappedDeck } from '../components/wrapped/WrappedDeck'
import type { Tone } from '../components/wrapped/tones'
import { AuthorsSlide } from '../components/wrapped/slides/AuthorsSlide'
import { IntroSlide } from '../components/wrapped/slides/IntroSlide'
import { OutroSlide } from '../components/wrapped/slides/OutroSlide'
import { QuoteSlide } from '../components/wrapped/slides/QuoteSlide'
import { TopBooksSlide } from '../components/wrapped/slides/TopBooksSlide'
import { TotalsSlide } from '../components/wrapped/slides/TotalsSlide'
import { WordsSlide } from '../components/wrapped/slides/WordsSlide'
import type { Library } from '../domain/types'
import { computeWrapped } from '../lib/wrapped/compute'

interface WrappedScreenProps {
  library: Library
  onRestart: () => void
}

export function WrappedScreen({ library, onRestart }: WrappedScreenProps) {
  const wrapped = useMemo(() => computeWrapped(library), [library])
  const tones: Tone[] = ['terracotta', 'mustard']

  if (wrapped.topBooks.length > 0) tones.push('sage')
  if (wrapped.topAuthors.length > 0) tones.push('cobalt')
  if (wrapped.topHighlight) tones.push('plum')
  if (wrapped.topWords.length > 0) tones.push('teal')
  tones.push('ink')

  return (
    <WrappedDeck tones={tones} onExit={onRestart}>
      <IntroSlide year={wrapped.year} />
      <TotalsSlide totals={wrapped.totals} />
      {wrapped.topBooks.length > 0 ? <TopBooksSlide books={wrapped.topBooks} /> : null}
      {wrapped.topAuthors.length > 0 ? (
        <AuthorsSlide authors={wrapped.topAuthors} series={wrapped.topSeries} />
      ) : null}
      {wrapped.topHighlight ? <QuoteSlide highlight={wrapped.topHighlight} /> : null}
      {wrapped.topWords.length > 0 ? (
        <WordsSlide words={wrapped.topWords} total={wrapped.totals.lookups} />
      ) : null}
      <OutroSlide wrapped={wrapped} />
    </WrappedDeck>
  )
}
