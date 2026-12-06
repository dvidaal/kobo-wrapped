export type ReadingStatus = 'unread' | 'reading' | 'finished'

export interface Book {
  id: string
  title: string
  author: string | null
  series: string | null
  seriesNumber: number | null
  publisher: string | null
  language: string | null
  isbn: string | null
  pages: number | null
  words: number | null
  percentRead: number
  status: ReadingStatus
  addedAt: string | null
  lastReadAt: string | null
  readingSeconds: number
}

export interface Highlight {
  id: string
  bookId: string
  text: string
  note: string | null
  createdAt: string | null
}

export interface DictionaryLookup {
  word: string
  bookId: string | null
  createdAt: string | null
}

export interface Library {
  books: Book[]
  highlights: Highlight[]
  lookups: DictionaryLookup[]
  shelves: string[]
  generatedAt: string
}
