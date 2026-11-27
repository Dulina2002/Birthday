'use client'

import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'
import { TIMELINE } from '@/lib/config'
import { cn } from '@/lib/utils'
import { SectionHeading } from './decorations'

export function Timeline() {
  return (
    <section id="story" className="relative px-4 py-24 md:py-32">
      <SectionHeading eyebrow="chapter by chapter" title="Our Story, Our Little World" />

      <ol className="relative mx-auto max-w-4xl">
        <span aria-hidden="true" className="absolute bottom-0 left-5 top-0 w-px bg-gradient-to-b from-gold/0 via-rose to-gold/0 md:left-1/2" />
        {TIMELINE.map((m, i) => {
          const right = i % 2 === 1
          return (
            <motion.li
              key={i}
              initial={{ opacity: 0, x: right ? 40 : -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className={cn('relative mb-12 pl-16 md:w-1/2 md:pl-0', right ? 'md:ml-auto md:pl-14' : 'md:pr-14 md:text-right')}
            >
              <motion.span
                aria-hidden="true"
                className={cn(
                  'absolute left-5 top-4 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full bg-ivory shadow-[0_0_20px_rgba(217,140,155,0.7)] ring-1 ring-gold/50',
                  right ? 'md:left-0' : 'md:left-auto md:right-0 md:translate-x-1/2',
                )}
                animate={{ scale: [1, 1.12, 1] }}
                transition={{ duration: 2.2, repeat: Infinity, delay: i * 0.3 }}
              >
                <Heart className="h-4 w-4 text-rose" fill="currentColor" strokeWidth={0} />
              </motion.span>
              <div className="rounded-2xl border border-gold/30 bg-white/80 p-6 shadow-[0_18px_45px_-22px_rgba(114,47,69,0.45)] backdrop-blur">
                <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-rose">{`Chapter ${i + 1}`}</p>
                <h3 className="mt-2 font-serif text-2xl font-semibold text-burgundy">{m.title}</h3>
                <p className="mt-2 font-script text-2xl leading-snug text-muted-foreground">{m.description}</p>
              </div>
            </motion.li>
          )
        })}
      </ol>
    </section>
  )
}
