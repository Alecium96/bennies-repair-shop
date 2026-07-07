interface LogoProps {
  className?: string
  showText?: boolean
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'hero'
  layout?: 'inline' | 'stacked'
}

const sizes = {
  sm: { icon: 40, line: 'text-lg', shop: 'text-base', tagline: 'text-[9px]' },
  md: { icon: 48, line: 'text-xl', shop: 'text-lg', tagline: 'text-[10px]' },
  lg: { icon: 60, line: 'text-2xl', shop: 'text-xl', tagline: 'text-xs' },
  xl: { icon: 80, line: 'text-3xl', shop: 'text-2xl', tagline: 'text-xs' },
  hero: {
    icon: 200,
    line: 'text-[4.5rem] sm:text-[5.625rem] md:text-[6.75rem] lg:text-[9rem]',
    shop: 'text-[3.375rem] sm:text-[4.5rem] md:text-[5.625rem] lg:text-[6.75rem]',
    tagline: 'text-base sm:text-lg',
  },
}

function LogoIcon({ size, className = '' }: { size: number; className?: string }) {
  return (
    <img
      src="/logo.png"
      alt="Bennies Repair Shop logo"
      width={size}
      height={size}
      draggable={false}
      className={`shrink-0 object-contain ${className}`}
    />
  )
}

function LogoText({
  line,
  shop,
  tagline,
  centered = false,
  showTagline = false,
}: {
  line: string
  shop: string
  tagline: string
  centered?: boolean
  showTagline?: boolean
}) {
  return (
    <div className={`flex flex-col items-center ${centered ? 'text-center' : 'text-center'}`}>
      <span className={`whitespace-nowrap font-bold tracking-tight leading-none ${line}`}>
        <span className="gradient-text">Bennies</span>
        <span className="text-slate-100"> Repair</span>
      </span>
      <span className={`mt-1 font-bold tracking-tight leading-none gradient-text ${shop}`}>
        Shop
      </span>
      {showTagline && (
        <span className={`mt-3 uppercase tracking-[0.3em] text-muted font-medium ${tagline}`}>
          Automotive Experts
        </span>
      )}
    </div>
  )
}

export function Logo({
  className = '',
  showText = true,
  size = 'md',
  layout = 'inline',
}: LogoProps) {
  const { icon, line, shop, tagline } = sizes[size]
  const isStackedHero = layout === 'stacked' && size === 'hero'

  if (isStackedHero) {
    return (
      <div className={`flex w-full flex-col items-center text-center ${className}`}>
        {showText && (
          <LogoText line={line} shop={shop} tagline={tagline} centered showTagline />
        )}
        <LogoIcon size={icon} className="mt-8 sm:mt-10" />
      </div>
    )
  }

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <LogoIcon size={icon} />
      {showText && (
        <LogoText
          line={line}
          shop={shop}
          tagline={tagline}
          showTagline={size === 'lg' || size === 'xl'}
        />
      )}
    </div>
  )
}