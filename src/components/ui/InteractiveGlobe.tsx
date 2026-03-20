'use client'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Sphere } from '@react-three/drei'
import { useRef } from 'react'
import { useState, useEffect } from 'react'
import * as THREE from 'three'

function Earth() {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.001
      meshRef.current.rotation.x = 0.2
    }
  })

  return (
    <Sphere ref={meshRef} args={[2.5, 64, 64]}>
      <meshStandardMaterial 
        color="#ffffff" 
        wireframe={true} 
        transparent 
        opacity={0.3} 
        roughness={0.1}
        metalness={0.8}
      />
    </Sphere>
  )
}

function InnerCore() {
  return (
    <Sphere args={[2.48, 32, 32]}>
      <meshBasicMaterial color="#050505" />
    </Sphere>
  )
}

function RailNetwork() {
  // Glowing rings to represent orbital rail paths
  return (
    <group rotation={[Math.PI / 4, 0, 0]}>
      <mesh>
        <torusGeometry args={[2.6, 0.005, 16, 100]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.8} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.6, 0.005, 16, 100]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.5} />
      </mesh>
      <mesh rotation={[Math.PI / 3, Math.PI / 2, 0]}>
        <torusGeometry args={[2.6, 0.005, 16, 100]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.6} />
      </mesh>
    </group>
  )
}

export function InteractiveGlobe() {
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768)
    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const pos = isMobile ? [0, -1, 0] as [number, number, number] : [2.8, 0, 0] as [number, number, number]

  return (
    <div className="absolute inset-0 w-full h-full z-0 pointer-events-auto cursor-grab active:cursor-grabbing opacity-100 mix-blend-screen">
      <Canvas camera={{ position: [0, 0, isMobile ? 12 : 6.5], fov: 45 }}>
        <ambientLight intensity={1} />
        <pointLight position={[10, 10, 10]} intensity={2.5} color="#ffffff" />
        <group position={pos}>
          <Earth />
          <InnerCore />
          <RailNetwork />
        </group>
        <OrbitControls target={pos} enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
      </Canvas>
    </div>
  )
}
