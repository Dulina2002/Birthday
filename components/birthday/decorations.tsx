'use client'

import { useSyncExternalStore } from 'react'
import { Heart } from 'lucide-react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

const noop = () => () => {}
function useMounted() {
  return useSyncExternalStore(noop, () => true, () => false)
}

export function seeded(i: number, salt = 1) {
  const x = Math.sin(i * 9301 + salt * 49297) * 233280
  return x - Math.floor(x)
}

export function Petal({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 24 32" aria-hidden="true" className={className} style={style}>
      <defs>
        <linearGradient id="petal-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F8DDE3" />
          <stop offset="60%" stopColor="#E8A7B4" />
          <stop offset="100%" stopColor="#D98C9B" />
        </linearGradient>
      </defs>
      <path d="M12 1C5 7 1 14 3 22c1.6 6 6.4 9 9 9s7.4-3 9-9C23 14 19 7 12 1Z" fill="url(#petal-grad)" opacity="0.9" />
    </svg>
  )
}

export function FallingPetals({ count = 14, className }: { count?: number; className?: string }) {
  const mounted = useMounted()
  if (!mounted) return null
  return (
    <div aria-hidden="true" className={cn('pointer-events-none absolute inset-0 overflow-hidden', className)}>
      {Array.from({ length: count }).map((_, i) => {
        const left = seeded(i, 2) * 100
        const size = 10 + seeded(i, 3) * 14
        const duration = 12 + seeded(i, 4) * 12
        const delay = seeded(i, 5) * -20
        const drift = (seeded(i, 6) - 0.5) * 160
        return (
          <motion.div
            key={i}
            className="absolute -top-10"
            style={{ left: `${left}%`, width: size, height: size * 1.3 }}
            animate={{ y: ['0vh', '110vh'], x: [0, drift, drift * 0.4], rotate: [0, 180, 360] }}
            transition={{ duration, delay, repeat: Infinity, ease: 'linear' }}
          >
            <Petal className="h-full w-full" />
          </motion.div>
        )
      })}
    </div>
  )
}

export function RisingHearts({ count = 10, className }: { count?: number; className?: string }) {
  const mounted = useMounted()
  if (!mounted) return null
  return (
    <div aria-hidden="true" className={cn('pointer-events-none absolute inset-0 overflow-hidden', className)}>
      {Array.from({ length: count }).map((_, i) => {
        const left = seeded(i, 7) * 100
        const size = 10 + seeded(i, 8) * 16
        const duration = 10 + seeded(i, 9) * 10
        const delay = seeded(i, 10) * -18
        return (
          <motion.div
            key={i}
            className="absolute -bottom-10"
            style={{ left: `${left}%` }}
            animate={{ y: [0, -900], opacity: [0, 0.8, 0], scale: [0.6, 1, 0.8] }}
            transition={{ duration, delay, repeat: Infinity, ease: 'easeOut' }}
          >
            <Heart
              className="text-rose drop-shadow-[0_0_8px_rgba(217,140,155,0.7)]"
              fill="currentColor"
              strokeWidth={0}
              style={{ width: size, height: size }}
            />
          </motion.div>
        )
      })}
    </div>
  )
}

export function GoldSparkles({ count = 18, className }: { count?: number; className?: string }) {
  const mounted = useMounted()
  if (!mounted) return null
  return (
    <div aria-hidden="true" className={cn('pointer-events-none absolute inset-0 overflow-hidden', className)}>
      {Array.from({ length: count }).map((_, i) => (
        <motion.span
          key={i}
          className="absolute rounded-full bg-gold"
          style={{
            left: `${seeded(i, 11) * 100}%`,
            top: `${seeded(i, 12) * 100}%`,
            width: 2 + seeded(i, 13) * 3,
            height: 2 + seeded(i, 13) * 3,
            boxShadow: '0 0 8px 2px rgba(214,183,122,0.6)',
          }}
          animate={{ opacity: [0, 1, 0], scale: [0.4, 1.2, 0.4] }}
          transition={{ duration: 3 + seeded(i, 14) * 3, delay: seeded(i, 15) * 4, repeat: Infinity }}
        />
      ))}
    </div>
  )
}

export function Flourish({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn('flex items-center justify-center gap-3 text-gold', className)}>
      <span className="h-px w-12 bg-gradient-to-r from-transparent to-gold sm:w-20" />
      <Heart className="h-3.5 w-3.5 text-rose" fill="currentColor" strokeWidth={0} />
      <span className="h-px w-12 bg-gradient-to-l from-transparent to-gold sm:w-20" />
    </div>
  )
}

export function SectionHeading({ eyebrow, title, subtitle }: { eyebrow?: string; title: string; subtitle?: string }) {
  return (
    <motion.header
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.9, ease: 'easeOut' }}
      className="mx-auto mb-12 max-w-3xl text-center md:mb-16"
    >
      {eyebrow && <p className="mb-3 font-script text-3xl text-rose md:text-4xl">{eyebrow}</p>}
      <h2 className="text-balance font-serif text-3xl font-semibold uppercase tracking-[0.12em] text-burgundy md:text-5xl">
        {title}
      </h2>
      <Flourish className="mt-5" />
      {subtitle && <p className="mt-5 text-pretty font-serif text-lg italic text-muted-foreground md:text-xl">{subtitle}</p>}
    </motion.header>
  )
}
