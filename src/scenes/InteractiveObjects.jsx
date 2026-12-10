import { useEffect, useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { systemNodes } from '../data/site'
import { sceneState, setActiveNode, subscribeActiveNode } from '../lib/store'
import { introAmount } from '../lib/intro'
import { scrollToSection } from '../lib/scroll'
import { COLORS } from './theme'
import SpatialLabel from './SpatialLabel'

const damp = THREE.MathUtils.damp
const accent = new THREE.Color(COLORS.accent)
const idleLine = new THREE.Color('#3a3a3d')
const tmp = new THREE.Color()

function NodeGeometry({ shape }) {
  switch (shape) {
    case 'torus':
      return <torusGeometry args={[0.17, 0.06, 16, 48]} />
    case 'icosa':
      return <icosahedronGeometry args={[0.23, 0]} />
    case 'octa':
      return <octahedronGeometry args={[0.25, 0]} />
    case 'sphere':
      return <sphereGeometry args={[0.2, 40, 40]} />
    case 'dodeca':
      return <dodecahedronGeometry args={[0.22, 0]} />
    default:
      return <boxGeometry args={[0.28, 0.28, 0.28]} />
  }
}

/** Is the pointer event actually aimed at an HTML control layered above the canvas? */
function hitsDomControl(e) {
  const target = e.nativeEvent?.target
  return !!(target && target.closest && target.closest('a, button, input, [role="dialog"], .nav, .loader'))
}

function canInteract() {
  return sceneState.introAt != null && sceneState.heroProgress < 0.55
}

/**
 * The six discipline nodes orbiting the sculpture. Hover reveals the name
 * (a DOM label anchored in 3D space), click travels to the section.
 */
export default function InteractiveObjects({ reduced = false, mobile = false }) {
  const [active, setActive] = useState(null)
  useEffect(() => subscribeActiveNode(setActive), [])

  const groups = useRef([])
  const meshes = useRef([])
  const time = useRef(0)
  const timeScale = useRef(1)

  const total = systemNodes.length
  const radius = mobile ? 2.75 : 3.25

  const { lineGeometry, positions, colors } = useMemo(() => {
    const positions = new Float32Array(total * 2 * 3)
    const colors = new Float32Array(total * 2 * 3)
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    g.setAttribute('color', new THREE.BufferAttribute(colors, 3))
    return { lineGeometry: g, positions, colors }
  }, [total])

  useFrame((state, delta) => {
    const activeId = sceneState.activeNode
    // Orbit slows down while something is highlighted, so it is easy to click.
    timeScale.current = damp(timeScale.current, activeId ? 0.08 : reduced ? 0.15 : 1, 3, delta)
    time.current += delta * timeScale.current
    const t = time.current

    systemNodes.forEach((node, i) => {
      const g = groups.current[i]
      const m = meshes.current[i]
      if (!g || !m) return
      const intro = introAmount(0.6 + i * 0.12, 1.4)
      const a = t * 0.06 + (i / total) * Math.PI * 2
      const r = radius * (0.6 + intro * 0.4) * (1 + sceneState.heroProgress * 0.35)
      // Tilted orbit: objects pass in front of the sculpture low and behind it high.
      g.position.set(Math.cos(a) * r, -Math.sin(a) * 1.5 + Math.sin(a * 2 + i) * 0.2, Math.sin(a) * r * 0.62)

      const isActive = activeId === node.id
      const target = (isActive ? 1.55 : 1) * intro
      const sc = damp(m.scale.x, target, 6, delta)
      m.scale.setScalar(Math.max(0.001, sc))
      m.rotation.x += delta * (0.25 + i * 0.05) * (reduced ? 0.2 : 1)
      m.rotation.y += delta * (0.35 + i * 0.03) * (reduced ? 0.2 : 1)
      const mat = m.material
      mat.emissiveIntensity = damp(mat.emissiveIntensity, isActive ? 1.4 : 0, 6, delta)

      // connection line: core → node
      const o = i * 6
      positions[o] = 0
      positions[o + 1] = 0
      positions[o + 2] = 0
      positions[o + 3] = g.position.x
      positions[o + 4] = g.position.y
      positions[o + 5] = g.position.z
      tmp.copy(isActive ? accent : idleLine).multiplyScalar(intro)
      colors[o] = colors[o + 3] = tmp.r
      colors[o + 1] = colors[o + 4] = tmp.g
      colors[o + 2] = colors[o + 5] = tmp.b
    })
    lineGeometry.attributes.position.needsUpdate = true
    lineGeometry.attributes.color.needsUpdate = true
  })

  const handleOver = (node) => (e) => {
    e.stopPropagation()
    if (!canInteract() || hitsDomControl(e)) return
    setActiveNode(node.id)
    document.body.style.cursor = 'pointer'
  }
  const handleOut = (node) => () => {
    if (sceneState.activeNode === node.id) setActiveNode(null)
    document.body.style.cursor = ''
  }
  const handleClick = (node) => (e) => {
    e.stopPropagation()
    if (!canInteract() || hitsDomControl(e)) return
    document.body.style.cursor = ''
    setActiveNode(null)
    scrollToSection(node.target)
  }

  return (
    <group>
      <lineSegments geometry={lineGeometry} frustumCulled={false}>
        <lineBasicMaterial vertexColors transparent opacity={0.9} depthWrite={false} />
      </lineSegments>

      {systemNodes.map((node, i) => (
        <group key={node.id} ref={(el) => (groups.current[i] = el)}>
          <mesh ref={(el) => (meshes.current[i] = el)} castShadow scale={0.001}>
            <NodeGeometry shape={node.shape} />
            <meshStandardMaterial
              color="#cfcec8"
              metalness={0.7}
              roughness={0.25}
              emissive={COLORS.accent}
              emissiveIntensity={0}
              flatShading={node.shape !== 'sphere' && node.shape !== 'torus'}
            />
          </mesh>
          {/* Larger invisible hit area — easier to hover and to tap on touch screens. */}
          <mesh
            onPointerOver={handleOver(node)}
            onPointerOut={handleOut(node)}
            onClick={handleClick(node)}
          >
            <sphereGeometry args={[mobile ? 0.6 : 0.45, 12, 12]} />
            <meshBasicMaterial transparent opacity={0} depthWrite={false} />
          </mesh>
          <SpatialLabel
            position={[0, 0.42, 0]}
            visible={active === node.id}
            className="node-label"
            parts={[
              { text: String(i + 1).padStart(2, '0'), className: 'node-label__index' },
              { text: node.label, className: 'node-label__name' },
              { text: `→ ${node.targetLabel}`, className: 'node-label__target' },
            ]}
          />
        </group>
      ))}
    </group>
  )
}
