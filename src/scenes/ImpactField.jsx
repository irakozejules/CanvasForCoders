import './setupThree'
import { useLayoutEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import StudioEnvironment from './StudioEnvironment'
import SpatialLabel from './SpatialLabel'
import { COLORS } from './theme'

const MAX = 500 // the largest figure: every dot exists once, and is reused
const GAP = 0.2

const COLOR_ON = new THREE.Color(COLORS.ink)
const COLOR_OFF = new THREE.Color('#2a2a2c')
const COLOR_HOVER = new THREE.Color(COLORS.accent)

/** Grid slot for dot i of n: a centred waffle chart, filled row by row. */
function slot(i, n, cols, out) {
  const rows = Math.ceil(n / cols)
  const used = Math.min(cols, n)
  const col = i % cols
  const row = Math.floor(i / cols)
  out.set((col - (used - 1) / 2) * GAP, ((rows - 1) / 2 - row) * GAP, 0)
  return out
}

/**
 * A unit chart in 3D: one InstancedMesh of MAX dots. The first `value` dots
 * fly into a grid (staggered, one after another); the rest drift back as dust.
 * Hovering a dot raycasts its instance id and labels it in space.
 */
function Dots({ value, each, mobile, reduced }) {
  const mesh = useRef()
  const group = useRef()
  const [hover, setHover] = useState(null)
  const cols = mobile ? 20 : 25

  // Current and target state per dot: position (xyz) + scale.
  const state = useMemo(() => {
    const dust = new Float32Array(MAX * 3)
    for (let i = 0; i < MAX; i++) {
      // Dust sits behind the chart, in a loose slab.
      dust[i * 3] = (Math.random() - 0.5) * 9
      dust[i * 3 + 1] = (Math.random() - 0.5) * 5
      dust[i * 3 + 2] = -2 - Math.random() * 4
    }
    return { cur: dust.slice(), curScale: new Float32Array(MAX), dust, changedAt: 0 }
  }, [])

  const dummy = useMemo(() => new THREE.Object3D(), [])
  const target = useMemo(() => new THREE.Vector3(), [])

  // A new figure restarts the stagger.
  useLayoutEffect(() => {
    state.changedAt = performance.now() / 1000
    setHover(null)
  }, [value, state])

  // Colours change only with the figure or the hovered dot.
  useLayoutEffect(() => {
    const m = mesh.current
    for (let i = 0; i < MAX; i++) m.setColorAt(i, i === hover ? COLOR_HOVER : i < value ? COLOR_ON : COLOR_OFF)
    m.instanceColor.needsUpdate = true
  }, [value, hover])

  useFrame((s, delta) => {
    const m = mesh.current
    const t = performance.now() / 1000
    const since = t - state.changedAt
    const { cur, curScale, dust } = state
    for (let i = 0; i < MAX; i++) {
      const on = i < value
      // Dots join the grid one after another; leaving dots go all at once.
      const delay = reduced || !on ? 0 : (i / value) * 0.9
      if (since >= delay) {
        if (on) slot(i, value, cols, target)
        else target.set(dust[i * 3], dust[i * 3 + 1], dust[i * 3 + 2])
        const k = reduced ? 1 : 1 - Math.exp(-7 * delta)
        cur[i * 3] += (target.x - cur[i * 3]) * k
        cur[i * 3 + 1] += (target.y - cur[i * 3 + 1]) * k
        cur[i * 3 + 2] += (target.z - cur[i * 3 + 2]) * k
        curScale[i] += ((on ? 1 : 0.45) * (i === hover ? 1.7 : 1) - curScale[i]) * k
      }
      // A slow wave runs through the chart.
      const wave = on && !reduced ? Math.sin(t * 1.4 + (i % cols) * 0.35 + Math.floor(i / cols) * 0.25) * 0.05 : 0
      dummy.position.set(cur[i * 3], cur[i * 3 + 1], cur[i * 3 + 2] + wave)
      dummy.scale.setScalar(curScale[i])
      dummy.updateMatrix()
      m.setMatrixAt(i, dummy.matrix)
    }
    m.instanceMatrix.needsUpdate = true

    // The chart turns slightly toward the pointer.
    if (!reduced) {
      group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, s.pointer.x * 0.25, 3, delta)
      group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, -s.pointer.y * 0.15, 3, delta)
    }
  })

  const label = hover != null ? slot(hover, value, cols, new THREE.Vector3()) : null

  return (
    <group ref={group}>
      <instancedMesh
        ref={mesh}
        args={[null, null, MAX]}
        onPointerMove={(e) => {
          e.stopPropagation()
          setHover(e.instanceId < value ? e.instanceId : null)
        }}
        onPointerOut={() => setHover(null)}
      >
        <boxGeometry args={[0.12, 0.12, 0.12]} />
        <meshStandardMaterial roughness={0.35} metalness={0.55} />
      </instancedMesh>
      <SpatialLabel
        position={label ? [label.x, label.y + 0.14, 0] : [0, 0, 0]}
        visible={hover != null}
        className="node-label node-label--impact"
        parts={[{ text: hover != null ? `${each[0].toUpperCase()}${each.slice(1)} ${hover + 1} of ${value}+` : '', className: 'node-label__name' }]}
      />
    </group>
  )
}

export default function ImpactField({ value, each, running, mobile, reduced }) {
  return (
    <Canvas
      frameloop={running ? 'always' : 'never'}
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, mobile ? 11 : 9.5], fov: 32 }}
      gl={{ antialias: true, powerPreference: 'high-performance' }}
      aria-hidden="true"
    >
      <color attach="background" args={[COLORS.bg]} />
      <fog attach="fog" args={[COLORS.bg, 9, 16]} />
      <ambientLight intensity={0.35} />
      <directionalLight position={[3, 4, 6]} intensity={2.2} />
      <pointLight position={[-4, -2, 3]} intensity={18} color={COLORS.accent} />
      <StudioEnvironment intensity={0.6} />
      <Dots value={value} each={each} mobile={mobile} reduced={reduced} />
    </Canvas>
  )
}
