import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ZoomIn } from 'lucide-react'

const galleryItems = [
  { id: 1, title: 'Engine Rebuild', category: 'Engine', gradient: 'from-slate-800 via-slate-700 to-amber-900/40' },
  { id: 2, title: 'Brake Service', category: 'Brakes', gradient: 'from-zinc-800 via-stone-700 to-orange-900/30' },
  { id: 3, title: 'Transmission Work', category: 'Transmission', gradient: 'from-neutral-800 via-gray-700 to-amber-800/35' },
  { id: 4, title: 'Diagnostic Bay', category: 'Diagnostics', gradient: 'from-slate-900 via-slate-800 to-orange-800/25' },
  { id: 5, title: 'Tire & Alignment', category: 'Tires', gradient: 'from-stone-800 via-zinc-700 to-amber-900/30' },
  { id: 6, title: 'AC System Repair', category: 'Climate', gradient: 'from-gray-800 via-slate-700 to-orange-900/35' },
  { id: 7, title: 'Shop Floor', category: 'Facility', gradient: 'from-zinc-900 via-neutral-800 to-amber-800/20' },
  { id: 8, title: 'Classic Restoration', category: 'Restoration', gradient: 'from-stone-900 via-slate-800 to-orange-800/30' },
  { id: 9, title: 'Oil Change Bay', category: 'Maintenance', gradient: 'from-slate-800 via-gray-700 to-amber-900/25' },
]

export function GalleryGrid() {
  const [selected, setSelected] = useState<(typeof galleryItems)[0] | null>(null)
  const [filter, setFilter] = useState('All')

  const categories = ['All', ...new Set(galleryItems.map((item) => item.category))]
  const filtered =
    filter === 'All' ? galleryItems : galleryItems.filter((item) => item.category === filter)

  return (
    <>
      <div className="mb-8 flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setFilter(cat)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
              filter === cat
                ? 'bg-amber-glow text-void shadow-[0_0_20px_rgb(245_158_11/0.3)]'
                : 'border border-border bg-surface-elevated text-muted hover:border-amber-glow/30 hover:text-slate-100'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <motion.div layout className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filtered.map((item, i) => (
            <motion.button
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ delay: i * 0.05 }}
              type="button"
              onClick={() => setSelected(item)}
              className={`group relative aspect-[4/3] overflow-hidden rounded-2xl bg-gradient-to-br ${item.gradient}`}
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgb(245_158_11/0.15),transparent_50%)]" />
              <div className="absolute inset-0 flex items-center justify-center opacity-20">
                <svg viewBox="0 0 120 80" className="h-24 w-36 text-slate-400" fill="currentColor">
                  <rect x="10" y="35" width="100" height="30" rx="4" opacity="0.5" />
                  <circle cx="30" cy="65" r="10" />
                  <circle cx="90" cy="65" r="10" />
                  <rect x="25" y="25" width="70" height="18" rx="3" opacity="0.7" />
                </svg>
              </div>
              <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-void/90 via-void/20 to-transparent p-5">
                <span className="text-xs font-medium uppercase tracking-wider text-amber-glow">
                  {item.category}
                </span>
                <span className="text-lg font-semibold text-slate-100">{item.title}</span>
              </div>
              <div className="absolute inset-0 flex items-center justify-center bg-void/60 opacity-0 transition-opacity group-hover:opacity-100">
                <ZoomIn size={32} className="text-amber-glow" />
              </div>
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-void/90 p-6 backdrop-blur-sm"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className={`relative max-h-[80vh] w-full max-w-3xl overflow-hidden rounded-2xl bg-gradient-to-br ${selected.gradient}`}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="aspect-video w-full" />
              <div className="absolute inset-0 flex items-center justify-center opacity-30">
                <svg viewBox="0 0 200 120" className="h-40 w-64 text-slate-300" fill="currentColor">
                  <rect x="20" y="50" width="160" height="45" rx="6" />
                  <circle cx="55" cy="95" r="14" />
                  <circle cx="145" cy="95" r="14" />
                  <rect x="40" y="35" width="120" height="25" rx="4" />
                </svg>
              </div>
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-void to-transparent p-8">
                <span className="text-sm font-medium uppercase tracking-wider text-amber-glow">
                  {selected.category}
                </span>
                <h3 className="mt-1 text-2xl font-bold text-slate-100">{selected.title}</h3>
                <p className="mt-2 text-sm text-muted">
                  Professional work completed at Bennies Repair Shop. Replace with your own photos anytime.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="absolute right-4 top-4 rounded-full bg-void/80 p-2 text-slate-100 transition-colors hover:bg-amber-glow hover:text-void"
                aria-label="Close"
              >
                <X size={20} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}