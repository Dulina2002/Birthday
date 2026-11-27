'use client'

import { type CSSProperties, type PointerEvent, useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import { ChevronLeft, ChevronRight, Heart, X } from 'lucide-react'
import { PHOTOS, type Photo } from '@/lib/config'
import { SectionHeading } from './decorations'
import { OptimizedPicture, getWebpVariant } from './optimized-picture'

const ROTATIONS = [-3, 2, -1.5, 3, -2.5, 1.5, -1, 2.5, -2, 1, -3, 2, -1.5, 3]
const noop = () => () => {}

export function Gallery() {
  const [active, setActive] = useState<number | null>(null)
  const [direction, setDirection] = useState(1)
  const mounted = useSyncExternalStore(noop, () => true, () => false)

  const go = useCallback((delta: number) => {
    setDirection(delta)
    setActive((i) => (i === null ? i : (i + delta + PHOTOS.length) % PHOTOS.length))
  }, [])

  const openPhoto = useCallback((index: number) => {
    setDirection(1)
    setActive(index)
  }, [])

  const closePhoto = useCallback(() => {
    setActive(null)
  }, [])

  return (
    <section id="moments" className="relative overflow-hidden px-4 py-24 md:py-32">
      <SectionHeading eyebrow="our little album" title="14 Moments, Infinite Memories" subtitle="Every picture holds a little piece of my heart." />

      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-4 sm:gap-7 md:grid-cols-3 md:gap-8 lg:grid-cols-4">
        {PHOTOS.map((photo, i) => (
          <PolaroidCard key={photo.src} photo={photo} index={i} rotation={ROTATIONS[i % ROTATIONS.length]} onOpen={openPhoto} />
        ))}
      </div>

      {mounted &&
        createPortal(
          <AnimatePresence>
            {active !== null && <Lightbox index={active} direction={direction} onClose={closePhoto} onNav={go} />}
          </AnimatePresence>,
          document.body,
        )}
    </section>
  )
}

function PolaroidCard({
  photo,
  index,
  rotation,
  onOpen,
}: {
  photo: Photo
  index: number
  rotation: number
  onOpen: (index: number) => void
}) {
  const prefersReduced = useReducedMotion()
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const smoothX = useSpring(mx, { stiffness: 260, damping: 22 })
  const smoothY = useSpring(my, { stiffness: 260, damping: 22 })
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-7, 7])
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [7, -7])

  function handlePointerMove(e: PointerEvent<HTMLElement>) {
    if (prefersReduced || e.pointerType !== 'mouse') return
    const rect = e.currentTarget.getBoundingClientRect()
    mx.set((e.clientX - rect.left) / rect.width - 0.5)
    my.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  function handlePointerLeave() {
    mx.set(0)
    my.set(0)
  }

  const staggerClass = [
    index % 2 === 1 ? 'mt-4 sm:mt-6' : '',
    index % 3 === 1 ? 'md:mt-7' : 'md:mt-0',
    index % 2 === 1 ? 'lg:mt-8' : 'lg:mt-0',
  ].join(' ')

  return (
    <div className={staggerClass}>
      <div className="polaroid-float" style={{ '--float-delay': `${-((index * 0.75) % 5)}s` } as CSSProperties}>
        <motion.figure
          initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 44, scale: 0.88, rotateZ: rotation * 1.8, rotateX: 12 }}
          whileInView={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1, rotateZ: rotation, rotateX: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.7, delay: (index % 4) * 0.08, ease: [0.22, 1, 0.36, 1] }}
          whileHover={prefersReduced ? undefined : { y: -10, scale: 1.045, rotateZ: 0, zIndex: 20 }}
          whileTap={prefersReduced ? undefined : { scale: 0.98 }}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          style={{
            transformPerspective: 900,
            rotateX: prefersReduced ? 0 : rotateX,
            rotateY: prefersReduced ? 0 : rotateY,
          }}
          className="relative"
        >
          <button
            type="button"
            onClick={() => onOpen(index)}
            className="group relative block w-full rounded-sm bg-white p-2 pb-3 text-left shadow-[0_14px_35px_-14px_rgba(114,47,69,0.45)] transition-shadow duration-500 hover:shadow-[0_26px_60px_-12px_rgba(114,47,69,0.52),0_0_28px_-4px_rgba(214,183,122,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose sm:p-3"
            aria-label={`Open photo ${index + 1}: ${photo.alt}`}
          >
            <span
              aria-hidden="true"
              className="absolute -top-3 left-1/2 z-10 h-5 w-16 -translate-x-1/2 rotate-[-4deg] bg-gold/45 backdrop-blur-sm transition-transform duration-300 group-hover:rotate-[-1deg] group-hover:scale-105"
            />
            <span className="relative block aspect-[3/4] w-full overflow-hidden rounded-[2px] bg-blush/35">
              <OptimizedPicture
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                loading={index < 4 ? 'eager' : 'lazy'}
                sizes="(min-width: 1024px) 260px, (min-width: 768px) 30vw, 46vw"
                className="h-full w-full object-cover object-[50%_22%] transition-transform duration-700 ease-out group-hover:scale-110"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-burgundy/40 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 -left-full w-2/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-1000 ease-out group-hover:translate-x-[320%]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-2.5 right-2.5 inline-flex translate-y-2 items-center gap-1 rounded-full bg-ivory/90 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-burgundy opacity-0 shadow-sm backdrop-blur-sm transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
              >
                <Heart className="h-3 w-3 text-rose" fill="currentColor" strokeWidth={0} />
                View
              </span>
            </span>
            <figcaption className="mt-2 px-1">
              <span className="flex items-start justify-between gap-2">
                <span className="font-script text-lg leading-tight text-burgundy sm:text-2xl">{`Moment ${String(index + 1).padStart(2, '0')}`}</span>
                <Heart
                  aria-hidden="true"
                  className="mt-1 h-3.5 w-3.5 shrink-0 text-rose transition-transform duration-300 group-hover:scale-125"
                  fill="currentColor"
                  strokeWidth={0}
                />
              </span>
              <span className="mt-0.5 line-clamp-2 block text-xs leading-snug text-muted-foreground">{photo.caption}</span>
            </figcaption>
          </button>
        </motion.figure>
      </div>
    </div>
  )
}

function Lightbox({ index, direction, onClose, onNav }: { index: number; direction: number; onClose: () => void; onNav: (d: number) => void }) {
  const photo = PHOTOS[index]
  const closeRef = useRef<HTMLButtonElement>(null)
  const prefersReduced = useReducedMotion()

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onNav(1)
      if (e.key === 'ArrowLeft') onNav(-1)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      prev?.focus()
    }
  }, [onClose, onNav])

  useEffect(() => {
    const nextIdx = (index + 1) % PHOTOS.length
    const prevIdx = (index - 1 + PHOTOS.length) % PHOTOS.length
    ;[nextIdx, prevIdx].forEach((idx) => {
      const img = new window.Image()
      img.decoding = 'async'
      img.src = getWebpVariant(PHOTOS[idx].src, '960')
    })
  }, [index])

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`Photo ${index + 1} of ${PHOTOS.length}`}
      className="fixed inset-0 z-[80] flex items-center justify-center bg-[#2a0f19]/90 p-4 backdrop-blur-md [perspective:1200px]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <button
        ref={closeRef}
        type="button"
        onClick={(e) => {
          e.stopPropagation()
          onClose()
        }}
        aria-label="Close photo"
        className="absolute right-4 top-4 z-20 cursor-pointer rounded-full bg-ivory/15 p-3 text-ivory transition-colors hover:bg-ivory/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
      >
        <X className="h-5 w-5" />
      </button>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation()
          onNav(-1)
        }}
        aria-label="Previous photo"
        className="absolute left-2 z-10 rounded-full bg-ivory/10 p-3 text-ivory transition-colors hover:bg-ivory/20 md:left-6"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation()
          onNav(1)
        }}
        aria-label="Next photo"
        className="absolute right-2 z-10 rounded-full bg-ivory/10 p-3 text-ivory transition-colors hover:bg-ivory/20 md:right-6"
      >
        <ChevronRight className="h-6 w-6" />
      </button>

      <AnimatePresence mode="wait" custom={direction}>
        <motion.figure
          key={index}
          custom={direction}
          initial={prefersReduced ? { opacity: 0 } : { opacity: 0, x: direction * 70, rotateY: direction * 10, scale: 0.94 }}
          animate={prefersReduced ? { opacity: 1 } : { opacity: 1, x: 0, rotateY: 0, scale: 1 }}
          exit={prefersReduced ? { opacity: 0 } : { opacity: 0, x: direction * -70, rotateY: direction * -10, scale: 0.94 }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="flex max-h-full flex-col items-center rounded-md bg-ivory p-3 pb-5 shadow-2xl"
        >
          <div className="relative overflow-hidden rounded-sm bg-blush/30">
            <OptimizedPicture
              src={photo.src}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              loading="eager"
              fetchPriority="high"
              sizes="90vw"
              className="mx-auto h-auto max-h-[72svh] w-auto max-w-[82vw] rounded-sm object-contain"
            />
          </div>
          <figcaption className="mt-4 max-w-md text-center">
            <p className="font-script text-3xl text-burgundy">{`Moment ${String(index + 1).padStart(2, '0')}`}</p>
            <p className="mt-1 font-serif text-lg italic text-muted-foreground">{photo.caption}</p>
            <p className="mt-2 text-[11px] uppercase tracking-[0.25em] text-muted-foreground/70">{`${index + 1} / ${PHOTOS.length}`}</p>
          </figcaption>
        </motion.figure>
      </AnimatePresence>
    </motion.div>
  )
}
