// Photos, vidéos et affiches fournies par YESPORT (décembre 2026).
// Les fichiers sont dans public/media. Les légendes décrivent ce que l'on voit, sans nommer les enfants.
const BASE = import.meta.env.BASE_URL
export const m = (p: string) => `${BASE}media/${p}`

export type Cat = 'Entraînements' | 'Équipes' | 'Coachs' | 'Matchs' | 'Événements'
export type Photo = { id: string; src: string; sm: string; w: number; h: number; alt: string; cat: Cat }
export type Video = { id: string; src: string; poster: string; w: number; h: number; title: string; cat: Cat }
export type Poster = { id: string; src: string; sm: string; title: string; text: string }

const P = (id: string, w: number, h: number, alt: string, cat: Cat): Photo =>
  ({ id, src: m(`photos/${id}.jpg`), sm: m(`photos/${id}-sm.jpg`), w, h, alt, cat })

export const PHOTOS: Photo[] = [
  P('seance-ballons-1', 1280, 852, 'Séance avec ballons, le coach guide les jeunes', 'Entraînements'),
  P('echauffement-1', 1280, 960, 'Échauffement en maillots orange', 'Entraînements'),
  P('equipe-bleue', 720, 1280, 'Équipe en tenue bleue', 'Équipes'),
  P('causerie-1', 1280, 960, 'Causerie du coach avant la séance', 'Coachs'),
  P('entrainement-blanc-1', 1080, 810, 'Entraînement en tenue blanche', 'Entraînements'),
  P('photo-groupe-1', 1280, 960, 'Photo de groupe de l’académie', 'Équipes'),
  P('coach-1', 852, 1280, 'Coach YESPORT sur le terrain', 'Coachs'),
  P('seance-ballons-2', 1280, 852, 'Exercice technique balle au pied', 'Entraînements'),
  P('joueurs-orange', 960, 1280, 'Joueurs en maillot orange', 'Équipes'),
  P('coach-assis-1', 1280, 852, 'Le coach échange avec les joueurs', 'Coachs'),
  P('echauffement-2', 1280, 960, 'Échauffement collectif', 'Entraînements'),
  P('equipe-coach', 1280, 720, 'L’équipe et son coach', 'Équipes'),
  P('briefing', 1280, 960, 'Briefing avant l’exercice', 'Coachs'),
  P('seance-ballons-3', 1280, 852, 'Travail de conduite de balle', 'Entraînements'),
  P('equipe-petits', 720, 1280, 'Les plus jeunes de l’académie', 'Équipes'),
  P('causerie-2', 1280, 960, 'Consignes du coach', 'Coachs'),
  P('entrainement-blanc-2', 1080, 810, 'Séance collective en blanc', 'Entraînements'),
  P('coach-petits', 1280, 960, 'Le coach avec les plus petits', 'Coachs'),
  P('photo-groupe-2', 1280, 960, 'Toute la famille YESPORT', 'Équipes'),
  P('coach-2', 852, 1280, 'Coach YESPORT', 'Coachs'),
  P('etirements', 1280, 852, 'Étirements en fin de séance', 'Entraînements'),
  P('seance-ballons-4', 1280, 852, 'Séance avec ballons', 'Entraînements'),
  P('coachs', 1280, 852, 'L’encadrement technique', 'Coachs'),
  P('coach-assis-2', 1280, 720, 'Moment d’échange avec le groupe', 'Coachs'),
  P('coach-3', 852, 1280, 'Coach YESPORT au bord du terrain', 'Coachs'),
]
export const photo = (id: string) => PHOTOS.find(p => p.id === id)!

const V = (id: string, w: number, h: number, title: string, cat: Cat): Video =>
  ({ id, src: m(`videos/${id}.mp4`), poster: m(`videos/${id}.jpg`), w, h, title, cat })

export const VIDEOS: Video[] = [
  V('exercice-plots', 832, 464, 'Exercice entre les plots', 'Entraînements'),
  V('match-dribble', 464, 832, 'Dribble en match', 'Matchs'),
  V('rassemblement', 832, 464, 'Grand rassemblement de l’académie', 'Événements'),
  V('match-petits', 464, 832, 'Match des petits', 'Matchs'),
  V('remise-encouragements', 832, 464, 'Visite et encouragements aux jeunes', 'Événements'),
  V('match-terrain', 464, 832, 'Match sur le terrain', 'Matchs'),
  V('visite-entrainement', 832, 464, 'Visite à l’entraînement', 'Événements'),
  V('equipe-tribune', 768, 576, 'L’équipe en tribune', 'Équipes'),
]
export const HERO_VIDEO = { src: m('videos/hero-loop.mp4'), poster: m('videos/exercice-plots.jpg') }

const A = (id: string, title: string, text: string): Poster => ({ id, src: m(`affiches/${id}.jpg`), sm: m(`affiches/${id}-sm.jpg`), title, text })
export const POSTERS = {
  belgique: A('stage-belgique-2027', 'Stage international Belgique 2027', 'Départ le 30 juillet 2027, 14 jours, de 7 à 15 ans, avec Golden Foot Academy Belgique.'),
  documents: A('documents-voyage-belgique', 'Documents pour le voyage en Belgique', 'La liste des pièces administratives et parentales à préparer.'),
  programme: A('programme-annuel-2026-2027', 'Programme annuel 2026-2027', 'Formation, compétition, expérience, ouverture et développement, mois par mois.'),
  talents: A('talents-ma-commune', 'YESPORT Talents de ma commune', 'Programme territorial de jeunesse, de citoyenneté et de valorisation des talents.'),
  talentsResume: A('talents-ma-commune-resume', 'Talents de ma commune, résumé', 'Un partenariat entre la collectivité, les familles et YESPORT.'),
  academie: A('affiche-5-15-ans', 'YESPORT Academy de 5 à 15 ans', 'Plus qu’une académie, une famille !'),
  noel: A('offre-noel', 'Offre spéciale cadeaux de Noël', 'Inscription et mensualité à prix spécial pour les fêtes.'),
}
export const POSTER_LIST: Poster[] = Object.values(POSTERS)

export const GALLERY_CATS: Cat[] = ['Entraînements', 'Équipes', 'Coachs', 'Matchs', 'Événements']
