import { Suspense, lazy, useMemo, useState } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { ProductVisual } from '../components/ProductArt'
import { PageHero, Reveal, SampleTag } from '../components/ui'
import { CATEGORIES, PRODUCTS, type Product } from '../data/products'
import { fcfa } from '../lib/config'
import { useInView } from '../lib/motion'
import { shop, useShop } from '../lib/store'
import { m } from '../data/media'

const BallViewer = lazy(() => import('../three/Viewers').then(m => ({ default: m.BallViewer })))

const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')

function Heart({ on }: { on: boolean }) {
  return <svg viewBox="0 0 24 24" className="h-5 w-5" fill={on ? '#f26a1b' : 'none'} stroke={on ? '#f26a1b' : 'currentColor'} strokeWidth="1.8"><path d="M12 21s-7-4.5-9.5-9A5.5 5.5 0 0112 6a5.5 5.5 0 019.5 6c-2.5 4.5-9.5 9-9.5 9z" /></svg>
}

function Card({ p }: { p: Product }) {
  const { favs } = useShop()
  const fav = favs.includes(p.id)
  return (
    <div className="card-hover group relative flex h-full flex-col rounded-3xl border border-ink/10 bg-white p-4">
      <button onClick={() => shop.toggleFav(p.id)} className="absolute right-6 top-6 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/60 backdrop-blur" aria-label={fav ? 'Retirer des favoris' : 'Ajouter aux favoris'} aria-pressed={fav}><Heart on={fav} /></button>
      {p.badge && <span className="absolute left-6 top-6 z-10 rounded-full bg-orange px-3 py-1 text-[0.65rem] font-extrabold uppercase">{p.badge}</span>}
      <Link to={`/boutique/${p.id}`} className="flex flex-1 flex-col">
        <div className={`relative aspect-square overflow-hidden rounded-2xl ${p.colors[0].img ? 'bg-mist p-2' : 'bg-gradient-to-br from-royal/20 via-mist to-white p-6'}`}>
          <ProductVisual p={p} small className="h-full w-full transition duration-700 group-hover:scale-110 group-hover:-rotate-3" />
          {p.stock === 0 && <span className="absolute inset-x-0 bottom-0 bg-white/80 py-2 text-center text-xs font-bold uppercase tracking-widest">Rupture de stock</span>}
        </div>
        <p className="mt-4 text-xs font-bold uppercase tracking-widest text-ink/45">{p.category}</p>
        <p className="mt-1 font-semibold leading-tight">{p.name}</p>
        <div className="mt-auto flex items-baseline gap-2 pt-3">
          <p className="text-lg font-bold text-orange">{fcfa(p.price)}</p>
          {p.oldPrice && <p className="text-sm text-ink/40 line-through">{fcfa(p.oldPrice)}</p>}
        </div>
      </Link>
    </div>
  )
}

export default function Boutique() {
  const [params, setParams] = useSearchParams()
  const { favs } = useShop()
  const [q, setQ] = useState('')
  const [cats, setCats] = useState<string[]>([])
  const [max, setMax] = useState(40000)
  const [inStock, setInStock] = useState(false)
  const [sort, setSort] = useState('pop')
  const [filtersOpen, setFiltersOpen] = useState(false)
  const favOnly = params.get('fav') === '1'
  const list = useMemo(() => {
    let l = PRODUCTS.filter(p =>
      (!q || norm(p.name + ' ' + p.category + ' ' + p.desc).includes(norm(q))) &&
      (!cats.length || cats.includes(p.category)) && p.price <= max && (!inStock || p.stock > 0) && (!favOnly || favs.includes(p.id)))
    if (sort === 'asc') l = [...l].sort((a, b) => a.price - b.price)
    if (sort === 'desc') l = [...l].sort((a, b) => b.price - a.price)
    return l
  }, [q, cats, max, inStock, sort, favOnly, favs])
  const toggle = (c: string) => setCats(cs => cs.includes(c) ? cs.filter(x => x !== c) : [...cs, c])

  const Filters = (
    <div className="space-y-8">
      <div>
        <p className="lbl">Catégories</p>
        <div className="flex flex-wrap gap-2">{CATEGORIES.map(c => <button key={c} onClick={() => toggle(c)} className={`rounded-full px-3 py-1.5 text-sm transition ${cats.includes(c) ? 'bg-orange font-semibold' : 'border border-ink/15 hover:border-ink/40'}`}>{c}</button>)}</div>
      </div>
      <div>
        <label className="lbl" htmlFor="max">Prix max : {fcfa(max)}</label>
        <input id="max" type="range" min={3000} max={40000} step={1000} value={max} onChange={e => setMax(+e.target.value)} className="w-full accent-[#f26a1b]" />
      </div>
      <label className="flex cursor-pointer items-center gap-3 text-sm"><input type="checkbox" checked={inStock} onChange={e => setInStock(e.target.checked)} className="h-4 w-4 accent-[#f26a1b]" />En stock uniquement</label>
      <label className="flex cursor-pointer items-center gap-3 text-sm"><input type="checkbox" checked={favOnly} onChange={e => setParams(e.target.checked ? { fav: '1' } : {})} className="h-4 w-4 accent-[#f26a1b]" />Mes favoris ({favs.length})</label>
      <button className="text-sm text-ink/60 underline" onClick={() => { setCats([]); setMax(40000); setInStock(false); setQ(''); setParams({}) }}>Réinitialiser les filtres</button>
    </div>
  )

  return (
    <>
      <PageHero eyebrow="Boutique sportive" image={m('boutique/tshirt-noir-orange-bleu.jpg')} title="Joue," accent="équipé." intro="Maillots, crampons, ballons, survêtements, gants, sacs et accessoires. Ajoute au panier, puis envoie ta commande à YESPORT sur WhatsApp en un clic.">
        <div className="mt-6"><SampleTag>Catalogue et prix d’exemple, à remplacer par ceux du client</SampleTag></div>
      </PageHero>
      <section className="mx-auto max-w-7xl px-5 pb-28 sm:px-8">
        <div className="sticky top-20 z-30 -mx-2 mb-8 flex flex-wrap items-center gap-3 rounded-2xl p-2 glass">
          <div className="relative flex-1">
            <svg viewBox="0 0 24 24" className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/50" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></svg>
            <input className="field !rounded-full !pl-11" placeholder="Rechercher un maillot, des crampons, un ballon…" value={q} onChange={e => setQ(e.target.value)} aria-label="Rechercher un produit" />
          </div>
          <select className="field !w-auto !rounded-full" value={sort} onChange={e => setSort(e.target.value)} aria-label="Trier">
            <option value="pop">Populaires</option><option value="asc">Prix croissant</option><option value="desc">Prix décroissant</option>
          </select>
          <button className="btn btn-ghost !py-3 lg:hidden" onClick={() => setFiltersOpen(o => !o)} aria-expanded={filtersOpen}>Filtres</button>
        </div>
        <div className="grid gap-10 lg:grid-cols-[260px_1fr]">
          <aside className={`${filtersOpen ? 'block' : 'hidden'} rounded-3xl border border-ink/10 p-6 lg:block lg:self-start lg:border-0 lg:p-0`}>{Filters}</aside>
          <div>
            <p className="mb-4 text-sm text-ink/50">{list.length} produit{list.length > 1 ? 's' : ''}</p>
            {list.length === 0 ? <p className="rounded-3xl border border-ink/10 p-10 text-center text-ink/60">Aucun produit ne correspond. Essaie d’autres filtres.</p> : (
              <div className="grid grid-cols-2 gap-4 sm:gap-6 xl:grid-cols-3">{list.map((p, i) => <Reveal key={p.id} delay={(i % 6) * 0.04} y={24}><Card p={p} /></Reveal>)}</div>
            )}
          </div>
        </div>
      </section>
    </>
  )
}

export function ProductPage() {
  const { id } = useParams()
  const nav = useNavigate()
  const p = PRODUCTS.find(x => x.id === id)
  const { favs } = useShop()
  const [color, setColor] = useState(p?.colors[0].name || '')
  const [size, setSize] = useState('')
  const [qty, setQty] = useState(1)
  const [view, setView] = useState<'2d' | '3d'>(p?.view3d ? '3d' : '2d')
  const [ref, inView] = useInView<HTMLDivElement>()
  const [err, setErr] = useState('')
  if (!p) return <section className="mx-auto max-w-3xl px-5 py-48 text-center"><p className="font-display text-5xl">Produit introuvable</p><Link to="/boutique" className="btn btn-primary mt-8">Retour à la boutique</Link></section>
  const fav = favs.includes(p.id)
  const related = PRODUCTS.filter(x => x.category === p.category && x.id !== p.id).concat(PRODUCTS.filter(x => x.category !== p.category)).slice(0, 4)
  const add = () => {
    if (p.sizes.length > 1 && !size) { setErr('Choisis une taille.'); return }
    setErr(''); shop.add(p.id, size || p.sizes[0], color, qty)
  }
  return (
    <>
      <section className="mx-auto max-w-7xl px-5 pb-20 pt-32 sm:px-8">
        <button onClick={() => nav(-1)} className="mb-8 text-sm text-ink/60 hover:text-ink">← Retour</button>
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <div ref={ref} className="relative aspect-square overflow-hidden rounded-[2rem] bg-gradient-to-br from-royal/15 via-mist to-white" data-lenis-prevent>
              <div className="absolute inset-[15%] rounded-full bg-orange/20 blur-3xl" />
              {view === '3d' && p.view3d ? (
                <Suspense fallback={null}><div className="absolute inset-0"><BallViewer active={inView} /></div></Suspense>
              ) : <ProductVisual p={p} color={color} className={p.colors.find(c => c.name === color)?.img ? 'absolute inset-[4%] h-[92%] w-[92%]' : 'absolute inset-[12%] h-[76%] w-[76%]'} />}
              {p.view3d && (
                <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 rounded-full glass p-1 text-xs font-bold">
                  {(['3d', '2d'] as const).map(v => <button key={v} onClick={() => setView(v)} className={`rounded-full px-4 py-2 ${view === v ? 'bg-orange' : ''}`}>{v === '3d' ? 'Vue 3D 360°' : 'Visuel'}</button>)}
                </div>
              )}
            </div>
            <div className="mt-4 grid grid-cols-4 gap-3">
              {p.colors.map(c => <button key={c.name} onClick={() => { setColor(c.name); setView('2d') }} className={`aspect-square rounded-2xl bg-ink/5 p-3 ring-2 transition ${color === c.name ? 'ring-orange' : 'ring-transparent'}`} aria-label={`Voir ${c.name}`}><ProductVisual p={p} color={c.name} small className="h-full w-full" /></button>)}
            </div>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-orange">{p.category}</p>
            <h1 className="mt-3 font-display text-5xl sm:text-6xl">{p.name}</h1>
            <div className="mt-4 flex items-baseline gap-3"><p className="text-3xl font-bold">{fcfa(p.price)}</p>{p.oldPrice && <p className="text-ink/40 line-through">{fcfa(p.oldPrice)}</p>}</div>
            <p className="mt-6 text-ink/70">{p.desc}</p>
            <p className={`mt-4 text-sm font-semibold ${p.stock === 0 ? 'text-red-600' : p.stock < 10 ? 'text-[#9a6b00]' : 'text-emerald-600'}`}>{p.stock === 0 ? 'Rupture de stock' : p.stock < 10 ? `Plus que ${p.stock} en stock` : 'En stock'}</p>
            <div className="mt-8"><p className="lbl">Couleur : <span className="normal-case text-ink">{color}</span></p>
              <div className="flex gap-3">{p.colors.map(c => <button key={c.name} onClick={() => setColor(c.name)} className={`h-10 w-10 rounded-full border-2 transition ${color === c.name ? 'scale-110 border-orange' : 'border-ink/20'}`} style={{ background: c.hex }} aria-label={c.name} aria-pressed={color === c.name} />)}</div>
            </div>
            <div className="mt-6"><p className="lbl">Taille</p>
              <div className="flex flex-wrap gap-2">{p.sizes.map(s => <button key={s} onClick={() => setSize(s)} className={`min-w-14 rounded-xl px-3 py-2.5 text-sm font-semibold transition ${size === s ? 'bg-white text-navy' : 'border border-ink/20 hover:border-ink/50'}`} aria-pressed={size === s}>{s}</button>)}</div>
              {err && <p className="mt-2 text-sm text-orange">{err}</p>}
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <div className="flex items-center rounded-full border border-ink/20">
                <button className="h-12 w-12" onClick={() => setQty(q => Math.max(1, q - 1))} aria-label="Moins">−</button><span className="w-8 text-center">{qty}</span><button className="h-12 w-12" onClick={() => setQty(q => q + 1)} aria-label="Plus">+</button>
              </div>
              <button disabled={p.stock === 0} onClick={add} className="btn btn-primary flex-1 justify-center disabled:cursor-not-allowed disabled:opacity-40">{p.stock === 0 ? 'Indisponible' : 'Ajouter au panier'}</button>
              <button onClick={() => shop.toggleFav(p.id)} className="flex h-12 w-12 items-center justify-center rounded-full border border-ink/20" aria-label="Favori" aria-pressed={fav}><Heart on={fav} /></button>
            </div>
            <ul className="mt-8 space-y-2 border-t border-ink/10 pt-6 text-sm text-ink/60">
              <li>✓ Commande confirmée avec YESPORT sur WhatsApp</li>
              <li>✓ Livraison à Abidjan ou retrait à l’académie</li>
              <li>✓ Paiement à la livraison ou par Mobile Money (paiement en ligne prévu en phase 2)</li>
            </ul>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 pb-28 sm:px-8">
        <p className="mb-6 font-display text-4xl">Tu aimeras aussi</p>
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">{related.map(r => <Card key={r.id} p={r} />)}</div>
      </section>
    </>
  )
}
