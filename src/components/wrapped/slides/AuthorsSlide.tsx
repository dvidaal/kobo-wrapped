import type { AuthorRank } from '../../../lib/wrapped/compute'
import { formatReadingTime } from '../../../lib/wrapped/format'
import { SlideLayout } from './SlideLayout'

interface AuthorsSlideProps {
  authors: AuthorRank[]
  series: { name: string; books: number } | null
}

export function AuthorsSlide({ authors, series }: AuthorsSlideProps) {
  return (
    <SlideLayout label="Authors">
      <h2 className="font-display text-4xl leading-[1.06] sm:text-5xl">You kept coming back.</h2>
      <ol className="mt-6 divide-y divide-line border-y border-line sm:mt-8">
        {authors.map((author) => (
          <li
            key={author.name}
            className="flex items-baseline justify-between gap-4 py-3 sm:py-4"
          >
            <div className="min-w-0 flex-1">
              <p className="truncate font-display text-2xl leading-tight">{author.name}</p>
              <p className="mt-0.5 text-[10px] uppercase tracking-[0.2em] text-muted">
                {author.books} {author.books === 1 ? 'book' : 'books'}
              </p>
            </div>
            <span className="shrink-0 text-[11px] tabular-nums text-muted">
              {formatReadingTime(author.readingSeconds)}
            </span>
          </li>
        ))}
      </ol>
      {series ? (
        <p className="mt-6 text-[10px] uppercase tracking-[0.2em] text-muted">
          Series you devoured · {series.name} ({series.books} books)
        </p>
      ) : null}
    </SlideLayout>
  )
}
