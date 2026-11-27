'use client'

import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'framer-motion'
import { HERO_IMAGE, PHOTOS } from '@/lib/config'
import { getWebpVariant } from './optimized-picture'
import { OpeningScreen } from './opening-screen'
import { FloatingBackground } from './floating-background'
import { Navigation } from './navigation'
import { MusicPlayer } from './music-player'
import { ChapterDivider, ChapterReveal } from './section-transition'
import { Hero } from './hero'
import { Gallery } from './gallery'
import { LoveNotes } from './love-notes'
import { LoveLetter } from './love-letter'
import { Timeline } from './timeline'
import { Reasons } from './reasons'
import { FinalSurprise } from './final-surprise'

export function BirthdayExperience() {
  const [opened, setOpened] = useState(false)
  const [showPortal, setShowPortal] = useState(false)
  const [musicSignal, setMusicSignal] = useState(0)
  const mainRef = useRef<HTMLElement>(null)
  const prefersReduced = useReducedMotion()

  useEffect(() => {
    document.body.style.overflow = opened ? '' : 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [opened])

  useEffect(() => {
    if (!opened) return
    const focusTimer = window.setTimeout(() => mainRef.current?.focus({ preventScroll: true }), prefersReduced ? 0 : 450)
    if (prefersReduced) {
      return () => window.clearTimeout(focusTimer)
    }
    const portalTimer = window.setTimeout(() => setShowPortal(false), 1250)
    return () => {
      window.clearTimeout(portalTimer)
      window.clearTimeout(focusTimer)
    }
  }, [opened, prefersReduced])

  // Warm the browser cache for the hero and photo collection while the user is on the opening screen.
  useEffect(() => {
    const timer = window.setTimeout(() => {
      const urls = [getWebpVariant(HERO_IMAGE, '960'), ...PHOTOS.map((p) => getWebpVariant(p.src, '480'))]
      urls.forEach((url) => {
        const img = new window.Image()
        img.decoding = 'async'
        img.src = url
      })
    }, 600)
    return () => window.clearTimeout(timer)
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <MusicPlayer visible={opened} startSignal={musicSignal} />

      <AnimatePresence>
        {!opened && (
          <OpeningScreen
            key="opening"
            onStartMusic={() => setMusicSignal((s) => s + 1)}
            onOpen={() => {
              setMusicSignal((s) => s + 1)
              if (!prefersReduced) setShowPortal(true)
              setOpened(true)
            }}
          />
        )}
      </AnimatePresence>

      {/* Radial rose-gold iris veil that blooms during the Opening -> Main World transition */}
      <AnimatePresence>
        {showPortal && (
          <motion.div
            key="portal-veil"
            aria-hidden="true"
            initial={{ clipPath: 'circle(0% at 50% 50%)', opacity: 0.95 }}
            animate={{ clipPath: 'circle(150% at 50% 50%)', opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{
              clipPath: { duration: 1.05, ease: [0.22, 1, 0.36, 1] },
              opacity: { duration: 1.15, delay: 0.15, ease: 'easeOut' },
            }}
            className="pointer-events-none fixed inset-0 z-[70] bg-[radial-gradient(circle_at_center,rgba(255,249,245,0.95)_0%,rgba(248,221,227,0.9)_45%,rgba(214,183,122,0.55)_100%)]"
          />
        )}
      </AnimatePresence>

      {opened && (
        <motion.div
          initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 28, scale: 0.97 }}
          animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <FloatingBackground />
          <Navigation />
          <main ref={mainRef} tabIndex={-1} className="relative z-10 outline-none">
            <Hero />
            <ChapterDivider />
            <ChapterReveal>
              <Gallery />
            </ChapterReveal>
            <ChapterDivider />
            <ChapterReveal>
              <LoveNotes />
            </ChapterReveal>
            <ChapterDivider />
            <ChapterReveal>
              <LoveLetter />
            </ChapterReveal>
            <ChapterDivider />
            <ChapterReveal>
              <Timeline />
            </ChapterReveal>
            <ChapterDivider />
            <ChapterReveal>
              <Reasons />
            </ChapterReveal>
            <ChapterDivider />
            <ChapterReveal>
              <FinalSurprise />
            </ChapterReveal>
          </main>
        </motion.div>
      )}
    </MotionConfig>
  )
}
