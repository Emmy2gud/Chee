import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { CtaBanner, PageBanner } from '../components/Layout'
import { PickupForm } from '../components/PickupForm'
import { useSettings } from '../context/SettingsContext'

export function Contact() {
  const [searchParams] = useSearchParams()
  const initialService = searchParams.get('service') ?? ''
  const [selectedService, setSelectedService] = useState(initialService)
  const { settings } = useSettings()
  const whatsappNumber = String(settings.whatsapp || '23470620257107').replace(/\D/g, '')

  return (
    <>
      <PageBanner
        eyebrow="Contact Us"
        title="Contact &amp; Book a Pickup"
        subtitle="Schedule a doorstep collection or reach our hospitality concierge for tailored garment requests."
      />

      <section className="bg-[#fbf9f5] py-16 md:py-20">
        <div className="max-w-[1140px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-[1.45fr_0.95fr] gap-8 items-start">
          {/* Working Pickup Form */}
          <div className="[&_.booking-card]:mt-0 [&_.booking-card]:max-w-none">
            <PickupForm
              selectedService={selectedService}
              onServiceChange={setSelectedService}
            />
          </div>

          {/* Right Info Cards */}
          <div className="space-y-5">
            <div className="bg-[#f5f3ef] border border-[#e8e4dc] rounded-[12px] p-7">
              <div className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#775a19] mb-4">
                Concierge Details
              </div>
              <ul className="space-y-4 text-[13.5px] text-[#4e5460]">
                <li className="flex items-start gap-3">
                  <Phone size={16} className="text-[#775a19] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-[#1b2333]">Phone &amp; WhatsApp</div>
                    <div>{String(settings.phone || '+234 706 202 57107')}</div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail size={16} className="text-[#775a19] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-[#1b2333]">Email</div>
                    <div>{String(settings.email || 'concierge@cheecare.com')}</div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Clock size={16} className="text-[#775a19] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-[#1b2333]">Service Hours</div>
                    <div>{String(settings.hours_weekday || 'Mon – Sat: 8:00 AM – 8:00 PM')}</div>
                    <div>{String(settings.hours_weekend || 'Sunday: 10:00 AM – 4:00 PM')}</div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin size={16} className="text-[#775a19] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-[#1b2333]">Service Area</div>
                    <div>{String(settings.service_area || 'Doorstep Pickup & Delivery Across Metro Neighborhoods')}</div>
                  </div>
                </li>
              </ul>
            </div>

            <div className="bg-[#f5f3ef] border border-[#e8e4dc] rounded-[12px] p-7 text-center">
              <span className="w-10 h-10 rounded-full bg-[#775a19]/10 text-[#775a19] inline-flex items-center justify-center mb-3">
                <MessageCircle size={18} />
              </span>
              <h3 className="font-serif text-[19px] font-semibold text-[#1b2333] mb-1.5">
                Prefer Instant Booking?
              </h3>
              <p className="text-[13px] text-[#4e5460] leading-relaxed mb-4">
                Message our concierge directly on WhatsApp for quick pickup scheduling or urgent
                garment inquiries.
              </p>
              <a
                href={`https://wa.me/${whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white text-[13px] font-medium rounded-md px-5 py-2.5 transition-colors"
              >
                <MessageCircle size={15} />
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  )
}

