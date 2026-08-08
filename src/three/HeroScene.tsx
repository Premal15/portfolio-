import { useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Html, Line } from '@react-three/drei'
import { EffectComposer, Bloom } from '@react-three/postprocessing'
import * as THREE from 'three'
import type { PerfTier } from '../hooks/usePerformanceTier'

const STACK_NODES = ['ANGULAR', 'NODE', 'REACT', 'MONGO', 'API', 'SOCKET']
const ACCENT = '#5B7CFA'
const ACCENT2 = '#37E29A'

// Even distribution of N points on a sphere (fibonacci sphere).
function nodePositions(count: number, radius: number): THREE.Vector3[] {
  const points: THREE.Vector3[] = []
  const golden = Math.PI * (3 - Math.sqrt(5))
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2
    const r = Math.sqrt(1 - y * y)
    const theta = golden * i
    points.push(new THREE.Vector3(Math.cos(theta) * r * radius, y * radius, Math.sin(theta) * r * radius))
  }
  return points
}

function Lighting() {
  return (
    <>
      <ambientLight intensity={0.35} />
      <directionalLight position={[4, 5, 3]} intensity={1.1} color="#ffffff" />
      <pointLight position={[-4, -2, -3]} intensity={0.6} color={ACCENT} />
      <pointLight position={[0, 3, -4]} intensity={0.4} color={ACCENT2} />
    </>
  )
}

function Core({ tier }: { tier: PerfTier }) {
  const wireRef = useRef<THREE.Mesh>(null)
  const solidRef = useRef<THREE.Mesh>(null)

  useFrame((_, delta) => {
    if (wireRef.current) wireRef.current.rotation.y += delta * 0.08
    if (solidRef.current) solidRef.current.rotation.y -= delta * 0.05
  })

  return (
    <group>
      <mesh ref={solidRef}>
        <icosahedronGeometry args={[0.85, 1]} />
        <meshPhysicalMaterial
          color="#12141a"
          metalness={0.6}
          roughness={0.25}
          clearcoat={tier === 'high' ? 1 : 0}
          emissive={ACCENT}
          emissiveIntensity={0.08}
        />
      </mesh>
      <mesh ref={wireRef}>
        <icosahedronGeometry args={[1.15, 1]} />
        <meshBasicMaterial color={ACCENT} wireframe transparent opacity={0.35} />
      </mesh>
    </group>
  )
}

function NetworkNodes({ tier }: { tier: PerfTier }) {
  const positions = useMemo(() => nodePositions(STACK_NODES.length, 2.4), [])
  const packetRef = useRef<THREE.Mesh>(null)
  const activeIndex = useRef(0)
  const progress = useRef(0)

  useFrame((_, delta) => {
    if (!packetRef.current) return
    progress.current += delta * 0.4
    if (progress.current >= 1) {
      progress.current = 0
      activeIndex.current = (activeIndex.current + 1) % positions.length
    }
    const target = positions[activeIndex.current]
    const from = new THREE.Vector3(0, 0, 0)
    packetRef.current.position.lerpVectors(from, target, progress.current)
    const scale = Math.sin(progress.current * Math.PI) * 0.6 + 0.4
    packetRef.current.scale.setScalar(scale)
  })

  return (
    <group>
      {positions.map((pos, i) => (
        <group key={STACK_NODES[i]} position={pos}>
          <Line points={[[0, 0, 0], [-pos.x, -pos.y, -pos.z]]} color={ACCENT} transparent opacity={0.18} lineWidth={1} />
          <mesh>
            <sphereGeometry args={[0.05, 12, 12]} />
            <meshStandardMaterial color={ACCENT2} emissive={ACCENT2} emissiveIntensity={0.6} />
          </mesh>
          {tier !== 'low' && (
            <Html center distanceFactor={8} occlude={false} style={{ pointerEvents: 'none' }}>
              <span className="font-mono text-[9px] tracking-wider text-[#8B8F98] whitespace-nowrap select-none">
                {STACK_NODES[i]}
              </span>
            </Html>
          )}
        </group>
      ))}
      <mesh ref={packetRef}>
        <sphereGeometry args={[0.045, 10, 10]} />
        <meshStandardMaterial color={ACCENT} emissive={ACCENT} emissiveIntensity={1.4} />
      </mesh>
    </group>
  )
}

function Particles({ count }: { count: number }) {
  const ref = useRef<THREE.Points>(null)
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const r = 3.2 + Math.random() * 1.6
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      arr[i * 3 + 2] = r * Math.cos(phi)
    }
    return arr
  }, [count])

  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.015
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.02} color="#5B7CFA" transparent opacity={0.4} sizeAttenuation />
    </points>
  )
}

/** Rotates the whole scene toward the pointer and slightly on scroll — smooth, subtle, capped. */
function SceneRig({ children }: { children: React.ReactNode }) {
  const group = useRef<THREE.Group>(null)
  const { viewport } = useThree()
  const pointer = useRef({ x: 0, y: 0 })
  const scrollT = useRef(0)

  useMemo(() => {
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1
    }
    const onScroll = () => {
      const max = window.innerHeight
      scrollT.current = Math.min(window.scrollY / max, 1)
    }
    window.addEventListener('pointermove', onMove)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  useFrame(() => {
    if (!group.current) return
    const targetY = pointer.current.x * 0.35 + scrollT.current * 0.6
    const targetX = -pointer.current.y * 0.2 + scrollT.current * -0.15
    group.current.rotation.y += (targetY - group.current.rotation.y) * 0.04
    group.current.rotation.x += (targetX - group.current.rotation.x) * 0.04
    group.current.position.y = -scrollT.current * 0.6
  })

  void viewport
  return <group ref={group}>{children}</group>
}

export default function HeroScene({ tier }: { tier: PerfTier }) {
  const particleCount = tier === 'high' ? 700 : tier === 'medium' ? 350 : 150

  return (
    <Canvas
      dpr={tier === 'high' ? [1, 2] : [1, 1.25]}
      camera={{ position: [0, 0, 6], fov: 45 }}
      gl={{ antialias: tier !== 'low', alpha: true, powerPreference: 'high-performance' }}
    >
      <Lighting />
      <SceneRig>
        <Core tier={tier} />
        <NetworkNodes tier={tier} />
        <Particles count={particleCount} />
      </SceneRig>
      {tier === 'high' && (
        <EffectComposer>
          <Bloom intensity={0.4} luminanceThreshold={0.4} luminanceSmoothing={0.9} mipmapBlur />
        </EffectComposer>
      )}
    </Canvas>
  )
}
