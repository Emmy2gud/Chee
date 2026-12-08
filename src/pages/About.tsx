import { VALUES } from '../data/landingData'
import { CtaBanner, PageBanner } from '../components/Layout'
import { renderValueIcon } from '../components/ServiceIcons'
import aboutImg from '../assets/about-craftsmanship.jpg'

export function About() {
  return (
    <>
      <PageBanner
        eyebrow="About Us"
        title="About CHEE"
        subtitle="Thoughtful garment care rooted in craftsmanship, fabric science, and warm hospitality."
      />

      {/* Story Section */}
      <section className="bg-[#fbf9f5] py-16 md:py-20">
        <div className="max-w-[1140px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-[0.92fr_1.08fr] gap-10 lg:gap-14 items-center">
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
              Our Craft
            </div>
            <h2 className="font-serif text-[28px] lg:text-[36px] font-semibold text-[#1b2333] leading-[1.18] mb-5">
              More Than Washing, Drying, and Pressing.
            </h2>
            <div className="space-y-4 text-[14.5px] text-[#4e5460] leading-[1.7]">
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
          </div>
        </div>
      </section>

      {/* Mission, Vision & Values */}
      <section className="bg-[#f5f3ef] py-16 md:py-20">
        <div className="max-w-[1140px] mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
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

          <div className="mb-4">
            <h3 className="font-serif text-xl font-semibold text-[#1b2333]">Our Core Values</h3>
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
                  <h4 className="font-sans text-[14.5px] font-semibold text-[#1b2333]">
                    {val.title}
                  </h4>
                </div>
                <p className="text-[13px] text-[#4e5460] leading-relaxed">{val.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  )
}

