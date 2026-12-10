import '../setupThree'
import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'
import { Basket, Drum } from '../assets/Artifacts'
import StudioEnvironment from '../StudioEnvironment'
import { COLORS } from '../theme'

const damp = THREE.MathUtils.damp

/** Pointer-driven parallax for a whole visual. */
function Parallax({ children, strength = 0.3, reduced }) {
  const g = useRef()
  useFrame((state, delta) => {
    if (reduced) return
    g.current.rotation.y = damp(g.current.rotation.y, state.pointer.x * strength, 3, delta)
    g.current.rotation.x = damp(g.current.rotation.x, -state.pointer.y * strength * 0.4, 3, delta)
  })
  return <group ref={g}>{children}</group>
}

/** A closed book with page edges and a cross on the cover. */
function Bible(props) {
  return (
    <group {...props}>
      <mesh castShadow>
        <boxGeometry args={[0.42, 0.1, 0.56]} />
        <meshStandardMaterial color="#141110" roughness={0.6} />
      </mesh>
      <mesh position={[0.012, 0, 0]}>
        <boxGeometry args={[0.4, 0.075, 0.54]} />
        <meshStandardMaterial color="#d9cfb8" roughness={0.9} />
      </mesh>
      <mesh position={[0, 0.052, -0.04]}>
        <boxGeometry args={[0.03, 0.004, 0.24]} />
        <meshStandardMaterial color="#b8955a" metalness={0.8} roughness={0.3} />
      </mesh>
      <mesh position={[0, 0.052, -0.07]}>
        <boxGeometry args={[0.15, 0.004, 0.03]} />
        <meshStandardMaterial color="#b8955a" metalness={0.8} roughness={0.3} />
      </mesh>
    </group>
  )
}

/** A rifle silhouette: stock, receiver and barrel. */
function Rifle(props) {
  return (
    <group {...props}>
      <mesh position={[-0.42, -0.03, 0]} rotation-z={0.12} castShadow>
        <boxGeometry args={[0.36, 0.11, 0.05]} />
        <meshStandardMaterial color="#2a1a12" roughness={0.7} />
      </mesh>
      <mesh position={[-0.08, 0, 0]} castShadow>
        <boxGeometry args={[0.36, 0.08, 0.06]} />
        <meshStandardMaterial color="#1c1c1e" metalness={0.8} roughness={0.35} />
      </mesh>
      <mesh position={[0.36, 0.015, 0]} rotation-z={Math.PI / 2} castShadow>
        <cylinderGeometry args={[0.016, 0.016, 0.56, 10]} />
        <meshStandardMaterial color="#1c1c1e" metalness={0.85} roughness={0.3} />
      </mesh>
      <mesh position={[-0.04, -0.08, 0]} rotation-z={-0.2}>
        <boxGeometry args={[0.04, 0.1, 0.04]} />
        <meshStandardMaterial color="#1c1c1e" metalness={0.8} roughness={0.35} />
      </mesh>
    </group>
  )
}

/**
 * 01 — The installation scene, as described: a Cornell box holding a drum and
 * a basket, with Bibles and guns floating in a row above it.
 */
function Artifacts({ reduced }) {
  const row = useRef([])
  useFrame((state) => {
    const t = state.clock.elapsedTime
    row.current.forEach((g, i) => {
      if (!g) return
      g.position.y = 1.55 + (reduced ? 0 : Math.sin(t * 0.9 + i * 0.8) * 0.06)
      if (!reduced) g.rotation.y = Math.sin(t * 0.4 + i) * 0.35
    })
  })
  const W = 3.4
  const H = 2.1
  const D = 2.2
  const floorY = -1.45
  const wall = { roughness: 0.95, metalness: 0 }
  return (
    <>
      <ambientLight intensity={0.12} />
      <spotLight position={[0, 6, 4]} angle={0.55} penumbra={0.9} intensity={60} decay={2} color="#ffe9cc" castShadow shadow-mapSize={[1024, 1024]} />
      <pointLight position={[0, floorY + H - 0.25, 0.2]} intensity={6} distance={5} decay={2} color="#ffe2b8" castShadow />
      <Parallax reduced={reduced} strength={0.22}>
        {/* Cornell box: open at the front */}
        <group position={[0, floorY, 0]}>
          <mesh position={[0, 0, 0]} rotation-x={-Math.PI / 2} receiveShadow>
            <planeGeometry args={[W, D]} />
            <meshStandardMaterial color="#cfc7b6" {...wall} />
          </mesh>
          <mesh position={[0, H, 0]} rotation-x={Math.PI / 2} receiveShadow>
            <planeGeometry args={[W, D]} />
            <meshStandardMaterial color="#cfc7b6" {...wall} />
          </mesh>
          <mesh position={[0, H / 2, -D / 2]} receiveShadow>
            <planeGeometry args={[W, H]} />
            <meshStandardMaterial color="#cfc7b6" {...wall} />
          </mesh>
          <mesh position={[-W / 2, H / 2, 0]} rotation-y={Math.PI / 2} receiveShadow>
            <planeGeometry args={[D, H]} />
            <meshStandardMaterial color="#7a2a1a" {...wall} />
          </mesh>
          <mesh position={[W / 2, H / 2, 0]} rotation-y={-Math.PI / 2} receiveShadow>
            <planeGeometry args={[D, H]} />
            <meshStandardMaterial color="#2f3d2b" {...wall} />
          </mesh>
          <Drum position={[-0.65, 0, -0.15]} scale={0.95} />
          <Basket position={[0.7, 0, 0.05]} scale={0.95} />
        </group>

        {/* The row above: Bibles and guns */}
        {[-1.5, -0.75, 0, 0.75, 1.5].map((x, i) => (
          <group key={x} ref={(el) => (row.current[i] = el)} position={[x, 1.55, 0]}>
            {i % 2 === 0 ? <Bible scale={1.35} rotation={[0.5, 0, 0]} /> : <Rifle scale={1.15} rotation={[0, 0, -0.08]} />}
          </group>
        ))}
      </Parallax>
    </>
  )
}

/**
 * Stage for Inherited Sorrow — figures in a pool of light, joined by threads
 * (inherited, interconnected memories), with archive pages drifting above.
 */
function Stage({ reduced }) {
  const pages = useRef([])
  const figures = useMemo(
    () => [
      [-1.6, -0.6, 0.95],
      [-0.6, 0.4, 1.1],
      [0.35, -0.3, 1.25],
      [1.3, 0.5, 1.0],
      [1.9, -0.9, 0.85],
    ],
    [],
  )
  const threads = useMemo(() => {
    const pts = []
    const tops = figures.map(([x, z, h]) => new THREE.Vector3(x, h + 0.05, z))
    for (let i = 0; i < tops.length; i++) {
      for (let j = i + 1; j < tops.length; j++) {
        if (j - i > 2) continue
        const a = tops[i]
        const b = tops[j]
        const mid = a.clone().add(b).multiplyScalar(0.5)
        mid.y += 0.7
        const curve = new THREE.QuadraticBezierCurve3(a, mid, b)
        const p = curve.getPoints(24)
        for (let k = 0; k < p.length - 1; k++) pts.push(p[k].x, p[k].y, p[k].z, p[k + 1].x, p[k + 1].y, p[k + 1].z)
      }
    }
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3))
    return g
  }, [figures])
  const pageSeeds = useMemo(() => {
    const rand = mulberry(11)
    return Array.from({ length: 14 }, () => ({ x: (rand() - 0.5) * 5, z: (rand() - 0.5) * 2.5 - 0.5, y: rand() * 2.4, s: 0.6 + rand() * 0.6, r: rand() * 6 }))
  }, [])

  useFrame((state, delta) => {
    pages.current.forEach((m, i) => {
      if (!m) return
      const p = pageSeeds[i]
      if (!reduced) p.y += delta * 0.12 * p.s
      if (p.y > 2.6) p.y = 0
      m.position.set(p.x + Math.sin(state.clock.elapsedTime * 0.3 + p.r) * 0.2, 0.9 + p.y, p.z)
      m.rotation.set(p.r + p.y * 0.8, p.r * 0.5 + p.y, 0)
      m.material.opacity = Math.min(1, p.y * 2) * (1 - p.y / 2.6) * 0.9
    })
  })

  return (
    <>
      <ambientLight intensity={0.08} />
      <spotLight position={[0, 7, 1.5]} angle={0.42} penumbra={0.6} intensity={150} decay={2} color="#fff1dc" castShadow shadow-mapSize={[1024, 1024]} />
      <directionalLight position={[-5, 2, -4]} intensity={0.8} color={COLORS.accent} />
      <Parallax reduced={reduced} strength={0.25}>
        <group position={[0, -1.2, 0]}>
          <mesh rotation-x={-Math.PI / 2} receiveShadow>
            <circleGeometry args={[7, 64]} />
            <meshStandardMaterial color="#1a1817" roughness={0.9} />
          </mesh>
          {/* visible light cone */}
          <mesh position={[0, 2.6, 0.3]}>
            <coneGeometry args={[2.3, 5.2, 48, 1, true]} />
            <meshBasicMaterial color="#fff1dc" transparent opacity={0.035} side={THREE.DoubleSide} depthWrite={false} />
          </mesh>
          {figures.map(([x, z, h], i) => (
            <group key={i} position={[x, 0, z]}>
              <mesh position={[0, h / 2, 0]} castShadow>
                <capsuleGeometry args={[0.13, h - 0.26, 6, 16]} />
                <meshStandardMaterial color={i === 2 ? '#d9d5cc' : '#5a5753'} roughness={0.75} />
              </mesh>
            </group>
          ))}
          <lineSegments geometry={threads}>
            <lineBasicMaterial color={COLORS.accent} transparent opacity={0.7} />
          </lineSegments>
          {pageSeeds.map((_, i) => (
            <mesh key={i} ref={(el) => (pages.current[i] = el)}>
              <planeGeometry args={[0.22, 0.3]} />
              <meshStandardMaterial color="#e8e1d2" side={THREE.DoubleSide} transparent roughness={1} />
            </mesh>
          ))}
        </group>
      </Parallax>
    </>
  )
}

/** 03 — A field of columns driven by interfering waves. */
function Waves({ reduced }) {
  const mesh = useRef()
  const N = 28
  const dummy = useMemo(() => new THREE.Object3D(), [])
  const color = useMemo(() => new THREE.Color(), [])
  const t = useRef(0)
  useFrame((state, delta) => {
    t.current += delta * (reduced ? 0.15 : 1)
    const px = state.pointer.x * 3
    const py = state.pointer.y * 3
    let i = 0
    for (let x = 0; x < N; x++) {
      for (let z = 0; z < N; z++) {
        const fx = (x - N / 2) * 0.22
        const fz = (z - N / 2) * 0.22
        const d = Math.hypot(fx - px, fz + py)
        const h = 0.15 + (Math.sin(fx * 1.4 + t.current * 1.3) * Math.cos(fz * 1.2 + t.current) + 1) * 0.5 + Math.max(0, 1.2 - d) * 0.9
        dummy.position.set(fx, h / 2, fz)
        dummy.scale.set(1, h, 1)
        dummy.updateMatrix()
        mesh.current.setMatrixAt(i, dummy.matrix)
        color.set(h > 1.3 ? COLORS.accent : '#b9b8b2')
        mesh.current.setColorAt(i, color)
        i++
      }
    }
    mesh.current.instanceMatrix.needsUpdate = true
    if (mesh.current.instanceColor) mesh.current.instanceColor.needsUpdate = true
  })
  return (
    <>
      <ambientLight intensity={0.3} />
      <directionalLight position={[4, 6, 3]} intensity={2.2} castShadow />
      <group rotation={[0.55, 0.6, 0]} position={[0, -0.8, 0]}>
        <instancedMesh ref={mesh} args={[null, null, N * N]} castShadow receiveShadow>
          <boxGeometry args={[0.16, 1, 0.16]} />
          <meshStandardMaterial metalness={0.3} roughness={0.45} />
        </instancedMesh>
      </group>
    </>
  )
}

/** 04 — A system graph: modules (nodes) and their dependencies (edges). */
function Network({ reduced }) {
  const g = useRef()
  const { nodes, edges } = useMemo(() => {
    const rand = mulberry(7)
    const nodes = Array.from({ length: 34 }, () =>
      new THREE.Vector3((rand() - 0.5) * 5, (rand() - 0.5) * 3.2, (rand() - 0.5) * 3),
    )
    const pos = []
    nodes.forEach((a, i) => {
      nodes
        .map((b, j) => ({ j, d: a.distanceTo(b) }))
        .filter((o) => o.j !== i)
        .sort((x, y) => x.d - y.d)
        .slice(0, 2)
        .forEach(({ j }) => pos.push(a.x, a.y, a.z, nodes[j].x, nodes[j].y, nodes[j].z))
    })
    const edges = new THREE.BufferGeometry()
    edges.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
    return { nodes, edges }
  }, [])
  useFrame((_, delta) => {
    if (!reduced) g.current.rotation.y += delta * 0.12
  })
  return (
    <>
      <ambientLight intensity={0.4} />
      <pointLight position={[3, 3, 4]} intensity={30} />
      <Parallax reduced={reduced}>
        <group ref={g}>
          <lineSegments geometry={edges}>
            <lineBasicMaterial color="#55555a" />
          </lineSegments>
          {nodes.map((p, i) => (
            <Float key={i} speed={reduced ? 0 : 1.5} floatIntensity={0.15} rotationIntensity={0}>
              <mesh position={p}>
                {i % 5 === 0 ? <boxGeometry args={[0.16, 0.16, 0.16]} /> : <sphereGeometry args={[0.06, 16, 16]} />}
                {i % 7 === 0 ? (
                  <meshBasicMaterial color={COLORS.accent} toneMapped={false} />
                ) : (
                  <meshStandardMaterial color="#e6e5df" metalness={0.5} roughness={0.3} />
                )}
              </mesh>
            </Float>
          ))}
        </group>
      </Parallax>
    </>
  )
}

/** 05 — A surface of values: layered waves as a wireframe landscape with a few marked series. */
function Surface({ reduced }) {
  const geo = useMemo(() => new THREE.PlaneGeometry(7, 5, 70, 50), [])
  const base = useMemo(() => Float32Array.from(geo.attributes.position.array), [geo])
  const t = useRef(0)
  useFrame((_, delta) => {
    t.current += delta * (reduced ? 0.1 : 0.6)
    const p = geo.attributes.position
    for (let i = 0; i < p.count; i++) {
      const x = base[i * 3]
      const y = base[i * 3 + 1]
      const z =
        Math.sin(x * 0.9 + t.current) * 0.35 +
        Math.cos(y * 1.3 - t.current * 0.7) * 0.25 +
        Math.sin((x + y) * 2.1 + t.current * 0.5) * 0.08 +
        x * 0.12
      p.array[i * 3 + 2] = z
    }
    p.needsUpdate = true
  })
  return (
    <Parallax reduced={reduced} strength={0.2}>
      <group rotation={[-1.05, 0, 0.35]} position={[0, -0.3, 0]}>
        <mesh geometry={geo}>
          <meshBasicMaterial color="#8a8984" wireframe transparent opacity={0.45} />
        </mesh>
        {[-1.6, 0, 1.4].map((y, k) => (
          <mesh key={y} position={[0, y, 0.9 + k * 0.15]}>
            <boxGeometry args={[7, 0.012, 0.012]} />
            <meshBasicMaterial color={k === 1 ? COLORS.accent : '#ecebe6'} toneMapped={false} />
          </mesh>
        ))}
      </group>
    </Parallax>
  )
}

function mulberry(seed) {
  return () => {
    seed |= 0
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const VISUALS = { artifacts: Artifacts, stage: Stage, waves: Waves, network: Network, surface: Surface }

/** A lazily-loaded procedural visual for a project's detail view. */
export default function ProjectVisual({ variant, reduced = false }) {
  const Visual = VISUALS[variant] ?? Network
  return (
    <Canvas
      dpr={[1, 1.75]}
      shadows="percentage"
      camera={{ position: [0, 1.2, 6.5], fov: 40 }}
      gl={{ antialias: true }}
      onCreated={({ camera }) => camera.lookAt(0, 0, 0)}
    >
      <color attach="background" args={[COLORS.bg]} />
      <fog attach="fog" args={[COLORS.bg, 6, 16]} />
      <StudioEnvironment intensity={0.7} />
      <Visual reduced={reduced} />
    </Canvas>
  )
}
