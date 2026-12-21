import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { useEffect, useRef, useState, type RefObject } from 'react'

gsap.registerPlugin(ScrollTrigger)
export { gsap, ScrollTrigger }

let lenis: Lenis | null = null
export function initSmoothScroll() {
  if (lenis || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return lenis
  lenis = new Lenis({ duration: 1.15, smoothWheel: true, wheelMultiplier: 0.95 })
  lenis.on('scroll', ScrollTrigger.update)
  gsap.ticker.add(time => lenis?.raf(time * 1000))
  gsap.ticker.lagSmoothing(0)
  return lenis
}
export const getLenis = () => lenis
export function scrollToTop() {
  if (lenis) lenis.scrollTo(0, { immediate: true })
  else window.scrollTo(0, 0)
}

// Progression du scroll (0..1) d'une section vers un objet partagé lu par la scène 3D.
export function useScrollProgress(ref: RefObject<HTMLElement | null>, state: { target: number }, opts?: { start?: string; end?: string; onUpdate?: (p: number) => void }) {
  useEffect(() => {
    if (!ref.current) return
    const st = ScrollTrigger.create({
      trigger: ref.current, start: opts?.start || 'top top', end: opts?.end || 'bottom bottom',
      onUpdate: self => { state.target = self.progress; opts?.onUpdate?.(self.progress) },
    })
    return () => st.kill()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
}

// Vrai quand l'élément est à l'écran (pour mettre la 3D en pause hors champ).
export function useInView<T extends HTMLElement>(margin = '200px') {
  const ref = useRef<T>(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    if (!ref.current) return
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { rootMargin: margin })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [margin])
  return [ref, inView] as const
}
