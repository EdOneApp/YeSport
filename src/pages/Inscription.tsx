import { AnimatePresence, motion } from 'framer-motion'
import { useMemo, useState, type FormEvent, type ReactNode } from 'react'
import { useSearchParams } from 'react-router-dom'
import { OfferCard, PageHero } from '../components/ui'
import { PROGRAMMES } from '../data/programmes'
import { SITE, fcfa, waLink } from '../lib/config'
import { photo } from '../data/media'

type Dossier = { ref: string; date: string; player: string; programme: string }
const KEY = 'yesport-dossiers'
const loadDossiers = (): Dossier[] => { try { return JSON.parse(localStorage.getItem(KEY) || '[]') } catch { return [] } }

function ageFrom(d: string) {
  if (!d) return null
  const b = new Date(d), n = new Date()
  let a = n.getFullYear() - b.getFullYear()
  if (n.getMonth() < b.getMonth() || (n.getMonth() === b.getMonth() && n.getDate() < b.getDate())) a--
  return a
}
function programmeFor(age: number | null) {
  if (age === null) return null
  if (age <= 7) return PROGRAMMES[0]
  if (age <= 11) return PROGRAMMES[1]
  if (age <= 15) return PROGRAMMES[2]
  return PROGRAMMES[3]
}

const F = ({ id, label, children }: { id: string; label: string; children: ReactNode }) => <div><label className="lbl" htmlFor={id}>{label}</label>{children}</div>

export default function Inscription() {
  const [params] = useSearchParams()
  const [step, setStep] = useState(0)
  const [done, setDone] = useState<Dossier | null>(null)
  const [dossiers, setDossiers] = useState<Dossier[]>(loadDossiers)
  const [d, setD] = useState({
    first: '', last: '', birth: '', gender: '', city: '', school: '', position: '', foot: '', club: '', years: '', health: '',
    gFirst: '', gLast: '', relation: 'Mère', phone: '', phone2: '', email: '',
    programme: params.get('programme') || '', how: '', consent: false, photo: false,
  })
  const [files, setFiles] = useState<string[]>([])
  const age = ageFrom(d.birth)
  const suggested = programmeFor(age)
  const prog = PROGRAMMES.find(p => p.slug === d.programme) || suggested
  const up = (k: keyof typeof d) => (e: { target: { value: string } }) => setD({ ...d, [k]: e.target.value })
  const steps = ['Le joueur', 'Parent / tuteur', 'Parcours', 'Programme & envoi']

  const canNext = useMemo(() => [
    d.first && d.last && d.birth && d.city,
    d.gFirst && d.gLast && d.phone,
    true,
    d.consent,
  ][step], [d, step])

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (step < 3) { if (canNext) setStep(step + 1); return }
    if (!d.consent) return
    const ref = 'INS-' + new Date().getFullYear() + '-' + Math.random().toString(36).slice(2, 7).toUpperCase()
    const text = [
      `Bonjour YESPORT, voici une demande d’inscription à l’académie. Dossier ${ref}`, '',
      `JOUEUR : ${d.first} ${d.last}`, `Né(e) le : ${d.birth}${age !== null ? ` (${age} ans)` : ''}`, d.gender && `Sexe : ${d.gender}`, `Ville / commune : ${d.city}`,
      d.school && `Établissement scolaire : ${d.school}`, '',
      `PROGRAMME : ${prog ? `${prog.name} (${prog.ages})` : 'À définir'}`, '',
      `PARENT / TUTEUR : ${d.gFirst} ${d.gLast} (${d.relation})`, `Téléphone : ${d.phone}`, d.phone2 && `Autre téléphone : ${d.phone2}`, d.email && `E-mail : ${d.email}`, '',
      `EXPÉRIENCE : ${d.club || 'Aucun club'}${d.years ? `, ${d.years}` : ''}`, d.position && `Poste : ${d.position}`, d.foot && `Pied fort : ${d.foot}`,
      d.health && `Infos santé utiles : ${d.health}`, d.how && `A connu YESPORT par : ${d.how}`, '',
      files.length ? `Documents prêts (envoyés à la suite) : ${files.join(', ')}` : 'Documents : à fournir',
      `Autorisation photo / vidéo : ${d.photo ? 'oui' : 'non'}`,
      `Offre Noël : inscription ${fcfa(SITE.offer.registration)}, puis ${fcfa(SITE.offer.monthly)} par mois.`,
    ].filter((x): x is string => typeof x === 'string').join('\n').replace(/\n{3,}/g, '\n\n')
    const dossier = { ref, date: new Date().toLocaleDateString('fr-FR'), player: `${d.first} ${d.last}`, programme: prog?.name || '—' }
    const all = [dossier, ...dossiers]
    try { localStorage.setItem(KEY, JSON.stringify(all)) } catch { /* ignore */ }
    setDossiers(all); setDone(dossier)
    window.open(waLink(text), '_blank', 'noopener')
  }

  return (
    <>
      <PageHero eyebrow="Inscriptions à l’académie" image={photo('entrainement-blanc-2').src} title="Rejoins" accent="la famille." intro="Remplis le dossier en quatre étapes. Il est envoyé à YESPORT sur WhatsApp, qui te recontacte pour confirmer l’inscription et le premier entraînement." />
      <section className="mx-auto grid max-w-7xl gap-10 px-5 pb-28 sm:px-8 lg:grid-cols-[1.4fr_0.9fr]">
        <div className="rounded-[2rem] border border-ink/10 bg-white p-6 sm:p-10">
          {done ? (
            <div className="py-10 text-center">
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-orange text-4xl">✓</div>
              <h2 className="mt-6 font-display text-5xl">Dossier prêt</h2>
              <p className="mt-3 text-ink/70">Référence <strong className="text-ink">{done.ref}</strong>. WhatsApp s’est ouvert avec ton dossier : appuie sur Envoyer, puis joins les documents demandés dans la même conversation.</p>
              <p className="mt-2 text-sm text-ink/50">WhatsApp ne s’est pas ouvert ? Appelle le {SITE.phones[0].label} ou le {SITE.phones[1].label}.</p>
              <button className="btn btn-ghost mt-8" onClick={() => { setDone(null); setStep(0) }}>Inscrire un autre enfant</button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate={false}>
              <ol className="mb-10 grid grid-cols-4 gap-2">
                {steps.map((s, i) => (
                  <li key={s}>
                    <div className={`h-1.5 rounded-full transition ${i <= step ? 'bg-orange' : 'bg-ink/10'}`} />
                    <p className={`mt-2 hidden text-xs font-semibold sm:block ${i === step ? 'text-ink' : 'text-ink/40'}`}>{i + 1}. {s}</p>
                  </li>
                ))}
              </ol>
              <AnimatePresence mode="wait">
                <motion.div key={step} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.35 }} className="grid gap-5 sm:grid-cols-2">
                  {step === 0 && <>
                    <F id="first" label="Prénom du joueur *"><input id="first" required className="field" value={d.first} onChange={up('first')} /></F>
                    <F id="last" label="Nom du joueur *"><input id="last" required className="field" value={d.last} onChange={up('last')} /></F>
                    <F id="birth" label="Date de naissance *"><input id="birth" type="date" required className="field" value={d.birth} onChange={up('birth')} /></F>
                    <F id="gender" label="Sexe"><select id="gender" className="field" value={d.gender} onChange={up('gender')}><option value="">—</option><option>Garçon</option><option>Fille</option></select></F>
                    <F id="city" label="Ville / commune *"><input id="city" required className="field" placeholder="Ex. Cocody, Yopougon, Bouaké…" value={d.city} onChange={up('city')} /></F>
                    <F id="school" label="Établissement scolaire"><input id="school" className="field" value={d.school} onChange={up('school')} /></F>
                    {suggested && <p className="rounded-2xl bg-orange/15 p-4 text-sm sm:col-span-2">{age} ans : catégorie conseillée <strong>{suggested.name} ({suggested.ages})</strong>.</p>}
                  </>}
                  {step === 1 && <>
                    <F id="gf" label="Prénom du parent / tuteur *"><input id="gf" required className="field" value={d.gFirst} onChange={up('gFirst')} /></F>
                    <F id="gl" label="Nom du parent / tuteur *"><input id="gl" required className="field" value={d.gLast} onChange={up('gLast')} /></F>
                    <F id="rel" label="Lien avec le joueur"><select id="rel" className="field" value={d.relation} onChange={up('relation')}><option>Mère</option><option>Père</option><option>Tuteur / tutrice</option><option>Autre</option></select></F>
                    <F id="ph" label="Téléphone (WhatsApp) *"><input id="ph" type="tel" required className="field" placeholder="07 00 00 00 00" value={d.phone} onChange={up('phone')} /></F>
                    <F id="ph2" label="Autre téléphone"><input id="ph2" type="tel" className="field" value={d.phone2} onChange={up('phone2')} /></F>
                    <F id="em" label="E-mail"><input id="em" type="email" className="field" value={d.email} onChange={up('email')} /></F>
                  </>}
                  {step === 2 && <>
                    <F id="club" label="Club ou académie précédente"><input id="club" className="field" placeholder="Aucun si débutant" value={d.club} onChange={up('club')} /></F>
                    <F id="years" label="Années de pratique"><input id="years" className="field" placeholder="Ex. 2 ans" value={d.years} onChange={up('years')} /></F>
                    <F id="pos" label="Poste préféré"><select id="pos" className="field" value={d.position} onChange={up('position')}><option value="">—</option><option>Gardien</option><option>Défenseur</option><option>Milieu</option><option>Attaquant</option><option>Je ne sais pas encore</option></select></F>
                    <F id="foot" label="Pied fort"><select id="foot" className="field" value={d.foot} onChange={up('foot')}><option value="">—</option><option>Droit</option><option>Gauche</option><option>Les deux</option></select></F>
                    <div className="sm:col-span-2"><F id="health" label="Informations de santé utiles à l’encadrement (facultatif)"><textarea id="health" rows={3} className="field" placeholder="Allergie, asthme… (partagé uniquement avec YESPORT)" value={d.health} onChange={up('health')} /></F></div>
                    <div className="sm:col-span-2">
                      <p className="lbl">Documents</p>
                      <label className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-ink/25 p-6 text-center text-sm text-ink/60 hover:border-orange">
                        <input type="file" multiple accept="image/*,.pdf" className="sr-only" onChange={e => setFiles(Array.from(e.target.files || []).map(f => f.name))} />
                        <span className="text-2xl">⇪</span>
                        Extrait de naissance, photo d’identité, certificat médical
                        <span className="text-xs text-ink/40">Les fichiers restent sur ton appareil : tu les joins ensuite dans la conversation WhatsApp.</span>
                      </label>
                      {files.length > 0 && <ul className="mt-3 space-y-1 text-sm text-ink/70">{files.map(f => <li key={f}>📎 {f}</li>)}</ul>}
                    </div>
                  </>}
                  {step === 3 && <>
                    <div className="sm:col-span-2"><F id="prog" label="Programme"><select id="prog" className="field" value={d.programme || suggested?.slug || ''} onChange={up('programme')}>
                      <option value="">À définir avec l’encadrement</option>{PROGRAMMES.map(p => <option key={p.slug} value={p.slug}>{p.name} · {p.ages}</option>)}
                    </select></F></div>
                    <div className="sm:col-span-2"><F id="how" label="Comment as-tu connu YESPORT ?"><select id="how" className="field" value={d.how} onChange={up('how')}><option value="">—</option><option>Facebook</option><option>Instagram</option><option>YouTube</option><option>Bouche-à-oreille</option><option>Affiche</option><option>Autre</option></select></F></div>
                    <div className="space-y-3 rounded-2xl bg-ink/5 p-5 text-sm sm:col-span-2">
                      <p className="font-bold">Récapitulatif</p>
                      <p>{d.first} {d.last}{age !== null && `, ${age} ans`} · {prog ? `${prog.name} (${prog.ages})` : 'Programme à définir'}</p>
                      <p>Parent : {d.gFirst} {d.gLast} · {d.phone}</p>
                      <p className="text-[#9a6b00]">Offre Noël : {fcfa(SITE.offer.registration)} d’inscription, puis {fcfa(SITE.offer.monthly)} par mois.</p>
                    </div>
                    <label className="flex gap-3 text-sm sm:col-span-2"><input type="checkbox" checked={d.consent} onChange={e => setD({ ...d, consent: e.target.checked })} className="mt-0.5 h-4 w-4 shrink-0 accent-[#f26a1b]" required />Je suis le parent ou le tuteur légal de l’enfant et j’accepte que ces informations soient transmises à YESPORT pour traiter l’inscription. *</label>
                    <label className="flex gap-3 text-sm sm:col-span-2"><input type="checkbox" checked={d.photo} onChange={e => setD({ ...d, photo: e.target.checked })} className="mt-0.5 h-4 w-4 shrink-0 accent-[#f26a1b]" />J’autorise YESPORT à publier des photos ou vidéos de l’enfant (facultatif).</label>
                  </>}
                </motion.div>
              </AnimatePresence>
              <div className="mt-10 flex items-center justify-between gap-3">
                <button type="button" onClick={() => setStep(s => Math.max(0, s - 1))} className={`btn btn-ghost ${step === 0 ? 'invisible' : ''}`}>← Retour</button>
                <button type="submit" disabled={!canNext} className="btn btn-primary disabled:opacity-40">{step < 3 ? 'Continuer →' : 'Envoyer sur WhatsApp'}</button>
              </div>
            </form>
          )}
        </div>
        <aside className="space-y-6">
          <OfferCard compact />
          <div className="rounded-[2rem] border border-ink/10 p-6">
            <p className="font-display text-3xl">Suivi de dossier</p>
            {dossiers.length === 0 ? <p className="mt-3 text-sm text-ink/60">Tes dossiers envoyés depuis cet appareil apparaîtront ici.</p> : (
              <ul className="mt-4 space-y-3">{dossiers.map(x => (
                <li key={x.ref} className="rounded-2xl bg-ink/5 p-4 text-sm">
                  <div className="flex justify-between"><strong>{x.ref}</strong><span className="text-ink/50">{x.date}</span></div>
                  <p className="mt-1 text-ink/70">{x.player} · {x.programme}</p>
                  <p className="mt-2 inline-flex rounded-full bg-gold/15 px-3 py-1 text-xs font-bold text-[#9a6b00]">Envoyé · en attente de confirmation YESPORT</p>
                </li>
              ))}</ul>
            )}
            <p className="mt-4 text-xs text-ink/40">Le suivi en temps réel (statut mis à jour par l’académie) arrive avec l’espace membre, en phase 2.</p>
          </div>
        </aside>
      </section>
    </>
  )
}
