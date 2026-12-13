import { brands } from '../data/brands'
import { divisions, nav, site } from '../data/site'
import { scrollToId } from '../hooks/utils'
import { useStore } from '../store'

export default function Footer() {
  const { selectBrand } = useStore()
  const { contact } = site
  const link = 'text-white/70 transition-colors hover:text-gold text-left'
  return (
    <footer className="relative overflow-hidden bg-[#04301c] pt-20 text-white">
      <span className="display pointer-events-none absolute -bottom-10 left-1/2 -translate-x-1/2 select-none whitespace-nowrap text-[18vw] font-extrabold uppercase leading-none text-white/[0.04]" aria-hidden="true">WAHAT AL DHAID</span>
      <div className="wrap relative">
        <div className="grid gap-12 border-b border-white/10 pb-14 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-4">
              <img src="/assets/brand/logo.png" alt="Wahat Al Dhaid logo" width="96" height="65" loading="lazy" className="h-16 w-auto" />
              <div><p className="display text-xl font-extrabold leading-tight">THE WAHAT AL DHAID</p><p lang="ar" className="font-arabic text-lg text-gold">{site.arabic}</p></div>
            </div>
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-white/65">{site.group}. A family-owned food and beverage group focused on food safety and quality since {site.established}.</p>
            <p className="serif mt-5 italic text-gold">{site.tagline}</p>
            {contact.email && <a href={`mailto:${contact.email}`} className="mt-5 inline-block text-sm font-bold text-white hover:text-gold">{contact.email}</a>}
            {contact.social?.length > 0 && (
              <div className="mt-4 flex gap-3">{contact.social.map((s) => <a key={s.label} href={s.href} target="_blank" rel="noreferrer noopener" className="text-sm font-bold text-gold hover:underline">{s.label}</a>)}</div>
            )}
          </div>

          <nav aria-label="Footer navigation">
            <h2 className="mb-5 text-[0.7rem] font-extrabold uppercase tracking-[0.22em] text-gold">Navigate</h2>
            <ul className="space-y-3 text-sm">{nav.map((n) => <li key={n.id}><a className={link} href={`#${n.id}`} onClick={(e) => { e.preventDefault(); scrollToId(n.id) }}>{n.label}</a></li>)}</ul>
          </nav>
          <nav aria-label="Brands">
            <h2 className="mb-5 text-[0.7rem] font-extrabold uppercase tracking-[0.22em] text-gold">Brands</h2>
            <ul className="space-y-3 text-sm">{brands.map((b) => <li key={b.id}><button className={link} onClick={() => selectBrand(b.id)}>{b.display}</button></li>)}</ul>
          </nav>
          <nav aria-label="Business divisions">
            <h2 className="mb-5 text-[0.7rem] font-extrabold uppercase tracking-[0.22em] text-gold">Business divisions</h2>
            <ul className="space-y-3 text-sm">{divisions.map((d) => <li key={d.id}><a className={link} href="#divisions" onClick={(e) => { e.preventDefault(); scrollToId('divisions') }}>{d.title}</a></li>)}</ul>
          </nav>
        </div>
        <div className="relative flex flex-col items-center justify-between gap-3 py-7 text-xs text-white/50 md:flex-row">
          <p>© {new Date().getFullYear()} The Wahat Al Dhaid — International Group of Companies. All rights reserved.</p>
          <button className="font-bold uppercase tracking-[0.2em] hover:text-gold" onClick={() => scrollToId('home')}>Back to top ↑</button>
        </div>
      </div>
    </footer>
  )
}
