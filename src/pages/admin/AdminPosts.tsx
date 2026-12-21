import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Copy, FileText, Plus, Search, Trash2 } from 'lucide-react'
import { AdminLayout } from '../../components/admin/AdminLayout'
import {
  POST_STATUS_META,
  adminCategoriesApi,
  adminPostsApi,
} from '../../lib/endpoints'
import type { Category, LaravelPaginated, Post, PostStatus } from '../../types/api'

function formatDate(str?: string | null) {
  if (!str) return '—'
  const d = new Date(str)
  if (Number.isNaN(d.getTime())) return str
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

export function AdminPosts() {
  const [q, setQ] = useState('')
  const [status, setStatus] = useState('')
  const [categoryId, setCategoryId] = useState('')
  const [page, setPage] = useState(1)

  const [categories, setCategories] = useState<Category[]>([])
  const [result, setResult] = useState<LaravelPaginated<Post> | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    adminCategoriesApi
      .list({ page: 1 })
      .then((res) => setCategories(res.data ?? []))
      .catch(() => {})
  }, [])

  const loadPosts = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await adminPostsApi.list({
        q: q.trim() || undefined,
        status: status || undefined,
        category_id: categoryId || undefined,
        page,
      })
      setResult(res)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load blog posts.')
    } finally {
      setLoading(false)
    }
  }, [q, status, categoryId, page])

  useEffect(() => {
    void loadPosts()
  }, [loadPosts])

  async function handleDuplicate(post: Post) {
    try {
      await adminPostsApi.duplicate(post.id)
      await loadPosts()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to duplicate post.')
    }
  }

  async function handleDelete(post: Post) {
    if (!window.confirm(`Delete "${post.title}"?`)) return
    try {
      await adminPostsApi.delete(post.id)
      await loadPosts()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to delete post.')
    }
  }

  const posts = result?.data ?? []

  return (
    <AdminLayout
      title="Blog Posts"
      actions={
        <Link
          to="/admin/posts/new"
          className="inline-flex items-center gap-1.5 bg-[#775a19] hover:bg-[#624913] text-white text-[12.5px] font-medium rounded-md px-3.5 py-2 transition-colors"
        >
          <Plus size={14} />
          New Post
        </Link>
      }
    >
      <div className="space-y-5">
        <div className="bg-white border border-[#e8e4dc] rounded-[10px] p-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6e7480]" />
            <input
              type="search"
              value={q}
              onChange={(e) => {
                setQ(e.target.value)
                setPage(1)
              }}
              placeholder="Search posts..."
              className="w-full bg-[#fbf9f5] border border-[#e8e4dc] focus:border-[#775a19] focus:outline-none rounded-md pl-8 pr-3 py-2 text-[13px]"
            />
          </div>

          <select
            value={status}
            onChange={(e) => {
              setStatus(e.target.value)
              setPage(1)
            }}
            className="bg-[#fbf9f5] border border-[#e8e4dc] focus:border-[#775a19] focus:outline-none rounded-md px-3 py-2 text-[13px]"
          >
            <option value="">All Statuses</option>
            {(['published', 'draft', 'scheduled'] as PostStatus[]).map((st) => (
              <option key={st} value={st}>
                {POST_STATUS_META[st].label}
              </option>
            ))}
          </select>

          <select
            value={categoryId}
            onChange={(e) => {
              setCategoryId(e.target.value)
              setPage(1)
            }}
            className="bg-[#fbf9f5] border border-[#e8e4dc] focus:border-[#775a19] focus:outline-none rounded-md px-3 py-2 text-[13px]"
          >
            <option value="">All Categories</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        {error && (
          <div className="bg-rose-50 border border-rose-200 rounded-md px-4 py-3 text-[13px] text-rose-700">
            {error}
          </div>
        )}

        <div className="bg-white border border-[#e8e4dc] rounded-[12px] overflow-hidden shadow-[0_2px_12px_rgba(27,35,51,0.03)]">
          {loading ? (
            <div className="p-10 text-center text-[13.5px] text-[#6e7480]">Loading posts...</div>
          ) : posts.length === 0 ? (
            <div className="p-14 text-center">
              <span className="w-11 h-11 rounded-full bg-[#775a19]/10 text-[#775a19] inline-flex items-center justify-center mb-3">
                <FileText size={20} />
              </span>
              <h2 className="font-serif text-[20px] font-semibold text-[#1b2333]">
                No Blog Posts Yet
              </h2>
              <p className="text-[13.5px] text-[#6e7480] max-w-sm mx-auto mt-1 mb-5">
                Share garment care guides, fabric tips, and seasonal stories with your clients.
              </p>
              <Link
                to="/admin/posts/new"
                className="inline-flex items-center gap-1.5 bg-[#775a19] hover:bg-[#624913] text-white text-[13px] font-medium rounded-md px-4 py-2.5"
              >
                <Plus size={14} />
                Create First Post
              </Link>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-[13.5px]">
                <thead>
                  <tr className="bg-[#fbf9f5] border-b border-[#e8e4dc] text-[11px] font-semibold uppercase tracking-[0.08em] text-[#6e7480]">
                    <th className="px-5 py-3">Title</th>
                    <th className="px-5 py-3">Category</th>
                    <th className="px-5 py-3">Status</th>
                    <th className="px-5 py-3">Reading Time</th>
                    <th className="px-5 py-3">Published</th>
                    <th className="px-5 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#efece6]">
                  {posts.map((post) => {
                    const meta = POST_STATUS_META[post.status] ?? {
                      label: post.status,
                      badgeClass: 'bg-gray-50 text-gray-700 border-gray-200',
                    }
                    return (
                      <tr key={post.id} className="hover:bg-[#fbf9f5]/70">
                        <td className="px-5 py-3.5">
                          <Link
                            to={`/admin/posts/${post.id}`}
                            className="font-semibold text-[#1b2333] hover:text-[#775a19]"
                          >
                            {post.title}
                          </Link>
                          <div className="text-[12px] text-[#6e7480] font-mono">/{post.slug}</div>
                        </td>
                        <td className="px-5 py-3.5 text-[#4e5460]">
                          {post.category?.name || 'Uncategorized'}
                        </td>
                        <td className="px-5 py-3.5">
                          <span
                            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11.5px] font-medium border ${meta.badgeClass}`}
                          >
                            {meta.label}
                          </span>
                        </td>
                        <td className="px-5 py-3.5 text-[#4e5460]">{post.reading_time} min</td>
                        <td className="px-5 py-3.5 text-[#4e5460]">
                          {formatDate(post.published_at || post.created_at)}
                        </td>
                        <td className="px-5 py-3.5 text-right">
                          <div className="inline-flex items-center gap-3">
                            <Link
                              to={`/admin/posts/${post.id}`}
                              className="text-[12.5px] font-semibold text-[#775a19] hover:underline"
                            >
                              Edit
                            </Link>
                            <button
                              type="button"
                              onClick={() => handleDuplicate(post)}
                              className="text-[#6e7480] hover:text-[#1b2333] cursor-pointer"
                              title="Duplicate as draft"
                              aria-label="Duplicate post"
                            >
                              <Copy size={14} />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDelete(post)}
                              className="text-[#6e7480] hover:text-rose-600 cursor-pointer"
                              title="Delete post"
                              aria-label="Delete post"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          )}

          {result && result.last_page > 1 && (
            <div className="px-5 py-3.5 border-t border-[#efece6] flex items-center justify-between text-[12.5px] text-[#4e5460]">
              <span>
                Showing {result.from ?? 0}–{result.to ?? 0} of {result.total}
              </span>
              <div className="flex gap-2">
                <button
                  type="button"
                  disabled={page <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className="px-3 py-1 rounded border border-[#e8e4dc] disabled:opacity-40 cursor-pointer"
                >
                  Previous
                </button>
                <button
                  type="button"
                  disabled={page >= result.last_page}
                  onClick={() => setPage((p) => p + 1)}
                  className="px-3 py-1 rounded border border-[#e8e4dc] disabled:opacity-40 cursor-pointer"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  )
}

