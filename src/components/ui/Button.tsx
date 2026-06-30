import { cn } from '../../lib/utils'

const buttonStyles = {
  base: 'inline-flex cursor-pointer items-center justify-center rounded-full font-semibold transition-all duration-300',
  size: {
    default: 'px-6 py-3 text-sm',
    lg: 'px-8 py-4 text-base',
  },
  variant: {
    primary:
      'bg-gradient-to-r from-primary to-secondary text-white shadow-lg shadow-primary/25 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-primary/30',
    outline:
      'border border-primary/20 bg-white text-primary hover:border-primary/40 hover:bg-primary/5',
    ghost: 'text-primary hover:bg-primary/5',
  },
}

type ButtonVariant = 'primary' | 'outline' | 'ghost'
type ButtonSize = 'default' | 'lg'

type SharedProps = {
  variant?: ButtonVariant
  size?: ButtonSize
  className?: string
}

type ButtonProps = SharedProps & React.ButtonHTMLAttributes<HTMLButtonElement>

type ButtonLinkProps = SharedProps &
  React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string
  }

function getButtonClassName(variant: ButtonVariant, size: ButtonSize, className?: string) {
  return cn(
    buttonStyles.base,
    buttonStyles.size[size],
    buttonStyles.variant[variant],
    className
  )
}

export function Button({
  className,
  variant = 'primary',
  size = 'default',
  ...props
}: ButtonProps) {
  return (
    <button
      className={getButtonClassName(variant, size, className)}
      {...props}
    />
  )
}

export function ButtonLink({
  className,
  variant = 'primary',
  size = 'default',
  href,
  target = '_blank',
  rel = 'noopener noreferrer',
  ...props
}: ButtonLinkProps) {
  return (
    <a
      href={href}
      target={target}
      rel={rel}
      className={getButtonClassName(variant, size, className)}
      {...props}
    />
  )
}
