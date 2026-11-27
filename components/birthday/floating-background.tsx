'use client'

import { FallingPetals } from './decorations'

export function FloatingBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
      <div className="absolute inset-0 paper-texture" />
      <FallingPetals count={10} className="opacity-60" />
    </div>
  )
}
