import { Link } from 'react-router-dom'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'
import { Logo } from './Logo'
import { SocialLinks } from './SocialLinks'

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <Logo size="md" />
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Honest, reliable automotive repair. From oil changes to full engine rebuilds — we keep you on the road.
            </p>
            <SocialLinks className="mt-6" />
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-100">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {[
                { to: '/', label: 'Home' },
                { to: '/about', label: 'About Us' },
                { to: '/gallery', label: 'Gallery' },
                { to: '/contact', label: 'Contact' },
                { to: '/schedule', label: 'Schedule' },
              ].map(({ to, label }) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="text-sm text-muted transition-colors hover:text-amber-glow"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-100">
              Services
            </h3>
            <ul className="space-y-3 text-sm text-muted">
              <li>Brake Repair</li>
              <li>Engine Diagnostics</li>
              <li>Oil & Fluid Changes</li>
              <li>Transmission Service</li>
              <li>AC & Heating</li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-100">
              Contact
            </h3>
            <ul className="space-y-4 text-sm text-muted">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="mt-0.5 shrink-0 text-amber-glow" />
                1234 Mechanic Lane, Auto City, ST 12345
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="shrink-0 text-amber-glow" />
                <a href="tel:+15551234567" className="hover:text-amber-glow">
                  (555) 123-4567
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="shrink-0 text-amber-glow" />
                <a href="mailto:info@benniesrepair.com" className="hover:text-amber-glow">
                  info@benniesrepair.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock size={16} className="mt-0.5 shrink-0 text-amber-glow" />
                Mon–Fri 7am–6pm · Sat 8am–2pm
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 sm:flex-row">
          <p className="text-xs text-muted">
            © {new Date().getFullYear()} Bennies Repair Shop. All rights reserved.
          </p>
          <p className="text-xs text-muted">ASE Certified Technicians · Family Owned Since 1998</p>
        </div>
      </div>
    </footer>
  )
}