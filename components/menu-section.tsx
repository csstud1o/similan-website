'use client'

import { useState } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'motion/react'
import { MENU } from '@/lib/menu'
import { RevealWords, Rise } from './anim'
import { GoldenParticles } from './golden-particles'

export function MenuSection() {
  const [activeCat, setActiveCat] = useState(0)
  const [hovered, setHovered] = useState(0)
  const category = MENU[activeCat]
  const preview = category.items[hovered] ?? category.items[0]

  return (
    <section
      id="menu"
      className="relative overflow-hidden border-y border-border bg-surface py-28 md:py-40"
    >
      <div className="bg-grain absolute inset-0 opacity-40" />
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <div className="mb-12 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Rise>
              <span className="font-mono text-xs uppercase tracking-[0.4em] text-primary">
                02 — Menyu
              </span>
            </Rise>
            <h2 className="mt-5 text-balance text-4xl leading-tight sm:text-6xl md:text-7xl">
              <RevealWords text="Tanlangan lazzatlar" className="gold-gradient-text" />
            </h2>
          </div>
          <Rise delay={0.1}>
            <p className="max-w-sm text-pretty text-muted-foreground">
              Har bir taom qo‘l mehnati bilan, premium mahsulotlardan tayyorlanadi.
              Kategoriyani tanlang va kashf eting.
            </p>
          </Rise>
        </div>

        {/* category tabs */}
        <div className="mb-12 flex flex-wrap gap-3">
          {MENU.map((cat, i) => (
            <button
              key={cat.id}
              onClick={() => {
                setActiveCat(i)
                setHovered(0)
              }}
              className={`rounded-full border px-5 py-2 text-sm transition-all duration-300 ${
                i === activeCat
                  ? 'border-primary bg-primary text-primary-foreground shadow-[0_0_24px_rgba(217,164,65,0.5)]'
                  : 'border-border text-muted-foreground hover:border-primary/50 hover:text-secondary'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          {/* preview image */}
          <div className="relative order-1 h-[320px] overflow-hidden rounded-2xl border border-border md:h-[460px] lg:order-2 lg:sticky lg:top-24">
            <AnimatePresence mode="wait">
              <motion.div
                key={category.id + preview.name}
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0"
              >
                <Image
                  src={category.image || "/placeholder.svg"}
                  alt={preview.name}
                  fill
                  sizes="50vw"
                  className="object-cover"
                />
              </motion.div>
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
            <GoldenParticles count={14} />
            <div className="absolute bottom-6 left-6 right-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={preview.name}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.4 }}
                >
                  <h3 className="font-heading text-3xl text-secondary md:text-4xl">
                    {preview.name}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">{preview.desc}</p>
                  <p className="mt-3 text-glow text-2xl font-medium text-primary">
                    {preview.price} <span className="text-sm">so‘m</span>
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* item list */}
          <div className="order-2 lg:order-1">
            <AnimatePresence mode="wait">
              <motion.ul
                key={category.id}
                initial="hidden"
                animate="show"
                exit={{ opacity: 0 }}
                variants={{
                  hidden: {},
                  show: { transition: { staggerChildren: 0.07 } },
                }}
                className="divide-y divide-border"
              >
                {category.items.map((item, i) => (
                  <motion.li
                    key={item.name}
                    variants={{
                      hidden: { opacity: 0, y: 24, filter: 'blur(6px)' },
                      show: { opacity: 1, y: 0, filter: 'blur(0px)' },
                    }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    onMouseEnter={() => setHovered(i)}
                    onClick={() => setHovered(i)}
                    className={`group flex cursor-pointer items-center justify-between gap-4 py-5 transition-colors ${
                      i === hovered ? 'text-secondary' : 'text-foreground'
                    }`}
                  >
                    <div className="flex-1">
                      <div className="flex items-baseline gap-3">
                        <span
                          className={`font-heading text-2xl transition-all duration-300 md:text-3xl ${
                            i === hovered ? 'translate-x-2' : ''
                          }`}
                        >
                          {item.name}
                        </span>
                      </div>
                      <p className="mt-1 text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                    <span
                      className={`shrink-0 font-mono text-sm transition-all duration-300 ${
                        i === hovered ? 'text-glow text-primary' : 'text-muted-foreground'
                      }`}
                    >
                      {item.price} so&apos;m
                    </span>
                  </motion.li>
                ))}
              </motion.ul>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
