import { Calendar, Phone } from 'lucide-react'
import { PageHeader } from '../components/PageHeader'
import { AppointmentForm } from '../components/AppointmentForm'

export function Schedule() {
  return (
    <>
      <PageHeader
        title="Schedule"
        subtitle="Book your service appointment online. We'll confirm your slot within 24 hours."
      />
      <section className="py-16">
        <div className="mx-auto max-w-3xl px-6">
          <div className="mb-8 flex items-start gap-4 rounded-2xl border border-amber-glow/20 bg-amber-glow/5 p-5">
            <Calendar size={24} className="shrink-0 text-amber-glow" />
            <div>
              <p className="text-sm font-medium text-slate-100">Prefer to call?</p>
              <p className="mt-1 text-sm text-muted">
                Reach us at{' '}
                <a href="tel:+15551234567" className="inline-flex items-center gap-1 text-amber-glow hover:underline">
                  <Phone size={14} />
                  (555) 123-4567
                </a>{' '}
                for immediate scheduling.
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-surface p-8">
            <h2 className="text-xl font-bold text-slate-100">Appointment Request</h2>
            <p className="mt-2 text-sm text-muted">
              Fill out the form below and we'll contact you to confirm your appointment.
            </p>
            <div className="mt-8">
              <AppointmentForm />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}