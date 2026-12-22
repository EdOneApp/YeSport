import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState, type FormEvent, type ReactNode } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { PRODUCTS } from '../data/products'
import { SITE, fcfa, waLink } from '../lib/config'
import { ScrollTrigger, getLenis, initSmoothScroll, scrollToTop } from '../lib/motion'
import { cartTotals, orderMessage, shop, useShop } from '../lib/store'
import { Logo } from './Logo'
import { ProductVisual } from './ProductArt'

export const NAV = [
  { to: '/', label: 'Accueil' },
  { to: '/academie', label: 'Académie' },
  { to: '/programmes', label: 'Programmes' },
  { to: '/installations', label: 'Installations' },
  { to: '/talents', label: 'Talents' },
  { to: '/galerie', label: 'Galerie' },
  { to: '/actualites', label: 'Actualités' },
  { to: '/boutique', label: 'Boutique' },
  { to: '/partenaires', label: 'Partenaires' },
  { to: '/contact', label: 'Contact' },
]

function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { cart } = useShop()
  const loc = useLocation()
  const count = cart.reduce((s, l) => s + l.qty, 0)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40)
    on(); window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  useEffect(() => setOpen(false), [loc.pathname])
  useEffect(() => { const l = getLenis(); if (open) l?.stop(); else l?.start() }, [open])
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled ? 'py-2' : 'py-4'}`}>
      <div className={`mx-auto flex max-w-7xl items-center justify-between gap-4 rounded-full px-4 py-2 transition-all duration-500 sm:px-6 ${scrolled ? 'glass mx-3 shadow-2xl sm:mx-auto' : ''}`}>
        <Link to="/" aria-label="YESPORT Academy, accueil"><Logo compact={scrolled} /></Link>
        <nav className="hidden items-center gap-1 xl:flex" aria-label="Navigation principale">
          {NAV.slice(1).map(n => (
            <NavLink key={n.to} to={n.to} className={({ isActive }) => `rounded-full px-2.5 py-2 text-[0.84rem] font-semibold transition ${isActive ? 'bg-ink/10 text-ink' : 'text-ink/70 hover:text-ink'}`}>{n.label}</NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <button onClick={() => shop.open(true)} className="relative flex h-11 w-11 items-center justify-center rounded-full border border-ink/15 transition hover:bg-ink/10" aria-label={`Panier (${count} article${count > 1 ? 's' : ''})`}>
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M6 7h12l-1 13H7L6 7z" /><path d="M9 7a3 3 0 016 0" /></svg>
            {count > 0 && <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-orange px-1 text-[0.65rem] font-bold">{count}</span>}
          </button>
          <Link to="/inscriptions" className="btn btn-primary hidden !py-2.5 sm:inline-flex">S’inscrire</Link>
          <button onClick={() => setOpen(o => !o)} className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/15 xl:hidden" aria-label="Menu" aria-expanded={open}>
            <span className="relative block h-3 w-5">
              <span className={`absolute left-0 h-0.5 w-5 bg-ink transition ${open ? 'top-1.5 rotate-45' : 'top-0'}`} />
              <span className={`absolute left-0 h-0.5 w-5 bg-ink transition ${open ? 'top-1.5 -rotate-45' : 'top-3'}`} />
            </span>
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ clipPath: 'circle(0% at 95% 4%)' }} animate={{ clipPath: 'circle(150% at 95% 4%)' }} exit={{ clipPath: 'circle(0% at 95% 4%)' }} transition={{ duration: 0.7, ease: [0.7, 0, 0.2, 1] }}
            className="fixed inset-0 -z-10 flex flex-col justify-between overflow-y-auto bg-white px-6 pb-10 pt-28">
            <nav className="flex flex-col">
              {NAV.map((n, i) => (
                <motion.div key={n.to} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 + i * 0.04 }}>
                  <NavLink to={n.to} className={({ isActive }) => `block border-b border-ink/10 py-3 font-display text-4xl ${isActive ? 'text-orange' : 'text-ink'}`}>{n.label}</NavLink>
                </motion.div>
              ))}
              <NavLink to="/inscriptions" className="mt-6 btn btn-primary justify-center">Inscriptions à l’académie</NavLink>
            </nav>
            <div className="mt-8 text-sm text-ink/60">{SITE.phones.map(p => <a key={p.tel} className="block" href={`tel:${p.tel}`}>{p.label}</a>)}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-navy text-white">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <div className="inline-block rounded-2xl bg-white px-4 py-3"><Logo /></div>
            <p className="mt-5 max-w-sm text-white/65">{SITE.slogan} Académie de football et boutique d’équipements sportifs, à {SITE.location}.</p>
            <div className="mt-6 flex gap-3">
              {SITE.socials.map(s => (
                <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer" className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-xs font-bold transition hover:border-orange hover:bg-orange" aria-label={`${s.name} : ${s.handle}`}>{s.name.slice(0, 2)}</a>
              ))}
            </div>
          </div>
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-orange">Académie</p>
            {NAV.slice(1, 7).map(n => <Link key={n.to} to={n.to} className="block py-1.5 text-white/70 hover:text-white">{n.label}</Link>)}
            <Link to="/inscriptions" className="block py-1.5 text-white/70 hover:text-white">Inscriptions</Link>
          </div>
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-orange">Boutique & infos</p>
            <Link to="/boutique" className="block py-1.5 text-white/70 hover:text-white">Tous les produits</Link>
            <Link to="/boutique?fav=1" className="block py-1.5 text-white/70 hover:text-white">Mes favoris</Link>
            <Link to="/partenaires" className="block py-1.5 text-white/70 hover:text-white">Partenaires</Link>
            <Link to="/contact" className="block py-1.5 text-white/70 hover:text-white">Contact</Link>
          </div>
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-orange">Nous joindre</p>
            {SITE.phones.map(p => <a key={p.tel} href={`tel:${p.tel}`} className="block py-1 font-display text-2xl hover:text-orange">{p.label}</a>)}
            <p className="mt-3 text-white/70">{SITE.location}</p>
            <a href={waLink('Bonjour YESPORT, je souhaite des informations.')} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-5 !py-3">WhatsApp</a>
          </div>
        </div>
      </div>
      <div className="pointer-events-none select-none px-4 text-center font-display text-[22vw] leading-[0.75] text-white/[0.04]">YESPORT</div>
      <div className="border-t border-white/10 px-5 py-6 text-center text-xs text-white/45 sm:px-8">
        © {new Date().getFullYear()} YESPORT Academy · Tous droits réservés · Les contenus marqués « exemple » sont provisoires.
      </div>
    </footer>
  )
}

function CartDrawer() {
  const { cart, cartOpen } = useShop()
  const [promo, setPromo] = useState('')
  const [step, setStep] = useState<'cart' | 'info'>('cart')
  const [info, setInfo] = useState({ name: '', phone: '', city: '', delivery: 'Livraison à domicile', note: '' })
  const t = cartTotals(cart, promo)
  useEffect(() => { const l = getLenis(); if (cartOpen) l?.stop(); else l?.start() }, [cartOpen])
  useEffect(() => { if (!cartOpen) setStep('cart') }, [cartOpen])
  const submit = (e: FormEvent) => {
    e.preventDefault()
    const { url } = orderMessage(cart, info, t.rate ? promo : undefined)
    window.open(url, '_blank', 'noopener')
  }
  return (
    <AnimatePresence>
      {cartOpen && (
        <motion.div className="fixed inset-0 z-[70]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => shop.open(false)} />
          <motion.aside initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', damping: 30, stiffness: 260 }}
            className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-white shadow-2xl" role="dialog" aria-label="Panier" data-lenis-prevent>
            <div className="flex items-center justify-between border-b border-ink/10 p-5">
              <p className="font-display text-3xl">{step === 'cart' ? 'Mon panier' : 'Ma commande'}</p>
              <button onClick={() => shop.open(false)} className="h-10 w-10 rounded-full border border-ink/15" aria-label="Fermer">✕</button>
            </div>
            {cart.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center text-ink/60">
                <p>Ton panier est vide.</p>
                <Link to="/boutique" onClick={() => shop.open(false)} className="btn btn-primary">Voir la boutique</Link>
              </div>
            ) : step === 'cart' ? (
              <>
                <div className="flex-1 space-y-3 overflow-y-auto p-5">
                  {cart.map((l, i) => {
                    const p = PRODUCTS.find(x => x.id === l.id)!
                    return (
                      <div key={i} className="flex gap-4 rounded-2xl border border-ink/10 bg-ink/5 p-3">
                        <div className="h-20 w-20 shrink-0 rounded-xl bg-gradient-to-br from-royal/15 to-white p-2"><ProductVisual p={p} color={l.color} small className="h-full w-full" /></div>
                        <div className="flex-1">
                          <p className="font-semibold leading-tight">{p.name}</p>
                          <p className="text-xs text-ink/55">{l.size} · {l.color}</p>
                          <div className="mt-2 flex items-center justify-between">
                            <div className="flex items-center rounded-full border border-ink/15">
                              <button className="h-8 w-8" onClick={() => shop.setQty(i, l.qty - 1)} aria-label="Retirer un">−</button>
                              <span className="w-6 text-center text-sm">{l.qty}</span>
                              <button className="h-8 w-8" onClick={() => shop.setQty(i, l.qty + 1)} aria-label="Ajouter un">+</button>
                            </div>
                            <p className="font-bold">{fcfa(p.price * l.qty)}</p>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
                <div className="space-y-3 border-t border-ink/10 p-5">
                  <div className="flex gap-2">
                    <input className="field !py-2.5" placeholder="Code promo" value={promo} onChange={e => setPromo(e.target.value)} aria-label="Code promo" />
                  </div>
                  {promo && !t.rate && <p className="text-xs text-ink/50">Code non reconnu.</p>}
                  <div className="flex justify-between text-ink/70"><span>Sous-total</span><span>{fcfa(t.sub)}</span></div>
                  {t.discount > 0 && <div className="flex justify-between text-[#9a6b00]"><span>Réduction</span><span>−{fcfa(t.discount)}</span></div>}
                  <div className="flex justify-between text-xl font-bold"><span>Total</span><span>{fcfa(t.total)}</span></div>
                  <button className="btn btn-primary w-full justify-center" onClick={() => setStep('info')}>Commander</button>
                  <p className="text-center text-xs text-ink/45">Prix d’exemple. La commande est confirmée avec YESPORT sur WhatsApp, paiement à la livraison ou par Mobile Money.</p>
                </div>
              </>
            ) : (
              <form onSubmit={submit} className="flex flex-1 flex-col gap-4 overflow-y-auto p-5">
                <div><label className="lbl" htmlFor="o-name">Nom complet</label><input id="o-name" required className="field" value={info.name} onChange={e => setInfo({ ...info, name: e.target.value })} /></div>
                <div><label className="lbl" htmlFor="o-phone">Téléphone</label><input id="o-phone" required type="tel" className="field" value={info.phone} onChange={e => setInfo({ ...info, phone: e.target.value })} /></div>
                <div><label className="lbl" htmlFor="o-city">Ville / commune</label><input id="o-city" required className="field" value={info.city} onChange={e => setInfo({ ...info, city: e.target.value })} /></div>
                <div><label className="lbl" htmlFor="o-del">Mode de réception</label>
                  <select id="o-del" className="field" value={info.delivery} onChange={e => setInfo({ ...info, delivery: e.target.value })}>
                    <option>Livraison à domicile</option><option>Retrait à l’académie</option>
                  </select></div>
                <div><label className="lbl" htmlFor="o-note">Note (facultatif)</label><textarea id="o-note" rows={3} className="field" value={info.note} onChange={e => setInfo({ ...info, note: e.target.value })} /></div>
                <div className="mt-auto space-y-3">
                  <div className="flex justify-between text-xl font-bold"><span>Total</span><span>{fcfa(t.total)}</span></div>
                  <button className="btn btn-primary w-full justify-center" type="submit">Envoyer ma commande sur WhatsApp</button>
                  <button type="button" className="w-full text-sm text-ink/60 underline" onClick={() => setStep('cart')}>← Retour au panier</button>
                </div>
              </form>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function WhatsAppFab() {
  return (
    <a href={waLink('Bonjour YESPORT, je souhaite des informations.')} target="_blank" rel="noopener noreferrer" aria-label="Écrire à YESPORT sur WhatsApp"
      className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] shadow-[0_15px_40px_-10px_rgba(37,211,102,.8)] transition hover:scale-110">
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="#fff"><path d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .1-3.3-.8-2.8-1.1-4.5-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 .9-2.3c.3-.3.6-.3.8-.3h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.3 0 .5l-.3.5-.4.5c-.1.1-.3.3-.1.6.2.3.7 1.2 1.6 2 1.1 1 2 1.3 2.3 1.4.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.7-.1l2 1c.3.1.5.2.5.3.1.1.1.6-.1 1.1z" /></svg>
    </a>
  )
}

export function Layout({ children }: { children: ReactNode }) {
  const loc = useLocation()
  useEffect(() => { initSmoothScroll() }, [])
  useEffect(() => {
    scrollToTop()
    const t = setTimeout(() => ScrollTrigger.refresh(), 400)
    return () => clearTimeout(t)
  }, [loc.pathname])
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-orange focus:px-4 focus:py-2">Aller au contenu</a>
      <Header />
      <motion.main id="main" key={loc.pathname} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
        {children}
      </motion.main>
      <Footer />
      <CartDrawer />
      <WhatsAppFab />
    </>
  )
}
