import initSqlJs, { type Database, type SqlJsStatic } from 'sql.js'
import wasmUrl from 'sql.js/dist/sql-wasm.wasm?url'
import { InvalidKoboDatabaseError } from './errors'

const SQLITE_HEADER = 'SQLite format 3'

let runtime: Promise<SqlJsStatic> | null = null

function loadRuntime(): Promise<SqlJsStatic> {
  runtime ??= initSqlJs({ locateFile: () => wasmUrl })
  return runtime
}

export async function openDatabase(file: File): Promise<Database> {
  const buffer = await file.arrayBuffer()
  const header = new TextDecoder().decode(buffer.slice(0, SQLITE_HEADER.length))

  if (header !== SQLITE_HEADER) {
    throw new InvalidKoboDatabaseError()
  }

  const SQL = await loadRuntime()

  try {
    return new SQL.Database(new Uint8Array(buffer))
  } catch {
    throw new InvalidKoboDatabaseError()
  }
}
