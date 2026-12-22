import { useState, type FormEvent } from 'react'
import { Mark } from '../components/Logo'
import { PageHero, Reveal, SampleTag, SectionHead } from '../components/ui'
import { waLink } from '../lib/config'
import { photo } from '../data/media'

export default function Partenaires() {
  const [f, setF] = useState({ org: '', name: '', phone: '', type: 'Sponsoring', msg: '' })
  const send = (e: FormEvent) => {
    e.preventDefault()
    window.open(waLink(`Bonjour YESPORT, proposition de partenariat.\nStructure : ${f.org}\nContact : ${f.name} (${f.phone})\nType : ${f.type}\n${f.msg}`), '_blank', 'noopener')
  }
  return (
    <>
      <PageHero eyebrow="Partenaires & collaborations" image={photo('coachs').src} title="Grandir" accent="ensemble." intro="Entreprises, collectivités, clubs et équipementiers : associez votre image à la formation des jeunes talents ivoiriens." />
      <section className="mx-auto max-w-7xl px-5 pb-24 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4"><SectionHead eyebrow="Partenaires officiels" title="Ils nous" accent="soutiennent." /><SampleTag>Logos à fournir, partenariats vérifiés uniquement</SampleTag></div>
        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <Reveal key={i} delay={i * 0.04}>
              <div className="group flex aspect-[3/2] flex-col items-center justify-center gap-2 rounded-3xl border border-dashed border-ink/15 bg-white transition hover:border-orange">
                <Mark className="h-10 w-10 opacity-20 grayscale transition group-hover:opacity-60 group-hover:grayscale-0" />
                <span className="text-xs font-semibold uppercase tracking-widest text-ink/40">Logo partenaire</span>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-6 max-w-3xl text-sm text-ink/50">Seuls les partenaires ayant signé un accord avec YESPORT figureront ici. Aucune affiliation avec la FIFA, une fédération ou un club professionnel n’est revendiquée.</p>
      </section>
      <section className="bg-mist py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-2">
          <div>
            <SectionHead eyebrow="Devenir partenaire" title="Pourquoi" accent="YESPORT ?" />
            <ul className="mt-8 space-y-4">
              {['Visibilité auprès des familles et des passionnés de football', 'Présence sur les maillots, le site et les réseaux (sur accord)', 'Soutien concret à la formation de la jeunesse', 'Événements, tournois et opérations communes'].map(x => <li key={x} className="flex gap-3 text-lg text-ink/80"><span className="text-orange">▸</span>{x}</li>)}
            </ul>
          </div>
          <form onSubmit={send} className="grid gap-4 rounded-[2rem] border border-ink/10 bg-white/60 p-6 sm:p-8">
            <div><label className="lbl" htmlFor="p-org">Structure *</label><input id="p-org" required className="field" value={f.org} onChange={e => setF({ ...f, org: e.target.value })} /></div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div><label className="lbl" htmlFor="p-name">Votre nom *</label><input id="p-name" required className="field" value={f.name} onChange={e => setF({ ...f, name: e.target.value })} /></div>
              <div><label className="lbl" htmlFor="p-ph">Téléphone *</label><input id="p-ph" type="tel" required className="field" value={f.phone} onChange={e => setF({ ...f, phone: e.target.value })} /></div>
            </div>
            <div><label className="lbl" htmlFor="p-type">Type de partenariat</label><select id="p-type" className="field" value={f.type} onChange={e => setF({ ...f, type: e.target.value })}><option>Sponsoring</option><option>Équipementier</option><option>Collaboration sportive</option><option>Média</option><option>Autre</option></select></div>
            <div><label className="lbl" htmlFor="p-msg">Message</label><textarea id="p-msg" rows={4} className="field" value={f.msg} onChange={e => setF({ ...f, msg: e.target.value })} /></div>
            <button className="btn btn-primary justify-center">Envoyer sur WhatsApp</button>
          </form>
        </div>
      </section>
    </>
  )
}
