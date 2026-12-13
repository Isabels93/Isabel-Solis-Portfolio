import { caseStudies } from '../data/caseStudies'
import sections from '../data/case-sections.json'
import type { OllieSource } from '../components/OllieChatProvider'

export function caseContext(projectId: string, sectionId?: string): OllieSource | undefined {
  const project = caseStudies.find(item => item.slug === projectId)
  if (!project || !project.to.startsWith('/portfolio/')) return undefined
  const heading = sectionId ? (sections as Record<string, Record<string, string>>)[projectId]?.[sectionId] : undefined
  if (sectionId && typeof heading !== 'string') return undefined
  return { path: project.to, ...(sectionId ? { section: sectionId } : {}), title: heading ? `${project.title} · ${heading}` : project.title }
}

export function questionForContext(source: OllieSource) {
  return source.section
    ? `In ${source.title}, explain the design decision and the evidence that informed it.`
    : `What does ${source.title} show about Isabel’s design approach? Explain an important decision and why it mattered.`
}
