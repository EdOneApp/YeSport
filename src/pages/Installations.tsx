import { Suspense, lazy, useMemo } from 'react'
import { PageHero, PhotoSlot, Reveal, SectionHead } from '../components/ui'
import { FACILITIES } from '../data/content'
import { detectQuality } from '../lib/device'
import { useInView } from '../lib/motion'

const FacilityScene = lazy(() => import('../three/Viewers').then(m => ({ default: m.FacilityScene })))

export default function Installations() {
  const quality = useMemo(() => detectQuality(), [])
  const [ref, inView] = useInView<HTMLDivElement>()
  return (
    <>
      <PageHero eyebrow="Nos installations" title="Visite" accent="immersive." intro="Explore le terrain en 3D : fais pivoter la vue, zoome, et survole les points d’intérêt. Les photos et vidéos des lieux réels viendront compléter la visite." />
      <section className="mx-auto max-w-7xl px-5 sm:px-8">
        <div ref={ref} className="relative h-[70svh] min-h-[420px] overflow-hidden rounded-[2rem] border border-white/10 bg-night" data-lenis-prevent>
          {quality !== 'off' ? (
            <Suspense fallback={<div className="flex h-full items-center justify-center text-white/50">Chargement de la visite 3D…</div>}>
              <FacilityScene active={inView} />
            </Suspense>
          ) : <PhotoSlot ratio="h-full" label="Visite 3D indisponible sur cet appareil" />}
          <div className="pointer-events-none absolute left-5 top-5 glass rounded-full px-4 py-2 text-xs font-semibold">Glisse pour tourner · pince ou molette pour zoomer</div>
          <div className="pointer-events-none absolute bottom-5 left-5 max-w-xs text-xs text-white/55">Terrain modélisé aux dimensions d’un terrain à 11. Disposition réelle des installations à fournir par le client.</div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <SectionHead eyebrow="Espaces" title="Tout pour" accent="progresser." />
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {FACILITIES.map((f, i) => (
            <Reveal key={f.t} delay={i * 0.05}>
              <div className="card-hover overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03]">
                <PhotoSlot ratio="aspect-[4/3]" className="!rounded-none !border-0" tone={(['green', 'navy', 'orange'] as const)[i % 3]} />
                <div className="p-6"><h3 className="font-display text-3xl">{f.t}</h3><p className="mt-2 text-white/65">{f.d}</p></div>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-16 grid gap-4 md:grid-cols-2">
          <Reveal><PhotoSlot ratio="aspect-video" tone="orange" label="Vidéo de présentation à intégrer" /></Reveal>
          <Reveal delay={0.08}><PhotoSlot ratio="aspect-video" label="Visite virtuelle 360° (si disponible)" /></Reveal>
        </div>
      </section>
    </>
  )
}
