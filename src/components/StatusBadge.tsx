import { statusHint, statusLabel, type Status } from '../content'

export function StatusBadge({ status }: { status: Status }) {
  return (
    <span className={`status status-${status}`} title={statusHint[status]}>
      <span className="status-dot" aria-hidden />
      {statusLabel[status]}
    </span>
  )
}

export function StatusDot({ status }: { status?: Status }) {
  if (!status) return null
  return <span className={`status-dot status-${status}`} role="img" aria-label={statusLabel[status]} title={statusLabel[status]} />
}
