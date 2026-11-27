'use client'

import { useCallback, useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { OPENING_GREETING, OPENING_IMAGE } from '@/lib/config'
import { ConfettiBurst } from './confetti'
import { FallingPetals, GoldSparkles, RisingHearts } from './decorations'
import { OptimizedPicture } from './optimized-picture'
import { StoryBook } from './story-book'

const TOTAL_BOOK_STEPS = 3

export function OpeningScreen({ onOpen, onStartMusic }: { onOpen: () => void; onStartMusic?: () => void }) {
  const [pageStep, setPageStep] = useState(0)
  const [burst, setBurst] = useState(0)
  const prefersReduced = useReducedMotion()

  const handleNext = useCallback(() => {
    onStartMusic?.()
    if (pageStep >= TOTAL_BOOK_STEPS) {
      onOpen()
      return
    }
    const next = pageStep + 1
    setPageStep(next)
    if (next === TOTAL_BOOK_STEPS) {
      setBurst(Date.now())
    }
  }, [pageStep, onOpen, onStartMusic])

  const handlePrev = useCallback(() => {
    setPageStep((prev) => Math.max(0, prev - 1))
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') handleNext()
      if (e.key === 'ArrowLeft') handlePrev()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [handleNext, handlePrev])

  const buttonLabel =
    pageStep === 0
      ? 'Open the book ❤️'
      : pageStep < TOTAL_BOOK_STEPS
        ? 'Turn page'
        : 'Enter your surprise ❤️'

  return (
    <motion.section
      aria-label="Birthday surprise introduction"
      className="fixed inset-0 z-[60] flex flex-col items-center justify-center overflow-hidden px-4 sm:px-6"
      exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 1.08 }}
      transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
    >
      <OptimizedPicture src={OPENING_IMAGE} alt="" fill priority sizes="100vw" showPlaceholder={false} className="scale-110 object-cover opacity-40 blur-md" />
      <div className="absolute inset-0 bg-gradient-to-b from-ivory/80 via-blush/70 to-ivory/90" />
      <FallingPetals count={18} />
      <RisingHearts count={10} />
      <GoldSparkles count={20} />

      <div className="relative z-10 flex w-full max-w-lg flex-col items-center text-center">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="font-script text-4xl text-burgundy md:text-5xl"
        >
          {OPENING_GREETING}
        </motion.p>

        <StoryBook pageStep={pageStep} onNext={handleNext} onPrev={handlePrev} />

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="text-balance font-serif text-2xl font-semibold text-burgundy sm:text-3xl md:text-4xl"
        >
          I made a little world just for you.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.1 }}
          className="mt-2 font-serif text-base italic text-muted-foreground sm:mt-3 sm:text-lg md:text-xl"
        >
          {pageStep === 0
            ? 'Today, every little detail is about you.'
            : pageStep < TOTAL_BOOK_STEPS
              ? 'Tap the page or button to keep reading…'
              : 'Ready to step inside your birthday world?'}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.4 }}
          className="mt-7 flex flex-wrap items-center justify-center gap-3 sm:mt-8"
        >
          {pageStep > 0 && (
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous page"
              className="inline-flex items-center gap-1 rounded-full border border-burgundy/25 bg-ivory/80 px-4 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-burgundy shadow-sm backdrop-blur-sm transition-colors hover:bg-blush focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              <ChevronLeft className="h-4 w-4" />
              Back
            </button>
          )}

          <motion.button
            type="button"
            onClick={handleNext}
            whileHover={prefersReduced ? undefined : { scale: 1.04 }}
            whileTap={prefersReduced ? undefined : { scale: 0.97 }}
            className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-burgundy px-7 py-3.5 text-xs font-medium uppercase tracking-[0.22em] text-ivory shadow-[0_0_30px_rgba(217,140,155,0.65)] transition-shadow hover:shadow-[0_0_45px_rgba(217,140,155,0.9)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-ivory sm:px-8 sm:py-4 sm:text-sm"
          >
            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />
            <span className="relative">{buttonLabel}</span>
            {pageStep > 0 && pageStep < TOTAL_BOOK_STEPS && <ChevronRight className="relative h-4 w-4" />}
          </motion.button>
        </motion.div>

        {pageStep > 0 && (
          <div className="mt-4 flex items-center gap-2" aria-label={`Page ${pageStep} of ${TOTAL_BOOK_STEPS}`}>
            {Array.from({ length: TOTAL_BOOK_STEPS }).map((_, idx) => (
              <span
                key={idx}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  pageStep === idx + 1 ? 'w-6 bg-burgundy' : 'w-1.5 bg-burgundy/25'
                }`}
              />
            ))}
          </div>
        )}
      </div>

      <ConfettiBurst burstKey={burst} count={90} />
    </motion.section>
  )
}
