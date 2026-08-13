import './AICoreFallback.css'

/**
 * A pure-CSS stand-in for the WebGL AI Core, used on small/low-power
 * devices so the hero never has to pay for a 3D canvas it can't render
 * smoothly.
 */
export default function AICoreFallback() {
  return (
    <div className="ai-core-fallback" aria-hidden="true">
      <div className="core-ring ring-1" />
      <div className="core-ring ring-2" />
      <div className="core-glow" />
      <div className="core-node n1" />
      <div className="core-node n2" />
      <div className="core-node n3" />
      <div className="core-node n4" />
    </div>
  )
}
