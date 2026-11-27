'use client'

import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Heart, RotateCcw } from 'lucide-react'
import { HER_NAME, LOVE_LETTER, YOUR_NAME } from '@/lib/config'
import { FallingPetals, Flourish, GoldSparkles, SectionHeading, seeded } from './decorations'

const SEAL_SPARKS = Array.from({ length: 16 }, (_, i) => {
  const angle = (i / 16) * Math.PI * 2 + (seeded(i, 61) - 0.5) * 0.25
  const dist = 75 + seeded(i, 62) * 85
  return {
    id: i,
    x: Math.cos(angle) * dist,
    y: Math.sin(angle) * dist - 20,
    rotate: (seeded(i, 63) - 0.5) * 220,
    isHeart: i % 2 === 0,
    size: 11 + seeded(i, 64) * 7,
  }
})

type Stage = 'sealed' | 'opening' | 'open'

export function LoveLetter() {
  const prefersReduced = useReducedMotion()
  const [stage, setStage] = useState<Stage>('sealed')
  const timerRef = useRef<number | null>(null)
  const lines = [LOVE_LETTER.greeting, ...LOVE_LETTER.paragraphs]

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current)
    }
  }, [])

  function handleOpen() {
    if (stage !== 'sealed') return
    if (prefersReduced) {
      setStage('open')
      return
    }
    setStage('opening')
    timerRef.current = window.setTimeout(() => {
      setStage('open')
    }, 1850)
  }

  function handleClose() {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current)
    setStage('sealed')
  }

  const isOpening = stage === 'opening'

  return (
    <section id="letter" className="relative overflow-hidden px-4 py-24 md:py-32">
      <SectionHeading eyebrow={`from ${YOUR_NAME} to ${HER_NAME}`} title={`My Dearest ${HER_NAME}...`} />

      <AnimatePresence mode="wait">
        {stage !== 'open' ? (
          <motion.div
            key="envelope-stage"
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -36, scale: 0.94 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center pt-10"
          >
            {/* Interactive 3D Envelope */}
            <motion.div
              className="relative h-56 w-80 sm:h-64 sm:w-[26rem] [perspective:1400px]"
              animate={
                prefersReduced
                  ? undefined
                  : isOpening
                    ? { y: 18, scale: 1.04 }
                    : { y: [0, -10, 0] }
              }
              transition={
                isOpening
                  ? { duration: 0.7, ease: [0.22, 1, 0.36, 1] }
                  : { duration: 4.2, repeat: Infinity, ease: 'easeInOut' }
              }
            >
              {/* Warm pulsing aura behind the envelope */}
              <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-6 rounded-3xl bg-rose/25 blur-2xl"
                animate={
                  prefersReduced
                    ? undefined
                    : isOpening
                      ? { scale: 1.25, opacity: 0.9 }
                      : { scale: [0.95, 1.08, 0.95], opacity: [0.45, 0.75, 0.45] }
                }
                transition={{ duration: isOpening ? 0.8 : 3.6, repeat: isOpening ? 0 : Infinity, ease: 'easeInOut' }}
              />

              {/* Envelope back interior */}
              <div className="absolute inset-0 rounded-xl bg-gradient-to-b from-[#e8d1c2] to-[#f4e7dd] shadow-[0_32px_75px_-22px_rgba(114,47,69,0.58)] ring-1 ring-gold/50" />

              {/* Rising letter card emerging out of the envelope */}
              <motion.div
                aria-hidden="true"
                initial={false}
                animate={
                  isOpening
                    ? { y: -125, scale: 1.02, opacity: 1 }
                    : { y: 10, scale: 0.92, opacity: 0 }
                }
                transition={{ duration: 0.95, delay: isOpening ? 0.7 : 0, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-none absolute inset-x-4 top-3 z-10 flex h-48 flex-col items-center justify-start rounded-md border border-gold/50 bg-ivory px-6 pt-5 shadow-[0_18px_40px_-14px_rgba(114,47,69,0.45)] sm:h-52"
              >
                <span className="h-px w-16 bg-gold/50" />
                <p className="mt-3 font-script text-2xl text-burgundy sm:text-3xl">{LOVE_LETTER.greeting}</p>
                <p className="mt-1 font-serif text-xs italic text-muted-foreground">Written with all my heart...</p>
                <div className="mt-3 w-full space-y-2 opacity-40">
                  <span className="block h-px w-full bg-rose/50" />
                  <span className="block h-px w-5/6 bg-rose/50" />
                  <span className="block h-px w-4/6 bg-rose/50" />
                </div>
              </motion.div>

              {/* Envelope front pocket */}
              <div
                className="pointer-events-none absolute inset-0 z-20 rounded-xl bg-gradient-to-tr from-[#eedcd0] via-[#f8ede4] to-ivory shadow-inner"
                style={{ clipPath: 'polygon(0 0, 50% 56%, 100% 0, 100% 100%, 0 100%)' }}
              />
              {/* Subtle fold lines on the pocket */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-20 rounded-xl border border-gold/35"
              />
              <p className="pointer-events-none absolute bottom-4 left-0 right-0 z-20 text-center font-script text-2xl text-burgundy/85 sm:text-3xl">
                {`For ${HER_NAME}`}
              </p>

              {/* Top 3D hinged flap */}
              <motion.div
                initial={false}
                animate={{ rotateX: isOpening ? 175 : 0 }}
                transition={{ duration: 0.78, delay: isOpening ? 0.18 : 0, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  transformOrigin: 'top center',
                  transformStyle: 'preserve-3d',
                  zIndex: isOpening ? 5 : 30,
                }}
                className="pointer-events-none absolute inset-x-0 top-0 h-[58%]"
              >
                {/* Outside of flap */}
                <div
                  style={{
                    backfaceVisibility: 'hidden',
                    WebkitBackfaceVisibility: 'hidden',
                    clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                  }}
                  className="absolute inset-0 rounded-t-xl bg-gradient-to-b from-[#f9efe7] to-[#e9d3c3] shadow-[0_6px_16px_-6px_rgba(114,47,69,0.28)]"
                />
                {/* Inside lining of flap (visible once lifted) */}
                <div
                  style={{
                    backfaceVisibility: 'hidden',
                    WebkitBackfaceVisibility: 'hidden',
                    transform: 'rotateX(180deg)',
                    clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                  }}
                  className="absolute inset-0 rounded-t-xl bg-gradient-to-b from-[#f5dce1] to-[#efd1d7]"
                />
              </motion.div>

              {/* Wax Seal Button + Burst */}
              <div className="absolute left-1/2 top-[54%] z-40 -translate-x-1/2 -translate-y-1/2">
                {!prefersReduced && (
                  <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center">
                    <AnimatePresence>
                      {isOpening &&
                        SEAL_SPARKS.map((p) => (
                          <motion.span
                            key={p.id}
                            initial={{ x: 0, y: 0, opacity: 1, scale: 0.3, rotate: 0 }}
                            animate={{ x: p.x, y: p.y, opacity: [1, 1, 0], scale: [0.5, 1.25, 0.6], rotate: p.rotate }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
                            className="absolute"
                          >
                            {p.isHeart ? (
                              <Heart
                                className="text-rose drop-shadow-[0_0_8px_rgba(217,140,155,0.9)]"
                                fill="currentColor"
                                strokeWidth={0}
                                style={{ width: p.size, height: p.size }}
                              />
                            ) : (
                              <Heart
                                className="text-gold drop-shadow-[0_0_8px_rgba(214,183,122,0.95)]"
                                fill="currentColor"
                                strokeWidth={0}
                                style={{ width: p.size, height: p.size }}
                              />
                            )}
                          </motion.span>
                        ))}
                    </AnimatePresence>
                  </div>
                )}

                <motion.button
                  type="button"
                  onClick={handleOpen}
                  disabled={isOpening}
                  aria-label="Break wax seal and open love letter"
                  whileHover={isOpening || prefersReduced ? undefined : { scale: 1.08 }}
                  whileTap={isOpening || prefersReduced ? undefined : { scale: 0.94 }}
                  animate={
                    isOpening
                      ? { scale: [1, 1.28, 0], opacity: [1, 1, 0], rotate: [0, -10, 18] }
                      : { scale: 1, opacity: 1, rotate: 0 }
                  }
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="relative flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-[#b0334f] to-[#6b1a2f] shadow-[0_8px_22px_rgba(107,26,47,0.6)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
                >
                  {!isOpening && !prefersReduced && (
                    <motion.span
                      aria-hidden="true"
                      className="absolute -inset-1.5 rounded-full border border-rose/60"
                      animate={{ scale: [1, 1.25, 1], opacity: [0.65, 0, 0.65] }}
                      transition={{ duration: 2.4, repeat: Infinity, ease: 'easeOut' }}
                    />
                  )}
                  <span aria-hidden="true" className="absolute inset-1.5 rounded-full border border-[#e9a3b1]/45" />
                  <Heart className="h-8 w-8 text-[#f5c6cf]" fill="currentColor" strokeWidth={0} />
                </motion.button>
              </div>
            </motion.div>

            <motion.button
              type="button"
              onClick={handleOpen}
              disabled={isOpening}
              whileHover={isOpening || prefersReduced ? undefined : { scale: 1.04 }}
              whileTap={isOpening || prefersReduced ? undefined : { scale: 0.97 }}
              animate={isOpening ? { opacity: 0.7, scale: 0.97 } : { opacity: 1, scale: 1 }}
              className="mt-12 rounded-full bg-burgundy px-8 py-4 text-sm font-medium uppercase tracking-[0.25em] text-ivory shadow-[0_0_30px_rgba(217,140,155,0.6)] transition-shadow hover:shadow-[0_0_44px_rgba(217,140,155,0.85)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 disabled:cursor-default"
            >
              {isOpening ? 'Unfolding with love…' : 'Read my heart ❤️'}
            </motion.button>
          </motion.div>
        ) : (
          <motion.article
            key="letter-open"
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 50, scale: 0.93, rotateX: 8 }}
            animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1, rotateX: 0 }}
            transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto max-w-3xl [perspective:1400px]"
          >
            <div aria-hidden="true" className="absolute -inset-8 rounded-[3rem] bg-rose/20 blur-3xl" />

            <div className="relative overflow-hidden rounded-md border border-gold/45 bg-ivory px-6 py-12 shadow-[0_40px_90px_-30px_rgba(114,47,69,0.55)] sm:px-14 sm:py-16">
              <FallingPetals count={10} className="opacity-50" />
              <GoldSparkles count={14} />

              {/* Diagonal shimmer reveal across the unfolded page */}
              {!prefersReduced && (
                <motion.span
                  aria-hidden="true"
                  initial={{ x: '-120%', opacity: 0.7 }}
                  animate={{ x: '220%', opacity: 0 }}
                  transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
                  className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/60 to-transparent"
                />
              )}

              <span aria-hidden="true" className="pointer-events-none absolute inset-3 rounded-sm border border-gold/30" />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-60"
                style={{ backgroundImage: 'repeating-linear-gradient(0deg, transparent 0 39px, rgba(217,140,155,0.18) 39px 40px)' }}
              />

              <div className="relative mb-8 flex items-center justify-between border-b border-gold/25 pb-4">
                <span className="inline-flex items-center gap-2 font-serif text-xs uppercase tracking-[0.26em] text-rose">
                  <Heart className="h-3.5 w-3.5" fill="currentColor" strokeWidth={0} />
                  {`For ${HER_NAME}`}
                </span>
                <button
                  type="button"
                  onClick={handleClose}
                  className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-ivory/80 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-burgundy/80 transition-colors hover:bg-blush hover:text-burgundy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose"
                >
                  <RotateCcw className="h-3 w-3" />
                  Fold letter
                </button>
              </div>

              <div className="relative space-y-6">
                {lines.map((line, i) => (
                  <motion.p
                    key={i}
                    initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 18 }}
                    whileInView={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.8,
                      delay: i < 3 ? 0.15 + i * 0.22 : 0.05,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={
                      i === 0
                        ? 'font-script text-4xl text-burgundy sm:text-5xl'
                        : 'text-pretty font-script text-[1.55rem] leading-[1.65] text-[#521e30] sm:text-[1.8rem]'
                    }
                  >
                    {line}
                  </motion.p>
                ))}

                <motion.div
                  initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
                  whileInView={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  className="pt-8 text-right"
                >
                  <div className="mb-5 flex justify-end">
                    <span className="h-px w-28 bg-gradient-to-l from-gold/70 to-transparent" />
                  </div>
                  {LOVE_LETTER.signOff.map((s, i) => (
                    <p
                      key={i}
                      className={
                        i === LOVE_LETTER.signOff.length - 1
                          ? 'mt-2 font-script text-5xl text-burgundy'
                          : 'font-script text-2xl text-[#521e30] sm:text-3xl'
                      }
                    >
                      {s}
                    </p>
                  ))}
                </motion.div>
              </div>
            </div>

            <motion.div
              initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.94 }}
              whileInView={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="mt-12 text-center"
            >
              <Flourish />
              <p className="mt-5 text-balance font-serif text-2xl italic text-burgundy md:text-3xl">{LOVE_LETTER.closing}</p>
            </motion.div>
          </motion.article>
        )}
      </AnimatePresence>
    </section>
  )
}
