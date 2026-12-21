import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { Loader2 } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'

export function AdminLogin() {
  const { isAuthenticated, login } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  if (isAuthenticated) {
    return <Navigate to="/admin/dashboard" replace />
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    setSubmitting(true)
    try {
      await login(email.trim(), password, remember)
      navigate('/admin/dashboard', { replace: true })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Invalid email or password.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#fbf9f5] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-[420px] bg-white border border-[#e8e4dc] rounded-[14px] p-8 shadow-[0_12px_36px_rgba(27,35,51,0.06)]">
        <div className="text-center mb-7">
          <div className="w-11 h-11 rounded-[8px] bg-[#1b2333] text-[#b59449] inline-flex items-center justify-center font-serif text-[20px] font-bold mb-3">
            C
          </div>
          <h1 className="font-serif text-[24px] font-semibold text-[#1b2333]">Admin Sign In</h1>
          <p className="text-[13px] text-[#6e7480] mt-1">
            Chee Garment Care &amp; Hospitality
          </p>
        </div>

        {error && (
          <div className="mb-4 rounded-md border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-[13px] text-rose-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="email" className="block text-[12.5px] font-medium text-[#1b2333] mb-1.5">
              Email Address
            </label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@cheecare.com"
              className="w-full bg-white border border-[#e8e4dc] focus:border-[#775a19] focus:outline-none rounded-md px-3.5 py-2.5 text-[14px] text-[#1b2333]"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label htmlFor="password" className="block text-[12.5px] font-medium text-[#1b2333]">
                Password
              </label>
              <Link
                to="/admin/forgot-password"
                className="text-[12px] font-medium text-[#775a19] hover:underline"
              >
                Forgot password?
              </Link>
            </div>
            <input
              id="password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              className="w-full bg-white border border-[#e8e4dc] focus:border-[#775a19] focus:outline-none rounded-md px-3.5 py-2.5 text-[14px] text-[#1b2333]"
            />
          </div>

          <label className="flex items-center gap-2 text-[13px] text-[#4e5460] cursor-pointer">
            <input
              type="checkbox"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
              className="rounded border-[#e8e4dc] accent-[#775a19]"
            />
            Keep me signed in
          </label>

          <button
            type="submit"
            disabled={submitting}
            className="w-full inline-flex items-center justify-center gap-2 bg-[#775a19] hover:bg-[#624913] text-white text-[14px] font-medium rounded-md py-2.5 transition-colors disabled:opacity-60 cursor-pointer"
          >
            {submitting && <Loader2 size={16} className="animate-spin" />}
            {submitting ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <div className="mt-6 pt-5 border-t border-[#efece6] flex items-center justify-between text-[12.5px] text-[#6e7480]">
          <Link to="/" className="hover:text-[#1b2333]">
            ← Back to Site
          </Link>
          <Link to="/admin/register" className="text-[#775a19] hover:underline">
            First-time setup
          </Link>
        </div>
      </div>
    </div>
  )
}

