import { Suspense, type ComponentType } from 'react'
import { lazyPage } from './lib/lazy-page'
import PageLoadBoundary, { PageLoading } from './components/PageLoadBoundary'
import { RouterProvider, usePath } from './lib/router'
import { useUnlocked } from './lib/access'
import CaseStudyMedia from './components/CaseStudyMedia'
import PageEntrance from './components/PageEntrance'
import BackToTop from './components/BackToTop'
import VisitorCursor from './components/VisitorCursor'
import SectionNavigation from './components/SectionNavigation'
import OllieChatProvider from './components/OllieChatProvider'
import { normalizePath, publicPages } from './lib/routes'

const Home = lazyPage(() => import('./pages/Home'), 'src/pages/Home.tsx')
const Portfolio = lazyPage(() => import('./pages/Portfolio'), 'src/pages/Portfolio.tsx')
const About = lazyPage(() => import('./pages/gen/About'), 'src/pages/gen/About.tsx')
const AskAi = lazyPage(() => import('./pages/AskAi'), 'src/pages/AskAi.tsx')
const Journal = lazyPage(() => import('./pages/gen/Journal'), 'src/pages/gen/Journal.tsx')
const Contact = lazyPage(() => import('./pages/gen/Contact'), 'src/pages/gen/Contact.tsx')
const Password = lazyPage(() => import('./pages/Password'), 'src/pages/Password.tsx')
const NotFound = lazyPage(() => import('./pages/NotFound'), 'src/pages/NotFound.tsx')
const Guide = lazyPage(() => import('./pages/Guide'), 'src/pages/Guide.tsx')
const Recruiters = lazyPage(() => import('./pages/Recruiters'), 'src/pages/Recruiters.tsx')
const Skills = lazyPage(() => import('./pages/Skills'), 'src/pages/Skills.tsx')
const FrontEndDevelopment = lazyPage(() => import('./pages/FrontEndDevelopment'), 'src/pages/FrontEndDevelopment.tsx')
const Locations = lazyPage(() => import('./pages/Locations'), 'src/pages/Locations.tsx')
const RemoteState = lazyPage(() => import('./pages/RemoteState'), 'src/pages/RemoteState.tsx')
const Approach = lazyPage(() => import('./pages/Approach'), 'src/pages/Approach.tsx')
const DesignSystems = lazyPage(() => import('./pages/DesignSystems'), 'src/pages/DesignSystems.tsx')
const Toolkit = lazyPage(() => import('./pages/Toolkit'), 'src/pages/Toolkit.tsx')

const requirePortfolioPassword = false

const cases: Record<string, ReturnType<typeof lazyPage>> = {
  'ai-native-delivery': lazyPage(() => import('./pages/cases/AINativeDelivery'), 'src/pages/cases/AINativeDelivery.tsx'),
  'ask-ollie': lazyPage(() => import('./pages/cases/AskOllie'), 'src/pages/cases/AskOllie.tsx'),
  'design-systems-in-practice': lazyPage(() => import('./pages/cases/DesignSystemsInPractice'), 'src/pages/cases/DesignSystemsInPractice.tsx'),
  'my-garage': lazyPage(() => import('./pages/cases/MyGarage'), 'src/pages/cases/MyGarage.tsx'),
  'portfolio-platform': lazyPage(() => import('./pages/cases/PortfolioPlatform'), 'src/pages/cases/PortfolioPlatform.tsx'),
  'sf-standard': lazyPage(() => import('./pages/gen/SfStandard'), 'src/pages/gen/SfStandard.tsx'),
  'webmd-search': lazyPage(() => import('./pages/WebmdSearchPage'), 'src/pages/WebmdSearchPage.tsx'),
  'webmd-classroom': lazyPage(() => import('./pages/gen/WebmdClassroom'), 'src/pages/gen/WebmdClassroom.tsx'),
  'webmd-pharma': lazyPage(() => import('./pages/gen/WebmdPharma'), 'src/pages/gen/WebmdPharma.tsx'),
  'webmd-pharma-app': lazyPage(() => import('./pages/cases/WebmdPharmaApp'), 'src/pages/cases/WebmdPharmaApp.tsx'),
  homegenius: lazyPage(() => import('./pages/gen/Homegenius'), 'src/pages/gen/Homegenius.tsx'),
  associa: lazyPage(() => import('./pages/gen/Associa'), 'src/pages/gen/Associa.tsx'),
  'webmd-care': lazyPage(() => import('./pages/gen/WebmdCare'), 'src/pages/gen/WebmdCare.tsx'),
  tmt: lazyPage(() => import('./pages/gen/Tmt'), 'src/pages/gen/Tmt.tsx'),
  digi: lazyPage(() => import('./pages/gen/Digi'), 'src/pages/gen/Digi.tsx'),
  atomic: lazyPage(() => import('./pages/gen/Atomic'), 'src/pages/gen/Atomic.tsx'),
  'gin-house': lazyPage(() => import('./pages/gen/GinHouse'), 'src/pages/gen/GinHouse.tsx'),
}

function pageForPath(path: string) {
  const isCaseStudy = path.startsWith('/portfolio/') && Object.prototype.hasOwnProperty.call(cases, path.slice('/portfolio/'.length))
  let Page: ReturnType<typeof lazyPage> = NotFound
  if (path === '/') Page = Home
  else if (['/portfolio', '/portfolio/brand', '/portfolio/engineering', '/portfolio/design-systems', '/portfolio/artificial-intelligence'].includes(path)) Page = Portfolio
  else if (path === '/guide') Page = Guide
  else if (path === '/recruiters') Page = Recruiters
  else if (path === '/about') Page = About
  else if (path === '/ai') Page = AskAi
  else if (path === '/journal') Page = Journal
  else if (path === '/contact') Page = Contact
  else if (path === '/skills/front-end-development') Page = FrontEndDevelopment
  else if (path.startsWith('/skills') && publicPages.some(page => page.path === path)) Page = Skills
  else if (path.startsWith('/areas/remote/') && publicPages.some(page => page.path === path)) Page = RemoteState
  else if (path.startsWith('/areas') && publicPages.some(page => page.path === path)) Page = Locations
  else if (publicPages.some(page => page.path === path && page.group === 'approach')) Page = Approach
  else if (path === '/about/design-systems') Page = DesignSystems
  else if (publicPages.some(page => page.path === path && page.group === 'toolkit')) Page = Toolkit
  else if (isCaseStudy) Page = cases[path.slice('/portfolio/'.length)] ?? NotFound

  return Page
}

export function pageModuleForPath(path: string) { return pageForPath(path).modulePath }

function preloadPage(path: string) {
  return pageForPath(path).preload()
}

function Routes({ initialPage, initialPath }: { initialPage?: ComponentType; initialPath: string }) {
  const path = usePath()
  const unlocked = useUnlocked()
  const isCaseStudy = path.startsWith('/portfolio/') && Object.prototype.hasOwnProperty.call(cases, path.slice('/portfolio/'.length))
  const isPortfolio = path.startsWith('/portfolio') || path === '/password'
  const needsPassword = requirePortfolioPassword && !unlocked && (isPortfolio || isCaseStudy)
  const route = pageForPath(path)
  // Reuse the resolved initial module across routes that share a page template.
  let Page: ComponentType = initialPage && route === pageForPath(initialPath) ? initialPage : route

  if (needsPassword) Page = Password

  const page = <Page />
  const content = isCaseStudy && !needsPassword ? <CaseStudyMedia>{page}</CaseStudyMedia> : page

  return (
    <PageLoadBoundary path={path}>
      <Suspense fallback={<PageLoading />}>
      <PageEntrance key={route === Portfolio ? '/portfolio' : path}>
        {content}
        <SectionNavigation />
      </PageEntrance>
      </Suspense>
    </PageLoadBoundary>
  )
}

export async function resolvePage(path: string) { return (await pageForPath(normalizePath(path)).load()).default }

export default function App({ initialPath = '/', initialPage }: { initialPath?: string; initialPage?: ComponentType }) {
  return (
    <RouterProvider initialPath={initialPath} preloadPage={preloadPage}>
      <OllieChatProvider>
        <div id="ollie-page-content">
          <Routes initialPage={initialPage} initialPath={normalizePath(initialPath)} />
          <BackToTop />
          <VisitorCursor />
        </div>
      </OllieChatProvider>
    </RouterProvider>
  )
}
