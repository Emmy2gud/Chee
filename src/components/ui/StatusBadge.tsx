import { PICKUP_STATUS_META, POST_STATUS_META } from '../../constants/statuses'
import type { PickupStatus, PostStatus } from '../../types/api'

const FALLBACK_BADGE = 'bg-gray-50 text-gray-700 border-gray-200'

export function PickupStatusBadge({
  status,
  size = 'sm',
}: {
  status: PickupStatus
  size?: 'sm' | 'md'
}) {
  const meta = PICKUP_STATUS_META[status] ?? { label: status, badgeClass: FALLBACK_BADGE }
  const sizeClass = size === 'md' ? 'px-3 py-1 text-[12px] font-semibold' : 'px-2.5 py-0.5 text-[11.5px] font-medium'

  return (
    <span className={`inline-flex items-center rounded-full border ${sizeClass} ${meta.badgeClass}`}>
      {meta.label}
    </span>
  )
}

export function PostStatusBadge({ status }: { status: PostStatus }) {
  const meta = POST_STATUS_META[status] ?? { label: status, badgeClass: FALLBACK_BADGE }

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11.5px] font-medium border ${meta.badgeClass}`}
    >
      {meta.label}
    </span>
  )
}

