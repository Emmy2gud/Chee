
import { useState } from 'react'
import {
  ArrowRight,
  Award,
  Calendar,
  Check,
  Clock,
  Droplets,
  Eye,
  Gem,
  Headphones,
  Heart,
  Home,
  Leaf,
  Menu,
  Package,
  Search,
  Shield,
  Shirt,
  Sparkles,
  Truck,
  Wind,
  X,
} from 'lucide-react'
import {
  COMMITMENTS,
  EXPERIENCE_ITEMS,
  SERVICES,
  VALUES,
  type CommitmentItem,
  type ExperienceItem,
  type ServiceItem,
  type ValueItem,
} from './data/landingData'
import { PickupForm } from './components/PickupForm'
import heroImg from './assets/hero-garment-care.jpg'
import aboutImg from './assets/about-craftsmanship.jpg'
import pressingImg from './assets/service-pressing.jpg'
import packagingImg from './assets/service-packaging.jpg'
import deliveryImg from './assets/delivery-concierge.jpg'

function renderValueIcon(icon: ValueItem['icon']) {
  const props = { size: 15 }
  switch (icon) {
    case 'award':
      return <Award {...props} />
    case 'shield':
      return <Shield {...props} />
    case 'heart':
      return <Heart {...props} />
    case 'leaf':
      return <Leaf {...props} />
    case 'sparkles':
      return <Sparkles {...props} />
  }
}

function renderServiceIcon(icon: ServiceItem['icon']) {
  const props = { size: 18 }
  switch (icon) {
    case 'shirt':
      return <Shirt {...props} />
    case 'sparkles':
      return <Sparkles {...props} />
    case 'wind':
      return <Wind {...props} />
    case 'gem':
      return <Gem {...props} />
    case 'droplets':
      return <Droplets {...props} />
    case 'home':
      return <Home {...props} />
    case 'shield':
      return <Shield {...props} />
    case 'truck':
      return <Truck {...props} />
  }
}

function renderExperienceIcon(icon: ExperienceItem['icon']) {
  const props = { size: 15 }
  switch (icon) {
    case 'calendar':
      return <Calendar {...props} />
    case 'search':
      return <Search {...props} />
    case 'droplets':
      return <Droplets {...props} />
    case 'check':
      return <Check {...props} />
    case 'package':
      return <Package {...props} />
    case 'clock':
      return <Clock {...props} />
    case 'headphones':
      return <Headphones {...props} />
  }
}

function renderCommitmentIcon(icon: CommitmentItem['icon']) {
  const props = { size: 16 }
  switch (icon) {
    case 'heart':
      return <Heart {...props} />
    case 'sparkles':
      return <Sparkles {...props} />
    case 'eye':
      return <Eye {...props} />
    case 'award':
      return <Award {...props} />
    case 'truck':
      return <Truck {...props} />
  }
}

const CURRENT_YEAR = new Date().getFullYear()

function App() {
  const [selectedService, setSelectedService] = useState('')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  function handleBookService(serviceTitle: string) {
    setSelectedService(serviceTitle)
    const bookingEl = document.getElementById('book-pickup')
    if (bookingEl) {
      bookingEl.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div id="top">
      {/* Header */}
      <header className="site-header">
        <div className="container header-inner">
          <a href="#top" className="brand">
            <span className="brand-mark" aria-hidden="true">
              C
            </span>
            <span className="brand-text">
              <span className="brand-name">CHEE</span>
              <span className="brand-tagline">Garment Care &amp; Hospitality</span>
            </span>
          </a>

          <nav className="nav-links" aria-label="Primary Navigation">
            <a href="#about">About</a>
            <a href="#foundation">Values</a>
            <a href="#services">Services</a>
            <a href="#experience">Experience</a>
            <a href="#delivery">Pickups</a>
          </nav>

          <a href="#book-pickup" className="btn btn-primary header-cta">
            Book a Pickup
          </a>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileMenuOpen((open) => !open)}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="mobile-drawer">
            <a href="#about" onClick={() => setMobileMenuOpen(false)}>
              About
            </a>
            <a href="#foundation" onClick={() => setMobileMenuOpen(false)}>
              Values
            </a>
            <a href="#services" onClick={() => setMobileMenuOpen(false)}>
              Services
            </a>
            <a href="#experience" onClick={() => setMobileMenuOpen(false)}>
              Experience
            </a>
            <a href="#delivery" onClick={() => setMobileMenuOpen(false)}>
              Pickups
            </a>
            <a
              href="#book-pickup"
              className="btn btn-primary"
              onClick={() => setMobileMenuOpen(false)}
            >
              Book a Pickup
            </a>
          </div>
        )}
      </header>

      <main>
        {/* Hero Section */}
        <section className="hero-section">
          <div className="container hero-grid">
            <div>
              <div className="eyebrow">Luxury Garment Care</div>
              <h1 className="hero-title">
                Redefining Garment Care Through Excellence and Hospitality.
              </h1>
              <p className="hero-subtitle">
                Thoughtful, bespoke garment care crafted with precision, warm hospitality, and
                deep respect for every fabric in your wardrobe.
              </p>

              <div className="hero-actions">
                <a href="#book-pickup" className="btn btn-primary">
                  Book a Pickup
                </a>
                <a href="#services" className="btn btn-outline">
                  Explore Services
                </a>
              </div>

              <div className="hero-trust">
                <span className="hero-trust-item">
                  <Truck size={15} />
                  Doorstep Pickup
                </span>
                <span className="hero-trust-item">
                  <Sparkles size={15} />
                  Expert Fabric Care
                </span>
                <span className="hero-trust-item">
                  <Package size={15} />
                  Curated Packaging
                </span>
              </div>
            </div>

            <div className="visual-frame hero-visual">
              <img
                src={heroImg}
                alt="Tailored shirts and navy blazer hanging on wooden hangers in Chee's sunlit garment care studio"
              />
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="about-section">
          <div className="container about-grid">
            <div className="visual-frame visual-frame-white about-visual">
              <img
                src={aboutImg}
                alt="Garment care specialist inspecting and brushing a cream cashmere coat on a linen table"
              />
            </div>

            <div>
              <div className="eyebrow">About Us</div>
              <h2 className="section-title">More Than Washing, Drying, and Pressing.</h2>
              <div className="about-paragraphs">
                <p>
                  At Chee, garment care is an intentional craft. Every piece that enters our
                  studio is evaluated for its fiber composition, construction, and finish before a
                  single drop of water or solvent touches it.
                </p>
                <p>
                  We believe your wardrobe deserves more than rushed, automated processing. Our
                  specialists combine modern textile science with unhurried hand-finishing to
                  preserve color vibrancy, natural drape, and structural longevity.
                </p>
                <p>
                  From crisp everyday shirting to delicate eveningwear and fine household linens,
                  we tailor every treatment to the unique character of the fabric.
                </p>
                <p>
                  Equally important is how the service feels to you. Clear communication, punctual
                  collection, and thoughtful packaging turn a routine errand into a calm, reliable
                  hospitality experience.
                </p>
                <p>
                  Because when your garments are cared for properly, you step out with effortless
                  confidence every single day.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Mission, Vision & Values */}
        <section id="foundation" className="foundation-section">
          <div className="container">
            <div className="text-center">
              <div className="eyebrow">Our Foundation</div>
              <h2 className="section-title">Mission, Vision &amp; Values</h2>
            </div>

            <div className="mv-grid">
              <div className="mission-card">
                <div className="eyebrow eyebrow-light">Our Mission</div>
                <p>
                  To elevate everyday garment care into a refined hospitality experience—combining
                  gentle, fabric-first techniques, meticulous finishing, and dependable doorstep
                  convenience for every client we serve.
                </p>
              </div>

              <div className="vision-card">
                <div className="eyebrow">Our Vision</div>
                <p>
                  To be the most trusted name in bespoke wardrobe and linen care, known for
                  extending the life of cherished garments while setting a warm, uncompromising
                  standard of service.
                </p>
              </div>
            </div>

            <div className="values-grid">
              {VALUES.map((val) => (
                <div key={val.title} className="value-card">
                  <div className="value-card-header">
                    <span className="icon-badge">{renderValueIcon(val.icon)}</span>
                    <h3>{val.title}</h3>
                  </div>
                  <p>{val.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="services-section">
          <div className="container">
            <div className="text-center">
              <div className="eyebrow">Our Services</div>
              <h2 className="section-title">Thoughtful Care for Every Garment.</h2>
              <p className="section-subtitle">
                From everyday essentials to delicate couture, every piece receives tailored
                treatment, careful stain attention, and meticulous finishing.
              </p>
            </div>

            <div className="services-grid">
              {SERVICES.map((service) => (
                <article key={service.id} className="service-card">
                  <div>
                    <span className="icon-badge">{renderServiceIcon(service.icon)}</span>
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                  </div>
                  <button
                    type="button"
                    className="service-link"
                    onClick={() => handleBookService(service.title)}
                  >
                    Book This Service <ArrowRight size={13} />
                  </button>
                </article>
              ))}
            </div>

            <div className="showcase-grid">
              <div className="showcase-card">
                <div className="visual-frame visual-frame-white showcase-visual">
                  <img
                    src={pressingImg}
                    alt="Precision hand-steaming of a tailored wool lapel and dress shirt"
                  />
                </div>
                <div className="showcase-caption">
                  Precision hand-steaming and pressing for crisp, structured tailoring.
                </div>
              </div>

              <div className="showcase-card">
                <div className="visual-frame visual-frame-white showcase-visual">
                  <img
                    src={packagingImg}
                    alt="Breathable cream cotton garment covers with navy piping ready for wardrobe storage"
                  />
                </div>
                <div className="showcase-caption">
                  Breathable garment covers and curated folding ready for your wardrobe.
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Experience Section */}
        <section id="experience" className="experience-section">
          <div className="container">
            <div className="eyebrow">The Experience</div>
            <h2 className="section-title">More Than a Service. An Experience in Care.</h2>
            <p className="section-subtitle">
              Every touchpoint is designed for calm, clarity, and confidence—from the moment you
              schedule a pickup to the moment your garments return.
            </p>

            <div className="experience-row-4">
              {EXPERIENCE_ITEMS.slice(0, 4).map((item) => (
                <div key={item.title} className="exp-card">
                  <span className="icon-badge">{renderExperienceIcon(item.icon)}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              ))}
            </div>

            <div className="experience-row-3">
              {EXPERIENCE_ITEMS.slice(4).map((item) => (
                <div key={item.title} className="exp-card">
                  <span className="icon-badge">{renderExperienceIcon(item.icon)}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Five Commitments Section */}
        <section id="commitments" className="commitments-section">
          <div className="container">
            <div className="eyebrow eyebrow-light">Our Promise</div>
            <h2 className="section-title">Five Commitments. One Exceptional Standard.</h2>
            <p className="section-subtitle">
              Every garment we care for is guided by five non-negotiable standards.
            </p>

            <div className="commitments-grid">
              {COMMITMENTS.map((item) => (
                <div key={item.title} className="commitment-item">
                  <div className="commitment-icon">{renderCommitmentIcon(item.icon)}</div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pickup & Delivery Section */}
        <section id="delivery" className="delivery-section">
          <div className="container delivery-grid">
            <div>
              <div className="eyebrow">Doorstep Convenience</div>
              <h2 className="section-title">Luxury Care, Delivered to Your Door.</h2>
              <div className="delivery-copy">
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

              <div className="delivery-pills">
                <div className="delivery-pill">
                  <div className="delivery-pill-title">
                    <Truck size={13} />
                    Same-Day Pickup
                  </div>
                  <div className="delivery-pill-sub">Available on early requests</div>
                </div>
                <div className="delivery-pill">
                  <div className="delivery-pill-title">
                    <Clock size={13} />
                    Flexible Windows
                  </div>
                  <div className="delivery-pill-sub">Morning, afternoon &amp; eve</div>
                </div>
                <div className="delivery-pill">
                  <div className="delivery-pill-title">
                    <Check size={13} />
                    Live Updates
                  </div>
                  <div className="delivery-pill-sub">SMS &amp; WhatsApp alerts</div>
                </div>
              </div>

              <a href="#book-pickup" className="btn btn-primary">
                Schedule Pickup
              </a>
            </div>

            <div className="visual-frame visual-frame-white delivery-visual">
              <img
                src={deliveryImg}
                alt="Freshly pressed garments in breathable cotton bags on an entryway bench ready for doorstep delivery"
              />
            </div>
          </div>
        </section>

        {/* Book a Pickup Section */}
        <section id="book-pickup" className="booking-section">
          <div className="container">
            <div className="text-center">
              <div className="eyebrow">Reserve Your Service</div>
              <h2 className="section-title">Book a Pickup</h2>
              <p className="section-subtitle">
                Complete the form below to schedule your doorstep collection. Our concierge team
                will confirm your pickup window shortly.
              </p>
            </div>

            <PickupForm
              selectedService={selectedService}
              onServiceChange={setSelectedService}
            />
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <a href="#top" className="brand">
                <span className="brand-mark" aria-hidden="true">
                  C
                </span>
                <span className="brand-text">
                  <span className="brand-name" style={{ color: '#f8f6f2' }}>
                    CHEE
                  </span>
                  <span className="brand-tagline">Garment Care &amp; Hospitality</span>
                </span>
              </a>
              <p className="footer-brand-desc">
                Thoughtful garment care, precision pressing, and warm doorstep hospitality for
                every piece in your wardrobe.
              </p>
            </div>

            <div>
              <div className="footer-heading">Company</div>
              <ul className="footer-list">
                <li>
                  <a href="#about">About Us</a>
                </li>
                <li>
                  <a href="#foundation">Mission &amp; Vision</a>
                </li>
                <li>
                  <a href="#services">Services</a>
                </li>
                <li>
                  <a href="#experience">The Experience</a>
                </li>
                <li>
                  <a href="#commitments">Our Commitments</a>
                </li>
                <li>
                  <a href="#book-pickup">Book a Pickup</a>
                </li>
              </ul>
            </div>

            <div>
              <div className="footer-heading">Service Hours</div>
              <ul className="footer-list">
                <li>Monday – Saturday: 8:00 AM – 8:00 PM</li>
                <li>Sunday: 10:00 AM – 4:00 PM</li>
              </ul>
            </div>

            <div>
              <div className="footer-heading">Contact Us</div>
              <ul className="footer-list">
                <li>Concierge: +1 (555) 234-5678</li>
                <li>concierge@cheecare.com</li>
                <li>Doorstep Pickup &amp; Delivery Service</li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <span>&copy; {CURRENT_YEAR} Chee Garment Care. All rights reserved.</span>
            <div className="footer-legal">
              <a href="#book-pickup">Privacy Policy</a>
              <a href="#book-pickup">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
