import { motion } from 'framer-motion'
import { Mail, MessageCircle, MapPin } from 'lucide-react'
import { contact } from '../../data/content'
import { SectionHeading } from '../ui/SectionHeading'
import { Card } from '../ui/Card'

const contactItems = [
  {
    icon: Mail,
    label: 'Email',
    value: contact.email,
    href: contact.emailLink,
  },
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    value: contact.whatsapp,
    href: contact.whatsappLink,
  },
  {
    icon: MapPin,
    label: 'Lokasi',
    value: contact.location,
    href: contact.mapsLink,
  },
]

export function Contact() {
  return (
    <section id="kontak" className="section-soft py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Kontak"
          title="Hubungi Kami"
          description="Punya pertanyaan? Tim kami siap membantu Anda."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {contactItems.map((item, index) => (
            <motion.a
              key={item.label}
              href={item.href}
              target={item.label === 'Lokasi' ? '_blank' : undefined}
              rel={item.label === 'Lokasi' ? 'noopener noreferrer' : undefined}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="block"
            >
              <Card glass className="h-full text-center">
                <div className="mx-auto mb-4 inline-flex rounded-xl bg-gradient-to-br from-primary/10 to-secondary/10 p-3">
                  <item.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-bold text-slate-900">{item.label}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.value}</p>
              </Card>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
