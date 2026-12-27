import { Link } from 'react-router-dom'
import { X } from 'lucide-react'
import { groups } from '../content'
import { site } from '../../site.config'
import { StatusDot } from './StatusBadge'
import { useModalDialog } from './useModalDialog'
import { t } from '../strings'

function NavList({ current, onSelect }: { current?: string; onSelect?: () => void }) {
  return (
    <nav aria-label={t.nav.sections} className="nav">
      {groups.map((group) => (
        <div className="nav-group" key={group.title || 'root'}>
          {group.title && <h2 className="nav-group-title">{group.title}</h2>}
          <ul>
            {group.pages.map((page) => (
              <li key={page.path}>
                <Link
                  to={page.path}
                  onClick={onSelect}
                  className="nav-link"
                  aria-current={page.path === current ? 'page' : undefined}
                >
                  <span className="nav-link-text">{page.path === '/' ? t.home : page.title}</span>
                  <StatusDot status={page.status} />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  )
}

export function Sidebar({ current, open, onClose }: { current?: string; open: boolean; onClose: () => void }) {
  // Start the list at the page being read, not at the top.
  const dialog = useModalDialog(open, (d) => d.querySelector('[aria-current="page"]')?.scrollIntoView({ block: 'center' }))

  return (
    <>
      <aside className="sidebar">
        <NavList current={current} />
      </aside>
      <dialog
        ref={dialog}
        className="drawer"
        aria-label={t.nav.drawer}
        onClose={onClose}
        onClick={(e) => e.target === e.currentTarget && onClose()}
      >
        <div className="drawer-panel">
          <div className="drawer-head">
            <span className="brand-name">{site.gameName}</span>
            <button className="icon-btn" onClick={onClose} aria-label={t.nav.close}>
              <X size={18} aria-hidden />
            </button>
          </div>
          {open && <NavList current={current} onSelect={onClose} />}
        </div>
      </dialog>
    </>
  )
}
