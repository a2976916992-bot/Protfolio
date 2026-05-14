import { useEffect } from 'react'
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'

const workflowPaths = [
  'M70 170 C185 72 286 252 422 138 S654 78 770 196',
  'M92 448 C202 344 330 466 436 324 S628 238 758 350',
  'M164 106 C258 212 326 222 430 210 S602 162 704 76',
  'M178 516 C304 454 330 346 466 420 S626 540 742 458',
]

const workflowNodes = [
  { x: 70, y: 170, delay: 0, color: 'cyan' },
  { x: 286, y: 252, delay: 0.45, color: 'violet' },
  { x: 422, y: 138, delay: 0.9, color: 'cyan' },
  { x: 654, y: 78, delay: 1.35, color: 'violet' },
  { x: 770, y: 196, delay: 1.8, color: 'cyan' },
  { x: 92, y: 448, delay: 0.3, color: 'violet' },
  { x: 436, y: 324, delay: 1.05, color: 'cyan' },
  { x: 758, y: 350, delay: 1.65, color: 'violet' },
  { x: 178, y: 516, delay: 0.75, color: 'cyan' },
  { x: 466, y: 420, delay: 1.25, color: 'violet' },
  { x: 742, y: 458, delay: 2.05, color: 'cyan' },
]

const dataPackets = [
  { x: [70, 194, 286, 422, 560, 770], y: [170, 112, 252, 138, 104, 196], delay: 0 },
  { x: [92, 202, 330, 436, 628, 758], y: [448, 344, 466, 324, 238, 350], delay: 1.1 },
  { x: [178, 304, 466, 626, 742], y: [516, 454, 420, 540, 458], delay: 2.2 },
]

export function GeometricBackground() {
  const reducedMotion = useReducedMotion()
  const pointerX = useMotionValue(520)
  const pointerY = useMotionValue(220)
  const glowX = useSpring(pointerX, { stiffness: 80, damping: 28, mass: 0.45 })
  const glowY = useSpring(pointerY, { stiffness: 80, damping: 28, mass: 0.45 })
  const glow = useMotionTemplate`radial-gradient(360px circle at ${glowX}px ${glowY}px, rgba(34,211,238,0.18), rgba(139,92,246,0.08) 34%, transparent 68%)`

  useEffect(() => {
    if (reducedMotion) return undefined

    const handlePointerMove = (event) => {
      pointerX.set(event.clientX)
      pointerY.set(event.clientY)
    }

    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    return () => window.removeEventListener('pointermove', handlePointerMove)
  }, [pointerX, pointerY, reducedMotion])

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:42px_42px]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_18%,rgba(34,211,238,0.16),transparent_30%),radial-gradient(circle_at_28%_72%,rgba(139,92,246,0.17),transparent_34%)]" />
      <motion.div className="absolute inset-0" style={{ background: glow }} />

      <motion.div
        className="absolute left-1/2 top-1/2 h-[78rem] w-[78rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-200/[0.06]"
        animate={reducedMotion ? undefined : { scale: [0.98, 1.02, 0.98], opacity: [0.28, 0.46, 0.28] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />

      <svg
        className="absolute inset-x-[-8%] top-12 h-[76%] w-[116%] text-cyan-200/70"
        viewBox="0 0 840 600"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="workflow-path" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0%" stopColor="rgb(34 211 238)" stopOpacity="0" />
            <stop offset="36%" stopColor="rgb(34 211 238)" stopOpacity="0.54" />
            <stop offset="68%" stopColor="rgb(167 139 250)" stopOpacity="0.38" />
            <stop offset="100%" stopColor="rgb(34 211 238)" stopOpacity="0" />
          </linearGradient>
          <filter id="node-glow" x="-70%" y="-70%" width="240%" height="240%">
            <feGaussianBlur stdDeviation="7" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {workflowPaths.map((path) => (
          <path key={path} d={path} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
        ))}

        {workflowPaths.map((path, index) => (
          <motion.path
            key={`${path}-pulse`}
            d={path}
            fill="none"
            stroke="url(#workflow-path)"
            strokeDasharray="84 360"
            strokeLinecap="round"
            strokeWidth="1.8"
            initial={{ strokeDashoffset: 0 }}
            animate={reducedMotion ? undefined : { strokeDashoffset: [0, -444] }}
            transition={{ duration: 7.5 + index * 0.9, repeat: Infinity, ease: 'linear', delay: index * 0.45 }}
          />
        ))}

        <g opacity="0.12">
          <path d="M72 72H768V528H72z" fill="none" stroke="white" strokeWidth="1" />
          <path d="M72 300H768M420 72V528M188 72L768 528M72 528L652 72" stroke="white" strokeWidth="0.7" />
        </g>

        {workflowNodes.map((node) => (
          <g key={`${node.x}-${node.y}`} filter="url(#node-glow)">
            <motion.circle
              cx={node.x}
              cy={node.y}
              r="18"
              fill={node.color === 'cyan' ? 'rgba(34,211,238,0.08)' : 'rgba(139,92,246,0.08)'}
              stroke={node.color === 'cyan' ? 'rgba(103,232,249,0.52)' : 'rgba(196,181,253,0.46)'}
              strokeWidth="1"
              animate={reducedMotion ? undefined : { r: [15, 24, 15], opacity: [0.38, 0.72, 0.38] }}
              transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut', delay: node.delay }}
            />
            <circle cx={node.x} cy={node.y} r="3.4" fill={node.color === 'cyan' ? '#67e8f9' : '#c4b5fd'} />
          </g>
        ))}

        {dataPackets.map((packet) => (
          <motion.circle
            key={`${packet.x[0]}-${packet.y[0]}`}
            cx={packet.x[0]}
            cy={packet.y[0]}
            r="4.5"
            fill="#f8fafc"
            opacity="0.86"
            animate={reducedMotion ? undefined : { cx: packet.x, cy: packet.y, opacity: [0, 0.9, 0.9, 0] }}
            transition={{ duration: 6.2, repeat: Infinity, ease: [0.45, 0, 0.2, 1], delay: packet.delay }}
          />
        ))}
      </svg>

      <motion.div
        className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-cyan-300/[0.08] via-transparent to-transparent"
        animate={reducedMotion ? undefined : { y: ['-20%', '260%'], opacity: [0, 0.55, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.8),transparent_28%,transparent_72%,rgba(0,0,0,0.72))]" />
    </div>
  )
}
