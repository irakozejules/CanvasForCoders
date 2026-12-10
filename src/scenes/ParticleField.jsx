import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { sceneState } from '../lib/store'
import { COLORS } from './theme'

const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uSize;
  uniform float uScroll;
  attribute float aScale;
  attribute float aSeed;
  varying float vAlpha;
  varying float vAccent;
  void main() {
    vec3 p = position;
    float t = uTime * 0.12;
    p.x += sin(t * 1.3 + aSeed * 6.2831) * 0.45;
    p.y += cos(t + aSeed * 12.0) * 0.3 + uScroll * (aScale * 2.5);
    p.z += sin(t * 0.7 + aSeed * 3.0) * 0.35;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    float depth = -mv.z;
    gl_PointSize = uSize * aScale * uPixelRatio * (10.0 / depth);
    vAlpha = smoothstep(28.0, 5.0, depth) * (0.25 + 0.75 * aScale);
    vAccent = step(0.955, aSeed);
  }
`

const fragmentShader = /* glsl */ `
  uniform vec3 uColor;
  uniform vec3 uAccent;
  varying float vAlpha;
  varying float vAccent;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.05, d);
    vec3 c = mix(uColor, uAccent, vAccent);
    gl_FragColor = vec4(c, a * vAlpha);
  }
`

/** Ambient drifting dust. All motion runs on the GPU in the vertex shader. */
export default function ParticleField({ count = 1600, reduced = false }) {
  const group = useRef()
  const material = useRef()
  const dpr = useThree((s) => s.viewport.dpr)

  const geometry = useMemo(() => {
    const pos = new Float32Array(count * 3)
    const scale = new Float32Array(count)
    const seed = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 30
      pos[i * 3 + 1] = (Math.random() - 0.5) * 18
      pos[i * 3 + 2] = -14 + Math.random() * 20
      scale[i] = Math.pow(Math.random(), 2.2) * 0.9 + 0.1
      seed[i] = Math.random()
    }
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    g.setAttribute('aScale', new THREE.BufferAttribute(scale, 1))
    g.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1))
    return g
  }, [count])

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPixelRatio: { value: 1 },
      uSize: { value: 9 },
      uScroll: { value: 0 },
      uColor: { value: new THREE.Color(COLORS.ink) },
      uAccent: { value: new THREE.Color(COLORS.accent) },
    }),
    [],
  )

  useFrame((state, delta) => {
    const u = material.current.uniforms
    u.uTime.value += delta * (reduced ? 0.1 : 1)
    u.uPixelRatio.value = dpr
    u.uScroll.value = sceneState.heroProgress
    if (!reduced && group.current) {
      // Particles respond to the pointer with depth parallax.
      group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, sceneState.pointer.x * 0.12, 1.5, delta)
      group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, -sceneState.pointer.y * 0.06, 1.5, delta)
    }
  })

  return (
    <group ref={group}>
      <points geometry={geometry} frustumCulled={false}>
        <shaderMaterial
          ref={material}
          vertexShader={vertexShader}
          fragmentShader={fragmentShader}
          uniforms={uniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  )
}
