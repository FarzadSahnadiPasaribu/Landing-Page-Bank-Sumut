import { Globe, Share2, ExternalLink } from 'lucide-react'
import { links, navLinks, workshop } from '../../data/content'
import { Logo } from '../ui/Logo'

export function Footer() {
  return (
    <footer className="bg-gradient-to-br from-slate-900 via-primary to-slate-900 text-white">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <Logo variant="light" />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/70">
              Workshop Akselerasi Digital Berbasis Artificial Intelligence — membangun
              kapabilitas digital untuk masa depan.
            </p>
            <div className="mt-4 flex gap-3">
              <a
                href={links.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg bg-white/10 p-2 transition-colors hover:bg-white/20"
                aria-label="Instagram"
              >
                <Share2 className="h-4 w-4" />
              </a>
              <a
                href={links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg bg-white/10 p-2 transition-colors hover:bg-white/20"
                aria-label="LinkedIn"
              >
                <Globe className="h-4 w-4" />
              </a>
              <a
                href={links.website}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg bg-white/10 p-2 transition-colors hover:bg-white/20"
                aria-label="Website Bank Sumut"
              >
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="mb-4 font-semibold">Navigasi</h4>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-white/70 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-semibold">Workshop</h4>
            <p className="text-sm text-white/70">{workshop.date}</p>
            <p className="mt-2 text-sm text-white/70">{workshop.location}</p>
            <a
              href={links.brochure}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 text-sm text-secondary transition-colors hover:text-white"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Unduh Brosur (PDF)
            </a>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-8 text-center text-sm text-white/50">
          &copy; {new Date().getFullYear()} Bank Sumut. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
