// Contenus réels repris des affiches officielles YESPORT (décembre 2026).
export const BELGIQUE = {
  title: 'Stage international football Belgique',
  date: '30 juillet 2027',
  duree: '14 jours',
  ages: '7 à 15 ans',
  partenaire: 'Golden Foot Academy Belgique',
  voyage: 'KDR Voyage Tourisme, partenaire de voyage',
  inclus: [
    { t: 'Hébergement', d: 'Résidence ou hôtel partenaire sécurisé.' },
    { t: 'Pension complète', d: 'Petit-déjeuner, déjeuner et dîner tous les jours.' },
    { t: 'Entraînements', d: 'Séances encadrées par les coachs de Golden Foot Academy.' },
    { t: 'Matchs amicaux', d: 'Rencontres avec des clubs locaux.' },
    { t: 'Visite du RSC Anderlecht', d: 'Découverte du club et de ses installations.' },
    { t: 'Découverte de la Belgique', d: 'Visites culturelles et touristiques.' },
    { t: 'Séances de détection', d: 'Évaluations par des entraîneurs et des professionnels du football.' },
    { t: 'Transport local', d: 'Déplacements collectifs pour toutes les activités.' },
    { t: 'Équipement sportif', d: 'Maillot, short, chaussettes, survêtement.' },
    { t: 'Assurance', d: 'Couverture pendant la période du stage, selon la police souscrite.' },
  ],
  avion: 'Billet d’avion en option avec Royal Air Maroc : 750 € ou 900 € selon la saison, parfois moins selon les dates et les places disponibles.',
}

export const DOCUMENTS = [
  { t: 'Déclaration de consentement parental originale', d: 'Autorisation de sortie du territoire, rédigée et signée par les deux parents ou le tuteur légal, légalisée à la mairie. Elle précise le motif sportif, les dates du voyage et la responsabilité des encadrants.' },
  { t: 'Copie des pièces d’identité des deux parents', d: 'CNI ou passeport du père et de la mère, avec les mêmes signatures que sur l’autorisation.' },
  { t: 'Extrait d’acte de naissance complet', d: 'Pour prouver le lien de filiation entre les parents et le jeune joueur.' },
  { t: 'Preuve de scolarité', d: 'Certificat de scolarité récent ou carte d’élève, et une autorisation d’absence si le voyage tombe pendant les cours.' },
  { t: 'Justificatifs de ressources des parents', d: 'Les 3 derniers bulletins de salaire, les 3 derniers relevés bancaires ou tout document prouvant une activité économique.' },
]

export type Month = { m: string; y: string; formation: string[]; sorties: string; voyage?: string; highlight?: boolean }
export const PROGRAMME_ANNUEL: Month[] = [
  { m: 'Octobre', y: '2026', formation: ['Intensification de la formation', 'Visite d’Emmanuel Eboué, ancien international ivoirien invité', 'Évaluations par catégorie'], sorties: 'Entraînements et matchs internes entre académies' },
  { m: 'Novembre', y: '2026', formation: ['Formation spéciale avec le coach national des U20 des Éléphants', 'Séances techniques et tactiques'], sorties: 'Échanges avec le coach des U20 à la DTN de Bingerville', voyage: 'Sortie par car à la Direction technique nationale, Bingerville' },
  { m: 'Décembre', y: '2026', formation: ['Tournoi de fin d’année', 'Renforcement technique', 'Activités éducatives'], sorties: 'Terrain conventionnel, match inter-académie et détection', voyage: 'Voyage par car à Bouaké : matchs, détection et immersion', highlight: true },
  { m: 'Janvier', y: '2027', formation: ['Reprise et évaluations', 'Plan de progression par catégorie'], sorties: 'Terrain conventionnel, match inter-académie et détection' },
  { m: 'Février', y: '2027', formation: ['Formation et compétition', 'Préparation aux compétitions', 'Suivi individuel'], sorties: 'Terrain conventionnel, match inter-académie et détection' },
  { m: 'Mars', y: '2027', formation: ['Intensification de la formation', 'Présence d’un international ivoirien, invité spécial'], sorties: 'Entraînements et matchs internes' },
  { m: 'Avril', y: '2027', formation: ['Programme spécial Pâques', 'Stages, entraînements et matchs'], sorties: 'Matchs amicaux pour les non-partants', voyage: 'Voyage à Yamoussoukro : entraînements, matchs et découverte de la région', highlight: true },
  { m: 'Mai', y: '2027', formation: ['Intensification de la formation', 'Présence d’un international ivoirien, invité spécial'], sorties: 'Entraînements et matchs internes' },
  { m: 'Juin', y: '2027', formation: ['Préparation et consolidation', 'Suivi des performances'], sorties: 'Entraînements et matchs internes' },
  { m: 'Juillet', y: '2027', formation: ['Préparation du stage international', 'Plan de compétition'], sorties: 'Matchs de préparation entre académies', voyage: 'Voyage en Belgique le 30 juillet, 14 jours, de 7 à 15 ans', highlight: true },
  { m: 'Août', y: '2027', formation: ['Programme vacances YESPORT', 'Bilan de la saison', 'Préparation de la nouvelle saison'], sorties: 'Tournois de vacances, matchs et détection' },
  { m: 'Décembre', y: '2027', formation: ['Voyage international au Maroc', 'Immersion culturelle', 'Évaluations et détection'], sorties: 'Matchs amicaux et visites de structures de formation', voyage: 'Voyage au Maroc : entraînements, matchs, visites de clubs, de 7 à 15 ans', highlight: true },
]
export const PILLIERS = ['Formation', 'Compétition', 'Expérience', 'Ouverture', 'Développement']
export const VALEURS = ['Discipline', 'Respect', 'Ambition', 'Réussite']

export const TALENTS_COMMUNE = {
  title: 'YESPORT Talents de ma commune',
  sub: 'Programme territorial de jeunesse, de citoyenneté et de valorisation des talents',
  resume: 'Un partenariat entre les collectivités territoriales, les familles et YESPORT, qui utilise le sport pour l’éducation, la citoyenneté et les opportunités des jeunes de 7 à 17 ans.',
  chiffres: [
    { v: '50', l: 'jeunes', d: 'encadrés chaque année' },
    { v: '7 à 17', l: 'ans', d: 'garçons et filles' },
    { v: '9 M', l: 'FCFA', d: 'investissement annuel de la collectivité' },
    { v: '1', l: 'programme', d: 'éducation, citoyenneté, talents' },
  ],
  objectifs: [
    { t: 'Former', d: 'Un encadrement sportif de qualité.' },
    { t: 'Éduquer', d: 'Soutenir la réussite scolaire.' },
    { t: 'Citoyenneté', d: 'Former des citoyens responsables et engagés.' },
    { t: 'Révéler', d: 'Détecter et valoriser les talents.' },
    { t: 'Rayonner', d: 'Faire briller la commune au-delà des frontières.' },
  ],
  slogan: 'Notre jeunesse. Notre fierté. Notre avenir.',
}
