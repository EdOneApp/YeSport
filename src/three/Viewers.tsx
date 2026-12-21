import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Html, OrbitControls } from '@react-three/drei'
import { useRef, useState } from 'react'
import * as THREE from 'three'
import { KITS, Player, type PlayerPose } from './Player'
import { Ball, Goal, Pitch, Stands } from './Stadium'
import { skillState } from './state'

// Ballon 3D interactif (fiche produit, accueil) : glisser pour tourner.
export function BallViewer({ active = true, accent }: { active?: boolean; accent?: string }) {
  return (
    <Canvas dpr={[1, 1.75]} frameloop={active ? 'always' : 'never'} camera={{ position: [0, 0, 3.2], fov: 40 }}>
      <ambientLight intensity={0.5} />
      <directionalLight position={[3, 4, 5]} intensity={2.4} />
      <pointLight position={[-4, -2, 2]} intensity={18} color={accent || '#f26a1b'} />
      <pointLight position={[4, 1, -3]} intensity={14} color="#2f5bd8" />
      <Float speed={2} rotationIntensity={0.6} floatIntensity={0.8}>
        <Ball r={1} />
      </Float>
      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={2.2} />
    </Canvas>
  )
}

// Geste technique piloté par le scroll : course d'élan, frappe, ballon qui part.
function SkillRig() {
  const ball = useRef<THREE.Group>(null!)
  useFrame((st, dt) => {
    skillState.value = THREE.MathUtils.damp(skillState.value, skillState.target, 6, Math.min(dt, 0.1))
    const p = skillState.value
    const cam = st.camera
    const a = -0.9 + p * 1.6
    cam.position.set(Math.sin(a) * 5.2, 1.6 + p * 0.6, Math.cos(a) * 5.2 - 0.5)
    cam.lookAt(0, 0.9, 0.6)
    const flight = THREE.MathUtils.smoothstep(p, 0.62, 1)
    ball.current.position.set(0.12, 0.11 + Math.sin(Math.PI * Math.min(flight, 1)) * 2.2 + flight * 0.6, 0.7 + flight * 14)
    ball.current.rotation.x += flight > 0 ? 0.3 : 0
  })
  return <Ball ref={ball} />
}
function skillPose(): PlayerPose {
  const p = skillState.value
  const run = THREE.MathUtils.clamp(p / 0.4, 0, 1)
  const z = -3 + run * 2.75
  const kick = p > 0.4 ? Math.min(1, (p - 0.4) / 0.35) : 0
  return { x: -0.05, z, rotY: 0, phase: run * 9, speed: kick ? 0.05 : 0.9 * (run < 1 ? 1 : 0), kick }
}
export function SkillScene({ active }: { active: boolean }) {
  return (
    <Canvas dpr={[1, 1.75]} frameloop={active ? 'always' : 'never'} shadows camera={{ fov: 40, position: [0, 1.6, 5] }}>
      <color attach="background" args={['#040b24']} />
      <fog attach="fog" args={['#040b24', 6, 22]} />
      <ambientLight intensity={0.25} />
      <spotLight position={[0, 9, 2]} angle={0.45} penumbra={0.8} intensity={260} castShadow color="#fff1dc" />
      <pointLight position={[-4, 2, -2]} intensity={30} color="#f26a1b" />
      <pointLight position={[4, 2, 3]} intensity={24} color="#2f5bd8" />
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[9, 64]} />
        <meshStandardMaterial color="#0f4a22" roughness={0.9} />
      </mesh>
      <Player kit={KITS.home} pose={skillPose} />
      <SkillRig />
    </Canvas>
  )
}

// Visite 3D des installations : terrain, buts, joueurs à l'échauffement et points d'intérêt.
const SPOTS = [
  { p: [0, 0.2, 0] as const, t: 'Terrain principal', d: 'Rond central, surface de jeu' },
  { p: [0, 2.8, 50] as const, t: 'Buts réglementaires', d: 'Travail de finition et gardiens' },
  { p: [-30, 0.5, -30] as const, t: 'Zone technique', d: 'Ateliers, plots et échelles' },
  { p: [30, 0.5, 25] as const, t: 'Préparation physique', d: 'Vitesse et renforcement' },
]
function drill(i: number): (t: number) => PlayerPose {
  return t => {
    const a = t * 0.35 + i * (Math.PI / 3)
    const r = 6 + (i % 2) * 2
    return { x: Math.cos(a) * r - 4, z: Math.sin(a) * r + 6, rotY: -a, phase: t * 7, speed: 0.75 }
  }
}
export function FacilityScene({ active }: { active: boolean }) {
  const [hover, setHover] = useState<number | null>(null)
  return (
    <Canvas dpr={[1, 1.5]} frameloop={active ? 'always' : 'never'} camera={{ fov: 45, position: [55, 38, 60] }}>
      <color attach="background" args={['#040b24']} />
      <fog attach="fog" args={['#040b24', 60, 190]} />
      <hemisphereLight args={['#9db4ff', '#0b2a12', 0.7]} />
      <directionalLight position={[-20, 40, 20]} intensity={2} />
      <Pitch receiveShadow={false} />
      <Goal z={52.5} /><Goal z={-52.5} flip />
      <Stands density={0.6} />
      {[0, 1, 2, 3, 4, 5].map(i => <Player key={i} kit={i % 2 ? KITS.away : KITS.home} pose={drill(i)} shadows={false} />)}
      {SPOTS.map((s, i) => (
        <Html key={i} position={s.p as unknown as [number, number, number]} center distanceFactor={60} zIndexRange={[20, 0]}>
          <button
            onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)} onFocus={() => setHover(i)} onBlur={() => setHover(null)}
            className="group relative flex items-center gap-2 whitespace-nowrap"
          >
            <span className="relative flex h-5 w-5 items-center justify-center">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-orange opacity-60" />
              <span className="relative inline-flex h-3 w-3 rounded-full bg-orange ring-2 ring-white" />
            </span>
            <span className={`glass rounded-full px-3 py-1 text-xs font-semibold transition ${hover === i ? 'opacity-100' : 'opacity-80'}`}>
              {s.t}{hover === i && <span className="ml-2 font-normal text-white/70">· {s.d}</span>}
            </span>
          </button>
        </Html>
      ))}
      <OrbitControls enablePan={false} minDistance={25} maxDistance={120} maxPolarAngle={Math.PI / 2.3} autoRotate autoRotateSpeed={0.5} target={[0, 0, 0]} />
    </Canvas>
  )
}
