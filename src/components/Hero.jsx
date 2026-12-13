import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { scrollToId, useCan3D, useInViewFlag } from '../hooks/utils'
import { site } from '../data/site'

gsap.registerPlugin(ScrollTrigger)
const HeroScene = lazy(() => import('./ThreeDScene').then((m) => ({ default: m.HeroScene })))
const ease = [0.22, 1, 0.36, 1]

/** Lightweight (no WebGL) composition used on phones, reduced-motion users and GPU-less browsers. */
function HeroFallback() {
  const items = [
    { src: '/assets/products/loaded1l-pomegranate.webp', cls: 'left-[8%] bottom-[2%] h-[78%]', d: 0.3, r: -6 },
    { src: '/assets/products/chunki-mango.webp', cls: 'left-[30%] bottom-[0%] h-[88%] z-10', d: 0.45, r: 2 },
    { src: '/assets/products/fasst-bottle-300ml.webp', cls: 'right-[24%] bottom-[2%] h-[76%]', d: 0.6, r: 5 },
    { src: '/assets/products/creamia-strawberry.webp', cls: 'right-[2%] bottom-[0%] h-[60%] z-20', d: 0.75, r: 8 },
    { src: '/assets/fruit/pomegranate.webp', cls: 'left-[2%] top-[4%] h-[20%]', d: 0.9, r: 20 },
    { src: '/assets/fruit/guava.webp', cls: 'right-[6%] top-[0%] h-[18%]', d: 1, r: -15 },
  ]
  return (
    <div className="relative mx-auto h-[360px] w-full max-w-[560px] sm:h-[440px] md:h-[520px]" aria-hidden="true">
      {items.map((it, i) => (
        <motion.img
          key={i} src={it.src} alt="" loading={i < 4 ? 'eager' : 'lazy'} decoding="async"
          className={`absolute w-auto object-contain drop-shadow-[0_24px_30px_rgba(0,0,0,.35)] ${it.cls}`}
          initial={{ opacity: 0, y: 60, rotate: it.r * 2 }} animate={{ opacity: 1, y: 0, rotate: it.r }}
          transition={{ duration: 1.1, delay: it.d, ease }}
          style={{ animation: `heroFloat ${5 + i * 0.7}s ease-in-out ${i * 0.3}s infinite alternate` }}
        />
      ))}
      <style>{`@keyframes heroFloat { from { translate: 0 0 } to { translate: 0 -14px } } @media (prefers-reduced-motion: reduce){ @keyframes heroFloat { from{translate:0 0} to{translate:0 0} } }`}</style>
    </div>
  )
}

export default function Hero() {
  const sec = useRef(null)
  const textRef = useRef(null)
  const progress = useRef(0)
  const can3D = useCan3D()
  const visible = useInViewFlag(sec, '0px')
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sec.current, start: 'top top', end: 'bottom top', scrub: true,
        onUpdate: (self) => { progress.current = self.progress },
      })
      gsap.to(textRef.current, { yPercent: -18, opacity: 0.15, ease: 'none', scrollTrigger: { trigger: sec.current, start: 'top top', end: 'bottom 20%', scrub: true } })
      gsap.to('.hero-blob', { yPercent: -35, ease: 'none', stagger: 0.1, scrollTrigger: { trigger: sec.current, start: 'top top', end: 'bottom top', scrub: true } })
    }, sec)
    return () => ctx.revert()
  }, [])

  useEffect(() => { const t = setTimeout(() => setReady(true), 200); return () => clearTimeout(t) }, [])

  return (
    <section id="home" ref={sec} className="relative isolate overflow-hidden bg-[#04301c] text-white grain" style={{ minHeight: '100svh' }} aria-label="Introduction">
      {/* atmosphere */}
      <div className="absolute inset-0 -z-10" style={{ background: 'radial-gradient(70% 90% at 78% 45%, #0b7a44 0%, #075b35 38%, #04301c 78%), #04301c' }} />
      <div className="hero-blob absolute -right-24 top-[8%] -z-10 h-[520px] w-[520px] animate-morph bg-gold/25 blur-3xl" />
      <div className="hero-blob absolute left-[-10%] bottom-[-10%] -z-10 h-[460px] w-[460px] animate-morph bg-leaf/50 blur-3xl" style={{ animationDelay: '-6s' }} />
      <svg className="absolute inset-0 -z-10 h-full w-full opacity-[0.07]" aria-hidden="true">
        <defs><pattern id="hx" width="56" height="97" patternUnits="userSpaceOnUse" patternTransform="scale(1.1)"><path d="M28 0l28 16v32L28 64 0 48V16zM28 64l28 16v17M28 64L0 80v17" fill="none" stroke="#fff" strokeWidth="1" /></pattern></defs>
        <rect width="100%" height="100%" fill="url(#hx)" />
      </svg>

      {/* 3D or fallback */}
      {can3D ? (
        <div className="absolute inset-0 z-0" aria-hidden="true">
          <Suspense fallback={null}>
            {ready && <HeroScene progress={progress} visible={visible} eventSource={sec} />}
          </Suspense>
        </div>
      ) : null}

      <div className="wrap relative z-10 flex min-h-[100svh] flex-col justify-center pb-24 pt-28 lg:pt-24" ref={textRef}>
        <div className="grid items-center gap-6 lg:grid-cols-12">
          <div className="lg:col-span-6 xl:col-span-6">
            <motion.p className="eyebrow mb-6 text-gold" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.1, ease }}>
              <span lang="ar" className="font-arabic text-base tracking-normal normal-case">{site.arabic}</span> · {site.tagline}
            </motion.p>
            <h1 className="display text-[clamp(2.6rem,6vw,6.2rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.045em]" aria-label="Discover a world of refreshment.">
              {['DISCOVER A', 'WORLD OF'].map((l, i) => (
                <span key={l} className="block pb-[0.06em]" style={{ clipPath: 'inset(0 -60vw 0 0)' }}>
                  <motion.span className="block" initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: 1, delay: 0.25 + i * 0.12, ease }}>{l}</motion.span>
                </span>
              ))}
              <span className="block pb-[0.06em]" style={{ clipPath: 'inset(0 -60vw 0 0)' }}>
                <motion.span className="block text-gold" initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: 1, delay: 0.5, ease }}>REFRESHMENT.</motion.span>
              </span>
            </h1>
            <motion.p className="mt-7 max-w-[34rem] text-[1.05rem] leading-relaxed text-white/80 md:text-lg" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.85, ease }}>
              Explore a diverse collection of beverages and quality products, bringing flavour, freshness and enjoyment to everyday moments.
            </motion.p>
            <motion.div className="mt-9 flex flex-wrap gap-3" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 1, ease }}>
              <button className="btn btn-gold" onClick={() => scrollToId('products')}>Explore Products <ArrowUpRight size={17} /></button>
              <button className="btn btn-ghost-light" onClick={() => scrollToId('brands')}>Discover Our Brands</button>
            </motion.div>
          </div>

          {!can3D && (
            <div className="lg:col-span-6 mt-4"><HeroFallback /></div>
          )}
        </div>

        <motion.dl className="absolute bottom-7 left-5 right-5 hidden items-end justify-between gap-6 text-white/80 md:left-10 md:right-10 md:flex" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5, duration: 1 }}>
          <div className="flex gap-10">
            {[[`${site.established}`, 'Established'], [site.yearsExperience, 'Years of experience'], ['7', 'Beverage brands']].map(([v, l]) => (
              <div key={l}><dt className="sr-only">{l}</dt><dd className="display text-3xl font-extrabold text-white">{v}<span className="block text-[0.68rem] font-bold uppercase tracking-[0.2em] text-white/60">{l}</span></dd></div>
            ))}
          </div>
          <button onClick={() => scrollToId('about')} className="group flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em]" aria-label="Scroll to About">
            Scroll <span className="grid h-11 w-11 place-items-center rounded-full border border-white/40 transition-colors group-hover:bg-gold group-hover:text-forest"><ArrowDown size={16} className="animate-bounce" /></span>
          </button>
        </motion.dl>
      </div>

      {/* liquid wave into the next section */}
      <svg className="absolute bottom-[-1px] left-0 z-10 w-full text-forest" viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true" height="46">
        <path fill="currentColor" d="M0 60V28c120 24 240 30 360 18S600 6 760 10s300 30 440 28 170-12 240-22v44Z" />
      </svg>
    </section>
  )
}
