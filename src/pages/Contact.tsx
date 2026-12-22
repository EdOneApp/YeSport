import { useState, type FormEvent } from 'react'
import { PageHero, Reveal } from '../components/ui'
import { SITE, waLink } from '../lib/config'
import { photo } from '../data/media'

export default function Contact() {
  const [f, setF] = useState({ name: '', phone: '', subject: 'Inscription à l’académie', msg: '' })
  const send = (e: FormEvent) => {
    e.preventDefault()
    window.open(waLink(`Bonjour YESPORT,\nObjet : ${f.subject}\n${f.msg}\n\n${f.name} · ${f.phone}`), '_blank', 'noopener')
  }
  return (
    <>
      <PageHero eyebrow="Contact" image={photo('coach-assis-2').src} title="Parlons" accent="football." intro="Une question sur les inscriptions, la boutique ou un partenariat ? Écris-nous ou appelle-nous." />
      <section className="mx-auto grid max-w-7xl gap-8 px-5 pb-24 sm:px-8 lg:grid-cols-[1fr_1.2fr]">
        <div className="space-y-4">
          <Reveal><div className="rounded-[2rem] border border-ink/10 p-8">
            <p className="lbl">Téléphones</p>
            {SITE.phones.map(p => <a key={p.tel} href={`tel:${p.tel}`} className="block font-display text-4xl transition hover:text-orange">{p.label}</a>)}
            <a href={waLink('Bonjour YESPORT, je souhaite des informations.')} target="_blank" rel="noopener noreferrer" className="btn mt-6 bg-[#25D366] text-ink hover:brightness-110">Écrire sur WhatsApp</a>
          </div></Reveal>
          <Reveal delay={0.05}><div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-[2rem] border border-ink/10 p-6"><p className="lbl">Localisation</p><p className="text-lg">{SITE.location}</p><p className="mt-1 text-xs text-ink/45">Adresse exacte à fournir par le client.</p></div>
            <div className="rounded-[2rem] border border-ink/10 p-6"><p className="lbl">E-mail</p><p className="text-lg">{SITE.email || 'À fournir'}</p></div>
          </div></Reveal>
          <Reveal delay={0.1}><div className="rounded-[2rem] border border-ink/10 p-6">
            <p className="lbl">Horaires d’ouverture</p>
            {SITE.hours.map(h => <div key={h.d} className="flex justify-between border-b border-ink/5 py-2 text-sm"><span>{h.d}</span><span className="text-ink/60">{h.h}</span></div>)}
          </div></Reveal>
          <Reveal delay={0.15}><div className="flex flex-wrap gap-3">{SITE.socials.map(s => <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer" className="btn btn-ghost !py-2.5">{s.name} · {s.handle}</a>)}</div></Reveal>
        </div>
        <div className="space-y-6">
          <Reveal><form onSubmit={send} className="grid gap-4 rounded-[2rem] border border-ink/10 bg-white p-6 sm:p-8">
            <p className="font-display text-4xl">Envoyer un message</p>
            <div className="grid gap-4 sm:grid-cols-2">
              <div><label className="lbl" htmlFor="c-n">Nom *</label><input id="c-n" required className="field" value={f.name} onChange={e => setF({ ...f, name: e.target.value })} /></div>
              <div><label className="lbl" htmlFor="c-p">Téléphone *</label><input id="c-p" type="tel" required className="field" value={f.phone} onChange={e => setF({ ...f, phone: e.target.value })} /></div>
            </div>
            <div><label className="lbl" htmlFor="c-s">Objet</label><select id="c-s" className="field" value={f.subject} onChange={e => setF({ ...f, subject: e.target.value })}><option>Inscription à l’académie</option><option>Boutique / commande</option><option>Partenariat</option><option>Autre</option></select></div>
            <div><label className="lbl" htmlFor="c-m">Message *</label><textarea id="c-m" required rows={5} className="field" value={f.msg} onChange={e => setF({ ...f, msg: e.target.value })} /></div>
            <button className="btn btn-primary justify-center">Envoyer sur WhatsApp</button>
          </form></Reveal>
          <Reveal delay={0.08}>
            <div className="overflow-hidden rounded-[2rem] border border-ink/10">
              <iframe title="Carte d’Abidjan" className="h-80 w-full grayscale-[60%] invert-[90%] hue-rotate-180" loading="lazy"
                src="https://www.openstreetmap.org/export/embed.html?bbox=-4.12%2C5.25%2C-3.88%2C5.42&layer=mapnik" />
            </div>
            <p className="mt-2 text-xs text-ink/45">Carte centrée sur Abidjan. Le point exact de l’académie sera ajouté avec l’adresse.</p>
          </Reveal>
        </div>
      </section>
    </>
  )
}
