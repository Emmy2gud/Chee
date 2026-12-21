import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowDown, ArrowUp, Briefcase, Plus, Search, Trash2 } from 'lucide-react'
import { AdminLayout } from '../../components/admin/AdminLayout'
import { resolveMediaUrl } from '../../lib/api'
import { adminServicesApi } from '../../lib/endpoints'
import type { Service } from '../../types/api'

export function AdminServices() {
  const [q, setQ] = useState('')
  const [activeFilter, setActiveFilter] = useState('')
  const [services, setServices] = useState<Service[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [orderDirty, setOrderDirty] = useState(false)
  const [savingOrder, setSavingOrder] = useState(false)

  const loadServices = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await adminServicesApi.list({
        q: q.trim() || undefined,
        active: activeFilter || undefined,
      })
      setServices(res.data ?? [])
      setOrderDirty(false)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load services.')
    } finally {
      setLoading(false)
    }
  }, [q, activeFilter])

  useEffect(() => {
    void loadServices()
  }, [loadServices])

  async function handleToggle(svc: Service) {
    try {
      const res = await adminServicesApi.toggle(svc.id)
      setServices((prev) => prev.map((item) => (item.id === svc.id ? res.data : item)))
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to toggle service.')
    }
  }

  async function handleDelete(svc: Service) {
    if (!window.confirm(`Delete service "${svc.name}"?`)) return
    try {
      await adminServicesApi.delete(svc.id)
      setServices((prev) => prev.filter((item) => item.id !== svc.id))
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to delete service.')
    }
  }

  function moveItem(index: number, direction: -1 | 1) {
    const nextIndex = index + direction
    if (nextIndex < 0 || nextIndex >= services.length) return
    const copy = [...services]
    const [moved] = copy.splice(index, 1)
    copy.splice(nextIndex, 0, moved)
    setServices(copy)
    setOrderDirty(true)
  }

  async function handleSaveOrder() {
    setSavingOrder(true)
    setError(null)
    try {
      await adminServicesApi.reorder(services.map((s) => s.id))
      setOrderDirty(false)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to save service order.')
    } finally {
      setSavingOrder(false)
    }
  }

  return (
    <AdminLayout
      title="Services"
      actions={
        <div className="flex items-center gap-2">
          {orderDirty && (
            <button
              type="button"
              onClick={handleSaveOrder}
              disabled={savingOrder}
              className="px-3.5 py-2 rounded-md bg-[#1b2333] text-white text-[12.5px] font-medium cursor-pointer"
            >
              {savingOrder ? 'Saving...' : 'Save Order'}
            </button>
          )}
          <Link
            to="/admin/services/new"
            className="inline-flex items-center gap-1.5 bg-[#775a19] hover:bg-[#624913] text-white text-[12.5px] font-medium rounded-md px-3.5 py-2 transition-colors"
          >
            <Plus size={14} />
            New Service
          </Link>
        </div>
      }
    >
      <div className="space-y-5">
        <div className="bg-white border border-[#e8e4dc] rounded-[10px] p-4 flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6e7480]" />
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search services..."
              className="w-full bg-[#fbf9f5] border border-[#e8e4dc] focus:border-[#775a19] focus:outline-none rounded-md pl-8 pr-3 py-2 text-[13px]"
            />
          </div>
          <select
            value={activeFilter}
            onChange={(e) => setActiveFilter(e.target.value)}
            className="bg-[#fbf9f5] border border-[#e8e4dc] focus:border-[#775a19] focus:outline-none rounded-md px-3 py-2 text-[13px]"
          >
            <option value="">All Statuses</option>
            <option value="1">Active Only</option>
            <option value="0">Inactive Only</option>
          </select>
        </div>

        {error && (
          <div className="bg-rose-50 border border-rose-200 rounded-md px-4 py-3 text-[13px] text-rose-700">
            {error}
          </div>
        )}

        <div className="bg-white border border-[#e8e4dc] rounded-[12px] overflow-hidden shadow-[0_2px_12px_rgba(27,35,51,0.03)]">
          {loading ? (
            <div className="p-10 text-center text-[13.5px] text-[#6e7480]">Loading services...</div>
          ) : services.length === 0 ? (
            <div className="p-12 text-center">
              <Briefcase size={28} className="mx-auto text-[#775a19]/50 mb-2" />
              <div className="font-serif text-[18px] font-semibold text-[#1b2333]">
                No Services Found
              </div>
              <Link
                to="/admin/services/new"
                className="mt-4 inline-flex items-center gap-1.5 bg-[#775a19] text-white text-[13px] font-medium rounded-md px-4 py-2"
              >
                <Plus size={14} />
                Create First Service
              </Link>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-[13.5px]">
                <thead>
                  <tr className="bg-[#fbf9f5] border-b border-[#e8e4dc] text-[11px] font-semibold uppercase tracking-[0.08em] text-[#6e7480]">
                    <th className="px-4 py-3">Order</th>
                    <th className="px-5 py-3">Service</th>
                    <th className="px-5 py-3">Slug</th>
                    <th className="px-5 py-3">Active</th>
                    <th className="px-5 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#efece6]">
                  {services.map((svc, idx) => (
                    <tr key={svc.id} className="hover:bg-[#fbf9f5]/70">
                      <td className="px-4 py-3.5">
                        <div className="inline-flex items-center gap-1">
                          <button
                            type="button"
                            disabled={idx === 0}
                            onClick={() => moveItem(idx, -1)}
                            className="p-1 rounded border border-[#e8e4dc] disabled:opacity-30 cursor-pointer"
                            aria-label="Move up"
                          >
                            <ArrowUp size={12} />
                          </button>
                          <button
                            type="button"
                            disabled={idx === services.length - 1}
                            onClick={() => moveItem(idx, 1)}
                            className="p-1 rounded border border-[#e8e4dc] disabled:opacity-30 cursor-pointer"
                            aria-label="Move down"
                          >
                            <ArrowDown size={12} />
                          </button>
                        </div>
                      </td>
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-3">
                          {svc.image && (
                            <img
                              src={resolveMediaUrl(svc.image) ?? ''}
                              alt={svc.name}
                              className="w-10 h-10 rounded object-cover border border-[#e8e4dc]"
                            />
                          )}
                          <div>
                            <div className="font-semibold text-[#1b2333]">{svc.name}</div>
                            {svc.short_description && (
                              <div className="text-[12px] text-[#6e7480] line-clamp-1 max-w-md">
                                {svc.short_description}
                              </div>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-3.5 font-mono text-[12px] text-[#4e5460]">
                        {svc.slug}
                      </td>
                      <td className="px-5 py-3.5">
                        <button
                          type="button"
                          onClick={() => handleToggle(svc)}
                          className={`px-2.5 py-1 rounded-full text-[11.5px] font-medium border cursor-pointer ${
                            svc.is_active
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                              : 'bg-gray-50 text-gray-600 border-gray-200'
                          }`}
                        >
                          {svc.is_active ? 'Active' : 'Hidden'}
                        </button>
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <div className="inline-flex items-center gap-3">
                          <Link
                            to={`/admin/services/${svc.id}`}
                            className="text-[12.5px] font-semibold text-[#775a19] hover:underline"
                          >
                            Edit
                          </Link>
                          <button
                            type="button"
                            onClick={() => handleDelete(svc)}
                            className="text-[#6e7480] hover:text-rose-600 cursor-pointer"
                            aria-label="Delete service"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  )
}

