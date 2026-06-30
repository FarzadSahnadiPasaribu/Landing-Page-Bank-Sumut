import { motion } from 'framer-motion'
import { Clock } from 'lucide-react'
import { timeline } from '../../data/content'
import { SectionHeading } from '../ui/SectionHeading'

export function Timeline() {
  return (
    <section id="jadwal" className="py-20 md:py-28">
      <div className="mx-auto max-w-4xl px-6">
        <SectionHeading
          eyebrow="Jadwal"
          title="Agenda Workshop"
          description="Satu hari penuh pembelajaran intensif dari pagi hingga sore."
        />

        <div className="relative">
          <div className="absolute top-0 left-6 h-full w-0.5 bg-gradient-to-b from-primary via-secondary to-primary/30 md:left-1/2 md:-translate-x-px" />

          <div className="space-y-8">
            {timeline.map((item, index) => {
              const isEven = index % 2 === 0
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: isEven ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className={`relative flex items-start gap-6 md:gap-0 ${
                    isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  <div className={`hidden flex-1 md:block ${isEven ? 'pr-12 text-right' : 'pl-12 text-left'}`}>
                    <div className="inline-block rounded-2xl border border-slate-100 bg-white p-5 shadow-lg shadow-slate-200/50 transition-all hover:-translate-y-0.5 hover:shadow-xl">
                      <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-secondary">
                        <Clock className="h-4 w-4" />
                        {item.time}
                      </span>
                      <h3 className="mt-1 font-bold text-slate-900">{item.title}</h3>
                      <p className="mt-1 text-sm text-slate-600">{item.description}</p>
                    </div>
                  </div>

                  <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary to-secondary shadow-lg shadow-primary/30 md:absolute md:left-1/2 md:-translate-x-1/2">
                    <span className="text-xs font-bold text-white">{index + 1}</span>
                  </div>

                  <div className={`flex-1 pl-16 md:hidden ${isEven ? '' : ''}`}>
                    <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-lg shadow-slate-200/50">
                      <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-secondary">
                        <Clock className="h-4 w-4" />
                        {item.time}
                      </span>
                      <h3 className="mt-1 font-bold text-slate-900">{item.title}</h3>
                      <p className="mt-1 text-sm text-slate-600">{item.description}</p>
                    </div>
                  </div>

                  <div className={`hidden flex-1 md:block ${isEven ? 'pl-12' : 'pr-12 text-right'}`} />
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
