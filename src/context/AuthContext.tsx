import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import {
  apiFetch,
  getStoredToken,
  registerUnauthorizedHandler,
  setStoredToken,
} from '../lib/api'
import type { Admin, AuthResponse } from '../types/api'

interface AuthContextValue {
  admin: Admin | null
  token: string | null
  loading: boolean
  isAuthenticated: boolean
  login: (email: string, password: string, remember?: boolean) => Promise<Admin>
  register: (payload: {
    registration_key: string
    name: string
    email: string
    password: string
    password_confirmation: string
  }) => Promise<Admin>
  logout: () => Promise<void>
  refreshMe: () => Promise<Admin | null>
  setAdmin: (admin: Admin | null) => void
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(() => getStoredToken())
  const [admin, setAdmin] = useState<Admin | null>(null)
  const [loading, setLoading] = useState<boolean>(() => Boolean(getStoredToken()))

  const clearSession = useCallback(() => {
    setStoredToken(null)
    setToken(null)
    setAdmin(null)
  }, [])

  useEffect(() => {
    registerUnauthorizedHandler(clearSession)
    return () => registerUnauthorizedHandler(null)
  }, [clearSession])

  const refreshMe = useCallback(async (): Promise<Admin | null> => {
    const currentToken = getStoredToken()
    if (!currentToken) {
      setAdmin(null)
      setLoading(false)
      return null
    }
    try {
      const res = await apiFetch<{ data?: Admin } | Admin>('/admin/me')
      const resolved = 'data' in res && res.data ? res.data : (res as Admin)
      setAdmin(resolved)
      return resolved
    } catch {
      clearSession()
      return null
    } finally {
      setLoading(false)
    }
  }, [clearSession])

  useEffect(() => {
    if (token) {
      void refreshMe()
    } else {
      setLoading(false)
    }
  }, [token, refreshMe])

  const login = useCallback(
    async (email: string, password: string, remember = false): Promise<Admin> => {
      const res = await apiFetch<AuthResponse>('/admin/login', {
        method: 'POST',
        skipAuth: true,
        body: { email, password, remember },
      })
      setStoredToken(res.token)
      setToken(res.token)
      setAdmin(res.data)
      return res.data
    },
    [],
  )

  const register = useCallback(
    async (payload: {
      registration_key: string
      name: string
      email: string
      password: string
      password_confirmation: string
    }): Promise<Admin> => {
      const res = await apiFetch<AuthResponse>('/admin/register', {
        method: 'POST',
        skipAuth: true,
        body: payload,
      })
      setStoredToken(res.token)
      setToken(res.token)
      setAdmin(res.data)
      return res.data
    },
    [],
  )

  const logout = useCallback(async () => {
    try {
      await apiFetch('/admin/logout', { method: 'POST' })
    } catch {
      // Clear local session even if token was already revoked
    } finally {
      clearSession()
    }
  }, [clearSession])

  const value = useMemo<AuthContextValue>(
    () => ({
      admin,
      token,
      loading,
      isAuthenticated: Boolean(token && admin),
      login,
      register,
      logout,
      refreshMe,
      setAdmin,
    }),
    [admin, token, loading, login, register, logout, refreshMe],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return ctx
}

