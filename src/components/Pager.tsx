import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Pencil } from 'lucide-react'
import type { Page } from '../content'
import { site } from '../../site.config'
import { t } from '../strings'

export function Pager({ prev, next, page }: { prev?: Page; next?: Page; page: Page }) {
  return (
    <footer className="doc-footer">
      {site.editBaseUrl && (
        <a className="edit-link" href={site.editBaseUrl + page.file} target="_blank" rel="noreferrer">
          <Pencil size={14} aria-hidden /> {t.pager.edit}
        </a>
      )}
      <nav className="pager" aria-label={t.pager.label}>
        {prev ? (
          <Link to={prev.path} className="pager-link">
            <span className="pager-dir">
              <ArrowLeft size={14} aria-hidden /> {t.pager.previous}
            </span>
            <span className="pager-title">{prev.path === '/' ? t.home : prev.title}</span>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link to={next.path} className="pager-link pager-next">
            <span className="pager-dir">
              {t.pager.next} <ArrowRight size={14} aria-hidden />
            </span>
            <span className="pager-title">{next.title}</span>
          </Link>
        )}
      </nav>
    </footer>
  )
}
