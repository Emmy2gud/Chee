import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { apiFetch } from '../lib/api'
import type { PublicSettings } from '../types/api'

interface SettingsContextValue {
  settings: PublicSettings
  loading: boolean
}

const DEFAULT_SETTINGS: PublicSettings = {
  site_name: 'CHEE',
  tagline: 'Garment Care & Hospitality',
  phone: '+234 706 202 57107',
  whatsapp: '23470620257107',
  email: 'concierge@cheecare.com',
  hours_weekday: 'Mon – Sat: 8:00 AM – 8:00 PM',
  hours_weekend: 'Sunday: 10:00 AM – 4:00 PM',
  service_area: 'Doorstep Pickup & Delivery Across Metro Neighborhoods',
}

const SettingsContext = createContext<SettingsContextValue>({
  settings: DEFAULT_SETTINGS,
  loading: false,
})

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<PublicSettings>(DEFAULT_SETTINGS)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    apiFetch<{ data: PublicSettings }>('/settings', { skipAuth: true })
      .then((res) => {
        if (active && res?.data && typeof res.data === 'object') {
          setSettings({ ...DEFAULT_SETTINGS, ...res.data })
        }
      })
      .catch(() => {
        // Keep defaults when backend is offline
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [])

  return (
    <SettingsContext.Provider value={{ settings, loading }}>
      {children}
    </SettingsContext.Provider>
  )
}

export function useSettings() {
  return useContext(SettingsContext)
}

