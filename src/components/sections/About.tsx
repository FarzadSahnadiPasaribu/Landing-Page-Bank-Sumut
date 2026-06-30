import { motion } from 'framer-motion'
import { Target, TrendingUp, GraduationCap } from 'lucide-react'
import { about } from '../../data/content'
import { SectionHeading } from '../ui/SectionHeading'
import { Card } from '../ui/Card'

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.5 },
}

export function About() {
  return (
    <section id="tentang" className="section-soft py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Tentang Workshop"
          title="Mempercepat Transformasi Digital dengan AI"
          description="Program intensif yang dirancang untuk membekali tim Anda dengan keterampilan digital masa depan."
        />

        <div className="grid gap-8 lg:grid-cols-3">
          <motion.div {...fadeUp}>
            <Card className="h-full">
              <div className="mb-4 inline-flex rounded-xl bg-primary/10 p-3">
                <Target className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mb-3 text-xl font-bold text-slate-900">Tujuan</h3>
              <p className="leading-relaxed text-slate-600">{about.purpose}</p>
            </Card>
          </motion.div>

          <motion.div {...fadeUp} transition={{ duration: 0.5, delay: 0.1 }}>
            <Card className="h-full">
              <div className="mb-4 inline-flex rounded-xl bg-secondary/10 p-3">
                <TrendingUp className="h-6 w-6 text-secondary" />
              </div>
              <h3 className="mb-3 text-xl font-bold text-slate-900">Manfaat</h3>
              <ul className="space-y-2">
                {about.benefits.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-slate-600">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-secondary" />
                    {item}
                  </li>
                ))}
              </ul>
            </Card>
          </motion.div>

          <motion.div {...fadeUp} transition={{ duration: 0.5, delay: 0.2 }}>
            <Card className="h-full">
              <div className="mb-4 inline-flex rounded-xl bg-primary/10 p-3">
                <GraduationCap className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mb-3 text-xl font-bold text-slate-900">Capaian Pembelajaran</h3>
              <ul className="space-y-2">
                {about.outcomes.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-slate-600">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    {item}
                  </li>
                ))}
              </ul>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
