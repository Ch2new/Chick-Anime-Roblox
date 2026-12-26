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
            <rect x="5" y="5.5" width="10" height="1.8" rx=".9" fill="var(--bg)" />
            <rect x="5" y="9.1" width="7" height="1.8" rx=".9" fill="var(--bg)" />
            <rect x="5" y="12.7" width="8.5" height="1.8" rx=".9" fill="var(--bg)" />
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
