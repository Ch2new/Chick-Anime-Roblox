import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CornerDownLeft, FileText, Hash, Search, X } from 'lucide-react'
import { queryTerms, search, type Entry } from '../search'
import { useModalDialog } from './useModalDialog'
import { t } from '../strings'

function snippet(text: string, terms: string[]): string {
  if (!text) return ''
  const lower = text.toLowerCase()
  const hit = terms.map((t) => lower.indexOf(t)).filter((i) => i >= 0).sort((a, b) => a - b)[0] ?? 0
  const start = Math.max(0, hit - 40)
  return (start > 0 ? '…' : '') + text.slice(start, start + 140) + (start + 140 < text.length ? '…' : '')
}

function Highlight({ text, terms }: { text: string; terms: string[] }) {
  if (!terms.length) return <>{text}</>
  const re = new RegExp(`(${terms.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'gi')
  return (
    <>
      {text.split(re).map((part, i) => (i % 2 ? <mark key={i}>{part}</mark> : part))}
    </>
  )
}

export function SearchDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const input = useRef<HTMLInputElement>(null)
  const list = useRef<HTMLUListElement>(null)
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(0)
  const navigate = useNavigate()

  const dialog = useModalDialog(open, () => {
    setQuery('')
    setSelected(0)
    // Synchronous, so iOS still counts it as part of the tap and opens the keyboard.
    input.current?.focus()
  })

  const terms = useMemo(() => queryTerms(query), [query])
  const results = useMemo(() => search(query), [query])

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
            enterKeyHint="search"
          />
          <kbd>Esc</kbd>
          <button className="icon-btn search-close" onClick={onClose} aria-label={t.search.close}>
            <X size={20} aria-hidden />
          </button>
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
                    <span>
                      <Highlight text={e.heading || e.pageTitle} terms={terms} />
                    </span>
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
