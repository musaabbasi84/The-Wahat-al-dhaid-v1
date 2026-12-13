import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { brandById } from '../data/brands'
import { useStore } from '../store'
import { Reveal, SplitHeadline } from './Motion'

const P = (n) => `/assets/products/${n}.webp`
const F = (n) => `/assets/fruit/${n}.webp`
const ease = [0.22, 1, 0.36, 1]

function Cta({ brand, tone = 'light' }) {
  const { selectBrand } = useStore()
  return (
    <button onClick={() => selectBrand(brand.id)} className={`btn !py-3 !px-5 !text-[0.72rem] ${tone === 'light' ? 'btn-gold' : 'btn-forest'}`} aria-label={`Explore ${brand.display} brand`}>
      Explore Brand <ArrowUpRight size={15} />
    </button>
  )
}

function Img({ src, className = '', style, alt = '' }) {
  return <img src={src} alt={alt} loading="lazy" decoding="async" draggable={false} className={`absolute object-contain drop-shadow-[0_22px_24px_rgba(0,0,0,.3)] ${className}`} style={style} />
}

function Card({ brand, span, className = '', children, delay = 0 }) {
  return (
    <motion.article
      id={`brand-${brand.id}`}
      className={`group relative isolate min-h-[560px] overflow-hidden rounded-[2rem] md:min-h-[610px] ${span} ${className}`}
      initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-6% 0px' }} transition={{ duration: 0.9, delay, ease }}
      aria-label={`${brand.display} — ${brand.categoryLabel}`}
    >
      {children}
    </motion.article>
  )
}

function Copy({ brand, light, className = '', title }) {
  return (
    <div className={`relative z-20 ${className}`}>
      <p className={`eyebrow ${light ? 'text-white/70' : 'text-black/55'}`}>{brand.categoryLabel}</p>
      {title}
      <p className={`mt-4 max-w-[26rem] text-[0.95rem] leading-relaxed ${light ? 'text-white/80' : 'text-black/65'}`}>{brand.description}</p>
      <div className="mt-6"><Cta brand={brand} tone={light ? 'light' : 'dark'} /></div>
    </div>
  )
}

export default function BrandShowcase() {
  const b = brandById
  return (
    <section id="brands" className="relative bg-[#efece0] py-24 md:py-32" aria-labelledby="brands-title">
      <div className="wrap">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Reveal><p className="eyebrow text-leaf">Our brands</p></Reveal>
            <SplitHeadline as="h2" text={'SEVEN BRANDS.\nONE STANDARD.'} className="display mt-4 text-[clamp(2.6rem,6vw,5.4rem)] font-extrabold uppercase leading-[0.92] text-forest" highlight={['STANDARD.']} highlightClass="serif italic font-semibold normal-case text-leaf" />
            <span id="brands-title" className="sr-only">Our brands</span>
          </div>
          <Reveal delay={0.1}><p className="max-w-sm text-charcoal/70">From a stimulant drink to fresh-squeezed juice and flavoured milk — each brand has its own identity and the same promise of purity and quality.</p></Reveal>
        </div>

        <div className="grid gap-5 md:grid-cols-12">
          {/* 1 — FASST */}
          <Card brand={b.fasst} span="md:col-span-7" className="bg-[#08080b] text-white">
            <div className="absolute inset-0 -z-10 bg-[radial-gradient(60%_70%_at_75%_40%,#5a0a0f,transparent_70%),radial-gradient(40%_50%_at_95%_90%,#1a4cff55,transparent_70%)]" />
            <img src="/assets/lifestyle/fasst-campaign.webp" alt="FASST stimulant drink campaign visual" loading="lazy" decoding="async" className="absolute right-0 top-0 -z-[5] h-full w-[62%] object-cover object-[50%_40%] transition-transform duration-[1200ms] group-hover:scale-105 [mask-image:linear-gradient(90deg,transparent,#000_38%)] max-md:w-full max-md:opacity-50" />
            <Copy brand={b.fasst} light className="p-8 md:p-12 md:max-w-[60%]"
              title={<h3 className="display mt-5 text-[clamp(3.6rem,8vw,6.6rem)] font-extrabold italic leading-[0.85] tracking-[-0.05em] [text-shadow:0_0_40px_#ff2d2d88]">FASST</h3>} />
            <p className="absolute bottom-6 left-8 z-20 text-xs font-extrabold uppercase tracking-[0.25em] text-red-400 md:left-12">{b.fasst.tagline}</p>
          </Card>

          {/* 2 — CHUNKI */}
          <Card brand={b.chunki} span="md:col-span-5" delay={0.08} className="text-[#0d3b1f]" >
            <div className="absolute inset-0 -z-10" style={{ background: 'linear-gradient(160deg,#f2f7c8 0%,#ffe08a 60%,#f9a93a 130%)' }} />
            <span className="display outline-text absolute -right-4 top-24 -z-[1] select-none text-[9rem] font-extrabold leading-none text-[#2c8a34]/35" aria-hidden="true">CHUNKI</span>
            <Copy brand={b.chunki} className="p-8 md:p-10" title={<h3 className="display mt-4 text-6xl font-extrabold leading-none tracking-tight text-[#0d5a28]">CHUNKI</h3>} />
            <Img src={P('chunki-pomegranate')} className="bottom-[-3%] left-[2%] h-[44%] -rotate-6 transition-transform duration-700 group-hover:-translate-y-4 group-hover:-rotate-12" />
            <Img src={P('chunki-orange')} className="bottom-[-4%] left-[32%] z-10 h-[50%] transition-transform duration-700 group-hover:-translate-y-6" />
            <Img src={P('chunki-mango')} className="bottom-[-3%] right-[4%] h-[46%] rotate-6 transition-transform duration-700 group-hover:-translate-y-4 group-hover:rotate-12" />
            <Img src={F('mango')} className="right-[6%] top-[10%] z-10 h-16 rotate-12 animate-pulse" />
          </Card>

          {/* 3 — LOADED */}
          <Card brand={b.loaded} span="md:col-span-5" delay={0.04} className="bg-[#0b2a19] text-white">
            <div className="absolute inset-0 -z-10 bg-[radial-gradient(70%_50%_at_50%_100%,#2f8a46,transparent_70%),linear-gradient(#0b2a19,#07170e)]" />
            <Copy brand={b.loaded} light className="p-8 md:p-10" title={<h3 className="display mt-4 text-6xl font-extrabold leading-none tracking-tight">LO<span className="text-gold">A</span>DED</h3>} />
            {['loaded1l-cocktail', 'loaded1l-mango', 'loaded1l-pomegranate', 'loaded1l-blackcurrant', 'loaded1l-apple'].map((n, i) => (
              <Img key={n} src={P(n)} className="bottom-[-6%] h-[42%] transition-transform duration-700 group-hover:-translate-y-5" style={{ left: `${3 + i * 18.5}%`, zIndex: i === 2 ? 5 : 1, transitionDelay: `${i * 50}ms`, transform: undefined }} />
            ))}
          </Card>

          {/* 4 — FRESH */}
          <Card brand={b.fresh} span="md:col-span-7" delay={0.08} className="bg-[#f6f0e1] text-[#17301f]">
            <svg className="absolute -right-24 -top-24 -z-10 h-[520px] w-[520px] text-[#0f7a42]/15" viewBox="0 0 200 200" fill="none" stroke="currentColor" aria-hidden="true">
              {[30, 50, 70, 90].map((r) => <circle key={r} cx="100" cy="100" r={r} strokeWidth="0.6" />)}
            </svg>
            <Copy brand={b.fresh} className="p-8 md:p-12 md:max-w-[42%]" title={<h3 className="display mt-5 text-[clamp(3rem,5.6vw,5.2rem)] font-extrabold leading-[0.85] tracking-tight text-[#0f7a42]">FRESH</h3>} />
            <div className="absolute bottom-[3%] left-[40%] right-[2%] hidden h-[80%] items-end justify-center md:flex">
              <div className="absolute inset-x-0 bottom-[2%] h-px bg-[#0f7a42]/30" />
              {['fresh-pomegranate', 'fresh-orange', 'fresh-mango', 'fresh-apple'].map((n, i) => (
                <img key={n} src={P(n)} alt="" loading="lazy" decoding="async" draggable={false} className="relative -mx-2 h-full w-auto min-w-0 object-contain drop-shadow-[0_22px_22px_rgba(0,0,0,.28)] transition-transform duration-700 group-hover:-translate-y-5" style={{ transitionDelay: `${i * 60}ms`, rotate: `${(i - 1.5) * 2}deg` }} />
              ))}
            </div>
            <div className="relative z-10 mt-2 flex justify-center gap-2 px-6 pb-8 md:hidden">
              {['fresh-pomegranate', 'fresh-orange', 'fresh-mango', 'fresh-apple'].map((n) => <img key={n} src={P(n)} alt="" loading="lazy" className="h-48 w-auto object-contain" />)}
            </div>
          </Card>

          {/* 5 — t2 */}
          <Card brand={b.t2} span="md:col-span-4" className="bg-[#cfe8b8] text-white">
            <img src="/assets/lifestyle/t2-tropics.webp" alt="t2 bottled fruit beverages on a tropical beach" loading="lazy" decoding="async" className="absolute inset-0 -z-10 h-full w-full object-cover object-[60%_30%] transition-transform duration-[1400ms] group-hover:scale-110" />
            <div className="absolute inset-0 -z-[5] bg-gradient-to-t from-[#06301a]/95 via-[#06301a]/40 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-8">
              <p className="eyebrow text-white/80">{b.t2.categoryLabel}</p>
              <h3 className="display mt-3 text-7xl font-extrabold leading-none tracking-tighter">t2</h3>
              <p className="serif mt-2 text-xl italic text-gold">{b.t2.tagline}</p>
              <p className="mt-3 text-sm leading-relaxed text-white/80">{b.t2.description}</p>
              <div className="mt-5"><Cta brand={b.t2} /></div>
            </div>
          </Card>

          {/* 6 — CREAMIA */}
          <Card brand={b.creamia} span="md:col-span-4" delay={0.06} className="bg-[#fbf6ea] text-[#12236b]">
            <div className="absolute -left-20 top-1/3 -z-10 h-80 w-80 animate-morph bg-[#ffd3dc]/70 blur-2xl" />
            <div className="absolute -right-16 bottom-1/4 -z-10 h-72 w-72 animate-morph bg-[#fbe48a]/70 blur-2xl" style={{ animationDelay: '-5s' }} />
            <Copy brand={b.creamia} className="p-8" title={<h3 className="display mt-4 text-5xl font-extrabold leading-none tracking-tight text-[#1f3fa8]">CREAMIA</h3>} />
            {['creamia-khajoor', 'creamia-strawberry', 'creamia-pista-zafran', 'creamia-banana'].map((n, i) => (
              <Img key={n} src={P(n)} className="bottom-[-4%] h-[34%] transition-transform duration-700 group-hover:-translate-y-4" style={{ left: `${2 + i * 24}%`, rotate: `${(i - 1.5) * 4}deg`, transitionDelay: `${i * 50}ms` }} />
            ))}
          </Card>

          {/* 7 — TEA FRESH */}
          <Card brand={b.teafresh} span="md:col-span-4" delay={0.12} className="bg-[#2a160e] text-[#fff4e6]">
            <div className="absolute inset-0 -z-10 bg-[radial-gradient(70%_50%_at_50%_95%,#8a4a22,transparent_70%),linear-gradient(#2a160e,#1a0d08)]" />
            <Copy brand={b.teafresh} light className="p-8" title={<h3 className="display mt-4 text-5xl font-extrabold leading-[0.9] tracking-tight">TEA<br /><span className="text-[#ff7a52]">FRESH</span></h3>} />
            <Img src={P('teafresh-fullfat')} className="bottom-[-5%] left-[8%] h-[38%] -rotate-3 transition-transform duration-700 group-hover:-translate-y-4 group-hover:-rotate-6" />
            <Img src={P('teafresh-cardamom')} className="bottom-[-5%] right-[8%] h-[38%] rotate-3 transition-transform duration-700 group-hover:-translate-y-4 group-hover:rotate-6" />
          </Card>
        </div>

      </div>
    </section>
  )
}
