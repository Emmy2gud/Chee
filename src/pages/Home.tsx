import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Check, Clock, Package, Sparkles, Truck } from 'lucide-react'
import { COMMITMENTS, EXPERIENCE_ITEMS, VALUES } from '../data/landingData'
import { usePublicServices } from '../hooks/usePublicServices'
import { PickupForm } from '../components/PickupForm'
import {
  renderCommitmentIcon,
  renderExperienceIcon,
  renderServiceIcon,
  renderValueIcon,
} from '../components/ServiceIcons'
import heroImg from '../assets/cleaning5.jpeg'
import aboutImg from '../assets/cleaning4.jpeg'
import pressingImg from '../assets/cleaning6.jpeg'
import packagingImg from '../assets/service-packaging.jpg'
import deliveryImg from '../assets/delivery-concierge.jpg'

export function Home() {
  const [selectedService, setSelectedService] = useState('')
  const { services } = usePublicServices()

  function handleBookService(serviceTitle: string) {
    setSelectedService(serviceTitle)
    const bookingEl = document.getElementById('book-pickup')
    if (bookingEl) {
      bookingEl.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <>
      {/* Hero Section */}
      <section className="bg-[#fbf9f5] py-16 md:py-[72px]">
        <div className="max-w-[1140px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-10 lg:gap-14 items-center">
          <div>
            <div className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.14em] uppercase text-[#775a19] mb-3">
              <span className="inline-block w-4 h-px bg-[#775a19]" />
              Luxury Garment Care
            </div>
            <h1 className="font-serif text-[34px] sm:text-[42px] lg:text-[48px] font-semibold leading-[1.12] tracking-[-0.02em] text-[#1b2333] mb-4">
              Redefining Garment Care Through Excellence and Hospitality.
            </h1>
            <p className="text-[15.5px] text-[#4e5460] max-w-[460px] mb-7 leading-relaxed">
              Thoughtful, bespoke garment care crafted with precision, warm hospitality, and deep
              respect for every fabric in your wardrobe.
            </p>

            <div className="flex flex-wrap gap-3 mb-9">
              <a
                href="#book-pickup"
                className="inline-flex items-center justify-center bg-[#775a19] hover:bg-[#624913] text-white text-[13.5px] font-medium rounded-md px-5 py-2.5 transition-colors"
              >
                Book a Pickup
              </a>
              <Link
                to="/services"
                className="inline-flex items-center justify-center border border-[#e8e4dc] hover:border-[#775a19] text-[#1b2333] hover:text-[#775a19] text-[13.5px] font-medium rounded-md px-5 py-2.5 transition-colors"
              >
                Explore Services
              </Link>
            </div>

            <div className="flex flex-wrap gap-5 pt-5 border-t border-[#e8e4dc] text-[12.5px] text-[#4e5460]">
              <span className="inline-flex items-center gap-2">
                <Truck size={15} className="text-[#775a19]" />
                Doorstep Pickup
              </span>
              <span className="inline-flex items-center gap-2">
                <Sparkles size={15} className="text-[#775a19]" />
                Expert Fabric Care
              </span>
              <span className="inline-flex items-center gap-2">
                <Package size={15} className="text-[#775a19]" />
                Curated Packaging
              </span>
            </div>
          </div>

          <div className="rounded-[14px] overflow-hidden border border-[#e8e4dc] bg-[#f4f3ef] aspect-[4/3.4]">
            <img
              src={heroImg}
              alt="Tailored shirts and navy blazer hanging on wooden hangers in Chee's sunlit garment care studio"
              className="w-full h-full object-cover block"
            />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="bg-[#f5f3ef] py-20 lg:py-[88px]">
        <div className="max-w-[1140px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-[0.92fr_1.08fr] gap-10 lg:gap-[60px] items-center">
          <div className="rounded-[14px] overflow-hidden border border-[#e8e4dc] bg-white aspect-[4/3.6]">
            <img
              src={aboutImg}
              alt="Garment care specialist inspecting and brushing a cream cashmere coat on a linen table"
              className="w-full h-full object-cover block"
            />
          </div>

          <div>
            <div className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.14em] uppercase text-[#775a19] mb-3">
              <span className="inline-block w-4 h-px bg-[#775a19]" />
              About Us
            </div>
            <h2 className="font-serif text-[28px] lg:text-[38px] font-semibold text-[#1b2333] leading-[1.18] mb-4">
              More Than Washing, Drying, and Pressing.
            </h2>
            <div className="space-y-3.5 text-[14.5px] text-[#4e5460] leading-[1.7]">
              <p>
                At Chee, garment care is an intentional craft. Every piece that enters our studio
                is evaluated for its fiber composition, construction, and finish before a single
                drop of water or solvent touches it.
              </p>
              <p>
                We believe your wardrobe deserves more than rushed, automated processing. Our
                specialists combine modern textile science with unhurried hand-finishing to
                preserve color vibrancy, natural drape, and structural longevity.
              </p>
              <p>
                From crisp everyday shirting to delicate eveningwear and fine household linens, we
                tailor every treatment to the unique character of the fabric.
              </p>
              <p>
                Equally important is how the service feels to you. Clear communication, punctual
                collection, and thoughtful packaging turn a routine errand into a calm, reliable
                hospitality experience.
              </p>
            </div>
            <Link
              to="/about"
              className="inline-flex items-center gap-1.5 mt-5 text-[13px] font-semibold text-[#775a19] hover:underline"
            >
              Read Our Story <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* Mission, Vision & Values */}
      <section id="foundation" className="bg-[#fbf9f5] py-20 lg:py-[88px]">
        <div className="max-w-[1140px] mx-auto px-6">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.14em] uppercase text-[#775a19] mb-3">
              <span className="inline-block w-4 h-px bg-[#775a19]" />
              Our Foundation
            </div>
            <h2 className="font-serif text-[28px] lg:text-[38px] font-semibold text-[#1b2333]">
              Mission, Vision &amp; Values
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-10 mb-5">
            <div className="bg-[#1b2333] text-[#f8f6f2] rounded-[10px] p-8">
              <div className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.14em] uppercase text-[#b59449] mb-3">
                <span className="inline-block w-4 h-px bg-[#b59449]" />
                Our Mission
              </div>
              <p className="text-[14.5px] leading-[1.7] text-[#f8f6f2]/88">
                To elevate everyday garment care into a refined hospitality experience—combining
                gentle, fabric-first techniques, meticulous finishing, and dependable doorstep
                convenience for every client we serve.
              </p>
            </div>

            <div className="bg-white border border-[#e8e4dc] rounded-[10px] p-8 shadow-[0_2px_12px_rgba(27,35,51,0.04)]">
              <div className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.14em] uppercase text-[#775a19] mb-3">
                <span className="inline-block w-4 h-px bg-[#775a19]" />
                Our Vision
              </div>
              <p className="text-[14.5px] leading-[1.7] text-[#4e5460]">
                To be the most trusted name in bespoke wardrobe and linen care, known for extending
                the life of cherished garments while setting a warm, uncompromising standard of
                service.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {VALUES.map((val) => (
              <div
                key={val.title}
                className="bg-white border border-[#e8e4dc] rounded-[10px] p-6 shadow-[0_2px_12px_rgba(27,35,51,0.04)]"
              >
                <div className="flex items-center gap-2.5 mb-2">
                  <span className="w-7 h-7 rounded-md bg-[#775a19]/10 text-[#775a19] inline-flex items-center justify-center shrink-0">
                    {renderValueIcon(val.icon)}
                  </span>
                  <h3 className="font-sans text-[14.5px] font-semibold text-[#1b2333]">
                    {val.title}
                  </h3>
                </div>
                <p className="text-[13px] text-[#4e5460] leading-relaxed">{val.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="bg-[#f5f3ef] py-20 lg:py-[88px]">
        <div className="max-w-[1140px] mx-auto px-6">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.14em] uppercase text-[#775a19] mb-3">
              <span className="inline-block w-4 h-px bg-[#775a19]" />
              Our Services
            </div>
            <h2 className="font-serif text-[28px] lg:text-[38px] font-semibold text-[#1b2333] mb-3">
              Thoughtful Care for Every Garment.
            </h2>
            <p className="text-[15px] text-[#4e5460] max-w-[560px] mx-auto leading-relaxed">
              From everyday essentials to delicate couture, every piece receives tailored
              treatment, careful stain attention, and meticulous finishing.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-10">
            {services.map((service) => (
              <article
                key={service.id}
                className="bg-white border border-[#e8e4dc] hover:border-[#775a19]/40 rounded-[10px] p-7 shadow-[0_2px_12px_rgba(27,35,51,0.04)] flex flex-col justify-between transition-all hover:-translate-y-0.5"
              >
                <div>
                  <span className="w-9 h-9 rounded-md bg-[#775a19]/10 text-[#775a19] inline-flex items-center justify-center mb-4">
                    {renderServiceIcon(service.icon)}
                  </span>
                  <h3 className="font-serif text-[19px] font-semibold text-[#1b2333] mb-2">
                    {service.title}
                  </h3>
                  <p className="text-[13.5px] text-[#4e5460] leading-relaxed mb-5">
                    {service.shortDescription}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-4 pt-3 border-t border-[#efece6]">
                  <Link
                    to={`/services/${service.slug}`}
                    className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#775a19] hover:underline"
                  >
                    Explore Service <ArrowRight size={13} />
                  </Link>
                  <button
                    type="button"
                    className="text-[12.5px] font-medium text-[#4e5460] hover:text-[#1b2333] cursor-pointer"
                    onClick={() => handleBookService(service.title)}
                  >
                    Book Now
                  </button>
                </div>
              </article>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-6">
            <div className="bg-white border border-[#e8e4dc] rounded-[10px] overflow-hidden shadow-[0_2px_12px_rgba(27,35,51,0.04)]">
              <div className="aspect-[16/10] border-b border-[#efece6]">
                <img
                  src={pressingImg}
                  alt="Precision hand-steaming of a tailored wool lapel and dress shirt"
                  className="w-full h-full object-cover block"
                />
              </div>
              <div className="px-5 py-3.5 text-[12.5px] text-[#4e5460]">
                Precision hand-steaming and pressing for crisp, structured tailoring.
              </div>
            </div>

            <div className="bg-white border border-[#e8e4dc] rounded-[10px] overflow-hidden shadow-[0_2px_12px_rgba(27,35,51,0.04)]">
              <div className="aspect-[16/10] border-b border-[#efece6]">
                <img
                  src={packagingImg}
                  alt="Breathable cream cotton garment covers with navy piping ready for wardrobe storage"
                  className="w-full h-full object-cover block"
                />
              </div>
              <div className="px-5 py-3.5 text-[12.5px] text-[#4e5460]">
                Breathable garment covers and curated folding ready for your wardrobe.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="bg-[#fbf9f5] py-20 lg:py-[88px]">
        <div className="max-w-[1140px] mx-auto px-6">
          <div className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.14em] uppercase text-[#775a19] mb-3">
            <span className="inline-block w-4 h-px bg-[#775a19]" />
            The Experience
          </div>
          <h2 className="font-serif text-[28px] lg:text-[38px] font-semibold text-[#1b2333] mb-3">
            More Than a Service. An Experience in Care.
          </h2>
          <p className="text-[15px] text-[#4e5460] max-w-[560px] leading-relaxed">
            Every touchpoint is designed for calm, clarity, and confidence—from the moment you
            schedule a pickup to the moment your garments return.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-9 mb-4">
            {EXPERIENCE_ITEMS.slice(0, 4).map((item) => (
              <div
                key={item.title}
                className="bg-[#f5f3ef] border border-[#e8e4dc] rounded-[10px] p-5"
              >
                <span className="w-7 h-7 rounded-md bg-[#775a19]/10 text-[#775a19] inline-flex items-center justify-center mb-3">
                  {renderExperienceIcon(item.icon)}
                </span>
                <h3 className="font-sans text-[14.5px] font-semibold text-[#1b2333] mb-1.5">
                  {item.title}
                </h3>
                <p className="text-[13px] text-[#4e5460] leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr_2fr] gap-4">
            {EXPERIENCE_ITEMS.slice(4).map((item) => (
              <div
                key={item.title}
                className="bg-[#f5f3ef] border border-[#e8e4dc] rounded-[10px] p-5"
              >
                <span className="w-7 h-7 rounded-md bg-[#775a19]/10 text-[#775a19] inline-flex items-center justify-center mb-3">
                  {renderExperienceIcon(item.icon)}
                </span>
                <h3 className="font-sans text-[14.5px] font-semibold text-[#1b2333] mb-1.5">
                  {item.title}
                </h3>
                <p className="text-[13px] text-[#4e5460] leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Five Commitments Section */}
      <section id="commitments" className="bg-[#1b2333] text-[#f8f6f2] py-20 lg:py-[88px]">
        <div className="max-w-[1140px] mx-auto px-6">
          <div className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.14em] uppercase text-[#b59449] mb-3">
            <span className="inline-block w-4 h-px bg-[#b59449]" />
            Our Promise
          </div>
          <h2 className="font-serif text-[28px] lg:text-[38px] font-semibold text-[#f8f6f2] mb-3">
            Five Commitments. One Exceptional Standard.
          </h2>
          <p className="text-[15px] text-[#a6adba] max-w-[560px] leading-relaxed">
            Every garment we care for is guided by five non-negotiable standards.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 mt-11">
            {COMMITMENTS.map((item) => (
              <div key={item.title} className="border-t border-[#b59449]/55 pt-5">
                <div className="text-[#b59449] mb-3.5">{renderCommitmentIcon(item.icon)}</div>
                <h3 className="font-serif text-[18px] font-semibold text-[#f8f6f2] mb-2">
                  {item.title}
                </h3>
                <p className="text-[13px] text-[#a6adba] leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pickup & Delivery Section */}
      <section id="delivery" className="bg-[#fbf9f5] py-20 lg:py-[88px]">
        <div className="max-w-[1140px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-10 lg:gap-14 items-center">
          <div>
            <div className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.14em] uppercase text-[#775a19] mb-3">
              <span className="inline-block w-4 h-px bg-[#775a19]" />
              Doorstep Convenience
            </div>
            <h2 className="font-serif text-[28px] lg:text-[38px] font-semibold text-[#1b2333] mb-4">
              Luxury Care, Delivered to Your Door.
            </h2>
            <div className="space-y-3.5 text-[14.5px] text-[#4e5460] mb-6">
              <p>
                Skip the errands and let our concierge team come to you. Whether it is a weekly
                household refresh or last-minute preparation for an upcoming trip, our drivers
                collect and return your garments right on schedule.
              </p>
              <p>
                Choose a morning, afternoon, or evening window that fits your routine, and track
                your order with clear updates from pickup to return.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-7">
              <div className="bg-white border border-[#e8e4dc] rounded-md p-3">
                <div className="flex items-center gap-1.5 text-[12.5px] font-semibold text-[#1b2333] mb-0.5">
                  <Truck size={13} className="text-[#775a19]" />
                  Same-Day Pickup
                </div>
                <div className="text-[11.5px] text-[#6e7480]">Available on early requests</div>
              </div>
              <div className="bg-white border border-[#e8e4dc] rounded-md p-3">
                <div className="flex items-center gap-1.5 text-[12.5px] font-semibold text-[#1b2333] mb-0.5">
                  <Clock size={13} className="text-[#775a19]" />
                  Flexible Windows
                </div>
                <div className="text-[11.5px] text-[#6e7480]">Morning, afternoon &amp; eve</div>
              </div>
              <div className="bg-white border border-[#e8e4dc] rounded-md p-3">
                <div className="flex items-center gap-1.5 text-[12.5px] font-semibold text-[#1b2333] mb-0.5">
                  <Check size={13} className="text-[#775a19]" />
                  Live Updates
                </div>
                <div className="text-[11.5px] text-[#6e7480]">SMS &amp; WhatsApp alerts</div>
              </div>
            </div>

            <a
              href="#book-pickup"
              className="inline-flex items-center justify-center bg-[#775a19] hover:bg-[#624913] text-white text-[13.5px] font-medium rounded-md px-5 py-2.5 transition-colors"
            >
              Schedule Pickup
            </a>
          </div>

          <div className="rounded-[14px] overflow-hidden border border-[#e8e4dc] bg-white aspect-[4/3.2]">
            <img
              src={deliveryImg}
              alt="Freshly pressed garments in breathable cotton bags on an entryway bench ready for doorstep delivery"
              className="w-full h-full object-cover block"
            />
          </div>
        </div>
      </section>

      {/* Book a Pickup Section */}
      <section id="book-pickup" className="bg-[#f5f3ef] py-20 lg:py-24">
        <div className="max-w-[1140px] mx-auto px-6">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.14em] uppercase text-[#775a19] mb-3">
              <span className="inline-block w-4 h-px bg-[#775a19]" />
              Reserve Your Service
            </div>
            <h2 className="font-serif text-[28px] lg:text-[38px] font-semibold text-[#1b2333] mb-3">
              Book a Pickup
            </h2>
            <p className="text-[15px] text-[#4e5460] max-w-[560px] mx-auto">
              Complete the form below to schedule your doorstep collection. Our concierge team will
              confirm your pickup window shortly.
            </p>
          </div>

          <PickupForm selectedService={selectedService} onServiceChange={setSelectedService} />
        </div>
      </section>
    </>
  )
}

