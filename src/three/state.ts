// États partagés scroll → scènes 3D (sans dépendance à three.js, pour ne pas alourdir le premier chargement).
export const heroState = { target: 0, value: 0 }
export const skillState = { target: 0, value: 0 }

export const CHAPTERS = [
  { at: 0, k: '01', t: 'Plus qu’une académie,', h: 'une famille.' },
  { at: 0.18, k: '02', t: 'La technique', h: 'balle au pied.' },
  { at: 0.44, k: '03', t: 'Le jeu', h: 'collectif.' },
  { at: 0.66, k: '04', t: 'L’instinct', h: 'du buteur.' },
  { at: 0.86, k: '05', t: 'Ton talent commence', h: 'ici.' },
]
