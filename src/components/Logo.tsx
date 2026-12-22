// Logo officiel YESPORT Academy, fourni par le client (public/media/logo).
const BASE = import.meta.env.BASE_URL
export const media = (p: string) => `${BASE}media/${p}`

export function Mark({ className = 'h-10 w-10' }: { className?: string }) {
  return <img src={`${BASE}favicon.png`} alt="" className={`${className} object-contain`} aria-hidden />
}
export function Logo({ compact = false, variant = 'academy' }: { compact?: boolean; variant?: 'academy' | 'move' | 'plain' }) {
  const file = variant === 'move' ? 'yesport-move-to-change.png' : variant === 'plain' ? 'yesport.png' : 'yesport-academy.png'
  return (
    <img src={media(`logo/${file}`)} alt="YESPORT Academy" width={520} height={424}
      className={`w-auto transition-all duration-500 ${compact ? 'h-11' : 'h-14 sm:h-16'}`} />
  )
}
