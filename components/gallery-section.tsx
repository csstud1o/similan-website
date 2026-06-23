'use client'

import { useRef, useState } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react'
import { X } from 'lucide-react'
import { RevealWords, Rise } from './anim'

const IMAGES = [
  { src: '/images/interior-hall.jpg', alt: 'Oq stullar va arqonli chiroqlar bilan keng zal', speed: -80 },
  { src: '/images/orange-booth.jpg', alt: 'To‘q sariq divanlar va tirik o‘simlik devori', speed: 60 },
  { src: '/images/wall-plates.jpg', alt: 'Devordagi o‘zbek bezakli laganlar', speed: -50 },
  { src: '/images/mosaic-lamps.jpg', alt: 'Rangli sharqona mozaik chiroqlar', speed: 90 },
  { src: '/images/diners.jpg', alt: 'Mehmonlar iliq yorug‘likda ovqatlanmoqda', speed: -70 },
  { src: '/images/rope-lights.jpg', alt: 'Arqonli osma chiroqlar qatori', speed: 50 },
  { src: '/images/table-mountain.jpg', alt: 'Bezalgan stol va tog‘ manzarali rasm', speed: -40 },
  { src: '/images/bonsai-lights.jpg', alt: 'Bonsay daraxtlari va shisha chiroqlar', speed: 80 },
]

export function GallerySection() {
  const [active, setActive] = useState<number | null>(null)

  return (
    <section id="gallery" className="relative overflow-hidden bg-background py-28 md:py-40">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mb-16 max-w-3xl">
          <Rise>
            <span className="font-mono text-xs uppercase tracking-[0.4em] text-primary">
              03 — Galereya
            </span>
          </Rise>
          <h2 className="mt-5 text-balance text-4xl leading-tight sm:text-6xl md:text-7xl">
            <RevealWords text="Bir lahzaga to‘xtang" className="gold-gradient-text" />
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {IMAGES.map((img, i) => (
            <GalleryTile
              key={img.src}
              {...img}
              index={i}
              onOpen={() => setActive(i)}
            />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-background/90 p-4 backdrop-blur-xl md:p-12"
          >
            <button
              onClick={() => setActive(null)}
              className="absolute right-6 top-6 z-10 rounded-full border border-border bg-surface/70 p-3 text-secondary"
              aria-label="Yopish"
            >
              <X className="h-5 w-5" />
            </button>
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 200, damping: 25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative h-[80vh] w-full max-w-5xl overflow-hidden rounded-2xl border border-border"
            >
              <Image
                src={IMAGES[active].src || '/placeholder.svg'}
                alt={IMAGES[active].alt}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

function GalleryTile({
  src,
  alt,
  speed,
  index,
  onOpen,
}: {
  src: string
  alt: string
  speed: number
  index: number
  onOpen: () => void
}) {
  const ref = useRef<HTMLButtonElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], [0, speed])
  const dirs = [
    { x: -50, y: 30 },
    { x: 50, y: 20 },
    { x: -30, y: 50 },
    { x: 40, y: -20 },
  ]
  const from = dirs[index % dirs.length]

  return (
    <motion.button
      ref={ref}
      onClick={onOpen}
      data-cursor="hover"
      initial={{ opacity: 0, x: from.x, y: from.y, filter: 'blur(8px)' }}
      whileInView={{ opacity: 1, x: 0, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-8%' }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative w-full overflow-hidden rounded-xl border border-border ${
        index % 3 === 0 ? 'aspect-[3/4]' : 'aspect-square'
      } ${index % 4 === 1 ? 'md:mt-8' : ''}`}
    >
      <motion.div style={{ y }} className="absolute inset-[-10%]">
        <Image
          src={src || '/placeholder.svg'}
          alt={alt}
          fill
          sizes="(max-width:768px) 50vw, 25vw"
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
    </motion.button>
  )
}
