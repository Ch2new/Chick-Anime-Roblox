import { describe, expect, it } from 'vitest'
import { findPage, pages } from './content'
import { internalLinks, renderPage } from './rendered'

const thai = /[\u0E00-\u0E7F]/

describe('no template content left', () => {
  it('has no page marked sample', () => {
    expect(pages.filter((p) => p.sample).map((p) => p.file)).toEqual([])
  })

  it('gives every page a Thai title and description', () => {
    const english = pages.filter((p) => !thai.test(p.title) && !thai.test(p.description ?? ''))
    expect(english.map((p) => p.file)).toEqual([])
  })

  it('keeps the writing guide, in Thai, under the reference group', () => {
    const page = findPage('/reference/writing-pages')
    expect(page?.title).toMatch(thai)
    expect(page).toMatchObject({ group: 'อ้างอิง', sample: false })
    expect(findPage('/using-this-site/writing-pages')).toBeUndefined()
  })
})

describe('internal links', () => {
  it.each(pages.map((p) => p.path))('on %s all resolve to a page and heading', (path) => {
    const broken = internalLinks(renderPage(path)).filter((href) => {
      const [route, anchor] = href.split('#')
      if (!findPage(route)) return true
      return anchor !== undefined && !renderPage(route).includes(`id="${anchor}"`)
    })
    expect(broken).toEqual([])
  })
})
