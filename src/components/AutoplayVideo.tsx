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

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    void video.play().catch(() => {
      // The poster remains visible if a browser-level autoplay preference blocks playback.
    })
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
      <source src={src} />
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
    <AutoplayVideo
      src={src}
      poster={poster}
      label={`${title} project preview`}
      className="aspect-[5/4] w-full max-w-[500px] shrink-0 rounded-[18px] border border-solid border-[#e5e5e5] bg-white object-cover shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)]"
    />
  )
}
