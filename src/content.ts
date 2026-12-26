import type { ComponentType } from 'react'
import type { MDXProps } from 'mdx/types'
import { groupTitles } from './groups'
import meta, { type MetaSection } from 'virtual:gdd-meta'

export type Status = 'locked' | 'draft' | 'idea'

export interface Frontmatter {
  title?: string
  description?: string
  status?: Status
  /** Marks template pages that still hold placeholder content. */
  sample?: boolean
}

interface MdxModule {
  default: ComponentType<MDXProps>
  frontmatter?: Frontmatter
}

export interface Page {
  /** Route path, e.g. "/gameplay/core-loop". */
  path: string
  /** Source file, e.g. "content/02-gameplay/01-core-loop.mdx". */
  file: string
  title: string
  description?: string
  status?: Status
  sample: boolean
  group?: string
  updated?: string
  sections: MetaSection[]
  Component: ComponentType<MDXProps>
}

export interface Group {
  title: string
  pages: Page[]
}

const modules = import.meta.glob<MdxModule>('/content/**/*.mdx', { eager: true })

const stripOrder = (s: string) => s.replace(/^\d+[-_.\s]*/, '')
const humanize = (s: string) => {
  const t = stripOrder(s).replace(/[-_]+/g, ' ').trim()
  return t.charAt(0).toUpperCase() + t.slice(1)
}

const files = Object.keys(modules).sort((a, b) =>
  a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }),
)

export const pages: Page[] = files.map((key) => {
  const mod = modules[key]
  const fm = mod.frontmatter ?? {}
  const parts = key.replace(/^\/content\//, '').replace(/\.mdx$/, '').split('/')
  const isIndex = parts.length === 1 && parts[0] === 'index'
  const path = isIndex ? '/' : '/' + parts.map(stripOrder).join('/')
  return {
    path,
    file: key.slice(1),
    title: fm.title ?? humanize(parts[parts.length - 1]),
    description: fm.description,
    status: fm.status,
    sample: fm.sample === true,
    group: parts.length > 1 ? (groupTitles[stripOrder(parts[0])] ?? humanize(parts[0])) : undefined,
    updated: meta[key]?.updated,
    sections: meta[key]?.sections ?? [],
    Component: mod.default,
  }
})

// Home first, then everything in file order.
pages.sort((a, b) => (a.path === '/' ? -1 : b.path === '/' ? 1 : 0))

export const groups: Group[] = []
for (const page of pages) {
  const title = page.group ?? ''
  let group = groups.find((g) => g.title === title)
  if (!group) groups.push((group = { title, pages: [] }))
  group.pages.push(page)
}

export const findPage = (path: string) =>
  pages.find((p) => p.path === (path.replace(/\/+$/, '') || '/'))

export const statusLabel: Record<Status, string> = {
  locked: 'Locked',
  draft: 'Draft',
  idea: 'Idea',
}

export const statusHint: Record<Status, string> = {
  locked: 'Decided. Safe to build.',
  draft: 'In progress. Numbers may change.',
  idea: 'Not decided yet.',
}
