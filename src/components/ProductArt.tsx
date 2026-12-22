import type { Product } from '../data/products'

// Illustrations vectorielles des produits (en attendant les photos réelles du client).
export function ProductArt({ art, color = '#ffffff', className = '' }: { art: Product['art']; color?: string; className?: string }) {
  const dark = ['#0a1d52', '#111111', '#2f5bd8'].includes(color)
  const accent = color === '#f26a1b' ? '#0a1d52' : '#f26a1b'
  const line = dark ? 'rgba(255,255,255,.25)' : 'rgba(6,18,53,.18)'
  const id = `g-${art}-${color.replace('#', '')}`
  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-label="Illustration du produit">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={color} />
          <stop offset="1" stopColor={color} stopOpacity=".78" />
        </linearGradient>
        <radialGradient id={`${id}-s`} cx=".5" cy=".5" r=".5"><stop offset="0" stopColor="#000" stopOpacity=".35" /><stop offset="1" stopColor="#000" stopOpacity="0" /></radialGradient>
      </defs>
      <ellipse cx="100" cy="182" rx="62" ry="8" fill={`url(#${id}-s)`} />
      {(art === 'jersey' || art === 'tee') && (
        <g>
          <path d="M70 30l-38 18 12 34 16-6v96h80V76l16 6 12-34-38-18c-4 12-14 18-30 18S74 42 70 30z" fill={`url(#${id})`} stroke={line} strokeWidth="2" />
          {art === 'jersey' && <>
            <path d="M70 30c4 12 14 18 30 18s26-6 30-18" fill="none" stroke={accent} strokeWidth="6" />
            <path d="M60 120l80-46v18l-80 46z" fill={accent} opacity=".9" />
            <path d="M60 146l80-46v8l-80 46z" fill={accent} opacity=".55" />
            <g transform="translate(112 58) scale(.38)"><circle cx="41" cy="12" r="7.5" fill="#2f5bd8" /><path d="M6 50c11-3 20-11 25-22 2.6-5.6 9-8 13.6-4.6-6.8 3.4-10 10-12.4 16.4C28.8 48.6 19 54.4 6 50z" fill="#2f5bd8" /><path d="M25 31c7 2.2 16 .4 25-8.6 3.4-3.4 8-4.4 10.6-2.2-5.6 8-13.6 14.8-25 16.8-4.4.8-8.2-1.4-10.6-6z" fill="#f26a1b" /></g>
          </>}
          {art === 'tee' && <path d="M70 30c4 12 14 18 30 18s26-6 30-18" fill="none" stroke={line} strokeWidth="4" />}
        </g>
      )}
      {art === 'tracksuit' && (
        <g>
          <path d="M72 22l-34 16 6 70 18-4 2-50 8 62h56l8-62 2 50 18 4 6-70-34-16c-4 10-12 14-28 14s-24-4-28-14z" fill={`url(#${id})`} stroke={line} strokeWidth="2" />
          <path d="M100 36v80" stroke="#e5b23a" strokeWidth="3" />
          <path d="M44 44l4 62M156 44l-4 62" stroke={accent} strokeWidth="4" />
          <path d="M78 118h44l4 62h-22l-4-44-4 44H74z" fill={`url(#${id})`} stroke={line} strokeWidth="2" />
        </g>
      )}
      {art === 'boot' && (
        <g transform="translate(0 20)">
          <path d="M28 96c0-20 10-40 26-46 10-4 20 0 28 8l26 22c10 8 26 10 44 12 18 2 26 10 26 22v6H28z" fill={`url(#${id})`} stroke={line} strokeWidth="2" />
          <path d="M60 64l40 36M52 76l36 30" stroke={dark ? '#fff' : '#0a1d52'} strokeWidth="3" opacity=".6" />
          <path d="M118 96c14 4 30 4 44 2" stroke={accent} strokeWidth="6" fill="none" />
          <rect x="28" y="120" width="150" height="10" rx="4" fill="#111318" />
          {[44, 70, 96, 122, 148, 166].map(x => <rect key={x} x={x} y="130" width="8" height="10" rx="2" fill="#e5b23a" />)}
        </g>
      )}
      {art === 'ball' && (
        <g>
          <circle cx="100" cy="96" r="70" fill="#f7f7f4" stroke={line} strokeWidth="2" />
          <path d="M100 66l28 20-10 33H82L72 86z" fill={color === '#ffffff' ? '#f26a1b' : color} />
          {[[100, 30, 0], [162, 76, 72], [140, 150, 144], [60, 150, 216], [38, 76, 288]].map(([x, y, r], i) => (
            <path key={i} d="M-14 -6l14 -10 14 10-5 16h-18z" transform={`translate(${x} ${y}) rotate(${r})`} fill={color === '#ffffff' ? '#0a1d52' : color} opacity=".85" />
          ))}
          <path d="M100 66V30M128 86l34-10M118 119l22 31M82 119l-22 31M72 86L38 76" stroke={line} strokeWidth="2" />
          <circle cx="76" cy="66" r="18" fill="#fff" opacity=".35" />
        </g>
      )}
      {art === 'sock' && (
        <g>
          <path d="M80 20h44v98c0 10 6 16 16 22 14 8 18 22 10 32-8 10-24 10-38 4l-34-16c-8-4-12-10-12-20V20z" fill={`url(#${id})`} stroke={line} strokeWidth="2" />
          <path d="M80 34h44M80 44h44" stroke={accent} strokeWidth="5" />
        </g>
      )}
      {art === 'shin' && (
        <g>
          <path d="M66 26c20-8 48-8 68 0 6 40 4 90-10 136-14 10-34 10-48 0-14-46-16-96-10-136z" fill={`url(#${id})`} stroke={line} strokeWidth="2" />
          <path d="M80 50c12-4 28-4 40 0M78 140c14 6 30 6 44 0" stroke="#f26a1b" strokeWidth="5" fill="none" />
          <path d="M100 60v70" stroke="#e5b23a" strokeWidth="3" />
        </g>
      )}
      {art === 'glove' && (
        <g>
          <path d="M60 170V96c0-8 4-12 10-12s10 4 10 12V44c0-8 5-12 11-12s11 4 11 12v-6c0-8 5-12 11-12s11 4 11 12v10c0-8 5-11 10-11s10 4 10 12v70l12-14c6-6 14-6 18 0 4 6 2 12-4 18l-30 36v12z" fill={`url(#${id})`} stroke={line} strokeWidth="2" />
          <rect x="58" y="150" width="84" height="24" rx="6" fill="#0a1d52" />
          <path d="M70 162h60" stroke="#e5b23a" strokeWidth="3" />
        </g>
      )}
      {art === 'bag' && (
        <g>
          <path d="M70 66c0-22 60-22 60 0" fill="none" stroke="#111318" strokeWidth="8" />
          <rect x="30" y="66" width="140" height="96" rx="26" fill={`url(#${id})`} stroke={line} strokeWidth="2" />
          <rect x="30" y="122" width="140" height="10" fill="#f26a1b" />
          <g transform="translate(84 80) scale(.5)"><circle cx="41" cy="12" r="7.5" fill="#2f5bd8" /><path d="M6 50c11-3 20-11 25-22 2.6-5.6 9-8 13.6-4.6-6.8 3.4-10 10-12.4 16.4C28.8 48.6 19 54.4 6 50z" fill="#fff" /><path d="M25 31c7 2.2 16 .4 25-8.6 3.4-3.4 8-4.4 10.6-2.2-5.6 8-13.6 14.8-25 16.8-4.4.8-8.2-1.4-10.6-6z" fill="#f26a1b" /></g>
        </g>
      )}
      {art === 'bottle' && (
        <g>
          <rect x="84" y="18" width="32" height="20" rx="6" fill="#111318" />
          <path d="M76 46c0-6 6-10 24-10s24 4 24 10v120c0 8-6 14-14 14H90c-8 0-14-6-14-14z" fill={`url(#${id})`} stroke={line} strokeWidth="2" />
          <path d="M76 90h48M76 130h48" stroke="rgba(255,255,255,.4)" strokeWidth="3" />
        </g>
      )}
    </svg>
  )
}

// Visuel produit : la vraie photo quand le coloris en a une, sinon le dessin vectoriel.
export function ProductVisual({ p, color, className = '', small = false }: { p: { art: Product['art']; colors: { name: string; hex: string; img?: string }[] }; color?: string; className?: string; small?: boolean }) {
  const c = p.colors.find(x => x.name === color) || p.colors[0]
  if (c?.img) return <img src={small ? c.img.replace('.jpg', '-sm.jpg') : c.img} alt="" loading="lazy" className={`object-contain ${className}`} />
  return <ProductArt art={p.art} color={c?.hex} className={className} />
}
