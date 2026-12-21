import { Link } from 'react-router-dom'
import { OfferCard, PageHero, Reveal, SampleTag } from '../components/ui'
import { PROGRAMMES } from '../data/programmes'

export default function Programmes() {
  return (
    <>
      <PageHero eyebrow="Programmes & catégories" title="Chaque âge," accent="son programme." intro="Des contenus d’entraînement adaptés au développement de l’enfant, de l’éveil au football jusqu’à la préparation au haut niveau.">
        <div className="mt-6 flex flex-wrap gap-2">
          {PROGRAMMES.map(p => <a key={p.slug} href={`#${p.slug}`} className="rounded-full border border-white/20 px-4 py-2 text-sm font-semibold hover:border-orange hover:text-orange">{p.name} · {p.ages}</a>)}
        </div>
        <div className="mt-6"><SampleTag>Catégories et contenus d’exemple, à valider par le staff</SampleTag></div>
      </PageHero>

      {PROGRAMMES.map((p, i) => (
        <section key={p.slug} id={p.slug} className={`scroll-mt-24 py-24 ${i % 2 ? 'bg-deep' : ''}`}>
          <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr]">
            <Reveal>
              <div className="lg:sticky lg:top-28">
                <span className="font-display text-[9rem] leading-none text-white/5">0{i + 1}</span>
                <h2 className="-mt-14 font-display text-7xl sm:text-8xl" style={{ color: p.color }}>{p.name}</h2>
                <p className="mt-2 text-2xl font-bold">{p.ages}</p>
                <p className="mt-3 text-white/65">{p.tagline}</p>
                <Link to={`/inscriptions?programme=${p.slug}`} className="btn btn-primary mt-8">Préinscription {p.name} →</Link>
              </div>
            </Reveal>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                ['Objectifs de formation', p.objectifs],
                ['Programme d’entraînement', p.entrainement],
                ['Compétences développées', p.competences],
                ['Conditions d’admission', p.admission],
              ].map(([t, list], k) => (
                <Reveal key={t as string} delay={k * 0.05}>
                  <div className="h-full rounded-3xl border border-white/10 bg-white/[0.03] p-6">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange">{t as string}</p>
                    <ul className="mt-4 space-y-2">{(list as string[]).map(x => <li key={x} className="flex gap-3 text-white/80"><span style={{ color: p.color }}>▸</span>{x}</li>)}</ul>
                  </div>
                </Reveal>
              ))}
              <Reveal><div className="h-full rounded-3xl border border-white/10 p-6"><p className="text-xs font-bold uppercase tracking-[0.2em] text-orange">Encadrement</p><p className="mt-4 text-white/80">{p.encadrement}</p></div></Reveal>
              <Reveal><div className="h-full rounded-3xl border border-white/10 p-6"><p className="text-xs font-bold uppercase tracking-[0.2em] text-orange">Calendrier & organisation</p><p className="mt-4 text-white/80">{p.calendrier}</p></div></Reveal>
            </div>
          </div>
        </section>
      ))}
      <section className="mx-auto max-w-5xl px-5 py-24 sm:px-8"><OfferCard /></section>
    </>
  )
}
