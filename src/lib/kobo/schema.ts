import type { Database } from 'sql.js'

export type Row = Record<string, unknown>
export type BindParams = Record<string, string | number | null>

export function quoteIdentifier(name: string): string {
  return `"${name.replaceAll('"', '""')}"`
}

export function queryAll(db: Database, sql: string, params: BindParams = {}): Row[] {
  const statement = db.prepare(sql)
  try {
    statement.bind(params)
    const rows: Row[] = []
    while (statement.step()) {
      rows.push(statement.getAsObject())
    }
    return rows
  } finally {
    statement.free()
  }
}

export function tableExists(db: Database, table: string): boolean {
  const rows = queryAll(
    db,
    'SELECT name FROM sqlite_master WHERE type = :type AND name = :name',
    { ':type': 'table', ':name': table },
  )
  return rows.length > 0
}

export function columnsOf(db: Database, table: string): string[] {
  if (!tableExists(db, table)) {
    return []
  }

  return queryAll(db, `PRAGMA table_info(${quoteIdentifier(table)})`).map((row) =>
    String(row.name),
  )
}
