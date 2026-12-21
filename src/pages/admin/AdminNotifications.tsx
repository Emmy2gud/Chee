import { useCallback, useEffect, useState } from 'react'
import { Bell, CheckCheck } from 'lucide-react'
import { AdminLayout } from '../../components/admin/AdminLayout'
import { adminNotificationsApi } from '../../lib/endpoints'
import type { DatabaseNotification, LaravelPaginated } from '../../types/api'

function formatDateTime(str?: string | null) {
  if (!str) return '—'
  const d = new Date(str)
  if (Number.isNaN(d.getTime())) return str
  return d.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  })
}

export function AdminNotifications() {
  const [page, setPage] = useState(1)
  const [unreadCount, setUnreadCount] = useState(0)
  const [result, setResult] = useState<LaravelPaginated<DatabaseNotification> | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const loadNotifications = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await adminNotificationsApi.list(page)
      setUnreadCount(res.unread_count ?? 0)
      setResult(res.data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load notifications.')
    } finally {
      setLoading(false)
    }
  }, [page])

  useEffect(() => {
    void loadNotifications()
  }, [loadNotifications])

  async function handleMarkRead(id: string) {
    try {
      await adminNotificationsApi.markRead(id)
      await loadNotifications()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to mark notification as read.')
    }
  }

  async function handleMarkAllRead() {
    try {
      await adminNotificationsApi.markAllRead()
      await loadNotifications()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to mark all as read.')
    }
  }

  const items = result?.data ?? []

  return (
    <AdminLayout
      title="Notifications"
      actions={
        unreadCount > 0 && (
          <button
            type="button"
            onClick={handleMarkAllRead}
            className="inline-flex items-center gap-1.5 bg-[#775a19] hover:bg-[#624913] text-white text-[12.5px] font-medium rounded-md px-3.5 py-2 cursor-pointer"
          >
            <CheckCheck size={14} />
            Mark All Read ({unreadCount})
          </button>
        )
      }
    >
      {error && (
        <div className="mb-5 rounded-md border border-rose-200 bg-rose-50 px-4 py-3 text-[13px] text-rose-700">
          {error}
        </div>
      )}

      <div className="bg-white border border-[#e8e4dc] rounded-[12px] overflow-hidden shadow-[0_2px_12px_rgba(27,35,51,0.03)]">
        {loading ? (
          <div className="p-10 text-center text-[13.5px] text-[#6e7480]">
            Loading notifications...
          </div>
        ) : items.length === 0 ? (
          <div className="p-12 text-center">
            <Bell size={28} className="mx-auto text-[#775a19]/50 mb-2" />
            <div className="font-serif text-[18px] font-semibold text-[#1b2333]">
              You&apos;re All Caught Up
            </div>
            <p className="text-[13px] text-[#6e7480] mt-1">
              New pickup requests and system alerts will appear here.
            </p>
          </div>
        ) : (
          <ul className="divide-y divide-[#efece6]">
            {items.map((n) => {
              const title = String(n.data?.title || n.data?.message || n.type)
              const subtitle = n.data?.body || n.data?.reference || n.data?.full_name
              const isUnread = !n.read_at
              return (
                <li
                  key={n.id}
                  className={`px-6 py-4 flex items-start justify-between gap-4 ${
                    isUnread ? 'bg-[#fbf9f5]' : 'bg-white'
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2">
                      {isUnread && <span className="w-2 h-2 rounded-full bg-[#775a19]" />}
                      <span className="font-medium text-[14px] text-[#1b2333]">{title}</span>
                    </div>
                    {subtitle ? (
                      <p className="text-[13px] text-[#4e5460] mt-0.5">{String(subtitle)}</p>
                    ) : null}
                    <div className="text-[11.5px] text-[#6e7480] mt-1">
                      {formatDateTime(n.created_at)}
                    </div>
                  </div>
                  {isUnread && (
                    <button
                      type="button"
                      onClick={() => handleMarkRead(n.id)}
                      className="text-[12.5px] font-semibold text-[#775a19] hover:underline shrink-0 cursor-pointer"
                    >
                      Mark Read
                    </button>
                  )}
                </li>
              )
            })}
          </ul>
        )}

        {result && result.last_page > 1 && (
          <div className="px-5 py-3.5 border-t border-[#efece6] flex items-center justify-between text-[12.5px] text-[#4e5460]">
            <span>
              Page {result.current_page} of {result.last_page}
            </span>
            <div className="flex gap-2">
              <button
                type="button"
                disabled={page <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="px-3 py-1 rounded border border-[#e8e4dc] disabled:opacity-40 cursor-pointer"
              >
                Previous
              </button>
              <button
                type="button"
                disabled={page >= result.last_page}
                onClick={() => setPage((p) => p + 1)}
                className="px-3 py-1 rounded border border-[#e8e4dc] disabled:opacity-40 cursor-pointer"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  )
}

