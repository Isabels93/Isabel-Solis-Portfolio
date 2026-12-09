import { useId } from 'react'

/** The white cut edge follows the image alpha, including nonrectangular logos. */
export default function LogoSticker({ src, label, className = '' }: { src: string; label: string; className?: string }) {
  const edgeId = useId()
  // Open and narrow marks need more room than dense, compact marks to feel equal.
  const artworkSize = src.includes('figma') ? 116 : src.includes('react') ? 114 : src.includes('github') || src.includes('chatgpt') ? 102 : 108
  const inset = (128 - artworkSize) / 2
  return (
    <svg viewBox="0 0 128 128" role="img" aria-label={label} className={`logo-sticker ${className}`}>
      <defs>
        <filter id={edgeId} x="-20%" y="-20%" width="140%" height="140%" colorInterpolationFilters="sRGB">
          <feMorphology in="SourceAlpha" operator="dilate" radius="4" result="edge" />
          <feFlood floodColor="white" />
          <feComposite in2="edge" operator="in" />
          <feMerge><feMergeNode /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      <image href={src} x={inset} y={inset} width={artworkSize} height={artworkSize} preserveAspectRatio="xMidYMid meet" filter={`url(#${edgeId})`} />
    </svg>
  )
}
