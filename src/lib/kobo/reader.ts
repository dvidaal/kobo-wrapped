import type { Database } from 'sql.js'
import type {
  Book,
  DictionaryLookup,
  Highlight,
  Library,
  ReadingStatus,
} from '../../domain/types'
import { InvalidKoboDatabaseError } from './errors'
import { columnsOf, queryAll, quoteIdentifier, type Row } from './schema'

const BOOK_FIELDS: Record<string, string[]> = {
  id: ['ContentID'],
  title: ['BookTitle', 'Title'],
  author: ['Attribution', 'Author'],
  series: ['Series'],
  seriesNumber: ['SeriesNumber'],
  publisher: ['Publisher'],
  language: ['Language'],
  isbn: ['ISBN'],
  pages: ['___NumPages', '___PageCount', 'PageCount', 'Pages'],
  words: ['___WordCount', 'WordCount'],
  percentRead: ['___PercentRead', 'PercentRead'],
  status: ['ReadStatus'],
  addedAt: ['DateCreated'],
  lastReadAt: ['DateLastRead'],
  readingSeconds: ['TimeSpentReading', '___TimeSpentReading'],
}

const HIGHLIGHT_FIELDS: Record<string, string[]> = {
  id: ['BookmarkID'],
  bookId: ['VolumeID', 'ContentID'],
  text: ['Text'],
  note: ['Annotation'],
  createdAt: ['DateCreated'],
}

const LOOKUP_FIELDS: Record<string, string[]> = {
  word: ['Text'],
  bookId: ['VolumeID', 'VolumeId', 'ContentID'],
  createdAt: ['DateCreated'],
}

const TEXT_FIELDS = new Set(['title', 'author'])

function selectExpression(columns: Set<string>, candidates: string[], alias: string): string {
  const match = candidates.find((candidate) => columns.has(candidate))
  return match
    ? `${quoteIdentifier(match)} AS ${quoteIdentifier(alias)}`
    : `NULL AS ${quoteIdentifier(alias)}`
}

function selectTextExpression(
  columns: Set<string>,
  candidates: string[],
  alias: string,
): string {
  const matches = candidates.filter((candidate) => columns.has(candidate))
  if (matches.length === 0) {
    return `NULL AS ${quoteIdentifier(alias)}`
  }

  const values = matches.map(
    (candidate) => `NULLIF(TRIM(${quoteIdentifier(candidate)}), '')`,
  )
  const expression = values.length === 1 ? values[0] : `COALESCE(${values.join(', ')})`
  return `${expression} AS ${quoteIdentifier(alias)}`
}

function selectFields(fields: Record<string, string[]>, columns: Set<string>): string {
  return Object.entries(fields)
    .map(([alias, candidates]) =>
      TEXT_FIELDS.has(alias)
        ? selectTextExpression(columns, candidates, alias)
        : selectExpression(columns, candidates, alias),
    )
    .join(', ')
}

function text(value: unknown): string | null {
  if (typeof value !== 'string') {
    return null
  }

  const trimmed = value.trim()
  return trimmed === '' ? null : trimmed
}

function number(value: unknown): number | null {
  if (typeof value === 'number' && Number.isFinite(value)) {
    return value
  }

  if (typeof value === 'string') {
    const parsed = Number.parseFloat(value)
    return Number.isFinite(parsed) ? parsed : null
  }

  return null
}

function positiveInteger(value: unknown): number | null {
  const parsed = number(value)
  return parsed !== null && parsed > 0 ? Math.round(parsed) : null
}

function toIso(value: unknown): string | null {
  const raw = text(value)
  if (!raw) {
    return null
  }

  const parsed = new Date(raw.replace(' ', 'T'))
  return Number.isNaN(parsed.getTime()) ? null : parsed.toISOString()
}

function toStatus(value: unknown): ReadingStatus {
  const code = number(value)
  if (code === 1 || code === 3) {
    return 'reading'
  }
  if (code === 2) {
    return 'finished'
  }
  return 'unread'
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max)
}

function toBook(row: Row): Book | null {
  const title = text(row.title)
  if (!title) {
    return null
  }

  const status = toStatus(row.status)
  const progress = number(row.percentRead) ?? 0

  return {
    id: text(row.id) ?? title,
    title,
    author: text(row.author),
    series: text(row.series),
    seriesNumber: number(row.seriesNumber),
    publisher: text(row.publisher),
    language: text(row.language),
    isbn: text(row.isbn),
    pages: positiveInteger(row.pages),
    words: positiveInteger(row.words),
    percentRead: status === 'finished' ? 100 : clamp(progress, 0, 100),
    status,
    addedAt: toIso(row.addedAt),
    lastReadAt: toIso(row.lastReadAt),
    readingSeconds: Math.max(0, number(row.readingSeconds) ?? 0),
  }
}

function toHighlight(row: Row): Highlight | null {
  const value = text(row.text)
  if (!value) {
    return null
  }

  return {
    id: text(row.id) ?? value,
    bookId: text(row.bookId) ?? '',
    text: value,
    note: text(row.note),
    createdAt: toIso(row.createdAt),
  }
}

function decodeWord(value: unknown): string | null {
  const raw = text(value)
  if (!raw) {
    return null
  }

  if (!/^[0-9a-f]+$/i.test(raw) || raw.length % 2 !== 0) {
    return raw
  }

  try {
    const bytes = Uint8Array.from(raw.match(/../g) ?? [], (pair) => Number.parseInt(pair, 16))
    const decoded = new TextDecoder('utf-8', { fatal: true }).decode(bytes)
    return /^[\p{L}\p{M}'’-]+$/u.test(decoded) ? decoded : raw
  } catch {
    return raw
  }
}

function toLookup(row: Row): DictionaryLookup | null {
  const word = decodeWord(row.word)
  if (!word) {
    return null
  }

  return {
    word,
    bookId: text(row.bookId),
    createdAt: toIso(row.createdAt),
  }
}

function readBooks(db: Database): Book[] {
  const columns = new Set(columnsOf(db, 'content'))
  if (columns.size === 0) {
    throw new InvalidKoboDatabaseError()
  }

  const selection = selectFields(BOOK_FIELDS, columns)
  const filter = columns.has('ContentType') ? 'WHERE "ContentType" = 6' : ''
  const rows = queryAll(db, `SELECT ${selection} FROM "content" ${filter}`)

  return rows.map(toBook).filter((book): book is Book => book !== null)
}

function readHighlights(db: Database): Highlight[] {
  const columns = new Set(columnsOf(db, 'Bookmark'))
  if (!columns.has('Text')) {
    return []
  }

  const selection = selectFields(HIGHLIGHT_FIELDS, columns)
  const conditions = ['"Text" IS NOT NULL', `TRIM("Text") <> ''`]
  if (columns.has('Hidden')) {
    conditions.push('"Hidden" = 0')
  }

  const rows = queryAll(
    db,
    `SELECT ${selection} FROM "Bookmark" WHERE ${conditions.join(' AND ')}`,
  )

  return rows.map(toHighlight).filter((highlight): highlight is Highlight => highlight !== null)
}

function readLookups(db: Database): DictionaryLookup[] {
  const columns = new Set(columnsOf(db, 'WordList'))
  if (!columns.has('Text')) {
    return []
  }

  const selection = selectFields(LOOKUP_FIELDS, columns)
  const rows = queryAll(db, `SELECT ${selection} FROM "WordList"`)

  return rows.map(toLookup).filter((lookup): lookup is DictionaryLookup => lookup !== null)
}

function readShelves(db: Database): string[] {
  const columns = new Set(columnsOf(db, 'Shelf'))
  if (!columns.has('Name')) {
    return []
  }

  return queryAll(db, 'SELECT "Name" AS name FROM "Shelf"')
    .map((row) => text(row.name))
    .filter((name): name is string => name !== null)
}

export function readLibrary(db: Database): Library {
  return {
    books: readBooks(db),
    highlights: readHighlights(db),
    lookups: readLookups(db),
    shelves: readShelves(db),
    generatedAt: new Date().toISOString(),
  }
}
