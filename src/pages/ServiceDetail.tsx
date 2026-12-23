import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, CheckCircle2, Info } from 'lucide-react'
import { SERVICES } from '../data/landingData'
import { mapServiceResource, usePublicServices, type PublicServiceView } from '../hooks/usePublicServices'
import { publicApi } from '../lib/endpoints'
import { CtaBanner, PageBanner } from '../components/Layout'

export function ServiceDetail() {
  const { slug } = useParams<{ slug: string }>()
  const { services } = usePublicServices()
  const [apiService, setApiService] = useState<PublicServiceView | null>(null)
  const [notFound, setNotFound] = useState(false)

  const fallbackStatic = SERVICES.find((item) => item.slug === slug)
  const fallbackView = services.find((item) => item.slug === slug) ?? null

  useEffect(() => {
    if (!slug) return
    let active = true
    publicApi
      .getServiceBySlug(slug)
      .then((res) => {
        if (!active) return
        if (res?.data) {
          setApiService(mapServiceResource(res.data))
          setNotFound(false)
        }
      })
      .catch((err) => {
        if (!active) return
        if (err && typeof err === 'object' && 'status' in err && err.status === 404) {
          setNotFound(true)
        }
      })
    return () => {
      active = false
    }
  }, [slug])

  const service = apiService ?? (notFound ? null : fallbackView)

  if (!service) {
    return (
      <>
        <PageBanner eyebrow="Our Services" title="Service Not Found" />
        <section className="bg-[#fbf9f5] py-20">
          <div className="max-w-[1140px] mx-auto px-6 text-center">
            <p className="text-[15px] text-[#4e5460] mb-6">
              We could not find the service you are looking for.
            </p>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 bg-[#775a19] hover:bg-[#624913] text-white text-sm font-medium rounded-md px-5 py-2.5 transition-colors"
            >
              <ArrowLeft size={15} />
              Back to All Services
            </Link>
          </div>
        </section>
      </>
    )
  }

  const processSteps = fallbackStatic?.processSteps ?? []

  return (
    <>
      <PageBanner eyebrow="Our Services" title={service.title} />

      {/* Service Overview */}
      <section className="bg-[#fbf9f5] py-16 md:py-20">
        <div className="max-w-[1140px] mx-auto px-6">
          <Link
            to="/services"
            className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#4e5460] hover:text-[#775a19] mb-8 transition-colors"
          >
            <ArrowLeft size={14} />
            All Services
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-10 lg:gap-14 items-center">
            <div>
              <div className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.14em] uppercase text-[#775a19] mb-3">
                <span className="inline-block w-4 h-px bg-[#775a19]" />
                The Service
              </div>
              <h2 className="font-serif text-[28px] lg:text-[36px] font-semibold text-[#1b2333] leading-[1.18] mb-4">
                {service.title}
              </h2>
              <p className="text-[15px] text-[#4e5460] leading-[1.75] mb-7 whitespace-pre-line">
                {service.description}
              </p>

              <Link
                to={`/contact?service=${encodeURIComponent(service.title)}`}
                className="inline-flex items-center justify-center bg-[#775a19] hover:bg-[#624913] text-white text-[13.5px] font-medium rounded-md px-6 py-3 transition-colors"
              >
                Book This Service
              </Link>
            </div>

            <div className="rounded-[14px] overflow-hidden border border-[#e8e4dc] bg-white aspect-[4/3]">
              <img
                src={service.image}
                alt={service.imageAlt}
                className="w-full h-full object-cover block"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Process & Care Standard */}
      <section className="bg-[#f5f3ef] py-16 md:py-20">
        <div className="max-w-[1140px] mx-auto px-6">
          {processSteps.length > 0 && (
            <>
              <div className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.14em] uppercase text-[#775a19] mb-2">
                <span className="inline-block w-4 h-px bg-[#775a19]" />
                How We Work
              </div>
              <h2 className="font-serif text-[26px] lg:text-[32px] font-semibold text-[#1b2333] mb-8">
                Our Process
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 mb-8">
                {processSteps.map((step) => (
                  <div key={step.step} className="border-t border-[#775a19]/40 pt-4">
                    <span className="block text-[11px] font-semibold tracking-[0.12em] text-[#775a19] mb-1.5">
                      {step.step}
                    </span>
                    <h3 className="font-sans text-[14.5px] font-semibold text-[#1b2333] mb-1">
                      {step.title}
                    </h3>
                    <p className="text-[13px] text-[#4e5460] leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>
            </>
          )}

          {service.goodToKnow && (
            <div className="bg-white border border-[#e8e4dc] rounded-[10px] p-5 md:p-6 mb-8 flex items-start gap-3.5 shadow-[0_2px_12px_rgba(27,35,51,0.03)]">
              <Info size={18} className="text-[#775a19] shrink-0 mt-0.5" />
              <div>
                <div className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#1b2333] mb-1">
                  Good to Know
                </div>
                <p className="text-[13.5px] text-[#4e5460] leading-relaxed">{service.goodToKnow}</p>
              </div>
            </div>
          )}

          {service.whatToExpect.length > 0 && (
            <div>
              <div className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#775a19] mb-3">
                What to Expect
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {service.whatToExpect.map((item) => (
                  <div
                    key={item}
                    className="bg-white border border-[#e8e4dc] rounded-md px-4 py-3 flex items-center gap-2.5 text-[13.5px] font-medium text-[#1b2333]"
                  >
                    <CheckCircle2 size={15} className="text-[#775a19] shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <CtaBanner serviceTitle={service.title} />
    </>
  )
}
