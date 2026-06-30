import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { links, navLinks, workshop } from '../../data/content'
import { ButtonLink } from '../ui/Button'
import { Logo } from '../ui/Logo'
import { cn } from '../../lib/utils'

export function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/20 bg-white/80 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="#" className="transition-opacity hover:opacity-80">
          <Logo size="sm" />
        </a>

        <div className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-600 transition-colors hover:text-primary"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden lg:block">
          <ButtonLink href={links.registration}>{workshop.cta}</ButtonLink>
        </div>

        <button
          type="button"
          className="cursor-pointer rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Tutup menu' : 'Buka menu'}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      <div
        className={cn(
          'overflow-hidden border-t border-slate-100 bg-white transition-all duration-300 lg:hidden',
          open ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        )}
      >
        <div className="flex flex-col gap-1 px-6 py-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-600 transition-colors hover:bg-primary/5 hover:text-primary"
            >
              {link.label}
            </a>
          ))}
          <ButtonLink href={links.registration} className="mt-2 w-full text-center">
            {workshop.cta}
          </ButtonLink>
        </div>
      </div>
    </header>
  )
}
