import { Link } from 'react-router-dom'
import { modKey } from '../platform'
import { t } from '../strings'

export function NotFound() {
  return (
    <>
      <header className="page-header">
        <h1>{t.notFound.heading}</h1>
        <p className="lede">{t.notFound.lede}</p>
      </header>
      <div className="prose">
        <p>
          <Link to="/">{t.notFound.homeLink}</Link> {t.notFound.orPress} <kbd>{modKey}</kbd> <kbd>K</kbd> {t.notFound.toSearch}
        </p>
      </div>
    </>
  )
}
