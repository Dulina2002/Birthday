'use client'

import { useCallback, useEffect, useId, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ExternalLink, Music, Pause, Play } from 'lucide-react'
import { MUSIC_CREDITS, MUSIC_TITLE, MUSIC_URL, YOUTUBE_VIDEO_ID } from '@/lib/config'
import { cn } from '@/lib/utils'

type YTPlayer = {
  playVideo: () => void
  pauseVideo: () => void
  destroy: () => void
}

type YTNamespace = {
  Player: new (
    elementId: string,
    options: {
      videoId: string
      width?: number
      height?: number
      playerVars?: Record<string, number | string>
      events?: {
        onReady?: (event: { target: YTPlayer }) => void
        onStateChange?: (event: { data: number }) => void
        onError?: () => void
      }
    },
  ) => YTPlayer
  PlayerState?: {
    ENDED: number
    PLAYING: number
    PAUSED: number
  }
}

declare global {
  interface Window {
    YT?: YTNamespace
    onYouTubeIframeAPIReady?: () => void
  }
}

export function MusicPlayer({ visible = true, startSignal = 0 }: { visible?: boolean; startSignal?: number }) {
  const playerContainerId = useId().replace(/:/g, '')
  const playerRef = useRef<YTPlayer | null>(null)
  const readyRef = useRef(false)
  const wantsPlayRef = useRef(false)
  const userPausedRef = useRef(false)
  const [playing, setPlaying] = useState(false)
  const [embedBlocked, setEmbedBlocked] = useState(false)

  const playIfAllowed = useCallback(() => {
    if (userPausedRef.current || embedBlocked) return
    wantsPlayRef.current = true
    if (readyRef.current && playerRef.current) {
      try {
        playerRef.current.playVideo()
      } catch {
        // Ignore until user interaction unlocks playback.
      }
    }
  }, [embedBlocked])

  useEffect(() => {
    let cancelled = false

    function initPlayer() {
      if (cancelled || !window.YT?.Player || playerRef.current) return
      playerRef.current = new window.YT.Player(playerContainerId, {
        videoId: YOUTUBE_VIDEO_ID,
        width: 200,
        height: 200,
        playerVars: {
          autoplay: 0,
          controls: 0,
          disablekb: 1,
          fs: 0,
          loop: 1,
          modestbranding: 1,
          playlist: YOUTUBE_VIDEO_ID,
          playsinline: 1,
          rel: 0,
          origin: window.location.origin,
        },
        events: {
          onReady: ({ target }) => {
            if (cancelled) return
            readyRef.current = true
            if (wantsPlayRef.current && !userPausedRef.current) {
              target.playVideo()
            }
          },
          onStateChange: ({ data }) => {
            if (cancelled) return
            const playingState = window.YT?.PlayerState?.PLAYING ?? 1
            const pausedState = window.YT?.PlayerState?.PAUSED ?? 2
            const endedState = window.YT?.PlayerState?.ENDED ?? 0
            if (data === playingState) {
              setPlaying(true)
            } else if (data === pausedState) {
              setPlaying(false)
            } else if (data === endedState) {
              if (!userPausedRef.current) {
                playerRef.current?.playVideo()
              } else {
                setPlaying(false)
              }
            }
          },
          onError: () => {
            if (cancelled) return
            setEmbedBlocked(true)
            setPlaying(false)
          },
        },
      })
    }

    if (window.YT?.Player) {
      initPlayer()
    } else {
      const prevReady = window.onYouTubeIframeAPIReady
      window.onYouTubeIframeAPIReady = () => {
        prevReady?.()
        initPlayer()
      }
      if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
        const script = document.createElement('script')
        script.src = 'https://www.youtube.com/iframe_api'
        script.async = true
        document.body.appendChild(script)
      }
    }

    return () => {
      cancelled = true
      readyRef.current = false
      playerRef.current?.destroy()
      playerRef.current = null
    }
  }, [playerContainerId])

  useEffect(() => {
    if (startSignal > 0) {
      playIfAllowed()
    }
  }, [startSignal, playIfAllowed])

  useEffect(() => {
    const unlock = () => {
      if (!playing && !userPausedRef.current) {
        playIfAllowed()
      }
    }
    window.addEventListener('pointerdown', unlock, { passive: true })
    window.addEventListener('keydown', unlock, { passive: true })
    return () => {
      window.removeEventListener('pointerdown', unlock)
      window.removeEventListener('keydown', unlock)
    }
  }, [playing, playIfAllowed])

  function toggle() {
    if (embedBlocked || !readyRef.current || !playerRef.current) return
    if (playing) {
      userPausedRef.current = true
      wantsPlayRef.current = false
      playerRef.current.pauseVideo()
      setPlaying(false)
    } else {
      userPausedRef.current = false
      wantsPlayRef.current = true
      playerRef.current.playVideo()
    }
  }

  return (
    <>
      <div aria-hidden="true" className="pointer-events-none fixed -left-[9999px] top-0 h-px w-px overflow-hidden opacity-0">
        <div id={playerContainerId} />
      </div>

      {visible && (
        <div className="fixed bottom-5 right-5 z-40 flex items-center gap-2">
          <div className="hidden max-w-[230px] rounded-full border border-gold/40 bg-ivory/90 px-3.5 py-1.5 text-right shadow-md backdrop-blur sm:block">
            <p className="truncate font-serif text-xs font-semibold text-burgundy">
              {MUSIC_TITLE}
              {playing ? ' • Playing' : ''}
            </p>
            <p className="truncate text-[10px] text-muted-foreground">{MUSIC_CREDITS}</p>
          </div>

          {embedBlocked ? (
            <a
              href={MUSIC_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Listen to ${MUSIC_TITLE} on YouTube Music`}
              className="relative flex h-12 items-center gap-2 rounded-full bg-burgundy px-4 text-xs font-medium text-ivory shadow-[0_0_24px_rgba(217,140,155,0.6)] transition-transform hover:scale-105"
            >
              <Music className="h-4 w-4 text-gold" />
              <span>Play {MUSIC_TITLE}</span>
              <ExternalLink className="h-3.5 w-3.5 opacity-80" />
            </a>
          ) : (
            <button
              type="button"
              onClick={toggle}
              aria-pressed={playing}
              aria-label={playing ? `Pause ${MUSIC_TITLE}` : `Play ${MUSIC_TITLE}`}
              title={`${MUSIC_TITLE} — ${MUSIC_CREDITS}`}
              className={cn(
                'relative flex h-12 items-center gap-2 rounded-full bg-burgundy px-4 text-ivory shadow-[0_0_24px_rgba(217,140,155,0.6)] transition-transform hover:scale-105',
              )}
            >
              {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              <span className="flex h-4 items-end gap-0.5" aria-hidden="true">
                {[0, 1, 2, 3].map((i) => (
                  <motion.span
                    key={i}
                    className="w-0.5 rounded-full bg-gold"
                    animate={playing ? { height: ['30%', '100%', '45%', '80%', '30%'] } : { height: '30%' }}
                    transition={{ duration: 1 + i * 0.15, repeat: playing ? Infinity : 0, ease: 'easeInOut' }}
                  />
                ))}
              </span>
            </button>
          )}
        </div>
      )}
    </>
  )
}
