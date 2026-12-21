import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { usePublicServices } from '../hooks/usePublicServices'
import { CtaBanner, PageBanner } from '../components/Layout'
import { renderServiceIcon } from '../components/ServiceIcons'

export function Services() {
  const { services } = usePublicServices()

  return (
    <>
      <PageBanner
        eyebrow="Our Services"
        title="Our Services"
        subtitle="Tailored garment care, precision pressing, and concierge delivery for every fabric in your wardrobe."
      />

      <section className="bg-[#fbf9f5] py-16 md:py-20">
        <div className="max-w-[1140px] mx-auto px-6">
          <div className="mb-10">
            <div className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.14em] uppercase text-[#775a19] mb-2">
              <span className="inline-block w-4 h-px bg-[#775a19]" />
              Complete Care Menu
            </div>
            <h2 className="font-serif text-[28px] lg:text-[36px] font-semibold text-[#1b2333] mb-2">
              Thoughtful Care for Every Garment.
            </h2>
            <p className="text-[15px] text-[#4e5460] max-w-xl leading-relaxed">
              Select any service below to explore our process, care standards, and ideal garments.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((service) => (
              <article
                key={service.id}
                className="bg-white border border-[#e8e4dc] hover:border-[#775a19]/40 rounded-[12px] overflow-hidden shadow-[0_2px_12px_rgba(27,35,51,0.04)] flex flex-col justify-between transition-all hover:-translate-y-0.5"
              >
                <div>
                  <Link to={`/services/${service.slug}`} className="block aspect-[16/10] bg-[#f4f3ef]">
                    <img
                      src={service.image}
                      alt={service.imageAlt}
                      className="w-full h-full object-cover block"
                    />
                  </Link>
                  <div className="p-6 pb-4">
                    <div className="flex items-center gap-2.5 mb-2.5">
                      <span className="w-8 h-8 rounded-md bg-[#775a19]/10 text-[#775a19] inline-flex items-center justify-center shrink-0">
                        {renderServiceIcon(service.icon)}
                      </span>
                      <h3 className="font-serif text-[20px] font-semibold text-[#1b2333]">
                        {service.title}
                      </h3>
                    </div>
                    <p className="text-[13.5px] text-[#4e5460] leading-relaxed">
                      {service.shortDescription}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-3 border-t border-[#efece6] flex items-center justify-between gap-4">
                  <Link
                    to={`/services/${service.slug}`}
                    className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#775a19] hover:underline"
                  >
                    Explore Service <ArrowRight size={14} />
                  </Link>
                  <Link
                    to={`/contact?service=${encodeURIComponent(service.title)}`}
                    className="text-[12.5px] font-medium text-[#4e5460] hover:text-[#1b2333]"
                  >
                    Book Pickup
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  )
}

