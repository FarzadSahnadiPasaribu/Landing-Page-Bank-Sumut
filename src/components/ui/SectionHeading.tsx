import { cn } from '../../lib/utils'

type SectionHeadingProps = {
  eyebrow?: string
  title: string
  description?: string
  center?: boolean
  light?: boolean
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  center = true,
  light = false,
}: SectionHeadingProps) {
  return (
    <div className={cn('mb-12', center && 'text-center')}>
      {eyebrow && (
        <span className="mb-3 inline-block rounded-full bg-secondary/10 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-secondary">
          {eyebrow}
        </span>
      )}
      <h2
        className={cn(
          'text-3xl font-bold tracking-tight md:text-4xl',
          light ? 'text-white' : 'text-slate-900'
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            'mx-auto mt-4 max-w-2xl text-base leading-relaxed',
            light ? 'text-white/80' : 'text-slate-600'
          )}
        >
          {description}
        </p>
      )}
    </div>
  )
}
