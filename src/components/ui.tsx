import { AnimatePresence, motion, useInView, animate } from 'framer-motion'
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
      {intro && <p className="mt-6 text-lg leading-relaxed text-ink/70">{intro}</p>}
    </Reveal>
  )
}

// Emplacement photo/vidéo : à remplacer par les visuels du client (sans enfant identifiable sans accord parental).
export function PhotoSlot({ label = 'Photo à remplacer', ratio = 'aspect-[4/3]', tone = 'navy', className = '' }: { label?: string; ratio?: string; tone?: 'navy' | 'orange' | 'green'; className?: string }) {
  const bg = tone === 'orange' ? 'from-orange/25 via-mist to-white' : tone === 'green' ? 'from-emerald-600/25 via-mist to-white' : 'from-royal/20 via-mist to-white'
  return (
    <div className={`group relative overflow-hidden rounded-3xl border border-ink/10 bg-gradient-to-br ${bg} ${ratio} ${className}`}>
      <div className="pitch-lines absolute inset-0 opacity-60 transition duration-700 group-hover:scale-110" />
      <Mark className="absolute -right-6 -bottom-6 h-40 w-40 opacity-10 transition duration-700 group-hover:rotate-12" />
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-4 text-center">
        <svg viewBox="0 0 24 24" className="h-8 w-8 text-ink/40" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="5" width="18" height="14" rx="2" /><circle cx="9" cy="10" r="2" /><path d="M21 16l-5-5-8 8" /></svg>
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-ink/50">{label}</span>
      </div>
    </div>
  )
}

export function SampleTag({ children = 'Contenu d’exemple à remplacer' }: { children?: ReactNode }) {
  return <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-gold/10 px-3 py-1 text-[0.68rem] font-bold uppercase tracking-wider text-[#9a6b00]">● {children}</span>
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
      <span ref={ref} className="font-display text-6xl text-ink sm:text-7xl">0</span>
      <p className="mt-2 text-sm font-semibold uppercase tracking-widest text-ink/60">{label}</p>
    </div>
  )
}

export function Marquee({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  const row = [...items, ...items]
  return (
    <div className="relative -rotate-1 overflow-hidden bg-orange py-4 shadow-[0_20px_50px_-20px_rgba(242,106,27,.6)]">
      <div className={`marquee ${reverse ? 'marquee-rev' : ''}`}>
        {row.map((t, i) => (
          <span key={i} className="mx-6 flex items-center gap-6 font-display text-2xl text-white sm:text-3xl">{t}<Mark className="h-7 w-7 rounded-md bg-white p-0.5" /></span>
        ))}
      </div>
    </div>
  )
}

// En-tête des pages intérieures : grand titre, photo optionnelle, parallaxe au scroll.
export function PageHero({ eyebrow, title, accent, intro, image, children }: { eyebrow: string; title: string; accent?: string; intro?: string; image?: string; children?: ReactNode }) {
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    if (!ref.current) return
    const ctx = gsap.context(() => {
      gsap.to('[data-par="bg"]', { yPercent: 18, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true } })
      gsap.to('[data-par="title"]', { yPercent: -18, opacity: 0.3, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true } })
      gsap.from('[data-split] > span', { yPercent: 110, duration: 1.1, stagger: 0.08, ease: 'expo.out', delay: 0.1 })
      gsap.from('[data-hero-img]', { clipPath: 'inset(0 0 100% 0 round 2rem)', duration: 1.4, ease: 'expo.out', delay: 0.2 })
    }, ref)
    return () => ctx.revert()
  }, [])
  return (
    <section ref={ref} className="relative overflow-hidden bg-white pb-16 pt-32 sm:pt-36">
      <div data-par="bg" className="absolute inset-0 -z-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_10%,rgba(47,91,216,.14),transparent_55%),radial-gradient(ellipse_at_5%_95%,rgba(242,106,27,.14),transparent_50%)]" />
        <div className="dots absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" />
      </div>
      <div className={`relative mx-auto grid w-full max-w-7xl items-end gap-10 px-5 sm:px-8 ${image ? 'lg:grid-cols-[1.15fr_1fr]' : ''}`}>
        <div data-par="title">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className={`font-display leading-[0.86] ${image ? 'text-[16vw] sm:text-[10vw] lg:text-[7.5rem]' : 'text-[15vw] sm:text-[11vw] lg:text-[9.5rem]'}`}>
            <span data-split className="block overflow-hidden"><span className="block">{title}</span></span>
            {accent && <span data-split className="block overflow-hidden"><span className="block grad-text">{accent}</span></span>}
          </h1>
          {intro && <p className="mt-8 max-w-2xl text-lg leading-relaxed text-ink/70">{intro}</p>}
          {children}
        </div>
        {image && (
          <div data-hero-img className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-[0_40px_80px_-30px_rgba(6,18,53,.45)]">
            <img src={image} alt="" className="kenburns h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/40 to-transparent" />
          </div>
        )}
      </div>
    </section>
  )
}

// Vidéo qui se lance sans le son quand elle est visible, et se met en pause sinon.
export function AutoVideo({ src, poster, className = '', rounded = true }: { src: string; poster: string; className?: string; rounded?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null)
  useEffect(() => {
    const v = ref.current
    if (!v) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause() }, { threshold: 0.25 })
    io.observe(v)
    return () => io.disconnect()
  }, [])
  return <video ref={ref} src={src} poster={poster} muted loop playsInline preload="none" className={`h-full w-full object-cover ${rounded ? 'rounded-3xl' : ''} ${className}`} />
}

export type LightItem = { kind: 'img' | 'video'; src: string; poster?: string; alt: string }
// Visionneuse plein écran (photos et vidéos avec le son), flèches clavier et Échap.
export function Lightbox({ items, index, onClose, onNav }: { items: LightItem[]; index: number | null; onClose: () => void; onNav: (i: number) => void }) {
  useEffect(() => {
    if (index === null) return
    const on = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onNav((index + 1) % items.length)
      if (e.key === 'ArrowLeft') onNav((index - 1 + items.length) % items.length)
    }
    window.addEventListener('keydown', on)
    return () => window.removeEventListener('keydown', on)
  }, [index, items.length, onClose, onNav])
  return (
    <AnimatePresence>
      {index !== null && items[index] && (
        <motion.div className="fixed inset-0 z-[80] flex items-center justify-center bg-navy/95 p-4 backdrop-blur" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} role="dialog" aria-label="Visionneuse" data-lenis-prevent>
          <motion.div key={index} className="relative max-h-[88svh] max-w-[92vw]" initial={{ scale: 0.92, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.35 }} onClick={e => e.stopPropagation()}>
            {items[index].kind === 'video'
              ? <video src={items[index].src} poster={items[index].poster} controls autoPlay playsInline className="max-h-[82svh] max-w-[92vw] rounded-2xl bg-black" />
              : <img src={items[index].src} alt={items[index].alt} className="max-h-[82svh] max-w-[92vw] rounded-2xl object-contain" />}
            <p className="mt-3 text-center text-sm text-white/80">{items[index].alt} · {index + 1} / {items.length}</p>
          </motion.div>
          <button className="absolute right-4 top-4 h-12 w-12 rounded-full bg-white/10 text-xl text-white hover:bg-white/20" onClick={onClose} aria-label="Fermer">✕</button>
          <button className="absolute left-3 top-1/2 h-12 w-12 -translate-y-1/2 rounded-full bg-white/10 text-2xl text-white hover:bg-white/20" onClick={e => { e.stopPropagation(); onNav((index - 1 + items.length) % items.length) }} aria-label="Précédent">‹</button>
          <button className="absolute right-3 top-1/2 h-12 w-12 -translate-y-1/2 rounded-full bg-white/10 text-2xl text-white hover:bg-white/20" onClick={e => { e.stopPropagation(); onNav((index + 1) % items.length) }} aria-label="Suivant">›</button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export function PlayBadge() {
  return (
    <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-orange shadow-xl transition duration-500 group-hover:scale-110">
      <svg viewBox="0 0 24 24" className="ml-1 h-7 w-7" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
    </span>
  )
}

export function OfferCard({ compact = false, poster = true }: { compact?: boolean; poster?: boolean }) {
  return (
    <div className={`relative grid items-center gap-8 overflow-hidden rounded-[2rem] bg-navy text-white ${poster && !compact ? 'lg:grid-cols-[1.3fr_1fr]' : ''} ${compact ? 'p-6 sm:p-8' : 'p-8 sm:p-12'}`}>
      <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-orange/30 blur-3xl" />
      <div className="absolute -bottom-24 -left-10 h-72 w-72 rounded-full bg-sky/30 blur-3xl" />
      <div className="relative">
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
          <a href={`tel:${SITE.phones[0].tel}`} className="btn btn-light">Appeler le {SITE.phones[0].label}</a>
        </div>
      </div>
      {poster && !compact && (
        <motion.img src={`${import.meta.env.BASE_URL}media/affiches/offre-noel-sm.jpg`} alt="Affiche de l’offre spéciale cadeaux de Noël" loading="lazy"
          initial={{ rotate: 6, y: 40, opacity: 0 }} whileInView={{ rotate: -3, y: 0, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1, ease: [0.2, 0.8, 0.2, 1] }}
          className="relative mx-auto w-64 rounded-2xl shadow-2xl sm:w-72" />
      )}
    </div>
  )
}
