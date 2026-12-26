import { describe, expect, it } from 'vitest'
import { findPage } from './content'
import { search } from './search'
import { blocks, expectThaiPage, renderPage } from './test-helpers'

const expectLocked = (path: string, id: string) =>
  expect(blocks(path).some((b) => b.includes(id) && b.includes('status-locked')), `${id} on ${path}`).toBe(true)

describe('home', () => {
  it('shows the pitch and an at-a-glance table', () => {
    expectThaiPage('/', 'idea')
    const pitch = 'สะสมไก่พันธุ์แปลกจากชนบทภาคใต้ ที่แต่ละตัวช่วยฟาร์มของคุณคนละแบบ'
    expect(search(pitch).map((e) => e.path)).toContain('/')
    expect(renderPage('/')).toContain('<table')
    expectLocked('/', 'D02')
  })
})

describe('concept and pillars', () => {
  it('locks the three pillars and lists Customization and Fishing as post-MVP', () => {
    const path = '/overview/concept'
    expectThaiPage(path, 'idea')
    expectLocked(path, 'D01')
    for (const pillar of ['Collection', 'Farming', 'Defense']) expectLocked(path, pillar)
    const postMvp = findPage(path)!.sections.find((s) => s.heading.includes('หลัง MVP'))
    expect(postMvp?.text).toMatch(/Customization[\s\S]*Fishing/)
  })
})

describe('target players', () => {
  it('locks the audience and the absence of play limits', () => {
    const path = '/overview/players'
    expectThaiPage(path, 'idea')
    expectLocked(path, 'D06')
    expectLocked(path, 'D03')
  })
})

describe('setting and USP', () => {
  it('locks the USP', () => {
    const path = '/overview/setting-usp'
    expectThaiPage(path, 'idea')
    expectLocked(path, 'D10')
  })
})

describe('technical rules', () => {
  it('locks the offline and online-time rules', () => {
    const path = '/production/technical-rules'
    expectThaiPage(path, 'idea')
    for (const id of ['D05', 'D03', 'D07', 'D12']) expectLocked(path, id)
  })

  it('replaces the old English template pages', () => {
    expect(findPage('/world/world')).toBeUndefined()
    expect(findPage('/production/technical')).toBeUndefined()
  })
})
