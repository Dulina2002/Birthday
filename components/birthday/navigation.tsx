'use client'

import { type MouseEvent, useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'framer-motion'
import { ArrowUp, Heart, Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { HER_NAME } from '@/lib/config'

const LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#moments', label: 'Our Moments' },
  { href: '#notes', label: 'Love Notes' },
  { href: '#letter', label: 'My Letter' },
  { href: '#story', label: 'Our Story' },
  { href: '#surprise', label: 'Final Surprise' },
]

export function Navigation() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeHref, setActiveHref] = useState('#home')
  const prefersReduced = useReducedMotion()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 500)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = LINKS.map((l) => document.querySelector(l.href)).filter((el): el is Element => el !== null)
    if (sections.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible?.target.id) {
          setActiveHref(`#${visible.target.id}`)
        }
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: [0, 0.25, 0.5, 0.75] },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  function handleNavigate(e: MouseEvent<HTMLAnchorElement>, href: string) {
    const target = document.querySelector(href)
    if (!target) return
    e.preventDefault()
    setActiveHref(href)
    setOpen(false)
    target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' })
  }

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-50 h-0.5 origin-left bg-gradient-to-r from-rose via-gold to-burgundy"
        style={{ scaleX }}
      />

      <nav aria-label="Sections" className="pointer-events-none fixed inset-x-0 top-4 z-40 flex justify-center px-4">
        <div className="pointer-events-auto flex items-center gap-1 rounded-full border border-gold/30 bg-ivory/80 px-2 py-1.5 shadow-[0_8px_30px_-12px_rgba(114,47,69,0.35)] backdrop-blur-md">
          <a
            href="#home"
            onClick={(e) => handleNavigate(e, '#home')}
            className="flex items-center gap-1.5 rounded-full px-3 py-1.5 font-script text-xl text-burgundy"
          >
            <Heart className="h-3.5 w-3.5 text-rose" fill="currentColor" strokeWidth={0} />
            <span>{HER_NAME}</span>
          </a>
          <ul className="hidden items-center md:flex">
            {LINKS.map((l) => {
              const isActive = activeHref === l.href
              return (
                <li key={l.href} className="relative">
                  <a
                    href={l.href}
                    onClick={(e) => handleNavigate(e, l.href)}
                    className={cn(
                      'relative z-10 block rounded-full px-3 py-1.5 text-xs font-medium uppercase tracking-[0.18em] transition-colors',
                      isActive ? 'text-burgundy' : 'text-burgundy/75 hover:text-burgundy',
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                        className="absolute inset-0 -z-10 rounded-full bg-blush/90 ring-1 ring-gold/40"
                      />
                    )}
                    {l.label}
                  </a>
                </li>
              )
            })}
          </ul>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="rounded-full p-2 text-burgundy hover:bg-blush md:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -12, scale: 0.97 }}
            animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -12, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-4 top-20 z-40 rounded-3xl border border-gold/30 bg-ivory/95 p-4 shadow-xl backdrop-blur-md md:hidden"
          >
            <ul className="flex flex-col">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={(e) => handleNavigate(e, l.href)}
                    className={cn(
                      'block rounded-2xl px-4 py-3 font-serif text-lg text-burgundy transition-colors hover:bg-blush',
                      activeHref === l.href && 'bg-blush/70 font-semibold',
                    )}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      <a
        href="#home"
        onClick={(e) => handleNavigate(e, '#home')}
        aria-label="Back to top"
        className={cn(
          'fixed bottom-5 left-5 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-gold/40 bg-ivory/90 text-burgundy shadow-lg backdrop-blur transition-all hover:bg-blush',
          scrolled ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0',
        )}
      >
        <ArrowUp className="h-4 w-4" />
      </a>
    </>
  )
}
