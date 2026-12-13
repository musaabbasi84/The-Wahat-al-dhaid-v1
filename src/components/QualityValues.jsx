import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { values } from '../data/site'
import { Reveal } from './Motion'
import { prefersReducedMotion } from '../hooks/utils'

function Leaf({ className, delay = 0 }) {
  return (
    <motion.svg viewBox="0 0 80 120" className={`absolute text-leaf/60 ${className}`} aria-hidden="true"
      animate={{ y: [0, -16, 0], rotate: [0, 6, 0] }} transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay }}>
      <path d="M40 4C12 34 4 70 40 116c36-46 28-82 0-112Z" fill="currentColor" /><path d="M40 20v96" stroke="#04301c" strokeWidth="2" opacity=".35" />
    </motion.svg>
  )
}

export default function QualityValues() {
  const [active, setActive] = useState(0)
  const [hold, setHold] = useState(false)
  useEffect(() => {
    if (hold || prefersReducedMotion()) return
    const t = setInterval(() => setActive((a) => (a + 1) % values.length), 3600)
    return () => clearInterval(t)
  }, [hold])

  return (
    <section id="values" className="relative isolate overflow-hidden bg-[#04301c] py-24 text-white md:py-36" aria-labelledby="values-title">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(60%_60%_at_85%_20%,#0b7a4455,transparent_70%),radial-gradient(40%_50%_at_10%_90%,#f5c52b22,transparent_70%)]" />
      <Leaf className="-left-4 top-16 h-40 -rotate-12" /><Leaf className="right-10 top-1/3 h-28 rotate-45" delay={1.5} /><Leaf className="bottom-10 left-1/3 h-24 rotate-[160deg]" delay={3} />

      <div className="wrap grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:items-center">
        <div>
          <Reveal><p className="eyebrow text-gold">Quality &amp; brand values</p></Reveal>
          <h2 id="values-title" className="sr-only">Excellence, Integrity, Global Vision, Purity and Quality, Food Safety, Customer Trust</h2>
          <ul className="mt-8" onMouseLeave={() => setHold(false)}>
            {values.map((v, i) => (
              <li key={v.title}>
                <button
                  className="group flex w-full items-baseline gap-4 border-b border-white/10 py-2.5 text-left md:py-3"
                  onMouseEnter={() => { setActive(i); setHold(true) }} onFocus={() => { setActive(i); setHold(true) }} onClick={() => setActive(i)} aria-pressed={active === i}
                >
                  <span className="w-8 shrink-0 text-xs font-extrabold tabular-nums text-gold">0{i + 1}</span>
                  <span className={`display text-[clamp(2rem,5.2vw,4.6rem)] font-extrabold uppercase leading-[1] tracking-tight transition-all duration-500 ${active === i ? 'translate-x-3 text-white' : 'text-white/15 group-hover:text-white/40'}`}>{v.title}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative min-h-[260px] rounded-[2rem] border border-white/10 bg-white/[0.04] p-8 backdrop-blur-sm md:p-10" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.div key={active} initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -14 }} transition={{ duration: 0.5 }}>
              <span className="display text-8xl font-extrabold leading-none text-gold/90">0{active + 1}</span>
              <h3 className="display mt-4 text-3xl font-extrabold uppercase">{values[active].title}</h3>
              <p className="mt-4 text-lg leading-relaxed text-white/75">{values[active].text}</p>
            </motion.div>
          </AnimatePresence>
          <div className="mt-8 flex gap-1.5" aria-hidden="true">
            {values.map((_, i) => <span key={i} className={`h-1 flex-1 rounded-full transition-colors duration-500 ${i === active ? 'bg-gold' : 'bg-white/15'}`} />)}
          </div>
        </div>
      </div>
      <p className="serif mt-16 text-center text-2xl italic text-gold/90 md:text-3xl">“Excellence. Integrity. Global Vision.”</p>
    </section>
  )
}
