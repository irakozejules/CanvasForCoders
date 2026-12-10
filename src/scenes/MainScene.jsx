import './setupThree'
import { useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { PerformanceMonitor } from '@react-three/drei'
import StudioEnvironment from './StudioEnvironment'
import GeometricSculpture from './GeometricSculpture'
import InteractiveObjects from './InteractiveObjects'
import ParticleField from './ParticleField'
import CameraController from './CameraController'
import { COLORS } from './theme'

function Lights({ shadows }) {
  return (
    <>
      <ambientLight intensity={0.12} />
      {/* Key: a soft top spotlight that pools light on the floor */}
      <spotLight
        position={[3.5, 9, 4]}
        angle={0.42}
        penumbra={1}
        intensity={140}
        decay={2}
        color="#f3efe6"
        castShadow={shadows}
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0004}
      />
      {/* Rim: a warm accent from behind */}
      <directionalLight position={[-6, 2, -6]} intensity={1.6} color={COLORS.accent} />
      {/* Fill: cool and low */}
      <directionalLight position={[6, -2, 4]} intensity={0.35} color="#9fb0c8" />
    </>
  )
}

/**
 * The hero WebGL scene. `active` pauses the render loop entirely when the
 * hero is off-screen, so nothing is rendered unnecessarily.
 */
export default function MainScene({ active = true, reduced = false, mobile = false, onReady }) {
  const [dprMax, setDprMax] = useState(mobile ? 1.5 : 1.75)
  const shadows = !mobile

  return (
    <Canvas
      className="main-canvas"
      frameloop={active ? 'always' : 'never'}
      dpr={[1, dprMax]}
      shadows={shadows ? 'percentage' : false}
      camera={{ position: [0, 0.6, 14], fov: mobile ? 46 : 38, near: 0.1, far: 60 }}
      gl={{ antialias: true, powerPreference: 'high-performance' }}
      eventSource={document.getElementById('root')}
      eventPrefix="client"
      onCreated={() => onReady?.()}
      aria-hidden="true"
    >
      <color attach="background" args={[COLORS.bg]} />
      <fog attach="fog" args={[COLORS.bg, 8, 24]} />
      <PerformanceMonitor onDecline={() => setDprMax(1)} />

      <Lights shadows={shadows} />
      <StudioEnvironment />
      <CameraController reduced={reduced} mobile={mobile} />

      {/* Desktop: behind the name on the right (the portrait frame is on the left). */}
      <group position={mobile ? [-0.9, 2.1, 0] : [1.2, 0.2, 0]} scale={mobile ? 0.75 : 0.95}>
        <GeometricSculpture reduced={reduced} />
        <InteractiveObjects reduced={reduced} mobile={mobile} />
      </group>

      <ParticleField count={mobile ? 600 : 1600} reduced={reduced} />

      {/* Floor: catches the light pool and the sculpture's shadow */}
      <mesh rotation-x={-Math.PI / 2} position={[0, -3.1, 0]} receiveShadow>
        <planeGeometry args={[60, 60]} />
        <meshStandardMaterial color="#111113" roughness={0.85} metalness={0.1} />
      </mesh>
    </Canvas>
  )
}
