import type { PickupStatus, PostStatus } from '../types/api'

export const PICKUP_STATUSES: PickupStatus[] = [
  'new',
  'confirmed',
  'collected',
  'in_process',
  'ready',
  'out_for_delivery',
  'delivered',
  'cancelled',
]

export const PICKUP_STATUS_META: Record<
  PickupStatus,
  { label: string; badgeClass: string }
> = {
  new: { label: 'New', badgeClass: 'bg-blue-50 text-blue-700 border-blue-200' },
  confirmed: { label: 'Confirmed', badgeClass: 'bg-indigo-50 text-indigo-700 border-indigo-200' },
  collected: { label: 'Collected', badgeClass: 'bg-amber-50 text-amber-800 border-amber-200' },
  in_process: { label: 'In Process', badgeClass: 'bg-purple-50 text-purple-700 border-purple-200' },
  ready: { label: 'Ready', badgeClass: 'bg-teal-50 text-teal-700 border-teal-200' },
  out_for_delivery: {
    label: 'Out for Delivery',
    badgeClass: 'bg-sky-50 text-sky-700 border-sky-200',
  },
  delivered: { label: 'Delivered', badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
  cancelled: { label: 'Cancelled', badgeClass: 'bg-rose-50 text-rose-700 border-rose-200' },
}

export const POST_STATUSES: PostStatus[] = ['published', 'draft', 'scheduled']

export const POST_STATUS_META: Record<PostStatus, { label: string; badgeClass: string }> = {
  draft: { label: 'Draft', badgeClass: 'bg-[#f5f3ef] text-[#4e5460] border-[#e8e4dc]' },
  scheduled: { label: 'Scheduled', badgeClass: 'bg-amber-50 text-amber-800 border-amber-200' },
  published: { label: 'Published', badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
}

