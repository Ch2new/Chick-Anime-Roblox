import type { Page } from '../content'
import { StatusBadge } from './StatusBadge'
import { Callout } from './mdx'
import { t } from '../strings'

const fmt = new Intl.DateTimeFormat(t.dateLocale, { month: 'short', day: 'numeric', year: 'numeric' })

export function PageHeader({ page }: { page: Page }) {
  const updated = page.updated ? new Date(page.updated) : null
  return (
    <header className="page-header">
      <h1>{page.title}</h1>
      {page.description && <p className="lede">{page.description}</p>}
      <div className="page-meta">
        {page.status && <StatusBadge status={page.status} />}
        {page.group && <span>{page.group}</span>}
        {updated && (
          <span>
            {t.page.updated} <time dateTime={page.updated}>{fmt.format(updated)}</time>
          </span>
        )}
      </div>
      {page.sample && (
        <Callout type="todo" title={t.page.templateTitle}>
          {t.page.templateBefore} <code>{page.file}</code>
        </Callout>
      )}
    </header>
  )
}
