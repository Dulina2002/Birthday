'use client'

import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Heart } from 'lucide-react'

export function ChapterDivider() {
  const prefersReduced = useReducedMotion()

  return (
    <div aria-hidden="true" className="relative mx-auto flex max-w-md items-center justify-center gap-4 px-8 py-2">
      <motion.span
        initial={prefersReduced ? { opacity: 1 } : { scaleX: 0, opacity: 0 }}
        whileInView={prefersReduced ? { opacity: 1 } : { scaleX: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: 'right center' }}
        className="h-px flex-1 bg-gradient-to-l from-gold/80 via-rose/45 to-transparent"
      />
      <motion.span
        initial={prefersReduced ? { opacity: 1 } : { scale: 0, rotate: -30, opacity: 0 }}
        whileInView={prefersReduced ? { opacity: 1 } : { scale: 1, rotate: 0, opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ type: 'spring', stiffness: 220, damping: 16, delay: 0.15 }}
        className="flex h-7 w-7 items-center justify-center rounded-full border border-gold/45 bg-ivory/90 shadow-[0_0_16px_rgba(217,140,155,0.45)]"
      >
        <Heart className="h-3.5 w-3.5 text-rose" fill="currentColor" strokeWidth={0} />
      </motion.span>
      <motion.span
        initial={prefersReduced ? { opacity: 1 } : { scaleX: 0, opacity: 0 }}
        whileInView={prefersReduced ? { opacity: 1 } : { scaleX: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: 'left center' }}
        className="h-px flex-1 bg-gradient-to-r from-gold/80 via-rose/45 to-transparent"
      />
    </div>
  )
}

export function ChapterReveal({ children }: { children: ReactNode }) {
  const prefersReduced = useReducedMotion()

  return (
    <motion.div
      initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 36, scale: 0.98 }}
      whileInView={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.04 }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}
