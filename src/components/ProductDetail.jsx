import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Box, Check, Info, Layers } from 'lucide-react'
import { brandById } from '../data/brands'
import { scrollToId } from '../hooks/utils'
import { useStore } from '../store'

const ease = [0.22, 1, 0.36, 1]

export default function ProductDetail({ product, index, total }) {
  const { step } = useStore()
  const brand = brandById[product.brand]
  return (
    <div className="flex h-full flex-col justify-between p-6 md:p-10">
      <div>
        <div className="flex items-center justify-between">
          <p className="eyebrow text-leaf">{brand.display} · {brand.categoryLabel}</p>
          <p className="display text-sm font-extrabold tabular-nums text-charcoal/50" aria-live="polite">{String(index + 1).padStart(2, '0')} <span className="text-charcoal/25">/ {String(total).padStart(2, '0')}</span></p>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={product.id} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.45, ease }}>
            <h3 className="display mt-5 text-[clamp(2.3rem,4.6vw,4.2rem)] font-extrabold leading-[0.95] text-charcoal">{product.flavour}</h3>
            {product.note && <p className="serif mt-3 text-xl italic text-forest">{product.note}</p>}

            <div className="mt-6 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-forest px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-white">
                <Layers size={14} /> {product.size ? `${product.size} · confirmed` : 'Pack size not stated in catalogue'}
              </span>
              <span className="rounded-full border border-charcoal/15 px-4 py-2 text-xs font-bold text-charcoal/70">{product.group}</span>
            </div>

            {product.unconfirmed && (
              <p className="mt-4 flex gap-2 rounded-xl bg-gold/20 p-3 text-[0.82rem] font-semibold leading-snug text-charcoal/80">
                <Info size={16} className="mt-0.5 shrink-0 text-forest" /> The catalogue does not name this flavour, so the bottle is identified by colour only.
              </p>
            )}

            <ul className="mt-6 space-y-2.5">
              {product.points.map((p) => (
                <li key={p} className="flex items-start gap-3 text-[0.98rem] font-semibold text-charcoal/80">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-leaf text-white"><Check size={12} strokeWidth={3} /></span>{p}
                </li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-3">
          <button className="btn btn-forest !py-3.5" onClick={() => scrollToId('studio')}><Box size={16} /> View in 3D</button>
          <button className="btn btn-ghost-dark !py-3.5" onClick={() => scrollToId(`brand-${brand.id}`)}>About {brand.display}</button>
        </div>
        <div className="flex gap-2">
          <button className="grid h-12 w-12 place-items-center rounded-full border border-charcoal/20 transition hover:bg-forest hover:text-white" onClick={() => step(-1)} aria-label="Previous product"><ArrowLeft size={18} /></button>
          <button className="grid h-12 w-12 place-items-center rounded-full bg-gold text-forest transition hover:scale-105" onClick={() => step(1)} aria-label="Next product"><ArrowRight size={18} /></button>
        </div>
      </div>
    </div>
  )
}
