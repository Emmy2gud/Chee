import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { ArrowRight, BookOpen, Calendar, Clock, Search } from 'lucide-react'
import { CtaBanner, PageBanner } from '../components/Layout'
import { resolveMediaUrl } from '../lib/api'
import { publicApi } from '../lib/endpoints'
import type { CategoryResource, PostResource } from '../types/api'

function formatDate(dateStr?: string | null): string {
  if (!dateStr) return ''
  const d = new Date(dateStr)
  if (Number.isNaN(d.getTime())) return dateStr
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

export function Blog() {
  const { slug: routeCategory } = useParams<{ slug?: string }>()
  const [searchParams, setSearchParams] = useSearchParams()
  const navigate = useNavigate()

  const activeCategory = routeCategory || searchParams.get('category') || ''
  const queryParam = searchParams.get('q') || ''
  const pageParam = Number(searchParams.get('page') || '1') || 1

  const [searchInput, setSearchInput] = useState(queryParam)
  const [posts, setPosts] = useState<PostResource[]>([])
  const [meta, setMeta] = useState<{ current_page: number; last_page: number; total: number } | null>(
    null,
  )
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [knownCategories, setKnownCategories] = useState<CategoryResource[]>([])

  useEffect(() => {
    setSearchInput(queryParam)
  }, [queryParam])

  useEffect(() => {
    let active = true
    setLoading(true)
    setError(null)

    const fetcher = routeCategory
      ? publicApi.getBlogByCategory(routeCategory, { q: queryParam || undefined, page: pageParam })
      : publicApi.getBlogPosts({
          q: queryParam || undefined,
          category: activeCategory || undefined,
          page: pageParam,
        })

    fetcher
      .then((res) => {
        if (!active) return
        const items = Array.isArray(res?.data) ? res.data : []
        setPosts(items)
        if (res?.meta) {
          setMeta({
            current_page: res.meta.current_page,
            last_page: res.meta.last_page,
            total: res.meta.total,
          })
        } else {
          setMeta(null)
        }
        setKnownCategories((prev) => {
          const map = new Map<string, CategoryResource>()
          for (const c of prev) map.set(c.slug, c)
          for (const p of items) {
            if (p.category) map.set(p.category.slug, p.category)
          }
          return Array.from(map.values())
        })
      })
      .catch((err) => {
        if (!active) return
        setPosts([])
        setError(err instanceof Error ? err.message : 'Unable to load journal articles.')
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [routeCategory, activeCategory, queryParam, pageParam])

  const categories = useMemo(() => knownCategories, [knownCategories])

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault()
    const next = new URLSearchParams(searchParams)
    if (searchInput.trim()) {
      next.set('q', searchInput.trim())
    } else {
      next.delete('q')
    }
    next.delete('page')
    setSearchParams(next)
  }

  function handleSelectCategory(catSlug: string) {
    if (!catSlug) {
      navigate('/blog')
      return
    }
    navigate(`/blog/category/${encodeURIComponent(catSlug)}`)
  }

  function handlePageChange(nextPage: number) {
    const next = new URLSearchParams(searchParams)
    if (nextPage <= 1) next.delete('page')
    else next.set('page', String(nextPage))
    setSearchParams(next)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const showFeatured = !queryParam && pageParam === 1 && posts.length > 0
  const featuredPost = showFeatured ? posts[0] : null
  const gridPosts = showFeatured ? posts.slice(1) : posts

  return (
    <>
      <PageBanner
        eyebrow="The Journal"
        title="Garment Care Journal"
        subtitle="Fabric care guides, seasonal wardrobe notes, and hospitality insights from our atelier."
      />

      <section className="bg-[#fbf9f5] py-12 md:py-16">
        <div className="max-w-[1140px] mx-auto px-6">
          {/* Filter & Search Bar */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-8 border-b border-[#e8e4dc] mb-10">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => handleSelectCategory('')}
                className={`px-3.5 py-1.5 rounded-full text-[12.5px] font-medium transition-colors cursor-pointer ${
                  !activeCategory
                    ? 'bg-[#1b2333] text-white'
                    : 'bg-white border border-[#e8e4dc] text-[#4e5460] hover:border-[#775a19] hover:text-[#775a19]'
                }`}
              >
                All Articles
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.slug}
                  type="button"
                  onClick={() => handleSelectCategory(cat.slug)}
                  className={`px-3.5 py-1.5 rounded-full text-[12.5px] font-medium transition-colors cursor-pointer ${
                    activeCategory === cat.slug
                      ? 'bg-[#1b2333] text-white'
                      : 'bg-white border border-[#e8e4dc] text-[#4e5460] hover:border-[#775a19] hover:text-[#775a19]'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>

            <form onSubmit={handleSearchSubmit} className="relative w-full md:w-72">
              <Search
                size={15}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6e7480]"
              />
              <input
                type="search"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search articles..."
                className="w-full bg-white border border-[#e8e4dc] focus:border-[#775a19] focus:outline-none rounded-md pl-9 pr-3.5 py-2 text-[13.5px] text-[#1b2333]"
              />
            </form>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[1, 2, 3, 4].map((n) => (
                <div
                  key={n}
                  className="bg-white border border-[#e8e4dc] rounded-[12px] h-72 animate-pulse"
                />
              ))}
            </div>
          ) : error ? (
            <div className="bg-white border border-[#e8e4dc] rounded-[12px] p-10 text-center">
              <p className="text-[14.5px] text-[#4e5460] mb-3">{error}</p>
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="inline-flex items-center justify-center bg-[#775a19] hover:bg-[#624913] text-white text-[13px] font-medium rounded-md px-4 py-2 cursor-pointer"
              >
                Try Again
              </button>
            </div>
          ) : posts.length === 0 ? (
            <div className="bg-white border border-[#e8e4dc] rounded-[12px] p-12 text-center">
              <span className="w-11 h-11 rounded-full bg-[#775a19]/10 text-[#775a19] inline-flex items-center justify-center mb-3">
                <BookOpen size={20} />
              </span>
              <h2 className="font-serif text-[22px] font-semibold text-[#1b2333] mb-2">
                No Articles Found
              </h2>
              <p className="text-[14px] text-[#4e5460] max-w-md mx-auto">
                {queryParam || activeCategory
                  ? 'Try clearing your search or selecting a different category.'
                  : 'Our editorial team is preparing new garment care stories. Check back soon.'}
              </p>
            </div>
          ) : (
            <div className="space-y-10">
              {/* Featured Post */}
              {featuredPost && (
                <article className="bg-white border border-[#e8e4dc] rounded-[14px] overflow-hidden shadow-[0_2px_12px_rgba(27,35,51,0.04)] grid grid-cols-1 lg:grid-cols-[1.1fr_1fr]">
                  <Link
                    to={`/blog/${featuredPost.slug}`}
                    className="block aspect-[16/10] lg:aspect-auto lg:h-full bg-[#f5f3ef] overflow-hidden"
                  >
                    {featuredPost.featured_image ? (
                      <img
                        src={resolveMediaUrl(featuredPost.featured_image) ?? ''}
                        alt={featuredPost.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full min-h-[240px] flex items-center justify-center text-[#775a19]/40">
                        <BookOpen size={40} />
                      </div>
                    )}
                  </Link>
                  <div className="p-7 lg:p-9 flex flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-3 text-[11.5px] font-semibold uppercase tracking-[0.1em] text-[#775a19] mb-3">
                        {featuredPost.category && <span>{featuredPost.category.name}</span>}
                        {featuredPost.published_at && (
                          <span className="text-[#6e7480] font-normal normal-case tracking-normal inline-flex items-center gap-1">
                            <Calendar size={12} />
                            {formatDate(featuredPost.published_at)}
                          </span>
                        )}
                        <span className="text-[#6e7480] font-normal normal-case tracking-normal inline-flex items-center gap-1">
                          <Clock size={12} />
                          {featuredPost.reading_time} min read
                        </span>
                      </div>
                      <Link to={`/blog/${featuredPost.slug}`}>
                        <h2 className="font-serif text-[24px] lg:text-[28px] font-semibold text-[#1b2333] hover:text-[#775a19] transition-colors mb-3">
                          {featuredPost.title}
                        </h2>
                      </Link>
                      {featuredPost.excerpt && (
                        <p className="text-[14.5px] text-[#4e5460] leading-relaxed mb-6">
                          {featuredPost.excerpt}
                        </p>
                      )}
                    </div>
                    <div>
                      <Link
                        to={`/blog/${featuredPost.slug}`}
                        className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#775a19] hover:underline"
                      >
                        Read Article <ArrowRight size={14} />
                      </Link>
                    </div>
                  </div>
                </article>
              )}

              {/* Grid Posts */}
              {gridPosts.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {gridPosts.map((post) => (
                    <article
                      key={post.id}
                      className="bg-white border border-[#e8e4dc] hover:border-[#775a19]/40 rounded-[12px] overflow-hidden shadow-[0_2px_12px_rgba(27,35,51,0.04)] flex flex-col justify-between transition-all hover:-translate-y-0.5"
                    >
                      <div>
                        <Link
                          to={`/blog/${post.slug}`}
                          className="block aspect-[16/10] bg-[#f5f3ef] overflow-hidden"
                        >
                          {post.featured_image ? (
                            <img
                              src={resolveMediaUrl(post.featured_image) ?? ''}
                              alt={post.title}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-[#775a19]/35">
                              <BookOpen size={32} />
                            </div>
                          )}
                        </Link>
                        <div className="p-6">
                          <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#775a19] mb-2">
                            {post.category && <span>{post.category.name}</span>}
                            <span className="text-[#6e7480] font-normal normal-case tracking-normal inline-flex items-center gap-1">
                              <Clock size={12} />
                              {post.reading_time} min read
                            </span>
                          </div>
                          <Link to={`/blog/${post.slug}`}>
                            <h3 className="font-serif text-[20px] font-semibold text-[#1b2333] hover:text-[#775a19] transition-colors mb-2">
                              {post.title}
                            </h3>
                          </Link>
                          {post.excerpt && (
                            <p className="text-[13.5px] text-[#4e5460] leading-relaxed line-clamp-3">
                              {post.excerpt}
                            </p>
                          )}
                        </div>
                      </div>
                      <div className="px-6 py-4 border-t border-[#efece6] flex items-center justify-between text-[12.5px]">
                        <span className="text-[#6e7480]">
                          {formatDate(post.published_at)}
                        </span>
                        <Link
                          to={`/blog/${post.slug}`}
                          className="inline-flex items-center gap-1 font-semibold text-[#775a19] hover:underline"
                        >
                          Read Article <ArrowRight size={13} />
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              )}

              {/* Pagination */}
              {meta && meta.last_page > 1 && (
                <div className="flex items-center justify-center gap-2 pt-4">
                  <button
                    type="button"
                    disabled={meta.current_page <= 1}
                    onClick={() => handlePageChange(meta.current_page - 1)}
                    className="px-3.5 py-2 rounded-md border border-[#e8e4dc] bg-white text-[13px] font-medium text-[#1b2333] disabled:opacity-40 cursor-pointer"
                  >
                    Previous
                  </button>
                  <span className="px-3 text-[13px] text-[#4e5460]">
                    Page {meta.current_page} of {meta.last_page}
                  </span>
                  <button
                    type="button"
                    disabled={meta.current_page >= meta.last_page}
                    onClick={() => handlePageChange(meta.current_page + 1)}
                    className="px-3.5 py-2 rounded-md border border-[#e8e4dc] bg-white text-[13px] font-medium text-[#1b2333] disabled:opacity-40 cursor-pointer"
                  >
                    Next
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      <CtaBanner />
    </>
  )
}

