import { useState } from 'react'
import { motion } from 'framer-motion'
import { Apple, Citrus, GlassWater, Milk, Zap } from 'lucide-react'
import { divisions } from '../data/site'
import { Reveal, SplitHeadline } from './Motion'

const icons = { Apple, Citrus, GlassWater, Milk, Zap }

export default function BusinessDivisions() {
  const [active, setActive] = useState(0)
  return (
    <section id="divisions" className="relative overflow-hidden bg-cream py-24 md:py-32" aria-labelledby="divisions-title">
      <div className="wrap">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Reveal><p className="eyebrow text-leaf">Business divisions</p></Reveal>
            <SplitHeadline as="h2" text={'A WORLD OF\nFOOD & BEVERAGES.'} className="display mt-4 text-[clamp(2.6rem,6vw,5.4rem)] font-extrabold uppercase leading-[0.92] text-forest" highlight={['BEVERAGES']} highlightClass="serif italic font-semibold normal-case text-leaf" />
            <span id="divisions-title" className="sr-only">Business divisions</span>
          </div>
          <Reveal delay={0.1}><p className="max-w-md text-charcoal/70">Our business focuses on quality food and beverage products, fruit-based ingredients and refreshing drinks, backed by our commitment to food safety, product quality and customer satisfaction.</p></Reveal>
        </div>

        <div className="flex flex-col gap-3 lg:h-[620px] lg:flex-row" role="list">
          {divisions.map((d, i) => {
            const Icon = icons[d.icon]
            const on = active === i
            return (
              <motion.div
                key={d.id} role="listitem"
                initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-5% 0px' }} transition={{ duration: 0.7, delay: i * 0.06 }}
                className="relative min-h-[96px] cursor-pointer overflow-hidden rounded-[1.6rem] text-white transition-[flex-grow,min-height] duration-[700ms] ease-[cubic-bezier(.22,1,.36,1)] max-lg:data-[on=true]:min-h-[340px] lg:min-h-0"
                style={{ flex: on ? '5 1 0%' : '1 1 0%', background: d.hue }}
                data-on={on}
                onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)} onClick={() => setActive(i)}
                tabIndex={0} aria-label={`${d.title}. ${d.note}`}
              >
                <img src={d.image} alt="" loading="lazy" decoding="async" className={`absolute inset-0 h-full w-full object-cover transition-all duration-[900ms] ${on ? 'scale-100 opacity-100 saturate-100' : 'scale-110 opacity-60 saturate-50'}`} />
                <div className="absolute inset-0 transition-opacity duration-700" style={{ background: `linear-gradient(180deg, ${d.hue}${on ? '22' : 'cc'} 0%, ${d.hue}${on ? 'ee' : 'f2'} 100%)` }} />

                <span className="absolute left-5 top-5 text-xs font-extrabold tracking-[0.2em] text-white/80">0{i + 1}</span>
                <span className={`absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-white/15 backdrop-blur transition-transform duration-500 ${on ? 'rotate-[360deg] scale-110' : ''}`}><Icon size={20} /></span>

                {/* collapsed (desktop): vertical label */}
                <h3 className={`display absolute bottom-6 left-5 hidden text-xl font-extrabold uppercase tracking-tight transition-opacity duration-300 [writing-mode:vertical-rl] rotate-180 lg:block ${on ? 'opacity-0' : 'opacity-100 delay-300'}`}>{d.title}</h3>

                <div className={`absolute inset-x-0 bottom-0 p-6 transition-all duration-700 max-lg:static max-lg:pt-16 lg:p-8 ${on ? 'translate-y-0 opacity-100 delay-200' : 'pointer-events-none translate-y-6 opacity-0 max-lg:hidden'}`}>
                  <h3 className="display text-3xl font-extrabold uppercase leading-none tracking-tight md:text-4xl lg:whitespace-nowrap">{d.title}</h3>
                  <p className="mt-3 max-w-xs text-[0.95rem] leading-relaxed text-white/90">{d.note}</p>
                </div>
                <h3 className={`display absolute bottom-5 left-5 right-16 text-xl font-extrabold uppercase lg:hidden ${on ? 'hidden' : ''}`}>{d.title}</h3>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
