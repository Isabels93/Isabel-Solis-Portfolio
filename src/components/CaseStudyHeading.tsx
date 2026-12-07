import { caseStudies } from '../data/caseStudies'

/** Keep the case-study headline consistent with its portfolio entry. */
export default function CaseStudyHeading({ slug }: { slug: string }) {
  const project = caseStudies.find(item => item.slug === slug)
  if (!project) throw new Error(`Unknown case study: ${slug}`)

  return (
    <h1 className="w-full shrink-0 text-balance font-['Hanken_Grotesk:SemiBold'] text-[1.5rem] leading-[1.3] font-semibold text-[#2a2a28] sm:text-[2rem] [word-break:break-word]">
      {project.headline.replace(/ (?=\S+$)/, '\u00a0')}
    </h1>
  )
}
