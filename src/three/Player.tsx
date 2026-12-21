import { useFrame } from '@react-three/fiber'
import { useMemo, useRef, type RefObject } from 'react'
import * as THREE from 'three'

export type PlayerPose = {
  x: number; z: number; rotY: number
  phase: number   // phase de course (avance avec la distance parcourue)
  speed: number   // 0 = arrêté, 1 = sprint
  kick?: number   // 0..1 geste de frappe de la jambe droite
  celebrate?: number // 0..1 bras levés
  dive?: number   // -1..1 plongeon du gardien
  y?: number
}

export type Kit = { shirt: string; trim: string; shorts: string; socks: string; skin?: string; boots?: string }

const cap = (r: number, l: number) => new THREE.CapsuleGeometry(r, l, 6, 12)

// Joueur 3D procédural articulé (hanches, genoux, épaules, coudes), animé par une fonction de pose.
export function Player({ kit, pose, shadows = true }: { kit: Kit; pose: (t: number) => PlayerPose; shadows?: boolean }) {
  const root = useRef<THREE.Group>(null!)
  const body = useRef<THREE.Group>(null!)
  const torso = useRef<THREE.Group>(null!)
  const hipL = useRef<THREE.Group>(null!), hipR = useRef<THREE.Group>(null!)
  const kneeL = useRef<THREE.Group>(null!), kneeR = useRef<THREE.Group>(null!)
  const shL = useRef<THREE.Group>(null!), shR = useRef<THREE.Group>(null!)
  const elL = useRef<THREE.Group>(null!), elR = useRef<THREE.Group>(null!)
  const head = useRef<THREE.Mesh>(null!)

  const m = useMemo(() => ({
    shirt: new THREE.MeshStandardMaterial({ color: kit.shirt, roughness: 0.55 }),
    trim: new THREE.MeshStandardMaterial({ color: kit.trim, roughness: 0.5 }),
    shorts: new THREE.MeshStandardMaterial({ color: kit.shorts, roughness: 0.6 }),
    socks: new THREE.MeshStandardMaterial({ color: kit.socks, roughness: 0.6 }),
    skin: new THREE.MeshStandardMaterial({ color: kit.skin || '#5a3420', roughness: 0.45 }),
    boots: new THREE.MeshStandardMaterial({ color: kit.boots || '#111318', roughness: 0.3, metalness: 0.2 }),
  }), [kit])
  const g = useMemo(() => ({
    torso: cap(0.2, 0.38), upper: cap(0.065, 0.2), fore: cap(0.055, 0.2), thigh: cap(0.085, 0.3), shin: cap(0.07, 0.3),
    head: new THREE.SphereGeometry(0.135, 20, 16), boot: new THREE.BoxGeometry(0.12, 0.08, 0.26), shorts: new THREE.CylinderGeometry(0.22, 0.25, 0.22, 16),
    collar: new THREE.TorusGeometry(0.1, 0.025, 8, 20), sleeve: new THREE.CylinderGeometry(0.08, 0.075, 0.14, 12), sock: new THREE.CylinderGeometry(0.078, 0.07, 0.26, 12),
    hair: new THREE.SphereGeometry(0.14, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2),
  }), [])

  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    const p = pose(t)
    root.current.position.set(p.x, p.y || 0, p.z)
    root.current.rotation.y = p.rotY
    const s = THREE.MathUtils.clamp(p.speed, 0, 1)
    const ph = p.phase
    const breath = Math.sin(t * 2) * 0.01
    const bob = Math.abs(Math.sin(ph)) * 0.06 * s
    body.current.position.y = 0.95 + bob + breath
    torso.current.rotation.x = 0.18 * s
    const swing = 0.85 * s
    let thL = Math.sin(ph) * swing
    let thR = -Math.sin(ph) * swing
    let knL = Math.max(0, Math.sin(ph + 1.2)) * 1.3 * s + 0.05
    let knR = Math.max(0, -Math.sin(ph + 1.2)) * 1.3 * s + 0.05
    const k = p.kick || 0
    if (k > 0) {
      // armé (0 → 0.45) puis frappe (0.45 → 0.75) puis accompagnement
      const wind = THREE.MathUtils.smoothstep(k, 0, 0.45)
      const strike = THREE.MathUtils.smoothstep(k, 0.45, 0.75)
      thR = THREE.MathUtils.lerp(thR, 0.9, wind)
      thR = THREE.MathUtils.lerp(thR, -1.35, strike)
      knR = THREE.MathUtils.lerp(knR, 1.6, wind)
      knR = THREE.MathUtils.lerp(knR, 0.1, strike)
      thL = THREE.MathUtils.lerp(thL, -0.15, wind)
      knL = THREE.MathUtils.lerp(knL, 0.25, wind)
      torso.current.rotation.x = THREE.MathUtils.lerp(0.18 * s, -0.25, strike)
    }
    hipL.current.rotation.x = thL; hipR.current.rotation.x = thR
    kneeL.current.rotation.x = knL; kneeR.current.rotation.x = knR
    let aL = -thL * 0.9, aR = -thR * 0.9
    let abL = 0.15, abR = -0.15
    const cel = p.celebrate || 0
    if (k > 0) { aL = THREE.MathUtils.lerp(aL, -1.2, THREE.MathUtils.smoothstep(k, 0, 0.6)); abL = 0.6 * k; abR = -0.5 * k }
    if (cel > 0) { aL = THREE.MathUtils.lerp(aL, -2.9, cel); aR = THREE.MathUtils.lerp(aR, -2.9, cel); abL = 0.35 * cel; abR = -0.35 * cel }
    shL.current.rotation.set(aL, 0, abL); shR.current.rotation.set(aR, 0, abR)
    elL.current.rotation.x = -0.5 - 0.6 * s; elR.current.rotation.x = -0.5 - 0.6 * s
    const dv = p.dive || 0
    body.current.rotation.z = -dv * 1.25
    body.current.position.x = dv * 0.6
    if (dv !== 0) { shL.current.rotation.set(-2.6 * Math.abs(dv), 0, 0.2); shR.current.rotation.set(-2.6 * Math.abs(dv), 0, -0.2) }
    head.current.rotation.y = Math.sin(t * 0.7) * 0.15 * (1 - s)
  })

  const sh = shadows
  const Leg = ({ side, hip, knee }: { side: 1 | -1; hip: RefObject<THREE.Group>; knee: RefObject<THREE.Group> }) => (
    <group ref={hip} position={[0.11 * side, 0, 0]}>
      <mesh geometry={g.thigh} material={m.skin} position={[0, -0.22, 0]} castShadow={sh} />
      <group ref={knee} position={[0, -0.45, 0]}>
        <mesh geometry={g.shin} material={m.skin} position={[0, -0.2, 0]} castShadow={sh} />
        <mesh geometry={g.sock} material={m.socks} position={[0, -0.26, 0]} castShadow={sh} />
        <mesh geometry={g.boot} material={m.boots} position={[0, -0.46, 0.05]} castShadow={sh} />
      </group>
    </group>
  )
  const Arm = ({ side, sh: shoulder, el }: { side: 1 | -1; sh: RefObject<THREE.Group>; el: RefObject<THREE.Group> }) => (
    <group ref={shoulder} position={[0.27 * side, 0.6, 0]}>
      <mesh geometry={g.sleeve} material={m.shirt} position={[0, -0.06, 0]} castShadow={sh} />
      <mesh geometry={g.upper} material={m.skin} position={[0, -0.16, 0]} castShadow={sh} />
      <group ref={el} position={[0, -0.3, 0]}>
        <mesh geometry={g.fore} material={m.skin} position={[0, -0.14, 0]} castShadow={sh} />
      </group>
    </group>
  )

  return (
    <group ref={root}>
      <group ref={body}>
        <mesh geometry={g.shorts} material={m.shorts} position={[0, 0.02, 0]} castShadow={sh} />
        <Leg side={1} hip={hipL} knee={kneeL} />
        <Leg side={-1} hip={hipR} knee={kneeR} />
        <group ref={torso}>
          <mesh geometry={g.torso} material={m.shirt} position={[0, 0.36, 0]} castShadow={sh} />
          <mesh geometry={g.collar} material={m.trim} position={[0, 0.66, 0]} rotation={[Math.PI / 2, 0, 0]} />
          <mesh material={m.trim} position={[0.06, 0.42, 0.195]} rotation={[0, 0, -0.7]}>
            <boxGeometry args={[0.32, 0.05, 0.02]} />
          </mesh>
          <mesh material={m.trim} position={[-0.08, 0.3, 0.19]} rotation={[0, 0, -0.7]}>
            <boxGeometry args={[0.22, 0.035, 0.02]} />
          </mesh>
          <Arm side={1} sh={shL} el={elL} />
          <Arm side={-1} sh={shR} el={elR} />
          <mesh ref={head} geometry={g.head} material={m.skin} position={[0, 0.84, 0.01]} castShadow={sh}>
            <mesh geometry={g.hair} position={[0, 0.02, -0.005]}>
              <meshStandardMaterial color="#120a06" roughness={0.9} />
            </mesh>
          </mesh>
        </group>
      </group>
    </group>
  )
}

export const KITS: Record<string, Kit> = {
  home: { shirt: '#f4f4f2', trim: '#f26a1b', shorts: '#f4f4f2', socks: '#f26a1b', boots: '#f26a1b' },
  away: { shirt: '#0a1d52', trim: '#e5b23a', shorts: '#0a1d52', socks: '#0a1d52' },
  keeper: { shirt: '#e5b23a', trim: '#0a1d52', shorts: '#111318', socks: '#e5b23a' },
}
