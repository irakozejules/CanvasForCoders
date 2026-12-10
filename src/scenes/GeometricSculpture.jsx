import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'
import { sceneState } from '../lib/store'
import { introAmount } from '../lib/intro'
import { COLORS } from './theme'

/** Evenly distribute n points on a sphere (Fibonacci lattice). */
function fibonacciSphere(n, radius) {
  const pts = []
  const golden = Math.PI * (3 - Math.sqrt(5))
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2
    const r = Math.sqrt(1 - y * y)
    const theta = golden * i
    pts.push(new THREE.Vector3(Math.cos(theta) * r * radius, y * radius, Math.sin(theta) * r * radius))
  }
  return pts
}

const damp = THREE.MathUtils.damp

/**
 * "BETWEEN SYSTEMS" — the central sculpture.
 * A faceted core (engineering) held in a three-axis gimbal (mechanics),
 * a drawn ribbon (expression), a wire shell and a constellation lattice
 * (networks / data). Everything is built from primitives and animated in
 * useFrame without React re-renders.
 */
export default function GeometricSculpture({ reduced = false }) {
  const root = useRef()
  const core = useRef()
  const seed = useRef()
  const gimbalA = useRef()
  const gimbalB = useRef()
  const gimbalC = useRef()
  const beads = useRef()
  const shell = useRef()
  const lattice = useRef()
  const ribbon = useRef()
  const ribbonMat = useRef()
  const shellMat = useRef()
  const latticeMat = useRef()

  const shellGeometry = useMemo(() => new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(2.2, 1)), [])

  const latticeGeometry = useMemo(() => {
    const pts = fibonacciSphere(80, 2.85)
    const positions = []
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        if (pts[i].distanceTo(pts[j]) < 0.78) {
          positions.push(pts[i].x, pts[i].y, pts[i].z, pts[j].x, pts[j].y, pts[j].z)
        }
      }
    }
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
    return g
  }, [])

  const latticePoints = useMemo(() => {
    const pts = fibonacciSphere(80, 2.85)
    const g = new THREE.BufferGeometry().setFromPoints(pts)
    return g
  }, [])

  const ribbonGeometry = useMemo(() => {
    const pts = []
    const n = 240
    for (let i = 0; i < n; i++) {
      const t = (i / n) * Math.PI * 2
      pts.push(
        new THREE.Vector3(
          Math.sin(2 * t) * 1.75,
          Math.sin(3 * t + 0.4) * 0.85,
          Math.cos(2 * t + 0.6) * 1.75 * Math.cos(t * 0.5) ** 2 + Math.sin(t) * 0.4,
        ),
      )
    }
    const curve = new THREE.CatmullRomCurve3(pts, true, 'centripetal')
    return new THREE.TubeGeometry(curve, 600, 0.008, 6, true)
  }, [])

  const steel = useMemo(
    () => new THREE.MeshStandardMaterial({ color: COLORS.steel, metalness: 0.95, roughness: 0.28 }),
    [],
  )

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime
    const s = reduced ? 0.12 : 1
    const p = sceneState.heroProgress
    const { x: px, y: py } = sceneState.pointer

    // Whole sculpture leans toward the pointer.
    if (root.current) {
      root.current.rotation.y = damp(root.current.rotation.y, (reduced ? 0 : px * 0.35) + p * 0.9, 2.2, delta)
      root.current.rotation.x = damp(root.current.rotation.x, reduced ? 0 : -py * 0.18, 2.2, delta)
    }

    const iCore = introAmount(0, 1.4)
    const iRings = introAmount(0.15, 1.8)
    const iShell = introAmount(0.4, 2)
    const unfold = 1 + p * 0.55

    core.current.rotation.y += delta * 0.18 * s
    core.current.rotation.z += delta * 0.07 * s
    core.current.scale.setScalar(Math.max(0.001, iCore * (1 - p * 0.25)))

    if (seed.current) {
      const a = t * 0.9 * s
      seed.current.position.set(Math.cos(a) * 0.95, Math.sin(a * 1.3) * 0.25, Math.sin(a) * 0.95)
    }

    // Gimbal: each ring turns on its own axis at its own speed.
    gimbalA.current.rotation.x += delta * 0.32 * s
    gimbalB.current.rotation.y += delta * 0.21 * s
    gimbalC.current.rotation.z -= delta * 0.14 * s
    gimbalA.current.scale.setScalar(Math.max(0.001, iRings * unfold))
    if (beads.current) beads.current.rotation.z += delta * 0.55 * s

    shell.current.rotation.y -= delta * 0.04 * s
    shell.current.rotation.x += delta * 0.02 * s
    shell.current.scale.setScalar(Math.max(0.001, (0.85 + iShell * 0.15) * (1 + p * 0.25)))
    shellMat.current.opacity = 0.16 * iShell * (1 - p * 0.6)

    lattice.current.rotation.y += delta * 0.025 * s
    lattice.current.scale.setScalar(1 + p * 0.6)
    latticeMat.current.opacity = 0.14 * introAmount(0.7, 2) * (1 - p * 0.5)

    // The ribbon is drawn on during the intro, then keeps turning.
    const iRibbon = introAmount(0.3, 2.6)
    const count = ribbonGeometry.index.count
    ribbonGeometry.setDrawRange(0, Math.floor((count * iRibbon) / 3) * 3)
    ribbon.current.rotation.y += delta * 0.09 * s
    ribbon.current.rotation.x = Math.sin(t * 0.2) * 0.2
    ribbonMat.current.opacity = 0.85 * (1 - p * 0.5)
  })

  return (
    <group ref={root}>
      {/* Core: faceted engineered body */}
      <mesh ref={core} castShadow>
        <icosahedronGeometry args={[0.62, 1]} />
        <meshPhysicalMaterial
          color="#1d1d20"
          metalness={0.9}
          roughness={0.22}
          clearcoat={1}
          clearcoatRoughness={0.15}
          flatShading
        />
      </mesh>

      {/* Seed: a small orbiting light that carries the accent colour */}
      <group ref={seed}>
        <mesh>
          <sphereGeometry args={[0.05, 16, 16]} />
          <meshBasicMaterial color={COLORS.accent} toneMapped={false} />
        </mesh>
        <pointLight color={COLORS.accent} intensity={2.2} distance={3.5} decay={2} />
      </group>

      {/* Gimbal: nested rings */}
      <group ref={gimbalA}>
        <mesh material={steel} castShadow>
          <torusGeometry args={[1.18, 0.014, 12, 160]} />
        </mesh>
        <group ref={gimbalB}>
          <mesh material={steel} rotation={[Math.PI / 2, 0, 0]} castShadow>
            <torusGeometry args={[1.42, 0.01, 12, 180]} />
          </mesh>
          <group ref={gimbalC}>
            <mesh rotation={[0.4, Math.PI / 2, 0]}>
              <torusGeometry args={[1.66, 0.006, 8, 200]} />
              <meshBasicMaterial color={COLORS.accent} toneMapped={false} />
            </mesh>
            {/* Beads travelling along the outer ring */}
            <group rotation={[0.4, Math.PI / 2, 0]}>
              <group ref={beads}>
                {[0, 1.3, 2.1, 3.9, 5.0].map((a, i) => (
                  <mesh key={i} position={[Math.cos(a) * 1.66, Math.sin(a) * 1.66, 0]} castShadow>
                    <sphereGeometry args={[i === 0 ? 0.07 : 0.04, 20, 20]} />
                    <meshStandardMaterial color={COLORS.ink} metalness={0.4} roughness={0.35} />
                  </mesh>
                ))}
              </group>
            </group>
          </group>
        </group>
      </group>

      {/* Ribbon: a custom animated curve */}
      <mesh ref={ribbon} geometry={ribbonGeometry}>
        <meshBasicMaterial ref={ribbonMat} color={COLORS.ink} transparent opacity={0.85} />
      </mesh>

      {/* Wire shell */}
      <lineSegments ref={shell} geometry={shellGeometry}>
        <lineBasicMaterial ref={shellMat} color={COLORS.ink} transparent opacity={0} depthWrite={false} />
      </lineSegments>

      {/* Constellation lattice */}
      <group ref={lattice}>
        <lineSegments geometry={latticeGeometry}>
          <lineBasicMaterial ref={latticeMat} color={COLORS.mute} transparent opacity={0} depthWrite={false} />
        </lineSegments>
        <points geometry={latticePoints}>
          <pointsMaterial color={COLORS.ink} size={0.025} sizeAttenuation transparent opacity={0.6} depthWrite={false} />
        </points>
      </group>

      {/* Satellite spheres */}
      <Float speed={reduced ? 0 : 1.2} rotationIntensity={0.2} floatIntensity={0.6}>
        <mesh position={[-2.6, 1.4, -0.8]} castShadow>
          <sphereGeometry args={[0.22, 48, 48]} />
          <meshStandardMaterial color="#d8d7d1" roughness={0.55} metalness={0.1} />
        </mesh>
      </Float>
      <Float speed={reduced ? 0 : 0.9} rotationIntensity={0.1} floatIntensity={0.8}>
        <mesh position={[2.3, -1.6, 0.6]} castShadow>
          <sphereGeometry args={[0.13, 32, 32]} />
          <meshStandardMaterial color="#d8d7d1" roughness={0.4} metalness={0.6} />
        </mesh>
      </Float>
      <Float speed={reduced ? 0 : 1.5} rotationIntensity={0.1} floatIntensity={1}>
        <mesh position={[1.1, 2.2, -1.6]}>
          <sphereGeometry args={[0.07, 24, 24]} />
          <meshBasicMaterial color={COLORS.accent} toneMapped={false} />
        </mesh>
      </Float>
    </group>
  )
}
