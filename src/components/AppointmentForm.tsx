import { useState, type FormEvent } from 'react'
import { motion } from 'framer-motion'
import { Calendar, CheckCircle } from 'lucide-react'
import { Button } from './Button'

const services = [
  'Oil Change & Maintenance',
  'Brake Service',
  'Engine Diagnostics',
  'Transmission Repair',
  'Tire Rotation & Alignment',
  'AC / Heating Repair',
  'Electrical Systems',
  'Other',
]

export function AppointmentForm() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center rounded-2xl border border-amber-glow/30 bg-amber-glow/5 p-12 text-center"
      >
        <CheckCircle size={48} className="text-amber-glow" />
        <h3 className="mt-4 text-xl font-semibold text-slate-100">Appointment Requested!</h3>
        <p className="mt-2 max-w-sm text-sm text-muted">
          We've received your request and will confirm your appointment by phone or email shortly.
        </p>
        <Button variant="secondary" className="mt-6" onClick={() => setSubmitted(false)}>
          Book Another
        </Button>
      </motion.div>
    )
  }

  const inputClass =
    'w-full rounded-xl border border-border bg-void px-4 py-3 text-sm text-slate-100 placeholder:text-muted/60 transition-colors focus:border-amber-glow/50 focus:outline-none focus:ring-2 focus:ring-amber-glow/20'

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="appt-name" className="mb-2 block text-sm font-medium text-slate-200">
            Full Name
          </label>
          <input id="appt-name" name="name" type="text" required className={inputClass} />
        </div>
        <div>
          <label htmlFor="appt-phone" className="mb-2 block text-sm font-medium text-slate-200">
            Phone
          </label>
          <input id="appt-phone" name="phone" type="tel" required className={inputClass} />
        </div>
      </div>
      <div>
        <label htmlFor="appt-email" className="mb-2 block text-sm font-medium text-slate-200">
          Email
        </label>
        <input id="appt-email" name="email" type="email" required className={inputClass} />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="vehicle" className="mb-2 block text-sm font-medium text-slate-200">
            Vehicle (Year, Make, Model)
          </label>
          <input id="vehicle" name="vehicle" type="text" required className={inputClass} placeholder="2020 Toyota Camry" />
        </div>
        <div>
          <label htmlFor="service" className="mb-2 block text-sm font-medium text-slate-200">
            Service Needed
          </label>
          <select id="service" name="service" required className={inputClass}>
            <option value="">Select service</option>
            {services.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="date" className="mb-2 block text-sm font-medium text-slate-200">
            Preferred Date
          </label>
          <input id="date" name="date" type="date" required className={inputClass} />
        </div>
        <div>
          <label htmlFor="time" className="mb-2 block text-sm font-medium text-slate-200">
            Preferred Time
          </label>
          <select id="time" name="time" required className={inputClass}>
            <option value="">Select time</option>
            <option value="morning">Morning (7am – 11am)</option>
            <option value="midday">Midday (11am – 2pm)</option>
            <option value="afternoon">Afternoon (2pm – 6pm)</option>
          </select>
        </div>
      </div>
      <div>
        <label htmlFor="notes" className="mb-2 block text-sm font-medium text-slate-200">
          Additional Notes
        </label>
        <textarea
          id="notes"
          name="notes"
          rows={3}
          className={`${inputClass} resize-none`}
          placeholder="Describe symptoms, concerns, or special requests..."
        />
      </div>
      <Button type="submit" variant="primary" className="w-full sm:w-auto">
        <Calendar size={16} />
        Request Appointment
      </Button>
    </form>
  )
}