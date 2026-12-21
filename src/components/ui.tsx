import { motion, useInView, animate } from 'framer-motion'
import { useEffect, useRef, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { SITE, fcfa } from '../lib/config'
import { gsap } from '../lib/motion'
import { Mark } from './Logo'

export function Reveal({ children, delay = 0, y = 40, className = '' }: { children: ReactNode; delay?: number; y?: number; className?: string }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.9, delay, ease: [0.2, 0.8, 0.2, 1] }}>
      {children}
    </motion.div>
  )
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em] text-orange"><span className="h-px w-10 bg-orange" />{children}</p>
}

export function SectionHead({ eyebrow, title, accent, intro, center = false }: { eyebrow: string; title: string; accent?: string; intro?: string; center?: boolean }) {
  return (
    <Reveal className={center ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      <div className={center ? 'flex justify-center' : ''}><Eyebrow>{eyebrow}</Eyebrow></div>
      <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl">{title} {accent && <span className="grad-text">{accent}</span>}</h2>
      {intro && <p className="mt-6 text-lg leading-relaxed text-white/70">{intro}</p>}
    </Reveal>
  )
}

// Emplacement photo/vidéo : à remplacer par les visuels du client (sans enfant identifiable sans accord parental).
export function PhotoSlot({ label = 'Photo à remplacer', ratio = 'aspect-[4/3]', tone = 'navy', className = '' }: { label?: string; ratio?: string; tone?: 'navy' | 'orange' | 'green'; className?: string }) {
  const bg = tone === 'orange' ? 'from-orange/40 via-deep to-night' : tone === 'green' ? 'from-emerald-700/50 via-deep to-night' : 'from-royal/50 via-deep to-night'
  return (
    <div className={`group relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br ${bg} ${ratio} ${className}`}>
      <div className="pitch-lines absolute inset-0 opacity-60 transition duration-700 group-hover:scale-110" />
      <Mark className="absolute -right-6 -bottom-6 h-40 w-40 opacity-10 transition duration-700 group-hover:rotate-12" />
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-4 text-center">
        <svg viewBox="0 0 24 24" className="h-8 w-8 text-white/40" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="5" width="18" height="14" rx="2" /><circle cx="9" cy="10" r="2" /><path d="M21 16l-5-5-8 8" /></svg>
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-white/50">{label}</span>
      </div>
    </div>
  )
}

export function SampleTag({ children = 'Contenu d’exemple à remplacer' }: { children?: ReactNode }) {
  return <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-gold/10 px-3 py-1 text-[0.68rem] font-bold uppercase tracking-wider text-gold">● {children}</span>
}

export function Counter({ to, suffix = '', label }: { to: number; suffix?: string; label: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  useEffect(() => {
    if (!inView || !ref.current) return
    const c = animate(0, to, { duration: 2, ease: 'easeOut', onUpdate: v => { if (ref.current) ref.current.textContent = new Intl.NumberFormat('fr-FR').format(Math.round(v)).replace(/\u202f|\u00a0/g, ' ') + suffix } })
    return () => c.stop()
  }, [inView, to, suffix])
  return (
    <div>
      <span ref={ref} className="font-display text-6xl text-white sm:text-7xl">0</span>
      <p className="mt-2 text-sm font-semibold uppercase tracking-widest text-white/60">{label}</p>
    </div>
  )
}

export function Marquee({ items }: { items: string[] }) {
  const row = [...items, ...items]
  return (
    <div className="relative overflow-hidden border-y border-white/10 bg-orange py-4">
      <div className="marquee">
        {row.map((t, i) => (
          <span key={i} className="mx-6 flex items-center gap-6 font-display text-2xl text-white sm:text-3xl">{t}<Mark className="h-7 w-7" /></span>
        ))}
      </div>
    </div>
  )
}

// En-tête des pages intérieures : grand titre, lignes de terrain, parallaxe au scroll.
export function PageHero({ eyebrow, title, accent, intro, children }: { eyebrow: string; title: string; accent?: string; intro?: string; children?: ReactNode }) {
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    if (!ref.current) return
    const ctx = gsap.context(() => {
      gsap.to('[data-par="bg"]', { yPercent: 30, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true } })
      gsap.to('[data-par="title"]', { yPercent: -25, opacity: 0.2, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true } })
      gsap.from('[data-split] > span', { yPercent: 110, duration: 1.1, stagger: 0.08, ease: 'expo.out', delay: 0.1 })
    }, ref)
    return () => ctx.revert()
  }, [])
  return (
    <section ref={ref} className="grain relative flex min-h-[78svh] items-end overflow-hidden pb-20 pt-36">
      <div data-par="bg" className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_20%,rgba(47,91,216,.45),transparent_55%),radial-gradient(ellipse_at_10%_90%,rgba(242,106,27,.35),transparent_50%)]" />
        <div className="pitch-lines absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
        <svg className="absolute right-[-10%] top-1/2 h-[120%] -translate-y-1/2 opacity-[0.07]" viewBox="0 0 200 200" fill="none" stroke="#fff" strokeWidth=".6">
          <circle cx="100" cy="100" r="60" /><circle cx="100" cy="100" r="2" fill="#fff" /><path d="M100 0v200" /><rect x="0" y="40" width="40" height="120" /><rect x="160" y="40" width="40" height="120" />
        </svg>
      </div>
      <div data-par="title" className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="font-display text-[15vw] leading-[0.86] sm:text-[11vw] lg:text-[9.5rem]">
          <span data-split className="block overflow-hidden"><span className="block">{title}</span></span>
          {accent && <span data-split className="block overflow-hidden"><span className="block grad-text">{accent}</span></span>}
        </h1>
        {intro && <p className="mt-8 max-w-2xl text-lg leading-relaxed text-white/75">{intro}</p>}
        {children}
      </div>
    </section>
  )
}

export function OfferCard({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`relative overflow-hidden rounded-[2rem] border border-gold/40 bg-gradient-to-br from-royal via-deep to-night ${compact ? 'p-6' : 'p-8 sm:p-12'}`}>
      <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-gold/20 blur-3xl" />
      <p className="text-xs font-bold uppercase tracking-[0.3em] text-gold">🎄 {SITE.offer.title}</p>
      <h3 className={`mt-3 font-display ${compact ? 'text-4xl' : 'text-5xl sm:text-6xl'}`}><span className="gold-text">Inscriptions ouvertes</span></h3>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl bg-white p-5 text-navy">
          <p className="font-display text-4xl sm:text-5xl">{fcfa(SITE.offer.registration).replace(' FCFA', '')}<span className="ml-1 text-base">FCFA</span></p>
          <p className="mt-1 inline-block rounded-full bg-gold px-3 py-1 text-xs font-extrabold uppercase">Frais d’inscription</p>
        </div>
        <div className="rounded-2xl bg-white p-5 text-navy">
          <p className="font-display text-4xl sm:text-5xl">{fcfa(SITE.offer.monthly).replace(' FCFA', '')}<span className="ml-1 text-base">FCFA</span></p>
          <p className="mt-1 inline-block rounded-full bg-gold px-3 py-1 text-xs font-extrabold uppercase">Par mois</p>
        </div>
      </div>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link to="/inscriptions" className="btn btn-primary">Inscrire mon enfant →</Link>
        <a href={`tel:${SITE.phones[0].tel}`} className="btn btn-ghost">Appeler le {SITE.phones[0].label}</a>
      </div>
    </div>
  )
}
