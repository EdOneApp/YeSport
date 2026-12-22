import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion'
import { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Logo, Mark } from '../components/Logo'
import { ProductVisual } from '../components/ProductArt'
import { AutoVideo, Counter, Eyebrow, Lightbox, Marquee, OfferCard, PlayBadge, Reveal, SectionHead, type LightItem } from '../components/ui'
import { NEWS, VALUES } from '../data/content'
import { BELGIQUE, PILLIERS, PROGRAMME_ANNUEL, TALENTS_COMMUNE, VALEURS } from '../data/events'
import { HERO_VIDEO, PHOTOS, POSTERS, VIDEOS, m, photo } from '../data/media'
import { PRODUCTS } from '../data/products'
import { SITE, fcfa, waLink } from '../lib/config'
import { detectQuality } from '../lib/device'
import { gsap, useInView, useScrollProgress } from '../lib/motion'
import { skillState } from '../three/state'

const SkillScene = lazy(() => import('../three/Viewers').then(mod => ({ default: mod.SkillScene })))

function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const yVideo = useTransform(scrollYProgress, [0, 1], [0, 120])
  const yA = useTransform(scrollYProgress, [0, 1], [0, -160])
  const yB = useTransform(scrollYProgress, [0, 1], [0, -60])
  const mx = useMotionValue(0), my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 60, damping: 15 }), sy = useSpring(my, { stiffness: 60, damping: 15 })
  const rx = useTransform(sy, [-1, 1], [5, -5]), ry = useTransform(sx, [-1, 1], [-7, 7])
  const words = ['Plus qu’une', 'académie,']
  return (
    <section ref={ref} className="relative overflow-hidden bg-white pb-16 pt-28 sm:pt-32 lg:min-h-[100svh]"
      onMouseMove={e => { const r = e.currentTarget.getBoundingClientRect(); mx.set((e.clientX - r.left) / r.width * 2 - 1); my.set((e.clientY - r.top) / r.height * 2 - 1) }}>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_85%_15%,rgba(47,91,216,.16),transparent_50%),radial-gradient(ellipse_at_0%_100%,rgba(242,106,27,.16),transparent_45%)]" />
      <div className="dots absolute inset-0 [mask-image:radial-gradient(ellipse_at_30%_40%,black,transparent_70%)]" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="mb-6 inline-flex items-center gap-3 rounded-full border border-ink/10 bg-white/80 py-1.5 pl-1.5 pr-4 text-xs font-bold uppercase tracking-[0.2em] shadow-sm backdrop-blur">
            <span className="rounded-full bg-orange px-3 py-1 text-white">Nouveau</span> Stage en Belgique · été 2027
          </motion.div>
          <h1 className="font-display text-[17vw] leading-[0.84] sm:text-[12vw] lg:text-[7.4rem]">
            {words.map((w, i) => (
              <span key={w} className="block overflow-hidden"><motion.span className="block" initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: 1, delay: 0.1 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}>{w}</motion.span></span>
            ))}
            <span className="block overflow-hidden"><motion.span className="grad-text block" initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}>une famille.</motion.span></span>
          </h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6, duration: 1 }} className="mt-7 max-w-xl text-lg leading-relaxed text-ink/70">
            YESPORT Academy forme les jeunes footballeurs de 5 à 15 ans à Abidjan et à l’intérieur de la Côte d’Ivoire, et équipe tous les passionnés avec sa boutique sport.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.75, duration: 0.8 }} className="mt-8 flex flex-wrap gap-3">
            <Link to="/inscriptions" className="btn btn-primary shine">Inscrire mon enfant →</Link>
            <Link to="/galerie" className="btn btn-ghost">Voir la galerie</Link>
          </motion.div>
          <motion.dl initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1, duration: 1 }} className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-ink/10 pt-6">
            {[['5–15', 'ans'], ['14 j', 'en Belgique'], ['12', 'mois de programme']].map(([v, l]) => (
              <div key={l}><dt className="font-display text-4xl text-navy">{v}</dt><dd className="text-xs font-semibold uppercase tracking-widest text-ink/55">{l}</dd></div>
            ))}
          </motion.dl>
        </div>

        <motion.div style={{ rotateX: rx, rotateY: ry, transformPerspective: 1200 }} className="relative mx-auto aspect-[4/5] w-full max-w-[560px] sm:aspect-[5/5]">
          <motion.div style={{ y: yVideo }} initial={{ clipPath: 'inset(100% 0 0 0 round 2.5rem)' }} animate={{ clipPath: 'inset(0% 0 0 0 round 2.5rem)' }} transition={{ duration: 1.4, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-x-[6%] top-[4%] bottom-[14%] overflow-hidden rounded-[2.5rem] shadow-[0_50px_100px_-30px_rgba(6,18,53,.55)]">
            <video src={HERO_VIDEO.src} poster={HERO_VIDEO.poster} autoPlay muted loop playsInline className="h-full w-full scale-[1.35] object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 flex items-center gap-2 rounded-full bg-white/90 px-3 py-1.5 text-xs font-bold uppercase tracking-widest text-navy">
              <span className="relative flex h-2.5 w-2.5"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-orange opacity-70" /><span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-orange" /></span> À l’entraînement
            </div>
          </motion.div>
          <motion.img style={{ y: yA }} initial={{ opacity: 0, x: -40, rotate: -10 }} animate={{ opacity: 1, x: 0, rotate: -6 }} transition={{ duration: 1.1, delay: 0.6 }}
            src={photo('joueurs-orange').sm} alt="Joueurs YESPORT en maillot orange" className="absolute -left-2 bottom-0 w-[38%] rounded-3xl border-4 border-white object-cover shadow-2xl sm:-left-6" />
          <motion.img style={{ y: yB }} initial={{ opacity: 0, x: 40, rotate: 12 }} animate={{ opacity: 1, x: 0, rotate: 5 }} transition={{ duration: 1.1, delay: 0.75 }}
            src={photo('coach-1').sm} alt="Coach YESPORT" className="absolute -right-1 top-0 w-[30%] rounded-3xl border-4 border-white object-cover shadow-2xl sm:-right-5" />
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', delay: 1.1 }} className="float-y absolute -bottom-2 right-[8%] rounded-3xl bg-white p-3 shadow-2xl">
            <Logo compact />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

function Statement() {
  const ref = useRef<HTMLParagraphElement>(null)
  useEffect(() => {
    if (!ref.current) return
    const ctx = gsap.context(() => {
      gsap.fromTo('.w', { opacity: 0.12 }, { opacity: 1, stagger: 0.08, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top 80%', end: 'bottom 50%', scrub: true } })
    }, ref)
    return () => ctx.revert()
  }, [])
  const text = 'YESPORT forme les footballeurs de demain et équipe tous les passionnés. Discipline, respect, ambition, réussite : chaque enfant progresse dans un cadre exigeant et bienveillant.'
  return (
    <p ref={ref} className="font-display text-4xl leading-[1.05] text-navy sm:text-6xl lg:text-7xl">
      {text.split(' ').map((w, i) => <span key={i} className={`w inline-block pr-[0.25em] ${['Discipline,', 'respect,', 'ambition,', 'réussite'].includes(w) ? 'text-orange' : ''}`}>{w}</span>)}
    </p>
  )
}

// Deux bandes de photos qui défilent en sens opposé.
function PhotoRibbon() {
  const a = PHOTOS.slice(0, 12), b = PHOTOS.slice(12)
  const row = (list: typeof PHOTOS, rev: boolean) => (
    <div className="group flex overflow-hidden">
      <div className={`marquee ${rev ? 'marquee-rev' : ''} gap-4 pr-4 group-hover:[animation-play-state:paused]`} style={{ animationDuration: '70s' }}>
        {[...list, ...list].map((p, i) => (
          <Link key={i} to="/galerie" className="shine relative block h-52 shrink-0 overflow-hidden rounded-3xl sm:h-72" style={{ aspectRatio: `${p.w} / ${p.h}` }}>
            <img src={p.sm} alt={p.alt} loading="lazy" className="h-full w-full object-cover transition duration-700 hover:scale-110" />
          </Link>
        ))}
      </div>
    </div>
  )
  return <div className="space-y-4 py-4">{row(a, false)}{row(b, true)}</div>
}

function Poles() {
  const cards = [
    { t: 'L’Académie', d: 'Formation et encadrement des jeunes de 5 à 15 ans : technique, physique, tactique et mental, avec des sorties, des tournois et des voyages.', to: '/academie', img: photo('seance-ballons-1').src },
    { t: 'La Boutique', d: 'Le t-shirt officiel Built Different, maillots, chaussures, ballons et accessoires, commandés en quelques clics et confirmés sur WhatsApp.', to: '/boutique', img: m('boutique/tshirt-blanc-orange-bleu.jpg') },
  ]
  return (
    <div className="mt-20 grid gap-6 md:grid-cols-2">
      {cards.map((c, i) => (
        <Reveal key={c.t} delay={i * 0.1}>
          <Link to={c.to} className="group relative block overflow-hidden rounded-[2rem] bg-mist">
            <div className="aspect-[16/11] overflow-hidden"><img src={c.img} alt="" loading="lazy" className="h-full w-full object-cover transition duration-[1.2s] group-hover:scale-110" /></div>
            <div className="p-8 sm:p-10">
              <h3 className="font-display text-5xl text-navy">{c.t}</h3>
              <p className="mt-3 text-ink/70">{c.d}</p>
              <span className="mt-6 inline-flex items-center gap-2 font-bold text-orange">Découvrir <span className="transition group-hover:translate-x-2">→</span></span>
            </div>
          </Link>
        </Reveal>
      ))}
    </div>
  )
}

function VideoReel() {
  const [open, setOpen] = useState<number | null>(null)
  const items: LightItem[] = VIDEOS.map(v => ({ kind: 'video', src: v.src, poster: v.poster, alt: v.title }))
  const span = ['md:col-span-2 md:row-span-2', 'md:row-span-2', '', 'md:row-span-2', 'md:col-span-2', 'md:row-span-2', '', '']
  return (
    <section className="relative overflow-hidden bg-navy py-28 text-white">
      <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-orange/25 blur-3xl" />
      <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-sky/30 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal className="max-w-2xl">
            <Eyebrow>En vidéo</Eyebrow>
            <h2 className="font-display text-5xl sm:text-7xl">YESPORT <span className="text-orange">en action.</span></h2>
            <p className="mt-5 text-lg text-white/70">Entraînements, matchs et grands moments de l’académie. Touche une vidéo pour la voir en grand, avec le son.</p>
          </Reveal>
          <Reveal><Link to="/galerie" className="btn btn-light">Toute la galerie →</Link></Reveal>
        </div>
        <div className="mt-14 grid auto-rows-[180px] grid-cols-2 gap-4 sm:auto-rows-[220px] md:grid-cols-4">
          {VIDEOS.map((v, i) => (
            <Reveal key={v.id} delay={(i % 4) * 0.06} className={span[i]}>
              <button onClick={() => setOpen(i)} className="group relative block h-full w-full overflow-hidden rounded-3xl text-left" aria-label={`Lire la vidéo : ${v.title}`}>
                <AutoVideo src={v.src} poster={v.poster} rounded={false} className="transition duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-transparent" />
                <PlayBadge />
                <p className="absolute inset-x-4 bottom-4 text-sm font-bold">{v.title}</p>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
      <Lightbox items={items} index={open} onClose={() => setOpen(null)} onNav={setOpen} />
    </section>
  )
}

function useCountdown(target: Date) {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t) }, [])
  const d = Math.max(0, target.getTime() - now)
  return { j: Math.floor(d / 864e5), h: Math.floor(d / 36e5) % 24, mi: Math.floor(d / 6e4) % 60, s: Math.floor(d / 1e3) % 60 }
}

function Belgique() {
  const c = useCountdown(useMemo(() => new Date('2027-07-30T00:00:00Z'), []))
  return (
    <section id="belgique" className="relative overflow-hidden py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1fr_0.85fr]">
        <div>
          <SectionHead eyebrow="Stage international · été 2027" title="Cap sur" accent="la Belgique." intro={`${BELGIQUE.duree} de football pour les ${BELGIQUE.ages}, avec ${BELGIQUE.partenaire}. Départ le ${BELGIQUE.date}.`} />
          <Reveal delay={0.1}>
            <div className="mt-8 grid max-w-md grid-cols-4 gap-3 text-center">
              {[[c.j, 'jours'], [c.h, 'heures'], [c.mi, 'min'], [c.s, 'sec']].map(([v, l]) => (
                <div key={l as string} className="rounded-2xl bg-navy py-4 text-white shadow-lg"><p className="font-display text-4xl tabular-nums">{String(v).padStart(2, '0')}</p><p className="text-[0.65rem] font-bold uppercase tracking-widest text-white/60">{l}</p></div>
              ))}
            </div>
          </Reveal>
          <div className="mt-10 grid gap-3 sm:grid-cols-2">
            {BELGIQUE.inclus.map((x, i) => (
              <Reveal key={x.t} delay={(i % 2) * 0.05}>
                <div className="flex h-full gap-3 rounded-2xl border border-ink/10 bg-white p-4 transition hover:border-orange/50 hover:shadow-lg">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-orange text-xs font-bold">✓</span>
                  <div><p className="font-bold text-navy">{x.t}</p><p className="text-sm text-ink/60">{x.d}</p></div>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal><p className="mt-6 rounded-2xl bg-mist p-4 text-sm text-ink/70">✈ {BELGIQUE.avion}</p></Reveal>
          <Reveal className="mt-8 flex flex-wrap gap-3">
            <a href={waLink('Bonjour YESPORT, je souhaite inscrire mon enfant au stage international en Belgique (30 juillet 2027).')} target="_blank" rel="noopener noreferrer" className="btn btn-primary shine">Réserver une place →</a>
            <Link to="/programmes#documents" className="btn btn-ghost">Les documents à fournir</Link>
          </Reveal>
        </div>
        <Reveal>
          <div className="relative">
            <div className="absolute -inset-6 -z-10 rotate-3 rounded-[2.5rem] bg-gradient-to-br from-orange/30 to-sky/30 blur-2xl" />
            <a href={POSTERS.belgique.src} target="_blank" rel="noopener noreferrer" className="block overflow-hidden rounded-[2rem] shadow-[0_50px_100px_-30px_rgba(6,18,53,.5)] transition duration-700 hover:-rotate-1 hover:scale-[1.02]">
              <img src={POSTERS.belgique.src} alt="Affiche du stage international football en Belgique, 30 juillet 2027" loading="lazy" className="w-full" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function ProgrammeRail() {
  const sec = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!sec.current || !track.current) return
    const mm = gsap.matchMedia()
    mm.add('(min-width: 1024px)', () => {
      const dist = () => track.current!.scrollWidth - window.innerWidth + 64
      gsap.to(track.current, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: sec.current, start: 'top top', end: () => '+=' + dist(), scrub: 1, pin: true, invalidateOnRefresh: true } })
    })
    return () => mm.revert()
  }, [])
  return (
    <section ref={sec} className="relative overflow-hidden bg-mist py-24 lg:flex lg:h-[100svh] lg:items-center lg:py-0">
      <div ref={track} className="flex flex-col gap-5 px-5 sm:px-8 lg:flex-row lg:items-stretch lg:gap-6 lg:pl-[6vw]">
        <div className="shrink-0 lg:w-[30vw] lg:self-center">
          <Eyebrow>Saison 2026-2027</Eyebrow>
          <h2 className="font-display text-6xl text-navy sm:text-8xl">Le programme <span className="text-orange">annuel.</span></h2>
          <p className="mt-6 max-w-md text-ink/70">Douze mois de formation, de compétition et de voyages, avec des internationaux ivoiriens invités.</p>
          <div className="mt-6 flex flex-wrap gap-2">{PILLIERS.map(p => <span key={p} className="rounded-full bg-white px-3 py-1 text-xs font-bold uppercase tracking-wider text-navy shadow-sm">{p}</span>)}</div>
          <Link to="/programmes#annuel" className="btn btn-ghost mt-8">Voir le programme complet</Link>
        </div>
        {PROGRAMME_ANNUEL.map((mo, i) => (
          <div key={mo.m + mo.y} className={`group relative flex shrink-0 flex-col overflow-hidden rounded-[2rem] p-7 transition duration-500 hover:-translate-y-2 lg:h-[72svh] lg:w-[22vw] ${mo.highlight ? 'bg-navy text-white' : 'bg-white text-ink shadow-[0_20px_50px_-30px_rgba(6,18,53,.35)]'}`}>
            <span className={`absolute -right-4 -top-6 font-display text-[9rem] leading-none ${mo.highlight ? 'text-white/[0.06]' : 'text-navy/[0.05]'}`}>{String(i + 1).padStart(2, '0')}</span>
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-orange">{mo.y}</p>
            <h3 className="font-display text-5xl">{mo.m}</h3>
            <ul className={`mt-5 space-y-2 text-sm ${mo.highlight ? 'text-white/80' : 'text-ink/70'}`}>{mo.formation.map(f => <li key={f} className="flex gap-2"><span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-orange" />{f}</li>)}</ul>
            <p className={`mt-4 text-sm ${mo.highlight ? 'text-white/60' : 'text-ink/50'}`}>⚽ {mo.sorties}</p>
            {mo.voyage && <p className="mt-auto rounded-2xl bg-orange p-4 text-sm font-semibold">🚌 {mo.voyage}</p>}
          </div>
        ))}
      </div>
    </section>
  )
}

function SkillSection() {
  const sec = useRef<HTMLElement>(null)
  const [vref, inView] = useInView<HTMLDivElement>()
  const quality = useMemo(() => detectQuality(), [])
  const [step, setStep] = useState(0)
  useScrollProgress(sec, skillState, { onUpdate: p => setStep(p < 0.4 ? 0 : p < 0.62 ? 1 : 2) })
  const steps = ['Course d’élan', 'Pied d’appui, armé', 'Frappe et accompagnement']
  if (quality === 'off') return null
  return (
    <section ref={sec} className="relative h-[260svh] bg-[#eef3fb]" aria-label="Le geste technique">
      <div ref={vref} className="sticky top-0 grid h-[100svh] overflow-hidden lg:grid-cols-2">
        <div className="relative order-2 h-[55svh] lg:order-1 lg:h-full">
          <Suspense fallback={null}><SkillScene active={inView} /></Suspense>
        </div>
        <div className="order-1 flex flex-col justify-center px-5 pt-24 sm:px-8 lg:order-2 lg:pt-0">
          <Eyebrow>Méthode YESPORT</Eyebrow>
          <h2 className="font-display text-5xl text-navy sm:text-7xl">Le geste parfait <span className="grad-text">se travaille.</span></h2>
          <ol className="mt-8 space-y-3">
            {steps.map((s, i) => (
              <li key={s} className={`flex items-center gap-4 text-lg transition duration-500 ${step === i ? 'translate-x-2 text-ink' : 'text-ink/35'}`}>
                <span className={`flex h-9 w-9 items-center justify-center rounded-full border font-display ${step === i ? 'border-orange bg-orange' : 'border-ink/25'}`}>{i + 1}</span>{s}
              </li>
            ))}
          </ol>
          <p className="mt-6 hidden max-w-md text-ink/60 sm:block">Chaque geste est décomposé, répété, corrigé. Fais défiler pour voir la frappe se construire.</p>
        </div>
      </div>
    </section>
  )
}

function Coaches() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y1 = useTransform(scrollYProgress, [0, 1], [80, -80])
  const y2 = useTransform(scrollYProgress, [0, 1], [-40, 60])
  const y3 = useTransform(scrollYProgress, [0, 1], [120, -40])
  return (
    <section className="relative overflow-hidden py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2">
        <div ref={ref} className="relative grid h-[520px] grid-cols-3 gap-4 sm:h-[620px]">
          {[['coach-1', y1], ['coach-3', y2], ['coach-2', y3]].map(([id, y]) => (
            <motion.div key={id as string} style={{ y: y as typeof y1 }} className="self-center overflow-hidden rounded-[2rem] shadow-xl">
              <img src={photo(id as string).sm} alt={photo(id as string).alt} loading="lazy" className="aspect-[2/3] w-full object-cover" />
            </motion.div>
          ))}
        </div>
        <div>
          <SectionHead eyebrow="L’encadrement" title="Des coachs" accent="passionnés." intro="Sur le terrain, nos éducateurs encadrent chaque séance, corrigent chaque geste et transmettent les valeurs de YESPORT : discipline, respect, ambition et réussite." />
          <Reveal delay={0.1}>
            <div className="mt-8 grid grid-cols-2 gap-3">
              {VALUES.map(v => <div key={v.t} className="rounded-2xl bg-mist p-4"><p className="font-bold text-navy">{v.t}</p><p className="mt-1 text-sm text-ink/60">{v.d}</p></div>)}
              <div className="flex items-center justify-center rounded-2xl bg-orange p-4 text-center font-display text-2xl">Move to change</div>
            </div>
          </Reveal>
          <Reveal delay={0.15}><Link to="/academie" className="btn btn-primary mt-8">Découvrir l’académie →</Link></Reveal>
        </div>
      </div>
    </section>
  )
}

function TalentsCommune() {
  return (
    <section id="commune" className="relative overflow-hidden bg-navy py-28 text-white">
      <img src={photo('photo-groupe-2').src} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-15" />
      <div className="absolute inset-0 bg-gradient-to-b from-navy via-navy/90 to-navy" />
      <div className="relative mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <Reveal>
            <Eyebrow>Programme jeunesse & collectivités</Eyebrow>
            <h2 className="font-display text-5xl sm:text-7xl">Talents <span className="text-orange">de ma commune.</span></h2>
            <p className="mt-5 max-w-2xl text-lg text-white/75">{TALENTS_COMMUNE.resume}</p>
          </Reveal>
          <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {TALENTS_COMMUNE.chiffres.map((c, i) => (
              <Reveal key={c.l} delay={i * 0.06}>
                <div className="h-full rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur">
                  <p className="font-display text-5xl text-orange">{c.v}</p>
                  <p className="font-bold uppercase tracking-wider">{c.l}</p>
                  <p className="mt-1 text-xs text-white/60">{c.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            {TALENTS_COMMUNE.objectifs.map(o => <Reveal key={o.t}><span className="inline-flex rounded-full border border-white/20 px-4 py-2 text-sm"><strong className="mr-2 text-orange">{o.t}</strong>{o.d}</span></Reveal>)}
          </div>
          <Reveal><p className="mt-10 font-display text-3xl italic sm:text-4xl">« {TALENTS_COMMUNE.slogan} »</p></Reveal>
          <Reveal className="mt-8 flex flex-wrap gap-3">
            <Link to="/talents#commune" className="btn btn-primary">Découvrir le programme →</Link>
            <a href={waLink('Bonjour YESPORT, notre collectivité souhaite des informations sur le programme Talents de ma commune.')} target="_blank" rel="noopener noreferrer" className="btn btn-light">Collectivités : nous écrire</a>
          </Reveal>
        </div>
        <Reveal>
          <div className="relative mx-auto max-w-sm">
            <img src={POSTERS.talentsResume.sm} alt="Affiche résumé du programme Talents de ma commune" loading="lazy" className="absolute -left-10 top-10 w-3/4 -rotate-6 rounded-2xl opacity-80 shadow-2xl" />
            <img src={POSTERS.talents.sm} alt="Affiche YESPORT Talents de ma commune" loading="lazy" className="relative ml-auto w-4/5 rotate-3 rounded-2xl shadow-2xl transition duration-700 hover:rotate-0" />
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function ShopTeaser() {
  const tee = PRODUCTS.find(p => p.id === 'tshirt-built-different')!
  const [color, setColor] = useState(tee.colors[0].name)
  const others = PRODUCTS.filter(p => ['maillot-domicile', 'crampons-pro', 'ballon-match'].includes(p.id))
  return (
    <section className="relative overflow-hidden py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <SectionHead eyebrow="Boutique officielle" title="Built" accent="different." intro="Le nouveau t-shirt YESPORT, en six coloris. Choisis le tien, ajoute-le au panier et confirme ta commande sur WhatsApp." />
          <Reveal delay={0.1}>
            <div className="mt-8 flex flex-wrap gap-3">
              {tee.colors.map(c => (
                <button key={c.name} onClick={() => setColor(c.name)} aria-pressed={color === c.name} aria-label={c.name}
                  className={`h-12 w-12 overflow-hidden rounded-full border-2 transition ${color === c.name ? 'scale-110 border-orange shadow-lg' : 'border-ink/15 hover:scale-105'}`}>
                  <img src={c.img!.replace('.jpg', '-sm.jpg')} alt="" className="h-full w-full scale-[2.2] object-cover object-[28%_40%]" />
                </button>
              ))}
            </div>
            <p className="mt-3 text-sm text-ink/60">{color} · <strong className="text-orange">{fcfa(tee.price)}</strong> <span className="text-ink/40">(prix d’exemple)</span></p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to={`/boutique/${tee.id}`} className="btn btn-primary shine">Voir le t-shirt →</Link>
              <Link to="/boutique" className="btn btn-ghost">Toute la boutique</Link>
            </div>
          </Reveal>
        </div>
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] bg-mist p-4 shadow-[0_40px_80px_-40px_rgba(6,18,53,.5)]">
            <motion.div key={color} initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }}>
              <ProductVisual p={tee} color={color} className="w-full rounded-[2rem]" />
            </motion.div>
          </div>
        </Reveal>
      </div>
      <div className="mx-auto mt-14 grid max-w-7xl grid-cols-1 gap-4 px-5 sm:grid-cols-3 sm:px-8">
        {others.map((p, i) => (
          <Reveal key={p.id} delay={i * 0.06}>
            <Link to={`/boutique/${p.id}`} className="card-hover group flex items-center gap-4 rounded-3xl border border-ink/10 bg-white p-4">
              <div className="h-20 w-20 shrink-0 rounded-2xl bg-gradient-to-br from-royal/15 to-mist p-3"><ProductVisual p={p} className="h-full w-full transition duration-500 group-hover:scale-110 group-hover:-rotate-6" /></div>
              <div><p className="font-semibold">{p.name}</p><p className="text-orange">{fcfa(p.price)}</p></div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function GalleryTeaser() {
  const [open, setOpen] = useState<number | null>(null)
  const picks = ['photo-groupe-1', 'echauffement-2', 'equipe-petits', 'causerie-1', 'seance-ballons-3', 'coach-petits', 'equipe-bleue', 'entrainement-blanc-1'].map(photo)
  const items: LightItem[] = picks.map(p => ({ kind: 'img', src: p.src, alt: p.alt }))
  const cls = ['col-span-2 row-span-2', '', 'row-span-2', '', 'col-span-2', '', 'row-span-2', '']
  return (
    <section className="mx-auto max-w-7xl px-5 py-28 sm:px-8">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHead eyebrow="Galerie" title="Les moments" accent="YESPORT." />
        <Reveal><Link to="/galerie" className="btn btn-ghost">Toutes les photos et vidéos →</Link></Reveal>
      </div>
      <div className="mt-12 grid auto-rows-[150px] grid-cols-2 gap-4 sm:auto-rows-[200px] lg:grid-cols-4">
        {picks.map((p, i) => (
          <Reveal key={p.id} delay={(i % 4) * 0.05} className={cls[i]}>
            <button onClick={() => setOpen(i)} className="group relative h-full w-full overflow-hidden rounded-3xl" aria-label={`Agrandir : ${p.alt}`}>
              <img src={p.sm} alt={p.alt} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
              <span className="absolute inset-0 bg-gradient-to-t from-navy/60 to-transparent opacity-0 transition group-hover:opacity-100" />
              <span className="absolute bottom-3 left-4 right-4 translate-y-3 text-left text-sm font-semibold text-white opacity-0 transition group-hover:translate-y-0 group-hover:opacity-100">{p.alt}</span>
            </button>
          </Reveal>
        ))}
      </div>
      <Lightbox items={items} index={open} onClose={() => setOpen(null)} onNav={setOpen} />
    </section>
  )
}

function NewsSection() {
  return (
    <section className="bg-mist py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead eyebrow="Actualités & événements" title="La vie" accent="du club." />
          <Reveal><Link to="/actualites" className="btn btn-ghost">Toutes les actualités →</Link></Reveal>
        </div>
        <div className="no-scrollbar -mx-5 mt-14 flex snap-x gap-6 overflow-x-auto px-5 pb-4 sm:mx-0 sm:px-0">
          {NEWS.map((n, i) => (
            <Reveal key={n.id} delay={i * 0.05} className="w-[78vw] shrink-0 snap-start sm:w-[340px]">
              <Link to={n.link || '/actualites'} className="card-hover group block h-full overflow-hidden rounded-3xl border border-ink/10 bg-white">
                <div className="aspect-[4/5] overflow-hidden bg-navy">{n.poster && <img src={m(`affiches/${n.poster}-sm.jpg`)} alt="" loading="lazy" className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-105" />}</div>
                <div className="p-6">
                  <p className="text-xs font-bold uppercase tracking-widest text-orange">{n.cat} · {n.date}</p>
                  <h3 className="mt-3 text-xl font-bold leading-snug text-navy">{n.title}</h3>
                  <p className="mt-2 text-sm text-ink/60">{n.excerpt}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee items={['Plus qu’une académie', 'Une famille', 'Move to change', 'Stage Belgique 2027', 'Built different', 'Talents de ma commune']} />

      <section className="relative mx-auto max-w-7xl px-5 py-28 sm:px-8 sm:py-36">
        <Eyebrow>Qui sommes-nous</Eyebrow>
        <Statement />
        <Poles />
      </section>

      <PhotoRibbon />

      <section className="mx-auto max-w-7xl px-5 py-28 sm:px-8">
        <div className="grid gap-10 border-y border-ink/10 py-12 sm:grid-cols-2 lg:grid-cols-4">
          <Counter to={50} label="Jeunes par commune (Talents de ma commune)" />
          <Counter to={14} label="Jours de stage en Belgique" />
          <Counter to={12} label="Mois de programme 2026-2027" />
          <Counter to={4} label={`Valeurs : ${VALEURS.join(', ').toLowerCase()}`} />
        </div>
      </section>

      <VideoReel />
      <Belgique />
      <ProgrammeRail />
      <Coaches />
      <TalentsCommune />
      <SkillSection />

      <section className="mx-auto max-w-7xl px-5 py-28 sm:px-8"><Reveal><OfferCard /></Reveal></section>

      <ShopTeaser />
      <GalleryTeaser />
      <NewsSection />

      <section className="relative overflow-hidden py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="relative overflow-hidden rounded-[2.5rem] bg-orange p-10 sm:p-16">
            <img src={photo('photo-groupe-1').src} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-25 mix-blend-multiply" />
            <Mark className="absolute -right-6 -top-6 h-60 w-60 rotate-12 rounded-[3rem] opacity-30" />
            <h2 className="relative font-display text-6xl sm:text-8xl">Rejoins <br />la famille.</h2>
            <p className="relative mt-6 max-w-lg text-lg text-white/90">{SITE.slogan} Les inscriptions sont ouvertes pour toutes les catégories, de 5 à 15 ans.</p>
            <div className="relative mt-8 flex flex-wrap gap-3">
              <Link to="/inscriptions" className="btn bg-white text-navy hover:bg-navy hover:text-white">Inscription en ligne →</Link>
              <Link to="/contact" className="btn btn-light">Nous contacter</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
