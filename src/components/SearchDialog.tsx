import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CornerDownLeft, FileText, Hash, Search } from 'lucide-react'
import { pages } from '../content'
import { t } from '../strings'

interface Entry {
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

function snippet(text: string, terms: string[]): string {
  if (!text) return ''
  const lower = text.toLowerCase()
  const hit = terms.map((term) => lower.indexOf(term)).filter((i) => i >= 0).sort((a, b) => a - b)[0] ?? 0
  const start = Math.max(0, hit - 40)
  return (start > 0 ? '…' : '') + text.slice(start, start + 140) + (start + 140 < text.length ? '…' : '')
}

function Highlight({ text, terms }: { text: string; terms: string[] }) {
  if (!terms.length) return <>{text}</>
  const re = new RegExp(`(${terms.map((term) => term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'gi')
  return (
    <>
      {text.split(re).map((part, i) => (i % 2 ? <mark key={i}>{part}</mark> : part))}
    </>
  )
}

export function SearchDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const list = useRef<HTMLUListElement>(null)
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(0)
  const navigate = useNavigate()

  useEffect(() => {
    const d = dialog.current
    if (!d) return
    if (open && !d.open) {
      d.showModal()
      setQuery('')
      setSelected(0)
      requestAnimationFrame(() => input.current?.focus())
    }
    if (!open && d.open) d.close()
  }, [open])

  const terms = useMemo(() => query.toLowerCase().split(/\s+/).filter(Boolean), [query])
  const results = useMemo(() => {
    if (!terms.length) return entries.filter((e) => !e.heading).slice(0, 8)
    return entries
      .map((e) => ({ e, s: score(e, terms) }))
      .filter((r) => r.s > 0)
      .sort((a, b) => b.s - a.s)
      .slice(0, 12)
      .map((r) => r.e)
  }, [terms])

  useEffect(() => setSelected(0), [query])
  useEffect(() => {
    list.current?.querySelector<HTMLElement>('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' })
  }, [selected])

  const go = (e: Entry) => {
    onClose()
    navigate(e.path)
  }

  const onKeyDown = (ev: React.KeyboardEvent) => {
    if (ev.key === 'ArrowDown') {
      ev.preventDefault()
      setSelected((i) => Math.min(i + 1, results.length - 1))
    } else if (ev.key === 'ArrowUp') {
      ev.preventDefault()
      setSelected((i) => Math.max(i - 1, 0))
    } else if (ev.key === 'Enter' && results[selected]) {
      ev.preventDefault()
      go(results[selected])
    }
  }

  return (
    <dialog
      ref={dialog}
      className="search"
      aria-label={t.search.label}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="search-panel" onKeyDown={onKeyDown}>
        <div className="search-field">
          <Search size={17} aria-hidden />
          <input
            ref={input}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.search.placeholder}
            aria-label={t.search.inputLabel}
            role="combobox"
            aria-expanded={results.length > 0}
            aria-controls={results.length ? 'search-results' : undefined}
            aria-activedescendant={results[selected] ? `sr-${selected}` : undefined}
            autoComplete="off"
            spellCheck={false}
          />
          <kbd>Esc</kbd>
        </div>
        {results.length ? (
          <ul className="search-results" id="search-results" role="listbox" ref={list}>
            {!terms.length && <li className="search-hint" role="presentation">{t.search.pages}</li>}
            {results.map((e, i) => (
              <li
                key={e.key}
                id={`sr-${i}`}
                role="option"
                aria-selected={i === selected}
                className="search-result"
                onMouseMove={() => setSelected(i)}
                onClick={() => go(e)}
              >
                {e.heading ? <Hash size={15} aria-hidden /> : <FileText size={15} aria-hidden />}
                <div className="search-result-body">
                  <div className="search-result-title">
                    <Highlight text={e.heading || e.pageTitle} terms={terms} />
                    {e.heading && <span className="search-result-page">{e.pageTitle}</span>}
                  </div>
                  {terms.length > 0 && e.text && (
                    <div className="search-result-text">
                      <Highlight text={snippet(e.text, terms)} terms={terms} />
                    </div>
                  )}
                </div>
                <CornerDownLeft className="search-result-enter" size={14} aria-hidden />
              </li>
            ))}
          </ul>
        ) : (
          <p className="search-empty">
            {t.search.empty(query)}
          </p>
        )}
      </div>
    </dialog>
  )
}
