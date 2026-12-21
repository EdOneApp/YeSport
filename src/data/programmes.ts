// Catégories et programmes : structure d'exemple, à valider avec l'encadrement technique de YESPORT.
export type Programme = {
  slug: string; name: string; ages: string; tagline: string; color: string
  objectifs: string[]; entrainement: string[]; competences: string[]
  encadrement: string; admission: string[]; calendrier: string
}

export const PROGRAMMES: Programme[] = [
  {
    slug: 'eveil', name: 'Éveil', ages: '5 – 7 ans', tagline: 'Le plaisir du ballon avant tout', color: '#e5b23a',
    objectifs: ['Découvrir le football par le jeu', 'Développer la coordination et l’équilibre', 'Apprendre à jouer ensemble'],
    entrainement: ['Jeux de motricité avec ballon', 'Ateliers de conduite de balle', 'Petits matchs à effectif réduit'],
    competences: ['Coordination', 'Maîtrise du ballon', 'Écoute', 'Esprit d’équipe'],
    encadrement: 'Éducateurs dédiés aux tout-petits, petits groupes.',
    admission: ['Avoir 5 ans révolus', 'Certificat médical d’aptitude', 'Autorisation parentale'],
    calendrier: 'Séances hebdomadaires, jours et horaires à confirmer.',
  },
  {
    slug: 'pre-formation', name: 'Pré-formation', ages: '8 – 11 ans', tagline: 'Les bases techniques solides', color: '#ff8a3d',
    objectifs: ['Maîtriser les gestes techniques de base', 'Comprendre les principes de jeu', 'Prendre goût à l’effort'],
    entrainement: ['Technique individuelle (passes, contrôles, dribbles)', 'Jeux réduits et oppositions', 'Préparation physique adaptée à l’âge'],
    competences: ['Passe & contrôle', 'Dribble', 'Placement', 'Fair-play'],
    encadrement: 'Éducateurs diplômés, suivi individuel de progression.',
    admission: ['Séance d’évaluation', 'Certificat médical d’aptitude', 'Autorisation parentale'],
    calendrier: 'Plusieurs séances par semaine, calendrier à confirmer.',
  },
  {
    slug: 'formation', name: 'Formation', ages: '12 – 15 ans', tagline: 'La tactique et l’exigence', color: '#f26a1b',
    objectifs: ['Approfondir la technique sous pression', 'Acquérir une culture tactique', 'Développer la condition physique'],
    entrainement: ['Séances techniques et tactiques par poste', 'Préparation athlétique', 'Matchs et tournois'],
    competences: ['Lecture du jeu', 'Animation offensive et défensive', 'Endurance', 'Mental de compétiteur'],
    encadrement: 'Entraîneurs et préparateur physique, analyse vidéo.',
    admission: ['Détection / journée d’essai', 'Certificat médical d’aptitude', 'Autorisation parentale'],
    calendrier: 'Entraînements en semaine et compétitions le week-end, à confirmer.',
  },
  {
    slug: 'elite', name: 'Élite', ages: '16 – 18 ans', tagline: 'Préparer le haut niveau', color: '#2f5bd8',
    objectifs: ['Atteindre un niveau de performance compétitif', 'Préparer les passerelles vers les clubs', 'Construire un projet de joueur'],
    entrainement: ['Charge d’entraînement de haut niveau', 'Spécificités par poste', 'Suivi de performance et récupération'],
    competences: ['Intensité', 'Intelligence tactique', 'Leadership', 'Hygiène de vie'],
    encadrement: 'Staff technique complet, suivi scolaire et sportif.',
    admission: ['Sélection sur évaluation', 'Certificat médical d’aptitude', 'Autorisation parentale'],
    calendrier: 'Programme intensif sur toute la saison, à confirmer.',
  },
]
