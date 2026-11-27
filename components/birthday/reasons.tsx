'use client'

import { motion } from 'framer-motion'
import { Flower2, Heart, Smile, Sparkles, Star, Sun, MessageCircleHeart, Gem } from 'lucide-react'
import { REASONS } from '@/lib/config'
import { SectionHeading } from './decorations'

const ICONS = [Smile, Sun, Sparkles, Heart, Star, Flower2, MessageCircleHeart, Gem]

export function Reasons() {
  return (
    <section className="relative bg-gradient-to-b from-transparent via-blush/60 to-transparent px-4 py-24 md:py-32">
      <SectionHeading eyebrow="just a few of them" title="Reasons Why You Are My Favourite Person" />
      <ul className="mx-auto grid max-w-6xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {REASONS.map((reason, i) => {
          const Icon = ICONS[i % ICONS.length]
          return (
            <motion.li
              key={i}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: (i % 4) * 0.1 }}
              whileHover={{ y: -6 }}
              className="group relative overflow-hidden rounded-2xl border border-gold/30 bg-ivory p-7 shadow-[0_18px_45px_-24px_rgba(114,47,69,0.5)]"
            >
              <span aria-hidden="true" className="absolute -right-6 -top-6 font-serif text-8xl font-bold text-blush transition-colors group-hover:text-rose/30">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div className="relative flex h-12 w-12 items-center justify-center rounded-full bg-burgundy text-gold shadow-md">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <p className="relative mt-5 text-pretty font-serif text-xl font-medium leading-snug text-burgundy">{reason}</p>
            </motion.li>
          )
        })}
      </ul>
    </section>
  )
}
