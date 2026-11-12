import { useEffect, useRef } from 'react'

type AutoplayVideoProps = {
  src: string
  poster?: string
  className?: string
  label: string
}

/**
 * Muted inline playback is required by browsers for reliable autoplay.
 * Calling play again after mount also covers pages restored from the browser cache.
 */
export default function AutoplayVideo({ src, poster, className = '', label }: AutoplayVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const isAnimatedImage = /\.gif(?:$|\?)/i.test(src)
  const videoType = /\.(?:mp4|m4v)(?:$|\?)/i.test(src) ? 'video/mp4' : /\.webm(?:$|\?)/i.test(src) ? 'video/webm' : undefined

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const ensurePlayback = () => {
      video.defaultMuted = true
      video.muted = true
      if (!video.paused) return
      void video.play().catch(() => {
        // The poster remains visible if a browser-level autoplay preference blocks playback.
      })
    }

    ensurePlayback()
    video.addEventListener('loadeddata', ensurePlayback)
    video.addEventListener('canplay', ensurePlayback)

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) ensurePlayback()
      },
      { threshold: 0.1 },
    )
    observer.observe(video)

    const resumeVisibleVideo = () => {
      if (document.visibilityState === 'visible') ensurePlayback()
    }
    document.addEventListener('visibilitychange', resumeVisibleVideo)

    return () => {
      video.removeEventListener('loadeddata', ensurePlayback)
      video.removeEventListener('canplay', ensurePlayback)
      observer.disconnect()
      document.removeEventListener('visibilitychange', resumeVisibleVideo)
    }
  }, [src])

  if (isAnimatedImage) {
    return <img src={src} alt={label} className={className} />
  }

  return (
    <video
      ref={videoRef}
      aria-label={label}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      poster={poster}
      className={className}
    >
      <source src={src} type={videoType} />
    </video>
  )
}

type CaseHeroVideoProps = {
  src: string
  poster: string
  title: string
}

export function CaseHeroVideo({ src, poster, title }: CaseHeroVideoProps) {
  return (
    <div data-lightbox-exclude className="w-full max-w-[500px] shrink-0">
      <AutoplayVideo
        src={src}
        poster={poster}
        label={`${title} project preview`}
        className="aspect-[5/4] w-full rounded-[18px] border border-solid border-[#e5e5e5] bg-white object-cover shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)]"
      />
    </div>
  )
}
