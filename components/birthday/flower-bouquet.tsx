'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { Heart } from 'lucide-react'

type BloomSpec = {
  cx: number
  cy: number
  r: number
  outer: string
  mid: string
  inner: string
  delay: number
  petals: number
}

const BLOOMS: BloomSpec[] = [
  // Back-left & back-right peonies
  { cx: 92, cy: 108, r: 27, outer: '#e598aa', mid: '#f3bec9', inner: '#fff3f6', delay: 0.45, petals: 8 },
  { cx: 228, cy: 108, r: 27, outer: '#d98c9b', mid: '#f0b3c0', inner: '#fff1f4', delay: 0.52, petals: 8 },
  // Side roses
  { cx: 68, cy: 148, r: 24, outer: '#9b3d5a', mid: '#c45e7c', inner: '#f8dde3', delay: 0.6, petals: 7 },
  { cx: 252, cy: 148, r: 24, outer: '#a84361', mid: '#ce6b88', inner: '#f8dde3', delay: 0.66, petals: 7 },
  // Upper-center ivory gardenia & blush rose
  { cx: 132, cy: 78, r: 26, outer: '#fff3ec', mid: '#fbe2e7', inner: '#d6b77a', delay: 0.55, petals: 8 },
  { cx: 188, cy: 80, r: 26, outer: '#c95f7d', mid: '#e895aa', inner: '#fff2f5', delay: 0.62, petals: 8 },
  // Centerpiece grand burgundy rose
  { cx: 160, cy: 120, r: 34, outer: '#722f45', mid: '#a84463', inner: '#f0a8b8', delay: 0.72, petals: 9 },
  // Front-left & front-right sweet blossoms
  { cx: 112, cy: 152, r: 23, outer: '#f4c2cd', mid: '#fbe3e8', inner: '#d6b77a', delay: 0.8, petals: 7 },
  { cx: 208, cy: 152, r: 23, outer: '#8f3552', mid: '#c96784', inner: '#f8dde3', delay: 0.85, petals: 7 },
]

const LEAVES = [
  { d: 'M150 185 C115 160 72 150 42 168 C68 188 112 192 150 185Z', fill: '#5f8567', delay: 0.35, origin: '150px 185px' },
  { d: 'M170 185 C205 160 248 150 278 168 C252 188 208 192 170 185Z', fill: '#5f8567', delay: 0.38, origin: '170px 185px' },
  { d: 'M135 165 C98 128 65 92 48 64 C82 78 118 118 135 165Z', fill: '#73997b', delay: 0.42, origin: '135px 165px' },
  { d: 'M185 165 C222 128 255 92 272 64 C238 78 202 118 185 165Z', fill: '#73997b', delay: 0.45, origin: '185px 165px' },
  { d: 'M160 155 C148 106 146 62 160 30 C174 62 172 106 160 155Z', fill: '#86ab8d', delay: 0.4, origin: '160px 155px' },
]

const BABYS_BREATH = [
  { cx: 74, cy: 76, r: 5.5, delay: 0.92 },
  { cx: 108, cy: 52, r: 4.5, delay: 0.96 },
  { cx: 212, cy: 52, r: 5, delay: 1.0 },
  { cx: 246, cy: 78, r: 5.5, delay: 1.04 },
  { cx: 48, cy: 118, r: 4.5, delay: 1.08 },
  { cx: 272, cy: 118, r: 4.5, delay: 1.12 },
  { cx: 160, cy: 48, r: 5, delay: 0.98 },
]

function FlowerHead({ bloom, instant }: { bloom: BloomSpec; instant: boolean }) {
  const angles = Array.from({ length: bloom.petals }, (_, i) => (360 / bloom.petals) * i)
  const innerAngles = Array.from({ length: 5 }, (_, i) => 72 * i + 18)

  return (
    <motion.g
      initial={instant ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0, rotate: -28 }}
      animate={{ scale: 1, opacity: 1, rotate: 0 }}
      transition={{
        type: 'spring',
        stiffness: 190,
        damping: 14,
        delay: instant ? 0 : bloom.delay,
      }}
      style={{ transformOrigin: `${bloom.cx}px ${bloom.cy}px` }}
    >
      {/* Outer petals */}
      {angles.map((deg) => (
        <ellipse
          key={`o-${deg}`}
          cx={bloom.cx}
          cy={bloom.cy - bloom.r * 0.45}
          rx={bloom.r * 0.48}
          ry={bloom.r * 0.62}
          fill={bloom.outer}
          stroke="rgba(255,249,245,0.45)"
          strokeWidth={0.8}
          transform={`rotate(${deg} ${bloom.cx} ${bloom.cy})`}
        />
      ))}

      {/* Mid petals */}
      <motion.g
        initial={instant ? { scale: 1 } : { scale: 0.2, rotate: 22 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 210, damping: 15, delay: instant ? 0 : bloom.delay + 0.14 }}
        style={{ transformOrigin: `${bloom.cx}px ${bloom.cy}px` }}
      >
        {innerAngles.map((deg) => (
          <ellipse
            key={`m-${deg}`}
            cx={bloom.cx}
            cy={bloom.cy - bloom.r * 0.26}
            rx={bloom.r * 0.36}
            ry={bloom.r * 0.44}
            fill={bloom.mid}
            transform={`rotate(${deg} ${bloom.cx} ${bloom.cy})`}
          />
        ))}
      </motion.g>

      {/* Center bud / gold core */}
      <circle cx={bloom.cx} cy={bloom.cy} r={bloom.r * 0.28} fill={bloom.inner} />
      <circle cx={bloom.cx} cy={bloom.cy} r={bloom.r * 0.13} fill="#d6b77a" />
    </motion.g>
  )
}

export function FlowerBouquet({ visible }: { visible: boolean }) {
  const prefersReduced = useReducedMotion()

  if (!visible) return null

  return (
    <motion.div
      initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 85, scale: 0.35 }}
      animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
      transition={{
        type: 'spring',
        stiffness: 120,
        damping: 15,
        delay: prefersReduced ? 0 : 0.22,
      }}
      className="pointer-events-none relative z-20 flex flex-col items-center"
    >
      {/* Floating sparkles around the bouquet */}
      {!prefersReduced && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          {[
            { left: '12%', top: '18%', delay: 0.8 },
            { left: '84%', top: '16%', delay: 1.1 },
            { left: '6%', top: '52%', delay: 1.4 },
            { left: '90%', top: '48%', delay: 0.95 },
          ].map((sp, i) => (
            <motion.span
              key={i}
              style={{ left: sp.left, top: sp.top }}
              className="absolute"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: [0, 1, 0.3, 1], scale: [0.6, 1.25, 0.85, 1.1], y: [0, -8, 0] }}
              transition={{ duration: 3.2, delay: sp.delay, repeat: Infinity, ease: 'easeInOut' }}
            >
              <Heart className="h-4 w-4 text-rose drop-shadow-[0_0_8px_rgba(217,140,155,0.9)]" fill="currentColor" strokeWidth={0} />
            </motion.span>
          ))}
        </div>
      )}

      {/* Gentle living sway once bloomed */}
      <motion.div
        animate={prefersReduced ? undefined : { rotate: [-1.5, 1.5, -1.5], y: [0, -4, 0] }}
        transition={{ duration: 4.5, delay: 1.4, repeat: Infinity, ease: 'easeInOut' }}
        className="relative w-64 sm:w-72"
      >
        <svg viewBox="0 0 320 270" className="h-auto w-full drop-shadow-[0_18px_32px_rgba(114,47,69,0.28)]" aria-hidden="true">
          <defs>
            <linearGradient id="bouquet-wrap" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fff7f3" />
              <stop offset="55%" stopColor="#f8dde3" />
              <stop offset="100%" stopColor="#e8b6c2" />
            </linearGradient>
            <linearGradient id="bouquet-wrap-inner" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#d98c9b" />
              <stop offset="100%" stopColor="#a8576d" />
            </linearGradient>
            <linearGradient id="bouquet-ribbon" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#b8924f" />
              <stop offset="50%" stopColor="#f3e2b8" />
              <stop offset="100%" stopColor="#b8924f" />
            </linearGradient>
          </defs>

          {/* Back wrap cone */}
          <path d="M72 150 L160 68 L248 150 L192 260 L128 260 Z" fill="url(#bouquet-wrap-inner)" opacity="0.88" />

          {/* Botanical leaves */}
          {LEAVES.map((leaf, i) => (
            <motion.path
              key={i}
              d={leaf.d}
              fill={leaf.fill}
              initial={prefersReduced ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 170, damping: 16, delay: prefersReduced ? 0 : leaf.delay }}
              style={{ transformOrigin: leaf.origin }}
            />
          ))}

          {/* Blooming flowers */}
          {BLOOMS.map((bloom, i) => (
            <FlowerHead key={i} bloom={bloom} instant={Boolean(prefersReduced)} />
          ))}

          {/* Baby's breath buds */}
          {BABYS_BREATH.map((b, i) => (
            <motion.g
              key={i}
              initial={prefersReduced ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 260, damping: 14, delay: prefersReduced ? 0 : b.delay }}
              style={{ transformOrigin: `${b.cx}px ${b.cy}px` }}
            >
              <circle cx={b.cx} cy={b.cy} r={b.r} fill="#fff9f5" />
              <circle cx={b.cx} cy={b.cy} r={b.r * 0.45} fill="#f3e2b8" />
            </motion.g>
          ))}

          {/* Front bouquet wrapping cone */}
          <path
            d="M66 154 C105 178 215 178 254 154 L192 262 C175 266 145 266 128 262 Z"
            fill="url(#bouquet-wrap)"
            stroke="rgba(214,183,122,0.65)"
            strokeWidth={1.5}
          />
          <path d="M84 162 L142 262 M236 162 L178 262" stroke="rgba(114,47,69,0.12)" strokeWidth={1.2} />

          {/* Gold silk ribbon & bow tied around bouquet */}
          <path d="M124 218 Q160 230 196 218 L192 232 Q160 242 128 232 Z" fill="url(#bouquet-ribbon)" />
          <motion.g
            initial={prefersReduced ? { scale: 1 } : { scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 220, damping: 14, delay: prefersReduced ? 0 : 0.75 }}
            style={{ transformOrigin: '160px 226px' }}
          >
            <ellipse cx="143" cy="224" rx="15" ry="9" transform="rotate(-18 143 224)" fill="url(#bouquet-ribbon)" />
            <ellipse cx="177" cy="224" rx="15" ry="9" transform="rotate(18 177 224)" fill="url(#bouquet-ribbon)" />
            <path d="M156 228 L142 254 L152 252 L160 231 Z" fill="#c59e56" />
            <path d="M164 228 L178 254 L168 252 L160 231 Z" fill="#d6b77a" />
            <circle cx="160" cy="225" r="7" fill="#f3e2b8" stroke="#b8924f" strokeWidth={1.2} />
          </motion.g>
        </svg>
      </motion.div>
    </motion.div>
  )
}
