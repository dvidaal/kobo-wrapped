import type { AuthorRank } from '../../../lib/wrapped/compute'
import { formatReadingTime } from '../../../lib/wrapped/format'
import { Bar } from '../Bar'
import { SlideLayout } from './SlideLayout'

interface AuthorsSlideProps {
  authors: AuthorRank[]
  series: { name: string; books: number } | null
}

export function AuthorsSlide({ authors, series }: AuthorsSlideProps) {
  const max = Math.max(...authors.map((author) => author.readingSeconds), 0)

  return (
    <SlideLayout label="Authors">
      <h2 className="slide-heading reveal" style={{ animationDelay: '60ms' }}>
        You kept coming back.
      </h2>
      <ol className="slide-list">
        {authors.map((author, index) => (
          <li
            key={author.name}
            className={`slide-row reveal ${index >= 4 ? '[@media(max-height:700px)]:hidden' : ''}`}
            style={{ animationDelay: `${120 + index * 70}ms` }}
          >
            <div className="flex items-baseline gap-4">
              <span className="tone-accent w-5 shrink-0 text-[10px] tabular-nums">
                {String(index + 1).padStart(2, '0')}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate font-display text-[clamp(1.1rem,2.5vh,1.3rem)] leading-tight">
                  {author.name}
                </p>
                <p className="tone-muted mt-0.5 text-[10px] uppercase tracking-[0.2em]">
                  {author.books} {author.books === 1 ? 'book' : 'books'}
                </p>
                <Bar value={author.readingSeconds} max={max} delay={120 + index * 70} />
              </div>
              <span className="tone-muted shrink-0 text-[11px] tabular-nums">
                {formatReadingTime(author.readingSeconds)}
              </span>
            </div>
          </li>
        ))}
      </ol>
      {series ? (
        <p
          className="reveal tone-muted mt-[clamp(0.75rem,3vh,1.5rem)] text-[10px] uppercase tracking-[0.2em]"
          style={{ animationDelay: `${120 + authors.length * 70}ms` }}
        >
          <span className="tone-accent">Series you devoured</span> · {series.name} ({series.books}{' '}
          books)
        </p>
      ) : null}
    </SlideLayout>
  )
}
