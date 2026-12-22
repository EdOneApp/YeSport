import { Link } from 'react-router-dom'
import { AutoVideo, Eyebrow, PageHero, Reveal, SampleTag, SectionHead } from '../components/ui'
import { TESTIMONIALS, VALUES } from '../data/content'
import { VALEURS } from '../data/events'
import { POSTERS, VIDEOS, photo } from '../data/media'

const METHODE = [
  { t: 'Technique', d: 'Conduite, passe, contrôle, frappe : la maîtrise du ballon sous toutes ses formes.' },
  { t: 'Physique', d: 'Coordination, vitesse, endurance et prévention des blessures, adaptées à chaque âge.' },
  { t: 'Tactique', d: 'Comprendre le jeu, se placer, faire les bons choix avec et sans ballon.' },
  { t: 'Mental', d: 'Confiance, concentration, respect et esprit d’équipe sur et en dehors du terrain.' },
]

export default function Academie() {
  return (
    <>
      <PageHero eyebrow="Notre académie" title="Former des joueurs," accent="construire des hommes." image={photo('causerie-1').src} intro="YESPORT Academy accompagne les jeunes footballeurs de 5 à 15 ans pour développer leurs compétences techniques, physiques, tactiques et mentales." />

      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-24 sm:px-8 lg:grid-cols-2">
        <Reveal>
          <div className="relative">
            <img src={photo('photo-groupe-1').src} alt={photo('photo-groupe-1').alt} loading="lazy" className="aspect-[4/5] w-full rounded-[2rem] object-cover shadow-2xl" />
            <img src={POSTERS.academie.sm} alt="Affiche YESPORT Academy de 5 à 15 ans" loading="lazy" className="float-y absolute -bottom-8 -right-4 w-40 rotate-3 rounded-2xl border-4 border-white shadow-2xl sm:w-52" />
          </div>
        </Reveal>
        <div className="flex flex-col justify-center">
          <SectionHead eyebrow="Vision" title="Plus qu’une académie," accent="une famille." />
          <Reveal delay={0.1}><p className="mt-6 text-lg text-ink/70">Notre ambition : offrir à chaque enfant un cadre où il progresse, prend confiance et grandit avec des valeurs solides. Le football est notre outil, l’épanouissement du joueur notre objectif.</p></Reveal>
          <Reveal delay={0.15}><div className="mt-8 grid gap-3">
            {VALUES.map(v => <div key={v.t} className="flex gap-4 rounded-2xl border border-ink/10 bg-white p-4"><span className="mt-1 h-3 w-3 shrink-0 rounded-full bg-orange" /><div><p className="font-bold">{v.t}</p><p className="text-sm text-ink/60">{v.d}</p></div></div>)}
          </div></Reveal>
        </div>
      </section>

      <section className="bg-mist py-24 text-navy">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-orange">Méthodologie de formation</p>
          <h2 className="font-display text-6xl sm:text-7xl">Quatre piliers, <span className="text-orange">un joueur complet.</span></h2>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {METHODE.map((m, i) => (
              <Reveal key={m.t} delay={i * 0.07}>
                <div className="card-hover h-full rounded-3xl border border-navy/10 bg-white p-8">
                  <span className="font-display text-6xl text-navy/10">0{i + 1}</span>
                  <h3 className="mt-2 font-display text-4xl">{m.t}</h3>
                  <p className="mt-3 text-navy/70">{m.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <SectionHead eyebrow="Mission & objectifs" title="Ce que nous" accent="visons." />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {[
            ['Objectifs sportifs', 'Faire progresser chaque joueur à son rythme et l’amener au meilleur de son potentiel.'],
            ['Objectifs pédagogiques', 'Transmettre la discipline, le respect des règles, du coach et des coéquipiers.'],
            ['Développement des talents', 'Repérer, accompagner et suivre les joueurs les plus prometteurs avec un projet individualisé.'],
          ].map(([t, d], i) => (
            <Reveal key={t} delay={i * 0.08}><div className="h-full rounded-3xl bg-gradient-to-br from-royal/10 to-white p-8 ring-1 ring-ink/10"><h3 className="text-2xl font-bold">{t}</h3><p className="mt-3 text-ink/65">{d}</p></div></Reveal>
          ))}
        </div>
      </section>

      <section className="bg-navy py-24 text-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <Reveal><Eyebrow>Encadrement technique</Eyebrow><h2 className="font-display text-5xl sm:text-7xl">Le staff <span className="text-orange">sur le terrain.</span></h2></Reveal>
            <SampleTag>Noms, rôles et diplômes à fournir</SampleTag>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {['coach-1', 'coach-assis-1', 'coach-3', 'coachs', 'briefing', 'coach-2', 'causerie-2', 'coach-petits'].map((id, i) => (
              <Reveal key={id} delay={(i % 4) * 0.06} className={i % 3 === 0 ? 'row-span-2' : ''}>
                <div className="group h-full overflow-hidden rounded-3xl"><img src={photo(id).sm} alt={photo(id).alt} loading="lazy" className="h-full min-h-[200px] w-full object-cover transition duration-700 group-hover:scale-110" /></div>
              </Reveal>
            ))}
          </div>
          <p className="mt-8 text-sm font-bold uppercase tracking-[0.3em] text-white/60">{VALEURS.join(' · ')}</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <Eyebrow>Programme de développement des talents</Eyebrow>
        <div className="grid gap-4 md:grid-cols-4">
          {['Détection', 'Évaluation', 'Plan individuel', 'Suivi & bilan'].map((s, i) => (
            <Reveal key={s} delay={i * 0.08}>
              <div className="relative rounded-3xl border border-ink/10 bg-white p-6">
                <span className="absolute -top-4 left-6 rounded-full bg-orange px-3 py-1 font-display text-lg">Étape {i + 1}</span>
                <p className="mt-4 font-display text-3xl">{s}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-20 grid gap-4 sm:grid-cols-3">
          {VIDEOS.filter(v => ['rassemblement', 'remise-encouragements', 'exercice-plots'].includes(v.id)).map((v, i) => (
            <Reveal key={v.id} delay={i * 0.06}><div className="relative aspect-video overflow-hidden rounded-3xl shadow-lg"><AutoVideo src={v.src} poster={v.poster} rounded={false} /><p className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-navy">{v.title}</p></div></Reveal>
          ))}
        </div>
        <div className="mt-20 flex flex-wrap items-center justify-between gap-4"><SectionHead eyebrow="Témoignages" title="Parents" accent="& joueurs." /><SampleTag /></div>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {TESTIMONIALS.slice(0, 2).map((t, i) => <Reveal key={i}><figure className="rounded-3xl border border-ink/10 p-8"><blockquote className="text-lg text-ink/80">« {t.text} »</blockquote><figcaption className="mt-4 text-sm font-bold text-ink/50">{t.who}</figcaption></figure></Reveal>)}
        </div>
        <div className="mt-16 text-center"><Link to="/inscriptions" className="btn btn-primary">Rejoindre l’académie →</Link></div>
      </section>
    </>
  )
}
