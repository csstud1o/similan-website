'use client'

import { useEffect, useState } from 'react'
import { motion } from 'motion/react'

type Particle = {
  id: number
  left: number
  size: number
  duration: number
  delay: number
  drift: number
  opacity: number
}

export function GoldenParticles({
  count = 28,
  className = '',
}: {
  count?: number
  className?: string
}) {
  const [particles, setParticles] = useState<Particle[]>([])

  useEffect(() => {
    const next = Array.from({ length: count }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      size: Math.random() * 3 + 1,
      duration: Math.random() * 14 + 12,
      delay: Math.random() * -20,
      drift: Math.random() * 80 - 40,
      opacity: Math.random() * 0.5 + 0.2,
    }))
    setParticles(next)
  }, [count])

  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden
    >
      {particles.map((p) => (
        <motion.span
          key={p.id}
          className="absolute rounded-full bg-secondary"
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size,
            boxShadow: '0 0 8px rgba(244,215,161,0.8)',
          }}
          initial={{ y: '110vh', opacity: 0 }}
          animate={{
            y: '-10vh',
            x: [0, p.drift, 0],
            opacity: [0, p.opacity, p.opacity, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Number.POSITIVE_INFINITY,
            ease: 'linear',
          }}
        />
      ))}
    </div>
  )
}
