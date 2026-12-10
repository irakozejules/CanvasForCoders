import * as THREE from 'three'

/**
 * Procedural texture assets generated at runtime with the Canvas 2D API.
 * Nothing is downloaded, so these assets can never be missing.
 */

let dotTexture
/** Soft round sprite used to render points as discs instead of squares. */
export function getDotTexture() {
  if (dotTexture) return dotTexture
  const size = 64
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  const ctx = canvas.getContext('2d')
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
  g.addColorStop(0, 'rgba(255,255,255,1)')
  g.addColorStop(0.45, 'rgba(255,255,255,0.9)')
  g.addColorStop(1, 'rgba(255,255,255,0)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, size, size)
  dotTexture = new THREE.CanvasTexture(canvas)
  return dotTexture
}

let weaveTexture
/**
 * A woven-band pattern: alternating zig-zag (triangle) bands, a geometric
 * language found in hand-woven baskets.
 */
export function getWeaveTexture() {
  if (weaveTexture) return weaveTexture
  const w = 512
  const h = 512
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')
  const natural = '#c9b28a'
  const dark = '#1b1410'
  const accent = '#8c3a22'
  ctx.fillStyle = natural
  ctx.fillRect(0, 0, w, h)

  // fine horizontal weave lines
  ctx.strokeStyle = 'rgba(60,40,20,0.25)'
  ctx.lineWidth = 1
  for (let y = 0; y < h; y += 4) {
    ctx.beginPath()
    ctx.moveTo(0, y)
    ctx.lineTo(w, y)
    ctx.stroke()
  }

  const band = (y, bh, color, teeth) => {
    ctx.fillStyle = color
    const step = w / teeth
    ctx.beginPath()
    ctx.moveTo(0, y + bh)
    for (let i = 0; i <= teeth; i++) {
      ctx.lineTo(i * step, y + bh)
      ctx.lineTo(i * step + step / 2, y)
    }
    ctx.lineTo(w, y + bh)
    ctx.closePath()
    ctx.fill()
  }
  band(70, 46, dark, 16)
  band(190, 34, accent, 24)
  band(250, 34, dark, 24)
  band(370, 52, dark, 12)
  ctx.fillStyle = dark
  ctx.fillRect(0, 456, w, 10)
  ctx.fillRect(0, 30, w, 6)

  weaveTexture = new THREE.CanvasTexture(canvas)
  weaveTexture.colorSpace = THREE.SRGBColorSpace
  weaveTexture.wrapS = THREE.RepeatWrapping
  weaveTexture.wrapT = THREE.ClampToEdgeWrapping
  weaveTexture.repeat.set(2, 1)
  weaveTexture.anisotropy = 4
  return weaveTexture
}
