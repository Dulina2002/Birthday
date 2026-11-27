'use client'

import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'

export function getWebpVariant(src: string, variant: '480' | '960' = '480'): string {
  const photoMatch = src.match(/^\/images\/((?:photo|book)-\d+)\.jpg$/)
  if (photoMatch) {
    return `/images/optimized/${photoMatch[1]}-${variant}.webp`
  }
  if (src === '/images/opening-card.png') {
    return '/images/optimized/opening-card-640.webp'
  }
  return src
}

function getWebpSrcSet(src: string, width?: number): string | null {
  const photoMatch = src.match(/^\/images\/((?:photo|book)-\d+)\.jpg$/)
  if (photoMatch) {
    const name = photoMatch[1]
    const largeWidth = width && width < 960 ? width : 960
    return `/images/optimized/${name}-480.webp 480w, /images/optimized/${name}-960.webp ${largeWidth}w`
  }
  if (src === '/images/opening-card.png') {
    return '/images/optimized/opening-card-640.webp'
  }
  return null
}

type OptimizedPictureProps = {
  src: string
  alt: string
  width?: number
  height?: number
  fill?: boolean
  sizes?: string
  priority?: boolean
  loading?: 'eager' | 'lazy'
  fetchPriority?: 'high' | 'low'
  decoding?: 'async' | 'sync' | 'auto'
  className?: string
  showPlaceholder?: boolean
}

export function OptimizedPicture({
  src,
  alt,
  width,
  height,
  fill = false,
  sizes,
  priority = false,
  loading,
  fetchPriority,
  decoding = 'async',
  className,
  showPlaceholder = true,
}: OptimizedPictureProps) {
  const imgRef = useRef<HTMLImageElement>(null)
  const [loaded, setLoaded] = useState(false)
  const webpSrcSet = getWebpSrcSet(src, width)
  const effectiveLoading = loading ?? (priority ? 'eager' : 'lazy')
  const effectiveFetchPriority = fetchPriority ?? (priority ? 'high' : undefined)

  useEffect(() => {
    setLoaded(false)
    if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) {
      setLoaded(true)
    }
  }, [src])

  return (
    <picture className={cn(fill ? 'absolute inset-0 block h-full w-full' : 'relative block')}>
      {showPlaceholder && !loaded && (
        <span aria-hidden="true" className="photo-shimmer pointer-events-none absolute inset-0 block bg-blush/50" />
      )}
      {webpSrcSet && <source type="image/webp" srcSet={webpSrcSet} sizes={sizes} />}
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        width={fill ? undefined : width}
        height={fill ? undefined : height}
        sizes={sizes}
        loading={effectiveLoading}
        decoding={decoding}
        {...(effectiveFetchPriority ? { fetchPriority: effectiveFetchPriority } : {})}
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
        style={loaded ? undefined : { opacity: 0 }}
        className={cn(
          fill && 'h-full w-full',
          'transition-opacity duration-500 ease-out',
          className,
        )}
      />
    </picture>
  )
}
