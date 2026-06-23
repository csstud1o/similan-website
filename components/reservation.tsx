'use client'

import { useRef, useState } from 'react'
import Image from 'next/image'
import { motion, useInView, AnimatePresence } from 'motion/react'
import { Check } from 'lucide-react'
import { RevealWords } from './anim'

const FIELDS = [
  { name: 'name', label: 'Ismingiz', type: 'text', placeholder: 'Ism familiya' },
  { name: 'phone', label: 'Telefon', type: 'tel', placeholder: '+998 ___ __ __' },
  { name: 'date', label: 'Sana', type: 'date', placeholder: '' },
  { name: 'guests', label: 'Mehmonlar', type: 'number', placeholder: '2' },
]

export function Reservation() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-20%' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setSubmitted(true)
    }, 1400)
  }

  return (
    <section
      id="reserve"
      ref={ref}
      className="relative overflow-hidden border-t border-border bg-background py-28 md:py-40"
    >
      {/* ambient background */}
      <div className="absolute inset-0">
        <Image
          src="/images/similan-sign.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/80 to-background" />
      </div>

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-5 md:px-8 lg:grid-cols-2">
        <div>
          <span className="font-mono text-xs uppercase tracking-[0.4em] text-primary">
            06 — Bron
          </span>
          <h2 className="mt-5 text-balance text-4xl leading-tight sm:text-6xl md:text-7xl">
            <RevealWords text="Stolingizni band qiling" className="gold-gradient-text" />
          </h2>
          <p className="mt-6 max-w-md text-pretty text-lg leading-relaxed text-muted-foreground">
            Bayramni bizning hamrohligimizda nishonlang. Bir necha qadamda
            o‘zingiz uchun stol band qiling — qolganini biz hal qilamiz.
          </p>
          <div className="mt-10 flex flex-wrap gap-x-10 gap-y-4 text-sm">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Manzil</p>
              <p className="mt-1 text-secondary">Termiz shahri, markaz</p>
            </div>
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Ish vaqti</p>
              <p className="mt-1 text-secondary">10:00 — 24:00</p>
            </div>
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Telefon</p>
              <p className="mt-1 text-secondary">+998 90 000 00 00</p>
            </div>
          </div>
        </div>

        {/* booking panel */}
        <motion.div
          initial={{ opacity: 0, y: 60, filter: 'blur(12px)' }}
          animate={inView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="group relative rounded-3xl border border-border bg-surface/70 p-8 backdrop-blur-2xl md:p-10"
        >
          {/* tracing golden border */}
          <svg
            className="pointer-events-none absolute inset-0 h-full w-full"
            preserveAspectRatio="none"
          >
            <motion.rect
              x="1"
              y="1"
              width="98%"
              height="96%"
              rx="24"
              fill="none"
              stroke="rgba(217,164,65,0.7)"
              strokeWidth="1.5"
              initial={{ pathLength: 0 }}
              animate={inView ? { pathLength: 1 } : {}}
              transition={{ duration: 2, ease: 'easeInOut', delay: 0.3 }}
            />
          </svg>

          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex min-h-[420px] flex-col items-center justify-center text-center"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 200, damping: 12 }}
                  className="flex h-20 w-20 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-[0_0_40px_rgba(217,164,65,0.6)]"
                >
                  <Check className="h-9 w-9" />
                </motion.div>
                <h3 className="mt-6 font-heading text-3xl text-secondary">Rahmat!</h3>
                <p className="mt-2 max-w-xs text-muted-foreground">
                  Broningiz qabul qilindi. Tez orada siz bilan bog‘lanamiz.
                </p>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                onSubmit={handleSubmit}
                className="relative grid grid-cols-1 gap-5 sm:grid-cols-2"
              >
                {FIELDS.map((f, i) => (
                  <motion.div
                    key={f.name}
                    initial={{ opacity: 0, y: 24 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.5 + i * 0.12 }}
                    className={f.name === 'name' || f.name === 'phone' ? 'sm:col-span-2' : ''}
                  >
                    <label className="mb-2 block font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                      {f.label}
                    </label>
                    <input
                      required
                      type={f.type}
                      placeholder={f.placeholder}
                      min={f.type === 'number' ? 1 : undefined}
                      className="w-full rounded-xl border border-border bg-background/60 px-4 py-3 text-secondary outline-none transition-all placeholder:text-muted-foreground/50 focus:border-primary focus:shadow-[0_0_24px_rgba(217,164,65,0.25)]"
                    />
                  </motion.div>
                ))}

                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 1.1 }}
                  className="sm:col-span-2"
                >
                  <button
                    type="submit"
                    disabled={loading}
                    className="group/btn relative mt-2 w-full overflow-hidden rounded-xl bg-primary px-6 py-4 text-sm font-medium uppercase tracking-widest text-primary-foreground shadow-[0_0_40px_rgba(217,164,65,0.4)] transition-transform active:scale-[0.98]"
                  >
                    <span className="relative z-10">
                      {loading ? 'Yuborilmoqda…' : 'Bron qilish'}
                    </span>
                    <span className="absolute inset-0 -translate-x-full bg-secondary/40 transition-transform duration-700 group-hover/btn:translate-x-0" />
                  </button>
                </motion.div>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
