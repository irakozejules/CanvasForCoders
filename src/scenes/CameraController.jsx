import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { sceneState } from '../lib/store'
import { easeInOutCubic } from '../lib/intro'

const damp = THREE.MathUtils.damp

/**
 * Cinematic camera: a slow dolly-in on load, a subtle parallax that follows
 * the cursor, and an orbit + push-in driven by scroll progress.
 */
export default function CameraController({ reduced = false, mobile = false }) {
  const look = useRef(new THREE.Vector3(0, 0, 0))
  const goal = useRef(new THREE.Vector3())
  const lookGoal = useRef(new THREE.Vector3())

  useFrame((state, delta) => {
    const cam = state.camera
    const p = easeInOutCubic(Math.min(1, sceneState.heroProgress))
    const px = reduced ? 0 : sceneState.pointer.x
    const py = reduced ? 0 : sceneState.pointer.y
    const baseDist = mobile ? 11.5 : 9.2
    const dist = baseDist - p * (mobile ? 3 : 3.4)
    const angle = p * 0.75 + px * 0.12

    goal.current.set(Math.sin(angle) * dist, 0.35 + py * 0.45 - p * 0.9, Math.cos(angle) * dist)
    const lookX = mobile ? 0 : 1.6
    lookGoal.current.set(lookX * (1 - p * 0.4) - (mobile ? 0 : 1.1), mobile ? 0.2 - p * 0.4 : -p * 0.4, 0)

    const lambda = reduced ? 10 : 2.4
    cam.position.x = damp(cam.position.x, goal.current.x, lambda, delta)
    cam.position.y = damp(cam.position.y, goal.current.y, lambda, delta)
    cam.position.z = damp(cam.position.z, goal.current.z, lambda, delta)
    look.current.x = damp(look.current.x, lookGoal.current.x, lambda, delta)
    look.current.y = damp(look.current.y, lookGoal.current.y, lambda, delta)
    look.current.z = damp(look.current.z, lookGoal.current.z, lambda, delta)
    cam.lookAt(look.current)
  })

  return null
}
