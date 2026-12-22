import { useState } from 'react'
import { Link } from 'react-router-dom'
import { OfferCard, PageHero, Reveal } from '../components/ui'
import { m, photo } from '../data/media'
import { NEWS } from '../data/content'
import { SITE } from '../lib/config'

export default function Actualites() {
  const cats = ['Tout', ...Array.from(new Set(NEWS.map(n => n.cat)))]
  const [cat, setCat] = useState('Tout')
  const [first, ...rest] = NEWS.filter(n => cat === 'Tout' || n.cat === cat)
  return (
    <>
      <PageHero eyebrow="Actualités & événements" title="Le média" accent="YESPORT." image={photo('equipe-coach').src} intro="Stage en Belgique, programme annuel, Talents de ma commune, offre de Noël : toute la vie de l’académie." />
      <section className="mx-auto max-w-7xl px-5 pb-24 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">{cats.map(c => <button key={c} onClick={() => setCat(c)} className={`rounded-full px-4 py-2 text-sm font-semibold transition ${cat === c ? 'bg-orange' : 'border border-ink/20 hover:border-ink/50'}`}>{c}</button>)}</div>
        </div>
        {first && (
          <Reveal>
            <article className="mt-10 grid overflow-hidden rounded-[2rem] border border-ink/10 bg-white shadow-xl lg:grid-cols-2">
              <div className="flex items-center justify-center bg-mist p-6">{first.poster && <img src={m(`affiches/${first.poster}.jpg`)} alt={first.title} className="max-h-[640px] rounded-2xl shadow-2xl" />}</div>
              <div className="p-8 sm:p-12">
                <p className="text-xs font-bold uppercase tracking-widest text-orange">{first.cat} · {first.date}</p>
                <h2 className="mt-4 font-display text-5xl">{first.title}</h2>
                <p className="mt-4 text-ink/70">{first.excerpt}</p>
                {first.link ? <Link to={first.link} className="btn btn-primary mt-8">En savoir plus →</Link> : null}
              </div>
            </article>
          </Reveal>
        )}
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((n, i) => (
            <Reveal key={n.id} delay={i * 0.05}>
              <Link to={n.link || '/actualites'} className="card-hover group block h-full overflow-hidden rounded-3xl border border-ink/10 bg-white">
                <div className="aspect-[4/5] overflow-hidden bg-mist">{n.poster && <img src={m(`affiches/${n.poster}-sm.jpg`)} alt="" loading="lazy" className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-105" />}</div>
                <div className="p-6"><p className="text-xs font-bold uppercase tracking-widest text-orange">{n.cat} · {n.date}</p><h3 className="mt-3 text-xl font-bold">{n.title}</h3><p className="mt-2 text-sm text-ink/60">{n.excerpt}</p></div>
              </Link>
            </Reveal>
          ))}
        </div>
        <div className="mt-16 rounded-3xl border border-ink/10 p-8 text-center">
          <p className="text-ink/70">Suivez toute l’actualité sur nos réseaux : <strong>{SITE.socials[0].handle}</strong></p>
          <div className="mt-4 flex flex-wrap justify-center gap-3">{SITE.socials.map(s => <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer" className="btn btn-ghost !py-2.5">{s.name}</a>)}</div>
        </div>
      </section>
      <section className="mx-auto max-w-5xl px-5 pb-24 sm:px-8"><OfferCard compact /></section>
    </>
  )
}
