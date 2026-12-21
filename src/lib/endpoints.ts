import { apiDownload, apiFetch, buildQueryString } from './api'
import type {
  Admin,
  Category,
  DashboardData,
  DatabaseNotification,
  LaravelPaginated,
  PickupRequest,
  PickupStatus,
  Post,
  PostResource,
  PostStatus,
  ResourcePaginated,
  Service,
  ServiceResource,
  StorePickupRequestPayload,
  StorePickupRequestResponse,
  User,
} from '../types/api'

export const PICKUP_STATUS_META: Record<
  PickupStatus,
  { label: string; badgeClass: string }
> = {
  new: { label: 'New', badgeClass: 'bg-blue-50 text-blue-700 border-blue-200' },
  confirmed: { label: 'Confirmed', badgeClass: 'bg-indigo-50 text-indigo-700 border-indigo-200' },
  collected: { label: 'Collected', badgeClass: 'bg-amber-50 text-amber-800 border-amber-200' },
  in_process: { label: 'In Process', badgeClass: 'bg-purple-50 text-purple-700 border-purple-200' },
  ready: { label: 'Ready', badgeClass: 'bg-teal-50 text-teal-700 border-teal-200' },
  out_for_delivery: {
    label: 'Out for Delivery',
    badgeClass: 'bg-sky-50 text-sky-700 border-sky-200',
  },
  delivered: { label: 'Delivered', badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
  cancelled: { label: 'Cancelled', badgeClass: 'bg-rose-50 text-rose-700 border-rose-200' },
}

export const POST_STATUS_META: Record<PostStatus, { label: string; badgeClass: string }> = {
  draft: { label: 'Draft', badgeClass: 'bg-[#f5f3ef] text-[#4e5460] border-[#e8e4dc]' },
  scheduled: { label: 'Scheduled', badgeClass: 'bg-amber-50 text-amber-800 border-amber-200' },
  published: { label: 'Published', badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
}

// Public endpoints
export const publicApi = {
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

// Admin password & account
export const adminAuthApi = {
  forgotPassword: (email: string) =>
    apiFetch<{ message?: string }>('/admin/forgot-password', {
      method: 'POST',
      skipAuth: true,
      body: { email },
    }),
  resetPassword: (payload: {
    token: string
    email: string
    password: string
    password_confirmation: string
  }) =>
    apiFetch<string | { message?: string }>('/admin/reset-password', {
      method: 'POST',
      skipAuth: true,
      body: payload,
    }),
  getAccount: () => apiFetch<{ data: User }>('/admin/account'),
  updateAccount: (payload: {
    name?: string
    email?: string
    current_password?: string
    password?: string
    password_confirmation?: string
  }) => apiFetch<{ data: User }>('/admin/account', { method: 'PUT', body: payload }),
}

// Admin dashboard
export const adminDashboardApi = {
  getDashboard: () => apiFetch<{ data: DashboardData }>('/admin/dashboard'),
}

// Admin pickup requests
export const adminPickupsApi = {
  list: (params?: {
    q?: string
    status?: string
    service_id?: string | number
    date_from?: string
    date_to?: string
    sort?: string
    page?: number
  }) => apiFetch<LaravelPaginated<PickupRequest>>(`/admin/pickup-requests${buildQueryString(params ?? {})}`),
  get: (id: number | string) =>
    apiFetch<{ data: PickupRequest }>(`/admin/pickup-requests/${id}`),
  updateStatus: (
    id: number | string,
    payload: { status: PickupStatus; note?: string | null; force?: boolean },
  ) =>
    apiFetch<{ data: PickupRequest }>(`/admin/pickup-requests/${id}/status`, {
      method: 'PUT',
      body: payload,
    }),
  updateNotes: (id: number | string, admin_notes: string | null) =>
    apiFetch<{ data: PickupRequest }>(`/admin/pickup-requests/${id}/notes`, {
      method: 'PUT',
      body: { admin_notes },
    }),
  delete: (id: number | string) =>
    apiFetch<void>(`/admin/pickup-requests/${id}`, { method: 'DELETE' }),
  exportCsv: (params?: {
    q?: string
    status?: string
    service_id?: string | number
    date_from?: string
    date_to?: string
    sort?: string
  }) =>
    apiDownload(
      `/admin/pickup-requests/export${buildQueryString(params ?? {})}`,
      `pickup-requests-${new Date().toISOString().slice(0, 10)}.csv`,
    ),
}

// Admin services
export const adminServicesApi = {
  list: (params?: { q?: string; active?: string | boolean; sort?: string; page?: number }) =>
    apiFetch<LaravelPaginated<Service>>(`/admin/services${buildQueryString(params ?? {})}`),
  create: (formData: FormData) =>
    apiFetch<{ data: Service }>('/admin/services', { method: 'POST', body: formData }),
  update: (id: number | string, formData: FormData) =>
    apiFetch<{ data: Service }>(`/admin/services/${id}`, { method: 'PUT', body: formData }),
  toggle: (id: number | string) =>
    apiFetch<{ data: Service }>(`/admin/services/${id}/toggle`, { method: 'PUT' }),
  reorder: (ids: number[]) =>
    apiFetch<{ message?: string }>('/admin/services/reorder', {
      method: 'PUT',
      body: { ids },
    }),
  delete: (id: number | string) =>
    apiFetch<void>(`/admin/services/${id}`, { method: 'DELETE' }),
}

// Admin blog posts
export const adminPostsApi = {
  list: (params?: {
    q?: string
    status?: string
    category_id?: string | number
    sort?: string
    page?: number
  }) => apiFetch<LaravelPaginated<Post>>(`/admin/posts${buildQueryString(params ?? {})}`),
  create: (formData: FormData) =>
    apiFetch<{ data: Post }>('/admin/posts', { method: 'POST', body: formData }),
  update: (id: number | string, formData: FormData) =>
    apiFetch<{ data: Post }>(`/admin/posts/${id}`, { method: 'PUT', body: formData }),
  duplicate: (id: number | string) =>
    apiFetch<{ data: Post }>(`/admin/posts/${id}/duplicate`, { method: 'POST' }),
  delete: (id: number | string) =>
    apiFetch<void>(`/admin/posts/${id}`, { method: 'DELETE' }),
}

// Admin categories
export const adminCategoriesApi = {
  list: (params?: { q?: string; page?: number }) =>
    apiFetch<LaravelPaginated<Category>>(`/admin/categories${buildQueryString(params ?? {})}`),
  create: (payload: { name: string; slug?: string | null; description?: string | null }) =>
    apiFetch<{ data: Category }>('/admin/categories', { method: 'POST', body: payload }),
  update: (
    id: number | string,
    payload: { name: string; slug?: string | null; description?: string | null },
  ) => apiFetch<{ data: Category }>(`/admin/categories/${id}`, { method: 'PUT', body: payload }),
  delete: (id: number | string) =>
    apiFetch<void>(`/admin/categories/${id}`, { method: 'DELETE' }),
}

// Admin management
export const adminUsersApi = {
  list: (params?: { q?: string; active?: string | boolean; page?: number }) =>
    apiFetch<LaravelPaginated<Admin>>(`/admin/admins${buildQueryString(params ?? {})}`),
  create: (payload: { name: string; email: string }) =>
    apiFetch<{ data: Admin }>('/admin/admins', { method: 'POST', body: payload }),
  update: (id: number | string, payload: { name: string; email: string }) =>
    apiFetch<{ data: Admin }>(`/admin/admins/${id}`, { method: 'PUT', body: payload }),
  toggleActive: (id: number | string) =>
    apiFetch<{ data: Admin }>(`/admin/admins/${id}/active`, { method: 'PUT' }),
  delete: (id: number | string) =>
    apiFetch<void>(`/admin/admins/${id}`, { method: 'DELETE' }),
}

// Admin notifications
export const adminNotificationsApi = {
  list: (page = 1) =>
    apiFetch<{ unread_count: number; data: LaravelPaginated<DatabaseNotification> }>(
      `/admin/notifications${buildQueryString({ page })}`,
    ),
  markRead: (id: string) =>
    apiFetch<void>(`/admin/notifications/${id}/read`, { method: 'PUT' }),
  markAllRead: () => apiFetch<void>('/admin/notifications/read-all', { method: 'PUT' }),
}

// Admin settings
export const adminSettingsApi = {
  getAll: () => apiFetch<{ data: Record<string, Record<string, unknown>> | string[] }>('/admin/settings'),
  updateGroup: (group: string, payload: Record<string, unknown>) =>
    apiFetch<{ data: Record<string, unknown> }>(`/admin/settings/${encodeURIComponent(group)}`, {
      method: 'PUT',
      body: payload,
    }),
}

