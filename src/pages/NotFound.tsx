import SiteNav from '../components/SiteNav'
import SiteFooter from '../components/SiteFooter'
import { Link } from '../lib/router'

export default function NotFound() {
  return <main className="flex w-full flex-col bg-white">
    <div className="section-shell"><SiteNav /></div>
    <div className="section-shell">
      <h1 className="site-display-title font-semibold">Page not found</h1>
      <Link to="/portfolio" className="underline">Portfolio</Link>
    </div>
    <SiteFooter />
  </main>
}
