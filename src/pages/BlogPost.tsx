import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, BookOpen, Calendar, Clock } from 'lucide-react'
import { CtaBanner, PageBanner } from '../components/Layout'
import { resolveMediaUrl } from '../lib/api'
import { publicApi } from '../lib/endpoints'
import type { PostResource } from '../types/api'

function formatDate(dateStr?: string | null): string {
  if (!dateStr) return ''
  const d = new Date(dateStr)
  if (Number.isNaN(d.getTime())) return dateStr
  return d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
}

export function BlogPost() {
  const { slug } = useParams<{ slug: string }>()
  const [post, setPost] = useState<PostResource | null>(null)
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)

  useEffect(() => {
    if (!slug) return
    let active = true
    setLoading(true)
    setNotFound(false)

    publicApi
      .getBlogPostBySlug(slug)
      .then((res) => {
        if (!active) return
        setPost(res?.data ?? null)
      })
      .catch(() => {
        if (!active) return
        setNotFound(true)
        setPost(null)
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [slug])

  if (loading) {
    return (
      <section className="bg-[#fbf9f5] py-20">
        <div className="max-w-[820px] mx-auto px-6 space-y-5">
          <div className="h-6 w-32 bg-[#e8e4dc] rounded animate-pulse" />
          <div className="h-12 w-3/4 bg-[#e8e4dc] rounded animate-pulse" />
          <div className="h-80 w-full bg-[#e8e4dc] rounded-[12px] animate-pulse" />
        </div>
      </section>
    )
  }

  if (notFound || !post) {
    return (
      <>
        <PageBanner eyebrow="The Journal" title="Article Not Found" />
        <section className="bg-[#fbf9f5] py-20">
          <div className="max-w-[1140px] mx-auto px-6 text-center">
            <p className="text-[15px] text-[#4e5460] mb-6">
              The article you are looking for may have been moved or unpublished.
            </p>
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 bg-[#775a19] hover:bg-[#624913] text-white text-sm font-medium rounded-md px-5 py-2.5 transition-colors"
            >
              <ArrowLeft size={15} />
              Back to Journal
            </Link>
          </div>
        </section>
      </>
    )
  }

  const related = Array.isArray(post.related_posts) ? post.related_posts.slice(0, 3) : []

  return (
    <>
      <article className="bg-[#fbf9f5] py-12 md:py-16">
        <div className="max-w-[820px] mx-auto px-6">
          <Link
            to="/blog"
            className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#4e5460] hover:text-[#775a19] mb-8 transition-colors"
          >
            <ArrowLeft size={14} />
            Back to Journal
          </Link>

          <div className="flex flex-wrap items-center gap-3 text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#775a19] mb-3">
            {post.category && (
              <Link
                to={`/blog/category/${post.category.slug}`}
                className="hover:underline"
              >
                {post.category.name}
              </Link>
            )}
            {post.published_at && (
              <span className="text-[#6e7480] font-normal normal-case tracking-normal inline-flex items-center gap-1">
                <Calendar size={13} />
                {formatDate(post.published_at)}
              </span>
            )}
            <span className="text-[#6e7480] font-normal normal-case tracking-normal inline-flex items-center gap-1">
              <Clock size={13} />
              {post.reading_time} min read
            </span>
          </div>

          <h1 className="font-serif text-[32px] md:text-[42px] font-semibold text-[#1b2333] leading-[1.15] mb-4">
            {post.title}
          </h1>

          {post.excerpt && (
            <p className="text-[16px] text-[#4e5460] leading-relaxed mb-8">{post.excerpt}</p>
          )}

          {post.featured_image && (
            <div className="rounded-[14px] overflow-hidden border border-[#e8e4dc] bg-white aspect-[16/9] mb-10">
              <img
                src={resolveMediaUrl(post.featured_image) ?? ''}
                alt={post.title}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          <div
            className="prose prose-neutral max-w-none text-[15.5px] text-[#1b2333] leading-[1.8] space-y-4 [&_h2]:font-serif [&_h2]:text-[24px] [&_h2]:font-semibold [&_h2]:mt-8 [&_h2]:mb-3 [&_h3]:font-serif [&_h3]:text-[20px] [&_h3]:font-semibold [&_h3]:mt-6 [&_h3]:mb-2 [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:pl-6 [&_a]:text-[#775a19] [&_a]:underline [&_blockquote]:border-l-2 [&_blockquote]:border-[#775a19] [&_blockquote]:pl-4 [&_blockquote]:italic [&_blockquote]:text-[#4e5460]"
            dangerouslySetInnerHTML={{ __html: post.body }}
          />
        </div>
      </article>

      {related.length > 0 && (
        <section className="bg-[#f5f3ef] border-t border-[#e8e4dc] py-14">
          <div className="max-w-[1140px] mx-auto px-6">
            <div className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#775a19] mb-2">
              Continue Reading
            </div>
            <h2 className="font-serif text-[26px] font-semibold text-[#1b2333] mb-7">
              Related Articles
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((item) => (
                <article
                  key={item.id}
                  className="bg-white border border-[#e8e4dc] rounded-[12px] overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <Link
                      to={`/blog/${item.slug}`}
                      className="block aspect-[16/10] bg-[#f5f3ef] overflow-hidden"
                    >
                      {item.featured_image ? (
                        <img
                          src={resolveMediaUrl(item.featured_image) ?? ''}
                          alt={item.title}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-[#775a19]/35">
                          <BookOpen size={28} />
                        </div>
                      )}
                    </Link>
                    <div className="p-5">
                      {item.category && (
                        <div className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#775a19] mb-1.5">
                          {item.category.name}
                        </div>
                      )}
                      <Link to={`/blog/${item.slug}`}>
                        <h3 className="font-serif text-[18px] font-semibold text-[#1b2333] hover:text-[#775a19] mb-2">
                          {item.title}
                        </h3>
                      </Link>
                    </div>
                  </div>
                  <div className="px-5 pb-4">
                    <Link
                      to={`/blog/${item.slug}`}
                      className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#775a19] hover:underline"
                    >
                      Read More <ArrowRight size={13} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBanner />
    </>
  )
}

