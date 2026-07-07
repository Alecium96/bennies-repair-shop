import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

interface PageHeaderProps {
  title: string
  subtitle?: string
  children?: ReactNode
}

export function PageHeader({ title, subtitle, children }: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden border-b border-border bg-surface py-20">
      <div className="absolute inset-0 grid-bg opacity-50" />
      <div className="absolute -right-32 -top-32 h-64 w-64 rounded-full bg-amber-glow/10 blur-3xl" />
      <div className="absolute -bottom-32 -left-32 h-64 w-64 rounded-full bg-orange-flame/10 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-6 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold tracking-tight sm:text-5xl"
        >
          <span className="gradient-text">{title}</span>
        </motion.h1>
        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mx-auto mt-4 max-w-2xl text-lg text-muted"
          >
            {subtitle}
          </motion.p>
        )}
        {children}
      </div>
    </section>
  )
}