import { useSyncExternalStore } from 'react'
import { PRODUCTS } from '../data/products'
import { fcfa, waLink } from './config'

// Panier et favoris gardés dans le navigateur (localStorage) : pas de serveur nécessaire.
export type CartLine = { id: string; size: string; color: string; qty: number }
type State = { cart: CartLine[]; favs: string[]; cartOpen: boolean }

const KEY = 'yesport-shop-v1'
let state: State = { cart: [], favs: [], cartOpen: false }
try {
  const saved = JSON.parse(localStorage.getItem(KEY) || '{}')
  state = { cart: saved.cart || [], favs: saved.favs || [], cartOpen: false }
} catch { /* stockage indisponible */ }
const subs = new Set<() => void>()
function set(next: Partial<State>) {
  state = { ...state, ...next }
  try { localStorage.setItem(KEY, JSON.stringify({ cart: state.cart, favs: state.favs })) } catch { /* ignore */ }
  subs.forEach(f => f())
}
export function useShop() {
  return useSyncExternalStore(cb => { subs.add(cb); return () => subs.delete(cb) }, () => state)
}
export const shop = {
  add(id: string, size: string, color: string, qty = 1) {
    const i = state.cart.findIndex(l => l.id === id && l.size === size && l.color === color)
    const cart = [...state.cart]
    if (i >= 0) cart[i] = { ...cart[i], qty: cart[i].qty + qty }
    else cart.push({ id, size, color, qty })
    set({ cart, cartOpen: true })
  },
  setQty(idx: number, qty: number) {
    const cart = [...state.cart]
    if (qty <= 0) cart.splice(idx, 1); else cart[idx] = { ...cart[idx], qty }
    set({ cart })
  },
  clear() { set({ cart: [] }) },
  toggleFav(id: string) { set({ favs: state.favs.includes(id) ? state.favs.filter(f => f !== id) : [...state.favs, id] }) },
  open(v: boolean) { set({ cartOpen: v }) },
}

// Codes promo d'exemple, à définir avec le client.
export const PROMOS: Record<string, number> = { NOEL10: 0.1 }

export function cartTotals(cart: CartLine[], promo?: string) {
  const sub = cart.reduce((s, l) => s + (PRODUCTS.find(p => p.id === l.id)?.price || 0) * l.qty, 0)
  const rate = promo ? PROMOS[promo.toUpperCase()] || 0 : 0
  const discount = Math.round(sub * rate)
  return { sub, discount, total: sub - discount, rate }
}

export function orderMessage(cart: CartLine[], info: { name: string; phone: string; city: string; delivery: string; note: string }, promo?: string) {
  const ref = 'YS-' + Date.now().toString(36).toUpperCase()
  const t = cartTotals(cart, promo)
  const lines = cart.map(l => {
    const p = PRODUCTS.find(x => x.id === l.id)
    return `• ${l.qty} × ${p?.name} (${l.size}, ${l.color}) : ${fcfa((p?.price || 0) * l.qty)}`
  })
  const text = [
    `Bonjour YESPORT, je souhaite passer commande. Réf. ${ref}`, '', ...lines, '',
    `Sous-total : ${fcfa(t.sub)}`,
    t.discount ? `Réduction (${promo?.toUpperCase()}) : -${fcfa(t.discount)}` : '',
    `Total : ${fcfa(t.total)}`, '',
    `Nom : ${info.name}`, `Téléphone : ${info.phone}`, `Ville / commune : ${info.city}`, `Livraison : ${info.delivery}`,
    info.note ? `Note : ${info.note}` : '',
  ].filter((l, i, a) => l !== '' || a[i - 1] !== '').join('\n')
  return { ref, url: waLink(text) }
}
