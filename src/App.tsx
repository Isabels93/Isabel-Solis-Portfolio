import { Suspense, type ComponentType } from 'react'
import { lazyPage } from './lib/lazy-page'
import PageLoadBoundary, { PageLoading } from './components/PageLoadBoundary'
import { RouterProvider, usePath } from './lib/router'
import { useUnlocked } from './lib/access'
import CaseStudyMedia from './components/CaseStudyMedia'
import PageEntrance from './components/PageEntrance'
import BackToTop from './components/BackToTop'
import SectionNavigation from './components/SectionNavigation'
import { publicPages } from './lib/routes'

const Home = lazyPage(() => import('./pages/Home'))
const Portfolio = lazyPage(() => import('./pages/Portfolio'))
const About = lazyPage(() => import('./pages/gen/About'))
const AskAi = lazyPage(() => import('./pages/AskAi'))
const Journal = lazyPage(() => import('./pages/gen/Journal'))
const Contact = lazyPage(() => import('./pages/gen/Contact'))
const Password = lazyPage(() => import('./pages/Password'))
const NotFound = lazyPage(() => import('./pages/NotFound'))
const Guide = lazyPage(() => import('./pages/Guide'))
const Recruiters = lazyPage(() => import('./pages/Recruiters'))
const Skills = lazyPage(() => import('./pages/Skills'))
const Locations = lazyPage(() => import('./pages/Locations'))
const RemoteState = lazyPage(() => import('./pages/RemoteState'))
const Approach = lazyPage(() => import('./pages/Approach'))
const Toolkit = lazyPage(() => import('./pages/Toolkit'))

const requirePortfolioPassword = false

const cases: Record<string, ComponentType> = {
  'sf-standard': lazyPage(() => import('./pages/gen/SfStandard')),
  'webmd-search': lazyPage(() => import('./pages/WebmdSearchPage')),
  'webmd-classroom': lazyPage(() => import('./pages/gen/WebmdClassroom')),
  'webmd-pharma': lazyPage(() => import('./pages/gen/WebmdPharma')),
  homegenius: lazyPage(() => import('./pages/gen/Homegenius')),
  associa: lazyPage(() => import('./pages/gen/Associa')),
  'webmd-care': lazyPage(() => import('./pages/gen/WebmdCare')),
  tmt: lazyPage(() => import('./pages/gen/Tmt')),
  digi: lazyPage(() => import('./pages/gen/Digi')),
  atomic: lazyPage(() => import('./pages/gen/Atomic')),
  'gin-house': lazyPage(() => import('./pages/gen/GinHouse')),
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
  else if (path === '/recruiters') Page = Recruiters
  else if (path === '/about') Page = About
  else if (path === '/ai') Page = AskAi
  else if (path === '/journal') Page = Journal
  else if (path === '/contact') Page = Contact
  else if (path.startsWith('/skills') && publicPages.some(page => page.path === path)) Page = Skills
  else if (path.startsWith('/areas/remote/') && publicPages.some(page => page.path === path)) Page = RemoteState
  else if (path.startsWith('/areas') && publicPages.some(page => page.path === path)) Page = Locations
  else if (publicPages.some(page => page.path === path && page.group === 'approach')) Page = Approach
  else if (publicPages.some(page => page.path === path && page.group === 'toolkit')) Page = Toolkit
  else if (isCaseStudy) Page = cases[path.slice('/portfolio/'.length)] ?? NotFound

  if (needsPassword) Page = Password

  const page = <Page />
  const content = isCaseStudy && !needsPassword ? <CaseStudyMedia>{page}</CaseStudyMedia> : page

  return (
    <PageLoadBoundary path={path}>
      <Suspense fallback={<PageLoading />}>
      <PageEntrance key={Page === Portfolio ? '/portfolio' : path}>
        {content}
        <SectionNavigation />
      </PageEntrance>
      </Suspense>
    </PageLoadBoundary>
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
