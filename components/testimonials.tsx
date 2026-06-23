'use client'

import { motion } from 'motion/react'
import { Star } from 'lucide-react'
import { RevealWords, Rise } from './anim'

const REVIEWS = [
  { name: 'Dilnoza', text: "Termizda eng zo'r joy! Atmosfera va taomlar a'lo darajada.", role: 'Doimiy mehmon' },
  { name: 'Sardor', text: 'Pitsa va pide haqiqatan ham bayram. Xizmat juda tezkor.', role: 'Bloger' },
  { name: 'Madina', text: 'Interyer shunchalik chiroyli, har bir burchakda surat olgim keladi.', role: 'Talaba' },
  { name: 'Jasur', text: "Oilam bilan tez-tez kelamiz. Bolalarga ham, kattalarga ham yoqadi.", role: 'Mehmon' },
  { name: 'Kamola', text: 'Deserti aql bovar qilmaydi! Milkshake esa alohida maqtovga loyiq.', role: 'Shirinlik ixlosmandi' },
  { name: 'Bekzod', text: "Kechqurun yumshoq yorug'lik ostida o'tirish — toza zavq.", role: 'Mehmon' },
]

export function Testimonials() {
  const rowA = REVIEWS.slice(0, 3)
  const rowB = REVIEWS.slice(3)

  return (
    <section className="relative overflow-hidden bg-background py-28 md:py-36">
      <div className="mx-auto mb-16 max-w-7xl px-5 md:px-8">
        <Rise>
          <span className="font-mono text-xs uppercase tracking-[0.4em] text-primary">
            05 — Mehmonlar
          </span>
        </Rise>
        <h2 className="mt-5 max-w-3xl text-balance text-4xl leading-tight sm:text-6xl md:text-7xl">
          <RevealWords text="Ular nima deydi" className="gold-gradient-text" />
        </h2>
      </div>

      <Marquee items={[...rowA, ...rowA]} duration={42} />
      <div className="h-6" />
      <Marquee items={[...rowB, ...rowB]} duration={52} reverse />

      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-background to-transparent md:w-48" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-background to-transparent md:w-48" />
    </section>
  )
}

function Marquee({
  items,
  duration,
  reverse = false,
}: {
  items: { name: string; text: string; role: string }[]
  duration: number
  reverse?: boolean
}) {
  return (
    <div className="flex overflow-hidden">
      <motion.div
        className="flex shrink-0 gap-6 pr-6"
        animate={{ x: reverse ? ['-50%', '0%'] : ['0%', '-50%'] }}
        transition={{ duration, repeat: Number.POSITIVE_INFINITY, ease: 'linear' }}
      >
        {items.map((r, i) => (
          <article
            key={i}
            className="flex w-[300px] shrink-0 flex-col rounded-2xl border border-border bg-surface/60 p-7 backdrop-blur-xl shadow-[0_20px_60px_-30px_rgba(217,164,65,0.4)] md:w-[380px]"
          >
            <div className="mb-4 flex gap-1 text-primary">
              {Array.from({ length: 5 }).map((_, s) => (
                <Star key={s} className="h-4 w-4 fill-primary" />
              ))}
            </div>
            <p className="text-pretty leading-relaxed text-secondary/80">
              &ldquo;{r.text}&rdquo;
            </p>
            <div className="mt-6 flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/15 font-heading text-lg text-primary">
                {r.name[0]}
              </span>
              <div>
                <p className="text-sm font-medium text-secondary">{r.name}</p>
                <p className="text-xs text-muted-foreground">{r.role}</p>
              </div>
            </div>
          </article>
        ))}
      </motion.div>
    </div>
  )
}
