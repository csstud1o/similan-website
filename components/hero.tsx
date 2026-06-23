'use client'

import { useRef } from 'react'
import Image from 'next/image'
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
  type MotionValue,
} from 'motion/react'
import { MagneticButton } from './anim'
import { GoldenParticles } from './golden-particles'

const WORDS = ['HAR', 'BIR', 'TAOM', '—', 'BAYRAM']

function FloatingDish({
  src,
  alt,
  className,
  depth,
  scrollY,
  rangeY,
  mx,
  my,
  rotate,
}: {
  src: string
  alt: string
  className: string
  depth: number
  scrollY: MotionValue<number>
  rangeY: [number, number]
  mx: MotionValue<number>
  my: MotionValue<number>
  rotate: [number, number]
}) {
  const y = useTransform(scrollY, [0, 1], rangeY)
  const r = useTransform(scrollY, [0, 1], rotate)
  const px = useTransform(mx, (v) => v * depth)
  const py = useTransform(my, (v) => v * depth)
  return (
    <motion.div
      style={{ y, rotate: r, x: px, translateY: py }}
      className={`absolute will-change-transform ${className}`}
    >
      <motion.div
        animate={{ y: [0, -16, 0] }}
        transition={{
          duration: 6 + depth * 8,
          repeat: Number.POSITIVE_INFINITY,
          ease: 'easeInOut',
        }}
        className="relative h-full w-full overflow-hidden rounded-full border border-primary/30 shadow-[0_30px_80px_-20px_rgba(217,164,65,0.5)]"
      >
        <Image src={src} alt={alt} fill sizes="40vw" className="object-cover" />
        <div className="absolute inset-0 rounded-full ring-1 ring-inset ring-secondary/20" />
      </motion.div>
    </motion.div>
  )
}

export function Hero() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })

  // cursor parallax
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const smx = useSpring(mx, { stiffness: 60, damping: 18 })
  const smy = useSpring(my, { stiffness: 60, damping: 18 })

  const handleMouse = (e: React.MouseEvent) => {
    const { innerWidth, innerHeight } = window
    mx.set((e.clientX / innerWidth - 0.5) * 60)
    my.set((e.clientY / innerHeight - 0.5) * 60)
  }

  const textY = useTransform(scrollYProgress, [0, 1], [0, -120])
  const textOpacity = useTransform(scrollYProgress, [0, 0.55], [1, 0])
  const glowScale = useTransform(scrollYProgress, [0, 1], [1, 1.6])
  const vignette = useTransform(scrollYProgress, [0, 1], [0.5, 0.9])

  return (
    <section
      id="top"
      ref={ref}
      onMouseMove={handleMouse}
      className="relative h-[200vh]"
    >
      <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden">
        {/* layered background */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_30%,#241a0f_0%,#0c0905_55%,#060403_100%)]" />
        <motion.div
          style={{ scale: glowScale }}
          className="absolute left-1/2 top-1/2 h-[60vh] w-[60vh] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(217,164,65,0.28),transparent_70%)] blur-2xl"
        />
        <div className="bg-grain absolute inset-0 opacity-60" />
        <GoldenParticles count={36} />

        {/* floating dishes */}
        <FloatingDish
          src="/images/menu-pizza.png"
          alt="Pitsa"
          depth={1.1}
          scrollY={scrollYProgress}
          rangeY={[0, -260]}
          rotate={[-8, 14]}
          mx={smx}
          my={smy}
          className="left-[6%] top-[16%] h-[34vw] w-[34vw] max-h-[340px] max-w-[340px] md:left-[10%] md:top-[14%]"
        />
        <FloatingDish
          src="/images/menu-shawarma.png"
          alt="Shaurma"
          depth={0.55}
          scrollY={scrollYProgress}
          rangeY={[0, 220]}
          rotate={[6, -12]}
          mx={smx}
          my={smy}
          className="right-[4%] top-[12%] h-[30vw] w-[30vw] max-h-[300px] max-w-[300px] md:right-[9%] md:top-[16%]"
        />
        <FloatingDish
          src="/images/menu-pide.png"
          alt="Pide"
          depth={0.85}
          scrollY={scrollYProgress}
          rangeY={[0, 300]}
          rotate={[10, -18]}
          mx={smx}
          my={smy}
          className="bottom-[8%] right-[24%] h-[26vw] w-[26vw] max-h-[260px] max-w-[260px] md:bottom-[6%] md:right-[28%]"
        />

        {/* headline */}
        <motion.div
          style={{ y: textY, opacity: textOpacity }}
          className="relative z-10 px-6 text-center"
        >
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 1 }}
            className="mb-6 font-mono text-xs uppercase tracking-[0.5em] text-primary"
          >
            Similan · Termiz
          </motion.p>

          <h1 className="flex flex-wrap justify-center gap-x-5 gap-y-1 text-balance text-5xl leading-[0.95] sm:text-7xl md:text-8xl lg:text-9xl">
            {WORDS.map((w, i) => (
              <span key={i} className="inline-block overflow-hidden py-2">
                <motion.span
                  initial={{ y: '110%', filter: 'blur(14px)', opacity: 0 }}
                  animate={{ y: '0%', filter: 'blur(0px)', opacity: 1 }}
                  transition={{
                    delay: 0.9 + i * 0.14,
                    duration: 1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`inline-block ${
                    w === 'BAYRAM' ? 'gold-gradient-text text-glow' : 'text-secondary'
                  }`}
                >
                  {w}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.div
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.9, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <MagneticButton
              onClick={() =>
                document
                  .getElementById('reserve')
                  ?.scrollIntoView({ behavior: 'smooth' })
              }
              className="rounded-full bg-primary px-9 py-4 text-sm font-medium uppercase tracking-widest text-primary-foreground shadow-[0_0_40px_rgba(217,164,65,0.5)]"
            >
              Stol band qilish
            </MagneticButton>
            <MagneticButton
              onClick={() =>
                document
                  .getElementById('menu')
                  ?.scrollIntoView({ behavior: 'smooth' })
              }
              className="rounded-full border border-primary/40 px-9 py-4 text-sm font-medium uppercase tracking-widest text-secondary"
            >
              Menyuni ko‘rish
            </MagneticButton>
          </motion.div>
        </motion.div>

        {/* vignette */}
        <motion.div
          style={{ opacity: vignette }}
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,#060403_100%)]"
        />

        {/* scroll cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.4 }}
          style={{ opacity: textOpacity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center"
        >
          <span className="mb-2 block font-mono text-[10px] uppercase tracking-[0.4em] text-muted-foreground">
            Pastga suring
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.6, repeat: Number.POSITIVE_INFINITY }}
            className="mx-auto h-10 w-6 rounded-full border border-primary/40 p-1"
          >
            <span className="mx-auto block h-2 w-1 rounded-full bg-primary" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
