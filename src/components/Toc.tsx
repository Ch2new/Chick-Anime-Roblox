import { useEffect, useState, type RefObject } from 'react'
import { ChevronRight } from 'lucide-react'
import { t } from '../strings'

interface Heading {
  id: string
  text: string
  level: number
}

export function useHeadings(articleRef: RefObject<HTMLElement | null>, pageKey: string) {
  const [headings, setHeadings] = useState<Heading[]>([])
  const [active, setActive] = useState('')

  useEffect(() => {
    const root = articleRef.current
    if (!root) return
    const els = Array.from(root.querySelectorAll<HTMLElement>('.prose h2[id], .prose h3[id]'))
    setHeadings(
      els.map((el) => ({
        id: el.id,
        text: el.dataset.title ?? el.textContent ?? '',
        level: el.tagName === 'H2' ? 2 : 3,
      })),
    )
    if (!els.length) return

    const onScroll = () => {
      // Active = last heading whose top has passed 30% of the viewport.
      const line = window.innerHeight * 0.3
      let current = els[0].id
      for (const el of els) {
        if (el.getBoundingClientRect().top <= line) current = el.id
        else break
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
        current = els[els.length - 1].id
      }
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [articleRef, pageKey])

  return { headings, active }
}

export function TocList({ headings, active }: { headings: Heading[]; active?: string }) {
  return (
    <ul>
      {headings.map((h) => (
        <li key={h.id} className={h.level === 3 ? 'toc-sub' : undefined}>
          <a href={`#${h.id}`} aria-current={h.id === active ? 'location' : undefined}>
            {h.text}
          </a>
        </li>
      ))}
    </ul>
  )
}

/** Sticky right-hand contents, wide screens only. */
export function Toc({ articleRef, pageKey }: { articleRef: RefObject<HTMLElement | null>; pageKey: string }) {
  const { headings, active } = useHeadings(articleRef, pageKey)
  if (headings.length < 2) return <div className="toc" aria-hidden />
  return (
    <nav className="toc" aria-label={t.page.onThisPage}>
      <h2 className="toc-title">{t.page.onThisPage}</h2>
      <TocList headings={headings} active={active} />
    </nav>
  )
}

/** Collapsible contents under the page header, for half-screen and narrower. */
export function InlineToc({ articleRef, pageKey }: { articleRef: RefObject<HTMLElement | null>; pageKey: string }) {
  const { headings } = useHeadings(articleRef, pageKey)
  if (headings.length < 2) return null
  return (
    <details className="toc-inline" key={pageKey}>
      <summary>
        <ChevronRight className="toc-inline-chevron" size={15} aria-hidden />
        {t.page.onThisPage}
        <span className="toc-inline-count">{t.page.sectionCount(headings.filter((h) => h.level === 2).length)}</span>
      </summary>
      <nav aria-label={t.page.onThisPage}>
        <TocList headings={headings} />
      </nav>
    </details>
  )
}
