import { useEffect, useState } from 'react'
import { Loader2 } from 'lucide-react'
import { AdminLayout } from '../../components/admin/AdminLayout'
import { useAuth } from '../../context/AuthContext'
import { adminAuthApi } from '../../lib/endpoints'

export function AdminAccount() {
  const { admin, refreshMe } = useAuth()
  const [name, setName] = useState(admin?.name ?? '')
  const [email, setEmail] = useState(admin?.email ?? '')
  const [currentPassword, setCurrentPassword] = useState('')
  const [password, setPassword] = useState('')
  const [passwordConfirmation, setPasswordConfirmation] = useState('')

  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [savedMsg, setSavedMsg] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    adminAuthApi
      .getAccount()
      .then((res) => {
        if (res?.data) {
          setName(res.data.name)
          setEmail(res.data.email)
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    setError(null)
    setSavedMsg(null)

    if (password && password !== passwordConfirmation) {
      setError('New passwords do not match.')
      setSaving(false)
      return
    }

    try {
      const payload: {
        name?: string
        email?: string
        current_password?: string
        password?: string
        password_confirmation?: string
      } = {
        name: name.trim(),
        email: email.trim(),
      }
      if (password) {
        payload.current_password = currentPassword
        payload.password = password
        payload.password_confirmation = passwordConfirmation
      }
      await adminAuthApi.updateAccount(payload)
      await refreshMe()
      setCurrentPassword('')
      setPassword('')
      setPasswordConfirmation('')
      setSavedMsg('Account updated.')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to update account.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <AdminLayout title="My Account">
      <div className="max-w-[600px]">
        {error && (
          <div className="mb-5 rounded-md border border-rose-200 bg-rose-50 px-4 py-3 text-[13px] text-rose-700">
            {error}
          </div>
        )}

        {loading ? (
          <div className="bg-white border border-[#e8e4dc] rounded-[12px] p-10 text-center text-[13.5px] text-[#6e7480]">
            Loading account...
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="bg-white border border-[#e8e4dc] rounded-[12px] p-6 space-y-5 shadow-[0_2px_12px_rgba(27,35,51,0.03)]"
          >
            <div>
              <h2 className="font-serif text-[18px] font-semibold text-[#1b2333]">
                Profile Details
              </h2>
              <p className="text-[12.5px] text-[#6e7480]">
                Update your name, email, or password.
              </p>
            </div>

            <div>
              <label className="block text-[12.5px] font-medium text-[#1b2333] mb-1">
                Full Name
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-[#fbf9f5] border border-[#e8e4dc] focus:border-[#775a19] focus:outline-none rounded-md px-3.5 py-2 text-[14px]"
              />
            </div>

            <div>
              <label className="block text-[12.5px] font-medium text-[#1b2333] mb-1">
                Email Address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-[#fbf9f5] border border-[#e8e4dc] focus:border-[#775a19] focus:outline-none rounded-md px-3.5 py-2 text-[14px]"
              />
            </div>

            <div className="pt-3 border-t border-[#efece6] space-y-4">
              <div className="text-[13px] font-semibold text-[#1b2333]">
                Change Password (optional)
              </div>
              <div>
                <label className="block text-[12px] font-medium text-[#4e5460] mb-1">
                  Current Password
                </label>
                <input
                  type="password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  className="w-full bg-[#fbf9f5] border border-[#e8e4dc] focus:border-[#775a19] focus:outline-none rounded-md px-3.5 py-2 text-[14px]"
                />
              </div>
              <div>
                <label className="block text-[12px] font-medium text-[#4e5460] mb-1">
                  New Password
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-[#fbf9f5] border border-[#e8e4dc] focus:border-[#775a19] focus:outline-none rounded-md px-3.5 py-2 text-[14px]"
                />
              </div>
              <div>
                <label className="block text-[12px] font-medium text-[#4e5460] mb-1">
                  Confirm New Password
                </label>
                <input
                  type="password"
                  value={passwordConfirmation}
                  onChange={(e) => setPasswordConfirmation(e.target.value)}
                  className="w-full bg-[#fbf9f5] border border-[#e8e4dc] focus:border-[#775a19] focus:outline-none rounded-md px-3.5 py-2 text-[14px]"
                />
              </div>
            </div>

            <div className="flex items-center gap-3 pt-1">
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-2 bg-[#775a19] hover:bg-[#624913] text-white text-[13.5px] font-medium rounded-md px-5 py-2.5 cursor-pointer disabled:opacity-60"
              >
                {saving && <Loader2 size={15} className="animate-spin" />}
                Save Changes
              </button>
              {savedMsg && <span className="text-[13px] text-emerald-700">{savedMsg}</span>}
            </div>
          </form>
        )}
      </div>
    </AdminLayout>
  )
}

