import { brands } from '../data/brands'

export default function Marquee() {
  const items = [...brands, ...brands]
  return (
    <div className="relative overflow-hidden bg-forest py-5 text-gold" aria-hidden="true">
      <div className="flex w-max animate-marquee items-center gap-10 whitespace-nowrap">
        {items.map((b, i) => (
          <span key={i} className="flex items-center gap-10">
            <span className="display text-3xl font-extrabold uppercase tracking-tight md:text-4xl">{b.display}</span>
            <svg width="26" height="26" viewBox="0 0 26 26" className="shrink-0 text-white/80"><path fill="currentColor" d="M13 1c2.2 0 3.6 1.9 3.3 4 2-.8 4.2.3 4.6 2.4.4 2.1-1.2 3.6-3 4 1.7 1.2 2.2 3.5.8 5.1-1.4 1.6-3.7 1.4-5 0-.2 2.1-1.9 3.5-3.9 3.1-2.1-.4-3.2-2.5-2.4-4.4-2-.2-3.6-1.9-3.2-3.9.4-2 2.4-3 4.4-2.6C8.6 5.8 10.600 1 13 1Z"/></svg>
          </span>
        ))}
      </div>
    </div>
  )
}
