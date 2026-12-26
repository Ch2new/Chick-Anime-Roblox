import { describe, expect, it } from 'vitest'
import { expectThaiPage, pathsFor } from './test-helpers'

describe('Chickens page', () => {
  it('is found by searching ไก่ยาม', () => {
    expect(pathsFor('ไก่ยาม')).toContain('/gameplay/chickens')
  })

  it('is found by searching ชุบ', () => {
    expect(pathsFor('ชุบ')).toContain('/gameplay/chickens')
  })
})

describe('Chickens and Hatching pages', () => {
  it.each(['/gameplay/chickens', '/gameplay/hatching'])('%s has a Thai title, description and status', (path) => {
    expectThaiPage(path)
  })
})
