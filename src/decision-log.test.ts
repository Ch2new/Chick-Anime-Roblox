import { describe, expect, it } from 'vitest'
import { findPage } from './content'
import { internalLinks, renderPage } from './rendered'

const PATH = '/production/decision-log'
const rows = () => renderPage(PATH).match(/<tr[ >][\s\S]*?<\/tr>/g) ?? []
/** The table row whose first cell is exactly this ID. */
const row = (id: string) => rows().find((r) => new RegExp(`<td[^>]*>${id}</td>`).test(r))

/** Every page the row links to, as rendered. */
const linkedPages = (r: string) => internalLinks(r).map((href) => renderPage(href.split('#')[0]))

describe('decision log: confirmed decisions', () => {
  const ids = ['D01', 'D02', 'D03', 'D05', 'D06', 'D07', 'D08', 'D09', 'D10', 'D11', 'D12']

  it.each(ids)('lists %s as confirmed and links to the page that applies it', (id) => {
    const r = row(id)
    expect(r, id).toContain('status-locked')
    const targets = linkedPages(r!)
    expect(targets.length).toBeGreaterThan(0)
    for (const target of targets) expect(target).toContain(id)
  })
})

describe('decision log: open questions', () => {
  const ids = ['Q9', 'Q10', 'Q11', 'Q12', 'Q13', 'Q14', 'concept Q13', 'concept Q15', 'concept Q16', 'concept Q17']

  it.each(ids)('lists %s as open and links to the page that raises it', (id) => {
    const r = row(id)
    expect(r, id).toContain('status-idea')
    const targets = linkedPages(r!)
    expect(targets.length).toBeGreaterThan(0)
    for (const target of targets) expect(target).toContain(id)
  })

  it('has a Thai title and description and is filed under production', () => {
    const page = findPage(PATH)
    expect(page?.title).toMatch(/[\u0E00-\u0E7F]/)
    expect(page?.description).toMatch(/[\u0E00-\u0E7F]/)
    expect(page).toMatchObject({ status: 'idea', sample: false, group: 'การผลิต' })
  })
})
