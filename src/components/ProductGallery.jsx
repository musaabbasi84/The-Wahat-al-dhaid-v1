import { useEffect, useRef } from 'react'
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { brandById, brands, categories } from '../data/brands'
import { products } from '../data/products'
import { useStore } from '../store'
import { Reveal, SplitHeadline } from './Motion'
import ProductCard from './ProductCard'
import ProductDetail from './ProductDetail'

const ease = [0.22, 1, 0.36, 1]

function Stage({ product }) {
  const brand = brandById[product.brand]
  const dark = product.tone === 'dark'
  const mx = useMotionValue(0); const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 120, damping: 18 }); const sy = useSpring(my, { stiffness: 120, damping: 18 })
  const rotY = useTransform(sx, [-0.5, 0.5], [-14, 14]); const rotX = useTransform(sy, [-0.5, 0.5], [10, -10])
  const tx = useTransform(sx, [-0.5, 0.5], [-14, 14]); const bgx = useTransform(sx, [-0.5, 0.5], [18, -18])
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width - 0.5); my.set((e.clientY - r.top) / r.height - 0.5)
  }
  const reset = () => { mx.set(0); my.set(0) }

  return (
    <div className="relative h-[460px] overflow-hidden sm:h-[560px] lg:h-full lg:min-h-[640px]" style={{ perspective: 1200 }} onPointerMove={onMove} onPointerLeave={reset}>
      {/* product-specific backdrop (cross-fades) */}
      <AnimatePresence initial={false}>
        <motion.div key={product.id + 'bg'} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.9 }}
          style={{ background: `radial-gradient(60% 55% at 50% 58%, ${product.glow}${dark ? '88' : '66'} 0%, transparent 70%), linear-gradient(165deg, ${product.stage[0]} 0%, ${product.stage[1]} 100%)` }} />
      </AnimatePresence>

      {/* huge brand word */}
      <AnimatePresence mode="wait" initial={false}>
        <motion.span key={brand.id} style={{ x: bgx, color: dark ? '#fff' : product.glow }}
          className="display pointer-events-none absolute left-1/2 top-[6%] -translate-x-1/2 select-none whitespace-nowrap text-[clamp(5rem,16vw,12rem)] font-extrabold uppercase leading-none opacity-[0.1]"
          initial={{ opacity: 0, y: 40 }} animate={{ opacity: 0.12, y: 0 }} exit={{ opacity: 0, y: -40 }} transition={{ duration: 0.7, ease }} aria-hidden="true">
          {brand.display}
        </motion.span>
      </AnimatePresence>

      {/* ground shadow + product */}
      <div className="absolute bottom-[9%] left-1/2 h-8 w-[46%] -translate-x-1/2 rounded-[50%] bg-black/45 blur-xl" aria-hidden="true" />
      <motion.div className="absolute inset-0 flex items-center justify-center pb-8 pt-10" style={{ rotateY: rotY, rotateX: rotX, x: tx, transformStyle: 'preserve-3d' }}>
        <AnimatePresence initial={false}>
          <motion.div key={product.id} className="absolute inset-x-0 bottom-[10%] top-[8%] flex items-center justify-center"
            initial={{ opacity: 0, y: 60, scale: 0.86, rotate: -5, filter: 'blur(12px)' }} animate={{ opacity: 1, y: 0, scale: 1, rotate: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -40, scale: 0.94, filter: 'blur(8px)' }} transition={{ duration: 0.8, ease }}>
            <motion.img
              src={product.image} alt={`${brand.display} ${product.flavour}${product.size ? ` ${product.size}` : ''} pack`}
              className="reflect max-h-full max-w-[72%] object-contain drop-shadow-[0_30px_40px_rgba(0,0,0,.35)]"
              animate={{ y: [0, -12, 0] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              draggable={false} decoding="async"
            />
          </motion.div>
        </AnimatePresence>
      </motion.div>

      <span className={`absolute bottom-4 left-5 rounded-full px-3 py-1.5 text-[0.65rem] font-extrabold uppercase tracking-[0.18em] backdrop-blur ${dark ? 'bg-white/10 text-white' : 'bg-white/60 text-charcoal'}`}>Original pack photography</span>
    </div>
  )
}

export default function ProductGallery() {
  const { category, setCategory, brandFilter, setBrandFilter, visible, product, setProductId, step } = useStore()
  const rail = useRef(null)
  const idx = Math.max(0, visible.findIndex((p) => p.id === product.id))

  // keep selected card centred in the rail
  useEffect(() => {
    const el = rail.current?.querySelector(`[data-pid="${product.id}"]`)
    if (el && rail.current) rail.current.scrollTo({ left: el.offsetLeft - rail.current.clientWidth / 2 + el.clientWidth / 2, behavior: 'smooth' })
  }, [product.id, visible])

  const scrollRail = (d) => rail.current?.scrollBy({ left: d * 420, behavior: 'smooth' })
  const onKey = (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); step(1) }
    if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1) }
  }
  const count = (c) => (c === 'all' ? products.length : products.filter((p) => brandById[p.brand].category === c).length)
  const brandPills = brands.filter((b) => category === 'all' || b.category === category)

  let lastGroup = null
  return (
    <section id="products" className="relative bg-cream py-24 md:py-32" aria-labelledby="products-title">
      <div className="wrap">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Reveal><p className="eyebrow text-leaf">Product discovery</p></Reveal>
            <SplitHeadline as="h2" text={'FIND YOUR\nFLAVOUR.'} className="display mt-4 text-[clamp(2.6rem,6vw,5.4rem)] font-extrabold uppercase leading-[0.92] text-forest" highlight={['FLAVOUR']} highlightClass="serif italic font-semibold normal-case text-leaf" />
            <span id="products-title" className="sr-only">Product discovery</span>
          </div>
          <Reveal delay={0.15}><p className="max-w-md text-[1.02rem] leading-relaxed text-charcoal/70">{products.length} products across seven brands. Pick a category, choose a brand and select any flavour — every pack shown is its own original photograph.</p></Reveal>
        </div>

        {/* filters */}
        <div className="mt-10 space-y-4" role="group" aria-label="Product filters">
          <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 md:mx-0 md:flex-wrap md:px-0">
            {categories.map((c) => (
              <button key={c.id} className="chip" aria-pressed={category === c.id} onClick={() => setCategory(c.id)}>
                {c.label} <span className="ml-1 opacity-60">{count(c.id)}</span>
              </button>
            ))}
          </div>
          <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 md:mx-0 md:flex-wrap md:px-0" aria-label="Brands">
            <button className="chip !border-dashed" aria-pressed={brandFilter === 'all'} onClick={() => setBrandFilter('all')}>All brands</button>
            {brandPills.map((b) => (
              <button key={b.id} className="chip" aria-pressed={brandFilter === b.id} onClick={() => setBrandFilter(b.id)}>{b.display}</button>
            ))}
          </div>
        </div>

        {/* feature stage */}
        <div className="mt-8 grid overflow-hidden rounded-[2rem] bg-white shadow-[0_40px_90px_-40px_rgba(7,91,53,.45)] ring-1 ring-charcoal/5 lg:grid-cols-[1.15fr_1fr]" onKeyDown={onKey} tabIndex={-1}>
          <Stage product={product} />
          <ProductDetail product={product} index={idx} total={visible.length} />
        </div>

        {/* rail */}
        <div className="mt-8 flex items-center gap-3">
          <button className="hidden h-12 w-12 shrink-0 place-items-center rounded-full border border-charcoal/20 transition hover:bg-forest hover:text-white md:grid" onClick={() => scrollRail(-1)} aria-label="Scroll products left"><ChevronLeft /></button>
          <div ref={rail} className="rail-fade no-scrollbar flex flex-1 snap-x gap-3 overflow-x-auto px-4 pb-6 pt-3" role="group" aria-label="All products" tabIndex={0} onKeyDown={onKey}>
            <>
              {visible.map((p, i) => {
                const showLabel = p.brand + p.group !== lastGroup; lastGroup = p.brand + p.group
                return (
                  <div key={p.id} className="flex shrink-0 snap-start items-stretch gap-3">
                    {showLabel && (
                      <div className="flex w-9 shrink-0 items-center justify-center" aria-hidden="true">
                        <span className="text-[0.62rem] font-extrabold uppercase tracking-[0.2em] text-forest/70 [writing-mode:vertical-rl] rotate-180">{brandById[p.brand].display} · {p.group}</span>
                      </div>
                    )}
                    <motion.div initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.4 }}>
                      <ProductCard product={p} index={i} active={p.id === product.id} onSelect={setProductId} />
                    </motion.div>
                  </div>
                )
              })}
            </>
          </div>
          <button className="hidden h-12 w-12 shrink-0 place-items-center rounded-full border border-charcoal/20 transition hover:bg-forest hover:text-white md:grid" onClick={() => scrollRail(1)} aria-label="Scroll products right"><ChevronRight /></button>
        </div>
      </div>
    </section>
  )
}
