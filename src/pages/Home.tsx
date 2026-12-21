import { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Mark } from '../components/Logo'
import { ProductArt } from '../components/ProductArt'
import { Counter, Eyebrow, Marquee, OfferCard, PhotoSlot, Reveal, SampleTag, SectionHead } from '../components/ui'
import { FACILITIES, NEWS, TESTIMONIALS, VALUES } from '../data/content'
import { PRODUCTS } from '../data/products'
import { PROGRAMMES } from '../data/programmes'
import { SITE, fcfa } from '../lib/config'
import { detectQuality } from '../lib/device'
import { gsap, useInView, useScrollProgress } from '../lib/motion'
import { CHAPTERS, heroState, skillState } from '../three/state'

const HeroScene = lazy(() => import('../three/HeroScene'))
const SkillScene = lazy(() => import('../three/Viewers').then(m => ({ default: m.SkillScene })))
const BallViewer = lazy(() => import('../three/Viewers').then(m => ({ default: m.BallViewer })))

function Hero() {
  const quality = useMemo(() => detectQuality(), [])
  const sec = useRef<HTMLElement>(null)
  const [chapter, setChapter] = useState(0)
  const [visible, setVisible] = useState(true)
  const bar = useRef<HTMLDivElement>(null)
  useScrollProgress(sec, heroState, {
    onUpdate: p => {
      let c = 0
      CHAPTERS.forEach((ch, i) => { if (p >= ch.at) c = i })
      setChapter(c)
      if (bar.current) bar.current.style.transform = `scaleX(${p})`
    },
  })
  useEffect(() => {
    if (!sec.current) return
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting))
    io.observe(sec.current)
    return () => io.disconnect()
  }, [])
  const ch = CHAPTERS[chapter]
  const three = quality !== 'off'
  return (
    <section ref={sec} className={three ? 'relative h-[520svh]' : 'relative'} aria-label="Présentation YESPORT">
      <div className={`${three ? 'sticky top-0' : 'relative'} h-[100svh] w-full overflow-hidden`}>
        {three ? (
          <Suspense fallback={<div className="absolute inset-0 bg-night" />}>
            <div className="absolute inset-0"><HeroScene quality={quality} active={visible} /></div>
          </Suspense>
        ) : (
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_30%,#1c3fa8,#040b24_70%)]"><div className="pitch-lines absolute inset-0" /></div>
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-night/70 via-transparent to-night/80" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-night/70 via-night/10 to-transparent" />

        <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-end px-5 pb-16 sm:px-8 sm:pb-20">
          <div className="max-w-4xl">
            <p className="mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em] text-orange">
              <span className="font-display text-2xl tracking-normal text-white">{three ? ch.k : '01'}</span><span className="h-px w-12 bg-orange" /> YESPORT Academy · Abidjan
            </p>
            <h1 key={chapter} className="font-display text-[16vw] leading-[0.85] sm:text-[11vw] lg:text-[8.6rem]">
              <span className="block animate-[rise_.9s_cubic-bezier(.2,.8,.2,1)_both]">{three ? ch.t : CHAPTERS[0].t}</span>
              <span className="block animate-[rise_.9s_.08s_cubic-bezier(.2,.8,.2,1)_both] grad-text">{three ? ch.h : CHAPTERS[0].h}</span>
            </h1>
            <p className="mt-6 max-w-xl text-base text-white/80 sm:text-lg">Académie de football pour jeunes talents et boutique d’équipements sportifs, à Abidjan et à l’intérieur de la Côte d’Ivoire.</p>
            <div className="pointer-events-auto mt-8 flex flex-wrap gap-3">
              <Link to="/inscriptions" className="btn btn-primary">Inscrire mon enfant →</Link>
              <Link to="/boutique" className="btn btn-ghost">La boutique</Link>
            </div>
          </div>
        </div>
        {three && (
          <>
            <div className="absolute bottom-6 right-5 z-10 hidden items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-white/60 sm:flex">
              Fais défiler <span className="flex h-10 w-6 justify-center rounded-full border border-white/40 pt-2"><span className="h-2 w-1 animate-bounce rounded-full bg-white" /></span>
            </div>
            <div className="absolute inset-x-0 bottom-0 z-10 h-1 bg-white/10"><div ref={bar} className="h-full origin-left scale-x-0 bg-orange" /></div>
          </>
        )}
      </div>
    </section>
  )
}

function Statement() {
  const ref = useRef<HTMLParagraphElement>(null)
  useEffect(() => {
    if (!ref.current) return
    const ctx = gsap.context(() => {
      gsap.fromTo('.w', { opacity: 0.12 }, { opacity: 1, stagger: 0.08, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top 80%', end: 'bottom 45%', scrub: true } })
    }, ref)
    return () => ctx.revert()
  }, [])
  const text = 'YESPORT forme les footballeurs de demain et équipe tous les passionnés. Technique, discipline, solidarité : chaque enfant progresse dans un cadre exigeant et bienveillant.'
  return (
    <p ref={ref} className="font-display text-4xl leading-[1.05] sm:text-6xl lg:text-7xl">
      {text.split(' ').map((w, i) => <span key={i} className="w inline-block pr-[0.25em]">{w}</span>)}
    </p>
  )
}

function TravelBall() {
  const wrap = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!wrap.current) return
    const ctx = gsap.context(() => {
      gsap.timeline({ scrollTrigger: { trigger: wrap.current, start: 'top 60%', end: 'bottom 40%', scrub: 1 } })
        .fromTo('.tb', { xPercent: 0, left: '88%', top: '0%', rotate: 0 }, { left: '6%', top: '30%', rotate: -540, ease: 'power1.inOut' })
        .to('.tb', { left: '80%', top: '62%', rotate: -1080, ease: 'power1.inOut' })
        .to('.tb', { left: '45%', top: '96%', rotate: -1500, scale: 0.7, ease: 'power2.in' })
    }, wrap)
    return () => ctx.revert()
  }, [])
  return (
    <div ref={wrap} className="pointer-events-none absolute inset-0 z-0 hidden md:block" aria-hidden>
      <div className="tb absolute h-24 w-24 drop-shadow-[0_25px_25px_rgba(0,0,0,.5)]"><ProductArt art="ball" color="#ffffff" /></div>
    </div>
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
    <section ref={sec} className="relative h-[300svh]" aria-label="Le geste technique">
      <div ref={vref} className="sticky top-0 grid h-[100svh] overflow-hidden lg:grid-cols-2">
        <div className="relative order-2 h-[55svh] lg:order-1 lg:h-full">
          <Suspense fallback={null}><SkillScene active={inView} /></Suspense>
        </div>
        <div className="order-1 flex flex-col justify-center px-5 pt-24 sm:px-8 lg:order-2 lg:pt-0">
          <Eyebrow>Méthode YESPORT</Eyebrow>
          <h2 className="font-display text-5xl sm:text-7xl">Le geste parfait <span className="grad-text">se travaille.</span></h2>
          <ol className="mt-8 space-y-3">
            {steps.map((s, i) => (
              <li key={s} className={`flex items-center gap-4 text-lg transition duration-500 ${step === i ? 'translate-x-2 text-white' : 'text-white/35'}`}>
                <span className={`flex h-9 w-9 items-center justify-center rounded-full border font-display ${step === i ? 'border-orange bg-orange' : 'border-white/25'}`}>{i + 1}</span>{s}
              </li>
            ))}
          </ol>
          <p className="mt-6 hidden max-w-md text-white/60 sm:block">Chaque geste est décomposé, répété, corrigé. Fais défiler pour voir la frappe se construire.</p>
        </div>
      </div>
    </section>
  )
}

function ProgrammesRail() {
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
    <section ref={sec} className="relative overflow-hidden bg-cream py-24 text-navy lg:flex lg:h-[100svh] lg:items-center lg:py-0">
      <div ref={track} className="flex flex-col gap-6 px-5 sm:px-8 lg:flex-row lg:items-stretch lg:gap-8 lg:pl-[8vw]">
        <div className="shrink-0 lg:w-[34vw] lg:self-center">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-orange">Catégories de formation</p>
          <h2 className="font-display text-6xl sm:text-8xl">Un parcours <span className="text-orange">pour chaque âge.</span></h2>
          <p className="mt-6 max-w-md text-navy/70">Du premier contact avec le ballon jusqu’à la préparation au haut niveau.</p>
          <div className="mt-4"><span className="inline-flex rounded-full bg-navy/10 px-3 py-1 text-[0.68rem] font-bold uppercase tracking-wider text-navy/70">● Catégories d’exemple, à confirmer</span></div>
        </div>
        {PROGRAMMES.map((p, i) => (
          <Link key={p.slug} to={`/programmes#${p.slug}`} className="group relative flex min-h-[420px] shrink-0 flex-col justify-between overflow-hidden rounded-[2rem] bg-navy p-8 text-white lg:h-[70svh] lg:w-[28vw]">
            <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full opacity-40 blur-3xl transition duration-700 group-hover:scale-150" style={{ background: p.color }} />
            <div className="pitch-lines absolute inset-0 opacity-50" />
            <div className="relative flex items-start justify-between">
              <span className="font-display text-8xl text-white/10">0{i + 1}</span>
              <span className="rounded-full border border-white/20 px-3 py-1 text-xs font-bold">{p.ages}</span>
            </div>
            <div className="relative">
              <h3 className="font-display text-6xl" style={{ color: p.color }}>{p.name}</h3>
              <p className="mt-2 text-white/75">{p.tagline}</p>
              <ul className="mt-6 flex flex-wrap gap-2">{p.competences.map(c => <li key={c} className="rounded-full bg-white/10 px-3 py-1 text-xs">{c}</li>)}</ul>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-orange">Voir le programme <span className="transition group-hover:translate-x-1">→</span></span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}

function ShopTeaser() {
  const [ref, inView] = useInView<HTMLDivElement>()
  const featured = PRODUCTS.filter(p => ['maillot-domicile', 'crampons-pro', 'survet-academy', 'gants-gardien'].includes(p.id))
  return (
    <section className="relative overflow-hidden py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2">
        <div>
          <SectionHead eyebrow="Boutique sportive" title="Équipe-toi" accent="comme un pro." intro="Maillots, crampons, ballons, tenues d’entraînement et accessoires : tout le matériel du footballeur, commandé en quelques clics et confirmé sur WhatsApp." />
          <Reveal delay={0.1}><Link to="/boutique" className="btn btn-primary mt-8">Entrer dans la boutique →</Link></Reveal>
        </div>
        <div ref={ref} className="relative aspect-square">
          <div className="absolute inset-[12%] rounded-full bg-orange/25 blur-3xl" />
          <div className="spin-slow absolute inset-[4%] rounded-full border border-dashed border-white/15" />
          <Suspense fallback={<ProductArt art="ball" className="absolute inset-[18%]" />}><div className="absolute inset-0"><BallViewer active={inView} /></div></Suspense>
          <span className="absolute bottom-6 left-1/2 -translate-x-1/2 rounded-full bg-white/10 px-4 py-2 text-xs text-white/70 backdrop-blur">Glisse pour faire tourner le ballon</span>
        </div>
      </div>
      <div className="mx-auto mt-16 grid max-w-7xl grid-cols-2 gap-4 px-5 sm:px-8 lg:grid-cols-4">
        {featured.map((p, i) => (
          <Reveal key={p.id} delay={i * 0.06}>
            <Link to={`/boutique/${p.id}`} className="card-hover group block rounded-3xl border border-white/10 bg-white/[0.04] p-4">
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-royal/40 to-night p-4"><ProductArt art={p.art} color={p.colors[0].hex} className="h-full w-full transition duration-500 group-hover:scale-110 group-hover:-rotate-6" /></div>
              <p className="mt-4 text-sm font-semibold">{p.name}</p>
              <p className="text-orange">{fcfa(p.price)}</p>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee items={['Plus qu’une académie', 'Une famille', 'Formation d’excellence', 'Encadrement de qualité', 'Valeurs fortes', 'Boutique sport']} />

      <div className="relative">
        <TravelBall />
        <section className="relative mx-auto max-w-7xl px-5 py-28 sm:px-8 sm:py-36">
          <Eyebrow>Qui sommes-nous</Eyebrow>
          <Statement />
          <div className="mt-20 grid gap-6 md:grid-cols-2">
            {[
              { t: 'L’Académie', d: 'Formation et encadrement de jeunes talents de différentes tranches d’âge : technique, physique, tactique et mental.', to: '/academie', tone: 'navy' as const },
              { t: 'La Boutique', d: 'Maillots, chaussures, ballons, tenues d’entraînement et accessoires pour footballeurs et passionnés.', to: '/boutique', tone: 'orange' as const },
            ].map((c, i) => (
              <Reveal key={c.t} delay={i * 0.1}>
                <Link to={c.to} className="card-hover group relative block overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03] p-8 sm:p-10">
                  <PhotoSlot ratio="aspect-[16/9]" tone={c.tone} label={c.t === 'L’Académie' ? 'Photo d’entraînement à remplacer' : 'Photo boutique à remplacer'} />
                  <h3 className="mt-8 font-display text-5xl">{c.t}</h3>
                  <p className="mt-3 text-white/70">{c.d}</p>
                  <span className="mt-6 inline-flex items-center gap-2 font-bold text-orange">Découvrir <span className="transition group-hover:translate-x-1">→</span></span>
                </Link>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="relative mx-auto max-w-7xl px-5 pb-28 sm:px-8">
          <div className="grid gap-4 md:grid-cols-3">
            {VALUES.map((v, i) => (
              <Reveal key={v.t} delay={i * 0.08}>
                <div className="h-full rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-transparent p-8">
                  <span className="font-display text-5xl text-orange">0{i + 1}</span>
                  <h3 className="mt-4 text-2xl font-bold">{v.t}</h3>
                  <p className="mt-2 text-white/65">{v.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      </div>

      <SkillSection />
      <ProgrammesRail />

      <section className="mx-auto max-w-7xl px-5 py-28 sm:px-8"><Reveal><OfferCard /></Reveal></section>

      <ShopTeaser />

      <section className="relative overflow-hidden bg-deep py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHead eyebrow="Infrastructures" title="Le terrain," accent="notre maison." />
            <Reveal><Link to="/installations" className="btn btn-ghost">Visite 3D des installations →</Link></Reveal>
          </div>
          <div className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-3">
            {FACILITIES.slice(0, 6).map((f, i) => (
              <Reveal key={f.t} delay={i * 0.05}>
                <div className="group relative overflow-hidden rounded-3xl">
                  <PhotoSlot ratio={i === 0 ? 'aspect-[4/5]' : 'aspect-square'} tone={i % 2 ? 'navy' : 'green'} label="Photo à remplacer" />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-night to-transparent p-5">
                    <p className="font-display text-2xl sm:text-3xl">{f.t}</p>
                    <p className="hidden text-sm text-white/65 sm:block">{f.d}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4"><SectionHead eyebrow="En chiffres" title="L’offre" accent="YESPORT." /><SampleTag>Chiffres de fréquentation à fournir</SampleTag></div>
          <div className="mt-14 grid gap-10 border-y border-white/10 py-12 sm:grid-cols-2 lg:grid-cols-4">
            <Counter to={SITE.offer.registration} suffix=" F" label="Frais d’inscription (offre Noël)" />
            <Counter to={SITE.offer.monthly} suffix=" F" label="Par mois" />
            <Counter to={2} label="Pôles : académie & boutique" />
            <Counter to={3} label="Valeurs : encadrement, excellence, famille" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-28 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead eyebrow="Actualités & événements" title="La vie" accent="du club." />
          <Reveal><Link to="/actualites" className="btn btn-ghost">Toutes les actualités →</Link></Reveal>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {NEWS.slice(0, 3).map((n, i) => (
            <Reveal key={n.id} delay={i * 0.08}>
              <Link to="/actualites" className="card-hover group block h-full overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03]">
                <PhotoSlot ratio="aspect-[16/10]" className="!rounded-none !border-0" tone={i === 0 ? 'orange' : 'navy'} label={n.real ? 'Visuel de l’offre' : 'Visuel à remplacer'} />
                <div className="p-6">
                  <p className="text-xs font-bold uppercase tracking-widest text-orange">{n.cat} · {n.date}</p>
                  <h3 className="mt-3 text-xl font-bold leading-snug">{n.title}</h3>
                  <p className="mt-2 text-sm text-white/60">{n.excerpt}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-cream py-28 text-navy">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-orange">Galerie</p>
          <h2 className="font-display text-6xl sm:text-7xl">Les moments <span className="text-orange">YESPORT.</span></h2>
          <div className="mt-12 grid auto-rows-[160px] grid-cols-2 gap-4 sm:auto-rows-[220px] lg:grid-cols-4">
            {['row-span-2', '', 'col-span-2', '', 'row-span-2', 'col-span-2', ''].map((cls, i) => (
              <Reveal key={i} delay={i * 0.04} className={cls}><PhotoSlot ratio="h-full" tone={(['navy', 'orange', 'green'] as const)[i % 3]} label={i === 2 ? 'Vidéo à intégrer' : 'Photo à remplacer'} /></Reveal>
            ))}
          </div>
          <p className="mt-6 text-sm text-navy/60">Photos et vidéos à fournir par le client. Pour les enfants, ne publier qu’avec l’accord écrit des parents.</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-28 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4"><SectionHead eyebrow="Témoignages" title="Ils parlent" accent="de nous." /><SampleTag /></div>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <figure className="h-full rounded-3xl border border-white/10 bg-white/[0.03] p-8">
                <span className="font-display text-7xl leading-none text-orange">“</span>
                <blockquote className="mt-2 text-lg text-white/80">{t.text}</blockquote>
                <figcaption className="mt-6 text-sm font-bold text-white/50">{t.who}</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-5 pb-28 sm:px-8">
          <div className="relative overflow-hidden rounded-[2.5rem] bg-orange p-10 sm:p-16">
            <Mark className="absolute -right-10 -top-10 h-72 w-72 opacity-20" />
            <h2 className="relative font-display text-6xl sm:text-8xl">Rejoins <br />la famille.</h2>
            <p className="relative mt-6 max-w-lg text-lg text-white/90">{SITE.slogan} Les inscriptions sont ouvertes pour toutes les catégories.</p>
            <div className="relative mt-8 flex flex-wrap gap-3">
              <Link to="/inscriptions" className="btn bg-white text-navy hover:bg-navy hover:text-white">Inscription en ligne →</Link>
              <Link to="/contact" className="btn border border-white/60 text-white hover:bg-white hover:text-orange">Nous contacter</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
