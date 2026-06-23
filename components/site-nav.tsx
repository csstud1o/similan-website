'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Menu, X } from 'lucide-react'

const LINKS = [
  { label: 'Tajriba', href: '#experience' },
  { label: 'Menyu', href: '#menu' },
  { label: 'Galereya', href: '#gallery' },
  { label: 'Nega biz', href: '#why' },
  { label: 'Bron', href: '#reserve' },
]

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-0 z-50"
      >
        <div
          className={`mx-auto flex max-w-7xl items-center justify-between px-5 transition-all duration-500 md:px-8 ${
            scrolled
              ? 'my-3 rounded-full border border-border bg-surface/70 py-3 backdrop-blur-xl'
              : 'py-6'
          }`}
        >
          <a
            href="#top"
            className="font-heading text-2xl tracking-wide text-secondary"
          >
            similan
          </a>

          <nav className="hidden items-center gap-8 md:flex">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="group relative text-sm text-muted-foreground transition-colors hover:text-secondary"
              >
                {l.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-primary transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          <a
            href="#reserve"
            className="hidden rounded-full border border-primary/50 bg-primary/10 px-5 py-2 text-sm text-secondary transition-colors hover:bg-primary hover:text-primary-foreground md:inline-block"
          >
            Stol band qilish
          </a>

          <button
            onClick={() => setOpen(true)}
            className="text-secondary md:hidden"
            aria-label="Menyuni ochish"
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex flex-col bg-background/95 px-6 py-6 backdrop-blur-xl md:hidden"
          >
            <div className="flex items-center justify-between">
              <span className="font-heading text-2xl text-secondary">similan</span>
              <button
                onClick={() => setOpen(false)}
                aria-label="Menyuni yopish"
                className="text-secondary"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            <nav className="mt-16 flex flex-col gap-6">
              {LINKS.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.07 }}
                  className="font-heading text-4xl text-secondary"
                >
                  {l.label}
                </motion.a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
