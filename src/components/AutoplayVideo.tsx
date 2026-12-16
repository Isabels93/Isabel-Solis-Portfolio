import { useEffect, useRef, useState } from 'react'

type AutoplayVideoProps = {
  src: string
  poster?: string
  className?: string
  label: string
  playWhenVisible?: boolean
  deferPoster?: boolean
  animatedImageWebp?: string
  staticWhenReducedMotion?: boolean
}

/**
 * Muted inline playback is required by browsers for reliable autoplay.
 * Calling play again after mount also covers pages restored from the browser cache.
 */
export default function AutoplayVideo({ src, poster, className = '', label, playWhenVisible = true, deferPoster = false, animatedImageWebp, staticWhenReducedMotion = false }: AutoplayVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [posterReady, setPosterReady] = useState(!deferPoster)
  const isAnimatedImage = /\.(?:gif|webp)(?:$|\?)/i.test(src)
  const videoType = /\.(?:mp4|m4v)(?:$|\?)/i.test(src) ? 'video/mp4' : /\.webm(?:$|\?)/i.test(src) ? 'video/webm' : undefined

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    let retryTimer: number | undefined
    let releaseTimer: number | undefined
    let isIntersecting = !playWhenVisible
    const motion = staticWhenReducedMotion ? window.matchMedia('(prefers-reduced-motion: reduce)') : null

    const ensurePlayback = () => {
      setPosterReady(true)
      if (motion?.matches) { video.pause(); return }
      // Let the initial document and its visible images finish before loops
      // compete for bandwidth. Posters remain available during this wait.
      if (playWhenVisible && document.readyState !== 'complete') {
        window.addEventListener('load', resumeWhenAllowed, { once: true })
        return
      }
      window.clearTimeout(retryTimer)
      window.clearTimeout(releaseTimer)
      const source = video.querySelector('source')
      if (source && source.getAttribute('src') !== src) {
        source.src = src
        video.load()
      }
      video.defaultMuted = true
      video.muted = true
      video.playsInline = true
      if (!video.paused && !video.ended) return
      void video.play().catch(() => {
        // Retry once the media has buffered enough for browsers that reject
        // an early play() call while the route is still mounting.
        retryTimer = window.setTimeout(() => {
          if (document.visibilityState === 'visible' && (!playWhenVisible || isIntersecting)) void video.play().catch(() => undefined)
        }, 750)
      })
    }

    const releaseOffscreenBuffer = () => {
      video.pause()
      window.clearTimeout(retryTimer)
      window.clearTimeout(releaseTimer)
      // Pausing alone can leave a large download running while someone scrolls.
      releaseTimer = window.setTimeout(() => {
        if (isIntersecting && document.visibilityState === 'visible') return
        const source = video.querySelector('source')
        if (source?.hasAttribute('src')) {
          source.removeAttribute('src')
          video.load()
        }
      }, 1500)
    }

    const resumeWhenAllowed = () => {
      if (!playWhenVisible || isIntersecting) ensurePlayback()
    }
    const onMotionChange = () => {
      if (motion?.matches) {
        window.clearTimeout(retryTimer)
        window.clearTimeout(releaseTimer)
        video.pause()
        video.querySelector('source')?.removeAttribute('src')
        video.load()
      } else resumeWhenAllowed()
    }
    motion?.addEventListener('change', onMotionChange)

    if (typeof IntersectionObserver === 'undefined') isIntersecting = true
    resumeWhenAllowed()
    video.addEventListener('loadedmetadata', resumeWhenAllowed)
    video.addEventListener('loadeddata', resumeWhenAllowed)
    video.addEventListener('canplay', resumeWhenAllowed)
    video.addEventListener('canplaythrough', resumeWhenAllowed)

    let observer: IntersectionObserver | undefined
    try {
      if (typeof IntersectionObserver !== 'undefined') {
        observer = new IntersectionObserver(
          ([entry]) => {
            isIntersecting = Boolean(entry?.isIntersecting)
            if (isIntersecting) ensurePlayback()
            else if (playWhenVisible) releaseOffscreenBuffer()
          },
          { threshold: 0.1 },
        )
      }
      observer?.observe(video)
    } catch {
      observer?.disconnect()
      isIntersecting = true
      ensurePlayback()
      // Fall back to playback when visibility observation fails.
    }

    const resumeVisibleVideo = () => {
      if (document.visibilityState === 'visible') resumeWhenAllowed()
      else releaseOffscreenBuffer()
    }
    document.addEventListener('visibilitychange', resumeVisibleVideo)
    window.addEventListener('focus', resumeWhenAllowed)
    window.addEventListener('pageshow', resumeWhenAllowed)

    return () => {
      window.clearTimeout(retryTimer)
      window.clearTimeout(releaseTimer)
      video.removeEventListener('loadedmetadata', resumeWhenAllowed)
      video.removeEventListener('loadeddata', resumeWhenAllowed)
      video.removeEventListener('canplay', resumeWhenAllowed)
      video.removeEventListener('canplaythrough', resumeWhenAllowed)
      observer?.disconnect()
      document.removeEventListener('visibilitychange', resumeVisibleVideo)
      window.removeEventListener('load', resumeWhenAllowed)
      window.removeEventListener('focus', resumeWhenAllowed)
      window.removeEventListener('pageshow', resumeWhenAllowed)
      motion?.removeEventListener('change', onMotionChange)
      video.pause()
      video.querySelector('source')?.removeAttribute('src')
      video.load()
    }
  }, [playWhenVisible, src, staticWhenReducedMotion])

  if (isAnimatedImage) {
    return <picture>
      {poster && <source media="(prefers-reduced-motion: reduce)" srcSet={poster} />}
      {animatedImageWebp && <source type="image/webp" srcSet={animatedImageWebp} />}
      <img loading="lazy" decoding="async" src={src} alt={label} className={`${className} video-preview-fill`.trim()} />
    </picture>
  }

  return (
    <video
      ref={videoRef}
      aria-label={label}
      autoPlay={!playWhenVisible}
      muted
      loop
      playsInline
      preload={playWhenVisible ? 'none' : 'metadata'}
      disablePictureInPicture
      poster={posterReady ? poster : undefined}
      className={`${className} video-preview-fill`.trim()}
    >
      <source src={playWhenVisible ? undefined : src} data-src={playWhenVisible ? src : undefined} type={videoType} />
    </video>
  )
}

type CaseStudyLoopVideoProps = {
  src: string
  poster: string
  label: string
  className?: string
  aspectRatio?: string
  staticWhenReducedMotion?: boolean
}

/**
 * Shared presentation for the wide, in-page walkthroughs used throughout the
 * case studies. The frame follows the 1280 × 647.852 media slot from Figma.
 */
export function CaseStudyLoopVideo({ src, poster, label, className = '', aspectRatio, staticWhenReducedMotion }: CaseStudyLoopVideoProps) {
  return (
    <div data-lightbox-exclude className={`case-study-loop-video ${className}`.trim()} style={aspectRatio ? { aspectRatio } : undefined}>
      <AutoplayVideo src={src} poster={poster} label={label} className="case-study-loop-video__media" playWhenVisible staticWhenReducedMotion={staticWhenReducedMotion} />
    </div>
  )
}

type CaseHeroVideoProps = {
  src: string
  poster: string
  title: string
}

export function CaseHeroVideo({ src, poster, title }: CaseHeroVideoProps) {
  return (
    <div data-lightbox-exclude className="case-hero-media hero-card relative grid w-full min-w-0 overflow-hidden rounded-panel border border-solid border-[#e5e5e5] bg-white shadow-[0rem_0.0625rem_0.1875rem_0rem_rgba(0,0,0,0.1),0rem_0.0625rem_0.125rem_-0.0625rem_rgba(0,0,0,0.1)]">
      <div aria-hidden className="aspect-video" />
      <AutoplayVideo
        src={src}
        poster={poster}
        label={`${title} project preview`}
        className="absolute inset-0 size-full object-cover"
        staticWhenReducedMotion
      />
    </div>
  )
}
