import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { MemoryRouter } from 'react-router-dom'
import { MDXProvider } from '@mdx-js/react'
import { describe, expect, it } from 'vitest'
import { mdxComponents } from './components/mdx'
import { findPage } from './content'
import { search } from './search'

const html = (path: string) =>
  renderToStaticMarkup(
    createElement(
      MemoryRouter,
      null,
      createElement(MDXProvider, { components: mdxComponents }, createElement(findPage(path)!.Component)),
    ),
  )

/** Paragraphs, list items and table rows of a rendered page. */
const blocks = (path: string) => html(path).match(/<(p|li|tr)[ >][\s\S]*?<\/\1>/g) ?? []

const expectIdentityPage = (path: string, status: string) => {
  const page = findPage(path)
  expect(page?.title).toMatch(/[\u0E00-\u0E7F]/)
  expect(page?.description).toMatch(/[\u0E00-\u0E7F]/)
  expect(page).toMatchObject({ status, sample: false })
}

const expectLocked = (path: string, id: string) =>
  expect(blocks(path).some((b) => b.includes(id) && b.includes('status-locked')), `${id} on ${path}`).toBe(true)

describe('home', () => {
  it('shows the pitch and an at-a-glance table', () => {
    expectIdentityPage('/', 'idea')
    const pitch = 'สะสมไก่พันธุ์แปลกจากชนบทภาคใต้ ที่แต่ละตัวช่วยฟาร์มของคุณคนละแบบ'
    expect(search(pitch).map((e) => e.path)).toContain('/')
    expect(html('/')).toContain('<table')
    expectLocked('/', 'D02')
  })
})

describe('concept and pillars', () => {
  it('locks the three pillars and lists Customization and Fishing as post-MVP', () => {
    const path = '/overview/concept'
    expectIdentityPage(path, 'idea')
    expectLocked(path, 'D01')
    for (const pillar of ['Collection', 'Farming', 'Defense']) expectLocked(path, pillar)
    const postMvp = findPage(path)!.sections.find((s) => s.heading.includes('หลัง MVP'))
    expect(postMvp?.text).toMatch(/Customization[\s\S]*Fishing/)
  })
})

describe('target players', () => {
  it('locks the audience and the absence of play limits', () => {
    const path = '/overview/players'
    expectIdentityPage(path, 'idea')
    expectLocked(path, 'D06')
    expectLocked(path, 'D03')
  })
})

describe('setting and USP', () => {
  it('locks the USP', () => {
    const path = '/overview/setting-usp'
    expectIdentityPage(path, 'idea')
    expectLocked(path, 'D10')
  })
})

describe('technical rules', () => {
  it('locks the offline and online-time rules', () => {
    const path = '/production/technical-rules'
    expectIdentityPage(path, 'idea')
    for (const id of ['D05', 'D03', 'D07', 'D12']) expectLocked(path, id)
  })

  it('replaces the old English template pages', () => {
    expect(findPage('/world/world')).toBeUndefined()
    expect(findPage('/production/technical')).toBeUndefined()
  })
})
