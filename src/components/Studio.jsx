import { lazy, Suspense, useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useTransform } from 'framer-motion'
import { ChevronLeft, ChevronRight, Move3d, Pause, Play, RotateCcw } from 'lucide-react'
import { brandById, brands } from '../data/brands'
import { products } from '../data/products'
import { useStore } from '../store'
import { useCan3D, useInViewFlag } from '../hooks/utils'
import { Reveal, SplitHeadline } from './Motion'

const StudioScene = lazy(() => import('./ThreeDScene').then((m) => ({ default: m.StudioScene })))

function TiltFallback({ product }) {
  const x = useMotionValue(0)
  const rotateY = useTransform(x, [-140, 140], [-38, 38])
  return (
    <div className="absolute inset-0 flex items-center justify-center" style={{ perspective: 900 }}>
      <motion.img
        key={product.id} src={product.image} alt={`${product.flavour} pack`} drag="x" dragConstraints={{ left: 0, right: 0 }} dragElastic={0.55}
        style={{ x, rotateY, touchAction: 'pan-y' }} className="max-h-[78%] max-w-[70%] cursor-grab object-contain drop-shadow-[0_30px_30px_rgba(0,0,0,.45)] active:cursor-grabbing"
        initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} draggable={false}
      />
    </div>
  )
}

export default function Studio() {
  const { product, selectProduct, step } = useStore()
  const brand = brandById[product.brand]
  const can3D = useCan3D()
  const wrap = useRef(null)
  const visible = useInViewFlag(wrap)
  const ctl = useRef({ rot: 0, dragging: false, auto: true })
  const last = useRef(0)
  const [auto, setAuto] = useState(true)
  const dark = product.tone === 'dark'

  const down = (e) => { ctl.current.dragging = true; ctl.current.auto = false; setAuto(false); last.current = e.clientX; e.currentTarget.setPointerCapture?.(e.pointerId) }
  const move = (e) => {
    if (!ctl.current.dragging) return
    ctl.current.rot = Math.max(-1, Math.min(1, ctl.current.rot + (e.clientX - last.current) * 0.011)); last.current = e.clientX
  }
  const up = () => { ctl.current.dragging = false }
  const nudge = (d) => { ctl.current.auto = false; setAuto(false); ctl.current.rot = Math.max(-1, Math.min(1, ctl.current.rot + d)) }
  const toggleAuto = () => { ctl.current.auto = !ctl.current.auto; setAuto(ctl.current.auto) }
  const reset = () => { ctl.current.rot = 0; ctl.current.auto = true; setAuto(true) }

  const sameBrand = products.filter((p) => p.brand === product.brand)

  return (
    <section id="studio" ref={wrap} className="relative overflow-hidden bg-[#06180f] py-24 text-white md:py-32" aria-labelledby="studio-title">
      <div className="wrap relative">
        <div className="mb-10 grid items-end gap-6 md:grid-cols-2">
          <div>
            <Reveal><p className="eyebrow text-gold">3D product studio</p></Reveal>
            <SplitHeadline as="h2" text={'TURN IT\nAROUND.'} className="display mt-4 text-[clamp(2.6rem,6vw,5.4rem)] font-extrabold uppercase leading-[0.92]" highlight={['AROUND']} highlightClass="serif italic font-semibold normal-case text-gold" />
            <span id="studio-title" className="sr-only">3D product studio</span>
          </div>
          <Reveal delay={0.1}><p className="max-w-md text-white/70 md:justify-self-end">Drag to rotate. This depth view is built from the original pack photograph — layered, lit and mirrored in real time. Packaging is never redrawn or altered.</p></Reveal>
        </div>

        <div className="grid gap-5 lg:grid-cols-[1.6fr_1fr]">
          <div className="relative h-[480px] overflow-hidden rounded-[2rem] ring-1 ring-white/10 sm:h-[600px] lg:h-[680px]">
            <AnimatePresence initial={false}>
              <motion.div key={product.id + 's'} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.9 }}
                style={{ background: `radial-gradient(55% 50% at 50% 55%, ${product.glow}${dark ? 'aa' : '88'}, transparent 72%), linear-gradient(170deg, ${product.stage[0]}, ${product.stage[1]})` }} />
            </AnimatePresence>
            <span className="display pointer-events-none absolute inset-x-0 top-[8%] select-none text-center text-[clamp(4rem,14vw,11rem)] font-extrabold uppercase leading-none text-white/[0.09]" aria-hidden="true">{brand.display}</span>

            <div className="absolute inset-0 cursor-grab touch-none active:cursor-grabbing" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} role="img" aria-label={`Interactive 3D view of ${brand.display} ${product.flavour}`}>
              {can3D ? (
                <Suspense fallback={<div className="absolute inset-0 grid place-items-center text-sm text-white/60">Loading studio…</div>}>
                  <StudioScene url={product.image} ctl={ctl} lightTone={!dark} visible={visible} />
                </Suspense>
              ) : <TiltFallback product={product} />}
            </div>

            <div className="absolute inset-x-0 bottom-4 flex items-center justify-center gap-2">
              <button className="grid h-11 w-11 place-items-center rounded-full bg-black/40 backdrop-blur transition hover:bg-gold hover:text-forest" onClick={() => nudge(-0.35)} aria-label="Rotate left"><ChevronLeft size={18} /></button>
              <button className="grid h-11 w-11 place-items-center rounded-full bg-black/40 backdrop-blur transition hover:bg-gold hover:text-forest" onClick={toggleAuto} aria-label={auto ? 'Pause auto-rotate' : 'Resume auto-rotate'}>{auto ? <Pause size={16} /> : <Play size={16} />}</button>
              <button className="grid h-11 w-11 place-items-center rounded-full bg-black/40 backdrop-blur transition hover:bg-gold hover:text-forest" onClick={reset} aria-label="Reset view"><RotateCcw size={16} /></button>
              <button className="grid h-11 w-11 place-items-center rounded-full bg-black/40 backdrop-blur transition hover:bg-gold hover:text-forest" onClick={() => nudge(0.35)} aria-label="Rotate right"><ChevronRight size={18} /></button>
            </div>
            <span className="absolute left-5 top-5 flex items-center gap-2 rounded-full bg-black/35 px-3 py-1.5 text-[0.65rem] font-extrabold uppercase tracking-[0.18em] backdrop-blur"><Move3d size={14} /> Drag to rotate</span>
          </div>

          <div className="flex flex-col rounded-[2rem] bg-white/[0.04] p-6 ring-1 ring-white/10 md:p-8">
            <p className="eyebrow text-gold">{brand.display}</p>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={product.id} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.4 }}>
                <h3 className="display mt-3 text-4xl font-extrabold leading-none md:text-5xl">{product.flavour}</h3>
                <p className="mt-3 text-sm font-bold uppercase tracking-[0.16em] text-white/60">{product.size ? `${product.size} · confirmed` : product.group}</p>
              </motion.div>
            </AnimatePresence>

            <p className="mt-8 text-[0.7rem] font-extrabold uppercase tracking-[0.2em] text-white/50">Brand</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {brands.map((b) => (
                <button key={b.id} aria-pressed={b.id === product.brand} onClick={() => selectProduct(products.find((p) => p.brand === b.id).id)}
                  className={`rounded-full border px-3.5 py-2 text-xs font-extrabold tracking-wide transition ${b.id === product.brand ? 'border-gold bg-gold text-forest' : 'border-white/20 text-white/80 hover:border-white'}`}>{b.display}</button>
              ))}
            </div>
            <p className="mt-6 text-[0.7rem] font-extrabold uppercase tracking-[0.2em] text-white/50">Flavour</p>
            <div className="mt-3 flex max-h-[220px] flex-wrap gap-2 overflow-y-auto pr-1">
              {sameBrand.map((p) => (
                <button key={p.id} aria-pressed={p.id === product.id} onClick={() => selectProduct(p.id)}
                  className={`rounded-xl border px-3 py-2 text-left text-xs font-bold leading-tight transition ${p.id === product.id ? 'border-white bg-white text-forest' : 'border-white/15 text-white/80 hover:border-white/60'}`}>
                  {p.flavour}{p.size && <span className="block text-[0.65rem] font-semibold opacity-60">{p.size}</span>}
                </button>
              ))}
            </div>

            <div className="mt-auto flex items-center justify-between gap-3 pt-8">
              <button className="btn btn-ghost-light !py-3" onClick={() => step(-1)}><ChevronLeft size={16} /> Prev</button>
              <button className="btn btn-gold !py-3" onClick={() => step(1)}>Next <ChevronRight size={16} /></button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
