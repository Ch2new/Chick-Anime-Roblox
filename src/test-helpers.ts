/** Shared helpers for the content tests. Not part of the site. */
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { MemoryRouter } from 'react-router-dom'
import { MDXProvider } from '@mdx-js/react'
import { expect } from 'vitest'
import { mdxComponents } from './components/mdx'
import { findPage, type Status } from './content'
import { search } from './search'

export const thai = /[\u0E00-\u0E7F]/
export const validStatus = /^(locked|draft|idea)$/

/** The article HTML a reader gets at a route, without the site shell. */
export const renderPage = (path: string) =>
  renderToStaticMarkup(
    createElement(
      MemoryRouter,
      null,
      createElement(MDXProvider, { components: mdxComponents }, createElement(findPage(path)!.Component)),
    ),
  )

/** Paragraphs, list items and table rows of a rendered page. */
export const blocks = (path: string) => renderPage(path).match(/<(p|li|tr)[ >][\s\S]*?<\/\1>/g) ?? []

/** The one block that contains this text. */
export const block = (path: string, text: string) => {
  const found = blocks(path).filter((b) => b.includes(text))
  expect(found, `"${text}" on ${path}`).toHaveLength(1)
  return found[0]
}

/** Internal links in rendered HTML, decoded, e.g. "/world/threats#q10-การต่อสู้". */
export const internalLinks = (html: string) =>
  [...html.matchAll(/<a [^>]*href="(\/(?!\/)[^"]*)"/g)].map((m) => decodeURIComponent(m[1]))
    // Image downloads are files, not pages; assets.test.ts checks they exist.
    .filter((href) => !href.startsWith('/images/'))

/** Routes (without anchors) that search returns for a query. */
export const pathsFor = (query: string) => search(query).map((e) => e.path.split('#')[0])

/** The page exists, with a Thai title and description and the given (or any valid) status. */
export function expectThaiPage(path: string, status?: Status) {
  const page = findPage(path)
  expect(page, path).toBeDefined()
  expect(page!.title).toMatch(thai)
  expect(page!.description).toMatch(thai)
  expect(page!.status).toMatch(status ? new RegExp(`^${status}$`) : validStatus)
  return page!
}
