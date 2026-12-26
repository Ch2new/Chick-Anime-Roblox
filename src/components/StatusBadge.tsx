import type { Status } from '../content'
import { t } from '../strings'

export function StatusBadge({ status }: { status: Status }) {
  return (
    <span className={`status status-${status}`} title={t.status[status].hint}>
      <span className="status-dot" aria-hidden />
      {t.status[status].label}
    </span>
  )
}

export function StatusDot({ status }: { status?: Status }) {
  if (!status) return null
  return <span className={`status-dot status-${status}`} role="img" aria-label={t.status[status].label} title={t.status[status].label} />
}
