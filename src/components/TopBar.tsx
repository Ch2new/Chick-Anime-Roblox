import { Link } from 'react-router-dom'
import { Menu, Search } from 'lucide-react'
import { site } from '../../site.config'
import { ThemeToggle } from './ThemeToggle'

import { modKey } from '../platform'
import { t } from '../strings'

export function TopBar({ onSearch, onMenu }: { onSearch: () => void; onMenu: () => void }) {
  return (
    <header className="topbar">
      <button className="icon-btn menu-btn" onClick={onMenu} aria-label={t.topBar.openNav}>
        <Menu size={18} aria-hidden />
      </button>
      <Link to="/" className="brand">
        <span className="brand-mark" aria-hidden>
          <svg viewBox="0 0 20 20" width="20" height="20">
            <rect width="20" height="20" rx="5" fill="currentColor" />
            <path d="M12 2C8 2 4 8 4 14a8 8 0 0 0 16 0c0-6-4-12-8-12" fill="var(--bg)" transform="translate(2.8 2.8) scale(.6)" />
          </svg>
        </span>
        <span className="brand-name">{site.gameName}</span>
        <span className="brand-label">{site.docLabel}</span>
      </Link>
      <button className="search-trigger" onClick={onSearch} aria-label={t.topBar.searchDoc}>
        <Search size={15} aria-hidden />
        <span className="search-trigger-text">{t.topBar.search}</span>
        <kbd>{modKey} K</kbd>
      </button>
      <ThemeToggle />
    </header>
  )
}
