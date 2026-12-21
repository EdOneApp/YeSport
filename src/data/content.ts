// Contenus éditoriaux D'EXEMPLE (actualités, talents, staff, témoignages) : à remplacer par les vrais contenus du client.
export const NEWS = [
  { id: 'offre-noel', cat: 'Annonce officielle', date: 'Décembre 2026', title: 'Offre spéciale cadeaux de Noël : les inscriptions sont ouvertes', excerpt: 'Inscription à 100 000 FCFA puis 35 000 FCFA par mois. Offrez à votre enfant une saison de football encadrée.', real: true },
  { id: 'tournoi', cat: 'Tournoi', date: 'À venir', title: '[Exemple] Tournoi inter-catégories de fin d’année', excerpt: 'Texte d’exemple : présentez ici le prochain tournoi, ses dates et le lieu.' },
  { id: 'resultats', cat: 'Résultats', date: 'À venir', title: '[Exemple] Résultats du week-end', excerpt: 'Texte d’exemple : scores et faits marquants des rencontres de chaque catégorie.' },
  { id: 'interview', cat: 'Interview', date: 'À venir', title: '[Exemple] Rencontre avec le directeur technique', excerpt: 'Texte d’exemple : la vision de la formation chez YESPORT.' },
  { id: 'stage', cat: 'Événement', date: 'À venir', title: '[Exemple] Stage de vacances', excerpt: 'Texte d’exemple : programme, dates et modalités du stage.' },
  { id: 'video', cat: 'Vidéo', date: 'À venir', title: '[Exemple] Les coulisses d’une séance', excerpt: 'Texte d’exemple : une vidéo de la chaîne YouTube YESPORT ACADEMY.' },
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
