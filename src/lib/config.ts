// Coordonnées du client (reprises de l'affiche officielle YESPORT).
// À vérifier avec le client avant la mise en production.
export const SITE = {
  name: 'YESPORT Academy',
  slogan: "Plus qu'une académie, une famille !",
  motto: 'Move to Change',
  phones: [
    { label: '07 77 27 14 15', tel: '+2250777271415' },
    { label: '01 70 31 76 59', tel: '+2250170317659' },
    { label: '07 68 07 76 89', tel: '+2250768077689' },
  ],
  // Numéro WhatsApp qui reçoit commandes, inscriptions et messages. À CONFIRMER avec le client.
  whatsapp: '2250768077689',
  // Adresse e-mail : à fournir par le client (laissée vide, les formulaires passent par WhatsApp).
  email: '',
  location: 'Abidjan & intérieur, Côte d’Ivoire',
  socials: [
    { name: 'Facebook', handle: 'YESPORT ACADEMY', url: 'https://www.facebook.com/search/top?q=YESPORT%20ACADEMY' },
    { name: 'Instagram', handle: 'YESPORT ACADEMY', url: 'https://www.instagram.com/explore/search/keyword/?q=yesport%20academy' },
    { name: 'YouTube', handle: 'YESPORT ACADEMY', url: 'https://www.youtube.com/results?search_query=YESPORT+ACADEMY' },
  ],
  hours: [
    { d: 'Lundi – Vendredi', h: 'Horaires à confirmer' },
    { d: 'Samedi', h: 'Horaires à confirmer' },
    { d: 'Dimanche', h: 'Horaires à confirmer' },
  ],
  offer: {
    title: 'Offre spéciale cadeaux de Noël',
    registration: 100000,
    monthly: 35000,
  },
}

export const fcfa = (n: number) => new Intl.NumberFormat('fr-FR').format(n).replace(/\u202f|\u00a0/g, ' ') + ' FCFA'

export const waLink = (text: string) => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`
