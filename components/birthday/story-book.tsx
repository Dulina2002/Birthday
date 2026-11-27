'use client'

import { type CSSProperties, type ReactNode, useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Heart } from 'lucide-react'
import { BOOK_PHOTOS, BIRTHDAY_DISPLAY, HER_NAME, OPENING_IMAGE } from '@/lib/config'
import { OptimizedPicture } from './optimized-picture'

const EASE = [0.65, 0, 0.35, 1] as const
const FLIP_DURATION = 0.85
const faceStyle: CSSProperties = { backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }
const backFaceStyle: CSSProperties = { ...faceStyle, transform: 'rotateY(180deg)' }

function useMidpointZ(flipped: boolean, unflippedZ: number, flippedZ: number, reduced: boolean) {
  const [z, setZ] = useState(flipped ? flippedZ : unflippedZ)

  useEffect(() => {
    const target = flipped ? flippedZ : unflippedZ
    if (reduced) {
      setZ(target)
      return
    }
    const timer = window.setTimeout(() => setZ(target), (FLIP_DURATION * 1000) / 2)
    return () => window.clearTimeout(timer)
  }, [flipped, unflippedZ, flippedZ, reduced])

  return z
}

function Paper({ children, className = '' }: { children?: ReactNode; className?: string }) {
  return (
    <div
      className={`absolute inset-0 overflow-hidden rounded-r-md bg-[#fdf8f3] ${className}`}
      style={{
        backgroundImage:
          'linear-gradient(to right, rgba(114,47,69,0.12), transparent 12%), radial-gradient(circle at 70% 30%, rgba(246,214,221,0.35), transparent 60%)',
      }}
    >
      {children}
    </div>
  )
}

function PagePhoto({
  src,
  alt,
  caption,
  tiltClass = 'rotate-1',
}: {
  src: string
  alt: string
  caption: string
  tiltClass?: string
}) {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-2 p-2.5 text-center sm:gap-2.5 sm:p-4">
      <div className={`relative h-32 w-24 overflow-hidden rounded-sm border-4 border-white bg-blush/30 shadow-md sm:h-44 sm:w-36 ${tiltClass}`}>
        <OptimizedPicture
          src={src}
          alt={alt}
          fill
          priority
          sizes="160px"
          className="object-cover object-[50%_20%]"
        />
      </div>
      <p className="font-script text-lg leading-tight text-burgundy sm:text-2xl">{caption}</p>
      <Heart className="h-3 w-3 text-rose sm:h-3.5 sm:w-3.5" fill="currentColor" strokeWidth={0} />
    </div>
  )
}

function TurningPage({
  flipped,
  unflippedZ,
  flippedZ,
  front,
  back,
  onFrontClick,
  onBackClick,
}: {
  flipped: boolean
  unflippedZ: number
  flippedZ: number
  front: ReactNode
  back: ReactNode
  onFrontClick?: () => void
  onBackClick?: () => void
}) {
  const prefersReduced = Boolean(useReducedMotion())
  const zIndex = useMidpointZ(flipped, unflippedZ, flippedZ, prefersReduced)

  return (
    <motion.div
      className="absolute inset-0 origin-left"
      style={{ transformStyle: 'preserve-3d', zIndex }}
      initial={false}
      animate={{ rotateY: flipped ? -180 : 0 }}
      transition={{ duration: prefersReduced ? 0.2 : FLIP_DURATION, ease: EASE }}
    >
      <div
        role={onFrontClick ? 'button' : undefined}
        tabIndex={!flipped && onFrontClick ? 0 : -1}
        aria-label={onFrontClick ? 'Turn to next page' : undefined}
        onClick={!flipped ? onFrontClick : undefined}
        onKeyDown={(e) => {
          if (!flipped && onFrontClick && (e.key === 'Enter' || e.key === ' ')) {
            e.preventDefault()
            onFrontClick()
          }
        }}
        className={`absolute inset-0 ${!flipped && onFrontClick ? 'cursor-pointer' : ''}`}
        style={faceStyle}
      >
        <Paper className="shadow-[inset_-6px_0_12px_-8px_rgba(0,0,0,0.15)]">{front}</Paper>
      </div>
      <div
        role={onBackClick ? 'button' : undefined}
        tabIndex={flipped && onBackClick ? 0 : -1}
        aria-label={onBackClick ? 'Turn to previous page' : undefined}
        onClick={flipped ? onBackClick : undefined}
        onKeyDown={(e) => {
          if (flipped && onBackClick && (e.key === 'Enter' || e.key === ' ')) {
            e.preventDefault()
            onBackClick()
          }
        }}
        className={`absolute inset-0 ${flipped && onBackClick ? 'cursor-pointer' : ''}`}
        style={backFaceStyle}
      >
        <Paper className="rounded-l-md rounded-r-none [background-image:linear-gradient(to_left,rgba(114,47,69,0.12),transparent_12%)]">
          {back}
        </Paper>
      </div>
    </motion.div>
  )
}

export function StoryBook({
  pageStep,
  onNext,
  onPrev,
}: {
  pageStep: number
  onNext: () => void
  onPrev: () => void
}) {
  const prefersReduced = Boolean(useReducedMotion())
  const isOpen = pageStep > 0
  const coverFlipped = pageStep >= 1
  const coverZ = useMidpointZ(coverFlipped, 40, 10, prefersReduced)

  return (
    <motion.div
      initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 30, scale: 0.9 }}
      animate={
        prefersReduced
          ? { opacity: 1 }
          : isOpen
            ? { opacity: 1, y: 0, scale: 1.08 }
            : { opacity: 1, y: [0, -10, 0], scale: 1 }
      }
      transition={{
        opacity: { duration: 1, delay: 0.4 },
        scale: { duration: 0.7, ease: EASE },
        y: isOpen ? { duration: 0.5 } : { duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1.2 },
      }}
      className="relative my-8 [perspective:1800px] sm:my-10"
    >
      <motion.div
        className="relative h-56 w-40 sm:h-72 sm:w-52"
        style={{ transformStyle: 'preserve-3d' }}
        initial={false}
        animate={isOpen ? { x: '50%', rotateX: prefersReduced ? 0 : 6 } : { x: 0, rotateX: 0 }}
        whileHover={isOpen || prefersReduced ? undefined : { rotateY: -8 }}
        transition={{ duration: prefersReduced ? 0.2 : FLIP_DURATION, ease: EASE }}
      >
        {/* page block edges */}
        <div className="absolute inset-y-1.5 -right-1.5 left-1 rounded-r-md bg-[#efe4d8] shadow-[0_30px_60px_-20px_rgba(114,47,69,0.55)]" />
        <div className="absolute inset-y-1 -right-0.5 left-0.5 rounded-r-md bg-[#f7efe6]" />

        {/* Final revealed right page (Step 3) */}
        <div
          role="button"
          tabIndex={pageStep === 3 ? 0 : -1}
          aria-label="Enter birthday surprise"
          onClick={pageStep === 3 ? onNext : undefined}
          onKeyDown={(e) => {
            if (pageStep === 3 && (e.key === 'Enter' || e.key === ' ')) {
              e.preventDefault()
              onNext()
            }
          }}
          className={`absolute inset-0 z-[5] ${pageStep === 3 ? 'cursor-pointer' : ''}`}
        >
          <Paper className="flex flex-col items-center justify-center gap-2.5 p-3 text-center sm:gap-3 sm:p-4">
            <div className="relative h-24 w-20 rotate-2 overflow-hidden rounded-sm border-4 border-white shadow-md sm:h-36 sm:w-28">
              <OptimizedPicture src={OPENING_IMAGE} alt="" fill priority sizes="112px" className="object-cover" />
            </div>
            <p className="font-script text-2xl leading-none text-burgundy sm:text-3xl">Happy Birthday</p>
            <p className="font-serif text-[11px] italic text-muted-foreground sm:text-sm">a story about you</p>
            <Heart className="h-4 w-4 text-rose" fill="currentColor" strokeWidth={0} />
          </Paper>
        </div>

        {/* Page 2: front = Photo 4 (car selfie), back = dedication */}
        <TurningPage
          flipped={pageStep >= 3}
          unflippedZ={20}
          flippedZ={30}
          onFrontClick={onNext}
          onBackClick={onPrev}
          front={
            <PagePhoto
              src={BOOK_PHOTOS[3].src}
              alt={BOOK_PHOTOS[3].alt}
              caption={BOOK_PHOTOS[3].caption}
              tiltClass="-rotate-2"
            />
          }
          back={
            <div className="flex h-full flex-col items-center justify-center gap-2.5 p-4 text-center sm:gap-3 sm:p-5">
              <Heart className="h-5 w-5 text-rose" fill="currentColor" strokeWidth={0} />
              <p className="font-script text-2xl text-burgundy sm:text-3xl">To my love,</p>
              <p className="font-serif text-[11px] italic leading-relaxed text-muted-foreground sm:text-sm">
                every page of my life is better with you in it.
              </p>
              <span className="h-px w-12 bg-gold/60" />
            </div>
          }
        />

        {/* Page 1: front = Photo 2 (Stitch), back = Photo 3 (rose bouquet couple) */}
        <TurningPage
          flipped={pageStep >= 2}
          unflippedZ={30}
          flippedZ={20}
          onFrontClick={onNext}
          onBackClick={onPrev}
          front={
            <PagePhoto
              src={BOOK_PHOTOS[1].src}
              alt={BOOK_PHOTOS[1].alt}
              caption={BOOK_PHOTOS[1].caption}
              tiltClass="rotate-2"
            />
          }
          back={
            <PagePhoto
              src={BOOK_PHOTOS[2].src}
              alt={BOOK_PHOTOS[2].alt}
              caption={BOOK_PHOTOS[2].caption}
              tiltClass="-rotate-2"
            />
          }
        />

        {/* Cover: front = embossed cover, back = Photo 1 (cheek in hand) */}
        <motion.div
          className="absolute inset-0 origin-left"
          style={{ transformStyle: 'preserve-3d', zIndex: coverZ }}
          initial={false}
          animate={{ rotateY: coverFlipped ? -180 : 0 }}
          transition={{ duration: prefersReduced ? 0.2 : FLIP_DURATION, ease: EASE }}
        >
          <button
            type="button"
            onClick={onNext}
            disabled={coverFlipped}
            aria-label="Open your surprise book"
            className="absolute inset-0 flex cursor-pointer flex-col items-center justify-center rounded-r-lg rounded-l-sm bg-gradient-to-br from-[#8e3a55] via-burgundy to-[#4f1d2f] p-4 text-center shadow-[inset_6px_0_10px_-4px_rgba(0,0,0,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold disabled:cursor-default"
            style={faceStyle}
          >
            <span className="absolute inset-y-0 left-2 w-px bg-gold/40" />
            <span className="absolute inset-3 rounded-md border border-gold/60" />
            <span className="absolute inset-[18px] rounded border border-gold/25" />
            <span className="font-serif text-[10px] uppercase tracking-[0.35em] text-gold/90">for my</span>
            <span className="mt-1 font-script text-4xl text-gold sm:text-5xl">{HER_NAME}</span>
            <span className="my-3 flex items-center gap-2 text-gold/80">
              <span className="h-px w-6 bg-gold/60" />
              <Heart className="h-3.5 w-3.5" fill="currentColor" strokeWidth={0} />
              <span className="h-px w-6 bg-gold/60" />
            </span>
            <span className="font-serif text-xs italic text-blush/90">{BIRTHDAY_DISPLAY}</span>
            <span className="pointer-events-none absolute inset-0 rounded-r-lg bg-gradient-to-tr from-transparent via-white/10 to-transparent" />
          </button>
          <div
            role="button"
            tabIndex={coverFlipped ? 0 : -1}
            aria-label="Close book cover"
            onClick={coverFlipped ? onPrev : undefined}
            onKeyDown={(e) => {
              if (coverFlipped && (e.key === 'Enter' || e.key === ' ')) {
                e.preventDefault()
                onPrev()
              }
            }}
            className={`absolute inset-0 overflow-hidden rounded-l-lg bg-[#fdf8f3] ${coverFlipped ? 'cursor-pointer' : ''}`}
            style={backFaceStyle}
          >
            <Paper className="rounded-l-lg rounded-r-none [background-image:linear-gradient(to_left,rgba(114,47,69,0.12),transparent_12%)]">
              <PagePhoto
                src={BOOK_PHOTOS[0].src}
                alt={BOOK_PHOTOS[0].alt}
                caption={BOOK_PHOTOS[0].caption}
                tiltClass="rotate-1"
              />
            </Paper>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}
