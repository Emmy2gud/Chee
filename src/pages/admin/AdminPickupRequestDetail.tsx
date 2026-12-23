import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, Loader2, Trash2 } from 'lucide-react'
import { AdminLayout } from '../../components/admin/AdminLayout'
import { ErrorAlert } from '../../components/ui/FormControls'
import { PickupStatusBadge } from '../../components/ui/StatusBadge'
import { PICKUP_STATUSES, PICKUP_STATUS_META } from '../../constants/statuses'
import { adminPickupsApi } from '../../lib/endpoints'
import { formatDateTime } from '../../utils/format'
import type { PickupRequest, PickupStatus } from '../../types/api'

export function AdminPickupRequestDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()

  const [request, setRequest] = useState<PickupRequest | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const [nextStatus, setNextStatus] = useState<PickupStatus>('new')
  const [statusNote, setStatusNote] = useState('')
  const [forceTransition, setForceTransition] = useState(false)
  const [savingStatus, setSavingStatus] = useState(false)

  const [adminNotes, setAdminNotes] = useState('')
  const [savingNotes, setSavingNotes] = useState(false)
  const [notesSaved, setNotesSaved] = useState(false)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    if (!id) return
    let active = true
    adminPickupsApi
      .get(id)
      .then((res) => {
        if (!active) return
        setRequest(res.data)
        setNextStatus(res.data.status)
        setAdminNotes(res.data.admin_notes ?? '')
        setError(null)
      })
      .catch((err) => {
        if (active) setError(err instanceof Error ? err.message : 'Unable to load pickup request.')
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [id])

  async function handleStatusSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!id) return
    setSavingStatus(true)
    setError(null)
    try {
      await adminPickupsApi.updateStatus(id, {
        status: nextStatus,
        note: statusNote.trim() || null,
        force: forceTransition,
      })
      const refreshed = await adminPickupsApi.get(id)
      setRequest(refreshed.data)
      setNextStatus(refreshed.data.status)
      setStatusNote('')
      setForceTransition(false)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to update status.')
    } finally {
      setSavingStatus(false)
    }
  }

  async function handleNotesSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!id) return
    setSavingNotes(true)
    setNotesSaved(false)
    setError(null)
    try {
      const res = await adminPickupsApi.updateNotes(id, adminNotes.trim() || null)
      setRequest(res.data)
      setNotesSaved(true)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to save internal notes.')
    } finally {
      setSavingNotes(false)
    }
  }

  async function handleDelete() {
    if (!id || !window.confirm('Delete this pickup request and its status history?')) return
    setDeleting(true)
    try {
      await adminPickupsApi.delete(id)
      navigate('/admin/pickup-requests', { replace: true })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to delete request.')
      setDeleting(false)
    }
  }

  const history = request?.status_histories ?? request?.histories ?? []

  return (
    <AdminLayout
      title={request ? `Request ${request.reference}` : 'Pickup Request Detail'}
      actions={
        request && (
          <button
            type="button"
            onClick={handleDelete}
            disabled={deleting}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-rose-600 hover:bg-rose-700 text-white text-[12.5px] font-medium cursor-pointer disabled:opacity-60"
          >
            <Trash2 size={14} />
            Delete
          </button>
        )
      }
    >
      <div className="mb-5">
        <Link
          to="/admin/pickup-requests"
          className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#4e5460] hover:text-[#775a19]"
        >
          <ArrowLeft size={14} />
          Back to Pickup Requests
        </Link>
      </div>

      <ErrorAlert message={error} className="mb-5" />

      {loading ? (
        <div className="bg-white border border-[#e8e4dc] rounded-[12px] p-10 text-center text-[13.5px] text-[#6e7480]">
          Loading request details...
        </div>
      ) : !request ? (
        <div className="bg-white border border-[#e8e4dc] rounded-[12px] p-10 text-center text-[13.5px] text-[#6e7480]">
          Pickup request not found.
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-[1.45fr_1fr] gap-6 items-start">
          <div className="space-y-6">
            <div className="bg-white border border-[#e8e4dc] rounded-[12px] p-6 shadow-[0_2px_12px_rgba(27,35,51,0.03)]">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#efece6] mb-5">
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#775a19]">
                    Reference
                  </div>
                  <div className="font-mono text-[18px] font-bold text-[#1b2333]">
                    {request.reference}
                  </div>
                </div>
                <PickupStatusBadge status={request.status} size="md" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-[13.5px]">
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#6e7480]">
                    Customer Name
                  </div>
                  <div className="font-medium text-[#1b2333] mt-0.5">{request.full_name}</div>
                </div>
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#6e7480]">
                    Phone / WhatsApp
                  </div>
                  <div className="font-medium text-[#1b2333] mt-0.5">{request.phone}</div>
                </div>
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#6e7480]">
                    Email
                  </div>
                  <div className="font-medium text-[#1b2333] mt-0.5">{request.email || '—'}</div>
                </div>
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#6e7480]">
                    Service
                  </div>
                  <div className="font-medium text-[#1b2333] mt-0.5">
                    {request.service?.name ||
                      (request.service_id ? `Service #${request.service_id}` : '—')}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#6e7480]">
                    Preferred Pickup Date
                  </div>
                  <div className="font-medium text-[#1b2333] mt-0.5">
                    {formatDateTime(request.pickup_date)}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#6e7480]">
                    Time Slot
                  </div>
                  <div className="font-medium text-[#1b2333] mt-0.5">{request.time_slot}</div>
                </div>
                <div className="sm:col-span-2">
                  <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#6e7480]">
                    Pickup Address
                  </div>
                  <div className="font-medium text-[#1b2333] mt-0.5">{request.address}</div>
                </div>
                {request.notes && (
                  <div className="sm:col-span-2 bg-[#fbf9f5] border border-[#efece6] rounded-md p-3.5">
                    <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#6e7480] mb-1">
                      Customer Instructions
                    </div>
                    <p className="text-[13.5px] text-[#4e5460]">{request.notes}</p>
                  </div>
                )}
              </div>
            </div>

            <form
              onSubmit={handleNotesSubmit}
              className="bg-white border border-[#e8e4dc] rounded-[12px] p-6 shadow-[0_2px_12px_rgba(27,35,51,0.03)] space-y-3"
            >
              <div className="flex items-center justify-between">
                <h2 className="font-serif text-[17px] font-semibold text-[#1b2333]">
                  Internal Admin Notes
                </h2>
                {notesSaved && <span className="text-[12px] font-medium text-emerald-700">Saved</span>}
              </div>
              <p className="text-[12.5px] text-[#6e7480]">
                Private staff notes (kept separate from customer-visible status history).
              </p>
              <textarea
                rows={4}
                value={adminNotes}
                onChange={(e) => setAdminNotes(e.target.value)}
                placeholder="Add driver instructions, garment count, or internal follow-up notes..."
                className="w-full bg-[#fbf9f5] border border-[#e8e4dc] focus:border-[#775a19] focus:outline-none rounded-md p-3 text-[13.5px]"
              />
              <button
                type="submit"
                disabled={savingNotes}
                className="inline-flex items-center gap-2 bg-[#1b2333] hover:bg-[#232d40] text-white text-[13px] font-medium rounded-md px-4 py-2 cursor-pointer disabled:opacity-60"
              >
                {savingNotes && <Loader2 size={14} className="animate-spin" />}
                Save Notes
              </button>
            </form>
          </div>

          <div className="space-y-6">
            <form
              onSubmit={handleStatusSubmit}
              className="bg-white border border-[#e8e4dc] rounded-[12px] p-6 shadow-[0_2px_12px_rgba(27,35,51,0.03)] space-y-4"
            >
              <h2 className="font-serif text-[17px] font-semibold text-[#1b2333]">Update Status</h2>
              <div>
                <label className="block text-[12px] font-medium text-[#4e5460] mb-1">
                  New Status
                </label>
                <select
                  value={nextStatus}
                  onChange={(e) => setNextStatus(e.target.value as PickupStatus)}
                  className="w-full bg-[#fbf9f5] border border-[#e8e4dc] focus:border-[#775a19] focus:outline-none rounded-md px-3 py-2 text-[13.5px]"
                >
                  {PICKUP_STATUSES.map((st) => (
                    <option key={st} value={st}>
                      {PICKUP_STATUS_META[st].label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[12px] font-medium text-[#4e5460] mb-1">
                  Status Note (optional)
                </label>
                <textarea
                  rows={2}
                  value={statusNote}
                  onChange={(e) => setStatusNote(e.target.value)}
                  placeholder="Note for status history..."
                  className="w-full bg-[#fbf9f5] border border-[#e8e4dc] focus:border-[#775a19] focus:outline-none rounded-md p-2.5 text-[13px]"
                />
              </div>
              <label className="flex items-center gap-2 text-[12.5px] text-[#4e5460] cursor-pointer">
                <input
                  type="checkbox"
                  checked={forceTransition}
                  onChange={(e) => setForceTransition(e.target.checked)}
                  className="accent-[#775a19]"
                />
                Force status transition
              </label>
              <button
                type="submit"
                disabled={savingStatus}
                className="w-full inline-flex items-center justify-center gap-2 bg-[#775a19] hover:bg-[#624913] text-white text-[13.5px] font-medium rounded-md py-2.5 cursor-pointer disabled:opacity-60"
              >
                {savingStatus && <Loader2 size={14} className="animate-spin" />}
                Update Status
              </button>
            </form>

            <div className="bg-white border border-[#e8e4dc] rounded-[12px] p-6 shadow-[0_2px_12px_rgba(27,35,51,0.03)]">
              <h2 className="font-serif text-[17px] font-semibold text-[#1b2333] mb-4">
                Status History
              </h2>
              {history.length === 0 ? (
                <p className="text-[13px] text-[#6e7480]">No status transitions recorded yet.</p>
              ) : (
                <ol className="space-y-4 border-l-2 border-[#e8e4dc] pl-4">
                  {history.map((item, idx) => (
                    <li key={item.id ?? idx} className="relative">
                      <span className="absolute -left-[21px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#775a19]" />
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[13px] font-semibold text-[#1b2333]">
                          {PICKUP_STATUS_META[item.status]?.label ?? item.status}
                        </span>
                        <span className="text-[11px] text-[#6e7480]">
                          {formatDateTime(item.created_at)}
                        </span>
                      </div>
                      {item.note && (
                        <p className="text-[12.5px] text-[#4e5460] mt-1">{item.note}</p>
                      )}
                      {(item.admin?.name || item.changed_by) && (
                        <div className="text-[11px] text-[#6e7480] mt-0.5">
                          By {item.admin?.name ?? item.changed_by}
                        </div>
                      )}
                    </li>
                  ))}
                </ol>
              )}
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  )
}
