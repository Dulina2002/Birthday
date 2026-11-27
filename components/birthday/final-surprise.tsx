'use client'

import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Flower2, Heart, RotateCcw } from 'lucide-react'
import { FINAL_MESSAGE, HER_NAME } from '@/lib/config'
import { ConfettiBurst } from './confetti'
import { FallingPetals, Flourish, GoldSparkles, RisingHearts, SectionHeading } from './decorations'
import { DuduBubu } from './dudu-bubu'
import { FlowerBouquet } from './flower-bouquet'

export function FinalSurprise() {
  const [opened, setOpened] = useState(false)
  const [burst, setBurst] = useState(0)
  const prefersReduced = useReducedMotion()

  function unwrap() {
    if (opened) return
    setOpened(true)
    setBurst(Date.now())
  }

  function reset() {
    setOpened(false)
  }

  return (
    <section id="surprise" className="relative overflow-hidden px-4 pb-16 pt-24 md:pt-32">
      <SectionHeading eyebrow="saved the best for last" title={`One Last Little Surprise For You, ${HER_NAME} ❤️`} />

      <div className="relative mx-auto flex max-w-2xl flex-col items-center">
        {opened && <RisingHearts count={16} />}
        {opened && <FallingPetals count={12} className="opacity-70" />}
        <GoldSparkles count={16} />

        {/* Gift box + Blooming Flower Bouquet stage */}
        <div className={`relative flex w-full flex-col items-center transition-[padding] duration-700 ${opened ? 'pt-28 sm:pt-32' : 'pt-10'}`}>
          <motion.div
            className="relative h-56 w-56 sm:h-64 sm:w-64"
            animate={
              prefersReduced
                ? undefined
                : opened
                  ? { y: 0, rotate: 0, scale: [1, 1.06, 1] }
                  : { y: [0, -10, 0], rotate: [0, -1.5, 1.5, 0] }
            }
            transition={
              opened
                ? { duration: 0.55, ease: [0.22, 1, 0.36, 1] }
                : { duration: 3, repeat: Infinity, ease: 'easeInOut' }
            }
          >
            {/* Soft shadow under gift box */}
            <div aria-hidden="true" className="absolute inset-x-6 -bottom-4 h-6 rounded-full bg-burgundy/20 blur-xl" />

            {/* Warm golden aura radiating from inside the box */}
            <motion.div
              aria-hidden="true"
              className="absolute inset-x-4 -top-12 h-44 rounded-full bg-gold/65 blur-3xl"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: opened ? 0.9 : 0, scale: opened ? 1.15 : 0.6 }}
              transition={{ duration: 0.9 }}
            />

            {/* Back rim of open box */}
            <div
              aria-hidden="true"
              className="absolute inset-x-4 top-[31%] h-6 rounded-t-lg bg-gradient-to-b from-[#7b2d45] to-[#541b2d]"
            />

            {/* Flower Bouquet blooming up out of the gift box */}
            <div className="pointer-events-none absolute inset-x-0 bottom-[38%] z-10 flex justify-center">
              <FlowerBouquet visible={opened} />
            </div>

            {/* Front body of the gift box (partially cradles the bottom of the bouquet wrap) */}
            <button
              type="button"
              onClick={unwrap}
              disabled={opened}
              aria-label={opened ? 'Gift box opened with a flower bouquet' : 'Tap to unwrap your birthday gift box'}
              className="absolute inset-x-4 bottom-0 top-[34%] z-20 overflow-hidden rounded-b-xl bg-gradient-to-br from-[#e7a3b1] via-rose to-[#b9667a] shadow-[inset_-14px_-10px_30px_rgba(114,47,69,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 disabled:cursor-default"
            >
              <div className="absolute inset-y-0 left-1/2 w-8 -translate-x-1/2 bg-gradient-to-r from-[#b8924f] via-gold to-[#f0dcae]" />
              <div className="absolute inset-y-0 left-0 w-1/3 bg-white/10" />
            </button>

            {/* Gift box lid + bow flying off on unwrap */}
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-[22%] z-30 h-[16%]"
              animate={
                opened
                  ? { y: -180, rotate: -28, x: -70, opacity: 0, scale: 0.85 }
                  : { y: 0, rotate: 0, x: 0, opacity: 1, scale: 1 }
              }
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="relative h-full w-full rounded-lg bg-gradient-to-br from-[#f0b8c3] via-[#de96a5] to-[#c27486] shadow-lg">
                <div className="absolute inset-y-0 left-1/2 w-9 -translate-x-1/2 bg-gradient-to-r from-[#b8924f] via-gold to-[#f0dcae]" />
              </div>
              <div className="absolute -top-10 left-1/2 flex -translate-x-1/2 items-end">
                <div className="h-12 w-14 -rotate-[25deg] rounded-[60%_40%_50%_50%] border-[6px] border-gold bg-gold/30" />
                <div className="z-10 -mx-2 mb-1 h-6 w-6 rounded-full bg-gradient-to-br from-[#f0dcae] to-[#b8924f]" />
                <div className="h-12 w-14 rotate-[25deg] rounded-[40%_60%_50%_50%] border-[6px] border-gold bg-gold/30" />
              </div>
            </motion.div>
          </motion.div>
        </div>

        <DuduBubu visible={opened} />

        <AnimatePresence mode="wait">
          {!opened ? (
            <motion.button
              key="btn"
              type="button"
              onClick={unwrap}
              exit={{ opacity: 0, y: 10 }}
              whileHover={prefersReduced ? undefined : { scale: 1.04 }}
              whileTap={prefersReduced ? undefined : { scale: 0.97 }}
              className="mt-14 rounded-full bg-burgundy px-8 py-4 text-sm font-medium uppercase tracking-[0.25em] text-ivory shadow-[0_0_30px_rgba(214,183,122,0.7)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
            >
              Unwrap your last surprise 🎁
            </motion.button>
          ) : (
            <motion.div
              key="msg"
              initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 34, scale: 0.95 }}
              animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.95, delay: prefersReduced ? 0 : 1.05, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-30 mt-10 w-full rounded-3xl border border-gold/40 bg-ivory/95 px-6 py-10 text-center shadow-[0_40px_90px_-30px_rgba(114,47,69,0.55)] backdrop-blur sm:px-12"
              aria-live="polite"
            >
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-blush/70 px-4 py-1 text-[11px] font-medium uppercase tracking-[0.2em] text-burgundy">
                <Flower2 className="h-3.5 w-3.5 text-rose" />
                A bouquet for my favourite girl
              </div>

              <p className="font-script text-4xl text-burgundy sm:text-5xl">{FINAL_MESSAGE.lines[0]}</p>
              <div className="mt-6 space-y-4">
                {FINAL_MESSAGE.lines.slice(1).map((l, i) => (
                  <motion.p
                    key={i}
                    initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 10 }}
                    animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
                    transition={{ delay: prefersReduced ? 0 : 1.4 + i * 0.35, duration: 0.8 }}
                    className="text-pretty font-serif text-xl italic text-[#5a2436]"
                  >
                    {l}
                  </motion.p>
                ))}
              </div>
              <motion.p
                initial={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.82 }}
                animate={prefersReduced ? { opacity: 1 } : { opacity: 1, scale: 1 }}
                transition={{ delay: prefersReduced ? 0 : 2.6, duration: 0.8 }}
                className="mt-8 font-serif text-3xl font-semibold tracking-[0.12em] gold-text sm:text-4xl"
              >
                {FINAL_MESSAGE.love}
              </motion.p>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: prefersReduced ? 0 : 3.1 }}
                className="mt-6"
              >
                {FINAL_MESSAGE.signOff.map((s, i) => (
                  <p key={i} className={i === 0 ? 'font-serif text-lg italic text-muted-foreground' : 'font-script text-4xl text-burgundy'}>
                    {s}
                  </p>
                ))}
              </motion.div>

              <button
                type="button"
                onClick={reset}
                className="mt-8 inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-ivory px-4 py-1.5 text-[11px] uppercase tracking-[0.2em] text-burgundy/80 transition-colors hover:bg-blush hover:text-burgundy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose"
              >
                <RotateCcw className="h-3 w-3" />
                Wrap gift again
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <footer className="relative mt-28 flex flex-col items-center gap-5 text-center">
        <motion.div
          aria-hidden="true"
          animate={prefersReduced ? undefined : { scale: [1, 1.15, 1, 1.1, 1] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="relative"
        >
          <div className="absolute inset-0 rounded-full bg-rose/50 blur-2xl" />
          <Heart className="relative h-16 w-16 text-burgundy drop-shadow-[0_0_20px_rgba(217,140,155,0.9)]" fill="currentColor" strokeWidth={0} />
        </motion.div>
        <Flourish />
        <p className="font-serif text-lg italic text-burgundy">{FINAL_MESSAGE.footer}</p>
      </footer>

      <ConfettiBurst burstKey={burst} count={110} />
    </section>
  )
}
