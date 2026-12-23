import cheeLogo from '../assets/chee-logo.jpg'

export function BrandLogo({
  variant = 'light',
  subtitle = 'Garment Care & Hospitality',
  size = 'md',
}: {
  variant?: 'light' | 'dark'
  subtitle?: string
  size?: 'sm' | 'md'
}) {
  const isDark = variant === 'dark'
  const imgSize = size === 'sm' ? 'h-9 w-14' : 'h-10 w-16'

  return (
    <span className="inline-flex items-center gap-2.5">
      <span
        className={`${imgSize} rounded-[7px] overflow-hidden shrink-0 inline-flex items-center justify-center border ${
          isDark
            ? 'border-[#b59449]/40 bg-[#fbf9f5] shadow-sm'
            : 'border-[#e8e4dc] bg-[#fbf9f5] shadow-[0_1px_4px_rgba(27,35,51,0.06)]'
        }`}
      >
        <img
          src={cheeLogo}
          alt="Chee Luxury Garment Care"
          className="w-full h-full object-cover object-center"
        />
      </span>
      <span className="flex flex-col leading-[1.15]">
        <span
          className={`font-serif text-[16px] font-bold tracking-[0.04em] ${
            isDark ? 'text-[#f8f6f2]' : 'text-[#1b2333]'
          }`}
        >
          CHEE
        </span>
        <span
          className={`text-[10px] tracking-[0.1em] uppercase ${
            isDark ? 'text-[#b59449]' : 'text-[#775a19]'
          }`}
        >
          {subtitle}
        </span>
      </span>
    </span>
  )
}

export function BrandLogoCard() {
  return (
    <div className="mx-auto mb-3 w-36 h-20 rounded-[10px] overflow-hidden border border-[#e8e4dc] bg-[#fbf9f5] shadow-[0_2px_10px_rgba(27,35,51,0.06)]">
      <img
        src={cheeLogo}
        alt="Chee Luxury Garment Care"
        className="w-full h-full object-cover object-center"
      />
    </div>
  )
}

