// Reprise vectorielle du logo YESPORT Academy (affiche officielle). À remplacer par le fichier source du client si disponible.
export function Mark({ className = 'h-10 w-10' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden>
      <circle cx="41" cy="12" r="7.5" fill="#2f5bd8" />
      <path d="M6 50c11-3 20-11 25-22 2.6-5.6 9-8 13.6-4.6-6.8 3.4-10 10-12.4 16.4C28.8 48.6 19 54.4 6 50z" fill="#2f5bd8" />
      <path d="M25 31c7 2.2 16 .4 25-8.6 3.4-3.4 8-4.4 10.6-2.2-5.6 8-13.6 14.8-25 16.8-4.4.8-8.2-1.4-10.6-6z" fill="#f26a1b" />
      <path d="M19 42c7 1 12.6 4.8 15.6 11.4-9-1-14.6-4.8-15.6-11.4z" fill="#f26a1b" />
      <path d="M8 40c5-1.6 9.6-.8 13 2.4-5.4 1.4-9.8.6-13-2.4z" fill="#f26a1b" opacity=".8" />
    </svg>
  )
}
export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <Mark className={compact ? 'h-8 w-8' : 'h-10 w-10'} />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.45rem] tracking-wide text-white">YESPORT</span>
        <span className="text-[0.6rem] font-extrabold tracking-[0.42em] text-orange">ACADEMY</span>
      </span>
    </span>
  )
}
