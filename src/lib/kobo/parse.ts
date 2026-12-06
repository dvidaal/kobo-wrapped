import type { Library } from '../../domain/types'
import { openDatabase } from './connection'
import { EmptyLibraryError } from './errors'
import { readLibrary } from './reader'

export async function parseKoboFile(file: File): Promise<Library> {
  const db = await openDatabase(file)

  try {
    const library = readLibrary(db)
    if (library.books.length === 0) {
      throw new EmptyLibraryError()
    }
    return library
  } finally {
    db.close()
  }
}
