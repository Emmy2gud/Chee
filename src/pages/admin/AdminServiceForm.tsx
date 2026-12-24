import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, Loader2, Plus, X } from 'lucide-react'
import { AdminLayout } from '../../components/admin/AdminLayout'
import { resolveMediaUrl } from '../../lib/api'
import { adminServicesApi } from '../../lib/endpoints'

export function AdminServiceForm() {
  const { id } = useParams<{ id: string }>()
  const isEdit = Boolean(id && id !== 'new...')
  const navigate = useNavigate()

  const [name, setName] = useState('')
  const [slug, setSlug] = useState('')
  const [shortDescription, setShortDescription] = useState('')
  const [description, setDescription] = useState('')
  const [icon, setIcon] = useState('sparkles')
  const [goodToKnow, setGoodToKnow] = useState('')
  const [whatToExpect, setWhatToExpect] = useState<string[]>([''])
  const [sortOrder, setSortOrder] = useState('0')
  const [isActive, setIsActive] = useState(true)
  const [metaTitle, setMetaTitle] = useState('')
  const [metaDescription, setMetaDescription] = useState('')
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [existingImage, setExistingImage] = useState<string | null>(null)

  const [loading, setLoading] = useState(isEdit)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!isEdit || !id) return
    adminServicesApi
      .list({ page: 1 })
      .then((res) => {
        const found = (res.data ?? []).find((s) => String(s.id) === id)
        if (found) {
          setName(found.name)
          setSlug(found.slug)
          setShortDescription(found.short_description ?? '')
          setDescription(found.description)
          setIcon(found.icon ?? 'sparkles')
          setGoodToKnow(found.good_to_know ?? '')
          setWhatToExpect(
            Array.isArray(found.what_to_expect) && found.what_to_expect.length > 0
              ? found.what_to_expect
              : [''],
          )
          setSortOrder(String(found.sort_order ?? 0))
          setIsActive(Boolean(found.is_active))
          setMetaTitle(found.meta_title ?? '')
          setMetaDescription(found.meta_description ?? '')
          setExistingImage(found.image)
        }
      })
      .catch((err) => setError(err instanceof Error ? err.message : 'Unable to load service.'))
      .finally(() => setLoading(false))
  }, [isEdit, id])

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    setError(null)

    const fd = new FormData()
    fd.append('name', name.trim())
    if (slug.trim()) fd.append('slug', slug.trim())
    if (shortDescription.trim()) fd.append('short_description', shortDescription.trim())
    fd.append('description', description.trim())
    if (icon.trim()) fd.append('icon', icon.trim())
    if (goodToKnow.trim()) fd.append('good_to_know', goodToKnow.trim())
    fd.append('sort_order', sortOrder || '0')
    fd.append('is_active', isActive ? '1' : '0')
    if (metaTitle.trim()) fd.append('meta_title', metaTitle.trim())
    if (metaDescription.trim()) fd.append('meta_description', metaDescription.trim())

    const expectItems = whatToExpect.map((x) => x.trim()).filter(Boolean)
    expectItems.forEach((item, idx) => fd.append(`what_to_expect[${idx}]`, item))

    if (imageFile) {
      fd.append('image', imageFile)
    }

    try {
      if (isEdit && id) {
        await adminServicesApi.update(id, fd)
      } else {
        await adminServicesApi.create(fd)
      }
      navigate('/admin/services', { replace: true })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to save service.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <AdminLayout title={isEdit ? 'Edit Service' : 'New Service'}>
      <div className="mb-5">
        <Link
          to="/admin/services"
          className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#4e5460] hover:text-[#775a19]"
        >
          <ArrowLeft size={14} />
          Back to Services
        </Link>
      </div>

      {error && (
        <div className="mb-5 rounded-md border border-rose-200 bg-rose-50 px-4 py-3 text-[13px] text-rose-700">
          {error}
        </div>
      )}

      {loading ? (
        <div className="bg-white border border-[#e8e4dc] rounded-[12px] p-10 text-center text-[13.5px] text-[#6e7480]">
          Loading service...
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-6">
          <div className="bg-white border border-[#e8e4dc] rounded-[12px] p-6 space-y-4">
            <div>
              <label className="block text-[12.5px] font-medium text-[#1b2333] mb-1">
                Service Name *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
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
                placeholder="auto-generated-from-name"
                className="w-full bg-[#fbf9f5] border border-[#e8e4dc] focus:border-[#775a19] focus:outline-none rounded-md px-3.5 py-2 text-[14px]"
              />
            </div>

            <div>
              <label className="block text-[12.5px] font-medium text-[#1b2333] mb-1">
                Short Description
              </label>
              <input
                type="text"
                value={shortDescription}
                onChange={(e) => setShortDescription(e.target.value)}
                className="w-full bg-[#fbf9f5] border border-[#e8e4dc] focus:border-[#775a19] focus:outline-none rounded-md px-3.5 py-2 text-[14px]"
              />
            </div>

            <div>
              <label className="block text-[12.5px] font-medium text-[#1b2333] mb-1">
                Full Description *
              </label>
              <textarea
                rows={5}
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full bg-[#fbf9f5] border border-[#e8e4dc] focus:border-[#775a19] focus:outline-none rounded-md p-3 text-[14px]"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-[12.5px] font-medium text-[#1b2333]">What to Expect</label>
                <button
                  type="button"
                  onClick={() => setWhatToExpect((prev) => [...prev, ''])}
                  className="inline-flex items-center gap-1 text-[12px] font-medium text-[#775a19] cursor-pointer"
                >
                  <Plus size={13} /> Add Item
                </button>
              </div>
              <div className="space-y-2">
                {whatToExpect.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <input
                      type="text"
                      value={item}
                      onChange={(e) =>
                        setWhatToExpect((prev) =>
                          prev.map((val, i) => (i === idx ? e.target.value : val)),
                        )
                      }
                      placeholder="e.g. Tailored suits & eveningwear"
                      className="flex-1 bg-[#fbf9f5] border border-[#e8e4dc] focus:border-[#775a19] focus:outline-none rounded-md px-3 py-1.5 text-[13.5px]"
                    />
                    {whatToExpect.length > 1 && (
                      <button
                        type="button"
                        onClick={() =>
                          setWhatToExpect((prev) => prev.filter((_, i) => i !== idx))
                        }
                        className="p-1.5 text-[#6e7480] hover:text-rose-600 cursor-pointer"
                      >
                        <X size={14} />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-[12.5px] font-medium text-[#1b2333] mb-1">
                Good to Know
              </label>
              <textarea
                rows={3}
                value={goodToKnow}
                onChange={(e) => setGoodToKnow(e.target.value)}
                className="w-full bg-[#fbf9f5] border border-[#e8e4dc] focus:border-[#775a19] focus:outline-none rounded-md p-3 text-[13.5px]"
              />
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white border border-[#e8e4dc] rounded-[12px] p-6 space-y-4">
              <h2 className="font-serif text-[17px] font-semibold text-[#1b2333]">
                Display &amp; Media
              </h2>
              <div>
                <label className="block text-[12px] font-medium text-[#4e5460] mb-1">Icon</label>
                <select
                  value={icon}
                  onChange={(e) => setIcon(e.target.value)}
                  className="w-full bg-[#fbf9f5] border border-[#e8e4dc] rounded-md px-3 py-2 text-[13.5px]"
                >
                  {['sparkles', 'shirt', 'wind', 'gem', 'droplets', 'home', 'shield', 'truck'].map(
                    (ic) => (
                      <option key={ic} value={ic}>
                        {ic}
                      </option>
                    ),
                  )}
                </select>
              </div>
              <div>
                <label className="block text-[12px] font-medium text-[#4e5460] mb-1">
                  Sort Order
                </label>
                <input
                  type="number"
                  value={sortOrder}
                  onChange={(e) => setSortOrder(e.target.value)}
                  className="w-full bg-[#fbf9f5] border border-[#e8e4dc] rounded-md px-3 py-2 text-[13.5px]"
                />
              </div>
              <label className="flex items-center gap-2 text-[13px] text-[#1b2333] cursor-pointer">
                <input
                  type="checkbox"
                  checked={isActive}
                  onChange={(e) => setIsActive(e.target.checked)}
                  className="accent-[#775a19]"
                />
                Active on public catalogue
              </label>
              <div>
                <label className="block text-[12px] font-medium text-[#4e5460] mb-1">
                  Service Image
                </label>
                {existingImage && !imageFile && (
                  <img
                    src={resolveMediaUrl(existingImage) ?? ''}
                    alt={name}
                    className="w-full h-36 object-cover rounded-md border border-[#e8e4dc] mb-2"
                  />
                )}
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setImageFile(e.target.files?.[0] ?? null)}
                  className="text-[12.5px] text-[#4e5460]"
                />
              </div>
              <button
                type="submit"
                disabled={saving}
                className="w-full inline-flex items-center justify-center gap-2 bg-[#775a19] hover:bg-[#624913] text-white text-[13.5px] font-medium rounded-md py-2.5 cursor-pointer disabled:opacity-60"
              >
                {saving && <Loader2 size={15} className="animate-spin" />}
                {isEdit ? 'Save Changes' : 'Create Service'}
              </button>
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
                  rows={3}
                  value={metaDescription}
                  onChange={(e) => setMetaDescription(e.target.value)}
                  className="w-full bg-[#fbf9f5] border border-[#e8e4dc] rounded-md p-2.5 text-[13px]"
                />
              </div>
            </div>
          </div>
        </form>
      )}
    </AdminLayout>
  )
}

