import { useEffect, useState } from 'react'
import { Loader2 } from 'lucide-react'
import { AdminLayout } from '../../components/admin/AdminLayout'
import { ErrorAlert } from '../../components/ui/FormControls'
import { adminSettingsApi } from '../../lib/endpoints'
import { formatFieldLabel } from '../../utils/format'

export function AdminSettings() {
  const [fields, setFields] = useState<Record<string, unknown>>({})
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [savedMsg, setSavedMsg] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    adminSettingsApi
      .get()
      .then((res) => setFields(res.data))
      .catch((err) => setError(err instanceof Error ? err.message : 'Unable to load settings.'))
      .finally(() => setLoading(false))
  }, [])

  function handleFieldChange(key: string, value: unknown) {
    setSavedMsg(null)
    setFields((prev) => ({ ...prev, [key]: value }))
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    setError(null)
    setSavedMsg(null)
    try {
      const res = await adminSettingsApi.update(fields)
      setFields(res.data)
      setSavedMsg('Settings saved.')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to save settings.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <AdminLayout title="Settings">
      <ErrorAlert message={error} className="mb-5" />

      {loading ? (
        <div className="bg-white border border-[#e8e4dc] rounded-[12px] p-10 text-center text-[13.5px] text-[#6e7480]">
          Loading settings...
        </div>
      ) : (
        <div className="bg-white border border-[#e8e4dc] rounded-[12px] overflow-hidden shadow-[0_2px_12px_rgba(27,35,51,0.03)]">
          <form onSubmit={handleSave} className="p-6 space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {Object.entries(fields).map(([key, val]) => (
                <div key={key}>
                  <label className="block text-[12.5px] font-medium text-[#1b2333] mb-1.5">
                    {formatFieldLabel(key)}
                  </label>
                  {typeof val === 'boolean' ? (
                    <label className="inline-flex items-center gap-2 text-[13.5px] text-[#4e5460] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={val}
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
              ))}
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                type="submit"
                disabled={saving || Object.keys(fields).length === 0}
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