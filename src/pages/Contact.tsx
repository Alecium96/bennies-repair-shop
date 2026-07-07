import { MapPin, Phone, Mail, Clock } from 'lucide-react'
import { PageHeader } from '../components/PageHeader'
import { ContactForm } from '../components/ContactForm'
import { SocialLinks } from '../components/SocialLinks'

const contactInfo = [
  { icon: MapPin, label: 'Address', value: '1234 Mechanic Lane, Auto City, ST 12345' },
  { icon: Phone, label: 'Phone', value: '(555) 123-4567', href: 'tel:+15551234567' },
  { icon: Mail, label: 'Email', value: 'info@benniesrepair.com', href: 'mailto:info@benniesrepair.com' },
  { icon: Clock, label: 'Hours', value: 'Mon–Fri 7am–6pm · Sat 8am–2pm' },
]

export function Contact() {
  return (
    <>
      <PageHeader
        title="Contact Us"
        subtitle="Questions, quotes, or feedback — we'd love to hear from you."
      />
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-12 lg:grid-cols-5">
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-bold text-slate-100">Get in Touch</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Stop by the shop, give us a call, or fill out the form. We typically respond within one business day.
              </p>

              <ul className="mt-8 space-y-6">
                {contactInfo.map(({ icon: Icon, label, value, href }) => (
                  <li key={label} className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-glow/10 text-amber-glow">
                      <Icon size={18} />
                    </div>
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wider text-muted">{label}</p>
                      {href ? (
                        <a href={href} className="mt-1 block text-sm text-slate-100 hover:text-amber-glow">
                          {value}
                        </a>
                      ) : (
                        <p className="mt-1 text-sm text-slate-100">{value}</p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-10">
                <p className="mb-4 text-sm font-medium text-slate-200">Follow Us</p>
                <SocialLinks variant="inline" />
              </div>

              <div className="mt-10 overflow-hidden rounded-2xl border border-border bg-surface-elevated">
                <div className="flex aspect-[16/9] items-center justify-center bg-gradient-to-br from-slate-800 to-amber-900/20">
                  <div className="text-center text-muted">
                    <MapPin size={32} className="mx-auto text-amber-glow" />
                    <p className="mt-2 text-sm">Map placeholder</p>
                    <p className="text-xs">Add Google Maps embed when ready</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-3">
              <div className="rounded-2xl border border-border bg-surface p-8">
                <h2 className="text-xl font-bold text-slate-100">Send a Message</h2>
                <p className="mt-2 text-sm text-muted">All fields marked required must be filled in.</p>
                <div className="mt-8">
                  <ContactForm />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}