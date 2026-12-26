import { describe, expect, it } from 'vitest'
import { search } from './search'
import { expectThaiPage } from './test-helpers'

const sources = import.meta.glob<string>('/content/**/*.mdx', { query: '?raw', import: 'default', eager: true })

describe('world pages: search', () => {
  it('finds the Threats page when searching ตะกวด', () => {
    expect(search('ตะกวด')[0]?.path.split('#')[0]).toBe('/world/threats')
  })
})

describe('world pages: content', () => {
  it.each(['/gameplay/core-loop', '/gameplay/crops', '/world/weather', '/world/threats'])(
    '%s has a Thai title, description and a status',
    (route) => {
      expectThaiPage(route)
    },
  )

  it('never uses an avoided term', () => {
    expect(Object.keys(sources).length).toBeGreaterThan(0)
    const offenders = Object.entries(sources).filter(([, text]) => /ตัวเหี้ย|ไก่ชน/.test(text))
    expect(offenders.map(([file]) => file)).toEqual([])
  })
})
