import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

/**
 * "AI Core" — the site's signature visual: a wireframe neural sphere at the
 * center of orbiting data nodes and a drifting particle field, representing
 * an intelligence system processing information. Responds to pointer
 * position with a gentle parallax tilt.
 */

function CoreSphere() {
  const group = useRef<THREE.Group>(null)
  const inner = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    if (group.current) {
      group.current.rotation.y = t * 0.08
      const { x, y } = state.pointer
      group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, -y * 0.25, 0.04)
      group.current.rotation.z = THREE.MathUtils.lerp(group.current.rotation.z, x * 0.12, 0.04)
    }
    if (inner.current) {
      const s = 1 + Math.sin(t * 1.4) * 0.03
      inner.current.scale.setScalar(s)
    }
  })

  return (
    <group ref={group}>
      <mesh>
        <icosahedronGeometry args={[1.55, 2]} />
        <meshBasicMaterial color="#4ce0e8" wireframe transparent opacity={0.35} />
      </mesh>
      <mesh ref={inner}>
        <icosahedronGeometry args={[1.05, 1]} />
        <meshBasicMaterial color="#8b6bf2" wireframe transparent opacity={0.5} />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.55, 32, 32]} />
        <meshBasicMaterial color="#3ee6a8" transparent opacity={0.18} />
      </mesh>
      <pointLight color="#4ce0e8" intensity={2.5} distance={6} />
    </group>
  )
}

function OrbitingNodes({ count = 10 }: { count?: number }) {
  const group = useRef<THREE.Group>(null)

  const nodes = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const radius = 2.1 + Math.random() * 1.1
        const speed = 0.15 + Math.random() * 0.25
        const offset = Math.random() * Math.PI * 2
        const incline = Math.random() * Math.PI - Math.PI / 2
        const color = [ '#4ce0e8', '#8b6bf2', '#3ee6a8' ][i % 3]
        return { radius, speed, offset, incline, color }
      }),
    [count]
  )

  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    group.current?.children.forEach((child, i) => {
      const n = nodes[i]
      const angle = t * n.speed + n.offset
      child.position.set(
        Math.cos(angle) * n.radius,
        Math.sin(angle * 0.6) * n.radius * 0.4,
        Math.sin(angle) * n.radius * Math.cos(n.incline)
      )
    })
  })

  return (
    <group ref={group}>
      {nodes.map((n, i) => (
        <mesh key={i}>
          <sphereGeometry args={[0.045, 12, 12]} />
          <meshBasicMaterial color={n.color} />
        </mesh>
      ))}
    </group>
  )
}

function ParticleField({ count = 260 }: { count?: number }) {
  const points = useRef<THREE.Points>(null)

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const r = 3.2 + Math.random() * 3.2
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      arr[i * 3 + 2] = r * Math.cos(phi)
    }
    return arr
  }, [count])

  useFrame((state) => {
    if (points.current) {
      points.current.rotation.y = state.clock.getElapsedTime() * 0.015
    }
  })

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#5b6577" size={0.02} transparent opacity={0.55} sizeAttenuation />
    </points>
  )
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.4} />
      <CoreSphere />
      <OrbitingNodes />
      <ParticleField />
    </>
  )
}

export default function AICore() {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 45 }}
      dpr={[1, 1.6]}
      gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
      style={{ width: '100%', height: '100%' }}
    >
      <Scene />
    </Canvas>
  )
}
