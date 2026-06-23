'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { motion, useScroll, useTransform } from 'motion/react'
import { RevealWords, Rise } from './anim'

export function Experience() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const clip = useTransform(
    scrollYProgress,
    [0.1, 0.5],
    ['inset(0% 0% 100% 0%)', 'inset(0% 0% 0% 0%)'],
  )
  const brightness = useTransform(scrollYProgress, [0.15, 0.55], [0.5, 1.0])
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.2, 1])
  const brightnessFilter = useTransform(brightness, (b) => `brightness(${b})`)
  const glow = useTransform(scrollYProgress, [0.3, 0.6], [0, 0.7])

  return (
    <section
      id="experience"
      ref={ref}
      className="relative overflow-hidden bg-background py-28 md:py-40"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mb-14 max-w-3xl">
          <Rise>
            <span className="font-mono text-xs uppercase tracking-[0.4em] text-primary">
              01 — Atmosfera
            </span>
          </Rise>
          <h2 className="mt-5 text-balance text-4xl leading-tight sm:text-6xl md:text-7xl text-secondary">
            <RevealWords text="Similan tajribasi" className="gold-gradient-text" />
          </h2>
          <Rise delay={0.15}>
            <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
              Eshikdan kirgan zahotingiz iliq oltin yorug&apos;lik sizni qarshi
              oladi. Chiroqlar birin-ketin yonadi, devorlardagi naqshlar
              jonlanadi — Termiz kechasining yuragiga xush kelibsiz.
            </p>
          </Rise>
        </div>

        {/* cinematic reveal frame */}
        <div className="relative">
          <motion.div
            style={{ clipPath: clip }}
            className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-border md:aspect-[21/9]"
          >
            <motion.div
              style={{ scale: imgScale, filter: brightnessFilter }}
              className="absolute inset-0"
            >
              <Image
                src="/images/restaurant-interior.jpg"
                alt="Similan restorani — hashamatli ichki zal"
                fill
                sizes="100vw"
                className="object-cover object-center"
                priority
              />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
            <motion.div
              style={{ opacity: glow }}
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,rgba(217,164,65,0.3),transparent_60%)] mix-blend-screen"
            />
          </motion.div>

          {/* floating caption chip */}
          <Rise delay={0.2}>
            <div className="absolute -bottom-5 left-6 hidden items-center gap-3 rounded-full border border-border bg-surface/80 px-5 py-3 backdrop-blur-xl md:flex">
              <span className="h-2 w-2 animate-pulse rounded-full bg-primary" />
              <span className="text-sm text-secondary">
                Har kuni 10:00 — 24:00 ochiq
              </span>
            </div>
          </Rise>
        </div>

        {/* stat chips row */}
        <Rise delay={0.3}>
          <div className="mt-20 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              { value: '5+', label: 'Yillik tajriba' },
              { value: '80+', label: 'Menyu taomi' },
              { value: '500+', label: 'Kunlik mehmon' },
              { value: '4.9★', label: "O'rtacha baho" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-border bg-surface/60 px-6 py-5 backdrop-blur-xl text-center"
              >
                <p className="font-heading text-4xl gold-gradient-text">{stat.value}</p>
                <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </Rise>
      </div>
    </section>
  )
}
