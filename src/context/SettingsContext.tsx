import { useEffect, useState, type ReactNode } from 'react'
import { publicApi } from '../lib/endpoints'
import type { PublicSettings } from '../types/api'
import { DEFAULT_SETTINGS, SettingsContext } from './settingsStore'

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<PublicSettings>(DEFAULT_SETTINGS)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    publicApi
      .getSettings()
      .then((res) => {
        if (active && res?.data && typeof res.data === 'object' && !Array.isArray(res.data)) {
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
