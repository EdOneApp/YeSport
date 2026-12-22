// Catalogue D'EXEMPLE : produits, prix et stocks sont fictifs, à remplacer par ceux du client.
export type Category = 'Maillots' | 'Chaussures' | 'Ballons' | 'Entraînement' | 'Survêtements' | 'Chaussettes' | 'Protège-tibias' | 'Gants' | 'Sacs' | 'Accessoires'
export type Product = {
  id: string; name: string; category: Category; price: number; oldPrice?: number
  colors: { name: string; hex: string; img?: string }[]; sizes: string[]; stock: number
  badge?: string; desc: string; art: 'jersey' | 'boot' | 'ball' | 'tee' | 'tracksuit' | 'sock' | 'shin' | 'glove' | 'bag' | 'bottle'
  view3d?: boolean
}

const kids = ['6 ans', '8 ans', '10 ans', '12 ans', '14 ans']
const adult = ['S', 'M', 'L', 'XL', 'XXL']
const shoes = ['32', '34', '36', '38', '40', '42', '44']

export const CATEGORIES: Category[] = ['Maillots', 'Chaussures', 'Ballons', 'Entraînement', 'Survêtements', 'Chaussettes', 'Protège-tibias', 'Gants', 'Sacs', 'Accessoires']

const tee = (f: string) => `${import.meta.env.BASE_URL}media/boutique/${f}.jpg`

export const PRODUCTS: Product[] = [
  // T-shirt réel YESPORT « Built Different » (visuels fournis par le client, prix à confirmer).
  { id: 'tshirt-built-different', name: 'T-shirt YESPORT Built Different', category: 'Entraînement', price: 10000, sizes: [...kids, ...adult], stock: 30, badge: 'Nouveau', art: 'tee',
    desc: 'Le t-shirt officiel YESPORT « Built Different », logo devant et grand visuel au dos. Six coloris. Prix d’exemple, à confirmer.',
    colors: [
      { name: 'Blanc / Orange & Bleu', hex: '#ffffff', img: tee('tshirt-blanc-orange-bleu') },
      { name: 'Noir / Orange & Bleu', hex: '#111111', img: tee('tshirt-noir-orange-bleu') },
      { name: 'Blanc / Jaune', hex: '#f5f0d8', img: tee('tshirt-blanc-jaune') },
      { name: 'Noir / Jaune', hex: '#1a1a12', img: tee('tshirt-noir-jaune') },
      { name: 'Blanc / Rouge', hex: '#f7e4e4', img: tee('tshirt-blanc-rouge') },
      { name: 'Noir / Rose', hex: '#1a1216', img: tee('tshirt-noir-rose') },
    ] },
  { id: 'maillot-domicile', name: 'Maillot YESPORT Domicile', category: 'Maillots', price: 15000, colors: [{ name: 'Blanc / Orange', hex: '#ffffff' }], sizes: [...kids, ...adult], stock: 24, badge: 'Officiel', art: 'jersey', desc: 'Le maillot de l’académie, blanc et orange, tissu respirant.' },
  { id: 'maillot-exterieur', name: 'Maillot YESPORT Extérieur', category: 'Maillots', price: 15000, colors: [{ name: 'Bleu nuit', hex: '#0a1d52' }], sizes: [...kids, ...adult], stock: 12, art: 'jersey', desc: 'Version bleu nuit pour les déplacements.' },
  { id: 'maillot-gardien', name: 'Maillot Gardien', category: 'Maillots', price: 17000, colors: [{ name: 'Orange', hex: '#f26a1b' }, { name: 'Or', hex: '#e5b23a' }], sizes: [...kids, ...adult], stock: 6, art: 'jersey', desc: 'Manches longues avec protections aux coudes.' },
  { id: 'crampons-pro', name: 'Crampons Strike FG', category: 'Chaussures', price: 32000, oldPrice: 38000, colors: [{ name: 'Orange', hex: '#f26a1b' }, { name: 'Noir', hex: '#111111' }], sizes: shoes, stock: 9, badge: 'Promo', art: 'boot', desc: 'Crampons moulés pour terrain sec, tige légère.' },
  { id: 'crampons-junior', name: 'Crampons Junior MG', category: 'Chaussures', price: 22000, colors: [{ name: 'Bleu', hex: '#2f5bd8' }], sizes: shoes.slice(0, 4), stock: 15, art: 'boot', desc: 'Pour terrains synthétiques et mixtes.' },
  { id: 'baskets-futsal', name: 'Chaussures Futsal Indoor', category: 'Chaussures', price: 25000, colors: [{ name: 'Blanc', hex: '#f2f2f2' }], sizes: shoes, stock: 0, art: 'boot', desc: 'Semelle gomme pour salle.' },
  { id: 'ballon-match', name: 'Ballon de match T5', category: 'Ballons', price: 18000, colors: [{ name: 'Blanc / Orange', hex: '#ffffff' }], sizes: ['Taille 5'], stock: 30, badge: '3D', art: 'ball', view3d: true, desc: 'Ballon thermocollé, taille officielle.' },
  { id: 'ballon-entrainement', name: 'Ballon d’entraînement', category: 'Ballons', price: 9000, colors: [{ name: 'Bleu', hex: '#2f5bd8' }], sizes: ['Taille 3', 'Taille 4', 'Taille 5'], stock: 50, art: 'ball', view3d: true, desc: 'Résistant, pour toutes les catégories.' },
  { id: 'tshirt-training', name: 'T-shirt d’entraînement', category: 'Entraînement', price: 8000, colors: [{ name: 'Orange', hex: '#f26a1b' }, { name: 'Bleu nuit', hex: '#0a1d52' }], sizes: [...kids, ...adult], stock: 40, art: 'tee', desc: 'Léger, séchage rapide.' },
  { id: 'chasuble', name: 'Lot de 10 chasubles', category: 'Entraînement', price: 12000, colors: [{ name: 'Jaune fluo', hex: '#d7ff3a' }, { name: 'Orange', hex: '#f26a1b' }], sizes: ['Unique'], stock: 10, art: 'tee', desc: 'Pour les exercices et les matchs.' },
  { id: 'survet-academy', name: 'Survêtement Academy', category: 'Survêtements', price: 28000, colors: [{ name: 'Bleu nuit', hex: '#0a1d52' }], sizes: [...kids, ...adult], stock: 14, badge: 'Nouveau', art: 'tracksuit', desc: 'Veste zippée et pantalon fuselé.' },
  { id: 'chaussettes', name: 'Chaussettes de match', category: 'Chaussettes', price: 3500, colors: [{ name: 'Orange', hex: '#f26a1b' }, { name: 'Blanc', hex: '#ffffff' }], sizes: ['31-34', '35-38', '39-42', '43-46'], stock: 80, art: 'sock', desc: 'Renforts talon et pointe.' },
  { id: 'protege-tibias', name: 'Protège-tibias Shield', category: 'Protège-tibias', price: 6000, colors: [{ name: 'Noir', hex: '#111111' }], sizes: ['XS', 'S', 'M', 'L'], stock: 25, art: 'shin', desc: 'Coque légère et chaussette intégrée.' },
  { id: 'gants-gardien', name: 'Gants de gardien Grip', category: 'Gants', price: 14000, colors: [{ name: 'Orange', hex: '#f26a1b' }], sizes: ['5', '6', '7', '8', '9', '10'], stock: 7, art: 'glove', desc: 'Paume latex pour une prise sûre.' },
  { id: 'sac-sport', name: 'Sac de sport Academy', category: 'Sacs', price: 16000, colors: [{ name: 'Bleu nuit', hex: '#0a1d52' }], sizes: ['Unique'], stock: 11, art: 'bag', desc: 'Compartiment chaussures séparé.' },
  { id: 'gourde', name: 'Gourde YESPORT 750 ml', category: 'Accessoires', price: 4000, colors: [{ name: 'Orange', hex: '#f26a1b' }, { name: 'Bleu', hex: '#2f5bd8' }], sizes: ['Unique'], stock: 60, art: 'bottle', desc: 'Sans BPA, bouchon sport.' },
]
