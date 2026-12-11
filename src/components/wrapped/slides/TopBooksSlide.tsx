import type { RankedBook } from '../../../lib/wrapped/compute'
import { formatReadingTime } from '../../../lib/wrapped/format'
import { Bar } from '../Bar'
import { SlideLayout } from './SlideLayout'

export function TopBooksSlide({ books }: { books: RankedBook[] }) {
  const max = Math.max(...books.map((book) => book.readingSeconds), 0)

  return (
    <SlideLayout label="Most read">
      <h2 className="slide-heading reveal" style={{ animationDelay: '60ms' }}>
        The ones that stayed.
      </h2>
      <ol className="slide-list">
        {books.map((book, index) => (
          <li
            key={book.id}
            className={`slide-row reveal ${index >= 4 ? '[@media(max-height:700px)]:hidden' : ''}`}
            style={{ animationDelay: `${120 + index * 70}ms` }}
          >
            <div className="flex items-baseline gap-4">
              <span className="tone-accent w-5 shrink-0 text-[10px] tabular-nums">
                {String(index + 1).padStart(2, '0')}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate font-display text-[clamp(1.05rem,2.2vh,1.35rem)] leading-tight">
                  {book.title}
                </p>
                <p className="tone-muted mt-0.5 truncate text-[10px] uppercase tracking-[0.15em]">
                  {book.author ?? 'Unknown author'}
                </p>
                <Bar value={book.readingSeconds} max={max} delay={120 + index * 70} />
              </div>
              <span className="tone-muted shrink-0 text-[11px] tabular-nums">
                {formatReadingTime(book.readingSeconds)}
              </span>
            </div>
          </li>
        ))}
      </ol>
    </SlideLayout>
  )
}
