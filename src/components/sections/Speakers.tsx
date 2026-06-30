import { motion } from 'framer-motion'
import { UserRound } from 'lucide-react'
import { speakers } from '../../data/content'
import { SectionHeading } from '../ui/SectionHeading'
import { Card } from '../ui/Card'

const avatarStyles = [
  'from-primary/20 to-secondary/30 text-primary',
  'from-secondary/20 to-primary/20 text-secondary',
  'from-primary/15 to-slate-200 text-primary',
]

export function Speakers() {
  return (
    <section id="pembicara" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Pembicara"
          title="Dipandu oleh Praktisi Terbaik"
          description="Belajar langsung dari para ahli yang berpengalaman di bidang AI dan transformasi digital."
        />

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {speakers.map((speaker, index) => (
            <motion.div
              key={speaker.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="text-center">
                <div className="mx-auto mb-5 h-32 w-32 rounded-2xl bg-gradient-to-br from-primary to-secondary p-1">
                  <div
                    className={`flex h-full w-full items-center justify-center rounded-[14px] bg-gradient-to-br ${avatarStyles[index % avatarStyles.length]}`}
                  >
                    <UserRound className="h-16 w-16 stroke-[1.5]" strokeWidth={1.5} />
                  </div>
                </div>
                <h3 className="text-lg font-bold text-slate-900">{speaker.name}</h3>
                <p className="mt-1 text-sm font-medium text-secondary">{speaker.position}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{speaker.bio}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
