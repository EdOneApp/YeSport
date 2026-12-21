import * as THREE from 'three'

let ballTex: THREE.CanvasTexture | null = null
// Texture de ballon procédurale (12 pentagones orange + 20 hexagones blancs, coutures).
export function getBallTexture(accent = '#f26a1b') {
  if (ballTex) return ballTex
  const W = 512, H = 256
  const c = document.createElement('canvas'); c.width = W; c.height = H
  const ctx = c.getContext('2d')!
  const img = ctx.createImageData(W, H)
  const ico = new THREE.IcosahedronGeometry(1, 0)
  const pos = ico.getAttribute('position')
  const verts: THREE.Vector3[] = []
  for (let i = 0; i < pos.count; i++) {
    const v = new THREE.Vector3().fromBufferAttribute(pos, i).normalize()
    if (!verts.some(u => u.distanceTo(v) < 1e-3)) verts.push(v)
  }
  const faces: THREE.Vector3[] = []
  for (let i = 0; i < pos.count; i += 3) {
    faces.push(new THREE.Vector3().fromBufferAttribute(pos, i).add(new THREE.Vector3().fromBufferAttribute(pos, i + 1)).add(new THREE.Vector3().fromBufferAttribute(pos, i + 2)).normalize())
  }
  const centers = [...verts.map(v => ({ v, pent: true })), ...faces.map(v => ({ v, pent: false }))]
  const acc = new THREE.Color(accent)
  const d = new THREE.Vector3()
  for (let y = 0; y < H; y++) {
    const phi = (y / H) * Math.PI
    for (let x = 0; x < W; x++) {
      const th = (x / W) * Math.PI * 2
      d.set(-Math.cos(th) * Math.sin(phi), Math.cos(phi), Math.sin(th) * Math.sin(phi))
      let b1 = -2, b2 = -2, pent = false
      for (const cc of centers) {
        const dot = cc.v.dot(d)
        if (dot > b1) { b2 = b1; b1 = dot; pent = cc.pent } else if (dot > b2) b2 = dot
      }
      const seam = (b1 - b2) < 0.012
      const i = (y * W + x) * 4
      let r = 245, g = 245, bl = 242
      if (pent) { r = acc.r * 255; g = acc.g * 255; bl = acc.b * 255 }
      if (seam) { r = 30; g = 34; bl = 48 }
      img.data[i] = r; img.data[i + 1] = g; img.data[i + 2] = bl; img.data[i + 3] = 255
    }
  }
  ctx.putImageData(img, 0, 0)
  ballTex = new THREE.CanvasTexture(c)
  ballTex.colorSpace = THREE.SRGBColorSpace
  ballTex.anisotropy = 4
  return ballTex
}

let pitchTex: THREE.CanvasTexture | null = null
// Terrain 68 x 105 m : bandes de tonte et tracés réglementaires.
export function getPitchTexture() {
  if (pitchTex) return pitchTex
  const S = 12 // px par mètre
  const PW = 68, PL = 105, M = 6
  const W = (PW + M * 2) * S, H = (PL + M * 2) * S
  const c = document.createElement('canvas'); c.width = W; c.height = H
  const g = c.getContext('2d')!
  g.fillStyle = '#0f4a22'; g.fillRect(0, 0, W, H)
  const stripes = 14
  for (let i = 0; i < stripes; i++) {
    g.fillStyle = i % 2 ? '#13592a' : '#11522a'
    g.fillRect(0, M * S + (i * PL * S) / stripes, W, (PL * S) / stripes)
  }
  // léger bruit
  for (let i = 0; i < 9000; i++) {
    g.fillStyle = `rgba(0,0,0,${Math.random() * 0.06})`
    g.fillRect(Math.random() * W, Math.random() * H, 2, 2)
  }
  g.strokeStyle = 'rgba(255,255,255,0.92)'; g.lineWidth = 0.14 * S
  const X = (m: number) => (M + m) * S, Y = (m: number) => (M + m) * S
  g.strokeRect(X(0), Y(0), PW * S, PL * S)
  g.beginPath(); g.moveTo(X(0), Y(PL / 2)); g.lineTo(X(PW), Y(PL / 2)); g.stroke()
  g.beginPath(); g.arc(X(PW / 2), Y(PL / 2), 9.15 * S, 0, Math.PI * 2); g.stroke()
  g.fillStyle = '#fff'
  g.beginPath(); g.arc(X(PW / 2), Y(PL / 2), 0.3 * S, 0, Math.PI * 2); g.fill()
  for (const top of [true, false]) {
    const y0 = top ? 0 : PL, s = top ? 1 : -1
    g.strokeRect(X(PW / 2 - 20.16), Y(top ? 0 : PL - 16.5), 40.32 * S, 16.5 * S)
    g.strokeRect(X(PW / 2 - 9.16), Y(top ? 0 : PL - 5.5), 18.32 * S, 5.5 * S)
    g.beginPath(); g.arc(X(PW / 2), Y(y0 + s * 11), 0.3 * S, 0, Math.PI * 2); g.fill()
    g.beginPath()
    const a = Math.acos(5.5 / 9.15)
    if (top) g.arc(X(PW / 2), Y(11), 9.15 * S, Math.PI / 2 - a, Math.PI / 2 + a)
    else g.arc(X(PW / 2), Y(PL - 11), 9.15 * S, -Math.PI / 2 - a, -Math.PI / 2 + a)
    g.stroke()
  }
  for (const [cx, cy, st] of [[0, 0, 0], [PW, 0, Math.PI / 2], [PW, PL, Math.PI], [0, PL, -Math.PI / 2]] as const) {
    g.beginPath(); g.arc(X(cx), Y(cy), 1 * S, st, st + Math.PI / 2); g.stroke()
  }
  pitchTex = new THREE.CanvasTexture(c)
  pitchTex.colorSpace = THREE.SRGBColorSpace
  pitchTex.anisotropy = 8
  return pitchTex
}
