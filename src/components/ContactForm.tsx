import { useState, type FormEvent } from 'react'
import { motion } from 'framer-motion'
import { Send, CheckCircle } from 'lucide-react'
import { Button } from './Button'

export function ContactForm() {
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
        <h3 className="mt-4 text-xl font-semibold text-slate-100">Message Sent!</h3>
        <p className="mt-2 max-w-sm text-sm text-muted">
          Thanks for reaching out. We'll get back to you within one business day.
        </p>
        <Button variant="secondary" className="mt-6" onClick={() => setSubmitted(false)}>
          Send Another Message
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
          <label htmlFor="name" className="mb-2 block text-sm font-medium text-slate-200">
            Full Name
          </label>
          <input id="name" name="name" type="text" required className={inputClass} placeholder="John Smith" />
        </div>
        <div>
          <label htmlFor="email" className="mb-2 block text-sm font-medium text-slate-200">
            Email
          </label>
          <input id="email" name="email" type="email" required className={inputClass} placeholder="you@email.com" />
        </div>
      </div>
      <div>
        <label htmlFor="phone" className="mb-2 block text-sm font-medium text-slate-200">
          Phone (optional)
        </label>
        <input id="phone" name="phone" type="tel" className={inputClass} placeholder="(555) 000-0000" />
      </div>
      <div>
        <label htmlFor="subject" className="mb-2 block text-sm font-medium text-slate-200">
          Subject
        </label>
        <select id="subject" name="subject" required className={inputClass}>
          <option value="">Select a topic</option>
          <option value="general">General Inquiry</option>
          <option value="quote">Request a Quote</option>
          <option value="service">Service Question</option>
          <option value="feedback">Feedback</option>
        </select>
      </div>
      <div>
        <label htmlFor="message" className="mb-2 block text-sm font-medium text-slate-200">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className={`${inputClass} resize-none`}
          placeholder="Tell us how we can help..."
        />
      </div>
      <Button type="submit" variant="primary" className="w-full sm:w-auto">
        <Send size={16} />
        Send Message
      </Button>
    </form>
  )
}