import { Link } from 'react-router-dom'
import { modKey } from '../platform'

export function NotFound() {
  return (
    <>
      <header className="page-header">
        <h1>Page not found</h1>
        <p className="lede">No design page lives at this address. It may have been renamed or moved to another section.</p>
      </header>
      <div className="prose">
        <p>
          <Link to="/">Back to the home page</Link>, or press <kbd>{modKey}</kbd> <kbd>K</kbd> to search.
        </p>
      </div>
    </>
  )
}
