import { useState } from 'react'
import { Mark } from '../components/Logo'
import { Eyebrow, PageHero, Reveal, SampleTag, SectionHead } from '../components/ui'
import { TALENTS } from '../data/content'
import { TALENTS_COMMUNE } from '../data/events'
import { POSTERS, photo } from '../data/media'
import { waLink } from '../lib/config'

export default function Talents() {
  const cats = ['Toutes', ...Array.from(new Set(TALENTS.map(t => t.cat)))]
  const [cat, setCat] = useState('Toutes')
  const list = TALENTS.filter(t => cat === 'Toutes' || t.cat === cat)
  return (
    <>
      <PageHero eyebrow="Nos joueurs" title="Les talents" accent="de demain." image={photo('equipe-coach').src} intro="Le programme Talents de ma commune, et bientôt les profils des joueurs de l’académie.">
        <div className="mt-6 max-w-2xl rounded-2xl border border-gold/30 bg-gold/10 p-5 text-sm text-ink/80">
          <p className="font-bold text-[#9a6b00]">Protection des mineurs</p>
          <p className="mt-1">Les profils ci-dessous sont fictifs. Un profil réel n’est publié qu’avec l’accord écrit d’un parent ou tuteur, sans données sensibles (adresse, école, coordonnées). Prévoir l’ajout et la validation dans l’espace d’administration (phase 2).</p>
        </div>
      </PageHero>
      <section id="commune" className="scroll-mt-24 bg-navy py-24 text-white">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <Reveal>
              <Eyebrow>{TALENTS_COMMUNE.sub}</Eyebrow>
              <h2 className="font-display text-5xl sm:text-7xl">Talents <span className="text-orange">de ma commune.</span></h2>
              <p className="mt-5 text-lg text-white/75">{TALENTS_COMMUNE.resume} Au-delà du football, c’est un investissement dans le capital humain local.</p>
            </Reveal>
            <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
              {TALENTS_COMMUNE.chiffres.map(c => <Reveal key={c.l}><div className="h-full rounded-3xl bg-white/5 p-5 ring-1 ring-white/10"><p className="font-display text-5xl text-orange">{c.v}</p><p className="font-bold uppercase">{c.l}</p><p className="mt-1 text-xs text-white/60">{c.d}</p></div></Reveal>)}
            </div>
            <div className="mt-10 grid gap-3 sm:grid-cols-2">
              {TALENTS_COMMUNE.objectifs.map((o, i) => <Reveal key={o.t} delay={i * 0.04}><div className="flex gap-4 rounded-2xl border border-white/10 p-4"><span className="font-display text-3xl text-orange">{String(i + 1).padStart(2, '0')}</span><div><p className="font-bold">{o.t}</p><p className="text-sm text-white/65">{o.d}</p></div></div></Reveal>)}
            </div>
            <Reveal><p className="mt-10 font-display text-3xl italic">« {TALENTS_COMMUNE.slogan} »</p></Reveal>
            <Reveal className="mt-8"><a href={waLink('Bonjour YESPORT, notre collectivité souhaite des informations sur le programme Talents de ma commune.')} target="_blank" rel="noopener noreferrer" className="btn btn-primary">Collectivités : nous écrire →</a></Reveal>
          </div>
          <div className="space-y-6">
            {[POSTERS.talents, POSTERS.talentsResume].map((p, i) => (
              <Reveal key={p.id} delay={i * 0.1}><a href={p.src} target="_blank" rel="noopener noreferrer" className="block overflow-hidden rounded-3xl shadow-2xl transition hover:scale-[1.02]"><img src={p.sm} alt={`Affiche : ${p.title}`} loading="lazy" className="w-full" /></a></Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <SectionHead eyebrow="Profils joueurs" title="Bientôt," accent="nos talents." intro="Les profils des joueurs seront publiés avec l’accord écrit des parents." />
        <div className="mt-10" />
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {cats.map(c => <button key={c} onClick={() => setCat(c)} className={`rounded-full px-4 py-2 text-sm font-semibold transition ${cat === c ? 'bg-orange' : 'border border-ink/20 hover:border-ink/50'}`}>{c}</button>)}
          </div>
          <SampleTag>Profils fictifs</SampleTag>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((t, i) => (
            <Reveal key={t.id} delay={i * 0.05}>
              <article className="group relative overflow-hidden rounded-[2rem] border border-ink/10 bg-gradient-to-b from-royal/15 to-white p-6 [perspective:900px]">
                <div className="relative aspect-[3/4] overflow-hidden rounded-3xl bg-mist transition duration-700 group-hover:[transform:rotateY(-8deg)_rotateX(4deg)]">
                  <div className="pitch-lines absolute inset-0 opacity-60" />
                  <span className="absolute right-4 top-2 font-display text-[9rem] leading-none text-ink/10">{t.num}</span>
                  <svg viewBox="0 0 100 130" className="absolute inset-x-0 bottom-0 mx-auto h-[85%] text-ink/15" fill="currentColor"><circle cx="50" cy="28" r="16" /><path d="M18 130c0-30 12-58 32-58s32 28 32 58z" /></svg>
                  <Mark className="absolute bottom-4 left-4 h-10 w-10" />
                  <span className="absolute bottom-5 right-5 text-xs font-semibold uppercase tracking-widest text-ink/50">Photo avec accord parental</span>
                </div>
                <div className="mt-5 flex items-end justify-between">
                  <div><p className="text-xs font-bold uppercase tracking-widest text-orange">{t.pos} · {t.cat}</p><h3 className="mt-1 font-display text-3xl">Joueur {t.initials}</h3></div>
                  <span className="font-display text-5xl text-orange">#{t.num}</span>
                </div>
                <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                  {Object.entries(t.stats).map(([k, v]) => <div key={k} className="rounded-xl bg-ink/5 py-2"><p className="font-display text-2xl">{v}</p><p className="text-[0.65rem] uppercase tracking-widest text-ink/50">{k}</p></div>)}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  )
}
