import { describe, expect, it } from 'vitest'
import { search } from './search'

describe('search', () => {
  it('returns the section under a known heading', () => {
    expect(search('Loop timing')[0]).toMatchObject({
      path: '/gameplay/core-loop#loop-timing',
      pageTitle: 'Core loop',
      heading: 'Loop timing',
    })
  })

  it('names the home page in Thai', () => {
    expect(search('')[0]).toMatchObject({ path: '/', pageTitle: 'หน้าแรก' })
  })
})
