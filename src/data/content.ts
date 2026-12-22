// Contenus éditoriaux D'EXEMPLE (talents, staff, témoignages) : à remplacer par les vrais contenus du client.
export type News = { id: string; cat: string; date: string; title: string; excerpt: string; real?: boolean; poster?: string; link?: string }
// Actualités réelles, reprises des affiches YESPORT.
export const NEWS: News[] = [
  { id: 'offre-noel', cat: 'Annonce officielle', date: 'Décembre 2026', title: 'Offre spéciale cadeaux de Noël : les inscriptions sont ouvertes', excerpt: 'Inscription à 100 000 FCFA puis 35 000 FCFA par mois. Offrez à votre enfant une saison de football encadrée.', real: true, poster: 'offre-noel', link: '/inscriptions' },
  { id: 'belgique', cat: 'Stage international', date: '30 juillet 2027', title: 'Stage international en Belgique avec Golden Foot Academy', excerpt: '14 jours pour les 7 à 15 ans : entraînements, matchs amicaux, détection et visite du RSC Anderlecht.', real: true, poster: 'stage-belgique-2027', link: '/programmes#belgique' },
  { id: 'documents', cat: 'Infos parents', date: 'Stage Belgique 2027', title: 'Les documents à préparer pour le voyage en Belgique', excerpt: 'Autorisation parentale légalisée, pièces d’identité, acte de naissance, preuve de scolarité et justificatifs de ressources.', real: true, poster: 'documents-voyage-belgique', link: '/programmes#documents' },
  { id: 'programme', cat: 'Saison 2026-2027', date: 'Octobre 2026 à décembre 2027', title: 'Le programme annuel 2026-2027 est en ligne', excerpt: 'Internationaux ivoiriens invités, coach des U20, voyages à Bouaké, Yamoussoukro, en Belgique et au Maroc.', real: true, poster: 'programme-annuel-2026-2027', link: '/programmes#annuel' },
  { id: 'talents', cat: 'Programme jeunesse', date: 'Collectivités', title: 'YESPORT Talents de ma commune', excerpt: 'Un programme pour 50 jeunes de 7 à 17 ans par commune : sport, réussite scolaire, citoyenneté et talents.', real: true, poster: 'talents-ma-commune', link: '/talents#commune' },
  { id: 'academie', cat: 'Académie', date: 'Toute l’année', title: 'YESPORT Academy, de 5 à 15 ans', excerpt: 'Plus qu’une académie, une famille ! Les inscriptions sont ouvertes pour toutes les catégories.', real: true, poster: 'affiche-5-15-ans', link: '/academie' },
]

export const COACHES = [
  { role: 'Directeur technique', name: 'Nom à renseigner', diploma: 'Diplôme à renseigner' },
  { role: 'Entraîneur catégories jeunes', name: 'Nom à renseigner', diploma: 'Diplôme à renseigner' },
  { role: 'Entraîneur des gardiens', name: 'Nom à renseigner', diploma: 'Diplôme à renseigner' },
  { role: 'Préparateur physique', name: 'Nom à renseigner', diploma: 'Diplôme à renseigner' },
]

// Profils fictifs : aucun joueur réel. Un vrai profil de mineur ne doit être publié qu'avec l'accord écrit des parents.
export const TALENTS = [
  { id: 'j1', initials: 'J1', pos: 'Attaquant', cat: 'Formation', num: 9, stats: { matchs: '—', buts: '—', passes: '—' } },
  { id: 'j2', initials: 'J2', pos: 'Milieu', cat: 'Formation', num: 8, stats: { matchs: '—', buts: '—', passes: '—' } },
  { id: 'j3', initials: 'J3', pos: 'Défenseur', cat: 'Élite', num: 4, stats: { matchs: '—', buts: '—', passes: '—' } },
  { id: 'j4', initials: 'J4', pos: 'Gardien', cat: 'Élite', num: 1, stats: { matchs: '—', buts: '—', passes: '—' } },
  { id: 'j5', initials: 'J5', pos: 'Ailier', cat: 'Pré-formation', num: 7, stats: { matchs: '—', buts: '—', passes: '—' } },
  { id: 'j6', initials: 'J6', pos: 'Latéral', cat: 'Pré-formation', num: 2, stats: { matchs: '—', buts: '—', passes: '—' } },
]

export const TESTIMONIALS = [
  { who: 'Parent d’élève (exemple)', text: 'Témoignage d’exemple : remplacez ce texte par l’avis réel d’un parent, avec son accord.' },
  { who: 'Joueur (exemple)', text: 'Témoignage d’exemple : remplacez ce texte par l’avis réel d’un joueur, avec l’accord de ses parents.' },
  { who: 'Parent d’élève (exemple)', text: 'Témoignage d’exemple : ce bloc accueille les retours des familles.' },
]

export const VALUES = [
  { t: 'Un encadrement de qualité', d: 'Des éducateurs attentifs à chaque enfant, sur et en dehors du terrain.' },
  { t: 'Une formation d’excellence', d: 'Une progression technique, tactique, physique et mentale, étape par étape.' },
  { t: 'Des valeurs fortes', d: 'Respect, discipline, solidarité : plus qu’une académie, une famille.' },
]

export const FACILITIES = [
  { t: 'Terrains de football', d: 'Surfaces d’entraînement et de match.' },
  { t: 'Vestiaires', d: 'Espaces pour se changer et se préparer.' },
  { t: 'Espaces d’entraînement', d: 'Zones techniques, plots, mini-buts, échelles de rythme.' },
  { t: 'Préparation physique', d: 'Renforcement, vitesse, prévention des blessures.' },
  { t: 'Équipements sportifs', d: 'Ballons, buts, matériel pédagogique.' },
  { t: 'Espace parents', d: 'Accueil des familles pendant les séances.' },
]
