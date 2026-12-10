import { useLayoutEffect } from 'react'
import { useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { COLORS } from './theme'

// Light panels: [form, colour, intensity, position, rotationY, scale]
const PANELS = [
  ['rect', '#ffffff', 3, [0, 5, -6], 0, [12, 1.5, 1]],
  ['rect', '#ffffff', 1.5, [-6, 1, 0], Math.PI / 2, [8, 0.6, 1]],
  ['rect', '#ffffff', 1.2, [6, -1, 2], -Math.PI / 2, [8, 0.4, 1]],
  ['ring', COLORS.accent, 2, [2, 2, 6], 0, [2, 2, 2]],
]

/**
 * Studio reflections built from a few emissive light panels, pre-filtered
 * once with PMREM into scene.environment. No HDR download, and it avoids
 * pulling drei's HDR/EXR loaders into the bundle.
 */
export default function StudioEnvironment({ intensity = 1 }) {
  const gl = useThree((s) => s.gl)
  const scene = useThree((s) => s.scene)

  useLayoutEffect(() => {
    const studio = new THREE.Scene()
    const disposables = []
    for (const [form, color, power, position, rotY, scale] of PANELS) {
      const geometry = form === 'ring' ? new THREE.RingGeometry(0.5, 1, 48) : new THREE.PlaneGeometry(1, 1)
      const material = new THREE.MeshBasicMaterial({
        color: new THREE.Color(color).multiplyScalar(power * intensity),
        side: THREE.DoubleSide,
        toneMapped: false,
      })
      const mesh = new THREE.Mesh(geometry, material)
      mesh.position.set(...position)
      mesh.rotation.y = rotY
      mesh.scale.set(...scale)
      studio.add(mesh)
      disposables.push(geometry, material)
    }

    const pmrem = new THREE.PMREMGenerator(gl)
    const target = pmrem.fromScene(studio, 0.02)
    const previous = scene.environment
    scene.environment = target.texture

    return () => {
      scene.environment = previous
      target.dispose()
      pmrem.dispose()
      disposables.forEach((d) => d.dispose())
    }
  }, [gl, scene, intensity])

  return null
}
