import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { OrbitControls, Html } from '@react-three/drei'

function LowPolyHuman({ position = [0, 0, 0] }) {
  const leftLegRef = useRef()
  const rightLegRef = useRef()
  const leftArmRef = useRef()
  const rightArmRef = useRef()

  useFrame((_, delta) => {
    const t = Date.now() * 0.003
    const swing = Math.sin(t) * 0.4
    const armSwing = Math.sin(t) * 0.35
    if (leftLegRef.current) {
      leftLegRef.current.rotation.x = swing
    }
    if (rightLegRef.current) {
      rightLegRef.current.rotation.x = -swing
    }
    if (leftArmRef.current) {
      leftArmRef.current.rotation.x = -armSwing
    }
    if (rightArmRef.current) {
      rightArmRef.current.rotation.x = armSwing
    }
  })

  return (
    <group position={position} castShadow receiveShadow>
      {/* Head */}
      <mesh position={[0, 1.6, 0]} castShadow>
        <sphereGeometry args={[0.2, 8, 6]} />
        <meshStandardMaterial color="#e8b4a0" />
      </mesh>
      {/* Torso */}
      <mesh position={[0, 1.1, 0]} castShadow>
        <boxGeometry args={[0.35, 0.5, 0.2]} />
        <meshStandardMaterial color="#4a90d9" />
      </mesh>
      {/* Left arm */}
      <mesh ref={leftArmRef} position={[-0.35, 1.15, 0]} castShadow>
        <cylinderGeometry args={[0.05, 0.05, 0.45, 6]} />
        <meshStandardMaterial color="#4a90d9" />
      </mesh>
      {/* Right arm */}
      <mesh ref={rightArmRef} position={[0.35, 1.15, 0]} castShadow>
        <cylinderGeometry args={[0.05, 0.05, 0.45, 6]} />
        <meshStandardMaterial color="#4a90d9" />
      </mesh>
      {/* Left leg */}
      <mesh ref={leftLegRef} position={[-0.12, 0.4, 0]} castShadow>
        <cylinderGeometry args={[0.06, 0.06, 0.5, 6]} />
        <meshStandardMaterial color="#2d2d2d" />
      </mesh>
      {/* Right leg */}
      <mesh ref={rightLegRef} position={[0.12, 0.4, 0]} castShadow>
        <cylinderGeometry args={[0.06, 0.06, 0.5, 6]} />
        <meshStandardMaterial color="#2d2d2d" />
      </mesh>
      {/* Speech bubble */}
      <Html position={[0, 2.1, 0]} center distanceFactor={8}>
        <div
          style={{
            background: '#fff',
            color: '#333',
            padding: '8px 12px',
            borderRadius: '12px',
            fontSize: '14px',
            fontWeight: 500,
            whiteSpace: 'nowrap',
            boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
            border: '1px solid #eee',
          }}
        >
          Good morning
        </div>
      </Html>
    </group>
  )
}

function LowPolyHouse({ position = [0, 0, 0] }) {
  return (
    <group position={position} castShadow receiveShadow>
      {/* Main structure */}
      <mesh position={[0, 0.5, 0]} castShadow>
        <boxGeometry args={[1.2, 1, 1]} />
        <meshStandardMaterial color="#e8e0d5" />
      </mesh>
      {/* Roof - simple pitched roof (cone) */}
      <mesh position={[0, 1.25, 0]} castShadow>
        <coneGeometry args={[0.9, 0.5, 4]} />
        <meshStandardMaterial color="#8b4513" />
      </mesh>
      {/* Door */}
      <mesh position={[0, 0.25, 0.51]} castShadow>
        <boxGeometry args={[0.35, 0.5, 0.05]} />
        <meshStandardMaterial color="#5d4037" />
      </mesh>
      {/* Window */}
      <mesh position={[0.4, 0.7, 0.51]} castShadow>
        <boxGeometry args={[0.3, 0.25, 0.05]} />
        <meshStandardMaterial color="#87ceeb" />
      </mesh>
    </group>
  )
}

function LowPolyTree({ position = [0, 0, 0], scale = 1 }) {
  const s = scale
  return (
    <group position={position} castShadow receiveShadow>
      {/* Trunk */}
      <mesh position={[0, 0.25 * s, 0]} castShadow>
        <cylinderGeometry args={[0.08 * s, 0.12 * s, 0.5 * s, 6]} />
        <meshStandardMaterial color="#5d4037" />
      </mesh>
      {/* Foliage - stacked low-poly spheres for that classic low-poly look */}
      <mesh position={[0, 0.85 * s, 0]} castShadow>
        <coneGeometry args={[0.45 * s, 0.7 * s, 6]} />
        <meshStandardMaterial color="#2e7d32" />
      </mesh>
    </group>
  )
}

function RotatingCube() {
  const meshRef = useRef()

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.5
      meshRef.current.rotation.y += delta * 0.7
    }
  })

  return (
    <mesh ref={meshRef} castShadow receiveShadow>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="#6366f1" metalness={0.3} roughness={0.4} />
    </mesh>
  )
}

function Ground() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1, 0]} receiveShadow>
      <planeGeometry args={[2000, 2000]} />
      <meshBasicMaterial color="#ffffff" />
    </mesh>
  )
}

export default function Scene() {
  return (
    <>
      <ambientLight intensity={0.4} />
      <directionalLight
        position={[5, 10, 5]}
        intensity={1.2}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-far={50}
        shadow-camera-left={-10}
        shadow-camera-right={10}
        shadow-camera-top={10}
        shadow-camera-bottom={-10}
      />
      <RotatingCube />
      <LowPolyHuman position={[-2.5, -1.15, 0]} />
      <LowPolyHouse position={[-1, -1, 1.2]} />
      <LowPolyTree position={[2, -1, 2]} scale={1.2} />
      <LowPolyTree position={[-2, -1, -2.5]} scale={0.9} />
      <LowPolyTree position={[3, -1, -1.5]} scale={1} />
      <LowPolyTree position={[-3, -1, 1.5]} scale={1.1} />
      <Ground />
      <OrbitControls
        enableDamping
        dampingFactor={0.05}
        minDistance={2}
        maxDistance={20}
      />
    </>
  )
}
