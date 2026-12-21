import { useEffect, useState } from 'react'
import { resolveMediaUrl } from '../lib/api'
import { publicApi } from '../lib/endpoints'
import { SERVICES, type ServiceItem } from '../data/landingData'
import type { ServiceResource } from '../types/api'

export interface PublicServiceView {
  numericId: number | null
  id: string
  slug: string
  title: string
  shortDescription: string
  description: string
  whatToExpect: string[]
  goodToKnow: string | null
  image: string
  imageAlt: string
  icon: ServiceItem['icon']
  raw?: ServiceResource
}

const VALID_ICONS = new Set<ServiceItem['icon']>([
  'shirt',
  'sparkles',
  'wind',
  'gem',
  'droplets',
  'home',
  'shield',
  'truck',
])

function mapIcon(icon?: string | null): ServiceItem['icon'] {
  if (icon && VALID_ICONS.has(icon as ServiceItem['icon'])) {
    return icon as ServiceItem['icon']
  }
  return 'sparkles'
}

export function mapServiceResource(svc: ServiceResource, fallbackIndex = 0): PublicServiceView {
  const fallback =
    SERVICES.find((item) => item.slug === svc.slug) ?? SERVICES[fallbackIndex % SERVICES.length]
  const imageUrl = resolveMediaUrl(svc.image) ?? fallback?.image ?? ''
  return {
    numericId: svc.id,
    id: String(svc.id),
    slug: svc.slug,
    title: svc.name,
    shortDescription: svc.short_description || svc.description,
    description: svc.description,
    whatToExpect:
      Array.isArray(svc.what_to_expect) && svc.what_to_expect.length > 0
        ? svc.what_to_expect
        : fallback?.idealFor ?? [],
    goodToKnow: svc.good_to_know ?? fallback?.careNote ?? null,
    image: imageUrl,
    imageAlt: svc.name,
    icon: mapIcon(svc.icon),
    raw: svc,
  }
}

const FALLBACK_SERVICES: PublicServiceView[] = SERVICES.map((item, idx) => ({
  numericId: idx + 1,
  id: item.id,
  slug: item.slug,
  title: item.title,
  shortDescription: item.description,
  description: item.longDescription,
  whatToExpect: [...item.idealFor],
  goodToKnow: item.careNote,
  image: item.image,
  imageAlt: item.imageAlt,
  icon: item.icon,
}))

export function usePublicServices() {
  const [services, setServices] = useState<PublicServiceView[]>(FALLBACK_SERVICES)
  const [loading, setLoading] = useState(true)
  const [fromApi, setFromApi] = useState(false)

  useEffect(() => {
    let active = true
    publicApi
      .getServices()
      .then((res) => {
        if (!active) return
        if (Array.isArray(res?.data) && res.data.length > 0) {
          setServices(res.data.map((item, idx) => mapServiceResource(item, idx)))
          setFromApi(true)
        }
      })
      .catch(() => {
        // Keep fallback static services if API is offline
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [])

  return { services, loading, fromApi }
}

