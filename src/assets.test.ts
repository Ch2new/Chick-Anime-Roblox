import { existsSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { assetGroups } from './asset-list'
import { expectThaiPage, pathsFor, renderPage } from './test-helpers'

const names = Object.values(assetGroups).flat().map((a) => a.name)

describe('asset page', () => {
  it('offers a PNG download for every listed asset', () => {
    expectThaiPage('/production/assets', 'idea')
    const html = renderPage('/production/assets')
    for (const name of names) expect(html).toContain(`download="${name}.png"`)
  })

  it('can be found by searching for an asset name', () => {
    expect(pathsFor('เครื่องฟัก')).toContain('/production/assets')
    expect(pathsFor('item-seed-bag')).toContain('/production/assets')
  })

  it.each(names)('has the files for %s', (name) => {
    expect(existsSync(`public/images/assets/${name}.png`)).toBe(true)
    expect(existsSync(`public/images/assets/thumbs/${name}.png`)).toBe(true)
  })
})
