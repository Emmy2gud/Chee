import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Download, Loader2, Package, Search } from 'lucide-react'
import { AdminLayout } from '../../components/admin/AdminLayout'
import {
  PICKUP_STATUS_META,
  adminPickupsApi,
  adminServicesApi,
} from '../../lib/endpoints'
import type { LaravelPaginated, PickupRequest, PickupStatus, Service } from '../../types/api'

const ALL_STATUSES: PickupStatus[] = [
  'new',
  'confirmed',
  'collected',
  'in_process',
  'ready',
  'out_for_delivery',
  'delivered',
  'cancelled',
]

function formatDate(str?: string | null) {
  if (!str) return '—'
  const d = new Date(str)
  if (Number.isNaN(d.getTime())) return str
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

export function AdminPickupRequests() {
  const [q, setQ] = useState('')
  const [status, setStatus] = useState('')
  const [serviceId, setServiceId] = useState('')
  const [dateFrom, setDateFrom] = useState('')
  const [dateTo, setDateTo] = useState('')
  const [sort, setSort] = useState('-created_at')
  const [page, setPage] = useState(1)

  const [services, setServices] = useState<Service[]>([])
  const [result, setResult] = useState<LaravelPaginated<PickupRequest> | null>(null)
  const [loading, setLoading] = useState(true)
  const [exporting, setExporting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    adminServicesApi
      .list({ page: 1 })
      .then((res) => setServices(res.data ?? []))
      .catch(() => {})
  }, [])

  const fetchRequests = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await adminPickupsApi.list({
        q: q.trim() || undefined,
        status: status || undefined,
        service_id: serviceId || undefined,
        date_from: dateFrom || undefined,
        date_to: dateTo || undefined,
        sort: sort || undefined,
        page,
      })
      setResult(res)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load pickup requests.')
    } finally {
      setLoading(false)
    }
  }, [q, status, serviceId, dateFrom, dateTo, sort, page])

  useEffect(() => {
    void fetchRequests()
  }, [fetchRequests])

  async function handleExport() {
    setExporting(true)
    try {
      await adminPickupsApi.exportCsv({
        q: q.trim() || undefined,
        status: status || undefined,
        service_id: serviceId || undefined,
        date_from: dateFrom || undefined,
        date_to: dateTo || undefined,
        sort: sort || undefined,
      })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Export failed.')
    } finally {
      setExporting(false)
    }
  }

  const items = result?.data ?? []

  return (
    <AdminLayout
      title="Pickup Requests"
      actions={
        <button
          type="button"
          onClick={handleExport}
          disabled={exporting}
          className="inline-flex items-center gap-1.5 bg-[#775a19] hover:bg-[#624913] text-white text-[12.5px] font-medium rounded-md px-3.5 py-2 transition-colors disabled:opacity-60 cursor-pointer"
        >
          {exporting ? <Loader2 size={14} className="animate-spin" /> : <Download size={14} />}
          Export CSV
        </button>
      }
    >
      <div className="space-y-5">
        {/* Filters */}
        <div className="bg-white border border-[#e8e4dc] rounded-[10px] p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-3">
          <div className="relative lg:col-span-2">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6e7480]" />
            <input
              type="search"
              value={q}
              onChange={(e) => {
                setQ(e.target.value)
                setPage(1)
              }}
              placeholder="Search reference, name, phone..."
              className="w-full bg-[#fbf9f5] border border-[#e8e4dc] focus:border-[#775a19] focus:outline-none rounded-md pl-8 pr-3 py-2 text-[13px]"
            />
          </div>

          <select
            value={status}
            onChange={(e) => {
              setStatus(e.target.value)
              setPage(1)
            }}
            className="bg-[#fbf9f5] border border-[#e8e4dc] focus:border-[#775a19] focus:outline-none rounded-md px-3 py-2 text-[13px]"
          >
            <option value="">All Statuses</option>
            {ALL_STATUSES.map((st) => (
              <option key={st} value={st}>
                {PICKUP_STATUS_META[st].label}
              </option>
            ))}
          </select>

          <select
            value={serviceId}
            onChange={(e) => {
              setServiceId(e.target.value)
              setPage(1)
            }}
            className="bg-[#fbf9f5] border border-[#e8e4dc] focus:border-[#775a19] focus:outline-none rounded-md px-3 py-2 text-[13px]"
          >
            <option value="">All Services</option>
            {services.map((svc) => (
              <option key={svc.id} value={svc.id}>
                {svc.name}
              </option>
            ))}
          </select>

          <input
            type="date"
            value={dateFrom}
            onChange={(e) => {
              setDateFrom(e.target.value)
              setPage(1)
            }}
            aria-label="Date from"
            className="bg-[#fbf9f5] border border-[#e8e4dc] focus:border-[#775a19] focus:outline-none rounded-md px-3 py-2 text-[13px]"
          />

          <input
            type="date"
            value={dateTo}
            onChange={(e) => {
              setDateTo(e.target.value)
              setPage(1)
            }}
            aria-label="Date to"
            className="bg-[#fbf9f5] border border-[#e8e4dc] focus:border-[#775a19] focus:outline-none rounded-md px-3 py-2 text-[13px]"
          />

          <select
            value={sort}
            onChange={(e) => {
              setSort(e.target.value)
              setPage(1)
            }}
            className="bg-[#fbf9f5] border border-[#e8e4dc] focus:border-[#775a19] focus:outline-none rounded-md px-3 py-2 text-[13px]"
          >
            <option value="-created_at">Newest First</option>
            <option value="created_at">Oldest First</option>
            <option value="pickup_date">Pickup Date (Asc)</option>
            <option value="-pickup_date">Pickup Date (Desc)</option>
          </select>
        </div>

        {error && (
          <div className="bg-rose-50 border border-rose-200 rounded-md px-4 py-3 text-[13px] text-rose-700">
            {error}
          </div>
        )}

        {/* Table */}
        <div className="bg-white border border-[#e8e4dc] rounded-[12px] overflow-hidden shadow-[0_2px_12px_rgba(27,35,51,0.03)]">
          {loading ? (
            <div className="p-10 text-center text-[13.5px] text-[#6e7480]">
              Loading pickup requests...
            </div>
          ) : items.length === 0 ? (
            <div className="p-12 text-center">
              <Package size={28} className="mx-auto text-[#775a19]/50 mb-2" />
              <div className="font-serif text-[18px] font-semibold text-[#1b2333]">
                No Pickup Requests Found
              </div>
              <p className="text-[13px] text-[#6e7480] mt-1">
                Try adjusting your search or filter criteria.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-[13.5px]">
                <thead>
                  <tr className="bg-[#fbf9f5] border-b border-[#e8e4dc] text-[11px] font-semibold uppercase tracking-[0.08em] text-[#6e7480]">
                    <th className="px-5 py-3">Reference</th>
                    <th className="px-5 py-3">Customer</th>
                    <th className="px-5 py-3">Service</th>
                    <th className="px-5 py-3">Pickup Window</th>
                    <th className="px-5 py-3">Status</th>
                    <th className="px-5 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#efece6]">
                  {items.map((req) => {
                    const meta = PICKUP_STATUS_META[req.status] ?? {
                      label: req.status,
                      badgeClass: 'bg-gray-50 text-gray-700 border-gray-200',
                    }
                    return (
                      <tr key={req.id} className="hover:bg-[#fbf9f5]/70">
                        <td className="px-5 py-3.5 font-mono text-[12.5px] font-semibold text-[#1b2333]">
                          <Link
                            to={`/admin/pickup-requests/${req.id}`}
                            className="hover:text-[#775a19]"
                          >
                            {req.reference}
                          </Link>
                        </td>
                        <td className="px-5 py-3.5">
                          <div className="font-medium text-[#1b2333]">{req.full_name}</div>
                          <div className="text-[12px] text-[#6e7480]">{req.phone}</div>
                        </td>
                        <td className="px-5 py-3.5 text-[#4e5460]">
                          {req.service?.name || (req.service_id ? `Service #${req.service_id}` : '—')}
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
                            View Details
                          </Link>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          )}

          {result && result.last_page > 1 && (
            <div className="px-5 py-3.5 border-t border-[#efece6] flex items-center justify-between text-[12.5px] text-[#4e5460]">
              <span>
                Showing {result.from ?? 0}–{result.to ?? 0} of {result.total}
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
      </div>
    </AdminLayout>
  )
}

