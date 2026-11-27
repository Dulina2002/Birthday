'use client'

import { useMemo } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Heart } from 'lucide-react'

const COLORS = ['#D98C9B', '#F8DDE3', '#D6B77A', '#722F45', '#FFFFFF', '#E8A7B4']

type Piece = { id: number; x: number; y: number; rotate: number; color: string; size: number; heart: boolean; delay: number }

export function ConfettiBurst({ burstKey, count = 70, hearts = true }: { burstKey: number; count?: number; hearts?: boolean }) {
  const reduce = useReducedMotion()
  const pieces = useMemo<Piece[]>(() => {
    if (!burstKey) return []
    return Array.from({ length: count }).map((_, i) => {
      const angle = Math.random() * Math.PI * 2
      const dist = 160 + Math.random() * 360
      return {
        id: i,
        x: Math.cos(angle) * dist,
        y: Math.sin(angle) * dist - 120,
        rotate: Math.random() * 720 - 360,
        color: COLORS[i % COLORS.length],
        size: 6 + Math.random() * 8,
        heart: hearts && i % 4 === 0,
        delay: Math.random() * 0.15,
      }
    })
  }, [burstKey, count, hearts])

  if (!burstKey || reduce) return null

  return (
    <div key={burstKey} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[70] flex items-center justify-center">
      {pieces.map((p) => (
        <motion.span
          key={p.id}
          className="absolute"
          initial={{ x: 0, y: 0, opacity: 1, rotate: 0, scale: 0.4 }}
          animate={{ x: p.x, y: [0, p.y, p.y + 420], opacity: [1, 1, 0], rotate: p.rotate, scale: 1 }}
          transition={{ duration: 2.6, delay: p.delay, ease: [0.16, 1, 0.3, 1] }}
        >
          {p.heart ? (
            <Heart style={{ width: p.size * 1.6, height: p.size * 1.6, color: p.color }} fill="currentColor" strokeWidth={0} />
          ) : (
            <span className="block rounded-[2px]" style={{ width: p.size, height: p.size * 0.5, background: p.color }} />
          )}
        </motion.span>
      ))}
    </div>
  )
}
