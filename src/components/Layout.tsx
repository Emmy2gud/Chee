import { useState, type ReactNode } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { useSettings } from '../context/SettingsContext'

const CURRENT_YEAR = new Date().getFullYear()

export function PageBanner({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string
  title: string
  subtitle?: string
}) {
  return (
    <section className="bg-[#1b2333] text-[#f8f6f2] py-16 md:py-20">
      <div className="max-w-[1140px] mx-auto px-6">
        <div className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.14em] uppercase text-[#b59449] mb-3">
          <span className="inline-block w-4 h-px bg-[#b59449]" />
          {eyebrow}
        </div>
        <h1 className="font-serif text-3xl md:text-[42px] font-semibold leading-tight text-[#f8f6f2] mb-3">
          {title}
        </h1>
        {subtitle && (
          <p className="text-[15px] text-[#a6adba] max-w-xl leading-relaxed">{subtitle}</p>
        )}
      </div>
    </section>
  )
}

export function CtaBanner({ serviceTitle }: { serviceTitle?: string }) {
  const target = serviceTitle
    ? `/contact?service=${encodeURIComponent(serviceTitle)}`
    : '/contact'

  return (
    <section className="bg-[#f5f3ef] border-t border-[#efece6] py-16 md:py-20">
      <div className="max-w-[1140px] mx-auto px-6 text-center">
        <div className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.14em] uppercase text-[#775a19] mb-3">
          <span className="inline-block w-4 h-px bg-[#775a19]" />
          Doorstep Concierge
        </div>
        <h2 className="font-serif text-2xl md:text-[34px] font-semibold text-[#1b2333] mb-3">
          Ready to Experience Elevated Garment Care?
        </h2>
        <p className="text-[15px] text-[#4e5460] max-w-lg mx-auto mb-7">
          Schedule a pickup in under a minute and let our hospitality team take care of the rest.
        </p>
        <Link
          to={target}
          className="inline-flex items-center justify-center bg-[#775a19] hover:bg-[#624913] text-white text-sm font-medium rounded-md px-6 py-3 transition-colors"
        >
          Book a Pickup
        </Link>
      </div>
    </section>
  )
}

export function Layout({ children }: { children: ReactNode }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { settings } = useSettings()

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `text-[13.5px] font-medium transition-colors ${
      isActive ? 'text-[#775a19]' : 'text-[#4e5460] hover:text-[#775a19]'
    }`

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#fbf9f5]">
      <header className="sticky top-0 z-50 bg-[#fbf9f5]/95 backdrop-blur-md border-b border-[#efece6]">
        <div className="max-w-[1140px] mx-auto px-6 h-[72px] flex items-center justify-between gap-6">
          <Link to="/" className="inline-flex items-center gap-2.5">
            <span
              className="w-[34px] h-[34px] rounded-[7px] bg-[#1b2333] text-[#b59449] inline-flex items-center justify-center font-serif text-[17px] font-bold shrink-0"
              aria-hidden="true"
            >
              C
            </span>
            <span className="flex flex-col leading-[1.15]">
              <span className="font-serif text-[16px] font-bold tracking-[0.04em] text-[#1b2333]">
                CHEE
              </span>
              <span className="text-[10px] tracking-[0.1em] uppercase text-[#775a19]">
                Garment Care &amp; Hospitality
              </span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-7" aria-label="Primary Navigation">
            <NavLink to="/" end className={navLinkClass}>
              Home
            </NavLink>
            <NavLink to="/about" className={navLinkClass}>
              About
            </NavLink>
            <NavLink to="/services" className={navLinkClass}>
              Services
            </NavLink>
            <NavLink to="/blog" className={navLinkClass}>
              Journal
            </NavLink>
            <NavLink to="/contact" className={navLinkClass}>
              Contact
            </NavLink>
          </nav>

          <Link
            to="/contact"
            className="hidden md:inline-flex items-center justify-center bg-[#775a19] hover:bg-[#624913] text-white text-[13.5px] font-medium rounded-md px-5 py-2.5 transition-colors"
          >
            Book a Pickup
          </Link>

          <button
            type="button"
            className="md:hidden inline-flex items-center justify-center border border-[#e8e4dc] rounded-md p-1.5 text-[#1b2333] cursor-pointer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileMenuOpen((open) => !open)}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden flex flex-col gap-3.5 px-6 pt-4 pb-6 bg-[#fbf9f5] border-b border-[#e8e4dc]">
            <NavLink to="/" end className={navLinkClass} onClick={() => setMobileMenuOpen(false)}>
              Home
            </NavLink>
            <NavLink to="/about" className={navLinkClass} onClick={() => setMobileMenuOpen(false)}>
              About
            </NavLink>
            <NavLink
              to="/services"
              className={navLinkClass}
              onClick={() => setMobileMenuOpen(false)}
            >
              Services
            </NavLink>
            <NavLink
              to="/blog"
              className={navLinkClass}
              onClick={() => setMobileMenuOpen(false)}
            >
              Journal
            </NavLink>
            <NavLink
              to="/contact"
              className={navLinkClass}
              onClick={() => setMobileMenuOpen(false)}
            >
              Contact
            </NavLink>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center bg-[#775a19] hover:bg-[#624913] text-white text-[13.5px] font-medium rounded-md px-5 py-2.5 transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Book a Pickup
            </Link>
          </div>
        )}
      </header>

      <main className="flex-1">{children}</main>

      <footer className="bg-[#1b2333] text-[#f8f6f2] pt-16 pb-7">
        <div className="max-w-[1140px] mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.1fr] gap-10 pb-11 border-b border-white/12">
            <div>
              <Link to="/" className="inline-flex items-center gap-2.5">
                <span
                  className="w-[34px] h-[34px] rounded-[7px] bg-[#232d40] text-[#b59449] inline-flex items-center justify-center font-serif text-[17px] font-bold shrink-0"
                  aria-hidden="true"
                >
                  C
                </span>
                <span className="flex flex-col leading-[1.15]">
                  <span className="font-serif text-[16px] font-bold tracking-[0.04em] text-[#f8f6f2]">
                    CHEE
                  </span>
                  <span className="text-[10px] tracking-[0.1em] uppercase text-[#b59449]">
                    Garment Care &amp; Hospitality
                  </span>
                </span>
              </Link>
              <p className="mt-3.5 text-[13px] text-[#a6adba] max-w-[240px] leading-relaxed">
                Thoughtful garment care, precision pressing, and warm doorstep hospitality for
                every piece in your wardrobe.
              </p>
            </div>

            <div>
              <div className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#b59449] mb-4">
                Company
              </div>
              <ul className="space-y-2.5 text-[13px] text-[#a6adba]">
                <li>
                  <Link to="/" className="hover:text-white transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="hover:text-white transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link to="/services" className="hover:text-white transition-colors">
                    Services
                  </Link>
                </li>
                <li>
                  <Link to="/blog" className="hover:text-white transition-colors">
                    Journal
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-white transition-colors">
                    Book a Pickup
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <div className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#b59449] mb-4">
                Service Hours
              </div>
              <ul className="space-y-2.5 text-[13px] text-[#a6adba]">
                <li>{String(settings.hours_weekday || 'Monday – Saturday: 8:00 AM – 8:00 PM')}</li>
                <li>{String(settings.hours_weekend || 'Sunday: 10:00 AM – 4:00 PM')}</li>
              </ul>
            </div>

            <div>
              <div className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#b59449] mb-4">
                Contact Us
              </div>
              <ul className="space-y-2.5 text-[13px] text-[#a6adba]">
                <li>Concierge: {String(settings.phone || '+234 706 202 57107')}</li>
                <li>{String(settings.email || 'concierge@cheecare.com')}</li>
                <li>{String(settings.service_area || 'Doorstep Pickup & Delivery Service')}</li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-5 text-[12px] text-[#a6adba]">
            <span>&copy; {CURRENT_YEAR} Chee Garment Care. All rights reserved.</span>
            <div className="flex gap-4">
              <Link to="/admin/login" className="hover:text-white transition-colors">
                Admin Portal
              </Link>
              <Link to="/contact" className="hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link to="/contact" className="hover:text-white transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

