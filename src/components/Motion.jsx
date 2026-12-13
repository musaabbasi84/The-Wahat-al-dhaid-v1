import { motion } from 'framer-motion'

const ease = [0.22, 1, 0.36, 1]

/** Fade/slide in when scrolled into view. */
export function Reveal({ children, delay = 0, y = 36, className = '', as = 'div', once = true, x = 0 }) {
  const Tag = motion[as] || motion.div
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once, margin: '-8% 0px' }}
      transition={{ duration: 0.9, delay, ease }}
    >
      {children}
    </Tag>
  )
}

/** Word-by-word masked headline reveal. `text` may contain "\n" for forced lines. */
export function SplitHeadline({ text, className = '', delay = 0, as = 'h2', lineClass = '', highlight = [], highlightClass = '' }) {
  const Tag = motion[as] || motion.h2
  const lines = text.split('\n')
  let n = 0
  return (
    <Tag className={className} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-10% 0px' }} aria-label={text.replace(/\n/g, ' ')}>
      {lines.map((line, li) => (
        <span key={li} className={`block ${lineClass}`} aria-hidden="true">
          {line.split(' ').map((w, wi) => {
            const i = n++
            const hl = highlight.includes(w.replace(/[.,!]/g, ''))
            return (
              <span key={wi} className="inline-block overflow-hidden align-bottom pb-[0.08em] -mb-[0.08em]">
                <motion.span
                  className={`inline-block ${hl ? highlightClass : ''}`}
                  variants={{ hidden: { y: '115%', rotate: 4 }, show: { y: 0, rotate: 0 } }}
                  transition={{ duration: 0.95, delay: delay + i * 0.07, ease }}
                >
                  {w}&nbsp;
                </motion.span>
              </span>
            )
          })}
        </span>
      ))}
    </Tag>
  )
}

export const easeOut = ease
