'use client'

import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Heart } from 'lucide-react'

const CUDDLE_HEARTS = [
  { id: 1, x: -26, y: -44, delay: 0, size: 14, color: '#e87a90' },
  { id: 2, x: 0, y: -60, delay: 0.45, size: 18, color: '#b0334f' },
  { id: 3, x: 26, y: -46, delay: 0.9, size: 13, color: '#d6b77a' },
]

function PawPad({ cx, cy, rotate = 0 }: { cx: number; cy: number; rotate?: number }) {
  return (
    <g transform={`translate(${cx} ${cy}) rotate(${rotate})`}>
      {/* Fluffy cuff */}
      <ellipse cx="0" cy="11" rx="13" ry="6" fill="#ffffff" stroke="#4d2e26" strokeWidth="2.8" />
      {/* Mitten paw */}
      <ellipse cx="0" cy="-1" rx="14" ry="12" fill="#ffffff" stroke="#4d2e26" strokeWidth="2.8" />
      {/* Main pink pad */}
      <ellipse cx="0" cy="2" rx="6.5" ry="5" fill="#f7b2be" />
      {/* 4 cute toe beans */}
      <circle cx="-7.5" cy="-5" r="2.3" fill="#f7b2be" />
      <circle cx="-2.6" cy="-7.6" r="2.4" fill="#f7b2be" />
      <circle cx="2.6" cy="-7.6" r="2.4" fill="#f7b2be" />
      <circle cx="7.5" cy="-5" r="2.3" fill="#f7b2be" />
    </g>
  )
}

function KawaiiMouth({ cx, cy }: { cx: number; cy: number }) {
  return (
    <g>
      {/* Cute tongue */}
      <path
        d={`M${cx - 3.6} ${cy + 1.5} C${cx - 3.6} ${cy + 9}, ${cx + 3.6} ${cy + 9}, ${cx + 3.6} ${cy + 1.5} Z`}
        fill="#ef6c7c"
        stroke="#4d2e26"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* :3 upper lip */}
      <path
        d={`M${cx - 6} ${cy - 0.5} Q${cx - 3} ${cy + 3.8} ${cx} ${cy - 0.2} Q${cx + 3} ${cy + 3.8} ${cx + 6} ${cy - 0.5}`}
        fill="none"
        stroke="#4d2e26"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  )
}

export function DuduBubu({ visible }: { visible: boolean }) {
  const [hugging, setHugging] = useState(false)
  const [hugCount, setHugCount] = useState(0)
  const hugTimerRef = useRef<number | null>(null)
  const prefersReduced = useReducedMotion()

  useEffect(() => {
    return () => {
      if (hugTimerRef.current !== null) window.clearTimeout(hugTimerRef.current)
    }
  }, [])

  if (!visible) return null

  function triggerHug() {
    if (hugTimerRef.current !== null) window.clearTimeout(hugTimerRef.current)
    setHugging(true)
    setHugCount((c) => c + 1)
    hugTimerRef.current = window.setTimeout(() => setHugging(false), 1350)
  }

  return (
    <motion.div
      initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 36, scale: 0.84 }}
      animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
      transition={{ type: 'spring', stiffness: 150, damping: 16, delay: prefersReduced ? 0 : 0.75 }}
      className="relative z-30 mt-8 flex flex-col items-center"
    >
      <motion.button
        type="button"
        onClick={triggerHug}
        whileHover={prefersReduced ? undefined : { scale: 1.03 }}
        whileTap={prefersReduced ? undefined : { scale: 0.97 }}
        aria-label="Tap Dudu and Bubu for a birthday hug"
        className="group relative flex flex-col items-center overflow-hidden rounded-3xl border border-gold/50 bg-gradient-to-b from-[#e8f2fc] via-[#f7eef4] to-ivory px-6 pb-4 pt-5 shadow-[0_24px_60px_-20px_rgba(114,47,69,0.45)] transition-shadow hover:shadow-[0_28px_70px_-16px_rgba(217,140,155,0.65)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
      >
        {/* Continuous rising hearts between Dudu & Bubu */}
        {!prefersReduced && (
          <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-12 z-20 -translate-x-1/2">
            {CUDDLE_HEARTS.map((h) => (
              <motion.span
                key={h.id}
                className="absolute"
                style={{ left: h.x }}
                animate={{
                  y: [0, h.y],
                  opacity: [0, 1, 0],
                  scale: [0.5, 1.15, 0.75],
                }}
                transition={{
                  duration: 2.3,
                  delay: h.delay,
                  repeat: Infinity,
                  ease: 'easeOut',
                }}
              >
                <Heart style={{ width: h.size, height: h.size, color: h.color }} fill="currentColor" strokeWidth={0} />
              </motion.span>
            ))}
          </div>
        )}

        {/* Pop heart on click */}
        <AnimatePresence>
          {hugCount > 0 && !prefersReduced && (
            <motion.div
              key={hugCount}
              aria-hidden="true"
              initial={{ opacity: 1, y: 12, scale: 0.4 }}
              animate={{ opacity: [1, 1, 0], y: -48, scale: [0.6, 1.4, 1.1] }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute left-1/2 top-6 z-30 -translate-x-1/2"
            >
              <Heart className="h-8 w-8 text-[#b0334f] drop-shadow-[0_0_12px_rgba(217,140,155,0.9)]" fill="currentColor" strokeWidth={0} />
            </motion.div>
          )}
        </AnimatePresence>

        <svg viewBox="0 0 280 185" className="h-44 w-64 overflow-visible sm:h-52 sm:w-80" aria-hidden="true">
          {/* Cute snowy/dreamy stars in sky */}
          <motion.path
            d="M42 36 Q46 36 46 30 Q46 36 52 36 Q46 36 46 42 Q46 36 42 36Z"
            fill="#ffffff"
            stroke="#ffffff"
            strokeWidth="3"
            strokeLinejoin="round"
            animate={prefersReduced ? undefined : { scale: [0.9, 1.2, 0.9], opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '47px 36px' }}
          />
          <motion.circle
            cx="236"
            cy="30"
            r="6"
            fill="#ffffff"
            opacity="0.9"
            animate={prefersReduced ? undefined : { scale: [1, 1.25, 1] }}
            transition={{ duration: 2.8, delay: 0.5, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '236px 30px' }}
          />
          <circle cx="144" cy="24" r="3" fill="#ffffff" opacity="0.85" />

          {/* Soft ground shadow */}
          <ellipse cx="140" cy="172" rx="102" ry="9" fill="rgba(114,47,69,0.12)" />

          {/* ==================== DUDU (Left: Cocoa-Brown Bear in Cream Bunny Hat) ==================== */}
          <motion.g
            animate={
              prefersReduced
                ? undefined
                : hugging
                  ? { x: 10, rotate: 4, scaleY: [1, 0.94, 1.02, 1] }
                  : { y: [0, 2, -5, 0], scaleY: [1, 0.97, 1.02, 1], rotate: [0, 1.5, 0] }
            }
            transition={
              hugging
                ? { duration: 0.45, ease: [0.22, 1, 0.36, 1] }
                : { duration: 2.1, repeat: Infinity, ease: 'easeInOut' }
            }
            style={{ transformOrigin: '86px 168px' }}
          >
            {/* Left bunny ear */}
            <motion.g
              animate={prefersReduced ? undefined : { rotate: hugging ? [-6, 6, -4] : [-2, 3, -2] }}
              transition={{ duration: hugging ? 0.5 : 2.2, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: '58px 54px' }}
            >
              <ellipse cx="52" cy="36" rx="11" ry="22" transform="rotate(-18 52 36)" fill="#f5e9d8" stroke="#4d2e26" strokeWidth="3" />
              <ellipse cx="52" cy="36" rx="5.5" ry="13.5" transform="rotate(-18 52 36)" fill="#f7b7c2" />
            </motion.g>

            {/* Right bunny ear */}
            <motion.g
              animate={prefersReduced ? undefined : { rotate: hugging ? [6, -6, 4] : [2, -3, 2] }}
              transition={{ duration: hugging ? 0.5 : 2.2, delay: 0.15, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: '112px 54px' }}
            >
              <ellipse cx="118" cy="36" rx="11" ry="22" transform="rotate(18 118 36)" fill="#f5e9d8" stroke="#4d2e26" strokeWidth="3" />
              <ellipse cx="118" cy="36" rx="5.5" ry="13.5" transform="rotate(18 118 36)" fill="#f7b7c2" />
            </motion.g>

            {/* Cream beanie dome */}
            <path d="M35 88 C36 42, 134 42, 135 88 Z" fill="#f5e9d8" stroke="#4d2e26" strokeWidth="3" strokeLinejoin="round" />

            {/* Dudu body */}
            <path
              d="M48 134 C44 150, 46 168, 56 170 L114 170 C124 168, 126 150, 122 134 Z"
              fill="#bc8c68"
              stroke="#4d2e26"
              strokeWidth="3"
              strokeLinejoin="round"
            />

            {/* Dudu squishy face */}
            <path
              d="M37 92 C35 124, 52 138, 85 138 C118 138, 135 124, 133 92 C131 74, 114 68, 85 68 C56 68, 39 74, 37 92 Z"
              fill="#bc8c68"
              stroke="#4d2e26"
              strokeWidth="3"
            />

            {/* Fluffy scalloped white hat trim */}
            <path
              d="M32 92 C30 82, 42 75, 52 79 C61 72, 74 71, 85 75 C96 71, 109 72, 118 79 C128 75, 140 82, 138 92 C137 97, 131 99, 126 95 C115 88, 55 88, 44 95 C39 99, 33 97, 32 92 Z"
              fill="#ffffff"
              stroke="#4d2e26"
              strokeWidth="3"
              strokeLinejoin="round"
            />

            {/* Peach cheek blushes */}
            <ellipse cx="52" cy="117" rx="9" ry="7" fill="#f4b76e" opacity="0.9" />
            <ellipse cx="117" cy="117" rx="9" ry="7" fill="#f4b76e" opacity="0.9" />

            {/* Eyes */}
            {hugging ? (
              <>
                <path d="M58 108 Q64 101 70 108" fill="none" stroke="#4d2e26" strokeWidth="2.8" strokeLinecap="round" />
                <path d="M99 108 Q105 101 111 108" fill="none" stroke="#4d2e26" strokeWidth="2.8" strokeLinecap="round" />
              </>
            ) : (
              <motion.g
                animate={prefersReduced ? undefined : { scaleY: [1, 1, 0.12, 1] }}
                transition={{ duration: 3.6, times: [0, 0.92, 0.96, 1], repeat: Infinity }}
                style={{ transformOrigin: '84px 107px' }}
              >
                <circle cx="64" cy="107" r="4.3" fill="#3d2119" />
                <circle cx="105" cy="107" r="4.3" fill="#3d2119" />
              </motion.g>
            )}

            {/* Cute :3 mouth with pink tongue */}
            <KawaiiMouth cx={84.5} cy={112} />

            {/* Cozy cream scarf */}
            <path
              d="M52 135 Q85 148 118 135 Q122 145 114 150 Q85 160 54 148 Q46 144 52 135 Z"
              fill="#f5e9d8"
              stroke="#4d2e26"
              strokeWidth="2.8"
              strokeLinejoin="round"
            />
            <path
              d="M84 148 L80 170 L96 170 L98 148 Z"
              fill="#f5e9d8"
              stroke="#4d2e26"
              strokeWidth="2.8"
              strokeLinejoin="round"
            />

            {/* Waving paw-pad mittens */}
            <motion.g
              animate={prefersReduced ? undefined : hugging ? { rotate: [0, 14, -8, 12, 0] } : { rotate: [-7, 9, -7] }}
              transition={{ duration: hugging ? 0.65 : 1.5, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: '45px 142px' }}
            >
              <PawPad cx={40} cy={126} rotate={-14} />
            </motion.g>
            <motion.g
              animate={prefersReduced ? undefined : { rotate: [5, -6, 5] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: '124px 145px' }}
            >
              <PawPad cx={126} cy={150} rotate={18} />
            </motion.g>
          </motion.g>

          {/* ==================== BUBU (Right: White Bear in Pastel Pink Bunny Hat) ==================== */}
          <motion.g
            animate={
              prefersReduced
                ? undefined
                : hugging
                  ? { x: -10, rotate: -4, scaleY: [1, 0.94, 1.02, 1] }
                  : { y: [0, 2, -5, 0], scaleY: [1, 0.97, 1.02, 1], rotate: [0, -1.5, 0] }
            }
            transition={
              hugging
                ? { duration: 0.45, ease: [0.22, 1, 0.36, 1] }
                : { duration: 2.1, delay: 0.25, repeat: Infinity, ease: 'easeInOut' }
            }
            style={{ transformOrigin: '194px 168px' }}
          >
            {/* Left bunny ear */}
            <motion.g
              animate={prefersReduced ? undefined : { rotate: hugging ? [-6, 6, -4] : [-2, 3, -2] }}
              transition={{ duration: hugging ? 0.5 : 2.2, delay: 0.1, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: '166px 54px' }}
            >
              <ellipse cx="160" cy="36" rx="11" ry="22" transform="rotate(-18 160 36)" fill="#fbd4df" stroke="#4d2e26" strokeWidth="3" />
              <ellipse cx="160" cy="36" rx="5.5" ry="13.5" transform="rotate(-18 160 36)" fill="#f497aa" />
            </motion.g>

            {/* Right bunny ear */}
            <motion.g
              animate={prefersReduced ? undefined : { rotate: hugging ? [6, -6, 4] : [2, -3, 2] }}
              transition={{ duration: hugging ? 0.5 : 2.2, delay: 0.25, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: '220px 54px' }}
            >
              <ellipse cx="226" cy="36" rx="11" ry="22" transform="rotate(18 226 36)" fill="#fbd4df" stroke="#4d2e26" strokeWidth="3" />
              <ellipse cx="226" cy="36" rx="5.5" ry="13.5" transform="rotate(18 226 36)" fill="#f497aa" />
            </motion.g>

            {/* Pastel pink beanie dome */}
            <path d="M144 88 C145 42, 243 42, 244 88 Z" fill="#fbd4df" stroke="#4d2e26" strokeWidth="3" strokeLinejoin="round" />

            {/* Bubu body */}
            <path
              d="M156 134 C152 150, 154 168, 164 170 L222 170 C232 168, 234 150, 230 134 Z"
              fill="#ffffff"
              stroke="#4d2e26"
              strokeWidth="3"
              strokeLinejoin="round"
            />

            {/* Bubu squishy white face */}
            <path
              d="M145 92 C143 124, 160 138, 193 138 C226 138, 243 124, 241 92 C239 74, 222 68, 193 68 C164 68, 147 74, 145 92 Z"
              fill="#ffffff"
              stroke="#4d2e26"
              strokeWidth="3"
            />

            {/* Fluffy scalloped white hat trim */}
            <path
              d="M140 92 C138 82, 150 75, 160 79 C169 72, 182 71, 193 75 C204 71, 217 72, 226 79 C236 75, 248 82, 246 92 C245 97, 239 99, 234 95 C223 88, 163 88, 152 95 C147 99, 141 97, 140 92 Z"
              fill="#ffffff"
              stroke="#4d2e26"
              strokeWidth="3"
              strokeLinejoin="round"
            />

            {/* Rosy pink cheek blushes */}
            <ellipse cx="160" cy="117" rx="9.5" ry="7" fill="#f9b0bc" opacity="0.9" />
            <ellipse cx="225" cy="117" rx="9.5" ry="7" fill="#f9b0bc" opacity="0.9" />

            {/* Eyes */}
            {hugging ? (
              <>
                <path d="M166 108 Q172 101 178 108" fill="none" stroke="#4d2e26" strokeWidth="2.8" strokeLinecap="round" />
                <path d="M207 108 Q213 101 219 108" fill="none" stroke="#4d2e26" strokeWidth="2.8" strokeLinecap="round" />
              </>
            ) : (
              <motion.g
                animate={prefersReduced ? undefined : { scaleY: [1, 1, 0.12, 1] }}
                transition={{ duration: 4.1, delay: 0.7, times: [0, 0.92, 0.96, 1], repeat: Infinity }}
                style={{ transformOrigin: '192px 107px' }}
              >
                <circle cx="172" cy="107" r="4.3" fill="#3d2119" />
                <circle cx="213" cy="107" r="4.3" fill="#3d2119" />
              </motion.g>
            )}

            {/* Cute :3 mouth with pink tongue */}
            <KawaiiMouth cx={192.5} cy={112} />

            {/* Cozy pastel pink scarf */}
            <path
              d="M160 135 Q193 148 226 135 Q230 145 222 150 Q193 160 162 148 Q154 144 160 135 Z"
              fill="#fbd4df"
              stroke="#4d2e26"
              strokeWidth="2.8"
              strokeLinejoin="round"
            />
            <path
              d="M192 148 L188 170 L204 170 L206 148 Z"
              fill="#fbd4df"
              stroke="#4d2e26"
              strokeWidth="2.8"
              strokeLinejoin="round"
            />

            {/* Both waving paw-pad mittens */}
            <motion.g
              animate={prefersReduced ? undefined : hugging ? { rotate: [0, -14, 8, -12, 0] } : { rotate: [7, -9, 7] }}
              transition={{ duration: hugging ? 0.65 : 1.5, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: '154px 146px' }}
            >
              <PawPad cx={150} cy={135} rotate={-10} />
            </motion.g>
            <motion.g
              animate={prefersReduced ? undefined : hugging ? { rotate: [0, 14, -8, 12, 0] } : { rotate: [-7, 9, -7] }}
              transition={{ duration: hugging ? 0.65 : 1.5, delay: 0.15, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: '232px 146px' }}
            >
              <PawPad cx={236} cy={135} rotate={10} />
            </motion.g>
          </motion.g>
        </svg>

        <p className="mt-1 font-script text-2xl text-burgundy sm:text-3xl">Dudu &amp; Bubu send endless hugs</p>
        <span className="mt-1 text-[10px] uppercase tracking-[0.24em] text-muted-foreground transition-colors group-hover:text-burgundy">
          {hugging ? 'Sending warm birthday cuddle ❤️' : 'Tap Dudu & Bubu for a hug 💕'}
        </span>
      </motion.button>
    </motion.div>
  )
}
