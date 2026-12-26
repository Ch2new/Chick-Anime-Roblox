import { describe, expect, it } from 'vitest'
import { findPage } from './content'
import { search } from './search'

const thai = /[\u0E00-\u0E7F]/

/** A real (non-template) page in Thai, still open as a whole. */
function expectDesignPage(path: string) {
  const page = findPage(path)
  expect(page, path).toBeDefined()
  expect(page!.title).toMatch(thai)
  expect(page!.description).toMatch(thai)
  expect(page!.status).toBe('idea')
  expect(page!.sample).toBe(false)
}

const pathsFor = (query: string) => search(query).map((e) => e.path.split('#')[0])

describe('economy pages', () => {
  it('documents money sources and sinks on the Economy page', () => {
    expectDesignPage('/economy/economy')
    expect(pathsFor('เมล็ดพันธุ์')).toContain('/economy/economy')
  })

  it('documents the Robux revive and the proposed products on the Monetization page', () => {
    expectDesignPage('/economy/monetization')
    expect(pathsFor('ชุบ')).toContain('/economy/monetization')
    expect(pathsFor('Incubator')).toContain('/economy/monetization')
  })

  it('lists the four proposed stages on the Progression page', () => {
    expectDesignPage('/economy/progression')
    for (const stage of ['Small Farmer', 'Farm Expansion', 'Advanced Farmer', 'Chicken Collector']) {
      expect(pathsFor(stage), stage).toContain('/economy/progression')
    }
  })

  it('lists what is in and out on the MVP Scope page, including Q12 to Q14', () => {
    expectDesignPage('/production/mvp-scope')
    for (const term of ['Q12', 'Q13', 'Q14', 'Trading', 'Breeding', 'Fishing']) {
      expect(pathsFor(term), term).toContain('/production/mvp-scope')
    }
  })
})
