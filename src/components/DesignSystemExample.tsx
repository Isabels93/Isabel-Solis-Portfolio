import { basePath } from '../lib/routes'
import CaseStudyMedia from './CaseStudyMedia'

type Example = {
  name: string
  src: string
  smallSrc: string
  width: number
  height: number
  alt: string
  caption: string
  credit: string
  source: string
}

export default function DesignSystemExample({ example, className = '', withViewer = true }: { example: Example; className?: string; withViewer?: boolean }) {
  const asset = (path: string) => basePath + path.replace(/^\//, '')
  const figure = <figure data-design-system-example={example.name}>
        <img data-media-full-src={asset(example.src)} src={asset(example.src)} srcSet={`${asset(example.smallSrc)} 800w, ${asset(example.src)} ${example.width}w`} sizes="(min-width: 1440px) 65vw, (min-width: 1024px) 60vw, 100vw" alt={example.alt} width={example.width} height={example.height} loading="lazy" decoding="async" className="block h-auto w-full rounded-panel border border-[#e5e5e5]" />
        <figcaption className="mt-4 text-[0.875rem] leading-[1.7] text-[#646464]">
          <p>{example.caption}</p>
          <p className="mt-2">Image source: <a href={example.source} className="underline underline-offset-4">{example.credit}</a></p>
        </figcaption>
      </figure>
  return <div className={className}>{withViewer ? <CaseStudyMedia>{figure}</CaseStudyMedia> : figure}</div>
}
