import cheeLogo from '../assets/chee-logo.png'

export function BrandLogo({
  variant = 'light',
  subtitle,
  size = 'md',
}: {
  variant?: 'light' | 'dark'
  subtitle?: string
  size?: 'sm' | 'md'
}) {
  const isDark = variant === 'dark'
  const heightClass = size === 'sm' ? 'h-9' : 'h-11'

  return (
    <span className="inline-flex items-center gap-3">
      <img
        src={cheeLogo}
        alt="Chee Luxury Garment Care"
        className={`${heightClass} w-auto object-contain select-none`}
      />
      {subtitle && (
        <span
          className={`hidden sm:inline-block border-l pl-2.5 text-[10px] font-semibold tracking-[0.12em] uppercase ${
            isDark
              ? 'border-white/15 text-[#b59449]'
              : 'border-[#e8e4dc] text-[#775a19]'
          }`}
        >
          {subtitle}
        </span>
      )}
    </span>
  )
}

export function BrandLogoCard() {
  return (
    <div className="mx-auto mb-4 flex justify-center">
      <img
        src={cheeLogo}
        alt="Chee Luxury Garment Care"
        className="h-14 w-auto object-contain select-none"
      />
    </div>
  )
}
