import { Suspense, lazy, useMemo } from 'react'
import { AutoVideo, PageHero, PhotoSlot, Reveal, SectionHead } from '../components/ui'
import { VIDEOS, photo } from '../data/media'
import { FACILITIES } from '../data/content'
import { detectQuality } from '../lib/device'
import { useInView } from '../lib/motion'

const IMG: Record<string, string> = { 'Terrains de football': 'seance-ballons-2', 'Espaces d’entraînement': 'echauffement-2', 'Préparation physique': 'etirements', 'Équipements sportifs': 'seance-ballons-4' }
const FacilityScene = lazy(() => import('../three/Viewers').then(m => ({ default: m.FacilityScene })))

export default function Installations() {
  const quality = useMemo(() => detectQuality(), [])
  const [ref, inView] = useInView<HTMLDivElement>()
  return (
    <>
      <PageHero eyebrow="Nos installations" title="Visite" accent="immersive." image={photo('seance-ballons-2').src} intro="Explore le terrain en 3D, puis découvre nos séances en photos et en vidéo." />
      <section className="mx-auto max-w-7xl px-5 sm:px-8">
        <div ref={ref} className="relative h-[70svh] min-h-[420px] overflow-hidden rounded-[2rem] border border-ink/10 bg-white" data-lenis-prevent>
          {quality !== 'off' ? (
            <Suspense fallback={<div className="flex h-full items-center justify-center text-ink/50">Chargement de la visite 3D…</div>}>
              <FacilityScene active={inView} />
            </Suspense>
          ) : <PhotoSlot ratio="h-full" label="Visite 3D indisponible sur cet appareil" />}
          <div className="pointer-events-none absolute left-5 top-5 glass rounded-full px-4 py-2 text-xs font-semibold">Glisse pour tourner · pince ou molette pour zoomer</div>
          <div className="pointer-events-none absolute bottom-5 left-5 max-w-xs text-xs text-ink/55">Terrain modélisé aux dimensions d’un terrain à 11. Disposition réelle des installations à fournir par le client.</div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <SectionHead eyebrow="Espaces" title="Tout pour" accent="progresser." />
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {FACILITIES.map((f, i) => (
            <Reveal key={f.t} delay={i * 0.05}>
              <div className="card-hover overflow-hidden rounded-3xl border border-ink/10 bg-white">
                {IMG[f.t]
                  ? <div className="aspect-[4/3] overflow-hidden"><img src={photo(IMG[f.t]).sm} alt={photo(IMG[f.t]).alt} loading="lazy" className="h-full w-full object-cover transition duration-700 hover:scale-110" /></div>
                  : <PhotoSlot ratio="aspect-[4/3]" className="!rounded-none !border-0" tone={(['green', 'navy', 'orange'] as const)[i % 3]} />}
                <div className="p-6"><h3 className="font-display text-3xl">{f.t}</h3><p className="mt-2 text-ink/65">{f.d}</p></div>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-16 grid gap-4 md:grid-cols-2">
          {VIDEOS.filter(v => ['exercice-plots', 'visite-entrainement'].includes(v.id)).map((v, i) => (
            <Reveal key={v.id} delay={i * 0.08}>
              <div className="relative aspect-video overflow-hidden rounded-3xl shadow-xl">
                <AutoVideo src={v.src} poster={v.poster} rounded={false} />
                <p className="absolute bottom-4 left-4 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-navy">{v.title}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  )
}
