import { useEffect, useRef, useState } from 'react'
import { animate, motion, useInView, useScroll, useTransform } from 'framer-motion'
import { Reveal, SplitHeadline } from './Motion'
import { site } from '../data/site'

function Counter({ to, from = 0, suffix = '', plain = false }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })
  const [v, setV] = useState(from)
  useEffect(() => {
    if (!inView) return
    const c = animate(from, to, { duration: 1.8, ease: [0.22, 1, 0.36, 1], onUpdate: (x) => setV(Math.round(x)) })
    return () => c.stop()
  }, [inView, from, to])
  return <span ref={ref}>{plain ? v : v.toLocaleString()}{suffix}</span>
}

export default function About() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y1 = useTransform(scrollYProgress, [0, 1], ['6%', '-10%'])
  const y2 = useTransform(scrollYProgress, [0, 1], ['-4%', '12%'])
  const y3 = useTransform(scrollYProgress, [0, 1], ['10%', '-6%'])
  const scale = useTransform(scrollYProgress, [0, 0.5], [1.12, 1])

  return (
    <section id="about" ref={ref} className="relative overflow-hidden bg-cream py-24 md:py-36" aria-labelledby="about-title">
      <div className="pointer-events-none absolute -left-40 top-20 h-[480px] w-[480px] animate-morph bg-gold/20 blur-3xl" aria-hidden="true" />
      <div className="wrap relative grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-6 lg:pt-6">
          <Reveal><p className="eyebrow text-leaf">About the group</p></Reveal>
          <SplitHeadline
            as="h2" text={'MORE THAN PRODUCTS.\nA WORLD OF\nPOSSIBILITIES.'}
            className="display mt-6 text-[clamp(2.3rem,5vw,4.6rem)] font-extrabold uppercase leading-[0.93] text-forest" delay={0.05}
            highlight={['POSSIBILITIES']} highlightClass="text-leaf italic serif !font-semibold normal-case"
          />
          <span id="about-title" className="sr-only">More than products. A world of possibilities.</span>

          <div className="mt-10 grid gap-6 text-[1.04rem] leading-[1.75] text-charcoal/80 md:grid-cols-2 md:gap-8">
            <Reveal delay={0.1}><p>For over 16 years, Wahat Al Dhaid has focused on <strong className="text-forest">food safety and high product quality standards</strong> — earning a reputation as a lasting partner that customers can rely upon and trust.</p></Reveal>
            <Reveal delay={0.2}><p>Since the company was founded in 2009, we have provided premium fruit ingredient solutions that reflect our passion and customer-oriented approach to our business.</p></Reveal>
          </div>
          <Reveal delay={0.25}>
            <p className="serif mt-8 border-l-4 border-gold pl-5 text-[1.35rem] italic leading-snug text-forest">
              A family-owned food and beverage group with a long established reputation for reliability, integrity and operational excellence.
            </p>
          </Reveal>

          <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-forest/15 pt-8 sm:grid-cols-4">
            <div><dd className="display text-5xl font-extrabold text-forest"><Counter from={1990} to={site.established} plain /></dd><dt className="mt-1 text-[0.7rem] font-bold uppercase tracking-[0.18em] text-charcoal/60">Established</dt></div>
            <div><dd className="display text-5xl font-extrabold text-forest"><Counter to={16} suffix="+" /></dd><dt className="mt-1 text-[0.7rem] font-bold uppercase tracking-[0.18em] text-charcoal/60">Years of experience</dt></div>
            <div><dd className="display text-[1.9rem] font-extrabold leading-tight text-forest">Family-<br />owned</dd><dt className="mt-1 text-[0.7rem] font-bold uppercase tracking-[0.18em] text-charcoal/60">Food &amp; beverage</dt></div>
            <div><dd className="display text-[1.9rem] font-extrabold leading-tight text-forest">Food<br />safety</dd><dt className="mt-1 text-[0.7rem] font-bold uppercase tracking-[0.18em] text-charcoal/60">Our core focus</dt></div>
          </dl>
        </div>

        {/* editorial image collage — the company's own flavoured-milk photography */}
        <div className="relative min-h-[600px] lg:col-span-6 lg:min-h-[720px]">
          <motion.figure style={{ y: y1 }} className="absolute right-0 top-0 h-[44%] w-[86%] overflow-hidden rounded-[2rem] rounded-tr-[8rem] shadow-2xl shadow-forest/30">
            <motion.img style={{ scale }} src="/assets/gallery/milk-collage.webp" width="720" height="525" alt="Wahat Al Dhaid flavoured milk bottles — banana, dates khajoor, pista zafran, strawberry, salted caramel and double chocolate — among fruit, nuts and chocolate" loading="lazy" decoding="async" className="h-full w-full object-cover object-[50%_35%]" />
          </motion.figure>
          <motion.figure style={{ y: y2 }} className="absolute bottom-[3%] left-0 h-[52%] w-[48%] overflow-hidden rounded-[2rem] rounded-bl-[6rem] border-[6px] border-cream shadow-xl">
            <img src="/assets/gallery/milk-poster.webp" width="896" height="1200" alt="Fresh Flavoured Milk — strawberry, salted caramel and double chocolate bottles" loading="lazy" decoding="async" className="h-full w-full object-cover object-[50%_100%]" />
          </motion.figure>
          <motion.figure style={{ y: y3 }} className="absolute bottom-0 right-[2%] h-[44%] w-[46%] overflow-hidden rounded-[2rem] rounded-br-[5rem] border-[6px] border-cream shadow-xl">
            <img src="/assets/divisions/food.webp" width="672" height="500" alt="A basket of fresh apples, oranges, grapes and pineapple" loading="lazy" decoding="async" className="h-full w-full object-cover object-[50%_45%]" />
          </motion.figure>
          <div className="absolute left-[1%] top-[16%] z-10 flex h-24 w-24 items-center justify-center rounded-full bg-forest p-3 text-center text-gold shadow-xl md:h-28 md:w-28">
            <span className="serif text-sm italic leading-tight">Since<br /><span className="display text-2xl not-italic font-extrabold">{site.established}</span></span>
          </div>
        </div>
      </div>
    </section>
  )
}
