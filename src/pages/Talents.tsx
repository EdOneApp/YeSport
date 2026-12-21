import { useState } from 'react'
import { Mark } from '../components/Logo'
import { PageHero, Reveal, SampleTag } from '../components/ui'
import { TALENTS } from '../data/content'

export default function Talents() {
  const cats = ['Toutes', ...Array.from(new Set(TALENTS.map(t => t.cat)))]
  const [cat, setCat] = useState('Toutes')
  const list = TALENTS.filter(t => cat === 'Toutes' || t.cat === cat)
  return (
    <>
      <PageHero eyebrow="Nos joueurs" title="Les talents" accent="de demain." intro="Cette page mettra en valeur les joueurs de l’académie : poste, catégorie, parcours, statistiques et distinctions.">
        <div className="mt-6 max-w-2xl rounded-2xl border border-gold/30 bg-gold/10 p-5 text-sm text-white/80">
          <p className="font-bold text-gold">Protection des mineurs</p>
          <p className="mt-1">Les profils ci-dessous sont fictifs. Un profil réel n’est publié qu’avec l’accord écrit d’un parent ou tuteur, sans données sensibles (adresse, école, coordonnées). Prévoir l’ajout et la validation dans l’espace d’administration (phase 2).</p>
        </div>
      </PageHero>
      <section className="mx-auto max-w-7xl px-5 pb-28 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {cats.map(c => <button key={c} onClick={() => setCat(c)} className={`rounded-full px-4 py-2 text-sm font-semibold transition ${cat === c ? 'bg-orange' : 'border border-white/20 hover:border-white/50'}`}>{c}</button>)}
          </div>
          <SampleTag>Profils fictifs</SampleTag>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((t, i) => (
            <Reveal key={t.id} delay={i * 0.05}>
              <article className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-b from-royal/50 to-night p-6 [perspective:900px]">
                <div className="relative aspect-[3/4] overflow-hidden rounded-3xl bg-night transition duration-700 group-hover:[transform:rotateY(-8deg)_rotateX(4deg)]">
                  <div className="pitch-lines absolute inset-0 opacity-60" />
                  <span className="absolute right-4 top-2 font-display text-[9rem] leading-none text-white/10">{t.num}</span>
                  <svg viewBox="0 0 100 130" className="absolute inset-x-0 bottom-0 mx-auto h-[85%] text-white/15" fill="currentColor"><circle cx="50" cy="28" r="16" /><path d="M18 130c0-30 12-58 32-58s32 28 32 58z" /></svg>
                  <Mark className="absolute bottom-4 left-4 h-10 w-10" />
                  <span className="absolute bottom-5 right-5 text-xs font-semibold uppercase tracking-widest text-white/50">Photo avec accord parental</span>
                </div>
                <div className="mt-5 flex items-end justify-between">
                  <div><p className="text-xs font-bold uppercase tracking-widest text-orange">{t.pos} · {t.cat}</p><h3 className="mt-1 font-display text-3xl">Joueur {t.initials}</h3></div>
                  <span className="font-display text-5xl text-orange">#{t.num}</span>
                </div>
                <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                  {Object.entries(t.stats).map(([k, v]) => <div key={k} className="rounded-xl bg-white/5 py-2"><p className="font-display text-2xl">{v}</p><p className="text-[0.65rem] uppercase tracking-widest text-white/50">{k}</p></div>)}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  )
}
