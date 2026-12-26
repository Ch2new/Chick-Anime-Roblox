import { describe, expect, it } from 'vitest'
import { search } from './search'

describe('search', () => {
  it('returns the section under a known heading', () => {
    expect(search('ฝนกับการรดน้ำ')[0]).toMatchObject({
      path: '/gameplay/crops#ฝนกับการรดน้ำ',
      pageTitle: 'พืชผล (Crops)',
      heading: 'ฝนกับการรดน้ำ',
    })
  })

  it('names the home page in Thai', () => {
    expect(search('')[0]).toMatchObject({ path: '/', pageTitle: 'หน้าแรก' })
  })
})
