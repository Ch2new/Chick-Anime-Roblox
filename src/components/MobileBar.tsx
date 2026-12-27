import { useEffect, useState, type RefObject } from 'react'
import { ArrowUp, List, Menu, Search, X } from 'lucide-react'
import { TocList, useHeadings } from './Toc'
import { useModalDialog } from './useModalDialog'
import { t } from '../strings'

interface Props {
  articleRef: RefObject<HTMLElement | null>
  pageKey: string
  onMenu: () => void
  onSearch: () => void
}

/** Phones only: the three things a reader reaches for, within thumb range. */
export function MobileBar({ articleRef, pageKey, onMenu, onSearch }: Props) {
  const { headings, active } = useHeadings(articleRef, pageKey)
  const [open, setOpen] = useState(false)
  const sheet = useModalDialog(open, (d) => d.querySelector('[aria-current="location"]')?.scrollIntoView({ block: 'center' }))
  const hasSections = headings.length >= 2

  useEffect(() => setOpen(false), [pageKey])

  // The sheet is only styled on phones, so close it if the window grows past them.
  useEffect(() => {
    const phone = window.matchMedia('(max-width: 700px)')
    const onChange = () => !phone.matches && setOpen(false)
    phone.addEventListener('change', onChange)
    return () => phone.removeEventListener('change', onChange)
  }, [])

  return (
    <>
      <nav className="mobile-bar" aria-label={t.mobileBar.label}>
        <button onClick={onMenu}>
          <Menu size={20} aria-hidden />
          {t.mobileBar.menu}
        </button>
        <button onClick={onSearch}>
          <Search size={20} aria-hidden />
          {t.mobileBar.search}
        </button>
        <button onClick={() => setOpen(true)} disabled={!hasSections} aria-haspopup="dialog">
          <List size={20} aria-hidden />
          {t.page.onThisPage}
        </button>
      </nav>
      <dialog
        ref={sheet}
        className="sheet"
        aria-label={t.page.onThisPage}
        onClose={() => setOpen(false)}
        onClick={(e) => e.target === e.currentTarget && setOpen(false)}
      >
        <div className="sheet-panel">
          <div className="sheet-head">
            <span className="sheet-title">{t.page.onThisPage}</span>
            <button className="icon-btn" onClick={() => setOpen(false)} aria-label={t.mobileBar.closeSections}>
              <X size={20} aria-hidden />
            </button>
          </div>
          <div
            className="sheet-body"
            onClick={(e) => (e.target as HTMLElement).closest('a') && setOpen(false)}
          >
            <TocList headings={headings} active={active} />
          </div>
          <button
            className="sheet-top"
            onClick={() => {
              setOpen(false)
              window.scrollTo(0, 0)
            }}
          >
            <ArrowUp size={16} aria-hidden />
            {t.mobileBar.toTop}
          </button>
        </div>
      </dialog>
    </>
  )
}
