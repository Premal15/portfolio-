const NODES = ['ANGULAR', 'NODE', 'REACT', 'MONGO', 'API', 'SOCKET']

// Fixed hexagonal layout — no runtime randomness, so it renders identically every time.
const positions = [
  { x: 50, y: 8 },
  { x: 88, y: 30 },
  { x: 88, y: 70 },
  { x: 50, y: 92 },
  { x: 12, y: 70 },
  { x: 12, y: 30 },
]

export default function HeroFallback() {
  return (
    <div className="relative w-full h-full flex items-center justify-center" aria-hidden="true">
      <svg viewBox="0 0 100 100" className="w-full h-full max-w-[420px] max-h-[420px] opacity-90">
        <defs>
          <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#5B7CFA" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#5B7CFA" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="50" cy="50" r="30" fill="url(#coreGlow)" />
        {positions.map((p, i) => (
          <line
            key={NODES[i]}
            x1="50"
            y1="50"
            x2={p.x}
            y2={p.y}
            stroke="#5B7CFA"
            strokeWidth="0.3"
            opacity="0.25"
          />
        ))}
        <polygon
          points="50,32 66,41 66,59 50,68 34,59 34,41"
          fill="none"
          stroke="#5B7CFA"
          strokeWidth="0.6"
          opacity="0.55"
        />
        <polygon
          points="50,32 66,41 66,59 50,68 34,59 34,41"
          fill="#12141a"
          opacity="0.6"
        />
        {positions.map((p, i) => (
          <g key={NODES[i]}>
            <circle cx={p.x} cy={p.y} r="1.6" fill="#37E29A" />
          </g>
        ))}
      </svg>
      <div className="absolute inset-0 pointer-events-none">
        {positions.map((p, i) => (
          <span
            key={NODES[i]}
            className="absolute font-mono text-[9px] tracking-wider text-faint -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${p.x}%`, top: `${p.y}%` }}
          >
            {NODES[i]}
          </span>
        ))}
      </div>
    </div>
  )
}
