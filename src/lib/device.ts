// Choisit un niveau de qualité 3D selon l'appareil, pour garder la fluidité sur mobile.
export type Quality = 'high' | 'medium' | 'low' | 'off'

export function detectQuality(): Quality {
  if (typeof window === 'undefined') return 'medium'
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduced) return 'off'
  let webgl = false
  try {
    const c = document.createElement('canvas')
    webgl = !!(c.getContext('webgl2') || c.getContext('webgl'))
  } catch { webgl = false }
  if (!webgl) return 'off'
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } }
  if (nav.connection?.saveData) return 'low'
  const cores = nav.hardwareConcurrency || 4
  const mem = nav.deviceMemory || 4
  const small = window.innerWidth < 768
  if (cores <= 4 || mem <= 2) return 'low'
  if (small) return 'medium'
  return 'high'
}

export const isTouch = () => typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches
