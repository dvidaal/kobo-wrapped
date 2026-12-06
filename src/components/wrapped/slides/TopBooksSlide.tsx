import type { RankedBook } from '../../../lib/wrapped/compute'
import { formatReadingTime } from '../../../lib/wrapped/format'
import { SlideLayout } from './SlideLayout'

export function TopBooksSlide({ books }: { books: RankedBook[] }) {
  const max = Math.max(...books.map((book) => book.readingSeconds), 1)

  return (
    <SlideLayout eyebrow="Your top books" accent="var(--color-lilac)">
      <h2 className="font-display text-3xl leading-tight sm:text-4xl">
        The ones that stayed with you.
      </h2>
      <ol className="mt-8 space-y-4">
        {books.map((book, index) => (
          <li key={book.id} className="flex items-baseline gap-4">
            <span className="w-5 shrink-0 font-display text-sm text-muted">
              {String(index + 1).padStart(2, '0')}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium">{book.title}</p>
              <p className="truncate text-xs text-muted">{book.author ?? 'Unknown author'}</p>
              <div className="mt-2 h-[3px] overflow-hidden rounded-full bg-white/10">
                <div
                  className="animate-grow-bar h-full rounded-full bg-lilac"
                  style={{
                    width: `${Math.max(6, (book.readingSeconds / max) * 100)}%`,
                    animationDelay: `${index * 70}ms`,
                  }}
                />
              </div>
            </div>
            <span className="shrink-0 text-xs tabular-nums text-muted">
              {formatReadingTime(book.readingSeconds)}
            </span>
          </li>
        ))}
      </ol>
    </SlideLayout>
  )
}
