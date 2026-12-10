import { useLayoutEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

const v = new THREE.Vector3()

/**
 * A DOM label anchored to a point in 3D space: a "component in space".
 * Each frame the anchor's world position is projected to screen coordinates
 * and the element is moved with a CSS transform. Plain DOM nodes are used
 * (no extra React root), so mounting and unmounting are cheap.
 *
 * parts: [{ text, className, tag }]
 * align: 'center' (centred above the anchor) | 'below' (centred under it) | 'left' (starts at the anchor)
 */
export default function SpatialLabel({ position = [0, 0, 0], visible = true, className = '', parts = [], align = 'center' }) {
  const anchor = useRef()
  const gl = useThree((s) => s.gl)
  const el = useMemo(() => {
    const wrap = document.createElement('div')
    wrap.className = 'spatial-label'
    wrap.setAttribute('aria-hidden', 'true')
    wrap.appendChild(document.createElement('div'))
    return wrap
  }, [])

  useLayoutEffect(() => {
    const parent = gl.domElement.parentNode
    parent.appendChild(el)
    return () => el.remove()
  }, [gl, el])

  const key = JSON.stringify(parts)
  useLayoutEffect(() => {
    const inner = el.firstChild
    inner.replaceChildren(
      ...JSON.parse(key).map((p) => {
        const node = document.createElement(p.tag || 'span')
        if (p.className) node.className = p.className
        node.textContent = p.text
        return node
      }),
    )
  }, [el, key])

  useLayoutEffect(() => {
    el.firstChild.className = `${className}${visible ? ' is-visible' : ''}`
  }, [el, className, visible])

  useFrame(({ camera, size }) => {
    if (!anchor.current) return
    anchor.current.getWorldPosition(v)
    v.project(camera)
    const x = (v.x * 0.5 + 0.5) * size.width
    const y = (-v.y * 0.5 + 0.5) * size.height
    const shift =
      align === 'left' ? 'translate(0, -50%)' : align === 'below' ? 'translate(-50%, 0)' : 'translate(-50%, -100%)'
    el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) ${shift}`
    el.style.visibility = v.z > 1 ? 'hidden' : ''
  })

  return <group ref={anchor} position={position} />
}
