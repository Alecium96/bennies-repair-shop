import { motion } from 'framer-motion'
import { Award, Heart, Users, Target } from 'lucide-react'
import { PageHeader } from '../components/PageHeader'
import { Button } from '../components/Button'

const values = [
  {
    icon: Heart,
    title: 'Honesty First',
    desc: 'We only recommend what your vehicle actually needs. No scare tactics, no unnecessary upsells.',
  },
  {
    icon: Award,
    title: 'Craftsmanship',
    desc: 'Every technician is ASE-certified and takes pride in doing the job right the first time.',
  },
  {
    icon: Users,
    title: 'Community Roots',
    desc: 'Family-owned and locally operated. Your neighbors work here, and your neighbors trust us.',
  },
  {
    icon: Target,
    title: 'Precision',
    desc: 'Modern diagnostic equipment paired with decades of hands-on experience.',
  },
]

const team = [
  { name: 'Benny Sr.', role: 'Founder & Master Technician', years: '35 years' },
  { name: 'Marcus T.', role: 'Lead Mechanic', years: '18 years' },
  { name: 'Diana K.', role: 'Service Manager', years: '12 years' },
  { name: 'Chris P.', role: 'Diagnostics Specialist', years: '9 years' },
]

export function About() {
  return (
    <>
      <PageHeader
        title="About Us"
        subtitle="Three generations of automotive expertise, one commitment to honest repair."
      />

      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold">
                Our <span className="gradient-text">Story</span>
              </h2>
              <div className="mt-6 space-y-4 text-muted leading-relaxed">
                <p>
                  Bennies Repair Shop started in 1998 when Benny Sr. opened a single-bay garage with nothing
                  but a toolbox, a dream, and an unshakeable belief that customers deserve transparency.
                </p>
                <p>
                  What began as a one-man operation has grown into a full-service shop with a team of
                  certified technicians — but the values haven't changed. We still treat every vehicle like
                  it's our own, and every customer like family.
                </p>
                <p>
                  Today, we service everything from daily commuters to classic muscle cars, using the latest
                  diagnostic technology while never forgetting the hands-on skills that built this shop.
                </p>
              </div>
              <Button to="/schedule" variant="primary" className="mt-8">
                Work With Us
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-slate-800 via-slate-700 to-amber-900/30"
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl font-bold gradient-text">1998</div>
                  <div className="mt-2 text-sm uppercase tracking-wider text-muted">Est.</div>
                </div>
              </div>
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgb(245_158_11/0.1),transparent_70%)]" />
            </motion.div>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-surface py-24">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="text-center text-3xl font-bold">
            What We <span className="gradient-text">Stand For</span>
          </h2>
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, i) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="rounded-2xl border border-border bg-void p-6 text-center"
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-amber-glow/10 text-amber-glow">
                  <value.icon size={28} />
                </div>
                <h3 className="mt-4 font-semibold text-slate-100">{value.title}</h3>
                <p className="mt-2 text-sm text-muted">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="text-center text-3xl font-bold">
            Meet the <span className="gradient-text">Team</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-muted">
            The people behind the wrenches — experienced, certified, and ready to help.
          </p>
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="overflow-hidden rounded-2xl border border-border bg-surface"
              >
                <div className="aspect-square bg-gradient-to-br from-slate-700 to-amber-900/20" />
                <div className="p-5">
                  <h3 className="font-semibold text-slate-100">{member.name}</h3>
                  <p className="text-sm text-amber-glow">{member.role}</p>
                  <p className="mt-1 text-xs text-muted">{member.years} experience</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}