import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Pencil } from 'lucide-react'
import type { Page } from '../content'
import { site } from '../../site.config'

export function Pager({ prev, next, page }: { prev?: Page; next?: Page; page: Page }) {
  return (
    <footer className="doc-footer">
      {site.editBaseUrl && (
        <a className="edit-link" href={site.editBaseUrl + page.file} target="_blank" rel="noreferrer">
          <Pencil size={14} aria-hidden /> Edit this page
        </a>
      )}
      <nav className="pager" aria-label="Previous and next page">
        {prev ? (
          <Link to={prev.path} className="pager-link">
            <span className="pager-dir">
              <ArrowLeft size={14} aria-hidden /> Previous
            </span>
            <span className="pager-title">{prev.path === '/' ? 'Home' : prev.title}</span>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link to={next.path} className="pager-link pager-next">
            <span className="pager-dir">
              Next <ArrowRight size={14} aria-hidden />
            </span>
            <span className="pager-title">{next.title}</span>
          </Link>
        )}
      </nav>
    </footer>
  )
}
