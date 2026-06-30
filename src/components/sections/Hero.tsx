import { motion } from 'framer-motion'
import { Calendar, MapPin } from 'lucide-react'
import { links, workshop } from '../../data/content'
import { Button, ButtonLink } from '../ui/Button'

export function HeroIllustration() {
  return (
    <svg
      viewBox="0 0 480 420"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-full w-full"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="heroGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#005BAC" />
          <stop offset="100%" stopColor="#0099FF" />
        </linearGradient>
        <linearGradient id="heroGrad2" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#0099FF" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#005BAC" stopOpacity="0.1" />
        </linearGradient>
      </defs>

      <circle cx="240" cy="210" r="160" fill="url(#heroGrad2)" />
      <circle cx="240" cy="210" r="120" stroke="url(#heroGrad1)" strokeWidth="1.5" strokeDasharray="8 6" opacity="0.4" />

      <rect x="160" y="130" width="160" height="110" rx="16" fill="white" fillOpacity="0.9" stroke="#005BAC" strokeWidth="1.5" strokeOpacity="0.2" />
      <rect x="175" y="148" width="60" height="8" rx="4" fill="#005BAC" fillOpacity="0.6" />
      <rect x="175" y="165" width="130" height="6" rx="3" fill="#0099FF" fillOpacity="0.3" />
      <rect x="175" y="180" width="100" height="6" rx="3" fill="#0099FF" fillOpacity="0.2" />
      <rect x="175" y="210" width="130" height="18" rx="9" fill="url(#heroGrad1)" fillOpacity="0.8" />

      <circle cx="120" cy="160" r="28" fill="white" stroke="#0099FF" strokeWidth="2" strokeOpacity="0.5" />
      <circle cx="120" cy="160" r="10" fill="#005BAC" fillOpacity="0.7" />
      <line x1="148" y1="160" x2="160" y2="175" stroke="#0099FF" strokeWidth="2" strokeOpacity="0.5" />

      <circle cx="360" cy="140" r="24" fill="white" stroke="#005BAC" strokeWidth="2" strokeOpacity="0.4" />
      <circle cx="360" cy="140" r="8" fill="#0099FF" fillOpacity="0.8" />
      <line x1="336" y1="155" x2="320" y2="165" stroke="#005BAC" strokeWidth="2" strokeOpacity="0.4" />

      <circle cx="380" cy="260" r="20" fill="white" stroke="#0099FF" strokeWidth="2" strokeOpacity="0.4" />
      <circle cx="380" cy="260" r="6" fill="#005BAC" />
      <line x1="360" y1="250" x2="320" y2="220" stroke="#0099FF" strokeWidth="1.5" strokeOpacity="0.3" />

      <circle cx="100" cy="280" r="18" fill="white" stroke="#005BAC" strokeWidth="2" strokeOpacity="0.3" />
      <circle cx="100" cy="280" r="5" fill="#0099FF" />
      <line x1="118" y1="270" x2="160" y2="240" stroke="#005BAC" strokeWidth="1.5" strokeOpacity="0.3" />

      <path d="M200 320 L240 290 L280 320 L240 350 Z" fill="url(#heroGrad1)" fillOpacity="0.15" stroke="#005BAC" strokeWidth="1" strokeOpacity="0.3" />
      <circle cx="240" cy="305" r="6" fill="#0099FF" />

      <rect x="60" y="80" width="80" height="50" rx="10" fill="white" fillOpacity="0.7" stroke="#0099FF" strokeWidth="1" strokeOpacity="0.3" transform="rotate(-8 100 105)" />
      <rect x="340" y="300" width="70" height="45" rx="10" fill="white" fillOpacity="0.7" stroke="#005BAC" strokeWidth="1" strokeOpacity="0.3" transform="rotate(6 375 322)" />
    </svg>
  )
}

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-28 pb-20 md:pt-32 md:pb-28">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(0,153,255,0.15),transparent_45%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(0,91,172,0.12),transparent_40%)]" />
      <div className="absolute top-20 right-10 h-72 w-72 rounded-full bg-secondary/10 blur-3xl" />
      <div className="absolute bottom-10 left-10 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
            <span className="h-2 w-2 animate-pulse rounded-full bg-secondary" />
            Corporate Workshop 2026
          </span>

          <h1 className="mt-6 text-4xl leading-[1.1] font-extrabold tracking-tight text-slate-900 md:text-5xl lg:text-[3.25rem]">
            Workshop Akselerasi Digital Berbasis{' '}
            <span className="gradient-text">Artificial Intelligence</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600">
            {workshop.subtitle}
          </p>

          <div className="mt-6 flex flex-wrap gap-4 text-sm text-slate-500">
            <span className="inline-flex items-center gap-2">
              <Calendar className="h-4 w-4 text-primary" />
              {workshop.date}
            </span>
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 text-primary" />
              {workshop.location}
            </span>
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <ButtonLink href={links.registration} size="lg">
              {workshop.cta}
            </ButtonLink>
            <Button
              variant="outline"
              size="lg"
              onClick={() => document.getElementById('jadwal')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Lihat Jadwal
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
          className="relative"
        >
          <div className="glass rounded-3xl p-6 md:p-8">
            <HeroIllustration />
          </div>
          <div className="absolute -right-4 -bottom-4 -z-10 h-full w-full rounded-3xl bg-gradient-to-br from-primary/20 to-secondary/20 blur-sm" />
        </motion.div>
      </div>
    </section>
  )
}
