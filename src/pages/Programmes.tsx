import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Eyebrow, Lightbox, OfferCard, PageHero, Reveal, SampleTag, SectionHead } from '../components/ui'
import { BELGIQUE, DOCUMENTS, PILLIERS, PROGRAMME_ANNUEL, VALEURS } from '../data/events'
import { POSTERS, photo } from '../data/media'
import { PROGRAMMES } from '../data/programmes'
import { waLink } from '../lib/config'

function Annuel() {
  const [open, setOpen] = useState<number | null>(null)
  return (
    <section id="annuel" className="scroll-mt-24 py-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_340px]">
        <div>
          <SectionHead eyebrow="Saison 2026-2027" title="Programme" accent="annuel." intro="Formation, compétition, expérience, ouverture et développement : voici ce qui attend les joueurs, mois par mois." />
          <div className="mt-6 flex flex-wrap gap-2">{PILLIERS.map(p => <span key={p} className="rounded-full bg-mist px-3 py-1 text-xs font-bold uppercase tracking-wider text-navy">{p}</span>)}</div>
          <ol className="relative mt-12 border-l-2 border-ink/10 pl-8">
            {PROGRAMME_ANNUEL.map((mo, i) => (
              <Reveal key={mo.m + mo.y} delay={(i % 3) * 0.04}>
                <li className="relative mb-6">
                  <span className={`absolute -left-[2.6rem] top-5 h-4 w-4 rounded-full ring-4 ring-white ${mo.highlight ? 'bg-orange' : 'bg-navy'}`} />
                  <div className={`rounded-3xl p-6 transition hover:-translate-y-1 ${mo.highlight ? 'bg-navy text-white' : 'border border-ink/10 bg-white'}`}>
                    <p className="font-display text-3xl">{mo.m} <span className="text-orange">{mo.y}</span></p>
                    <div className="mt-3 grid gap-4 sm:grid-cols-[1.3fr_1fr]">
                      <ul className={`space-y-1.5 text-sm ${mo.highlight ? 'text-white/80' : 'text-ink/70'}`}>{mo.formation.map(f => <li key={f} className="flex gap-2"><span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-orange" />{f}</li>)}</ul>
                      <div className="space-y-2 text-sm">
                        <p className={mo.highlight ? 'text-white/70' : 'text-ink/60'}>⚽ {mo.sorties}</p>
                        {mo.voyage && <p className="rounded-2xl bg-orange p-3 font-semibold text-white">🚌 {mo.voyage}</p>}
                      </div>
                    </div>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
          <p className="mt-4 text-sm font-bold uppercase tracking-[0.3em] text-navy/60">{VALEURS.join(' · ')}</p>
        </div>
        <Reveal>
          <div className="lg:sticky lg:top-28">
            <button onClick={() => setOpen(0)} className="block overflow-hidden rounded-3xl shadow-2xl transition hover:scale-[1.02]" aria-label="Agrandir l’affiche du programme annuel">
              <img src={POSTERS.programme.sm} alt="Affiche du programme annuel 2026-2027" loading="lazy" className="w-full" />
            </button>
            <p className="mt-3 text-center text-sm text-ink/60">Touche l’affiche pour l’agrandir.</p>
          </div>
        </Reveal>
      </div>
      <Lightbox items={[{ kind: 'img', src: POSTERS.programme.src, alt: POSTERS.programme.title }]} index={open} onClose={() => setOpen(null)} onNav={() => {}} />
    </section>
  )
}

function Belgique() {
  const [open, setOpen] = useState<number | null>(null)
  const posters = [POSTERS.belgique, POSTERS.documents].map(p => ({ kind: 'img' as const, src: p.src, alt: p.title }))
  return (
    <>
      <section id="belgique" className="scroll-mt-24 bg-navy py-24 text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <Reveal>
              <Eyebrow>Stage international</Eyebrow>
              <h2 className="font-display text-6xl sm:text-7xl">Belgique <span className="text-orange">2027.</span></h2>
              <p className="mt-5 text-lg text-white/75">Départ le {BELGIQUE.date} pour {BELGIQUE.duree}, de {BELGIQUE.ages}. Avec {BELGIQUE.partenaire} ; {BELGIQUE.voyage}.</p>
            </Reveal>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {BELGIQUE.inclus.map(x => <Reveal key={x.t}><div className="h-full rounded-2xl border border-white/10 bg-white/5 p-4"><p className="font-bold">✓ {x.t}</p><p className="text-sm text-white/60">{x.d}</p></div></Reveal>)}
            </div>
            <Reveal><p className="mt-6 text-sm text-white/70">✈ {BELGIQUE.avion}</p></Reveal>
            <Reveal className="mt-8"><a href={waLink('Bonjour YESPORT, je souhaite inscrire mon enfant au stage international en Belgique (30 juillet 2027).')} target="_blank" rel="noopener noreferrer" className="btn btn-primary">Réserver une place sur WhatsApp →</a></Reveal>
          </div>
          <Reveal>
            <button onClick={() => setOpen(0)} className="block overflow-hidden rounded-3xl shadow-2xl transition hover:rotate-1" aria-label="Agrandir l’affiche du stage">
              <img src={POSTERS.belgique.sm} alt="Affiche du stage international football en Belgique" loading="lazy" className="w-full" />
            </button>
          </Reveal>
        </div>
      </section>
      <section id="documents" className="scroll-mt-24 py-24">
        <div className="mx-auto grid max-w-7xl items-start gap-12 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <button onClick={() => setOpen(1)} className="block overflow-hidden rounded-3xl shadow-xl" aria-label="Agrandir l’affiche des documents">
              <img src={POSTERS.documents.sm} alt="Affiche des documents à fournir pour le voyage en Belgique" loading="lazy" className="w-full" />
            </button>
          </Reveal>
          <div>
            <SectionHead eyebrow="Infos parents" title="Les documents" accent="à préparer." intro="Pour le voyage en Belgique, les parents fournissent les pièces suivantes." />
            <ol className="mt-10 space-y-4">
              {DOCUMENTS.map((d, i) => (
                <Reveal key={d.t} delay={i * 0.05}>
                  <li className="flex gap-5 rounded-3xl border border-ink/10 bg-white p-6 transition hover:border-orange/50 hover:shadow-lg">
                    <span className="font-display text-4xl text-orange">{String(i + 1).padStart(2, '0')}</span>
                    <div><p className="text-lg font-bold text-navy">{d.t}</p><p className="mt-1 text-ink/65">{d.d}</p></div>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>
      <Lightbox items={posters} index={open} onClose={() => setOpen(null)} onNav={setOpen} />
    </>
  )
}

export default function Programmes() {
  return (
    <>
      <PageHero eyebrow="Programmes & catégories" title="Chaque âge," accent="son programme." image={photo('echauffement-1').src} intro="Le programme annuel 2026-2027, le stage en Belgique et des contenus d’entraînement adaptés à chaque âge.">
        <div className="mt-6 flex flex-wrap gap-2">
          <a href="#annuel" className="rounded-full bg-navy px-4 py-2 text-sm font-semibold">Programme annuel</a>
          <a href="#belgique" className="rounded-full bg-orange px-4 py-2 text-sm font-semibold">Stage Belgique 2027</a>
          <a href="#documents" className="rounded-full border border-ink/20 px-4 py-2 text-sm font-semibold hover:border-orange hover:text-orange">Documents voyage</a>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {PROGRAMMES.map(p => <a key={p.slug} href={`#${p.slug}`} className="rounded-full border border-ink/20 px-4 py-2 text-sm font-semibold hover:border-orange hover:text-orange">{p.name} · {p.ages}</a>)}
        </div>
        <div className="mt-6"><SampleTag>Catégories et contenus d’exemple, à valider par le staff</SampleTag></div>
      </PageHero>

      <Annuel />
      <Belgique />
      <section className="mx-auto max-w-7xl px-5 pt-24 sm:px-8"><SectionHead eyebrow="Catégories de formation" title="Un parcours" accent="pour chaque âge." /></section>

      {PROGRAMMES.map((p, i) => (
        <section key={p.slug} id={p.slug} className={`scroll-mt-24 py-24 ${i % 2 ? 'bg-mist' : ''}`}>
          <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr]">
            <Reveal>
              <div className="lg:sticky lg:top-28">
                <span className="font-display text-[9rem] leading-none text-ink/5">0{i + 1}</span>
                <h2 className="-mt-14 font-display text-7xl sm:text-8xl" style={{ color: p.color }}>{p.name}</h2>
                <p className="mt-2 text-2xl font-bold">{p.ages}</p>
                <p className="mt-3 text-ink/65">{p.tagline}</p>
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
                  <div className="h-full rounded-3xl border border-ink/10 bg-white p-6">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange">{t as string}</p>
                    <ul className="mt-4 space-y-2">{(list as string[]).map(x => <li key={x} className="flex gap-3 text-ink/80"><span style={{ color: p.color }}>▸</span>{x}</li>)}</ul>
                  </div>
                </Reveal>
              ))}
              <Reveal><div className="h-full rounded-3xl border border-ink/10 p-6"><p className="text-xs font-bold uppercase tracking-[0.2em] text-orange">Encadrement</p><p className="mt-4 text-ink/80">{p.encadrement}</p></div></Reveal>
              <Reveal><div className="h-full rounded-3xl border border-ink/10 p-6"><p className="text-xs font-bold uppercase tracking-[0.2em] text-orange">Calendrier & organisation</p><p className="mt-4 text-ink/80">{p.calendrier}</p></div></Reveal>
            </div>
          </div>
        </section>
      ))}
      <section className="mx-auto max-w-5xl px-5 py-24 sm:px-8"><OfferCard /></section>
    </>
  )
}
