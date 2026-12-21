import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Calendar,
  Clock,
  FileCheck2,
  FileEdit,
  Inbox,
  TrendingUp,
} from 'lucide-react'
import { AdminLayout } from '../../components/admin/AdminLayout'
import { PICKUP_STATUS_META, adminDashboardApi } from '../../lib/endpoints'
import type { DashboardData } from '../../types/api'

function formatDate(str?: string | null) {
  if (!str) return '—'
  const d = new Date(str)
  if (Number.isNaN(d.getTime())) return str
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

export function AdminDashboard() {
  const [data, setData] = useState<DashboardData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let active = true
    adminDashboardApi
      .getDashboard()
      .then((res) => {
        if (active) setData(res.data)
      })
      .catch((err) => {
        if (active) setError(err instanceof Error ? err.message : 'Unable to load dashboard.')
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [])

  const kpis = data
    ? [
        { label: 'New Requests', value: data.new_requests, icon: Inbox },
        { label: 'Pickups Today', value: data.pickups_today, icon: Calendar },
        { label: 'Pending Requests', value: data.pending_requests, icon: Clock },
        { label: 'Requests This Month', value: data.requests_this_month, icon: TrendingUp },
        { label: 'Published Posts', value: data.published_posts, icon: FileCheck2 },
        { label: 'Draft Posts', value: data.draft_posts, icon: FileEdit },
      ]
    : []

  const perDay = Array.isArray(data?.requests_per_day) ? data.requests_per_day : []
  const maxPerDay = Math.max(
    1,
    ...perDay.map((row) => Number(row.count ?? row.total ?? 1)),
  )

  return (
    <AdminLayout title="Dashboard">
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div key={n} className="h-28 rounded-[10px] bg-white border border-[#e8e4dc] animate-pulse" />
          ))}
        </div>
      ) : error ? (
        <div className="bg-white border border-rose-200 rounded-[10px] p-6 text-[13.5px] text-rose-700">
          {error}
        </div>
      ) : (
        <div className="space-y-6">
          {/* KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {kpis.map((kpi) => {
              const Icon = kpi.icon
              return (
                <div
                  key={kpi.label}
                  className="bg-white border border-[#e8e4dc] rounded-[10px] p-5 shadow-[0_2px_12px_rgba(27,35,51,0.03)] flex items-center justify-between"
                >
                  <div>
                    <div className="text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#6e7480]">
                      {kpi.label}
                    </div>
                    <div className="font-serif text-[28px] font-semibold text-[#1b2333] mt-1">
                      {kpi.value}
                    </div>
                  </div>
                  <span className="w-10 h-10 rounded-lg bg-[#775a19]/10 text-[#775a19] inline-flex items-center justify-center">
                    <Icon size={18} />
                  </span>
                </div>
              )
            })}
          </div>

          {/* Requests Per Day Chart */}
          {perDay.length > 0 && (
            <div className="bg-white border border-[#e8e4dc] rounded-[12px] p-6 shadow-[0_2px_12px_rgba(27,35,51,0.03)]">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <h2 className="font-serif text-[18px] font-semibold text-[#1b2333]">
                    Requests Per Day
                  </h2>
                  <p className="text-[12.5px] text-[#6e7480]">Recent daily pickup volume</p>
                </div>
              </div>
              <div className="h-44 flex items-end gap-2 pt-4">
                {perDay.map((row, idx) => {
                  const count = Number(row.count ?? row.total ?? 0)
                  const label = String(row.date ?? row.day ?? row.pickup_date ?? idx + 1)
                  const heightPct = Math.max(6, Math.round((count / maxPerDay) * 100))
                  return (
                    <div
                      key={`${label}-${idx}`}
                      className="flex-1 flex flex-col items-center gap-1.5 min-w-[24px]"
                    >
                      <span className="text-[11px] font-medium text-[#4e5460]">{count}</span>
                      <div
                        className="w-full max-w-[36px] rounded-t-md bg-[#775a19]/85 hover:bg-[#775a19] transition-colors"
                        style={{ height: `${heightPct}%` }}
                        title={`${label}: ${count}`}
                      />
                      <span className="text-[10.5px] text-[#6e7480] truncate max-w-full">
                        {label.slice(5, 10) || label}
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>
          )}

          {/* Latest Requests */}
          <div className="bg-white border border-[#e8e4dc] rounded-[12px] overflow-hidden shadow-[0_2px_12px_rgba(27,35,51,0.03)]">
            <div className="px-6 py-4 border-b border-[#efece6] flex items-center justify-between">
              <h2 className="font-serif text-[18px] font-semibold text-[#1b2333]">
                Latest Pickup Requests
              </h2>
              <Link
                to="/admin/pickup-requests"
                className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#775a19] hover:underline"
              >
                View All <ArrowRight size={13} />
              </Link>
            </div>

            {data?.latest_requests && data.latest_requests.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-[13.5px]">
                  <thead>
                    <tr className="bg-[#fbf9f5] border-b border-[#e8e4dc] text-[11px] font-semibold uppercase tracking-[0.08em] text-[#6e7480]">
                      <th className="px-5 py-3">Reference</th>
                      <th className="px-5 py-3">Customer</th>
                      <th className="px-5 py-3">Pickup Date</th>
                      <th className="px-5 py-3">Status</th>
                      <th className="px-5 py-3 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#efece6]">
                    {data.latest_requests.map((req) => {
                      const meta = PICKUP_STATUS_META[req.status] ?? {
                        label: req.status,
                        badgeClass: 'bg-gray-50 text-gray-700 border-gray-200',
                      }
                      return (
                        <tr key={req.id} className="hover:bg-[#fbf9f5]/70">
                          <td className="px-5 py-3.5 font-mono text-[12.5px] font-semibold text-[#1b2333]">
                            {req.reference}
                          </td>
                          <td className="px-5 py-3.5">
                            <div className="font-medium text-[#1b2333]">{req.full_name}</div>
                            <div className="text-[12px] text-[#6e7480]">{req.phone}</div>
                          </td>
                          <td className="px-5 py-3.5 text-[#4e5460]">
                            <div>{formatDate(req.pickup_date)}</div>
                            <div className="text-[12px] text-[#6e7480]">{req.time_slot}</div>
                          </td>
                          <td className="px-5 py-3.5">
                            <span
                              className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11.5px] font-medium border ${meta.badgeClass}`}
                            >
                              {meta.label}
                            </span>
                          </td>
                          <td className="px-5 py-3.5 text-right">
                            <Link
                              to={`/admin/pickup-requests/${req.id}`}
                              className="text-[12.5px] font-semibold text-[#775a19] hover:underline"
                            >
                              Manage
                            </Link>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="p-8 text-center text-[13.5px] text-[#6e7480]">
                No pickup requests recorded yet.
              </div>
            )}
          </div>
        </div>
      )}
    </AdminLayout>
  )
}

