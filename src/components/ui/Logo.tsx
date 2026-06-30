import { cn } from '../../lib/utils'

type LogoProps = {
  className?: string
  size?: 'sm' | 'md' | 'lg'
  showText?: boolean
  variant?: 'default' | 'light'
}

const sizes = {
  sm: 'h-8 w-8',
  md: 'h-10 w-10',
  lg: 'h-12 w-12',
}

export function Logo({ className, size = 'md', showText = true, variant = 'default' }: LogoProps) {
  return (
    <div className={cn('flex items-center gap-2.5', className)}>
      <svg
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={cn(sizes[size], 'shrink-0')}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="logoGrad" x1="0" y1="0" x2="48" y2="48">
            <stop stopColor="#005BAC" />
            <stop stopColor="#0099FF" />
          </linearGradient>
        </defs>
        <rect width="48" height="48" rx="12" fill="url(#logoGrad)" />
        <path
          d="M24 8L34 14V22C34 28.5 29.5 34.2 24 36C18.5 34.2 14 28.5 14 22V14L24 8Z"
          fill="white"
          fillOpacity="0.95"
        />
        <path
          d="M20 22H28V24H20V22ZM20 18H28V20H20V18Z"
          fill="#005BAC"
          fillOpacity="0.85"
        />
        <path
          d="M12 38C16 35 20 34 24 34C28 34 32 35 36 38"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
          strokeOpacity="0.9"
        />
        <circle cx="24" cy="14" r="2" fill="#0099FF" />
      </svg>

      {showText && (
        <div className="leading-tight">
          <span
            className={cn(
              'block text-sm font-bold tracking-tight',
              variant === 'light' ? 'text-white' : 'text-primary'
            )}
          >
            Bank Sumut
          </span>
          <span
            className={cn(
              'hidden text-[10px] font-medium uppercase tracking-wider sm:block',
              variant === 'light' ? 'text-white/60' : 'text-slate-400'
            )}
          >
            Digital Workshop
          </span>
        </div>
      )}
    </div>
  )
}
