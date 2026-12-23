import { apiFetch, buildQueryString } from '../api'
import type {
  PostResource,
  PublicSettings,
  ResourcePaginated,
  ServiceResource,
  StorePickupRequestPayload,
  StorePickupRequestResponse,
} from '../../types/api'

export const publicApi = {
  getSettings: () => apiFetch<{ data: PublicSettings }>('/settings', { skipAuth: true }),

  getServices: () => apiFetch<{ data: ServiceResource[] }>('/services', { skipAuth: true }),

  getServiceBySlug: (slug: string) =>
    apiFetch<{ data: ServiceResource }>(`/services/${encodeURIComponent(slug)}`, {
      skipAuth: true,
    }),

  createPickupRequest: (payload: StorePickupRequestPayload) =>
    apiFetch<StorePickupRequestResponse>('/pickup-requests', {
      method: 'POST',
      skipAuth: true,
      body: payload,
    }),

  getBlogPosts: (params?: { q?: string; category?: string; page?: number }) =>
    apiFetch<ResourcePaginated<PostResource>>(
      `/blog${buildQueryString(params ?? {})}`,
      { skipAuth: true },
    ),

  getBlogByCategory: (slug: string, params?: { q?: string; page?: number }) =>
    apiFetch<ResourcePaginated<PostResource>>(
      `/blog/category/${encodeURIComponent(slug)}${buildQueryString(params ?? {})}`,
      { skipAuth: true },
    ),

  getBlogPostBySlug: (slug: string) =>
    apiFetch<{ data: PostResource }>(`/blog/${encodeURIComponent(slug)}`, {
      skipAuth: true,
    }),
}

