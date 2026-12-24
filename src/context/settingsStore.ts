import { createContext, useContext } from 'react'
import type { PublicSettings } from '../types/api'

export interface SettingsContextValue {
  settings: PublicSettings
  loading: boolean
}

export const DEFAULT_SETTINGS: PublicSettings = {
  site_name: 'CHEE',
  // tagline: 'Garment Care & Hospitality',
  phone: '+234 706 202 5707',
  whatsapp: '2347062025707',
  email: 'cheeluxurygarmentcare@gmail.com',
  hours_weekday: 'Mon – Sat: 8:00 AM – 8:00 PM',
  hours_weekend: 'Sunday: 10:00 AM – 4:00 PM',
  service_area: 'Doorstep Pickup & Delivery Across Metro Neighborhoods',
}

export const SettingsContext = createContext<SettingsContextValue>({
  settings: DEFAULT_SETTINGS,
  loading: false,
})

export function useSettings() {
  return useContext(SettingsContext)
}

