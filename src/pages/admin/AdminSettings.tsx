import { useEffect, useState } from 'react'
import { Loader2 } from 'lucide-react'
import { AdminLayout } from '../../components/admin/AdminLayout'
import { adminSettingsApi } from '../../lib/endpoints'

const DEFAULT_GROUPS: Record<string, Record<string, unknown>> = {
  general: {
    site_name: 'CHEE',
    tagline: 'Garment Care & Hospitality',
  },
  contact: {
    phone: '+234 706 202 57107',
    whatsapp: '23470620257107',
    email: 'concierge@cheecare.com',
    hours_weekday: 'Mon – Sat: 8:00 AM – 8:00 PM',
    hours_weekend: 'Sunday: 10:00 AM – 4:00 PM',
    service_area: 'Doorstep Pickup & Delivery Across Metro Neighborhoods',
  },
}

function formatLabel(key: string) {
  return key
    .replace(/_/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase())
}

export function AdminSettings() {
  const [groups, setGroups] = useState<Record<string, Record<string, unknown>>>(DEFAULT_GROUPS)
  const [activeGroup, setActiveGroup] = useState<string>('general')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [savedMsg, setSavedMsg] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    adminSettingsApi
      .getAll()
      .then((res) => {
        if (res?.data && !Array.isArray(res.data) && typeof res.data === 'object') {
          const keys = Object.keys(res.data)
          if (keys.length > 0) {
            setGroups(res.data)
            setActiveGroup(keys[0])
          }
        }
      })
      .catch((err) => setError(err instanceof Error ? err.message : 'Unable to load settings.'))
      .finally(() => setLoading(false))
  }, [])

  const groupKeys = Object.keys(groups)
  const currentFields = groups[activeGroup] ?? {}

  function handleFieldChange(key: string, value: unknown) {
    setSavedMsg(null)
    setGroups((prev) => ({
      ...prev,
      [activeGroup]: {
        ...(prev[activeGroup] ?? {}),
        [key]: value,
      },
    }))
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    setError(null)
    setSavedMsg(null)
    try {
      const res = await adminSettingsApi.updateGroup(activeGroup, {
        group: activeGroup,
        ...currentFields,
      })
      if (res?.data && typeof res.data === 'object') {
        setGroups((prev) => ({ ...prev, [activeGroup]: res.data }))
      }
      setSavedMsg('Settings saved.')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to save settings.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <AdminLayout title="Settings">
      {error && (
        <div className="mb-5 rounded-md border border-rose-200 bg-rose-50 px-4 py-3 text-[13px] text-rose-700">
          {error}
        </div>
      )}

      {loading ? (
        <div className="bg-white border border-[#e8e4dc] rounded-[12px] p-10 text-center text-[13.5px] text-[#6e7480]">
          Loading settings...
        </div>
      ) : (
        <div className="bg-white border border-[#e8e4dc] rounded-[12px] overflow-hidden shadow-[0_2px_12px_rgba(27,35,51,0.03)]">
          {/* Group Tabs */}
          <div className="px-6 pt-4 border-b border-[#efece6] flex flex-wrap gap-2">
            {groupKeys.map((grp) => (
              <button
                key={grp}
                type="button"
                onClick={() => {
                  setActiveGroup(grp)
                  setSavedMsg(null)
                }}
                className={`px-4 py-2 text-[13px] font-medium border-b-2 transition-colors cursor-pointer ${
                  activeGroup === grp
                    ? 'border-[#775a19] text-[#1b2333]'
                    : 'border-transparent text-[#6e7480] hover:text-[#1b2333]'
                }`}
              >
                {formatLabel(grp)}
              </button>
            ))}
          </div>

          <form onSubmit={handleSave} className="p-6 space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {Object.entries(currentFields).map(([key, val]) => {
                const isBool = typeof val === 'boolean'
                return (
                  <div key={key}>
                    <label className="block text-[12.5px] font-medium text-[#1b2333] mb-1.5">
                      {formatLabel(key)}
                    </label>
                    {isBool ? (
                      <label className="inline-flex items-center gap-2 text-[13.5px] text-[#4e5460] cursor-pointer">
                        <input
                          type="checkbox"
                          checked={Boolean(val)}
                          onChange={(e) => handleFieldChange(key, e.target.checked)}
                          className="accent-[#775a19]"
                        />
                        Enabled
                      </label>
                    ) : (
                      <input
                        type="text"
                        value={val == null ? '' : String(val)}
                        onChange={(e) => handleFieldChange(key, e.target.value)}
                        className="w-full bg-[#fbf9f5] border border-[#e8e4dc] focus:border-[#775a19] focus:outline-none rounded-md px-3.5 py-2 text-[13.5px]"
                      />
                    )}
                  </div>
                )
              })}
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-2 bg-[#775a19] hover:bg-[#624913] text-white text-[13.5px] font-medium rounded-md px-5 py-2.5 cursor-pointer disabled:opacity-60"
              >
                {saving && <Loader2 size={15} className="animate-spin" />}
                Save Settings
              </button>
              {savedMsg && <span className="text-[13px] text-emerald-700">{savedMsg}</span>}
            </div>
          </form>
        </div>
      )}
    </AdminLayout>
  )
}

