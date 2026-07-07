import { motion } from 'framer-motion'
import { Wrench, Shield, Clock, Star, ArrowRight, Gauge } from 'lucide-react'
import { Button } from '../components/Button'
import { Logo } from '../components/Logo'

const services = [
  {
    icon: Wrench,
    title: 'General Repair',
    desc: 'From routine maintenance to complex repairs — we handle it all with precision.',
  },
  {
    icon: Gauge,
    title: 'Diagnostics',
    desc: 'State-of-the-art scanning tools to pinpoint issues fast and save you money.',
  },
  {
    icon: Shield,
    title: 'Quality Guaranteed',
    desc: 'Every job backed by our workmanship warranty. We stand behind what we do.',
  },
  {
    icon: Clock,
    title: 'Fast Turnaround',
    desc: 'We respect your time. Most services completed same-day or next-day.',
  },
]

const stats = [
  { value: '25+', label: 'Years Experience' },
  { value: '12k+', label: 'Vehicles Serviced' },
  { value: '4.9', label: 'Star Rating' },
  { value: 'ASE', label: 'Certified Team' },
]

const reviews = [
  { name: 'Mike R.', text: 'Best shop in town. Fixed my transmission when two other places couldn\'t figure it out.', stars: 5 },
  { name: 'Sarah L.', text: 'Honest pricing, no upsells. They told me what I actually needed. Refreshing!', stars: 5 },
  { name: 'James T.', text: 'Been coming here for 10 years. Wouldn\'t trust my truck with anyone else.', stars: 5 },
]

export function Home() {
  return (
    <>
      <section className="relative min-h-[90vh] overflow-hidden flex items-center">
        <div className="absolute inset-0 grid-bg" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgb(245_158_11/0.12),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgb(234_88_12/0.08),transparent_50%)]" />

        <div className="absolute right-0 top-1/2 hidden h-[500px] w-[500px] -translate-y-1/2 lg:block">
          <div className="absolute inset-0 animate-float">
            <svg viewBox="0 0 400 400" className="h-full w-full opacity-20" fill="none">
              <circle cx="200" cy="200" r="180" stroke="#f59e0b" strokeWidth="0.5" strokeDasharray="8 8" />
              <circle cx="200" cy="200" r="140" stroke="#ea580c" strokeWidth="0.5" strokeDasharray="4 12" />
              <circle cx="200" cy="200" r="100" stroke="#64748b" strokeWidth="1" />
            </svg>
          </div>
        </div>

        <div className="relative mx-auto max-w-7xl px-6 py-24 lg:py-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-5 flex justify-center"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-glow/30 bg-amber-glow/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-amber-glow">
              <Wrench size={14} />
              Trusted Since 1998
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="mb-14 border-b border-border/40 pb-14 sm:mb-16 sm:pb-16 lg:mb-20 lg:pb-20"
          >
            <Logo size="hero" layout="stacked" />
          </motion.div>

          <div className="mx-auto max-w-3xl text-center">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="text-5xl font-bold leading-[1.1] tracking-tight sm:text-6xl lg:text-7xl"
            >
              Your Car Deserves{' '}
              <span className="gradient-text">Expert Care</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-muted"
            >
              At Bennies Repair Shop, we combine old-school craftsmanship with modern diagnostics.
              Family-owned, ASE-certified, and committed to keeping you safely on the road.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-10 flex flex-wrap justify-center gap-4"
            >
              <Button to="/schedule" variant="primary">
                Schedule Appointment
                <ArrowRight size={16} />
              </Button>
              <Button to="/contact" variant="secondary">
                Get a Free Quote
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-surface">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-6 py-12 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <div className="text-3xl font-bold gradient-text sm:text-4xl">{stat.value}</div>
              <div className="mt-1 text-sm text-muted">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <h2 className="text-3xl font-bold sm:text-4xl">
              What We <span className="gradient-text">Do Best</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted">
              Full-service automotive repair for every make and model. No job too big or too small.
            </p>
          </div>

          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service, i) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group rounded-2xl border border-border bg-surface p-6 transition-all duration-300 hover:border-amber-glow/30 hover:glow-amber"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-glow/10 text-amber-glow transition-colors group-hover:bg-amber-glow group-hover:text-void">
                  <service.icon size={24} />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-slate-100">{service.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-surface py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col items-center justify-between gap-8 lg:flex-row">
            <div className="max-w-xl">
              <h2 className="text-3xl font-bold sm:text-4xl">
                See Our <span className="gradient-text">Work</span>
              </h2>
              <p className="mt-4 text-muted">
                From daily drivers to classic restorations — browse our gallery of completed jobs and shop highlights.
              </p>
              <Button to="/gallery" variant="primary" className="mt-8">
                View Gallery
                <ArrowRight size={16} />
              </Button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {['from-slate-800 to-amber-900/40', 'from-zinc-800 to-orange-900/30', 'from-neutral-800 to-amber-800/35', 'from-stone-800 to-orange-800/25'].map((grad, i) => (
                <div
                  key={i}
                  className={`aspect-square w-36 rounded-xl bg-gradient-to-br ${grad} sm:w-44`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <h2 className="text-3xl font-bold sm:text-4xl">
              What Our <span className="gradient-text">Customers Say</span>
            </h2>
          </div>
          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {reviews.map((review, i) => (
              <motion.div
                key={review.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="rounded-2xl border border-border bg-surface p-6"
              >
                <div className="flex gap-1">
                  {Array.from({ length: review.stars }).map((_, j) => (
                    <Star key={j} size={16} className="fill-amber-glow text-amber-glow" />
                  ))}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-muted">"{review.text}"</p>
                <p className="mt-4 text-sm font-semibold text-slate-100">— {review.name}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-gradient-to-b from-surface to-void py-24">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="text-3xl font-bold sm:text-4xl">
            Ready to Get <span className="gradient-text">Started?</span>
          </h2>
          <p className="mt-4 text-muted">
            Book your appointment online or give us a call. Walk-ins welcome when availability allows.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Button to="/schedule" variant="primary">
              Schedule Now
            </Button>
            <Button to="/about" variant="secondary">
              Learn About Us
            </Button>
          </div>
          <p className="mt-8 text-sm text-muted">
            Or call us directly at{' '}
            <a href="tel:+15551234567" className="text-amber-glow hover:underline">
              (555) 123-4567
            </a>
          </p>
        </div>
      </section>
    </>
  )
}