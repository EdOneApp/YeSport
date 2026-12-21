import * as THREE from 'three'
import type { PlayerPose } from './Player'

export { heroState } from './state'

type Key = [number, number, number] // [progression, x, z]
export function track(keys: Key[], stride = 1.9) {
  const cum: number[] = [0]
  for (let i = 1; i < keys.length; i++) cum.push(cum[i - 1] + Math.hypot(keys[i][1] - keys[i - 1][1], keys[i][2] - keys[i - 1][2]))
  let lastRot = Math.atan2(keys[1][1] - keys[0][1], keys[1][2] - keys[0][2])
  return (p: number) => {
    let i = 0
    while (i < keys.length - 2 && p > keys[i + 1][0]) i++
    const [p0, x0, z0] = keys[i], [p1, x1, z1] = keys[i + 1]
    const u = THREE.MathUtils.clamp((p - p0) / Math.max(1e-6, p1 - p0), 0, 1)
    const len = Math.hypot(x1 - x0, z1 - z0)
    const x = x0 + (x1 - x0) * u, z = z0 + (z1 - z0) * u
    const moving = len > 0.05 && u > 0 && u < 1
    if (len > 0.05) lastRot = Math.atan2(x1 - x0, z1 - z0)
    const rate = len / Math.max(1e-6, p1 - p0) // mètres par unité de progression
    const speed = moving ? THREE.MathUtils.clamp(rate / 90, 0.35, 1) : 0
    return { x, z, rotY: lastRot, phase: (cum[i] + len * u) * stride, speed }
  }
}

const sm = THREE.MathUtils.smoothstep
export const A = track([[0, -9, 4], [0.45, -4, 30], [0.62, -2, 34], [1, -1.5, 36]])
export const B = track([[0, 9, 26], [0.4, 8, 29], [0.55, 6, 36], [0.72, 3, 41], [0.8, 3.4, 42.4], [0.92, 9, 46], [1, 10, 47]])
export const C = track([[0, -6, 1], [0.45, -2, 26.5], [0.72, 2.5, 38], [1, 3, 39]])
export const D = track([[0, 3, 34], [0.55, 4, 38], [0.72, 4.4, 40], [1, 4.4, 40.5]])

export function poseA(p: number, t: number): PlayerPose {
  const s = A(p)
  return { ...s, speed: s.speed || 0.05 * Math.sin(t), celebrate: sm(p, 0.84, 0.92) }
}
export function poseB(p: number): PlayerPose {
  const s = B(p)
  const kick = p > 0.715 && p < 0.8 ? (p - 0.715) / 0.075 : 0
  return { ...s, rotY: p > 0.7 && p < 0.8 ? 0.15 : s.rotY, speed: kick ? 0.1 : s.speed, kick, celebrate: sm(p, 0.86, 0.94), y: p > 0.9 ? Math.abs(Math.sin((p - 0.9) * 60)) * 0.25 : 0 }
}
export function poseC(p: number): PlayerPose { return { ...C(p) } }
export function poseD(p: number): PlayerPose {
  const s = D(p)
  return { ...s, rotY: p > 0.55 ? Math.PI + 0.6 : s.rotY }
}
export function poseKeeper(p: number, t: number): PlayerPose {
  const shuffle = Math.sin(t * 1.4) * 0.6 * (1 - sm(p, 0.6, 0.7))
  const dive = sm(p, 0.75, 0.81)
  return { x: shuffle + dive * 0.8, z: 51.6, rotY: Math.PI, phase: t * 4, speed: 0.15 * (1 - dive), dive: dive }
}

const R = 0.11
const tmp = new THREE.Vector3()
export function ballPosition(p: number, out: THREE.Vector3) {
  const foot = (s: ReturnType<typeof A>, off: number) =>
    tmp.set(s.x + Math.sin(s.rotY) * off, R, s.z + Math.cos(s.rotY) * off)
  if (p < 0.45) {
    const s = A(p)
    return out.copy(foot(s, 0.55 + 0.3 * Math.abs(Math.sin(s.phase * 0.5))))
  }
  if (p < 0.55) {
    const u = (p - 0.45) / 0.1
    const a = foot(A(0.45), 0.6).clone(), b = foot(B(0.55), 0.5).clone()
    out.lerpVectors(a, b, u); out.y = R + Math.sin(Math.PI * u) * 0.9
    return out
  }
  if (p < 0.745) {
    const s = B(Math.min(p, 0.72))
    return out.copy(foot(s, 0.5 + (p < 0.72 ? 0.25 * Math.abs(Math.sin(s.phase * 0.5)) : 0.1)))
  }
  const start = foot(B(0.72), 0.6).clone()
  if (p < 0.82) {
    const u = sm(p, 0.745, 0.82)
    const end = new THREE.Vector3(2.4, 1.75, 52.4)
    out.lerpVectors(start, end, u); out.y += Math.sin(Math.PI * u) * 0.8
    return out
  }
  const u = sm(p, 0.82, 0.9)
  return out.set(2.4 + 0.1 * u, THREE.MathUtils.lerp(1.75, R, u * u), THREE.MathUtils.lerp(52.4, 53.7, u))
}

// Trajet de caméra (« scroll scrubbing ») : position et cible par étape.
const CAM: [number, [number, number, number], [number, number, number]][] = [
  [0.0, [0, 34, -14], [0, 0, 18]],
  [0.12, [-22, 9, 2], [-7, 1, 14]],
  [0.3, [-14, 2.4, 19], [-5, 1.1, 25]],
  [0.45, [-9, 2.8, 24], [-1, 1, 32]],
  [0.58, [13, 3.2, 30], [5, 1, 37]],
  [0.72, [7.5, 1.8, 35], [3, 1.3, 43]],
  [0.82, [8, 3, 44.5], [1.5, 1.4, 52]],
  [1.0, [0, 4.5, 63], [2, 1.2, 44]],
]
const camCurve = new THREE.CatmullRomCurve3(CAM.map(k => new THREE.Vector3(...k[1])), false, 'centripetal')
const lookCurve = new THREE.CatmullRomCurve3(CAM.map(k => new THREE.Vector3(...k[2])), false, 'centripetal')
export function cameraAt(p: number, pos: THREE.Vector3, look: THREE.Vector3) {
  // convertit la progression en paramètre de courbe (segments non uniformes)
  let i = 0
  while (i < CAM.length - 2 && p > CAM[i + 1][0]) i++
  const u = THREE.MathUtils.clamp((p - CAM[i][0]) / (CAM[i + 1][0] - CAM[i][0]), 0, 1)
  const e = u * u * (3 - 2 * u)
  const t = (i + e) / (CAM.length - 1)
  camCurve.getPoint(t, pos); lookCurve.getPoint(t, look)
}

