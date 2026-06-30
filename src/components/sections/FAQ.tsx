import { motion } from 'framer-motion'
import { faqs } from '../../data/content'
import { SectionHeading } from '../ui/SectionHeading'
import { Accordion } from '../ui/Accordion'

export function FAQ() {
  return (
    <section id="faq" className="py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-6">
        <SectionHeading
          eyebrow="FAQ"
          title="Pertanyaan yang Sering Diajukan"
          description="Temukan jawaban seputar workshop, pendaftaran, dan materi pembelajaran."
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <Accordion items={faqs.map((f) => ({ question: f.question, answer: f.answer }))} />
        </motion.div>
      </div>
    </section>
  )
}
