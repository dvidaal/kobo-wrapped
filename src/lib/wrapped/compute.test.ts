import { describe, expect, it } from 'vitest'
import { demoLibrary } from '../../domain/demo'
import { computeWrapped } from './compute'
import { formatReadingTime } from './format'

describe('computeWrapped', () => {
  const wrapped = computeWrapped(demoLibrary)

  it('counts reading statuses', () => {
    expect(wrapped.totals.finished).toBe(11)
    expect(wrapped.totals.reading).toBe(3)
    expect(wrapped.totals.books).toBe(16)
  })

  it('sums reading time', () => {
    expect(wrapped.totals.readingSeconds).toBe(313200)
    expect(formatReadingTime(wrapped.totals.readingSeconds)).toBe('87h')
  })

  it('reports page and word coverage', () => {
    expect(wrapped.totals.pagesCoverage).toBe(1)
    expect(wrapped.totals.wordsCoverage).toBe(1)
  })

  it('ranks the most read book and author', () => {
    expect(wrapped.topBooks[0]?.title).toBe('A Little Life')
    expect(wrapped.topAuthors[0]?.name).toBe('Madeline Miller')
    expect(wrapped.topAuthors[0]?.books).toBe(2)
  })

  it('derives the year from the latest reading date', () => {
    expect(wrapped.year).toBe(2026)
  })

  it('ranks dictionary lookups', () => {
    expect(wrapped.topWords[0]).toEqual({ word: 'ephemeral', count: 3 })
  })

  it('picks a highlight with its book title', () => {
    expect(wrapped.topHighlight?.bookTitle).toBe('A Little Life')
    expect(wrapped.topHighlight?.text).toContain('Things get broken')
  })

  it('handles an empty library', () => {
    const empty = computeWrapped({
      books: [],
      highlights: [],
      lookups: [],
      shelves: [],
      generatedAt: new Date().toISOString(),
    })

    expect(empty.totals.books).toBe(0)
    expect(empty.totals.pagesCoverage).toBe(0)
    expect(empty.totals.wordsCoverage).toBe(0)
    expect(empty.topBooks).toEqual([])
    expect(empty.topHighlight).toBeNull()
    expect(empty.topSeries).toBeNull()
  })
})
