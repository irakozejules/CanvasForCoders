import './setupThree'
import { useMemo, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import SpatialLabel from './SpatialLabel'
import { COLORS } from './theme'
import { LAND_MASK, LATTICE_SIZE } from '../data/landMask'
import { smoothstep } from '../lib/intro'

const R = 2
const damp = THREE.MathUtils.damp

/** Latitude/longitude (degrees) → a point on the sphere. */
function toVec3(lat, lon, r = R) {
  const phi = THREE.MathUtils.degToRad(90 - lat)
  const theta = THREE.MathUtils.degToRad(lon + 180)
  return new THREE.Vector3(-r * Math.sin(phi) * Math.cos(theta), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(theta))
}

/**
 * The world as dots: a Fibonacci lattice over the sphere, split into land and
 * ocean with a precomputed bit mask (data/landMask.js).
 */
function useWorldDots() {
  return useMemo(() => {
    const bits = Uint8Array.from(atob(LAND_MASK), (c) => c.charCodeAt(0))
    const land = []
    const ocean = []
    const golden = Math.PI * (3 - Math.sqrt(5))
    for (let i = 0; i < LATTICE_SIZE; i++) {
      const y = 1 - (i / (LATTICE_SIZE - 1)) * 2
      const r = Math.sqrt(1 - y * y)
      const th = golden * i
      const p = [Math.cos(th) * r * R, y * R, Math.sin(th) * r * R]
      const isLand = (bits[i >> 3] >> (i & 7)) & 1
      if (isLand) land.push(...p)
      else if (i % 3 === 0) ocean.push(...p) // a sparser grid for the oceans
    }
    const make = (arr) => {
      const g = new THREE.BufferGeometry()
      g.setAttribute('position', new THREE.Float32BufferAttribute(arr, 3))
      return g
    }
    return { land: make(land), ocean: make(ocean) }
  }, [])
}

/** A soft halo around the planet: back faces of a slightly larger sphere, fading out at its rim. */
const atmosphereShader = {
  vertexShader: /* glsl */ `
    varying vec3 vNormal;
    void main() {
      vNormal = normalize(normalMatrix * normal);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: /* glsl */ `
    uniform vec3 uColor;
    varying vec3 vNormal;
    void main() {
      // Back faces: d is 0 at the outer silhouette and grows toward the planet's edge.
      float d = clamp(-dot(vNormal, vec3(0.0, 0.0, 1.0)), 0.0, 1.0);
      gl_FragColor = vec4(uColor, pow(d, 2.2) * 0.55);
    }
  `,
}

/**
 * The route: a tube along the great circle, lifted off the surface. The
 * shader draws it up to uProgress with a bright tail behind the head, and once
 * complete lets a slow pulse travel from Kigali to New York.
 */
const arcShader = {
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: /* glsl */ `
    uniform float uProgress;
    uniform float uTime;
    uniform vec3 uColor;
    varying vec2 vUv;
    void main() {
      if (vUv.x > uProgress) discard;
      float tail = smoothstep(uProgress - 0.28, uProgress, vUv.x);
      float done = step(0.999, uProgress);
      float f = fract(vUv.x - uTime * 0.18);
      float pulse = done * smoothstep(0.0, 0.06, f) * (1.0 - smoothstep(0.06, 0.14, f));
      float glow = 0.38 + tail * 0.9 * (1.0 - done) + pulse * 0.8;
      gl_FragColor = vec4(uColor * (0.8 + glow), min(1.0, glow));
    }
  `,
}

/** A soft round sprite texture for the comet's glow, drawn once with Canvas 2D. */
function useGlowTexture() {
  return useMemo(() => {
    const c = document.createElement('canvas')
    c.width = c.height = 64
    const g = c.getContext('2d')
    const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32)
    grd.addColorStop(0, 'rgba(255,255,255,1)')
    grd.addColorStop(0.25, 'rgba(255,170,140,0.65)')
    grd.addColorStop(1, 'rgba(255,90,54,0)')
    g.fillStyle = grd
    g.fillRect(0, 0, 64, 64)
    const t = new THREE.CanvasTexture(c)
    t.colorSpace = THREE.SRGBColorSpace
    return t
  }, [])
}

/** A round dot sprite, so points render as discs rather than squares. */
function useDiscTexture() {
  return useMemo(() => {
    const c = document.createElement('canvas')
    c.width = c.height = 32
    const g = c.getContext('2d')
    g.fillStyle = '#fff'
    g.beginPath()
    g.arc(16, 16, 14, 0, Math.PI * 2)
    g.fill()
    return new THREE.CanvasTexture(c)
  }, [])
}

/** Two expanding rings marking a city, lying flat on the surface. */
function CityMarker({ position, active, reduced, phase = 0 }) {
  const rings = useRef([])
  const quaternion = useMemo(
    () => new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), position.clone().normalize()),
    [position],
  )
  useFrame((state) => {
    rings.current.forEach((ring, k) => {
      if (!ring) return
      const t = reduced ? 0.4 : (state.clock.elapsedTime * 0.5 + k * 0.5 + phase) % 1
      ring.scale.setScalar(0.4 + t * (active ? 2.6 : 1.8))
      ring.material.opacity = (1 - t) * (active ? 0.9 : 0.55)
    })
  })
  return (
    <group position={position} quaternion={quaternion}>
      {[0, 1].map((k) => (
        <mesh key={k} ref={(el) => (rings.current[k] = el)} position-z={0.01}>
          <ringGeometry args={[0.07, 0.085, 48]} />
          <meshBasicMaterial color={COLORS.accent} transparent depthWrite={false} side={THREE.DoubleSide} />
        </mesh>
      ))}
      <mesh position-z={0.02}>
        <circleGeometry args={[0.04, 24]} />
        <meshBasicMaterial color={COLORS.accent} />
      </mesh>
    </group>
  )
}

function World({ cities, progress, active, setActive, onSelect, reduced, mobile }) {
  const group = useRef()
  const arcMat = useRef()
  const comet = useRef()
  const shown = useRef(0)
  const [facing, setFacing] = useState(() => cities.map(() => true))
  const dots = useWorldDots()
  const glow = useGlowTexture()
  const disc = useDiscTexture()

  const points = useMemo(() => cities.map((c) => toVec3(c.lat, c.lon)), [cities])
  const dirs = useMemo(() => points.map((p) => p.clone().normalize()), [points])

  // Great-circle route, lifted into an arch over the Atlantic.
  const curve = useMemo(() => {
    const [a, b] = dirs
    const angle = a.angleTo(b)
    const axis = new THREE.Vector3().crossVectors(a, b).normalize()
    const pts = []
    for (let i = 0; i <= 80; i++) {
      const t = i / 80
      pts.push(a.clone().applyAxisAngle(axis, angle * t).multiplyScalar(R + Math.sin(Math.PI * t) * 0.75))
    }
    return new THREE.CatmullRomCurve3(pts)
  }, [dirs])

  const uniforms = useMemo(
    () => ({
      arc: { uProgress: { value: 0 }, uTime: { value: 0 }, uColor: { value: new THREE.Color(COLORS.accent) } },
      atmosphere: { uColor: { value: new THREE.Color('#ff8a66') } },
    }),
    [],
  )

  const view = useMemo(() => new THREE.Vector3(), [])
  const tmp = useMemo(() => new THREE.Vector3(), [])

  useFrame((state, delta) => {
    // Scroll progress (0 → 1 through the story), eased so the camera glides.
    shown.current = reduced ? progress.current : damp(shown.current, progress.current, 4, delta)
    const p = shown.current
    const travel = smoothstep(0.42, 0.8, p) // 0 at Kigali → 1 at New York

    // Camera: follows the route between the two cities, pulling back mid-flight.
    view.copy(dirs[0]).lerp(dirs[1], travel).normalize()
    view.y += 0.18
    view.normalize()
    const near = mobile ? 8.6 : 7.2
    const dist = near + Math.sin(Math.PI * travel) * 2.4 - (1 - smoothstep(0, 0.3, p)) * 0.6
    state.camera.position.copy(view).multiplyScalar(dist)
    state.camera.lookAt(0, 0, 0)

    // The route draws in as you scroll; a comet rides its head.
    const u = arcMat.current.uniforms
    u.uProgress.value = travel
    u.uTime.value = reduced ? 0 : state.clock.elapsedTime
    curve.getPointAt(Math.min(0.999, Math.max(0.001, travel)), comet.current.position)
    comet.current.visible = travel > 0.002 && travel < 0.998
    const pulse = reduced ? 1 : 1 + Math.sin(state.clock.elapsedTime * 6) * 0.12
    comet.current.scale.setScalar(0.42 * pulse)

    // A little parallax with the pointer.
    if (!reduced) {
      group.current.rotation.y = damp(group.current.rotation.y, state.pointer.x * 0.1, 3, delta)
      group.current.rotation.x = damp(group.current.rotation.x, -state.pointer.y * 0.06, 3, delta)
    }

    // City labels hide when their city turns away.
    tmp.copy(state.camera.position).normalize()
    const next = dirs.map((d) => d.dot(tmp) > 0.2)
    if (next.some((v, i) => v !== facing[i])) setFacing(next)
  })

  return (
    <group ref={group}>
      {/* Dark core: hides the far side and gives the globe its volume. */}
      <mesh>
        <sphereGeometry args={[R * 0.99, 64, 64]} />
        <meshStandardMaterial color="#0c0c0e" roughness={0.85} metalness={0.1} />
      </mesh>
      <points geometry={dots.ocean}>
        <pointsMaterial map={disc} alphaTest={0.4} size={0.022} color="#3c3c40" sizeAttenuation />
      </points>
      <points geometry={dots.land}>
        <pointsMaterial map={disc} alphaTest={0.4} size={0.04} color={COLORS.ink} sizeAttenuation />
      </points>
      <mesh scale={1.12}>
        <sphereGeometry args={[R, 64, 64]} />
        <shaderMaterial
          {...atmosphereShader}
          uniforms={uniforms.atmosphere}
          side={THREE.BackSide}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      <mesh>
        <tubeGeometry args={[curve, 160, 0.014, 8, false]} />
        <shaderMaterial ref={arcMat} {...arcShader} uniforms={uniforms.arc} transparent depthWrite={false} blending={THREE.AdditiveBlending} />
      </mesh>
      <sprite ref={comet}>
        <spriteMaterial map={glow} transparent depthWrite={false} blending={THREE.AdditiveBlending} />
      </sprite>

      {cities.map((c, i) => (
        <group key={c.id}>
          <CityMarker position={points[i]} active={active === c.id} reduced={reduced} phase={i * 0.3} />
          <mesh
            position={points[i]}
            onPointerOver={(e) => {
              e.stopPropagation()
              setActive(c.id)
              document.body.style.cursor = 'pointer'
            }}
            onPointerOut={() => {
              setActive(null)
              document.body.style.cursor = ''
            }}
            onClick={(e) => {
              e.stopPropagation()
              document.body.style.cursor = ''
              onSelect(c.id)
            }}
          >
            {/* Invisible, generous hit area. */}
            <sphereGeometry args={[0.2, 12, 12]} />
            <meshBasicMaterial transparent opacity={0} depthWrite={false} />
          </mesh>
          <SpatialLabel
            position={points[i].clone().multiplyScalar(1.07).toArray()}
            visible={facing[i]}
            className={`node-label node-label--city${active === c.id ? ' is-active' : ''}`}
            parts={[
              { text: c.name, className: 'node-label__name' },
              ...(mobile ? [] : [{ text: c.short, className: 'node-label__target' }]),
            ]}
          />
        </group>
      ))}
    </group>
  )
}

/**
 * Education globe. `progress` is a ref (0 → 1) written by the scroll story in
 * JourneyBlock, read every frame without re-rendering React.
 */
export default function JourneyGlobe({ cities, progress, active, setActive, onSelect, running, reduced, mobile }) {
  return (
    <Canvas
      frameloop={running ? 'always' : 'never'}
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 7], fov: 34, near: 0.1, far: 40 }}
      gl={{ antialias: true, powerPreference: 'high-performance' }}
      aria-hidden="true"
    >
      <color attach="background" args={[COLORS.bg]} />
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 3, 5]} intensity={1.2} />
      <World cities={cities} progress={progress} active={active} setActive={setActive} onSelect={onSelect} reduced={reduced} mobile={mobile} />
    </Canvas>
  )
}
