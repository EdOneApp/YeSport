import { forwardRef, useMemo } from 'react'
import type { ThreeElements } from '@react-three/fiber'
import * as THREE from 'three'
import { getBallTexture, getPitchTexture } from './textures'

export function Pitch({ receiveShadow = true }: { receiveShadow?: boolean }) {
  const tex = useMemo(() => getPitchTexture(), [])
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow={receiveShadow}>
        <planeGeometry args={[80, 117]} />
        <meshStandardMaterial map={tex} roughness={0.95} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]}>
        <planeGeometry args={[260, 300]} />
        <meshStandardMaterial color="#071026" roughness={1} />
      </mesh>
    </group>
  )
}

export function Goal({ z, flip = false }: { z: number; flip?: boolean }) {
  const W = 7.32, H = 2.44, D = 2
  const post = useMemo(() => new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.3, metalness: 0.3 }), [])
  const net = useMemo(() => new THREE.MeshBasicMaterial({ color: '#ffffff', wireframe: true, transparent: true, opacity: 0.28 }), [])
  const s = flip ? -1 : 1
  return (
    <group position={[0, 0, z]}>
      <mesh material={post} position={[-W / 2, H / 2, 0]}><cylinderGeometry args={[0.06, 0.06, H, 10]} /></mesh>
      <mesh material={post} position={[W / 2, H / 2, 0]}><cylinderGeometry args={[0.06, 0.06, H, 10]} /></mesh>
      <mesh material={post} position={[0, H, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.06, 0.06, W + 0.12, 10]} /></mesh>
      <mesh material={net} position={[0, H / 2, s * D]}><planeGeometry args={[W, H, 24, 8]} /></mesh>
      <mesh material={net} position={[0, H, s * D / 2]} rotation={[Math.PI / 2, 0, 0]}><planeGeometry args={[W, D, 24, 6]} /></mesh>
      <mesh material={net} position={[-W / 2, H / 2, s * D / 2]} rotation={[0, Math.PI / 2, 0]}><planeGeometry args={[D, H, 6, 8]} /></mesh>
      <mesh material={net} position={[W / 2, H / 2, s * D / 2]} rotation={[0, Math.PI / 2, 0]}><planeGeometry args={[D, H, 6, 8]} /></mesh>
    </group>
  )
}

// Tribunes stylisées : gradins sombres, spots de lumière et « flashs » du public.
export function Stands({ density = 1 }: { density?: number }) {
  const { positions, colors } = useMemo(() => {
    const n = Math.floor(2600 * density)
    const pos = new Float32Array(n * 3), col = new Float32Array(n * 3)
    const palette = [new THREE.Color('#f26a1b'), new THREE.Color('#ffffff'), new THREE.Color('#2f5bd8'), new THREE.Color('#e5b23a')]
    for (let i = 0; i < n; i++) {
      const side = i % 4
      const along = (Math.random() - 0.5)
      const up = Math.random()
      let x = 0, z = 0
      const y = 2 + up * 16
      const back = 4 + up * 18
      if (side === 0) { x = -40 - back; z = along * 120 }
      else if (side === 1) { x = 40 + back; z = along * 120 }
      else if (side === 2) { z = -60 - back; x = along * 90 }
      else { z = 60 + back; x = along * 90 }
      pos.set([x, y, z], i * 3)
      const c = palette[Math.floor(Math.random() * palette.length)].clone().multiplyScalar(0.4 + Math.random() * 0.8)
      col.set([c.r, c.g, c.b], i * 3)
    }
    return { positions: pos, colors: col }
  }, [density])
  const ring = useMemo(() => new THREE.MeshStandardMaterial({ color: '#0b1640', roughness: 0.9 }), [])
  return (
    <group>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
          <bufferAttribute attach="attributes-color" args={[colors, 3]} />
        </bufferGeometry>
        <pointsMaterial size={0.35} vertexColors sizeAttenuation transparent opacity={0.9} />
      </points>
      {[[-52, 0, 0, Math.PI / 2, 130], [52, 0, 0, -Math.PI / 2, 130], [0, 0, -72, 0, 104], [0, 0, 72, Math.PI, 104]].map(([x, , z, r, w], i) => (
        <mesh key={i} material={ring} position={[x as number, 8, z as number]} rotation={[-0.6, r as number, 0]}>
          <planeGeometry args={[w as number, 26]} />
        </mesh>
      ))}
      {[[-44, -64], [44, -64], [-44, 64], [44, 64]].map(([x, z], i) => (
        <group key={i} position={[x, 0, z]}>
          <mesh position={[0, 14, 0]}><cylinderGeometry args={[0.3, 0.5, 28, 8]} /><meshStandardMaterial color="#1a2550" /></mesh>
          <mesh position={[0, 29, 0]}><boxGeometry args={[5, 2.2, 0.6]} /><meshBasicMaterial color="#fff6dc" toneMapped={false} /></mesh>
        </group>
      ))}
    </group>
  )
}

export const Ball = forwardRef<THREE.Group, { r?: number } & ThreeElements['group']>(function Ball({ r = 0.11, ...props }, ref) {
  const tex = useMemo(() => getBallTexture(), [])
  return (
    <group ref={ref} {...props}>
      <mesh castShadow>
        <sphereGeometry args={[r, 32, 24]} />
        <meshStandardMaterial map={tex} roughness={0.35} metalness={0.05} />
      </mesh>
    </group>
  )
})
