import { createContext, useContext } from 'react'
import type { Admin } from '../types/api'

export interface AuthContextValue {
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

export const AuthContext = createContext<AuthContextValue | undefined>(undefined)

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return ctx
}

