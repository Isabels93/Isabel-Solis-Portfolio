import { askOllieAPI, hasOllieAPI } from './ollie-api'
import { caseStudies } from '../data/caseStudies'
import { basePath, publicPages } from './routes'
import { answerQuestion } from './ollie-answers'
import homeConversation from '../data/ollie-home.json'
import sections from '../data/case-sections.json'
import { professionalExperience } from '../data/professional-experience'
import type { OllieMessage, OllieSource } from '../components/OllieChatProvider'

const clean = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim()
const aliases: Record<string, string[]> = {
  'sf-standard': ['sf standard', 'san francisco standard'], 'webmd-search': ['webmd search', 'health search'],
  'webmd-classroom': ['webmd classroom', 'classroom'], 'webmd-pharma': ['webmd pharma', 'pharmaceutical', 'drug database', 'medication'],
  'webmd-care': ['webmd care', 'find a doctor'], 'my-garage': ['my garage', 'vehicle dashboard', 'good sam'],
  'portfolio-platform': ['this website', 'this site', 'portfolio platform', 'portfolio codebase'],
  homegenius: ['homegenius', 'homebuyer', 'home buyer'], associa: ['associa', 'hoa'],
  tmt: ['train my tongue', 'speech therapy', 'tongue thrust'], atomic: ['atomic'], digi: ['digi'], 'gin-house': ['gin house', 'jazz club'],
}
const documents = new Map<string, string>()
async function projectExcerpt(path: string, question: string, sectionId?: string) {
  let markdown = documents.get(path)
  if (!markdown) {
    try {
      const response = await fetch(`${basePath}${path.replace(/^\//, '')}/index.md`, { signal: AbortSignal.timeout(5000) })
      if (!response.ok || !/text|markdown/.test(response.headers.get('content-type') ?? '')) return undefined
      markdown = (await response.text()).slice(0, 150_000)
      if (!markdown.startsWith('#') && !markdown.startsWith('---')) return undefined
      documents.set(path, markdown)
    } catch { return undefined }
  }
  const selectedHeading = sectionId ? (sections as Record<string, Record<string, string>>)[path.split('/').at(-1)!]?.[sectionId] : undefined
  const intent = /industr|domain|transfer/.test(question) ? /across domains/i : /challenge|difficult|constraint/.test(question) ? /challenge/i
    : /goal|objective|aim/.test(question) ? /goal/i
    : /research|test|learn|discover/.test(question) ? /research|early thinking|understanding/i
    : /engineer|code|implement|build|built|develop/.test(question) ? /building|live product|implementation/i
    : /result|outcome|reflect/.test(question) ? /reflection/i : undefined
  if (!intent && !selectedHeading) return undefined
  const section = markdown.split(/\n(?=#{1,4} )/).find(part => selectedHeading ? clean(part.split('\n')[0]) === clean(selectedHeading) : intent!.test(part.split('\n')[0]))
  if (!section) return undefined
  const paragraphs = section.split(/\n\s*\n/).slice(1).map(part => part.replace(/!\[[^\]]*\]\([^)]*\)/g, '').replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/[*_`]/g, '').trim()).filter(part => part.length > 80 && !/^(Source:|Screenshot:|https?:|\||- |<)/.test(part))
  const result = paragraphs.slice(0, 2).join('\n\n')
  return result && result.length < 1600 ? result : undefined
}

/** Use the configured AI backend; keep the local guide until setup is complete. */
export async function replyToOllie(question: string, path: string, previousProject?: string, history: OllieMessage[] = [], signal?: AbortSignal, source?: OllieSource): Promise<{ message: OllieMessage; project?: string }> {
  if (hasOllieAPI) return askOllieAPI(question, path, history, signal, source)
  const employer = professionalExperience.find(job => source?.title === `Isabel’s experience at ${job.company}` && clean(question).includes(clean(job.company)))
  if (employer) return { message: { role: 'assistant', text: `${employer.role} at ${employer.company}. Isabel describes her contribution this way:\n\n“${employer.blurb}”${employer.company === 'Good Sam' ? '\n\nMy Garage is a separate demonstration with fictional data and simulated services, not a live Good Sam integration.' : ''}`, links: [{ to: employer.contextPath, label: `Explore Isabel’s ${employer.company} experience` }] } }
  const q = clean(question)
  const homeSuggestion = homeConversation.suggestions.find(item => clean(item.question) === q)
  if (homeSuggestion) return { message: { role: 'assistant', text: homeSuggestion.localAnswer, links: homeSuggestion.links }, project: homeSuggestion.project }
  const general = /\b(where|based|location|remote|available|availability|hire|hiring|contact|email|resume|education|degree|school|background|career)\b/.test(q)
  const explicit = Object.entries(aliases).find(([, terms]) => terms.some(term => ` ${q} `.includes(` ${term} `)))?.[0]
  const contextual = !general && /\b(this|that|it|project|work|challenge|goal|research|result|design|built|engineer|code)\b/.test(q)
  const current = caseStudies.find(project => project.to === (source?.path ?? path))?.slug
  const slug = source ? current : explicit ?? (contextual ? current ?? previousProject : undefined)
  const project = caseStudies.find(item => item.slug === slug)
  const links: NonNullable<OllieMessage['links']> = []
  let text: string
  if (/\b(contact|email|hire|hiring|recruiter|resume|available|availability|remote)\b/.test(q)) {
    text = 'Isabel is based in Dallas–Fort Worth and is available for remote work with companies across the United States. The recruiter page brings her background and résumé together. You can use the contact page to start a conversation about a role.'
    links.push({ to: '/recruiters', label: 'Background and résumé' }, { to: '/contact', label: 'Contact Isabel' }, { to: '/areas/remote', label: 'Working remotely' })
  } else if (project) {
    const excerpt = await projectExcerpt(project.to, q, source?.section)
    text = excerpt ? `From the ${project.title} case study:\n\n${excerpt}` : ['my-garage', 'portfolio-platform'].includes(project.slug) ? project.blurb : answerQuestion(`${project.title} ${question}`)
    links.push({ to: project.to + (source?.section ? '#' + source.section : /industr|domain|transfer/.test(q) ? '#across-domains' : ''), label: `Read ${project.title}` })
    if (project.live) links.push({ to: project.live, label: 'Open the working project' })
  } else if (/\b(claude|chatgpt|copilot|code|coding|frameworks?|engineers?|developers?|development|prototypes?|prototyping|ai)\b/.test(q)) {
    text = 'Isabel uses Claude and ChatGPT to prototype in the actual product codebase. That lets her explore an interaction with the existing framework in mind and gives engineers a working starting point. The front-end development page includes running projects and links to the implementation.'
    links.push({ to: '/skills/front-end-development', label: 'Front-end development' }, { to: '/portfolio/engineering', label: 'Explore engineering projects' }, { to: '/skills/ai-native-sdlc', label: 'AI-native product workflow' })
  } else if (/\b(research|testing|usability)\b/.test(q)) {
    text = answerQuestion(question); links.push({ to: '/portfolio/webmd-search', label: 'WebMD Search case study' }, { to: '/about/ux-research', label: 'How Isabel approaches research' })
  } else if (/\b(start|recommend|which|case|projects|portfolio)\b/.test(q)) {
    text = answerQuestion('which case should I start with'); links.push({ to: '/portfolio/webmd-search', label: 'Start with WebMD Search' }, { to: '/portfolio', label: 'Browse the portfolio' })
  } else if (/\b(education|degree|school|background|career|experience|based|location|where|skill|tool|team|collaborate|problem|industry|industries)\b/.test(q)) {
    text = answerQuestion(question); links.push({ to: '/about', label: 'Get to know Isabel' }, { to: '/skills', label: 'Explore her skills' })
  } else {
    const tokens = q.split(' ').filter(word => word.length > 3 && !['what', 'does', 'isabel', 'about', 'tell', 'with', 'have', 'that', 'this'].includes(word))
    const relevant = publicPages.filter(page => !page.restricted && page.path !== '/').map(page => ({ page, score: tokens.reduce((score, token) => score + (clean(`${page.title} ${page.description}`).includes(token) ? 1 : 0), 0) })).filter(item => item.score > 0).sort((a, b) => b.score - a.score).slice(0, 2)
    text = relevant.length ? `${relevant[0].page.description}\n\nThe linked pages go into more detail.` : 'I don’t have that detail in the portfolio. I can help you explore Isabel’s projects or find information about her background. If you have a question about a role, you can ask Isabel directly.'
    links.push(...relevant.map(({ page }) => ({ to: page.path, label: page.title })))
    if (!relevant.length) links.push({ to: '/guide', label: 'Find a starting point' }, { to: '/contact', label: 'Ask Isabel directly' })
  }
  return { message: { role: 'assistant', text, links }, project: project?.slug ?? previousProject }
}
