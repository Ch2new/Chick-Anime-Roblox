import { describe, expect, it } from 'vitest'
import { pages } from './content'

describe('content registry', () => {
  it('gives every page a title and a description', () => {
    expect(pages.length).toBeGreaterThan(0)
    const incomplete = pages.filter((p) => !p.title.trim() || !p.description?.trim())
    expect(incomplete.map((p) => p.file)).toEqual([])
  })

  it('gives every page its own route', () => {
    const routes = pages.map((p) => p.path)
    expect(routes.filter((r, i) => routes.indexOf(r) !== i)).toEqual([])
  })
})

describe('page status', () => {
  it('is locked, draft or idea whenever a page declares one', () => {
    const declared = pages.filter((p) => p.status !== undefined)
    expect(declared.length).toBeGreaterThan(0)
    const invalid = declared.filter((p) => !['locked', 'draft', 'idea'].includes(p.status!))
    expect(invalid.map((p) => `${p.file}: ${p.status}`)).toEqual([])
  })
})
