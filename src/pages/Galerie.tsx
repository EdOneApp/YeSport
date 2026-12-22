import { AnimatePresence, motion } from 'framer-motion'
import { useMemo, useState } from 'react'
import { AutoVideo, Lightbox, PageHero, PlayBadge, Reveal, SectionHead, type LightItem } from '../components/ui'
import { GALLERY_CATS, PHOTOS, POSTER_LIST, VIDEOS, photo, type Cat } from '../data/media'

type Item = { key: string; kind: 'img' | 'video'; src: string; thumb: string; w: number; h: number; alt: string; cat: Cat }

export default function Galerie() {
  const all: Item[] = useMemo(() => {
    const ph: Item[] = PHOTOS.map(p => ({ key: p.id, kind: 'img', src: p.src, thumb: p.sm, w: p.w, h: p.h, alt: p.alt, cat: p.cat }))
    const vi: Item[] = VIDEOS.map(v => ({ key: v.id, kind: 'video', src: v.src, thumb: v.poster, w: v.w, h: v.h, alt: v.title, cat: v.cat }))
    const out: Item[] = []
    ph.forEach((p, i) => { out.push(p); if (i % 3 === 1 && vi.length) out.push(vi.shift()!) })
    return [...out, ...vi]
  }, [])
  const [cat, setCat] = useState<'Tout' | 'Vidéos' | Cat>('Tout')
  const [open, setOpen] = useState<number | null>(null)
  const list = all.filter(i => cat === 'Tout' || (cat === 'Vidéos' ? i.kind === 'video' : i.cat === cat))
  const light: LightItem[] = list.map(i => ({ kind: i.kind, src: i.src, poster: i.kind === 'video' ? i.thumb : undefined, alt: i.alt }))
  const [posterOpen, setPosterOpen] = useState<number | null>(null)
  const posters: LightItem[] = POSTER_LIST.map(p => ({ kind: 'img', src: p.src, alt: p.title }))
  const tabs: ('Tout' | 'Vidéos' | Cat)[] = ['Tout', 'Vidéos', ...GALLERY_CATS]
  return (
    <>
      <PageHero eyebrow="Galerie photos & vidéos" title="La vie" accent="en images." image={photo('photo-groupe-2').src}
        intro={`${PHOTOS.length} photos et ${VIDEOS.length} vidéos des entraînements, des matchs, des coachs et des grands moments de YESPORT Academy.`} />
      <section className="mx-auto max-w-7xl px-5 pb-24 sm:px-8">
        <div className="sticky top-20 z-20 -mx-2 mb-8 flex gap-2 overflow-x-auto rounded-full bg-white/80 p-2 backdrop-blur no-scrollbar">
          {tabs.map(t => {
            const n = t === 'Tout' ? all.length : t === 'Vidéos' ? VIDEOS.length : all.filter(i => i.cat === t).length
            return (
              <button key={t} onClick={() => setCat(t)} className={`relative shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition ${cat === t ? 'text-white' : 'text-ink/70 hover:text-ink'}`}>
                {cat === t && <motion.span layoutId="gal-tab" className="absolute inset-0 rounded-full bg-navy" transition={{ type: 'spring', damping: 26, stiffness: 300 }} />}
                <span className="relative">{t} <span className="opacity-60">{n}</span></span>
              </button>
            )
          })}
        </div>
        <motion.div layout className="columns-2 gap-4 md:columns-3 lg:columns-4">
          <AnimatePresence mode="popLayout">
            {list.map((it, i) => (
              <motion.button layout key={it.key} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.4 }}
                onClick={() => setOpen(i)} className="group relative mb-4 block w-full break-inside-avoid overflow-hidden rounded-3xl bg-mist" style={{ aspectRatio: `${it.w} / ${it.h}` }} aria-label={`${it.kind === 'video' ? 'Lire' : 'Agrandir'} : ${it.alt}`}>
                {it.kind === 'video'
                  ? <AutoVideo src={it.src} poster={it.thumb} rounded={false} className="transition duration-700 group-hover:scale-105" />
                  : <img src={it.thumb} alt={it.alt} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />}
                <span className="absolute inset-0 bg-gradient-to-t from-navy/70 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />
                {it.kind === 'video' && <PlayBadge />}
                <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[0.65rem] font-bold uppercase tracking-wider text-navy">{it.kind === 'video' ? '▶ Vidéo' : it.cat}</span>
                <span className="absolute inset-x-4 bottom-3 translate-y-2 text-left text-sm font-semibold text-white opacity-0 transition group-hover:translate-y-0 group-hover:opacity-100">{it.alt}</span>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
        <p className="mt-6 text-sm text-ink/50">Photos et vidéos YESPORT Academy. Pour toute demande de retrait d’une image, contactez l’académie.</p>
      </section>

      <section className="bg-mist py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHead eyebrow="Affiches officielles" title="Nos" accent="affiches." intro="Stage en Belgique, programme annuel, Talents de ma commune, offre de Noël : toutes les affiches de la saison." />
          <div className="no-scrollbar -mx-5 mt-12 flex snap-x gap-6 overflow-x-auto px-5 pb-4 sm:mx-0 sm:px-0">
            {POSTER_LIST.map((p, i) => (
              <Reveal key={p.id} delay={i * 0.04} className="w-[70vw] shrink-0 snap-start sm:w-[300px]">
                <button onClick={() => setPosterOpen(i)} className="group block w-full text-left" aria-label={`Agrandir l’affiche : ${p.title}`}>
                  <div className="overflow-hidden rounded-3xl shadow-lg"><img src={p.sm} alt={p.title} loading="lazy" className="aspect-[2/3] w-full object-cover object-top transition duration-700 group-hover:scale-105" /></div>
                  <p className="mt-3 font-bold text-navy">{p.title}</p>
                  <p className="text-sm text-ink/60">{p.text}</p>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <Lightbox items={light} index={open} onClose={() => setOpen(null)} onNav={setOpen} />
      <Lightbox items={posters} index={posterOpen} onClose={() => setPosterOpen(null)} onNav={setPosterOpen} />
    </>
  )
}
