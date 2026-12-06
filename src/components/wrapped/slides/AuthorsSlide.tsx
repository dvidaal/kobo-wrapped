import type { AuthorRank } from '../../../lib/wrapped/compute'
import { formatReadingTime } from '../../../lib/wrapped/format'
import { SlideLayout } from './SlideLayout'

interface AuthorsSlideProps {
  authors: AuthorRank[]
  series: { name: string; books: number } | null
}

export function AuthorsSlide({ authors, series }: AuthorsSlideProps) {
  return (
    <SlideLayout eyebrow="Most-read authors" accent="var(--color-mint)">
      <h2 className="font-display text-3xl leading-tight sm:text-4xl">
        You kept coming back to…
      </h2>
      <ul className="mt-8 space-y-5">
        {authors.map((author) => (
          <li
            key={author.name}
            className="flex items-end justify-between gap-4 border-b border-line pb-4"
          >
            <div>
              <p className="font-display text-2xl sm:text-3xl">{author.name}</p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-muted">
                {author.books} {author.books === 1 ? 'book' : 'books'}
              </p>
            </div>
            <span className="shrink-0 text-sm tabular-nums text-mint">
              {formatReadingTime(author.readingSeconds)}
            </span>
          </li>
        ))}
      </ul>
      {series ? (
        <p className="mt-8 text-sm text-muted">
          The series you devoured:{' '}
          <span className="text-cream">
            {series.name} ({series.books} books)
          </span>
        </p>
      ) : null}
    </SlideLayout>
  )
}
