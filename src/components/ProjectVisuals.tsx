/** Small generative CSS/SVG visuals — one distinct look per project, no external assets. */

export function NeuralVisual() {
  const nodes = [
    [20, 30], [20, 70], [50, 15], [50, 50], [50, 85], [80, 35], [80, 65]
  ]
  const edges = [
    [0, 2], [0, 3], [1, 3], [1, 4], [2, 5], [3, 5], [3, 6], [4, 6]
  ]
  return (
    <svg viewBox="0 0 100 100" className="project-visual" preserveAspectRatio="xMidYMid meet">
      {edges.map(([a, b], i) => (
        <line
          key={i}
          x1={nodes[a][0]} y1={nodes[a][1]}
          x2={nodes[b][0]} y2={nodes[b][1]}
          stroke="var(--cyan)" strokeOpacity="0.35" strokeWidth="0.6"
        />
      ))}
      {nodes.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 3 : 2} fill={i % 2 ? 'var(--violet)' : 'var(--cyan)'} />
      ))}
    </svg>
  )
}

export function BatteryVisual() {
  return (
    <svg viewBox="0 0 100 100" className="project-visual" preserveAspectRatio="xMidYMid meet">
      <rect x="30" y="18" width="40" height="70" rx="6" fill="none" stroke="var(--emerald)" strokeWidth="1.4" />
      <rect x="42" y="10" width="16" height="8" rx="2" fill="var(--emerald)" fillOpacity="0.6" />
      <rect x="34" y="60" width="32" height="24" rx="2" fill="var(--emerald)" fillOpacity="0.35" />
      <rect x="34" y="42" width="32" height="14" rx="2" fill="var(--emerald)" fillOpacity="0.2" />
      <polyline points="20,50 40,50 46,38 54,62 60,50 80,50" fill="none" stroke="var(--cyan)" strokeWidth="1.2" />
    </svg>
  )
}

export function VotingVisual() {
  return (
    <svg viewBox="0 0 100 100" className="project-visual" preserveAspectRatio="xMidYMid meet">
      <rect x="25" y="30" width="50" height="40" rx="4" fill="none" stroke="var(--violet)" strokeWidth="1.4" />
      <path d="M25 34 L50 54 L75 34" fill="none" stroke="var(--violet)" strokeWidth="1.2" />
      <circle cx="50" cy="20" r="8" fill="none" stroke="var(--cyan)" strokeWidth="1.2" />
      <path d="M46 20 l3 3 l6 -6" fill="none" stroke="var(--cyan)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="40" y="76" width="20" height="4" rx="2" fill="var(--emerald)" fillOpacity="0.5" />
    </svg>
  )
}

export const projectVisuals = {
  neural: NeuralVisual,
  battery: BatteryVisual,
  voting: VotingVisual
}
