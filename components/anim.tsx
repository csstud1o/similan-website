'use client'

import { useRef, useState, type ReactNode } from 'react'
import { motion, useInView } from 'motion/react'

/* ------------------------------------------------------------------ */
/* Magnetic button                                                     */
/* ------------------------------------------------------------------ */
export function MagneticButton({
  children,
  className = '',
  onClick,
  strength = 0.4,
}: {
  children: ReactNode
  className?: string
  onClick?: () => void
  strength?: number
}) {
  const ref = useRef<HTMLButtonElement>(null)
  const [pos, setPos] = useState({ x: 0, y: 0 })

  const handleMove = (e: React.MouseEvent) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = (e.clientX - (rect.left + rect.width / 2)) * strength
    const y = (e.clientY - (rect.top + rect.height / 2)) * strength
    setPos({ x, y })
  }

  return (
    <motion.button
      ref={ref}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={() => setPos({ x: 0, y: 0 })}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: 'spring', stiffness: 200, damping: 15 }}
      className={className}
    >
      {children}
    </motion.button>
  )
}

/* ------------------------------------------------------------------ */
/* Letter-reveal heading                                               */
/* ------------------------------------------------------------------ */
export function RevealWords({
  text,
  className = '',
  delay = 0,
  once = true,
}: {
  text: string
  className?: string
  delay?: number
  once?: boolean
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once, margin: '-10%' })
  const words = text.split(' ')

  return (
    <span ref={ref} className="inline-flex flex-wrap">
      {words.map((word, i) => (
        <span key={i} className="mr-[0.25em] inline-block overflow-hidden py-[0.05em]">
          <motion.span
            className={`inline-block ${className}`}
            initial={{ y: '110%', filter: 'blur(10px)', opacity: 0 }}
            animate={
              inView
                ? { y: '0%', filter: 'blur(0px)', opacity: 1 }
                : { y: '110%', filter: 'blur(10px)', opacity: 0 }
            }
            transition={{
              duration: 0.8,
              delay: delay + i * 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  )
}

/* ------------------------------------------------------------------ */
/* Fade / rise on scroll                                               */
/* ------------------------------------------------------------------ */
export function Rise({
  children,
  className = '',
  delay = 0,
  y = 40,
}: {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-12%' })
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}
