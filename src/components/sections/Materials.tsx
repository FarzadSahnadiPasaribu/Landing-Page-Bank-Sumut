import { motion } from 'framer-motion'
import {
  Brain,
  MessageSquare,
  Sparkles,
  FileText,
  MousePointerClick,
  GitBranch,
  Database,
  Rocket,
  type LucideIcon,
} from 'lucide-react'
import { materials } from '../../data/content'
import { SectionHeading } from '../ui/SectionHeading'
import { Card } from '../ui/Card'

const iconMap: Record<string, LucideIcon> = {
  Brain,
  MessageSquare,
  Sparkles,
  FileText,
  MousePointerClick,
  GitBranch,
  Database,
  Rocket,
}

export function Materials() {
  return (
    <section id="materi" className="section-soft py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Materi Pembelajaran"
          title="Kurikulum Komprehensif"
          description="Delapan modul praktis yang dirancang untuk membawa Anda dari konsep AI hingga deployment aplikasi."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {materials.map((item, index) => {
            const Icon = iconMap[item.icon]
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                <Card className="group h-full">
                  <div className="mb-4 inline-flex rounded-xl bg-gradient-to-br from-primary/10 to-secondary/10 p-3 transition-colors group-hover:from-primary/20 group-hover:to-secondary/20">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-bold text-slate-900">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
