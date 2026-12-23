import { apiDownload, apiFetch, buildQueryString } from '../api'
import type {
  Admin,
  Category,
  DashboardData,
  DatabaseNotification,
  LaravelPaginated,
  PickupRequest,
  PickupStatus,
  Post,
  Service,
  User,
} from '../../types/api'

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

export const adminDashboardApi = {
  getDashboard: () => apiFetch<{ data: DashboardData }>('/admin/dashboard'),
}

export const adminPickupsApi = {
list: (params: {
  q?: string
  status?: string
  service_id?: string | number
  date_from?: string
  date_to?: string
  sort?: string
  page?: number
} = {}) =>
  apiFetch<LaravelPaginated<PickupRequest>>(
    `/admin/pickup-requests${buildQueryString(params)}`,
  ),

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

export const adminUsersApi = {
  list: (params?: { q?: string; active?: string | boolean; page?: number }) =>
    apiFetch<LaravelPaginated<Admin>>(`/admin/admins${buildQueryString(params ?? {})}`),

  create: (payload: { name: string; email: string, password: string }) =>
    apiFetch<{ data: Admin }>('/admin/admins', { method: 'POST', body: payload }),

  update: (id: number | string, payload: { name: string; email: string, password: string }) =>
    apiFetch<{ data: Admin }>(`/admin/admins/${id}`, { method: 'PUT', body: payload }),

  toggleActive: (id: number | string) =>
    apiFetch<{ data: Admin }>(`/admin/admins/${id}/active`, { method: 'PUT' }),

  delete: (id: number | string) =>
    apiFetch<void>(`/admin/admins/${id}`, { method: 'DELETE' }),
}

export const adminNotificationsApi = {
  list: (page = 1) =>
    apiFetch<{ unread_count: number; data: LaravelPaginated<DatabaseNotification> }>(
      `/admin/notifications${buildQueryString({ page })}`,
    ),

  markRead: (id: string) =>
    apiFetch<void>(`/admin/notifications/${id}/read`, { method: 'PUT' }),

  markAllRead: () => apiFetch<void>('/admin/notifications/read-all', { method: 'PUT' }),
}

export const adminSettingsApi = {
  get: () =>
    apiFetch<{ data: Record<string, unknown> }>('/settings/general'),

  update: (payload: Record<string, unknown>) =>
    apiFetch<{ data: Record<string, unknown> }>('/settings/general', {
      method: 'PUT',
      body: payload,
    }),

}

