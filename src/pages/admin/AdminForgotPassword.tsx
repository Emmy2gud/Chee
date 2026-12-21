import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CheckCircle2, Loader2 } from 'lucide-react'
import { adminAuthApi } from '../../lib/endpoints'

export function AdminForgotPassword() {
  const [email, setEmail] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    setSubmitting(true)
    try {
      await adminAuthApi.forgotPassword(email.trim())
      setSent(true)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to send reset link.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#fbf9f5] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-[420px] bg-white border border-[#e8e4dc] rounded-[14px] p-8 shadow-[0_12px_36px_rgba(27,35,51,0.06)]">
        <div className="text-center mb-6">
          <div className="w-11 h-11 rounded-[8px] bg-[#1b2333] text-[#b59449] inline-flex items-center justify-center font-serif text-[20px] font-bold mb-3">
            C
          </div>
          <h1 className="font-serif text-[24px] font-semibold text-[#1b2333]">Reset Password</h1>
          <p className="text-[13px] text-[#6e7480] mt-1">
            Enter your admin email to receive a password reset link.
          </p>
        </div>

        {sent ? (
          <div className="text-center space-y-4">
            <div className="w-11 h-11 rounded-full bg-emerald-50 text-emerald-700 inline-flex items-center justify-center">
              <CheckCircle2 size={22} />
            </div>
            <p className="text-[13.5px] text-[#4e5460]">
              If an account exists for <strong>{email}</strong>, password reset instructions have
              been sent.
            </p>
            <Link
              to="/admin/login"
              className="inline-flex items-center justify-center bg-[#775a19] hover:bg-[#624913] text-white text-[13.5px] font-medium rounded-md px-5 py-2.5"
            >
              Return to Sign In
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="rounded-md border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-[13px] text-rose-700">
                {error}
              </div>
            )}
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
            <button
              type="submit"
              disabled={submitting}
              className="w-full inline-flex items-center justify-center gap-2 bg-[#775a19] hover:bg-[#624913] text-white text-[14px] font-medium rounded-md py-2.5 transition-colors disabled:opacity-60 cursor-pointer"
            >
              {submitting && <Loader2 size={16} className="animate-spin" />}
              Send Reset Link
            </button>
            <div className="text-center pt-2">
              <Link to="/admin/login" className="text-[12.5px] text-[#775a19] hover:underline">
                Back to Sign In
              </Link>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}

