'use client'

import { motion, type Variants } from 'framer-motion'
import { ChevronDown, Heart } from 'lucide-react'
import { BIRTHDAY_DISPLAY, HERO_IMAGE, HERO_SUBTITLE_NAME, HER_NAME } from '@/lib/config'
import { Flourish, GoldSparkles, RisingHearts } from './decorations'
import { OptimizedPicture } from './optimized-picture'

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 1, delay: 0.3 + i * 0.2, ease: [0.22, 1, 0.36, 1] as const } }),
}

export function Hero() {
  return (
    <section id="home" className="relative flex min-h-svh items-center overflow-hidden px-6 pb-20 pt-28">
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-blush/70 via-ivory/40 to-transparent" />
      <RisingHearts count={8} />
      <GoldSparkles count={16} />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-14 md:grid-cols-[1.1fr_0.9fr]">
        <div className="text-center md:text-left">
          <motion.p variants={fadeUp} initial="hidden" animate="show" custom={0} className="font-script text-4xl text-rose md:text-5xl">
            {BIRTHDAY_DISPLAY}
          </motion.p>
          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={1}
            className="mt-3 text-balance font-serif text-5xl font-semibold leading-[1.02] text-burgundy sm:text-6xl lg:text-7xl"
          >
            Happy Birthday,
            <span className="block gold-text italic">{HERO_SUBTITLE_NAME}</span>
            <span className="sr-only">❤️</span>
          </motion.h1>
          <motion.div variants={fadeUp} initial="hidden" animate="show" custom={2}>
            <Flourish className="mt-6 md:justify-start" />
          </motion.div>
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={3}
            className="mt-6 text-pretty font-serif text-xl italic leading-relaxed text-burgundy/85 md:text-2xl"
          >
            {`${BIRTHDAY_DISPLAY} — A beautiful day, because the world gave me someone as special as you.`}
          </motion.p>
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={4}
            className="mx-auto mt-5 max-w-lg text-pretty leading-relaxed text-muted-foreground md:mx-0"
          >
            To the girl who makes my ordinary days extraordinary. This little corner of the internet belongs entirely to you.
          </motion.p>
          <motion.a
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={5}
            href="#moments"
            className="mt-9 inline-flex items-center gap-2 rounded-full border border-burgundy/20 bg-ivory/70 px-6 py-3 text-xs font-medium uppercase tracking-[0.25em] text-burgundy backdrop-blur transition-colors hover:bg-blush"
          >
            <Heart className="h-3.5 w-3.5 text-rose" fill="currentColor" strokeWidth={0} />
            Begin our story
          </motion.a>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92, rotate: -4 }}
          animate={{ opacity: 1, scale: 1, rotate: 2 }}
          transition={{ duration: 1.4, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-sm"
        >
          <motion.div
            aria-hidden="true"
            className="absolute -inset-5 rounded-[2.5rem] border border-gold/60"
            animate={{ rotate: [0, 3, 0, -3, 0] }}
            transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
          />
          <div aria-hidden="true" className="absolute -inset-10 rounded-full bg-rose/25 blur-3xl" />
          <div className="relative rounded-[2rem] bg-white p-3 pb-14 shadow-[0_30px_80px_-25px_rgba(114,47,69,0.5)]">
            <div className="relative aspect-[3/4] overflow-hidden rounded-[1.4rem]">
              <OptimizedPicture src={HERO_IMAGE} alt={`Portrait of ${HER_NAME}`} fill priority sizes="(min-width: 768px) 384px, 90vw" className="object-cover" />
            </div>
            <p className="absolute inset-x-0 bottom-3 text-center font-script text-3xl text-burgundy">my favourite person</p>
          </div>
          <motion.div
            aria-hidden="true"
            className="absolute -right-4 -top-4 flex h-14 w-14 items-center justify-center rounded-full bg-burgundy shadow-lg"
            animate={{ scale: [1, 1.12, 1] }}
            transition={{ duration: 1.6, repeat: Infinity }}
          >
            <Heart className="h-6 w-6 text-blush" fill="currentColor" strokeWidth={0} />
          </motion.div>
        </motion.div>
      </div>

      <motion.a
        href="#moments"
        aria-label="Scroll to our moments"
        className="absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-1 text-burgundy/70"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <ChevronDown className="h-5 w-5" />
      </motion.a>
    </section>
  )
}
