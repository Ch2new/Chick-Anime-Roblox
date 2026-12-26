import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { MemoryRouter } from 'react-router-dom'
import { MDXProvider } from '@mdx-js/react'
import { mdxComponents } from './components/mdx'
import { findPage } from './content'

/** Test helper: the article HTML a reader gets at a route, without the site shell. */
export const renderPage = (path: string) =>
  renderToStaticMarkup(
    createElement(
      MemoryRouter,
      null,
      createElement(MDXProvider, { components: mdxComponents }, createElement(findPage(path)!.Component)),
    ),
  )

/** Internal links on a rendered page, decoded, e.g. "/world/threats#q10-การต่อสู้". */
export const internalLinks = (html: string) =>
  [...html.matchAll(/<a [^>]*href="(\/(?!\/)[^"]*)"/g)].map((m) => decodeURIComponent(m[1]))
