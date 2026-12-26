import { describe, expect, it } from 'vitest'
import { findPage } from './content'
import { search } from './search'

const pagesFound = (query: string) => search(query).map((r) => r.path.split('#')[0])

describe('Chickens page', () => {
  it('is found by searching ไก่ยาม', () => {
    expect(pagesFound('ไก่ยาม')).toContain('/gameplay/chickens')
  })

  it('is found by searching ชุบ', () => {
    expect(pagesFound('ชุบ')).toContain('/gameplay/chickens')
  })
})

describe('Chickens and Hatching pages', () => {
  it.each(['/gameplay/chickens', '/gameplay/hatching'])('%s has a Thai title, description and status, and is not a sample', (path) => {
    const page = findPage(path)
    expect(page?.title).toMatch(/[ก-๙]/)
    expect(page?.description).toMatch(/[ก-๙]/)
    expect(page?.status).toMatch(/^(locked|draft|idea)$/)
    expect(page?.sample).toBe(false)
  })
})
