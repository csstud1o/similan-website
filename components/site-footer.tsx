'use client'

import Image from 'next/image'
import { motion } from 'motion/react'
import { Phone, MapPin, Send, MessageCircle } from 'lucide-react'
import { GoldenParticles } from './golden-particles'

const STARS = Array.from({ length: 30 }).map((_, i) => ({
  id: i,
  left: (i * 37) % 100,
  top: (i * 17) % 55,
  size: (i % 3) + 1,
  delay: (i % 7) * 0.4,
}))

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-background pt-28">
      {/* stars */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[55%]" aria-hidden>
        {STARS.map((s) => (
          <motion.span
            key={s.id}
            className="absolute rounded-full bg-secondary"
            style={{ left: `${s.left}%`, top: `${s.top}%`, width: s.size, height: s.size }}
            animate={{ opacity: [0.15, 0.9, 0.15] }}
            transition={{
              duration: 3 + (s.id % 4),
              delay: s.delay,
              repeat: Number.POSITIVE_INFINITY,
            }}
          />
        ))}
      </div>

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid grid-cols-1 gap-12 pb-16 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <h3 className="font-heading text-5xl text-secondary">similan</h3>
            <p className="mt-4 max-w-sm text-pretty leading-relaxed text-muted-foreground">
              Termizning yuragida joylashgan premium restoran. Har bir taom —
              bayram, har bir tashrif — xotira.
            </p>
            <div className="mt-6 flex gap-3">
              {[Send, MessageCircle, Phone].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-secondary transition-colors hover:bg-primary hover:text-primary-foreground"
                  aria-label="Ijtimoiy tarmoq"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary">Menyu</p>
            <ul className="mt-5 space-y-3 text-muted-foreground">
              {['Pitsa', 'Turkcha Pide', 'Shaurma', 'Sushi', 'Desert'].map((x) => (
                <li key={x}>
                  <a href="#menu" className="transition-colors hover:text-secondary">
                    {x}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary">Aloqa</p>
            <ul className="mt-5 space-y-3 text-muted-foreground">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 text-primary" />
                Termiz shahri, markaz
              </li>
              <li className="flex items-start gap-2">
                <Phone className="mt-0.5 h-4 w-4 text-primary" />
                +998 90 000 00 00
              </li>
              <li className="text-secondary">Har kuni 10:00 — 24:00</li>
            </ul>
          </div>
        </div>
      </div>

      {/* city silhouette */}
      <div className="relative mt-8 h-[34vh] min-h-[220px] w-full">
        <Image
          src="/images/storefront-night.jpg"
          alt="Similan restorani kechki shahar manzarasida"
          fill
          sizes="100vw"
          className="object-cover object-top opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_120%,rgba(217,164,65,0.35),transparent_60%)]" />
        <GoldenParticles count={16} />
        <div className="absolute inset-x-0 bottom-0 flex flex-col items-center gap-2 pb-8 text-center">
          <p className="font-mono text-[10px] uppercase tracking-[0.4em] text-muted-foreground">
            Similan · Termiz · {new Date().getFullYear()}
          </p>
          <p className="text-xs text-muted-foreground/70">
            Barcha huquqlar himoyalangan
          </p>
        </div>
      </div>
    </footer>
  )
}
