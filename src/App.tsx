import { lazy, Suspense, type ComponentType } from 'react'
import { RouterProvider, usePath } from './lib/router'
import { useUnlocked } from './lib/access'
import CaseStudyMedia from './components/CaseStudyMedia'
import PageEntrance from './components/PageEntrance'
import BackToTop from './components/BackToTop'
import SectionNavigation from './components/SectionNavigation'
import { publicPages } from './lib/routes'

const Home = lazy(() => import('./pages/Home'))
const Portfolio = lazy(() => import('./pages/Portfolio'))
const About = lazy(() => import('./pages/gen/About'))
const AskAi = lazy(() => import('./pages/AskAi'))
const Journal = lazy(() => import('./pages/gen/Journal'))
const Contact = lazy(() => import('./pages/gen/Contact'))
const Password = lazy(() => import('./pages/Password'))
const NotFound = lazy(() => import('./pages/NotFound'))
const Guide = lazy(() => import('./pages/Guide'))
const Skills = lazy(() => import('./pages/Skills'))
const Locations = lazy(() => import('./pages/Locations'))
const Approach = lazy(() => import('./pages/Approach'))
const Toolkit = lazy(() => import('./pages/Toolkit'))

const requirePortfolioPassword = false

const cases: Record<string, ComponentType> = {
  'sf-standard': lazy(() => import('./pages/gen/SfStandard')),
  'webmd-search': lazy(() => import('./pages/WebmdSearchPage')),
  'webmd-classroom': lazy(() => import('./pages/gen/WebmdClassroom')),
  'webmd-pharma': lazy(() => import('./pages/gen/WebmdPharma')),
  homegenius: lazy(() => import('./pages/gen/Homegenius')),
  associa: lazy(() => import('./pages/gen/Associa')),
  'webmd-care': lazy(() => import('./pages/gen/WebmdCare')),
  tmt: lazy(() => import('./pages/gen/Tmt')),
  digi: lazy(() => import('./pages/gen/Digi')),
  atomic: lazy(() => import('./pages/gen/Atomic')),
  'gin-house': lazy(() => import('./pages/gen/GinHouse')),
}

function Routes() {
  const path = usePath()
  const unlocked = useUnlocked()
  const isCaseStudy = path.startsWith('/portfolio/') && Object.prototype.hasOwnProperty.call(cases, path.slice('/portfolio/'.length))
  const isPortfolio = path.startsWith('/portfolio') || path === '/password'
  const needsPassword = requirePortfolioPassword && !unlocked && (isPortfolio || isCaseStudy)
  let Page: ComponentType = NotFound
  if (path === '/') Page = Home
  else if (['/portfolio', '/portfolio/product', '/portfolio/figma', '/portfolio/brand'].includes(path)) Page = Portfolio
  else if (path === '/guide') Page = Guide
  else if (path === '/about') Page = About
  else if (path === '/ai') Page = AskAi
  else if (path === '/journal') Page = Journal
  else if (path === '/contact') Page = Contact
  else if (path.startsWith('/skills') && publicPages.some(page => page.path === path)) Page = Skills
  else if (path.startsWith('/areas') && publicPages.some(page => page.path === path)) Page = Locations
  else if (publicPages.some(page => page.path === path && page.group === 'approach')) Page = Approach
  else if (publicPages.some(page => page.path === path && page.group === 'toolkit')) Page = Toolkit
  else if (isCaseStudy) Page = cases[path.slice('/portfolio/'.length)] ?? NotFound

  if (needsPassword) Page = Password

  const page = <Page />
  const content = isCaseStudy && !needsPassword ? <CaseStudyMedia>{page}</CaseStudyMedia> : page

  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <PageEntrance key={Page === Portfolio ? '/portfolio' : path}>
        {content}
        <SectionNavigation />
      </PageEntrance>
    </Suspense>
  )
}

export default function App({ initialPath = '/' }: { initialPath?: string }) {
  return (
    <RouterProvider initialPath={initialPath}>
      <Routes />
      <BackToTop />
    </RouterProvider>
  )
}
