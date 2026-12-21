import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import type { Quality } from '../lib/device'
import { KITS, Player } from './Player'
import { Ball, Goal, Pitch, Stands } from './Stadium'
import { ballPosition, cameraAt, heroState, poseA, poseB, poseC, poseD, poseKeeper } from './story'

function Rig() {
  const { camera, pointer } = useThree()
  const pos = useMemo(() => new THREE.Vector3(), [])
  const look = useMemo(() => new THREE.Vector3(), [])
  useFrame((_, dt) => {
    heroState.value = THREE.MathUtils.damp(heroState.value, heroState.target, 5, Math.min(dt, 0.1))
    cameraAt(heroState.value, pos, look)
    pos.x += pointer.x * 0.6; pos.y += pointer.y * 0.3
    camera.position.copy(pos)
    camera.lookAt(look)
  })
  return null
}

function MovingBall() {
  const ref = useRef<THREE.Group>(null!)
  const v = useMemo(() => new THREE.Vector3(), [])
  const last = useMemo(() => new THREE.Vector3(), [])
  useFrame(() => {
    ballPosition(heroState.value, v)
    const d = v.distanceTo(last)
    if (d > 0 && d < 5) {
      const axis = new THREE.Vector3(v.z - last.z, 0, -(v.x - last.x)).normalize()
      if (axis.lengthSq() > 0) ref.current.rotateOnWorldAxis(axis, d / 0.11)
    }
    last.copy(v)
    ref.current.position.copy(v)
  })
  return <Ball ref={ref} />
}

function Scene({ quality }: { quality: Quality }) {
  const shadows = quality === 'high'
  const p = () => heroState.value
  return (
    <>
      <color attach="background" args={['#040b24']} />
      <fog attach="fog" args={['#040b24', 35, 140]} />
      <hemisphereLight args={['#9db4ff', '#0b2a12', 0.55]} />
      <ambientLight intensity={0.25} />
      <directionalLight
        position={[-18, 30, 22]} intensity={2.2} color="#fff4e0" castShadow={shadows}
        shadow-mapSize={[2048, 2048]} shadow-camera-left={-25} shadow-camera-right={25}
        shadow-camera-top={30} shadow-camera-bottom={-30} shadow-camera-far={90} shadow-bias={-0.0004}
      />
      <pointLight position={[0, 8, 50]} intensity={40} distance={30} color="#ffd2a8" />
      <pointLight position={[-12, 6, 26]} intensity={25} distance={25} color="#8fb0ff" />
      <Pitch receiveShadow={shadows} />
      <Goal z={52.5} />
      <Goal z={-52.5} flip />
      <Stands density={quality === 'low' ? 0.35 : quality === 'medium' ? 0.7 : 1} />
      <Player kit={KITS.home} shadows={shadows} pose={t => poseA(p(), t)} />
      <Player kit={KITS.home} shadows={shadows} pose={() => poseB(p())} />
      <Player kit={KITS.away} shadows={shadows} pose={() => poseC(p())} />
      {quality !== 'low' && <Player kit={KITS.away} shadows={shadows} pose={() => poseD(p())} />}
      <Player kit={KITS.keeper} shadows={shadows} pose={t => poseKeeper(p(), t)} />
      <MovingBall />
      <Rig />
    </>
  )
}

export default function HeroScene({ quality, active }: { quality: Quality; active: boolean }) {
  const dpr: [number, number] = quality === 'high' ? [1, 2] : quality === 'medium' ? [1, 1.5] : [0.8, 1.1]
  useEffect(() => () => { heroState.value = heroState.target }, [])
  return (
    <Canvas
      shadows={quality === 'high'}
      dpr={dpr}
      frameloop={active ? 'always' : 'never'}
      camera={{ fov: 42, near: 0.1, far: 260, position: [0, 34, -14] }}
      gl={{ antialias: quality !== 'low', powerPreference: 'high-performance' }}
    >
      <Scene quality={quality} />
    </Canvas>
  )
}
