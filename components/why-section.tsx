'use client'

import { useRef, useState } from 'react'
import Image from 'next/image'
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react'
import { RevealWords, Rise } from './anim'

const CARDS = [
  {
    title: "Qo‘l mehnati",
    desc: "Har bir taom oshpazlarimiz qo‘lida, sevgi bilan tayyorlanadi.",
    image: '/images/waiter.jpg',
    tag: 'Handmade',
  },
  {
    title: 'Premium mahsulot',
    desc: "Faqat eng yangi va sifatli ingredientlardan foydalanamiz.",
    image: '/images/dessert-waffle.jpg',
    tag: 'Premium',
  },
  {
    title: 'Qulay muhit',
    desc: "Iliq yorug‘lik va sharqona did — har bir tashrif bayramdek.",
    image: '/images/orange-booth.jpg',
    tag: 'Cozy',
  },
]

export function WhySection() {
  return (
    <section
      id="why"
      className="relative overflow-hidden border-y border-border bg-surface py-28 md:py-40"
    >
      <div className="bg-grain absolute inset-0 opacity-40" />
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <div className="mb-16 max-w-3xl">
          <Rise>
            <span className="font-mono text-xs uppercase tracking-[0.4em] text-primary">
              04 — Falsafa
            </span>
          </Rise>
          <h2 className="mt-5 text-balance text-4xl leading-tight sm:text-6xl md:text-7xl">
            <RevealWords text="Nima uchun Similan?" className="gold-gradient-text" />
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {CARDS.map((c, i) => (
            <TiltCard key={c.title} {...c} delay={i * 0.12} />
          ))}
        </div>
      </div>
    </section>
  )
}

function TiltCard({
  title,
  desc,
  image,
  tag,
  delay,
}: {
  title: string
  desc: string
  image: string
  tag: string
  delay: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [hover, setHover] = useState(false)
  const mx = useMotionValue(0.5)
  const my = useMotionValue(0.5)

  const rx = useSpring(useTransform(my, [0, 1], [10, -10]), {
    stiffness: 150,
    damping: 18,
  })
  const ry = useSpring(useTransform(mx, [0, 1], [-12, 12]), {
    stiffness: 150,
    damping: 18,
  })
  const glareX = useTransform(mx, [0, 1], ['0%', '100%'])

  const handleMove = (e: React.MouseEvent) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    mx.set((e.clientX - rect.left) / rect.width)
    my.set((e.clientY - rect.top) / rect.height)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10%' }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: 1000 }}
    >
      <motion.div
        ref={ref}
        onMouseMove={handleMove}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => {
          setHover(false)
          mx.set(0.5)
          my.set(0.5)
        }}
        style={{ rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' }}
        className="group relative overflow-hidden rounded-2xl border border-border bg-surface-2/60 backdrop-blur-xl"
      >
        <div className="relative aspect-[4/5] overflow-hidden">
          <Image
            src={image || '/placeholder.svg'}
            alt={title}
            fill
            sizes="33vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/40 to-transparent" />
          <motion.div
            style={{ left: glareX, opacity: hover ? 0.5 : 0 }}
            className="pointer-events-none absolute -top-1/2 h-[200%] w-1/3 -translate-x-1/2 rotate-12 bg-[linear-gradient(90deg,transparent,rgba(244,215,161,0.4),transparent)] blur-md transition-opacity"
          />
        </div>

        <div
          className="relative p-7"
          style={{ transform: 'translateZ(40px)' }}
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary">
            {tag}
          </span>
          <h3 className="mt-3 font-heading text-3xl text-secondary">{title}</h3>
          <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">
            {desc}
          </p>
        </div>
      </motion.div>
    </motion.div>
  )
}
