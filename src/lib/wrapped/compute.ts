import type { Book, Library } from '../../domain/types'

export interface RankedBook {
  id: string
  title: string
  author: string | null
  readingSeconds: number
  percentRead: number
  pages: number | null
}

export interface AuthorRank {
  name: string
  books: number
  readingSeconds: number
}

export interface WrappedTotals {
  books: number
  finished: number
  reading: number
  readingSeconds: number
  pagesRead: number
  wordsRead: number
  pagesCoverage: number
  wordsCoverage: number
  highlights: number
  lookups: number
  authors: number
  shelves: number
}

export interface Wrapped {
  year: number
  totals: WrappedTotals
  topBooks: RankedBook[]
  topAuthors: AuthorRank[]
  topSeries: { name: string; books: number } | null
  topHighlight: { text: string; bookTitle: string } | null
  topWords: { word: string; count: number }[]
  longestBook: { title: string; pages: number } | null
}

function hasActivity(book: Book): boolean {
  return book.status !== 'unread' || book.percentRead > 0 || book.readingSeconds > 0
}

function toRankedBook(book: Book): RankedBook {
  return {
    id: book.id,
    title: book.title,
    author: book.author,
    readingSeconds: book.readingSeconds,
    percentRead: book.percentRead,
    pages: book.pages,
  }
}

function coverage(books: Book[], field: (book: Book) => number | null): number {
  if (books.length === 0) {
    return 0
  }

  return books.filter((book) => field(book) !== null).length / books.length
}

function computeYear(books: Book[]): number {
  const years = books
    .map((book) => (book.lastReadAt ? new Date(book.lastReadAt).getFullYear() : null))
    .filter((year): year is number => year !== null)

  return years.length > 0 ? Math.max(...years) : new Date().getFullYear()
}

function computeTopBooks(books: Book[]): RankedBook[] {
  return books
    .filter(hasActivity)
    .sort((a, b) => b.readingSeconds - a.readingSeconds || b.percentRead - a.percentRead)
    .slice(0, 5)
    .map(toRankedBook)
}

function computeTopAuthors(books: Book[]): AuthorRank[] {
  const ranks = new Map<string, AuthorRank>()

  for (const book of books.filter(hasActivity)) {
    if (!book.author) {
      continue
    }

    const current = ranks.get(book.author) ?? {
      name: book.author,
      books: 0,
      readingSeconds: 0,
    }

    current.books += 1
    current.readingSeconds += book.readingSeconds
    ranks.set(book.author, current)
  }

  return [...ranks.values()]
    .sort((a, b) => b.readingSeconds - a.readingSeconds || b.books - a.books)
    .slice(0, 3)
}

function computeTopSeries(books: Book[]): Wrapped['topSeries'] {
  const counts = new Map<string, number>()

  for (const book of books.filter(hasActivity)) {
    if (!book.series) {
      continue
    }
    counts.set(book.series, (counts.get(book.series) ?? 0) + 1)
  }

  const [best] = [...counts.entries()].sort((a, b) => b[1] - a[1])
  return best && best[1] >= 2 ? { name: best[0], books: best[1] } : null
}

function computeTopHighlight(library: Library): Wrapped['topHighlight'] {
  const candidates = library.highlights.filter(
    (highlight) => highlight.text.length >= 40 && highlight.text.length <= 320,
  )
  const pool = candidates.length > 0 ? candidates : library.highlights
  const [best] = [...pool].sort((a, b) => b.text.length - a.text.length)

  if (!best) {
    return null
  }

  const book = library.books.find((candidate) => candidate.id === best.bookId)
  return { text: best.text, bookTitle: book?.title ?? 'An unknown book' }
}

function computeTopWords(library: Library): Wrapped['topWords'] {
  const counts = new Map<string, number>()

  for (const lookup of library.lookups) {
    const word = lookup.word.toLowerCase()
    counts.set(word, (counts.get(word) ?? 0) + 1)
  }

  return [...counts.entries()]
    .map(([word, count]) => ({ word, count }))
    .sort((a, b) => b.count - a.count || a.word.localeCompare(b.word))
    .slice(0, 12)
}

function computeLongestBook(books: Book[]): Wrapped['longestBook'] {
  const [best] = books
    .filter((book) => book.pages !== null)
    .sort((a, b) => (b.pages ?? 0) - (a.pages ?? 0))

  return best?.pages ? { title: best.title, pages: best.pages } : null
}

export function computeWrapped(library: Library): Wrapped {
  const { books } = library
  const active = books.filter(hasActivity)
  const authors = new Set(active.map((book) => book.author).filter(Boolean))

  const totals: WrappedTotals = {
    books: books.length,
    finished: books.filter((book) => book.status === 'finished').length,
    reading: books.filter((book) => book.status === 'reading').length,
    readingSeconds: books.reduce((total, book) => total + book.readingSeconds, 0),
    pagesRead: Math.round(
      books.reduce((total, book) => total + ((book.pages ?? 0) * book.percentRead) / 100, 0),
    ),
    wordsRead: Math.round(
      books.reduce((total, book) => total + ((book.words ?? 0) * book.percentRead) / 100, 0),
    ),
    pagesCoverage: coverage(active, (book) => book.pages),
    wordsCoverage: coverage(active, (book) => book.words),
    highlights: library.highlights.length,
    lookups: library.lookups.length,
    authors: authors.size,
    shelves: library.shelves.length,
  }

  return {
    year: computeYear(books),
    totals,
    topBooks: computeTopBooks(books),
    topAuthors: computeTopAuthors(books),
    topSeries: computeTopSeries(books),
    topHighlight: computeTopHighlight(library),
    topWords: computeTopWords(library),
    longestBook: computeLongestBook(books),
  }
}
