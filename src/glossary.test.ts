import { readFileSync } from 'node:fs'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { findPage } from './content'
import { search } from './search'

const terms = [...readFileSync('GLOSSARY.md', 'utf8').matchAll(/^\*\*(.+)\*\*:/gm)].map((m) => m[1])

const PATH = '/reference/glossary'
const render = () => renderToStaticMarkup(createElement(findPage(PATH)!.Component))
const entryIds = () => [...render().matchAll(/<h3 id="([^"]+)">([^<]+)</g)].map(([, id, name]) => ({ id, name }))

describe('glossary page', () => {
  it('has an entry for every term GLOSSARY.md defines', () => {
    expect(terms).toContain('ชุบ (Revive)')
    const names = entryIds().map((e) => e.name)
    expect(terms.filter((t) => !names.includes(t))).toEqual([])
  })

  it('lets search reach every term at its own anchor', () => {
    const entries = entryIds()
    const missed = terms.filter((term) => {
      const entry = entries.find((e) => e.name === term)
      return !search(term).some((r) => r.path === `${PATH}#${entry?.id}`)
    })
    expect(missed).toEqual([])
  })

  it('finds a word used in a definition', () => {
    expect(search('ชุบ').map((r) => r.pageTitle)).toContain('อภิธานศัพท์')
  })
})
