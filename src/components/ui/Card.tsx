import { cn } from '../../lib/utils'

type CardProps = React.HTMLAttributes<HTMLDivElement> & {
  hover?: boolean
  glass?: boolean
}

export function Card({
  className,
  hover = true,
  glass = false,
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        'rounded-2xl border border-slate-100 bg-white p-6 shadow-lg shadow-slate-200/50',
        glass && 'glass border-white/40',
        hover &&
          'transition-all duration-300 hover:-translate-y-1 hover:border-primary/10 hover:shadow-xl hover:shadow-primary/10',
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}
