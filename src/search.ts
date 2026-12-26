import { pages } from './content'
import { t } from './strings'

/** One searchable target: a page, or a section under one of its headings. */
export interface Entry {
  key: string
  path: string
  pageTitle: string
  heading: string
  text: string
  group?: string
}

const entries: Entry[] = pages.flatMap((p) => {
  const base: Entry = {
    key: p.path,
    path: p.path,
    pageTitle: p.path === '/' ? t.home : p.title,
    heading: '',
    text: [p.description, p.sections.find((s) => !s.heading)?.text].filter(Boolean).join(' '),
    group: p.group,
  }
  const subs = p.sections
    .filter((s) => s.heading)
    .map((s) => ({ ...base, key: `${p.path}#${s.slug}`, path: `${p.path}#${s.slug}`, heading: s.heading, text: s.text }))
  return [base, ...subs]
})

function score(e: Entry, terms: string[]): number {
  const title = e.pageTitle.toLowerCase()
  const heading = e.heading.toLowerCase()
  const text = e.text.toLowerCase()
  let total = 0
  for (const term of terms) {
    let s = 0
    if (heading.startsWith(term) || (!e.heading && title.startsWith(term))) s = 12
    else if (heading.includes(term)) s = 8
    else if (!e.heading && title.includes(term)) s = 8
    else if (title.includes(term)) s = 3
    else if (text.includes(term)) s = 1
    if (!s) return 0
    total += s
  }
  return total
}

export const queryTerms = (query: string) => query.toLowerCase().split(/\s+/).filter(Boolean)

/** Best matches first. An empty query lists the first few pages. */
export function search(query: string): Entry[] {
  const terms = queryTerms(query)
  if (!terms.length) return entries.filter((e) => !e.heading).slice(0, 8)
  return entries
    .map((e) => ({ e, s: score(e, terms) }))
    .filter((r) => r.s > 0)
    .sort((a, b) => b.s - a.s)
    .slice(0, 12)
    .map((r) => r.e)
}
