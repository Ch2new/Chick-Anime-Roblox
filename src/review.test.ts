import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { PageHeader } from './components/PageHeader'
import { findPage } from './content'
import { block, blocks } from './test-helpers'

const expectIdeaOnly = (html: string) => {
  expect(html).toContain('status-idea')
  expect(html).not.toContain('status-locked')
}

describe('status badges claim no more than the decisions confirm', () => {
  it('marks the Robux defence rule as not yet decided', () => {
    expectIdeaOnly(block('/economy/monetization', 'ห้ามกลายเป็นข้อบังคับ'))
  })

  it('locks only the Guard rule on the Chickens page role list', () => {
    const rule = block('/gameplay/chickens', 'ไม่มีวันสู้กับไก่ด้วยกัน')
    expect(rule).toContain('D11')
    expect(rule).toContain('status-locked')
    for (const role of ['Layer', 'Guard', 'Bantam', 'Support']) {
      expectIdeaOnly(block('/gameplay/chickens', `(${role})</td>`))
    }
    expectIdeaOnly(block('/gameplay/chickens', 'สายพันธุ์กำหนดหน้าตา'))
  })

  it.each(['ขายปลา', 'ตกแต่งฟาร์ม'])('leaves %s open on the Economy page', (item) => {
    expectIdeaOnly(block('/economy/economy', item))
  })

  it('does not present skins as decided', () => {
    for (const b of blocks('/economy/monetization').filter((b) => b.includes('สกิน'))) {
      expect(b).not.toContain('status-locked')
    }
  })

  it('cites a decision for every locked row on the home page', () => {
    const locked = blocks('/').filter((b) => b.startsWith('<tr') && b.includes('status-locked'))
    expect(locked.length).toBeGreaterThan(0)
    expect(locked.filter((b) => !/D\d\d/.test(b))).toEqual([])
  })

  it('does not extend D11 to code', () => {
    expect(block('/world/threats', 'สัตว์เลื้อยคลานนักล่า')).not.toContain('โค้ด')
  })

  it('gives the glossary the least-settled status', () => {
    expect(findPage('/reference/glossary')?.status).toBe('idea')
  })
})

describe('last-changed date', () => {
  it('uses the Gregorian year with a Thai month name', () => {
    const page = { ...findPage('/')!, updated: '2026-01-15T12:00:00Z' }
    const html = renderToStaticMarkup(createElement(PageHeader, { page }))
    expect(html).toMatch(/15 ม\.ค\. 2026/)
  })
})
