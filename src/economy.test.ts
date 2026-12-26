import { describe, expect, it } from 'vitest'
import { expectThaiPage, pathsFor } from './test-helpers'

describe('economy pages', () => {
  it('documents money sources and sinks on the Economy page', () => {
    expectThaiPage('/economy/economy', 'idea')
    expect(pathsFor('เมล็ดพันธุ์')).toContain('/economy/economy')
  })

  it('documents the Robux revive and the proposed products on the Monetization page', () => {
    expectThaiPage('/economy/monetization', 'idea')
    expect(pathsFor('ชุบ')).toContain('/economy/monetization')
    expect(pathsFor('Incubator')).toContain('/economy/monetization')
  })

  it('lists the four proposed stages on the Progression page', () => {
    expectThaiPage('/economy/progression', 'idea')
    for (const stage of ['Small Farmer', 'Farm Expansion', 'Advanced Farmer', 'Chicken Collector']) {
      expect(pathsFor(stage), stage).toContain('/economy/progression')
    }
  })

  it('lists what is in and out on the MVP Scope page, including Q12 to Q14', () => {
    expectThaiPage('/production/mvp-scope', 'idea')
    for (const term of ['Q12', 'Q13', 'Q14', 'Trading', 'Breeding', 'Fishing']) {
      expect(pathsFor(term), term).toContain('/production/mvp-scope')
    }
  })
})
