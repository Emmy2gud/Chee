import { useCallback, useEffect, useState } from 'react'
import { Loader2, Search, Trash2 } from 'lucide-react'
import { AdminLayout } from '../../components/admin/AdminLayout'
import { adminCategoriesApi } from '../../lib/endpoints'
import type { Category } from '../../types/api'

export function AdminCategories() {
  const [q, setQ] = useState('')
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const [editingId, setEditingId] = useState<number | null>(null)
  const [name, setName] = useState('')
  const [slug, setSlug] = useState('')
  const [description, setDescription] = useState('')
  const [saving, setSaving] = useState(false)

  const loadCategories = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await adminCategoriesApi.list({ q: q.trim() || undefined })
      setCategories(res.data ?? [])
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load categories.')
    } finally {
      setLoading(false)
    }
  }, [q])

  useEffect(() => {
    void loadCategories()
  }, [loadCategories])

  function resetForm() {
    setEditingId(null)
    setName('')
    setSlug('')
    setDescription('')
  }

  function startEdit(cat: Category) {
    setEditingId(cat.id)
    setName(cat.name)
    setSlug(cat.slug)
    setDescription(cat.description ?? '')
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    setError(null)
    try {
      const payload = {
        name: name.trim(),
        slug: slug.trim() || null,
        description: description.trim() || null,
      }
      if (editingId) {
        await adminCategoriesApi.update(editingId, payload)
      } else {
        await adminCategoriesApi.create(payload)
      }
      resetForm()
      await loadCategories()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to save category.')
    } finally {
      setSaving(false)
    }
  }

  async function handleDelete(cat: Category) {
    if (!window.confirm(`Delete category "${cat.name}"?`)) return
    setError(null)
    try {
      await adminCategoriesApi.delete(cat.id)
      await loadCategories()
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Cannot delete a category that still contains posts.',
      )
    }
  }

  return (
    <AdminLayout title="Blog Categories">
      {error && (
        <div className="mb-5 rounded-md border border-rose-200 bg-rose-50 px-4 py-3 text-[13px] text-rose-700">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.5fr] gap-6 items-start">
        <form
          onSubmit={handleSubmit}
          className="bg-white border border-[#e8e4dc] rounded-[12px] p-6 space-y-4 shadow-[0_2px_12px_rgba(27,35,51,0.03)]"
        >
          <h2 className="font-serif text-[18px] font-semibold text-[#1b2333]">
            {editingId ? 'Edit Category' : 'Add Category'}
          </h2>
          <div>
            <label className="block text-[12.5px] font-medium text-[#1b2333] mb-1">
              Category Name *
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Fabric Care"
              className="w-full bg-[#fbf9f5] border border-[#e8e4dc] focus:border-[#775a19] focus:outline-none rounded-md px-3.5 py-2 text-[13.5px]"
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
              placeholder="fabric-care"
              className="w-full bg-[#fbf9f5] border border-[#e8e4dc] focus:border-[#775a19] focus:outline-none rounded-md px-3.5 py-2 text-[13.5px] font-mono"
            />
          </div>
          <div>
            <label className="block text-[12.5px] font-medium text-[#1b2333] mb-1">
              Description
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-[#fbf9f5] border border-[#e8e4dc] focus:border-[#775a19] focus:outline-none rounded-md p-3 text-[13.5px]"
            />
          </div>
          <div className="flex items-center gap-2">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 bg-[#775a19] hover:bg-[#624913] text-white text-[13px] font-medium rounded-md px-4 py-2 cursor-pointer disabled:opacity-60"
            >
              {saving && <Loader2 size={14} className="animate-spin" />}
              {editingId ? 'Update Category' : 'Add Category'}
            </button>
            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="px-3.5 py-2 rounded-md border border-[#e8e4dc] text-[13px] text-[#4e5460] cursor-pointer"
              >
                Cancel
              </button>
            )}
          </div>
        </form>

        <div className="bg-white border border-[#e8e4dc] rounded-[12px] overflow-hidden shadow-[0_2px_12px_rgba(27,35,51,0.03)]">
          <div className="p-4 border-b border-[#efece6]">
            <div className="relative">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6e7480]" />
              <input
                type="search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search categories..."
                className="w-full bg-[#fbf9f5] border border-[#e8e4dc] focus:border-[#775a19] focus:outline-none rounded-md pl-8 pr-3 py-2 text-[13px]"
              />
            </div>
          </div>

          {loading ? (
            <div className="p-8 text-center text-[13.5px] text-[#6e7480]">
              Loading categories...
            </div>
          ) : categories.length === 0 ? (
            <div className="p-8 text-center text-[13.5px] text-[#6e7480]">
              No categories found.
            </div>
          ) : (
            <ul className="divide-y divide-[#efece6]">
              {categories.map((cat) => (
                <li
                  key={cat.id}
                  className="px-5 py-3.5 flex items-center justify-between gap-4 hover:bg-[#fbf9f5]/70"
                >
                  <div>
                    <div className="font-semibold text-[14px] text-[#1b2333]">{cat.name}</div>
                    <div className="text-[12px] text-[#6e7480] font-mono">/{cat.slug}</div>
                    {cat.description && (
                      <p className="text-[12.5px] text-[#4e5460] mt-0.5">{cat.description}</p>
                    )}
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="text-[12px] text-[#6e7480]">
                      {cat.posts_count ?? cat.published_posts_count ?? 0} posts
                    </span>
                    <button
                      type="button"
                      onClick={() => startEdit(cat)}
                      className="text-[12.5px] font-semibold text-[#775a19] hover:underline cursor-pointer"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(cat)}
                      className="text-[#6e7480] hover:text-rose-600 cursor-pointer"
                      aria-label="Delete category"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </AdminLayout>
  )
}

