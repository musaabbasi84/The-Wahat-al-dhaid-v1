import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { nav } from '../data/site'
import { scrollToId } from '../hooks/utils'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  useEffect(() => {
    const els = nav.map((n) => document.getElementById(n.id)).filter(Boolean)
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const esc = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', esc)
    return () => { window.removeEventListener('keydown', esc); document.body.style.overflow = '' }
  }, [open])

  const go = (id) => { setOpen(false); setTimeout(() => scrollToId(id), open ? 250 : 0) }
  const light = !scrolled && !open

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled ? 'bg-cream/85 backdrop-blur-md shadow-[0_8px_30px_-18px_rgba(7,91,53,0.5)] py-2.5' : 'bg-transparent py-5'
        }`}
      >
        <div className="wrap flex items-center justify-between gap-4">
          <a href="#home" onClick={(e) => { e.preventDefault(); go('home') }} className="flex items-center gap-3 group" aria-label="THE WAHAT AL DHAID — home">
            <img src="/assets/brand/logo.png" alt="Wahat Al Dhaid logo" width="64" height="43" className={`h-10 w-auto transition-transform duration-500 group-hover:scale-110 ${light ? 'drop-shadow-[0_2px_10px_rgba(0,0,0,.35)]' : ''}`} />
            <span className={`display whitespace-nowrap text-[0.82rem] font-extrabold leading-[1.05] tracking-tight transition-colors sm:text-[0.95rem] ${light ? 'text-white' : 'text-forest'}`}>
              THE <span className="sm:block">WAHAT AL DHAID</span>
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-1" aria-label="Primary">
            {nav.map((n) => (
              <a
                key={n.id}
                href={`#${n.id}`}
                onClick={(e) => { e.preventDefault(); go(n.id) }}
                aria-current={active === n.id ? 'page' : undefined}
                className={`relative px-3.5 py-2 text-[0.8rem] font-bold tracking-wide transition-colors ${light ? 'text-white/85 hover:text-white' : 'text-charcoal/75 hover:text-forest'}`}
              >
                {n.label}
                <span className={`absolute left-3.5 right-3.5 -bottom-0.5 h-[2px] origin-left rounded bg-gold transition-transform duration-500 ${active === n.id ? 'scale-x-100' : 'scale-x-0'}`} />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <span className="hidden sm:block">
              <a href="#products" onClick={(e) => { e.preventDefault(); go('products') }} className="btn btn-gold !py-3 !px-5 !text-[0.72rem]">
                Explore Products <ArrowUpRight size={16} />
              </a>
            </span>
            <button
              className={`lg:hidden grid h-11 w-11 place-items-center rounded-full border transition-colors ${light ? 'border-white/40 text-white' : 'border-forest/30 text-forest'}`}
              onClick={() => setOpen(true)} aria-label="Open menu" aria-expanded={open}
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[60] bg-forest text-white flex flex-col"
            initial={{ clipPath: 'circle(0% at 92% 4%)' }} animate={{ clipPath: 'circle(150% at 92% 4%)' }} exit={{ clipPath: 'circle(0% at 92% 4%)' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            role="dialog" aria-modal="true" aria-label="Menu"
          >
            <div className="wrap flex items-center justify-between py-5">
              <img src="/assets/brand/logo.png" alt="" width="64" height="43" className="h-10 w-auto" />
              <button className="grid h-11 w-11 place-items-center rounded-full border border-white/40" onClick={() => setOpen(false)} aria-label="Close menu"><X size={20} /></button>
            </div>
            <nav className="wrap flex-1 flex flex-col justify-center gap-1" aria-label="Mobile">
              {nav.map((n, i) => (
                <motion.a
                  key={n.id} href={`#${n.id}`} onClick={(e) => { e.preventDefault(); go(n.id) }}
                  initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 + i * 0.07, duration: 0.6 }}
                  className="display text-[2.4rem] font-extrabold leading-tight border-b border-white/10 py-3 flex items-baseline justify-between"
                >
                  {n.label} <span className="text-gold text-sm font-bold">0{i + 1}</span>
                </motion.a>
              ))}
            </nav>
            <div className="wrap pb-8">
              <button onClick={() => go('products')} className="btn btn-gold w-full">Explore Products <ArrowUpRight size={16} /></button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
