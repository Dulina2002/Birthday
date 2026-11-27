'use client'

import { type CSSProperties, type PointerEvent, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import { Heart, Mail } from 'lucide-react'
import { HER_NAME, LOVE_NOTES } from '@/lib/config'
import { SectionHeading, seeded } from './decorations'

const ENTRY_TILTS = [-4, 3, -2.5, 4, -3, 3.5, -2, 4, -3.5, 2.5]

const BURST_PARTICLES = Array.from({ length: 12 }, (_, i) => {
  const angle = (i / 12) * Math.PI * 2 + (seeded(i, 41) - 0.5) * 0.3
  const dist = 70 + seeded(i, 42) * 58
  return {
    id: i,
    x: Math.cos(angle) * dist,
    y: Math.sin(angle) * dist - 16,
    rotate: (seeded(i, 43) - 0.5) * 200,
    isHeart: i % 2 === 0,
    size: 11 + seeded(i, 44) * 6,
  }
})

export function LoveNotes() {
  const [opened, setOpened] = useState<boolean[]>(() => LOVE_NOTES.map(() => false))
  const [cascading, setCascading] = useState(false)
  const openedCount = opened.filter(Boolean).length
  const allOpen = openedCount === LOVE_NOTES.length

  function toggleOne(index: number) {
    setCascading(false)
    setOpened((prev) => prev.map((v, i) => (i === index ? !v : v)))
  }

  function toggleAll() {
    const next = !allOpen
    setCascading(true)
    setOpened(LOVE_NOTES.map(() => next))
  }

  return (
    <section id="notes" className="relative overflow-hidden bg-gradient-to-b from-transparent via-blush/50 to-transparent px-4 py-24 md:py-32">
      <SectionHeading
        eyebrow="tap each note"
        title={`A Few Things I Want You To Know, ${HER_NAME} 💌`}
        subtitle="Ten little letters from my heart to yours, each one folded with love."
      />

      <div className="mb-10 flex flex-col items-center gap-3">
        <motion.button
          type="button"
          onClick={toggleAll}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-ivory/90 px-6 py-2.5 text-xs font-medium uppercase tracking-[0.22em] text-burgundy shadow-sm backdrop-blur-sm transition-colors hover:bg-blush focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose"
        >
          <Heart className="h-3.5 w-3.5 text-rose" fill="currentColor" strokeWidth={0} />
          {allOpen ? 'Fold all notes' : 'Open all notes'}
        </motion.button>
        <p className="font-serif text-sm italic text-muted-foreground">
          {allOpen ? `All ${LOVE_NOTES.length} notes opened ❤️` : `${openedCount} of ${LOVE_NOTES.length} opened`}
        </p>
      </div>

      <ul className="mx-auto grid max-w-6xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
        {LOVE_NOTES.map((note, i) => (
          <motion.li
            key={i}
            initial={{ opacity: 0, y: 46, scale: 0.86, rotateZ: ENTRY_TILTS[i % ENTRY_TILTS.length] }}
            whileInView={{ opacity: 1, y: 0, scale: 1, rotateZ: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ type: 'spring', stiffness: 170, damping: 18, delay: (i % 5) * 0.08 }}
            className="relative"
          >
            <NoteCard
              index={i}
              note={note}
              flipped={opened[i]}
              cascadeDelay={cascading ? i * 0.07 : 0}
              onToggle={() => toggleOne(i)}
            />
          </motion.li>
        ))}
      </ul>
    </section>
  )
}

function NoteCard({
  index,
  note,
  flipped,
  cascadeDelay,
  onToggle,
}: {
  index: number
  note: string
  flipped: boolean
  cascadeDelay: number
  onToggle: () => void
}) {
  const prefersReduced = useReducedMotion()
  const [burstKey, setBurstKey] = useState(0)

  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const smoothX = useSpring(mx, { stiffness: 280, damping: 20 })
  const smoothY = useSpring(my, { stiffness: 280, damping: 20 })
  const tiltY = useTransform(smoothX, [-0.5, 0.5], [-8, 8])
  const tiltX = useTransform(smoothY, [-0.5, 0.5], [8, -8])

  function handlePointerMove(e: PointerEvent<HTMLButtonElement>) {
    if (prefersReduced || e.pointerType !== 'mouse') return
    const rect = e.currentTarget.getBoundingClientRect()
    mx.set((e.clientX - rect.left) / rect.width - 0.5)
    my.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  function handlePointerLeave() {
    mx.set(0)
    my.set(0)
  }

  function handleClick() {
    if (!flipped && !prefersReduced) {
      setBurstKey((k) => k + 1)
    }
    onToggle()
  }

  return (
    <div className="note-float relative" style={{ '--float-delay': `${-((index * 0.65) % 4.5)}s` } as CSSProperties}>
      {!prefersReduced && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center overflow-visible">
          <AnimatePresence>
            {burstKey > 0 &&
              BURST_PARTICLES.map((p) => (
                <motion.span
                  key={`${burstKey}-${p.id}`}
                  initial={{ x: 0, y: 0, opacity: 1, scale: 0.3, rotate: 0 }}
                  animate={{ x: p.x, y: p.y, opacity: [1, 1, 0], scale: [0.4, 1.2, 0.6], rotate: p.rotate }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute"
                >
                  {p.isHeart ? (
                    <Heart
                      className="text-rose drop-shadow-[0_0_6px_rgba(217,140,155,0.85)]"
                      fill="currentColor"
                      strokeWidth={0}
                      style={{ width: p.size, height: p.size }}
                    />
                  ) : (
                    <Heart
                      className="text-gold drop-shadow-[0_0_6px_rgba(214,183,122,0.9)]"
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
        onClick={handleClick}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        aria-pressed={flipped}
        aria-label={flipped ? `Love note ${index + 1}: ${note}` : `Open love note ${index + 1}`}
        whileHover={prefersReduced ? undefined : { y: -8, scale: 1.03 }}
        whileTap={prefersReduced ? undefined : { scale: 0.97 }}
        style={{
          transformPerspective: 1100,
          rotateX: prefersReduced ? 0 : tiltX,
          rotateY: prefersReduced ? 0 : tiltY,
        }}
        className="group relative block h-72 w-full focus-visible:outline-none"
      >
        <div className="h-full w-full [perspective:1200px]">
          <motion.div
            className="relative h-full w-full"
            initial={false}
            animate={
              prefersReduced
                ? { rotateY: flipped ? 180 : 0 }
                : {
                    rotateY: flipped ? 180 : 0,
                    rotateZ: flipped ? [0, -2, 0] : [0, 2, 0],
                    y: flipped ? [0, -14, 0] : [0, -6, 0],
                  }
            }
            transition={{
              rotateY: { duration: prefersReduced ? 0.2 : 0.9, delay: cascadeDelay, ease: [0.22, 1, 0.36, 1] },
              rotateZ: { duration: 0.65, delay: cascadeDelay, ease: 'easeInOut' },
              y: { duration: 0.65, delay: cascadeDelay, ease: 'easeInOut' },
            }}
            style={{ transformStyle: 'preserve-3d' }}
          >
            {/* front (sealed envelope card) */}
            <div
              style={{
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
                transform: 'rotateY(0deg)',
              }}
              className="absolute inset-0 flex flex-col items-center justify-center gap-3 overflow-hidden rounded-2xl border border-gold/45 bg-gradient-to-br from-ivory via-[#fdf2f4] to-blush p-5 shadow-[0_16px_40px_-18px_rgba(114,47,69,0.45)] transition-shadow duration-300 group-hover:shadow-[0_24px_52px_-12px_rgba(114,47,69,0.52),0_0_24px_-4px_rgba(214,183,122,0.45)] group-focus-visible:ring-2 group-focus-visible:ring-rose"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-white/55 to-transparent opacity-80"
                style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }}
              />
              <span aria-hidden="true" className="pointer-events-none absolute inset-2.5 rounded-xl border border-gold/30" />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 -left-full w-2/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/55 to-transparent transition-transform duration-1000 ease-out group-hover:translate-x-[320%]"
              />
              <div className="relative flex h-16 w-16 items-center justify-center">
                <span aria-hidden="true" className="note-seal-ring absolute inset-0 rounded-full border-2 border-rose/60" />
                <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#8c3652] to-burgundy text-blush shadow-[0_8px_20px_-6px_rgba(114,47,69,0.65)] transition-transform duration-300 group-hover:scale-110">
                  <Mail className="h-7 w-7 transition-transform duration-300 group-hover:-rotate-6" />
                  <Heart
                    className="absolute -right-1 -top-1 h-5 w-5 text-rose transition-transform duration-300 group-hover:rotate-12 group-hover:scale-125"
                    fill="currentColor"
                    strokeWidth={0}
                  />
                </div>
              </div>
              <span className="font-script text-3xl text-burgundy">{`Note ${index + 1}`}</span>
              <span className="font-serif text-xs italic text-burgundy/70">sealed with love</span>
              <span className="mt-1 rounded-full bg-burgundy/5 px-3 py-1 text-[10px] uppercase tracking-[0.26em] text-muted-foreground transition-colors group-hover:bg-burgundy/10 group-hover:text-burgundy">
                Tap to open
              </span>
            </div>

            {/* back (opened letter) */}
            <div
              style={{
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
                transform: 'rotateY(180deg)',
              }}
              className="absolute inset-0 flex flex-col items-center justify-between overflow-hidden rounded-2xl border border-gold/55 bg-gradient-to-b from-ivory via-[#fffaf7] to-[#fff2f5] p-5 shadow-[0_20px_48px_-14px_rgba(114,47,69,0.52),0_0_24px_-6px_rgba(214,183,122,0.4)] group-focus-visible:ring-2 group-focus-visible:ring-rose"
            >
              <span aria-hidden="true" className="pointer-events-none absolute inset-2 rounded-xl border border-dashed border-rose/45" />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 -left-full w-2/3 -skew-x-12 bg-gradient-to-r from-transparent via-gold/15 to-transparent transition-transform duration-1000 ease-out group-hover:translate-x-[320%]"
              />
              <motion.div
                initial={false}
                animate={prefersReduced ? undefined : { opacity: flipped ? 1 : 0, y: flipped ? 0 : -6 }}
                transition={{ duration: 0.4, delay: flipped ? cascadeDelay + 0.28 : 0 }}
                className="relative flex w-full items-center justify-between px-1 text-[10px] uppercase tracking-[0.22em] text-rose/85"
              >
                <span>{`Note ${String(index + 1).padStart(2, '0')}`}</span>
                <Heart className="h-3.5 w-3.5 text-rose" fill="currentColor" strokeWidth={0} />
              </motion.div>

              <motion.p
                initial={false}
                animate={prefersReduced ? undefined : { opacity: flipped ? 1 : 0, y: flipped ? 0 : 14 }}
                transition={{ duration: 0.5, delay: flipped ? cascadeDelay + 0.35 : 0, ease: [0.22, 1, 0.36, 1] }}
                className="relative my-auto overflow-y-auto py-2 text-pretty text-center font-serif text-[15px] italic leading-relaxed text-burgundy"
              >
                {note}
              </motion.p>

              <motion.span
                initial={false}
                animate={prefersReduced ? undefined : { opacity: flipped ? 1 : 0, y: flipped ? 0 : 6 }}
                transition={{ duration: 0.4, delay: flipped ? cascadeDelay + 0.44 : 0 }}
                className="relative font-script text-lg text-rose"
              >
                for {HER_NAME}
              </motion.span>
            </div>
          </motion.div>
        </div>
      </motion.button>
    </div>
  )
}
