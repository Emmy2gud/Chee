export type PickupStatus =
  | 'new'
  | 'confirmed'
  | 'collected'
  | 'in_process'
  | 'ready'
  | 'out_for_delivery'
  | 'delivered'
  | 'cancelled'

export type PostStatus = 'draft' | 'scheduled' | 'published'

export interface Admin {
  id: number
  name: string
  email: string
  is_active: boolean
  last_login_at: string | null
  created_at: string | null
  updated_at: string | null
}

export interface User {
  id: number
  name: string
  email: string
  email_verified_at: string | null
  created_at: string | null
  updated_at: string | null
}

export interface Category {
  id: number
  name: string
  slug: string
  description: string | null
  posts_count?: number
  published_posts_count?: number | string
  created_at: string | null
  updated_at: string | null
}

export interface CategoryResource {
  id: number
  name: string
  slug: string
  description: string | null
  published_posts_count?: string | number
}

export interface Service {
  id: number
  name: string
  slug: string
  short_description: string | null
  description: string
  icon: string | null
  image: string | null
  what_to_expect: string[] | null
  good_to_know: string | null
  sort_order: number
  is_active: boolean
  meta_title: string | null
  meta_description: string | null
  created_at: string | null
  updated_at: string | null
  deleted_at: string | null
}

export interface ServiceResource {
  id: number
  name: string
  slug: string
  short_description: string | null
  description: string
  icon: string | null
  image: string | null
  what_to_expect: string[] | null
  good_to_know: string | null
  sort_order: number
  meta_title: string | null
  meta_description: string | null
}

export interface PickupStatusHistoryItem {
  id?: number
  status: PickupStatus
  previous_status?: PickupStatus | null
  note?: string | null
  changed_by?: string | null
  admin?: { id: number; name: string } | null
  created_at?: string | null
}

export interface PickupRequest {
  id: number
  reference: string
  full_name: string
  phone: string
  email: string | null
  address: string
  pickup_date: string
  time_slot: string
  service_id: number | null
  service?: Service | ServiceResource | null
  notes: string | null
  status: PickupStatus
  admin_notes: string | null
  status_histories?: PickupStatusHistoryItem[]
  histories?: PickupStatusHistoryItem[]
  created_at: string | null
  updated_at: string | null
}

export interface Post {
  id: number
  category_id: number | null
  category?: Category | CategoryResource | null
  title: string
  slug: string
  excerpt: string | null
  body: string
  featured_image: string | null
  status: PostStatus
  published_at: string | null
  reading_time: number
  meta_title: string | null
  meta_description: string | null
  admin_id: number | null
  admin?: { id: number; name: string } | null
  created_at: string | null
  updated_at: string | null
  deleted_at: string | null
}

export interface PostResource {
  id: number
  title: string
  slug: string
  excerpt: string | null
  body: string
  featured_image: string | null
  status: PostStatus
  published_at: string | null
  reading_time: number
  meta_title: string | null
  meta_description: string | null
  category: CategoryResource | null
  related_posts?: PostResource[]
}

export interface DatabaseNotification {
  id: string
  type: string
  notifiable_type: string
  notifiable_id: number
  data: Record<string, unknown>
  read_at: string | null
  created_at: string | null
  updated_at: string | null
}

export interface DashboardData {
  new_requests: number
  pickups_today: number
  pending_requests: number
  requests_this_month: number
  published_posts: number
  draft_posts: number
  latest_requests: PickupRequest[]
  requests_per_day: Array<Record<string, unknown>>
}

export interface PaginatorLink {
  url: string | null
  label: string
  active: boolean
}

export interface LaravelPaginated<T> {
  current_page: number
  data: T[]
  first_page_url: string | null
  from: number | null
  last_page: number
  last_page_url: string | null
  links: PaginatorLink[]
  next_page_url: string | null
  path: string
  per_page: number
  prev_page_url: string | null
  to: number | null
  total: number
}

export interface ResourcePaginated<T> {
  data: T[]
  links: {
    first: string | null
    last: string | null
    prev: string | null
    next: string | null
  }
  meta: {
    current_page: number
    from: number | null
    last_page: number
    path: string
    per_page: number
    to: number | null
    total: number
  }
}

export interface AuthResponse {
  data: Admin
  token: string
  token_type: 'Bearer'
  expires_at: string
}

export interface StorePickupRequestPayload {
  full_name: string
  phone: string
  email?: string | null
  address: string
  pickup_date: string
  time_slot: string
  service_id: number
  notes?: string | null
  website?: string | null
}

export interface StorePickupRequestResponse {
  message: string
  data: {
    reference: string
    status: PickupStatus
  }
}

export type PublicSettings = Record<string, unknown>

