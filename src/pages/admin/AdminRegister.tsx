import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { Loader2 } from 'lucide-react'
import { BrandLogoCard } from '../../components/BrandLogo'
import { useAuth } from '../../context/authStore'
import { ApiError } from '../../lib/api'
import { ErrorAlert } from '../../components/ui/FormControls'

export function AdminRegister() {
  const { isAuthenticated, register } = useAuth()
  const navigate = useNavigate()
  const [registrationKey, setRegistrationKey] = useState('')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [passwordConfirmation, setPasswordConfirmation] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  if (isAuthenticated) {
    return <Navigate to="/admin/dashboard" replace />
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    if (password.length < 12) {
      setError('Password must be at least 12 characters.')
      return
    }
    if (password !== passwordConfirmation) {
      setError('Passwords do not match.')
      return
    }
    setSubmitting(true)
    try {
      await register({
        registration_key: registrationKey.trim(),
        name: name.trim(),
        email: email.trim(),
        password,
        password_confirmation: passwordConfirmation,
      })
      navigate('/admin/dashboard', { replace: true })
    } catch (err) {
      if (err instanceof ApiError && (err.status === 404 || err.status === 409)) {
        setError(
          'Initial admin registration is disabled or closed on this server (an admin account already exists or the bootstrap key is not enabled). Please sign in or ask an existing administrator to invite you.',
        )
      } else {
        setError(err instanceof Error ? err.message : 'Unable to complete registration.')
      }
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#fbf9f5] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-[440px] bg-white border border-[#e8e4dc] rounded-[14px] p-8 shadow-[0_12px_36px_rgba(27,35,51,0.06)]">
        <div className="text-center mb-6">
          <BrandLogoCard />
          <h1 className="font-serif text-[24px] font-semibold text-[#1b2333]">
            First Admin Setup
          </h1>
          <p className="text-[13px] text-[#6e7480] mt-1">
            Register the initial administrator using your deployment key.
          </p>
        </div>

        <ErrorAlert message={error} className="mb-4" />

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-[12.5px] font-medium text-[#1b2333] mb-1.5">
              Registration Key
            </label>
            <input
              type="password"
              required
              value={registrationKey}
              onChange={(e) => setRegistrationKey(e.target.value)}
              placeholder="Deployment bootstrap key"
              className="w-full bg-white border border-[#e8e4dc] focus:border-[#775a19] focus:outline-none rounded-md px-3.5 py-2 text-[14px]"
            />
          </div>
          <div>
            <label className="block text-[12.5px] font-medium text-[#1b2333] mb-1.5">
              Full Name
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Jane Doe"
              className="w-full bg-white border border-[#e8e4dc] focus:border-[#775a19] focus:outline-none rounded-md px-3.5 py-2 text-[14px]"
            />
          </div>
          <div>
            <label className="block text-[12.5px] font-medium text-[#1b2333] mb-1.5">
              Email Address
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@cheecare.com"
              className="w-full bg-white border border-[#e8e4dc] focus:border-[#775a19] focus:outline-none rounded-md px-3.5 py-2 text-[14px]"
            />
          </div>
          <div>
            <label className="block text-[12.5px] font-medium text-[#1b2333] mb-1.5">
              Password (min 12 chars)
            </label>
            <input
              type="password"
              required
              minLength={12}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-white border border-[#e8e4dc] focus:border-[#775a19] focus:outline-none rounded-md px-3.5 py-2 text-[14px]"
            />
          </div>
          <div>
            <label className="block text-[12.5px] font-medium text-[#1b2333] mb-1.5">
              Confirm Password
            </label>
            <input
              type="password"
              required
              minLength={12}
              value={passwordConfirmation}
              onChange={(e) => setPasswordConfirmation(e.target.value)}
              className="w-full bg-white border border-[#e8e4dc] focus:border-[#775a19] focus:outline-none rounded-md px-3.5 py-2 text-[14px]"
            />
          </div>
          <button
            type="submit"
            disabled={submitting}
            className="w-full inline-flex items-center justify-center gap-2 bg-[#775a19] hover:bg-[#624913] text-white text-[14px] font-medium rounded-md py-2.5 transition-colors disabled:opacity-60 cursor-pointer"
          >
            {submitting && <Loader2 size={16} className="animate-spin" />}
            Create Admin Account
          </button>
          <div className="text-center pt-1">
            <Link to="/admin/login" className="text-[12.5px] text-[#775a19] hover:underline">
              Already have an account? Sign In
            </Link>
          </div>
        </form>
      </div>
    </div>
  )
}
