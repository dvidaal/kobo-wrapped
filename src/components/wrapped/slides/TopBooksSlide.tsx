import type { RankedBook } from '../../../lib/wrapped/compute'
import { formatReadingTime } from '../../../lib/wrapped/format'
import { SlideLayout } from './SlideLayout'

export function TopBooksSlide({ books }: { books: RankedBook[] }) {
  return (
    <SlideLayout label="Most read">
      <h2 className="font-display text-4xl leading-[1.06] sm:text-5xl">The ones that stayed.</h2>
      <ol className="mt-6 divide-y divide-line border-y border-line sm:mt-8">
        {books.map((book, index) => (
          <li key={book.id} className="flex items-baseline gap-4 py-3 sm:py-3.5">
            <span className="w-5 shrink-0 text-[10px] tabular-nums text-muted">
              {String(index + 1).padStart(2, '0')}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate font-display text-xl leading-tight sm:text-2xl">{book.title}</p>
              <p className="mt-0.5 truncate text-[10px] uppercase tracking-[0.15em] text-muted">
                {book.author ?? 'Unknown author'}
              </p>
            </div>
            <span className="shrink-0 text-[11px] tabular-nums text-muted">
              {formatReadingTime(book.readingSeconds)}
            </span>
          </li>
        ))}
      </ol>
    </SlideLayout>
  )
}
