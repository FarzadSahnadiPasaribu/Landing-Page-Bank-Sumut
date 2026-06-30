import { motion } from 'framer-motion'
import {
  ClipboardList,
  CheckCircle2,
  CreditCard,
  Ticket,
  ArrowRight,
  type LucideIcon,
} from 'lucide-react'
import { registrationSteps, links } from '../../data/content'
import { SectionHeading } from '../ui/SectionHeading'
import { ButtonLink } from '../ui/Button'

const iconMap: Record<string, LucideIcon> = {
  ClipboardList,
  CheckCircle2,
  CreditCard,
  Ticket,
}

export function Registration() {
  return (
    <section id="daftar" className="section-soft py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Pendaftaran"
          title="Alur Pendaftaran"
          description="Empat langkah mudah untuk bergabung dalam workshop transformasi digital."
        />

        <div className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {registrationSteps.map((step, index) => {
            const Icon = iconMap[step.icon]
            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="relative"
              >
                {index < registrationSteps.length - 1 && (
                  <div className="absolute top-10 right-0 hidden translate-x-1/2 lg:block">
                    <ArrowRight className="h-5 w-5 text-primary/30" />
                  </div>
                )}

                <div className="glass group h-full rounded-2xl p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary/10">
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-secondary shadow-lg shadow-primary/25 transition-transform group-hover:scale-110">
                    <Icon className="h-7 w-7 text-white" />
                  </div>
                  <span className="text-xs font-bold tracking-wider text-secondary uppercase">
                    Langkah {step.step}
                  </span>
                  <h3 className="mt-2 font-bold text-slate-900">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.description}</p>
                </div>
              </motion.div>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-12 text-center"
        >
          <ButtonLink href={links.registration} size="lg">
            Daftar Sekarang
          </ButtonLink>
          <p className="mt-4 text-sm text-slate-500">
            Kuota terbatas.{' '}
            <a
              href={links.payment}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-primary underline-offset-2 hover:underline"
            >
              Info pembayaran
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  )
}
