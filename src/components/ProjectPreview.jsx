/**
 * Generative SVG previews. They stand in for project imagery until real
 * documentation is supplied, and animate on hover (see .preview CSS).
 */
/** 01 — Cornell box with a drum and a basket; Bibles and guns float above. */
function Artifacts() {
  const row = [70, 140, 200, 260, 330]
  return (
    <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="400" height="500" fill="#0d0d0e" />
      {/* box: back wall, floor, side walls in perspective */}
      <polygon points="40,230 360,230 310,270 90,270" fill="#b9b1a1" />
      <polygon points="90,270 310,270 310,410 90,410" fill="#cfc7b6" />
      <polygon points="40,230 90,270 90,410 40,460" fill="#6e2618" />
      <polygon points="360,230 310,270 310,410 360,460" fill="#2a3726" />
      <polygon points="40,460 90,410 310,410 360,460" fill="#a59d8d" />
      {/* drum */}
      <path className="pv-float" d="M118 440 L126 380 Q132 352 138 342 L196 342 Q202 352 208 380 L216 440 Z" fill="#3a2418" />
      <ellipse cx="167" cy="342" rx="29" ry="6" fill="#e2d4b6" />
      {/* basket */}
      <path
        className="pv-float pv-float--late"
        d="M244 440 Q232 412 236 392 Q240 380 250 376 L258 336 Q263 310 268 296 Q273 310 278 336 L286 376 Q296 380 300 392 Q304 412 292 440 Z"
        fill="#b49a6e"
      />
      {[400, 418].map((y) => (
        <path key={y} d={`M238 ${y} l6 -6 l6 6 l6 -6 l6 6 l6 -6 l6 6 l6 -6 l6 6 l6 -6 l6 6`} stroke="#1b1410" strokeWidth="2.5" fill="none" />
      ))}
      {/* the row above: Bibles and guns */}
      {row.map((x, i) => (
        <g key={x} className="pv-row" style={{ '--i': i }}>
          {i % 2 === 0 ? (
            <g transform={`translate(${x} 150)`}>
              <rect x="-22" y="-14" width="44" height="28" fill="#141110" stroke="#3a3530" />
              <rect x="-2" y="-9" width="4" height="18" fill="#b8955a" />
              <rect x="-7" y="-4" width="14" height="4" fill="#b8955a" />
            </g>
          ) : (
            <g transform={`translate(${x} 150) rotate(-8)`}>
              <rect x="-34" y="-2" width="22" height="9" fill="#2a1a12" />
              <rect x="-13" y="-4" width="22" height="7" fill="#2a2a2c" />
              <rect x="8" y="-3" width="30" height="2.5" fill="#2a2a2c" />
            </g>
          )}
        </g>
      ))}
      <circle className="pv-accent" cx="352" cy="70" r="5" fill="#ff5a36" />
    </svg>
  )
}

/** 02 — Inherited Sorrow: figures in a pool of light, joined by threads, pages drifting. */
function Stage() {
  const figs = [
    [170, 250, 92],
    [250, 236, 104],
    [330, 256, 112],
    [410, 240, 98],
    [480, 262, 86],
  ]
  return (
    <svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="pv-cone" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff1dc" stopOpacity="0.02" />
          <stop offset="1" stopColor="#fff1dc" stopOpacity="0.16" />
        </linearGradient>
        <radialGradient id="pv-pool" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#fff1dc" stopOpacity="0.22" />
          <stop offset="1" stopColor="#fff1dc" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="640" height="360" fill="#0d0d0e" />
      <polygon points="300,0 340,0 540,300 100,300" fill="url(#pv-cone)" />
      <ellipse cx="320" cy="300" rx="240" ry="34" fill="url(#pv-pool)" />
      {figs.map(([x, top, h], i) => {
        const next = figs[i + 1]
        return (
          <g key={x}>
            {next && (
              <path
                className="pv-thread"
                d={`M${x} ${top} Q${(x + next[0]) / 2} ${Math.min(top, next[1]) - 40} ${next[0]} ${next[1]}`}
                stroke="#ff5a36"
                fill="none"
                strokeWidth="1.2"
              />
            )}
            <rect x={x - 9} y={top} width="18" height={h} rx="9" fill={i === 2 ? '#d9d5cc' : '#5a5753'} />
          </g>
        )
      })}
      {[
        [120, 80, 20],
        [220, 50, -15],
        [400, 70, 30],
        [500, 40, -25],
        [560, 110, 10],
        [80, 140, -30],
      ].map(([x, y, r], i) => (
        <g key={i} className="pv-page" style={{ '--i': i }}>
          <rect x={x} y={y} width="16" height="22" fill="#e8e1d2" opacity="0.7" transform={`rotate(${r} ${x + 8} ${y + 11})`} />
        </g>
      ))}
    </svg>
  )
}

function Waves() {
  const cols = 28
  return (
    <svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="640" height="360" fill="#0e0e0f" />
      {Array.from({ length: cols }, (_, i) => {
        const h = 60 + Math.sin(i * 0.55) * 40 + Math.cos(i * 0.23) * 30
        return (
          <rect
            key={i}
            className="pv-bar"
            style={{ '--i': i }}
            x={40 + i * 20.5}
            y={300 - h}
            width="8"
            height={h}
            fill={i === 17 ? '#ff5a36' : '#b9b8b2'}
            opacity={0.35 + (i % 5) * 0.12}
          />
        )
      })}
      <line x1="30" y1="300" x2="610" y2="300" stroke="#3a3a3d" />
    </svg>
  )
}

function Network() {
  const pts = [
    [90, 120], [170, 70], [250, 150], [140, 220], [300, 250], [330, 110], [220, 300], [70, 300], [320, 330],
  ]
  const edges = [[0, 1], [1, 2], [0, 3], [2, 3], [2, 4], [2, 5], [4, 6], [3, 6], [3, 7], [6, 8], [4, 8], [1, 5]]
  return (
    <svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="400" height="400" fill="#0e0e0f" />
      {edges.map(([a, b], i) => (
        <line key={i} className="pv-edge" x1={pts[a][0]} y1={pts[a][1]} x2={pts[b][0]} y2={pts[b][1]} stroke="#55555a" />
      ))}
      {pts.map(([x, y], i) => (
        <rect
          key={i}
          className="pv-node"
          style={{ '--i': i }}
          x={x - 6}
          y={y - 6}
          width="12"
          height="12"
          fill={i === 2 ? '#ff5a36' : '#e6e5df'}
        />
      ))}
    </svg>
  )
}

function Surface() {
  const lines = 16
  return (
    <svg viewBox="0 0 560 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="560" height="400" fill="#0e0e0f" />
      {Array.from({ length: lines }, (_, k) => {
        let d = ''
        for (let x = 0; x <= 560; x += 10) {
          const y = 90 + k * 18 + Math.sin(x * 0.015 + k * 0.5) * 18 - x * 0.06 + Math.cos(x * 0.04) * 4
          d += `${x === 0 ? 'M' : 'L'}${x} ${y.toFixed(1)} `
        }
        return (
          <path
            key={k}
            className="pv-line"
            style={{ '--i': k }}
            d={d}
            fill="none"
            stroke={k === 9 ? '#ff5a36' : '#8a8984'}
            strokeWidth={k === 9 ? 2 : 1}
            opacity={k === 9 ? 1 : 0.5}
          />
        )
      })}
    </svg>
  )
}

const MAP = { artifacts: Artifacts, stage: Stage, waves: Waves, network: Network, surface: Surface }

export default function ProjectPreview({ variant }) {
  const V = MAP[variant] ?? Network
  return <V />
}
