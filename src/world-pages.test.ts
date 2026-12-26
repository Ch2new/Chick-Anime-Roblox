import { describe, expect, it } from 'vitest'
import { findPage } from './content'
import { search } from './search'

const sources = import.meta.glob<string>('/content/**/*.mdx', { query: '?raw', import: 'default', eager: true })
const thai = /[\u0E00-\u0E7F]/

describe('world pages: search', () => {
  it('finds the Threats page when searching ตะกวด', () => {
    expect(search('ตะกวด')[0]?.path.split('#')[0]).toBe('/world/threats')
  })
})

describe('world pages: content', () => {
  it.each(['/gameplay/core-loop', '/gameplay/crops', '/world/weather', '/world/threats'])(
    '%s has a Thai title, description and a status, and is not a template',
    (route) => {
      const page = findPage(route)
      expect(page?.title).toMatch(thai)
      expect(page?.description).toMatch(thai)
      expect(page?.status).toBeDefined()
      expect(page?.sample).toBe(false)
    },
  )

  it('never uses an avoided term', () => {
    expect(Object.keys(sources).length).toBeGreaterThan(0)
    const offenders = Object.entries(sources).filter(([, text]) => /ตัวเหี้ย|ไก่ชน/.test(text))
    expect(offenders.map(([file]) => file)).toEqual([])
  })
})
