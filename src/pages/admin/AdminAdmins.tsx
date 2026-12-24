import { useEffect, useState } from 'react'
import { Loader2, Trash2, UserPlus } from 'lucide-react'
import { AdminLayout } from '../../components/admin/AdminLayout'
import { ErrorAlert, SearchInput } from '../../components/ui/FormControls'
import { useAuth } from '../../context/authStore'
import { adminUsersApi } from '../../lib/endpoints'
import type { Admin } from '../../types/api'

export function AdminAdmins() {
  const { admin: currentAdmin } = useAuth()
  const [q, setQ] = useState('')
  const [activeFilter, setActiveFilter] = useState('')
  const [reloadTick, setReloadTick] = useState(0)
  const [admins, setAdmins] = useState<Admin[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const [editingId, setEditingId] = useState<number | null>(null)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    let active = true
    adminUsersApi
      .list({
        q: q.trim() || undefined,
        active: activeFilter || undefined,
      })
      .then((res) => {
        if (!active) return
        setAdmins(res.data ?? [])
        setError(null)
      })
      .catch((err) => {
        if (active) setError(err instanceof Error ? err.message : 'Unable to load admins.')
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [q, activeFilter, reloadTick])

  function resetForm() {
    setEditingId(null)
    setName('')
    setEmail('')
    setPassword('')
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    setError(null)
    try {
      if (editingId) {
        await adminUsersApi.update(editingId, { name: name.trim(), email: email.trim(), password: password.trim() })
      } else {
        await adminUsersApi.create({ name: name.trim(), email: email.trim(), password: password.trim() })
      }
      resetForm()
      setReloadTick((t) => t + 1)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to save admin.')
    } finally {
      setSaving(false)
    }
  }

  async function handleToggleActive(item: Admin) {
    setError(null)
    try {
      await adminUsersApi.toggleActive(item.id)
      setReloadTick((t) => t + 1)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to update admin status.')
    }
  }

  async function handleDelete(item: Admin) {
    if (!window.confirm(`Remove administrator "${item.name}"?`)) return
    setError(null)
    try {
      await adminUsersApi.delete(item.id)
      setReloadTick((t) => t + 1)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to delete admin.')
    }
  }

  return (
    <AdminLayout title="Administrators">
      <ErrorAlert message={error} className="mb-5" />

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.6fr] gap-6 items-start">
        <form
          onSubmit={handleSubmit}
          className="bg-white border border-[#e8e4dc] rounded-[12px] p-6 space-y-4 shadow-[0_2px_12px_rgba(27,35,51,0.03)]"
        >
          <div className="flex items-center gap-2">
            <UserPlus size={18} className="text-[#775a19]" />
            <h2 className="font-serif text-[18px] font-semibold text-[#1b2333]">
              {editingId ? 'Edit Admin' : 'Invite New Admin'}
            </h2>
          </div>
          <p className="text-[12.5px] text-[#6e7480]">
            {editingId
              ? 'Update administrator name and email.'
              : 'Creates an admin account and queues password setup instructions.'}
          </p>
          <div>
            <label className="block text-[12.5px] font-medium text-[#1b2333] mb-1">
              Full Name *
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-[#fbf9f5] border border-[#e8e4dc] focus:border-[#775a19] focus:outline-none rounded-md px-3.5 py-2 text-[13.5px]"
            />
          </div>
          <div>
            <label className="block text-[12.5px] font-medium text-[#1b2333] mb-1">
              Email Address *
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-[#fbf9f5] border border-[#e8e4dc] focus:border-[#775a19] focus:outline-none rounded-md px-3.5 py-2 text-[13.5px]"
            />
          </div>
          <div>
            <label className="block text-[12.5px] font-medium text-[#1b2333] mb-1">
              Password {editingId ? '(optional)' : '*'}
            </label>
            <input
              type="password"
              required={!editingId}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-[#fbf9f5] border border-[#e8e4dc] focus:border-[#775a19] focus:outline-none rounded-md px-3.5 py-2 text-[13.5px]"
            />
          </div>
          <div className="flex items-center gap-2">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 bg-[#775a19] hover:bg-[#624913] text-white text-[13px] font-medium rounded-md px-4 py-2 cursor-pointer disabled:opacity-60"
            >
              {saving && <Loader2 size={14} className="animate-spin" />}
              {editingId ? 'Save Changes' : 'Create Admin'}
            </button>
            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="px-3.5 py-2 rounded-md border border-[#e8e4dc] text-[13px] text-[#4e5460] cursor-pointer"
              >
                Cancel
              </button>
            )}
          </div>
        </form>

        <div className="bg-white border border-[#e8e4dc] rounded-[12px] overflow-hidden shadow-[0_2px_12px_rgba(27,35,51,0.03)]">
          <div className="p-4 border-b border-[#efece6] flex flex-col sm:flex-row gap-3">
            <SearchInput value={q} onChange={setQ} placeholder="Search admins..." className="flex-1" />
            <select
              value={activeFilter}
              onChange={(e) => setActiveFilter(e.target.value)}
              className="bg-[#fbf9f5] border border-[#e8e4dc] rounded-md px-3 py-2 text-[13px]"
            >
              <option value="">All</option>
              <option value="1">Active</option>
              <option value="0">Inactive</option>
            </select>
          </div>

          {loading ? (
            <div className="p-8 text-center text-[13.5px] text-[#6e7480]">Loading admins...</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-[13.5px]">
                <thead>
                  <tr className="bg-[#fbf9f5] border-b border-[#e8e4dc] text-[11px] font-semibold uppercase tracking-[0.08em] text-[#6e7480]">
                    <th className="px-5 py-3">Administrator</th>
                    <th className="px-5 py-3">Status</th>
                    <th className="px-5 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#efece6]">
                  {admins.map((item) => {
                    const isSelf = currentAdmin?.id === item.id
                    return (
                      <tr key={item.id} className="hover:bg-[#fbf9f5]/70">
                        <td className="px-5 py-3.5">
                          <div className="font-semibold text-[#1b2333]">
                            {item.name}{' '}
                            {isSelf && (
                              <span className="text-[11px] font-normal text-[#775a19]">(You)</span>
                            )}
                          </div>
                          <div className="text-[12px] text-[#6e7480]">{item.email}</div>
                        </td>
                        <td className="px-5 py-3.5">
                          <button
                            type="button"
                            onClick={() => handleToggleActive(item)}
                            className={`px-2.5 py-0.5 rounded-full text-[11.5px] font-medium border cursor-pointer ${
                              item.is_active
                                ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                : 'bg-gray-50 text-gray-600 border-gray-200'
                            }`}
                          >
                            {item.is_active ? 'Active' : 'Inactive'}
                          </button>
                        </td>
                        <td className="px-5 py-3.5 text-right">
                          <div className="inline-flex items-center gap-3">
                            <button
                              type="button"
                              onClick={() => {
                                setEditingId(item.id)
                                setName(item.name)
                                setEmail(item.email)
                              }}
                              className="text-[12.5px] font-semibold text-[#775a19] hover:underline cursor-pointer"
                            >
                              Edit
                            </button>
                            {!isSelf && (
                              <button
                                type="button"
                                onClick={() => handleDelete(item)}
                                className="text-[#6e7480] hover:text-rose-600 cursor-pointer"
                                aria-label="Delete admin"
                              >
                                <Trash2 size={14} />
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  )
}
