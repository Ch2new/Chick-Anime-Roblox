import { describe, expect, it } from 'vitest'
import { pages } from './content'
import { expectThaiPage, internalLinks, renderPage } from './test-helpers'

const PATH = '/production/decision-log'
const rows = () => renderPage(PATH).match(/<tr[ >][\s\S]*?<\/tr>/g) ?? []
/** The table row whose first cell is exactly this ID. */
const row = (id: string) => rows().find((r) => new RegExp(`<td[^>]*>${id}</td>`).test(r))

/** Every page the row links to, as rendered. */
const linkedPages = (r: string) => internalLinks(r).map((href) => renderPage(href.split('#')[0]))

describe('decision log: confirmed decisions', () => {
  const ids = ['D01', 'D02', 'D03', 'D05', 'D06', 'D07', 'D08', 'D09', 'D10', 'D11', 'D12', 'D13', 'D14', 'D15', 'D16', 'D17', 'D18', 'D19', 'D20', 'D21', 'D22', 'D23', 'D24', 'D25']

  it.each(ids)('lists %s as confirmed and links to the page that applies it', (id) => {
    const r = row(id)
    expect(r, id).toContain('status-locked')
    const targets = linkedPages(r!)
    expect(targets.length).toBeGreaterThan(0)
    for (const target of targets) expect(target).toContain(id)
  })
})

describe('decision log: open questions', () => {
  const ids = ['concept Q13', 'concept Q15', 'concept Q16', 'concept Q17']

  it.each(ids)('lists %s as open and links to the page that raises it', (id) => {
    const r = row(id)
    expect(r, id).toContain('status-idea')
    const targets = linkedPages(r!)
    expect(targets.length).toBeGreaterThan(0)
    for (const target of targets) expect(target).toContain(id)
  })

  it.each([
    ['ระดับความหายากดูต่างกัน', '/gameplay/chickens'],
    ['ราคาผสมพันธุ์', '/gameplay/chickens'],
    ['จึงชุบฟรี', '/gameplay/chickens'],
    ['ครั้งละกี่ฟอง', '/gameplay/hatching'],
    ['ราคาไข่สุ่ม', '/gameplay/hatching'],
    ['Casual', '/overview/players'],
    ['PC และ Tablet', '/overview/players'],
    ['ผู้เล่นต่อ server', '/'],
    ['ความเชื่อพื้นบ้านเรื่องไหน', '/overview/setting-usp'],
    ['สกุลเงิน', '/economy/economy'],
    ['DataStore', '/production/technical-rules'],
    ['ป้องกันฟาร์มได้โดยไม่ต้องจ่าย Robux', '/economy/monetization'],
    ['งานของแต่ละบทบาท', '/gameplay/chickens'],
  ])('lists "%s" as open and links to %s', (question, path) => {
    const found = rows().filter((r) => r.includes(question))
    expect(found).toHaveLength(1)
    expect(found[0]).toContain('status-idea')
    expect(internalLinks(found[0]).map((href) => href.split('#')[0])).toEqual([path])
  })

  it('links every page that has something open', () => {
    const linked = rows()
      .filter((r) => r.includes('status-idea'))
      .flatMap(internalLinks)
      .map((href) => href.split('#')[0])
    // The log itself, and the writing guide, which only demonstrates the badges.
    const skip = [PATH, '/reference/writing-pages']
    const missing = pages
      .filter((p) => !skip.includes(p.path) && renderPage(p.path).includes('status-idea'))
      .filter((p) => !linked.includes(p.path))
    expect(missing.map((p) => p.path)).toEqual([])
  })

  it('has a Thai title and description and is filed under production', () => {
    expect(expectThaiPage(PATH, 'idea').group).toBe('การผลิต')
  })
})
