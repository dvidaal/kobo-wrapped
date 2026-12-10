import initSqlJs, { type Database, type SqlJsStatic } from 'sql.js'
import { beforeAll, describe, expect, it } from 'vitest'
import { readLibrary } from './reader'

const KOBO_DATE = '2026-01-15 14:30:00.000+00:00'
const HEX_WORD = '657068656d6572616c'

let db: Database
let SQL: SqlJsStatic

beforeAll(async () => {
  SQL = await initSqlJs()
  db = new SQL.Database()

  db.run(`
    CREATE TABLE content (
      ContentID TEXT,
      ContentType INTEGER,
      BookTitle TEXT,
      Title TEXT,
      Attribution TEXT,
      Series TEXT,
      SeriesNumber TEXT,
      Publisher TEXT,
      Language TEXT,
      ISBN TEXT,
      ___PageCount INTEGER,
      ___WordCount INTEGER,
      ___PercentRead INTEGER,
      ReadStatus INTEGER,
      DateCreated TEXT,
      DateLastRead TEXT,
      TimeSpentReading INTEGER
    );

    CREATE TABLE Bookmark (
      BookmarkID TEXT,
      VolumeID TEXT,
      Text TEXT,
      Annotation TEXT,
      DateCreated TEXT,
      Hidden INTEGER
    );

    CREATE TABLE WordList (
      Text TEXT,
      VolumeID TEXT,
      DateCreated TEXT
    );

    CREATE TABLE Shelf (Name TEXT);
  `)

  db.run(
    `INSERT INTO content VALUES
      ('book-1', 6, 'Piranesi', 'Piranesi', 'Susanna Clarke', NULL, NULL, 'Bloomsbury', 'en',
       '9781635575637', 272, 74000, 100, 2, '${KOBO_DATE}', '${KOBO_DATE}', 16560),
      ('book-2', 6, NULL, 'Babel', 'R. F. Kuang', NULL, NULL, 'Harper Voyager', 'en',
       '9780063021426', 560, 172000, 18, 1, '${KOBO_DATE}', '${KOBO_DATE}', 7560),
      ('chapter-1', 9, 'Chapter one', 'Chapter one', NULL, NULL, NULL, NULL, 'en',
       NULL, NULL, NULL, NULL, 0, NULL, NULL, NULL);`,
  )

  db.run(
    `INSERT INTO Bookmark VALUES
      ('mark-1', 'book-1', 'The Beauty of the House is immeasurable.', NULL, '${KOBO_DATE}', 0),
      ('mark-2', 'book-1', '', NULL, '${KOBO_DATE}', 0),
      ('mark-3', 'book-1', 'Hidden note', NULL, '${KOBO_DATE}', 1);`,
  )

  db.run(
    `INSERT INTO WordList VALUES
      ('${HEX_WORD}', 'book-1', '${KOBO_DATE}'),
      ('liminal', 'book-2', '${KOBO_DATE}');`,
  )

  db.run(`INSERT INTO Shelf VALUES ('Favourites'), ('Sci-fi');`)
})

describe('readLibrary', () => {
  it('maps book rows and skips chapters', () => {
    const library = readLibrary(db)

    expect(library.books).toHaveLength(2)
    expect(library.books[0]).toMatchObject({
      id: 'book-1',
      title: 'Piranesi',
      author: 'Susanna Clarke',
      pages: 272,
      words: 74000,
      percentRead: 100,
      status: 'finished',
      readingSeconds: 16560,
    })
    expect(library.books[0]?.lastReadAt).toBe(new Date(KOBO_DATE.replace(' ', 'T')).toISOString())
    expect(library.books[1]?.title).toBe('Babel')
  })

  it('reads firmware rows with only Title and ___NumPages', () => {
    const firmwareDb = new SQL.Database()
    firmwareDb.run(`
      CREATE TABLE content (
        ContentID TEXT,
        ContentType TEXT,
        BookTitle TEXT,
        Title TEXT,
        Attribution TEXT,
        ___NumPages INTEGER,
        ___PercentRead INTEGER,
        ReadStatus INTEGER,
        TimeSpentReading INTEGER
      );

      CREATE TABLE WordList (Text TEXT, VolumeId TEXT, DateCreated TEXT);
    `)
    firmwareDb.run(
      `INSERT INTO content VALUES
        ('book-3', '6', NULL, 'The Ending Writes Itself', 'Evelyn Clarke', 320, 42, 1, 3600);`,
    )
    firmwareDb.run(`INSERT INTO WordList VALUES ('liminal', 'book-3', NULL);`)

    const library = readLibrary(firmwareDb)

    expect(library.books).toHaveLength(1)
    expect(library.books[0]).toMatchObject({
      title: 'The Ending Writes Itself',
      author: 'Evelyn Clarke',
      pages: 320,
      percentRead: 42,
      status: 'reading',
      readingSeconds: 3600,
    })
    expect(library.lookups[0]?.bookId).toBe('book-3')

    firmwareDb.close()
  })

  it('keeps visible highlights with text', () => {
    const library = readLibrary(db)

    expect(library.highlights).toHaveLength(1)
    expect(library.highlights[0]?.text).toBe('The Beauty of the House is immeasurable.')
    expect(library.highlights[0]?.bookId).toBe('book-1')
  })

  it('decodes hex encoded dictionary lookups', () => {
    const library = readLibrary(db)

    expect(library.lookups.map((lookup) => lookup.word)).toEqual(['ephemeral', 'liminal'])
  })

  it('reads shelves', () => {
    expect(readLibrary(db).shelves).toEqual(['Favourites', 'Sci-fi'])
  })
})
