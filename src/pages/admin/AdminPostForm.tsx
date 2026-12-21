import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, Bold, Heading2, Italic, Link2, List, Loader2, Quote } from 'lucide-react'
import { AdminLayout } from '../../components/admin/AdminLayout'
import { resolveMediaUrl } from '../../lib/api'
import { adminCategoriesApi, adminPostsApi } from '../../lib/endpoints'
import type { Category, PostStatus } from '../../types/api'

export function AdminPostForm() {
  const { id } = useParams<{ id: string }>()
  const isEdit = Boolean(id && id !== 'new')
  const navigate = useNavigate()
  const bodyRef = useRef<HTMLTextAreaElement | null>(null)

  const [categories, setCategories] = useState<Category[]>([])
  const [title, setTitle] = useState('')
  const [slug, setSlug] = useState('')
  const [excerpt, setExcerpt] = useState('')
  const [body, setBody] = useState('')
  const [status, setStatus] = useState<PostStatus>('draft')
  const [publishedAt, setPublishedAt] = useState('')
  const [categoryId, setCategoryId] = useState('')
  const [metaTitle, setMetaTitle] = useState('')
  const [metaDescription, setMetaDescription] = useState('')
  const [featuredImage, setFeaturedImage] = useState<File | null>(null)
  const [existingImage, setExistingImage] = useState<string | null>(null)

  const [loading, setLoading] = useState(isEdit)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    adminCategoriesApi
      .list({ page: 1 })
      .then((res) => setCategories(res.data ?? []))
      .catch(() => {})
  }, [])

  useEffect(() => {
    if (!isEdit || !id) return
    adminPostsApi
      .list({ page: 1 })
      .then((res) => {
        const found = (res.data ?? []).find((p) => String(p.id) === id)
        if (found) {
          setTitle(found.title)
          setSlug(found.slug)
          setExcerpt(found.excerpt ?? '')
          setBody(found.body)
          setStatus(found.status)
          setPublishedAt(found.published_at ? found.published_at.slice(0, 16) : '')
          setCategoryId(found.category_id ? String(found.category_id) : '')
          setMetaTitle(found.meta_title ?? '')
          setMetaDescription(found.meta_description ?? '')
          setExistingImage(found.featured_image)
        }
      })
      .catch((err) => setError(err instanceof Error ? err.message : 'Unable to load post.'))
      .finally(() => setLoading(false))
  }, [isEdit, id])

  function wrapSelection(before: string, after: string) {
    const el = bodyRef.current
    if (!el) return
    const start = el.selectionStart
    const end = el.selectionEnd
    const selected = body.slice(start, end)
    const next = body.slice(0, start) + before + selected + after + body.slice(end)
    setBody(next)
    requestAnimationFrame(() => {
      el.focus()
      el.setSelectionRange(start + before.length, end + before.length)
    })
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    setError(null)

    const fd = new FormData()
    fd.append('title', title.trim())
    if (slug.trim()) fd.append('slug', slug.trim())
    if (excerpt.trim()) fd.append('excerpt', excerpt.trim())
    fd.append('body', body)
    fd.append('status', status)
    if (publishedAt) fd.append('published_at', publishedAt)
    if (categoryId) fd.append('category_id', categoryId)
    if (metaTitle.trim()) fd.append('meta_title', metaTitle.trim())
    if (metaDescription.trim()) fd.append('meta_description', metaDescription.trim())
    if (featuredImage) fd.append('featured_image', featuredImage)

    try {
      if (isEdit && id) {
        await adminPostsApi.update(id, fd)
      } else {
        await adminPostsApi.create(fd)
      }
      navigate('/admin/posts', { replace: true })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to save post.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <AdminLayout title={isEdit ? 'Edit Post' : 'New Post'}>
      <div className="mb-5">
        <Link
          to="/admin/posts"
          className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#4e5460] hover:text-[#775a19]"
        >
          <ArrowLeft size={14} />
          Back to Blog Posts
        </Link>
      </div>

      {error && (
        <div className="mb-5 rounded-md border border-rose-200 bg-rose-50 px-4 py-3 text-[13px] text-rose-700">
          {error}
        </div>
      )}

      {loading ? (
        <div className="bg-white border border-[#e8e4dc] rounded-[12px] p-10 text-center text-[13.5px] text-[#6e7480]">
          Loading post...
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-[1.6fr_1fr] gap-6">
          <div className="space-y-6">
            <div className="bg-white border border-[#e8e4dc] rounded-[12px] p-6 space-y-4">
              <div>
                <label className="block text-[12.5px] font-medium text-[#1b2333] mb-1">
                  Title *
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Enter article title"
                  className="w-full bg-[#fbf9f5] border border-[#e8e4dc] focus:border-[#775a19] focus:outline-none rounded-md px-3.5 py-2 text-[14px]"
                />
              </div>

              <div>
                <label className="block text-[12.5px] font-medium text-[#1b2333] mb-1">
                  Slug (optional)
                </label>
                <input
                  type="text"
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  placeholder="auto-generated-from-title"
                  className="w-full bg-[#fbf9f5] border border-[#e8e4dc] focus:border-[#775a19] focus:outline-none rounded-md px-3.5 py-2 text-[13.5px] font-mono"
                />
              </div>

              <div>
                <label className="block text-[12.5px] font-medium text-[#1b2333] mb-1">
                  Excerpt
                </label>
                <textarea
                  rows={2}
                  value={excerpt}
                  onChange={(e) => setExcerpt(e.target.value)}
                  placeholder="Short summary for the journal listing..."
                  className="w-full bg-[#fbf9f5] border border-[#e8e4dc] focus:border-[#775a19] focus:outline-none rounded-md p-3 text-[13.5px]"
                />
              </div>

              <div>
                <label className="block text-[12.5px] font-medium text-[#1b2333] mb-1.5">
                  Body *
                </label>
                <div className="border border-[#e8e4dc] rounded-md overflow-hidden">
                  <div className="bg-[#f5f3ef] border-b border-[#e8e4dc] px-2.5 py-1.5 flex flex-wrap items-center gap-1">
                    <button
                      type="button"
                      onClick={() => wrapSelection('<strong>', '</strong>')}
                      className="p-1.5 rounded hover:bg-white text-[#1b2333] cursor-pointer"
                      title="Bold"
                    >
                      <Bold size={14} />
                    </button>
                    <button
                      type="button"
                      onClick={() => wrapSelection('<em>', '</em>')}
                      className="p-1.5 rounded hover:bg-white text-[#1b2333] cursor-pointer"
                      title="Italic"
                    >
                      <Italic size={14} />
                    </button>
                    <button
                      type="button"
                      onClick={() => wrapSelection('<h2>', '</h2>')}
                      className="p-1.5 rounded hover:bg-white text-[#1b2333] cursor-pointer"
                      title="Heading"
                    >
                      <Heading2 size={14} />
                    </button>
                    <button
                      type="button"
                      onClick={() => wrapSelection('<ul>\n  <li>', '</li>\n</ul>')}
                      className="p-1.5 rounded hover:bg-white text-[#1b2333] cursor-pointer"
                      title="List"
                    >
                      <List size={14} />
                    </button>
                    <button
                      type="button"
                      onClick={() => wrapSelection('<blockquote>', '</blockquote>')}
                      className="p-1.5 rounded hover:bg-white text-[#1b2333] cursor-pointer"
                      title="Quote"
                    >
                      <Quote size={14} />
                    </button>
                    <button
                      type="button"
                      onClick={() => wrapSelection('<a href="https://">', '</a>')}
                      className="p-1.5 rounded hover:bg-white text-[#1b2333] cursor-pointer"
                      title="Link"
                    >
                      <Link2 size={14} />
                    </button>
                  </div>
                  <textarea
                    ref={bodyRef}
                    rows={14}
                    required
                    value={body}
                    onChange={(e) => setBody(e.target.value)}
                    placeholder="Write your article content (HTML supported)..."
                    className="w-full bg-white focus:outline-none p-3.5 text-[14px] leading-relaxed"
                  />
                </div>
              </div>
            </div>

            <div className="bg-white border border-[#e8e4dc] rounded-[12px] p-6 space-y-3">
              <h2 className="font-serif text-[16px] font-semibold text-[#1b2333]">SEO Metadata</h2>
              <div>
                <label className="block text-[12px] font-medium text-[#4e5460] mb-1">
                  Meta Title
                </label>
                <input
                  type="text"
                  value={metaTitle}
                  onChange={(e) => setMetaTitle(e.target.value)}
                  className="w-full bg-[#fbf9f5] border border-[#e8e4dc] rounded-md px-3 py-2 text-[13px]"
                />
              </div>
              <div>
                <label className="block text-[12px] font-medium text-[#4e5460] mb-1">
                  Meta Description
                </label>
                <textarea
                  rows={2}
                  value={metaDescription}
                  onChange={(e) => setMetaDescription(e.target.value)}
                  className="w-full bg-[#fbf9f5] border border-[#e8e4dc] rounded-md p-2.5 text-[13px]"
                />
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-6">
            <div className="bg-white border border-[#e8e4dc] rounded-[12px] p-6 space-y-4">
              <h2 className="font-serif text-[17px] font-semibold text-[#1b2333]">Publish</h2>
              <div>
                <label className="block text-[12px] font-medium text-[#4e5460] mb-1">Status</label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value as PostStatus)}
                  className="w-full bg-[#fbf9f5] border border-[#e8e4dc] rounded-md px-3 py-2 text-[13.5px]"
                >
                  <option value="draft">Draft</option>
                  <option value="scheduled">Scheduled</option>
                  <option value="published">Published</option>
                </select>
              </div>
              <div>
                <label className="block text-[12px] font-medium text-[#4e5460] mb-1">
                  Publish Date &amp; Time
                </label>
                <input
                  type="datetime-local"
                  value={publishedAt}
                  onChange={(e) => setPublishedAt(e.target.value)}
                  className="w-full bg-[#fbf9f5] border border-[#e8e4dc] rounded-md px-3 py-2 text-[13.5px]"
                />
              </div>
              <button
                type="submit"
                disabled={saving}
                className="w-full inline-flex items-center justify-center gap-2 bg-[#775a19] hover:bg-[#624913] text-white text-[13.5px] font-medium rounded-md py-2.5 cursor-pointer disabled:opacity-60"
              >
                {saving && <Loader2 size={15} className="animate-spin" />}
                {isEdit ? 'Save Post' : 'Publish / Save'}
              </button>
            </div>

            <div className="bg-white border border-[#e8e4dc] rounded-[12px] p-6 space-y-3">
              <h2 className="font-serif text-[17px] font-semibold text-[#1b2333]">Category</h2>
              <select
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                className="w-full bg-[#fbf9f5] border border-[#e8e4dc] rounded-md px-3 py-2 text-[13.5px]"
              >
                <option value="">Select category</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="bg-white border border-[#e8e4dc] rounded-[12px] p-6 space-y-3">
              <h2 className="font-serif text-[17px] font-semibold text-[#1b2333]">
                Featured Image
              </h2>
              {existingImage && !featuredImage && (
                <img
                  src={resolveMediaUrl(existingImage) ?? ''}
                  alt={title}
                  className="w-full h-40 object-cover rounded-md border border-[#e8e4dc]"
                />
              )}
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setFeaturedImage(e.target.files?.[0] ?? null)}
                className="text-[12.5px] text-[#4e5460]"
              />
            </div>
          </div>
        </form>
      )}
    </AdminLayout>
  )
}

