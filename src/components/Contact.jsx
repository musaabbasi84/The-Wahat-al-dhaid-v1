import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Check, Globe, Mail, MapPin, Phone } from 'lucide-react'
import { site } from '../data/site'
import { Reveal, SplitHeadline } from './Motion'

const fields = [
  { name: 'name', label: 'Your name', type: 'text', required: true, autoComplete: 'name' },
  { name: 'email', label: 'Email address', type: 'email', required: true, autoComplete: 'email' },
  { name: 'company', label: 'Company', type: 'text', autoComplete: 'organization' },
  { name: 'subject', label: 'Subject', type: 'text', required: true },
]

export default function Contact() {
  const { contact } = site
  const [vals, setVals] = useState({ name: '', email: '', company: '', subject: '', message: '' })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const set = (k) => (e) => { setVals((v) => ({ ...v, [k]: e.target.value })); setErrors((x) => ({ ...x, [k]: undefined })) }

  const submit = (e) => {
    e.preventDefault()
    const er = {}
    if (!vals.name.trim()) er.name = 'Please enter your name'
    if (!/^\S+@\S+\.\S+$/.test(vals.email)) er.email = 'Please enter a valid email'
    if (!vals.subject.trim()) er.subject = 'Please add a subject'
    if (vals.message.trim().length < 5) er.message = 'Please write a short message'
    setErrors(er)
    if (Object.keys(er).length) return
    if (contact.email) {
      const body = `${vals.message}\n\n— ${vals.name}${vals.company ? `, ${vals.company}` : ''}\n${vals.email}`
      window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(vals.subject)}&body=${encodeURIComponent(body)}`
    }
    setSent(true)
  }

  return (
    <section id="contact" className="relative overflow-hidden bg-cream py-24 md:py-32" aria-labelledby="contact-title">
      <div className="pointer-events-none absolute -right-32 top-10 h-[460px] w-[460px] animate-morph bg-gold/25 blur-3xl" aria-hidden="true" />
      <div className="wrap grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Reveal><p className="eyebrow text-leaf">Contact</p></Reveal>
          <SplitHeadline as="h2" text={"LET'S TALK\nSUPPLY."} className="display mt-4 text-[clamp(2.6rem,6vw,5.2rem)] font-extrabold uppercase leading-[0.92] text-forest" highlight={['SUPPLY.']} highlightClass="serif italic font-semibold normal-case text-leaf" />
          <span id="contact-title" className="sr-only">Contact</span>
          <Reveal delay={0.1}><p className="mt-6 max-w-md text-[1.02rem] leading-relaxed text-charcoal/75">Whether you are looking for a reliable supply partner or want to know more about our brands, send us an inquiry and the team will get back to you.</p></Reveal>

          <Reveal delay={0.2}>
            <div className="mt-10 space-y-6 text-[0.95rem]">
              {contact.offices.map((o) => (
                <div key={o.label} className="flex gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-forest text-gold"><MapPin size={18} /></span>
                  <address className="not-italic leading-snug"><strong className="block text-[0.7rem] uppercase tracking-[0.18em] text-leaf">{o.label}</strong><span className="font-extrabold text-forest">{o.name}</span>{o.lines.map((l) => <span key={l} className="block text-charcoal/70">{l}</span>)}</address>
                </div>
              ))}
              {contact.email && <a href={`mailto:${contact.email}`} className="flex items-center gap-4 font-bold text-forest hover:underline"><span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-forest text-gold"><Mail size={18} /></span>{contact.email}</a>}
              {contact.website && <a href={`https://${contact.website.replace(/^https?:\/\//, '')}`} target="_blank" rel="noreferrer noopener" className="flex items-center gap-4 font-bold text-forest hover:underline"><span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-forest text-gold"><Globe size={18} /></span>{contact.website}</a>}
              {contact.phone && <a href={`tel:${contact.phone}`} className="flex items-center gap-4 font-bold text-forest hover:underline"><span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-forest text-gold"><Phone size={18} /></span>{contact.phone}</a>}
            </div>
          </Reveal>
        </div>

        <Reveal className="lg:col-span-7" delay={0.1}>
          <div className="relative rounded-[2rem] bg-white p-7 shadow-[0_40px_90px_-40px_rgba(7,91,53,.5)] ring-1 ring-charcoal/5 md:p-12">
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div key="ok" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="flex min-h-[420px] flex-col items-center justify-center text-center" role="status">
                  <span className="grid h-20 w-20 place-items-center rounded-full bg-leaf text-white"><Check size={36} strokeWidth={3} /></span>
                  <h3 className="display mt-6 text-3xl font-extrabold text-forest">Inquiry ready to send</h3>
                  <p className="mt-3 max-w-sm text-charcoal/70">{contact.email ? `Your email app should now open with your message addressed to ${contact.email}. If it doesn’t, write to us directly at that address.` : 'Thank you. Contact details are not yet configured on this site.'}</p>
                  <button className="btn btn-ghost-dark mt-8" onClick={() => { setSent(false); setVals({ name: '', email: '', company: '', subject: '', message: '' }) }}>Write another</button>
                </motion.div>
              ) : (
                <motion.form key="form" onSubmit={submit} noValidate initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} aria-label="Inquiry form">
                  <div className="grid gap-x-8 gap-y-7 md:grid-cols-2">
                    {fields.map((f) => (
                      <div key={f.name} className="relative">
                        <input id={`f-${f.name}`} className="field" type={f.type} placeholder=" " value={vals[f.name]} onChange={set(f.name)} required={f.required} autoComplete={f.autoComplete} aria-invalid={!!errors[f.name]} aria-describedby={errors[f.name] ? `e-${f.name}` : undefined} />
                        <label htmlFor={`f-${f.name}`} className="field-label">{f.label}{f.required && ' *'}</label>
                        {errors[f.name] && <p id={`e-${f.name}`} className="mt-1 text-xs font-bold text-red-600">{errors[f.name]}</p>}
                      </div>
                    ))}
                    <div className="relative md:col-span-2">
                      <textarea id="f-message" rows={5} className="field resize-none" placeholder=" " value={vals.message} onChange={set('message')} required aria-invalid={!!errors.message} />
                      <label htmlFor="f-message" className="field-label">Message *</label>
                      {errors.message && <p className="mt-1 text-xs font-bold text-red-600">{errors.message}</p>}
                    </div>
                  </div>
                  <div className="mt-9 flex flex-wrap items-center justify-between gap-4">
                    <p className="max-w-[16rem] text-xs text-charcoal/50">Fields marked * are required.</p>
                    <button type="submit" className="btn btn-forest !px-8 !py-4">Submit inquiry <ArrowUpRight size={17} /></button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
