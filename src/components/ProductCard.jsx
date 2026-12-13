import { memo } from 'react'
import { motion } from 'framer-motion'
import { brandById } from '../data/brands'

/** Thumbnail card used in the gallery rail. One card = one flavour = one unique image. */
function ProductCard({ product, active, onSelect, index }) {
  const brand = brandById[product.brand]
  return (
    <motion.button
      type="button"
      data-pid={product.id}
      aria-pressed={active}
      aria-label={`${brand.display} ${product.flavour}${product.size ? `, ${product.size}` : ''}`}
      onClick={() => onSelect(product.id)}
      whileHover={{ y: -8 }}
      transition={{ type: 'spring', stiffness: 300, damping: 22 }}
      className={`group relative flex w-[132px] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border text-left transition-shadow sm:w-[148px] ${
        active ? 'border-forest shadow-[0_18px_40px_-16px_rgba(7,91,53,.6)] ring-2 ring-forest' : 'border-charcoal/10 bg-white hover:shadow-xl'
      }`}
    >
      <span className="relative block h-[150px] w-full overflow-hidden sm:h-[170px]" style={{ background: `linear-gradient(160deg, ${product.stage[0]}, ${product.stage[1]})` }}>
        <span className="absolute inset-x-0 bottom-0 mx-auto h-4 w-3/5 rounded-full bg-black/25 blur-md" aria-hidden="true" />
        <img
          src={product.image} alt="" loading="lazy" decoding="async"
          className="absolute inset-0 m-auto h-[88%] w-[82%] object-contain transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-3"
        />
        <span className="absolute left-2 top-2 rounded-full bg-black/45 px-2 py-0.5 text-[0.6rem] font-extrabold tracking-wider text-white backdrop-blur">{String(index + 1).padStart(2, '0')}</span>
      </span>
      <span className="block bg-white px-3 py-2.5">
        <span className="block text-[0.6rem] font-extrabold uppercase tracking-[0.16em] text-charcoal/50">{brand.display}</span>
        <span className="mt-0.5 block text-[0.84rem] font-extrabold leading-tight text-charcoal">{product.flavour}</span>
        <span className="mt-1 block text-[0.68rem] font-semibold text-forest">{product.size || product.group}</span>
      </span>
    </motion.button>
  )
}
export default memo(ProductCard)
