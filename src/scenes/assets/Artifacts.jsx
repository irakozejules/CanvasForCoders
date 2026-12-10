import { useMemo } from 'react'
import * as THREE from 'three'
import { getWeaveTexture } from './textures'

/**
 * Procedural 3D assets: objects are built from 2D profiles turned on a
 * lathe (THREE.LatheGeometry), the same way a turner shapes wood.
 */

const v2 = (x, y) => new THREE.Vector2(x, y)

/** A tall hand drum: tapered body, hide head, vertical lacing. */
export function Drum({ scale = 1, ...props }) {
  const { body, lacing } = useMemo(() => {
    const profile = [
      v2(0.0, 0.0),
      v2(0.3, 0.0),
      v2(0.33, 0.06),
      v2(0.36, 0.3),
      v2(0.44, 0.65),
      v2(0.55, 1.0),
      v2(0.62, 1.25),
      v2(0.64, 1.36),
      v2(0.6, 1.38),
      v2(0.0, 1.38),
    ]
    const body = new THREE.LatheGeometry(profile, 48)
    const lacing = []
    const n = 18
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2
      lacing.push(a)
    }
    return { body, lacing }
  }, [])

  return (
    <group scale={scale} {...props}>
      <mesh geometry={body} castShadow receiveShadow>
        <meshStandardMaterial color="#4a2c1c" roughness={0.62} metalness={0.05} />
      </mesh>
      {/* hide head */}
      <mesh position={[0, 1.385, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[0.62, 48]} />
        <meshStandardMaterial color="#d8c6a4" roughness={0.9} />
      </mesh>
      {/* lacing pegs and cords */}
      {lacing.map((a, i) => {
        const top = new THREE.Vector3(Math.cos(a) * 0.63, 1.3, Math.sin(a) * 0.63)
        const bottom = new THREE.Vector3(Math.cos(a + 0.18) * 0.46, 0.68, Math.sin(a + 0.18) * 0.46)
        const mid = top.clone().add(bottom).multiplyScalar(0.5)
        const len = top.distanceTo(bottom)
        const quat = new THREE.Quaternion().setFromUnitVectors(
          new THREE.Vector3(0, 1, 0),
          top.clone().sub(bottom).normalize(),
        )
        return (
          <mesh key={i} position={mid} quaternion={quat} castShadow>
            <cylinderGeometry args={[0.012, 0.012, len, 5]} />
            <meshStandardMaterial color="#d9ccb0" roughness={0.8} />
          </mesh>
        )
      })}
    </group>
  )
}

/** A lidded woven basket with a tall pointed lid. */
export function Basket({ scale = 1, ...props }) {
  const geometry = useMemo(() => {
    const profile = [
      v2(0.0, 0.0),
      v2(0.22, 0.0),
      v2(0.3, 0.06),
      v2(0.37, 0.22),
      v2(0.39, 0.4),
      v2(0.35, 0.58),
      v2(0.3, 0.64),
      v2(0.33, 0.68),
      v2(0.3, 0.8),
      v2(0.22, 0.98),
      v2(0.13, 1.18),
      v2(0.06, 1.38),
      v2(0.02, 1.5),
      v2(0.0, 1.52),
    ]
    return new THREE.LatheGeometry(profile, 64)
  }, [])
  const map = useMemo(() => getWeaveTexture(), [])

  return (
    <group scale={scale} {...props}>
      <mesh geometry={geometry} castShadow receiveShadow>
        <meshStandardMaterial map={map} roughness={0.85} side={THREE.DoubleSide} />
      </mesh>
    </group>
  )
}
