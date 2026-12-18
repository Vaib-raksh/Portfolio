'use client'

import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Stars } from '@react-three/drei'
import { useEffect, useMemo, useRef } from 'react'
import { BackSide, Color, Object3D } from 'three'
import type { Group, InstancedMesh, Mesh } from 'three'

const cameraStops = [
  [0, 0, 5.8],
  [4.6, 2.2, 3.2],
  [-4.7, 1.2, 3.6],
  [0.6, -2.8, 5.2],
  [-3.6, 2, -4.5],
] as const

function Planet({ tourStep }: { tourStep: number | null }) {
  const group = useRef<Group>(null)
  const planet = useRef<Mesh>(null)
  useFrame(({ pointer, camera }, delta) => {
    const target = tourStep === null ? cameraStops[0] : cameraStops[tourStep]
    camera.position.x += (target[0] - camera.position.x) * delta * 0.65
    camera.position.y += (target[1] - camera.position.y) * delta * 0.65
    camera.position.z += (target[2] - camera.position.z) * delta * 0.65
    camera.lookAt(0, 0, 0)
    if (group.current) {
      group.current.rotation.y += delta * 0.08
      group.current.rotation.x += (pointer.y * 0.08 - group.current.rotation.x) * 0.025
      group.current.rotation.z += (pointer.x * 0.08 - group.current.rotation.z) * 0.025
    }
    if (planet.current) planet.current.rotation.y += delta * 0.12
  })

  return (
    <group ref={group} rotation={[0.22, 0, -0.3]}>
      <mesh scale={1.06}>
        <sphereGeometry args={[1.1, 64, 48]} />
        <meshBasicMaterial color="#8b74ae" depthWrite={false} opacity={0.45} side={BackSide} transparent />
      </mesh>
      <mesh ref={planet}>
        <sphereGeometry args={[1.1, 64, 48]} />
        <meshStandardMaterial color="#08070e" emissive="#201a2c" emissiveIntensity={0.72} metalness={0.12} roughness={0.68} />
      </mesh>
      <mesh rotation={[Math.PI / 2.45, 0, 0]}>
        <torusGeometry args={[1.75, 0.13, 5, 120]} />
        <meshStandardMaterial color="#ead1a0" roughness={0.75} transparent opacity={0.8} />
      </mesh>
      <mesh rotation={[Math.PI / 2.45, 0, 0]}>
        <torusGeometry args={[2.06, 0.055, 4, 120]} />
        <meshStandardMaterial color="#9b70bd" roughness={0.8} transparent opacity={0.62} />
      </mesh>
    </group>
  )
}

function AsteroidBelt({ count }: { count: number }) {
  const belt = useRef<Group>(null)
  const mesh = useRef<InstancedMesh>(null)
  const rocks = useMemo(() => Array.from({ length: count }, (_, index) => {
    const fraction = index / count
    const angle = fraction * Math.PI * 2
    const radius = 2.45 + ((index * 37) % 100) / 100 * 0.95
    return {
      angle,
      radius,
      height: (((index * 19) % 100) / 100 - 0.5) * 0.48,
      size: 0.035 + ((index * 13) % 100) / 100 * 0.085,
      rotation: [fraction * 3.8, fraction * 5.1, fraction * 2.4] as const,
      hue: index % 3,
    }
  }), [count])

  useEffect(() => {
    const instance = mesh.current
    if (!instance) return
    const rock = new Object3D()
    const colors = ['#d3b88f', '#9d87c3', '#78bdb7']
    rocks.forEach((item, index) => {
      rock.position.set(Math.cos(item.angle) * item.radius, item.height, Math.sin(item.angle) * item.radius)
      rock.rotation.set(...item.rotation)
      rock.scale.setScalar(item.size)
      rock.updateMatrix()
      instance.setMatrixAt(index, rock.matrix)
      instance.setColorAt(index, new Color(colors[item.hue]))
    })
    instance.instanceMatrix.needsUpdate = true
    if (instance.instanceColor) instance.instanceColor.needsUpdate = true
  }, [rocks])

  useFrame(({ pointer }, delta) => {
    if (belt.current) {
      belt.current.rotation.y += delta * 0.025
      belt.current.rotation.x += (0.16 + pointer.y * 0.04 - belt.current.rotation.x) * delta * 0.4
      belt.current.rotation.z += (-0.15 + pointer.x * 0.04 - belt.current.rotation.z) * delta * 0.4
    }
  })

  return (
    <group ref={belt} rotation={[0.16, 0, -0.15]}>
      <instancedMesh args={[undefined, undefined, count]} ref={mesh}>
        <dodecahedronGeometry args={[1, 0]} />
        <meshStandardMaterial color="#ffffff" flatShading roughness={1} />
      </instancedMesh>
    </group>
  )
}

export default function SaturnCanvas({ asteroidCount, tourStep }: { asteroidCount: number; tourStep: number | null }) {
  return (
    <Canvas aria-hidden="true" camera={{ position: [0, 0, 5.8], fov: 36 }} dpr={[1, 1.3]} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={1.3} />
      <pointLight position={[-3, 3, 5]} intensity={35} color="#ffe7b0" />
      <pointLight position={[3, -2, 1]} intensity={14} color="#8f6cd0" />
      <Stars count={110} factor={1.3} fade speed={0.08} />
      <AsteroidBelt count={asteroidCount} />
      <Float speed={0.55} rotationIntensity={0} floatIntensity={0.08}>
        <Planet tourStep={tourStep} />
      </Float>
    </Canvas>
  )
}
